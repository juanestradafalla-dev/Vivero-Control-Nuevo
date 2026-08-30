import type {Firestore} from "firebase-admin/firestore";
import {Timestamp} from "firebase-admin/firestore";
import {describe, expect, it} from "vitest";

import {CreateProductionLotService, UpdateProductionLotLinesService} from "../src/domain/productionLots.js";
import {parseCreateProductionLotRequest, parseUpdateProductionLotLinesRequest} from "../src/domain/validation.js";

interface FakeDocument {readonly path: string; readonly exists: boolean; data(): unknown;}

function fakeFirestore(seed: Record<string, unknown> = {}) {
  const documents = new Map(Object.entries(seed));
  const writes: Array<{path: string; value: unknown}> = [];
  const snapshot = (path: string): FakeDocument => ({path, exists: documents.has(path), data: () => documents.get(path)});
  const collection = (name: string) => ({
    doc: (id: string) => ({path: `${name}/${id}`, get: async () => snapshot(`${name}/${id}`)}),
    get: async () => ({docs: [...documents.entries()].filter(([path]) => path.startsWith(`${name}/`)).map(([path]) => snapshot(path))})
  });
  const firestore = {
    collection,
    runTransaction: async (callback: (transaction: unknown) => Promise<unknown>) => callback({
      getAll: async (...refs: Array<{path: string}>) => refs.map((ref) => snapshot(ref.path)),
      create: (ref: {path: string}, value: unknown) => {
        if (documents.has(ref.path)) throw new Error("documento existente");
        documents.set(ref.path, value); writes.push({path: ref.path, value});
      },
      set: (ref: {path: string}, value: unknown) => {documents.set(ref.path, value); writes.push({path: ref.path, value});},
      update: (ref: {path: string}, value: unknown) => {
        documents.set(ref.path, {...documents.get(ref.path) as object, ...value as object}); writes.push({path: ref.path, value});
      }
    })
  } as unknown as Firestore;
  return {firestore, documents, writes};
}

const actor = {activo: true, roles: ["ADMINISTRADOR"], nombreVisible: "Administrador"};
const createRequest = {
  nombreVisible: "Lote Cacay agosto",
  fechaSiembra: "2026-08-15",
  especie: "Cacay",
  variedad: null,
  claveIdempotencia: "lote-prueba-0001"
};

describe("lotes productivos", () => {
  it("valida estructura estricta, fecha y líneas sin duplicados", () => {
    expect(parseCreateProductionLotRequest(createRequest)).toEqual(createRequest);
    expect(() => parseCreateProductionLotRequest({...createRequest, fechaSiembra: "15/08/2026"}))
      .toThrow(expect.objectContaining({code: "INVALID_ARGUMENT"}));
    expect(() => parseCreateProductionLotRequest({...createRequest, fechaSiembra: "2026-02-31"}))
      .toThrow(expect.objectContaining({code: "INVALID_ARGUMENT"}));
    expect(() => parseCreateProductionLotRequest({...createRequest, adicional: true}))
      .toThrow(expect.objectContaining({code: "INVALID_ARGUMENT"}));
    expect(() => parseUpdateProductionLotLinesRequest({
      loteId: "lote-001", versionEsperada: 1, lineaIds: ["linea-001", "linea-001"],
      claveIdempotencia: "lineas-lote-0001"
    })).toThrow(expect.objectContaining({code: "INVALID_ARGUMENT"}));
  });

  it("crea un lote activo auditado e idempotente", async () => {
    const {firestore, writes} = fakeFirestore({"usuarios/admin-001": actor});
    const service = new CreateProductionLotService(firestore);
    const first = await service.execute(createRequest, {actorId: "admin-001"});
    const second = await service.execute(createRequest, {actorId: "admin-001"});
    expect(second).toEqual(first);
    expect(first).toMatchObject({estado: "ACTIVO", version: 1, lineaIds: [], inventario: {total: 0}});
    expect(writes.filter((write) => write.path.startsWith("lotes/"))).toHaveLength(1);
    expect(writes.filter((write) => write.path.startsWith("auditoria/"))).toHaveLength(1);
  });

  it("asigna una línea activa y rechaza pertenencia simultánea a otro lote", async () => {
    const now = Timestamp.now();
    const lot = {nombreVisible: "Lote 1", fechaSiembra: "2026-08-15", especie: null, variedad: null,
      estado: "ACTIVO", version: 1, lineaIds: [], creadoPorUsuarioId: "admin-001", creadoEn: now, actualizadoEn: now};
    const base = {"usuarios/admin-001": actor, "lotes/lote-001": lot, "lineas/linea-001": {activa: true}};
    const first = fakeFirestore(base);
    const result = await new UpdateProductionLotLinesService(first.firestore).execute({
      loteId: "lote-001", versionEsperada: 1, lineaIds: ["linea-001"], claveIdempotencia: "lineas-lote-0001"
    }, {actorId: "admin-001"});
    expect(result).toMatchObject({version: 2, lineaIds: ["linea-001"], inventario: {lineasSinInventario: 1}});
    expect(first.documents.get("asignacionesLineasLote/linea-001")).toMatchObject({loteId: "lote-001", estado: "ACTIVA"});

    const conflict = fakeFirestore({...base, "asignacionesLineasLote/linea-001": {loteId: "lote-otro", estado: "ACTIVA", version: 1}});
    await expect(new UpdateProductionLotLinesService(conflict.firestore).execute({
      loteId: "lote-001", versionEsperada: 1, lineaIds: ["linea-001"], claveIdempotencia: "lineas-lote-0002"
    }, {actorId: "admin-001"})).rejects.toMatchObject({code: "LOT_LINE_ALREADY_ASSIGNED"});
  });
});

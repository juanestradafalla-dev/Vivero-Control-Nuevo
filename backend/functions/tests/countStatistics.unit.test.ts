import type {Firestore} from "firebase-admin/firestore";
import {describe, expect, it} from "vitest";

import {ListManageableCountStatisticsService} from "../src/domain/countStatistics.js";

function fakeFirestore(seed: Record<string, unknown>): Firestore {
  const documents = new Map(Object.entries(seed));
  const snapshot = (path: string) => ({id: path.split("/").at(-1), exists: documents.has(path), data: () => documents.get(path)});
  return {collection: (name: string) => ({
    doc: (id: string) => ({get: async () => snapshot(`${name}/${id}`)}),
    get: async () => ({size: [...documents.keys()].filter((path) => path.startsWith(`${name}/`)).length, docs: [...documents.keys()].filter((path) => path.startsWith(`${name}/`)).map(snapshot)}),
  })} as unknown as Firestore;
}

describe("estadísticas administrativas de conteos", () => {
  it("resume solo versiones vigentes y las agrupa por estado, autor y lote", async () => {
    const firestore = fakeFirestore({
      "usuarios/admin": {activo: true, roles: ["ADMINISTRADOR"]},
      "conteos/c1": {lineaId: "linea-1", autorUsuarioId: "aux-1", autorNombreVisible: "Auxiliar 1", hembras: 100, machos: 20, patrones: 10, total: 130},
      "conteos/c0": {lineaId: "linea-1", autorUsuarioId: "aux-1", autorNombreVisible: "Auxiliar 1", hembras: 80, machos: 10, patrones: 5, total: 95},
      "jornadaLineas/jl1": {conteoVigenteId: "c1", estadoCentral: "APROBADA"},
      "asignacionesLineasLote/linea-1": {loteId: "lote-1", estado: "ACTIVA"},
      "lotes/lote-1": {nombreVisible: "Lote julio"},
    });
    const result = await new ListManageableCountStatisticsService(firestore).execute({actorId: "admin"});
    expect(result).toMatchObject({cantidadConteosVigentes: 1, cantidadConteosHistoricos: 2, total: 130});
    expect(result.porEstado[0]).toMatchObject({clave: "APROBADA", cantidadConteos: 1, total: 130});
    expect(result.porAutor[0]).toMatchObject({nombreVisible: "Auxiliar 1", total: 130});
    expect(result.porLote[0]).toMatchObject({nombreVisible: "Lote julio", total: 130});
  });
});

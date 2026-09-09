import {createHash} from "node:crypto";

import {Timestamp, type DocumentSnapshot, type Firestore} from "firebase-admin/firestore";

import type {
  CreateProductionLotRequest,
  CreateProductionLotResult,
  ListManageableLotsResult,
  ProductionLotInventorySummary,
  ProductionLotSummary,
  TrustedOperationContext,
  UpdateProductionLotLinesRequest,
  UpdateProductionLotLinesResult
} from "./contracts.js";
import {domainErrors} from "./errors.js";

interface UserDocument { readonly activo?: boolean; readonly roles?: unknown; }
interface LotDocument {
  readonly tipoLote?: "SIEMBRA" | "INJERTACION";
  readonly nombreVisible?: string;
  readonly fechaSiembra?: string;
  readonly especie?: string | null;
  readonly variedad?: string | null;
  readonly estado?: string;
  readonly version?: number;
  readonly lineaIds?: unknown;
  readonly creadoPorUsuarioId?: string;
  readonly creadoEn?: unknown;
  readonly actualizadoEn?: unknown;
}
interface InventoryDocument {
  readonly hembras?: number;
  readonly machos?: number;
  readonly patrones?: number;
  readonly total?: number;
}
interface LineDocument { readonly activa?: boolean; }
interface AssignmentDocument { readonly loteId?: string; readonly estado?: string; readonly version?: number; }
interface IdempotencyDocument<Result> { readonly payloadHash?: string; readonly resultado?: Result; }

function sha256(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function stablePayload(value: unknown): string {
  return JSON.stringify(value, Object.keys(value as object).sort());
}

function assertActiveAdmin(snapshot: DocumentSnapshot): void {
  if (!snapshot.exists) throw domainErrors.userNotFound();
  const actor = snapshot.data() as UserDocument;
  if (actor.activo !== true) throw domainErrors.userInactive();
  if (!Array.isArray(actor.roles) || !actor.roles.includes("ADMINISTRADOR")) throw domainErrors.permissionDenied();
}

function iso(value: unknown): string {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === "object" && value !== null && "toDate" in value && typeof value.toDate === "function") {
    return (value.toDate as () => Date)().toISOString();
  }
  throw domainErrors.internal();
}

function version(value: unknown): number {
  if (!Number.isSafeInteger(value) || (value as number) < 1) throw domainErrors.internal();
  return value as number;
}

function lineIds(value: unknown): string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) throw domainErrors.internal();
  return [...value] as string[];
}

function emptyInventory(lines: number): ProductionLotInventorySummary {
  return {hembras: 0, machos: 0, patrones: 0, total: 0, lineasConInventario: 0, lineasSinInventario: lines};
}

function inventorySummary(ids: readonly string[], inventories: ReadonlyMap<string, InventoryDocument>): ProductionLotInventorySummary {
  return ids.reduce((result, id) => {
    const inventory = inventories.get(id);
    if (!inventory) return {...result, lineasSinInventario: result.lineasSinInventario + 1};
    const values = [inventory.hembras, inventory.machos, inventory.patrones, inventory.total];
    if (values.some((value) => !Number.isSafeInteger(value) || (value as number) < 0)) throw domainErrors.internal();
    return {
      hembras: result.hembras + (inventory.hembras as number),
      machos: result.machos + (inventory.machos as number),
      patrones: result.patrones + (inventory.patrones as number),
      total: result.total + (inventory.total as number),
      lineasConInventario: result.lineasConInventario + 1,
      lineasSinInventario: result.lineasSinInventario
    };
  }, emptyInventory(0));
}

function summary(id: string, lot: LotDocument, inventories: ReadonlyMap<string, InventoryDocument>): ProductionLotSummary {
  const ids = lineIds(lot.lineaIds);
  if (
    typeof lot.nombreVisible !== "string" || typeof lot.fechaSiembra !== "string" ||
    (lot.especie !== null && lot.especie !== undefined && typeof lot.especie !== "string") ||
    (lot.variedad !== null && lot.variedad !== undefined && typeof lot.variedad !== "string") ||
    !["ACTIVO", "FINALIZADO"].includes(lot.estado ?? "") || typeof lot.creadoPorUsuarioId !== "string"
  ) throw domainErrors.internal();
  return {
    loteId: id,
    nombreVisible: lot.nombreVisible,
    fechaSiembra: lot.fechaSiembra.slice(0, 7),
    tipoLote: lot.tipoLote ?? "SIEMBRA",
    especie: lot.especie ?? null,
    variedad: lot.variedad ?? null,
    estado: lot.estado as ProductionLotSummary["estado"],
    version: version(lot.version),
    lineaIds: ids,
    inventario: inventorySummary(ids, inventories),
    creadoPorUsuarioId: lot.creadoPorUsuarioId,
    creadoEn: iso(lot.creadoEn),
    actualizadoEn: iso(lot.actualizadoEn)
  };
}

function operationIds(actorId: string, operation: string, key: string, payload: unknown) {
  const idempotencyId = sha256(`${actorId}:${operation}:${key}`);
  return {idempotencyId, auditId: sha256(`AUDIT:${idempotencyId}`), payloadHash: sha256(stablePayload(payload))};
}

export class ListManageableLotsService {
  constructor(private readonly firestore: Firestore) {}

  async execute(context: TrustedOperationContext): Promise<ListManageableLotsResult> {
    const [actor, lots, inventories] = await Promise.all([
      this.firestore.collection("usuarios").doc(context.actorId).get(),
      this.firestore.collection("lotes").get(),
      this.firestore.collection("inventarioOficialLineas").get()
    ]);
    assertActiveAdmin(actor);
    const inventoryMap = new Map(inventories.docs.map((document) => [document.id, document.data() as InventoryDocument]));
    return {
      lotes: lots.docs.map((document) => summary(document.id, document.data() as LotDocument, inventoryMap))
        .sort((left, right) => right.fechaSiembra.localeCompare(left.fechaSiembra) || left.nombreVisible.localeCompare(right.nombreVisible, "es"))
    };
  }
}

export class CreateProductionLotService {
  constructor(private readonly firestore: Firestore) {}

  async execute(request: CreateProductionLotRequest, context: TrustedOperationContext): Promise<CreateProductionLotResult> {
    const tipoLote = request.tipoLote ?? "SIEMBRA";
    const lotId = sha256(tipoLote + ":" + request.fechaSiembra);
    const ids = operationIds(context.actorId, "CREAR_LOTE", request.claveIdempotencia, {
      nombreVisible: request.nombreVisible, fechaSiembra: request.fechaSiembra, tipoLote,
      especie: request.especie, variedad: request.variedad
    });
    return this.firestore.runTransaction(async (transaction) => {
      const actorRef = this.firestore.collection("usuarios").doc(context.actorId);
      const previousRef = this.firestore.collection("idempotencia").doc(ids.idempotencyId);
      const [actor, previous, existingLot] = await transaction.getAll(actorRef, previousRef, this.firestore.collection("lotes").doc(lotId));
      if (!actor || !previous) throw domainErrors.internal();
      assertActiveAdmin(actor);
      if (previous.exists) {
        const stored = previous.data() as IdempotencyDocument<CreateProductionLotResult>;
        if (stored.payloadHash !== ids.payloadHash || !stored.resultado) throw domainErrors.idempotencyConflict();
        return stored.resultado;
      }
      if (existingLot?.exists) throw domainErrors.invalidArgument();
      const now = Timestamp.now();
      const lot: LotDocument = {
        nombreVisible: request.nombreVisible, fechaSiembra: request.fechaSiembra, tipoLote,
        especie: request.especie, variedad: request.variedad, estado: "ACTIVO", version: 1,
        lineaIds: [], creadoPorUsuarioId: context.actorId, creadoEn: now, actualizadoEn: now
      };
      const result: CreateProductionLotResult = {...summary(lotId, lot, new Map()), operacion: "LOTE_CREADO"};
      transaction.create(this.firestore.collection("lotes").doc(lotId), {id: lotId, ...lot});
      transaction.create(this.firestore.collection("auditoria").doc(ids.auditId), {
        id: ids.auditId, tipo: "LOTE_CREADO", actorUsuarioId: context.actorId,
        recursoTipo: "LOTE", recursoId: lotId, ocurridoEn: now,
        metadatos: {version: 1, payloadHash: ids.payloadHash}
      });
      transaction.create(previousRef, {
        id: ids.idempotencyId, actorUsuarioId: context.actorId, operacion: "CREAR_LOTE",
        claveHash: ids.idempotencyId, payloadHash: ids.payloadHash, resultado: result, creadoEn: now
      });
      return result;
    });
  }
}

export class UpdateProductionLotLinesService {
  constructor(private readonly firestore: Firestore) {}

  async execute(request: UpdateProductionLotLinesRequest, context: TrustedOperationContext): Promise<UpdateProductionLotLinesResult> {
    const desired = [...request.lineaIds].sort();
    const ids = operationIds(context.actorId, "ACTUALIZAR_LINEAS_LOTE", request.claveIdempotencia, {
      loteId: request.loteId, versionEsperada: request.versionEsperada, lineaIds: desired
    });
    return this.firestore.runTransaction(async (transaction) => {
      const actorRef = this.firestore.collection("usuarios").doc(context.actorId);
      const lotRef = this.firestore.collection("lotes").doc(request.loteId);
      const previousRef = this.firestore.collection("idempotencia").doc(ids.idempotencyId);
      const [actor, lotSnapshot, previous] = await transaction.getAll(actorRef, lotRef, previousRef);
      if (!actor || !lotSnapshot || !previous) throw domainErrors.internal();
      assertActiveAdmin(actor);
      if (previous.exists) {
        const stored = previous.data() as IdempotencyDocument<UpdateProductionLotLinesResult>;
        if (stored.payloadHash !== ids.payloadHash || !stored.resultado) throw domainErrors.idempotencyConflict();
        return stored.resultado;
      }
      if (!lotSnapshot.exists) throw domainErrors.lotNotFound();
      const lot = lotSnapshot.data() as LotDocument;
      const currentVersion = version(lot.version);
      if (currentVersion !== request.versionEsperada) throw domainErrors.lotStaleVersion();
      if (lot.estado !== "ACTIVO") throw domainErrors.lotNotActive();
      const assignmentId = (lineId: string) => lot.tipoLote === "INJERTACION" ? "injerto-" + lineId : lineId;
      const current = lineIds(lot.lineaIds).sort();
      const affected = [...new Set([...current, ...desired])];
      if (affected.length > 400 || current.length > 200 || desired.length > 200) throw domainErrors.lotLineLimitExceeded();
      const lineRefs = desired.map((lineId) => this.firestore.collection("lineas").doc(lineId));
      const assignmentRefs = affected.map((lineId) => this.firestore.collection("asignacionesLineasLote").doc(assignmentId(lineId)));
      const inventoryRefs = desired.map((lineId) => this.firestore.collection("inventarioOficialLineas").doc(lineId));
      const snapshots = await transaction.getAll(...lineRefs, ...assignmentRefs, ...inventoryRefs);
      const lineSnapshots = snapshots.slice(0, lineRefs.length);
      const assignmentSnapshots = snapshots.slice(lineRefs.length, lineRefs.length + assignmentRefs.length);
      const inventorySnapshots = snapshots.slice(lineRefs.length + assignmentRefs.length);
      for (const lineSnapshot of lineSnapshots) {
        if (!lineSnapshot.exists) throw domainErrors.lineNotFound();
        if ((lineSnapshot.data() as LineDocument).activa !== true) throw domainErrors.lineInactive();
      }
      const assignments = new Map(assignmentSnapshots.map((snapshot, index) => [affected[index] as string, snapshot]));
      for (const lineId of desired) {
        const assignment = assignments.get(lineId);
        if (assignment?.exists) {
          const data = assignment.data() as AssignmentDocument;
          if (data.estado === "ACTIVA" && data.loteId !== request.loteId) throw domainErrors.lotLineAlreadyAssigned();
        }
      }
      const now = Timestamp.now();
      const desiredSet = new Set(desired);
      for (const lineId of current) {
        if (!desiredSet.has(lineId)) {
          transaction.update(this.firestore.collection("asignacionesLineasLote").doc(assignmentId(lineId)), {
            estado: "INACTIVA", version: version((assignments.get(lineId)?.data() as AssignmentDocument | undefined)?.version) + 1,
            finalizadaEn: now, actualizadaEn: now, actualizadaPorUsuarioId: context.actorId
          });
        }
      }
      for (const lineId of desired) {
        const assignment = assignments.get(lineId);
        const data = assignment?.exists ? assignment.data() as AssignmentDocument : undefined;
        if (data?.estado === "ACTIVA" && data.loteId === request.loteId) continue;
        transaction.set(this.firestore.collection("asignacionesLineasLote").doc(assignmentId(lineId)), {
          id: lineId, lineaId: lineId, loteId: request.loteId, estado: "ACTIVA",
          version: data?.version === undefined ? 1 : version(data.version) + 1,
          asignadaEn: now, actualizadaEn: now, asignadaPorUsuarioId: context.actorId
        });
      }
      const inventories = new Map<string, InventoryDocument>();
      inventorySnapshots.forEach((snapshot, index) => {
        if (snapshot.exists) inventories.set(desired[index] as string, snapshot.data() as InventoryDocument);
      });
      const nextVersion = currentVersion + 1;
      const updatedLot: LotDocument = {...lot, version: nextVersion, lineaIds: desired, actualizadoEn: now};
      const result: UpdateProductionLotLinesResult = {
        ...summary(request.loteId, updatedLot, inventories), operacion: "LINEAS_LOTE_ACTUALIZADAS"
      };
      transaction.update(lotRef, {lineaIds: desired, version: nextVersion, actualizadoEn: now, actualizadoPorUsuarioId: context.actorId});
      transaction.create(this.firestore.collection("auditoria").doc(ids.auditId), {
        id: ids.auditId, tipo: "LINEAS_LOTE_ACTUALIZADAS", actorUsuarioId: context.actorId,
        recursoTipo: "LOTE", recursoId: request.loteId, ocurridoEn: now,
        metadatos: {version: nextVersion, lineaIdsAnteriores: current, lineaIds: desired, payloadHash: ids.payloadHash}
      });
      transaction.create(previousRef, {
        id: ids.idempotencyId, actorUsuarioId: context.actorId, operacion: "ACTUALIZAR_LINEAS_LOTE",
        claveHash: ids.idempotencyId, payloadHash: ids.payloadHash, resultado: result, creadoEn: now
      });
      return result;
    });
  }
}

import type {
  ActivateJourneyRequest,
  ApproveDiscardRequest,
  ApproveCountRequest,
  CancelDraftJourneyRequest,
  CompleteGoogleDriveOAuthRequest,
  CreateProductionLotRequest,
  CreateDraftJourneyRequest,
  CloseJourneyRequest,
  CreateCatalogLineRequest,
  CreateCatalogLocationRequest,
  CreateManageableUserRequest,
  InitiateCountCorrectionRequest,
  ImportMigrationPackageRequest,
  InventoryReportConfiguration,
  ListDraftJourneyParticipantsRequest,
  ReassignCountCorrectionRequest,
  RegisterInitialInventoryRequest,
  RevertMigrationImportRequest,
  ReopenCancelledJourneyRequest,
  RegisterDiscardRequest,
  ReleaseReservationRequest,
  ReserveLineRequest,
  ReturnCountRequest,
  ReturnDiscardRequest,
  RetryCloseJourneyRequest,
  RetryInventoryReportRequest,
  RevokeGoogleDriveOAuthRequest,
  SendCountRequest,
  StartGoogleDriveOAuthRequest,
  UpdateCatalogLineRequest,
  UpdateCatalogLocationRequest,
  UpdateUserRoleRequest,
  UpdateUserStatusRequest,
  UpdateDraftJourneyLinesRequest,
  UpdateDraftJourneyParticipantsRequest,
  UpdateProductionLotLinesRequest
} from "./contracts.js";
import {domainErrors} from "./errors.js";

const safeIdPattern = /^[A-Za-z0-9._:-]{3,128}$/;
const idempotencyPattern = /^[A-Za-z0-9._:-]{8,160}$/;
const requestFields = new Set(["jornadaLineaId", "dispositivoId", "claveIdempotencia"]);
const sendCountFields = new Set([
  "reservaId",
  "tokenReserva",
  "dispositivoId",
  "hembras",
  "machos",
  "patrones",
  "plantasMuertas",
  "observaciones",
  "timestampDispositivo",
  "claveIdempotencia"
]);
const tokenPattern = /^[A-Za-z0-9_-]{32,256}$/;
const timestampPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/;
const approveCountFields = new Set(["conteoId", "claveIdempotencia", "motivoExcepcion"]);
const returnCountFields = new Set(["conteoId", "motivo", "claveIdempotencia"]);
const discardCauseFields = new Set([
  "muertos", "nematodos", "cuelloGanso", "raicesBifurcadas", "dobleInjertacion"
]);
const registerDiscardFields = new Set([
  "lineaId", "versionInventarioObservada", "dispositivoId", "hembras", "machos", "patrones",
  "causas", "observaciones", "timestampDispositivo", "claveIdempotencia"
]);
const approveDiscardFields = new Set(["descarteId", "claveIdempotencia", "motivoExcepcion"]);
const returnDiscardFields = new Set(["descarteId", "motivo", "claveIdempotencia"]);
const initiateCorrectionFields = new Set(["conteoId", "dispositivoId", "claveIdempotencia"]);
const reassignCorrectionFields = new Set(["conteoId", "nuevoUsuarioId", "motivo", "claveIdempotencia"]);
const releaseReservationFields = new Set(["reservaId", "motivo", "claveIdempotencia"]);
const createDraftJourneyFields = new Set([
  "nombreVisible", "configuracionInformeInventario", "claveIdempotencia"
]);
const inventoryReportConfigurationFields = new Set([
  "habilitado", "mes", "anio", "fuentePlantasMuertas"
]);
const retryInventoryReportFields = new Set(["jornadaId", "claveIdempotencia"]);
const startGoogleDriveOAuthFields = new Set([
  "tipoSeleccion", "uriRedireccion", "desafioCodigo", "claveIdempotencia"
]);
const completeGoogleDriveOAuthFields = new Set([
  "estado", "codigoAutorizacion", "verificadorCodigo", "uriRedireccion", "idsSeleccionados", "alcanceConcedido"
]);
const revokeGoogleDriveOAuthFields = new Set(["claveIdempotencia"]);
const updateDraftJourneyLinesFields = new Set(["jornadaId", "lineaIds", "claveIdempotencia"]);
const listDraftJourneyParticipantsFields = new Set(["jornadaId"]);
const updateDraftJourneyParticipantsFields = new Set(["jornadaId", "participantes", "claveIdempotencia"]);
const draftParticipantFields = new Set(["usuarioId", "puedeContar"]);
const activateJourneyFields = new Set([
  "jornadaId",
  "versionJornadaEsperada",
  "versionSeleccionLineasEsperada",
  "versionSeleccionParticipantesEsperada",
  "claveIdempotencia"
]);
const closeJourneyFields = new Set(["jornadaId", "versionEsperada", "claveIdempotencia"]);
const cancelDraftJourneyFields = new Set(["jornadaId", "versionEsperada", "motivo", "claveIdempotencia"]);
const reopenCancelledJourneyFields = new Set(["jornadaId", "versionEsperada", "claveIdempotencia"]);
const updateUserStatusFields = new Set([
  "usuarioId", "versionEsperada", "nuevoEstado", "motivo", "claveIdempotencia"
]);
const updateUserRoleFields = new Set([
  "usuarioId", "versionEsperada", "nuevoRol", "motivo", "claveIdempotencia"
]);
const createManageableUserFields = new Set([
  "nombreVisible", "correo", "password", "rol", "claveIdempotencia"
]);
const createCatalogLocationFields = new Set([
  "codigo", "tipo", "ubicacionPadreId", "nombreVisible", "orden", "claveIdempotencia"
]);
const updateCatalogLocationFields = new Set([
  "ubicacionId", "versionEsperada", "nombreVisible", "orden", "activa", "motivo", "claveIdempotencia"
]);
const createCatalogLineFields = new Set([
  "ubicacionId", "codigo", "nombreVisible", "orden", "claveIdempotencia"
]);
const updateCatalogLineFields = new Set([
  "lineaId", "versionEsperada", "nombreVisible", "orden", "activa", "motivo", "claveIdempotencia"
]);
const registerInitialInventoryFields = new Set([
  "lineaId", "versionLineaEsperada", "hembras", "machos", "patrones", "referenciaFuente", "claveIdempotencia"
]);
const createProductionLotFields = new Set([
  "nombreVisible", "fechaSiembra", "especie", "variedad", "claveIdempotencia", "tipoLote"
]);
const updateProductionLotLinesFields = new Set([
  "loteId", "versionEsperada", "lineaIds", "claveIdempotencia"
]);
const importMigrationFields = new Set(["paquete", "hashEsperado", "confirmacionHash", "claveIdempotencia"]);
const revertMigrationFields = new Set(["importacionId", "versionEsperada", "motivo", "claveIdempotencia"]);
const sha256Pattern = /^[a-f0-9]{64}$/;
const REVIEW_REASON_LIMIT = 2000;
const JOURNEY_NAME_LIMIT = 200;
const DRAFT_LINE_LIMIT = 400;
const DRAFT_PARTICIPANT_LIMIT = 200;

function parseInventoryReportConfiguration(value: unknown): InventoryReportConfiguration {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.inventoryReportConfigurationInvalid();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).length !== inventoryReportConfigurationFields.size ||
    Object.keys(record).some((field) => !inventoryReportConfigurationFields.has(field)) ||
    record.habilitado !== true ||
    !Number.isSafeInteger(record.mes) ||
    (record.mes as number) < 1 ||
    (record.mes as number) > 12 ||
    !Number.isSafeInteger(record.anio) ||
    (record.anio as number) < 2000 ||
    (record.anio as number) > 2100 ||
    !["CONTEO_FISICO", "DESCARTES_APROBADOS"].includes(record.fuentePlantasMuertas as string)
  ) {
    throw domainErrors.inventoryReportConfigurationInvalid();
  }
  return {
    habilitado: true,
    mes: record.mes as number,
    anio: record.anio as number,
    fuentePlantasMuertas: record.fuentePlantasMuertas as InventoryReportConfiguration["fuentePlantasMuertas"]
  };
}

export function parseListActiveJourneysRequest(value: unknown): void {
  if (value === undefined || value === null) return;
  if (typeof value !== "object" || Array.isArray(value) || Object.keys(value as object).length > 0) {
    throw domainErrors.invalidArgument();
  }
}

export const parseListManageableJourneysRequest = parseListActiveJourneysRequest;
export const parseListManageableUsersRequest = parseListActiveJourneysRequest;
export const parseListInventoryReportsRequest = parseListActiveJourneysRequest;
export const parseGoogleDriveConnectionStatusRequest = parseListActiveJourneysRequest;

export function parseCreateManageableUserRequest(value: unknown): CreateManageableUserRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !createManageableUserFields.has(field)) ||
    typeof record.nombreVisible !== "string" ||
    record.nombreVisible.trim().length === 0 ||
    record.nombreVisible.trim().length > 160 ||
    typeof record.correo !== "string" ||
    record.correo.trim().length === 0 ||
    record.correo.trim().length > 254 ||
    typeof record.password !== "string" ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia) ||
    !["AUXILIAR", "SUPERVISOR", "ADMINISTRADOR"].includes(record.rol as string)
  ) {
    throw domainErrors.invalidArgument();
  }
  const correo = record.correo.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(correo)) throw domainErrors.userEmailInvalid();
  if (record.password.length < 8 || record.password.length > 128) throw domainErrors.userPasswordWeak();
  return {
    nombreVisible: record.nombreVisible.trim(),
    correo,
    password: record.password,
    rol: record.rol as CreateManageableUserRequest["rol"],
    claveIdempotencia: record.claveIdempotencia
  };
}
export const parseListManageableCatalogRequest = parseListActiveJourneysRequest;
export const parseListManageableLotsRequest = parseListActiveJourneysRequest;
export const parseListMigrationImportsRequest = parseListActiveJourneysRequest;
export const parseListDiscardLinesRequest = parseListActiveJourneysRequest;

export function parseImportMigrationPackageRequest(value: unknown): ImportMigrationPackageRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !importMigrationFields.has(field)) ||
      typeof record.paquete !== "object" || record.paquete === null || Array.isArray(record.paquete) ||
      typeof record.hashEsperado !== "string" || !sha256Pattern.test(record.hashEsperado) ||
      typeof record.confirmacionHash !== "string" || !sha256Pattern.test(record.confirmacionHash) ||
      typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)) {
    throw domainErrors.invalidArgument();
  }
  return {
    paquete: record.paquete as ImportMigrationPackageRequest["paquete"],
    hashEsperado: record.hashEsperado,
    confirmacionHash: record.confirmacionHash,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseRevertMigrationImportRequest(value: unknown): RevertMigrationImportRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !revertMigrationFields.has(field)) ||
      typeof record.importacionId !== "string" || !safeIdPattern.test(record.importacionId) ||
      !Number.isSafeInteger(record.versionEsperada) || (record.versionEsperada as number) < 1 ||
      typeof record.motivo !== "string" || record.motivo.length > 2000 ||
      typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)) {
    throw domainErrors.invalidArgument();
  }
  return {
    importacionId: record.importacionId,
    versionEsperada: record.versionEsperada as number,
    motivo: record.motivo.trim(),
    claveIdempotencia: record.claveIdempotencia
  };
}

function validCatalogText(value: unknown, limit: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= limit;
}

function validCatalogOrder(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) >= 0 && (value as number) <= 1_000_000;
}

export function parseCreateCatalogLocationRequest(value: unknown): CreateCatalogLocationRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !createCatalogLocationFields.has(field)) ||
    !validCatalogText(record.codigo, 120) || !validCatalogText(record.tipo, 80) ||
    !validCatalogText(record.nombreVisible, 240) || !validCatalogOrder(record.orden) ||
    (record.ubicacionPadreId !== null &&
      (typeof record.ubicacionPadreId !== "string" || !safeIdPattern.test(record.ubicacionPadreId))) ||
    typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  return {
    codigo: (record.codigo as string).trim(),
    tipo: (record.tipo as string).trim(),
    ubicacionPadreId: record.ubicacionPadreId as string | null,
    nombreVisible: (record.nombreVisible as string).trim(),
    orden: record.orden as number,
    claveIdempotencia: record.claveIdempotencia
  };
}

function optionalLotText(value: unknown): string | null {
  if (value === null) return null;
  if (typeof value !== "string" || value.trim().length === 0 || value.trim().length > 160) {
    throw domainErrors.invalidArgument();
  }
  return value.trim();
}

export function parseCreateProductionLotRequest(value: unknown): CreateProductionLotRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    (Object.keys(record).length !== 5 && Object.keys(record).length !== 6) ||
    Object.keys(record).some((field) => !createProductionLotFields.has(field)) ||
    !validCatalogText(record.nombreVisible, 200) ||
    (typeof record.fechaSiembra !== "string" || !/^[1-9]\d{3}-(0[1-9]|1[0-2])$/u.test(record.fechaSiembra)) ||
    (record.tipoLote !== undefined && record.tipoLote !== "SIEMBRA" && record.tipoLote !== "INJERTACION") ||
    typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  return {
    nombreVisible: record.fechaSiembra.slice(5) + "/" + record.fechaSiembra.slice(0, 4),
    tipoLote: record.tipoLote === "INJERTACION" ? "INJERTACION" : "SIEMBRA",
    fechaSiembra: record.fechaSiembra,
    especie: optionalLotText(record.especie),
    variedad: optionalLotText(record.variedad),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseUpdateProductionLotLinesRequest(value: unknown): UpdateProductionLotLinesRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).length !== updateProductionLotLinesFields.size ||
    Object.keys(record).some((field) => !updateProductionLotLinesFields.has(field)) ||
    typeof record.loteId !== "string" || !safeIdPattern.test(record.loteId) ||
    !Number.isSafeInteger(record.versionEsperada) || (record.versionEsperada as number) < 1 ||
    !Array.isArray(record.lineaIds) || record.lineaIds.length > 200 ||
    record.lineaIds.some((lineId) => typeof lineId !== "string" || !safeIdPattern.test(lineId)) ||
    new Set(record.lineaIds).size !== record.lineaIds.length ||
    typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  return {
    loteId: record.loteId,
    versionEsperada: record.versionEsperada as number,
    lineaIds: [...record.lineaIds] as string[],
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseUpdateCatalogLocationRequest(value: unknown): UpdateCatalogLocationRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !updateCatalogLocationFields.has(field)) ||
    typeof record.ubicacionId !== "string" || !safeIdPattern.test(record.ubicacionId) ||
    !Number.isSafeInteger(record.versionEsperada) || (record.versionEsperada as number) < 1 ||
    !validCatalogText(record.nombreVisible, 240) || !validCatalogOrder(record.orden) ||
    typeof record.activa !== "boolean" || !validReason(record.motivo) ||
    typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  return {
    ubicacionId: record.ubicacionId,
    versionEsperada: record.versionEsperada as number,
    nombreVisible: (record.nombreVisible as string).trim(),
    orden: record.orden as number,
    activa: record.activa,
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseCreateCatalogLineRequest(value: unknown): CreateCatalogLineRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !createCatalogLineFields.has(field)) ||
    typeof record.ubicacionId !== "string" || !safeIdPattern.test(record.ubicacionId) ||
    !validCatalogText(record.codigo, 120) || !validCatalogText(record.nombreVisible, 240) ||
    !validCatalogOrder(record.orden) || typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  return {
    ubicacionId: record.ubicacionId,
    codigo: (record.codigo as string).trim(),
    nombreVisible: (record.nombreVisible as string).trim(),
    orden: record.orden as number,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseUpdateCatalogLineRequest(value: unknown): UpdateCatalogLineRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !updateCatalogLineFields.has(field)) ||
    typeof record.lineaId !== "string" || !safeIdPattern.test(record.lineaId) ||
    !Number.isSafeInteger(record.versionEsperada) || (record.versionEsperada as number) < 1 ||
    !validCatalogText(record.nombreVisible, 240) || !validCatalogOrder(record.orden) ||
    typeof record.activa !== "boolean" || !validReason(record.motivo) ||
    typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  return {
    lineaId: record.lineaId,
    versionEsperada: record.versionEsperada as number,
    nombreVisible: (record.nombreVisible as string).trim(),
    orden: record.orden as number,
    activa: record.activa,
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseRegisterInitialInventoryRequest(value: unknown): RegisterInitialInventoryRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !registerInitialInventoryFields.has(field)) ||
    typeof record.lineaId !== "string" || !safeIdPattern.test(record.lineaId) ||
    !Number.isSafeInteger(record.versionLineaEsperada) || (record.versionLineaEsperada as number) < 1 ||
    typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  const quantities = [record.hembras, record.machos, record.patrones];
  if (quantities.some((quantity) => !Number.isSafeInteger(quantity) || (quantity as number) < 0)) {
    throw domainErrors.invalidArgument();
  }
  const total = (record.hembras as number) + (record.machos as number) + (record.patrones as number);
  if (!Number.isSafeInteger(total)) throw domainErrors.invalidArgument();
  if (total === 0) throw domainErrors.initialInventoryZeroNotAllowed();
  if (typeof record.referenciaFuente !== "string" || record.referenciaFuente.trim().length < 3 ||
      record.referenciaFuente.length > 500 || !/[\p{L}\p{N}]/u.test(record.referenciaFuente)) {
    throw domainErrors.initialInventorySourceInvalid();
  }
  return {
    lineaId: record.lineaId,
    versionLineaEsperada: record.versionLineaEsperada as number,
    hembras: record.hembras as number,
    machos: record.machos as number,
    patrones: record.patrones as number,
    referenciaFuente: record.referenciaFuente.trim(),
    claveIdempotencia: record.claveIdempotencia
  };
}

function parseUserAdministrativeUpdate(
  value: unknown,
  fields: ReadonlySet<string>
): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !fields.has(field)) ||
    typeof record.usuarioId !== "string" ||
    !safeIdPattern.test(record.usuarioId) ||
    !Number.isSafeInteger(record.versionEsperada) ||
    (record.versionEsperada as number) < 1 ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia) ||
    !validReason(record.motivo)
  ) {
    throw domainErrors.invalidArgument();
  }
  return record;
}

export function parseUpdateUserStatusRequest(value: unknown): UpdateUserStatusRequest {
  const record = parseUserAdministrativeUpdate(value, updateUserStatusFields);
  if (record.nuevoEstado !== "ACTIVO" && record.nuevoEstado !== "INACTIVO") {
    throw domainErrors.invalidArgument();
  }
  return {
    usuarioId: record.usuarioId as string,
    versionEsperada: record.versionEsperada as number,
    nuevoEstado: record.nuevoEstado,
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia as string
  };
}

export function parseUpdateUserRoleRequest(value: unknown): UpdateUserRoleRequest {
  const record = parseUserAdministrativeUpdate(value, updateUserRoleFields);
  if (!["AUXILIAR", "SUPERVISOR", "ADMINISTRADOR"].includes(record.nuevoRol as string)) {
    throw domainErrors.invalidArgument();
  }
  return {
    usuarioId: record.usuarioId as string,
    versionEsperada: record.versionEsperada as number,
    nuevoRol: record.nuevoRol as UpdateUserRoleRequest["nuevoRol"],
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia as string
  };
}

export function parseCreateDraftJourneyRequest(value: unknown): CreateDraftJourneyRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !createDraftJourneyFields.has(field))) {
    throw domainErrors.invalidArgument();
  }
  if (typeof record.nombreVisible !== "string" || record.nombreVisible.trim().length === 0) {
    throw domainErrors.journeyNameRequired();
  }
  if (
    record.nombreVisible.length > JOURNEY_NAME_LIMIT ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  return {
    nombreVisible: record.nombreVisible.trim(),
    ...(record.configuracionInformeInventario === undefined ? {} : {
      configuracionInformeInventario: parseInventoryReportConfiguration(record.configuracionInformeInventario)
    }),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseUpdateDraftJourneyLinesRequest(value: unknown): UpdateDraftJourneyLinesRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !updateDraftJourneyLinesFields.has(field))) {
    throw domainErrors.invalidArgument();
  }
  if (
    typeof record.jornadaId !== "string" ||
    !safeIdPattern.test(record.jornadaId) ||
    !Array.isArray(record.lineaIds) ||
    record.lineaIds.length > DRAFT_LINE_LIMIT ||
    record.lineaIds.some((lineId) => typeof lineId !== "string" || !safeIdPattern.test(lineId)) ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  const lineIds = record.lineaIds as string[];
  if (new Set(lineIds).size !== lineIds.length) throw domainErrors.duplicateLineIds();
  return {
    jornadaId: record.jornadaId,
    lineaIds: [...lineIds].sort((left, right) => left.localeCompare(right)),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseListDraftJourneyParticipantsRequest(value: unknown): ListDraftJourneyParticipantsRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !listDraftJourneyParticipantsFields.has(field)) ||
    typeof record.jornadaId !== "string" ||
    !safeIdPattern.test(record.jornadaId)
  ) {
    throw domainErrors.invalidArgument();
  }
  return {jornadaId: record.jornadaId};
}

export function parseUpdateDraftJourneyParticipantsRequest(
  value: unknown
): UpdateDraftJourneyParticipantsRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !updateDraftJourneyParticipantsFields.has(field)) ||
    typeof record.jornadaId !== "string" ||
    !safeIdPattern.test(record.jornadaId) ||
    !Array.isArray(record.participantes) ||
    record.participantes.length > DRAFT_PARTICIPANT_LIMIT ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  const participants = record.participantes.map((value) => {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw domainErrors.invalidArgument();
    }
    const participant = value as Record<string, unknown>;
    if (
      Object.keys(participant).some((field) => !draftParticipantFields.has(field)) ||
      typeof participant.usuarioId !== "string" ||
      !safeIdPattern.test(participant.usuarioId) ||
      typeof participant.puedeContar !== "boolean"
    ) {
      throw domainErrors.invalidArgument();
    }
    return {usuarioId: participant.usuarioId, puedeContar: participant.puedeContar};
  });
  if (new Set(participants.map((participant) => participant.usuarioId)).size !== participants.length) {
    throw domainErrors.duplicateParticipantIds();
  }
  return {
    jornadaId: record.jornadaId,
    participantes: participants.sort((left, right) => left.usuarioId.localeCompare(right.usuarioId)),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseActivateJourneyRequest(value: unknown): ActivateJourneyRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  const versions = [
    record.versionJornadaEsperada,
    record.versionSeleccionLineasEsperada,
    record.versionSeleccionParticipantesEsperada
  ];
  if (
    Object.keys(record).some((field) => !activateJourneyFields.has(field)) ||
    typeof record.jornadaId !== "string" ||
    !safeIdPattern.test(record.jornadaId) ||
    versions.some((version) => !Number.isSafeInteger(version) || (version as number) < 1) ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  return {
    jornadaId: record.jornadaId,
    versionJornadaEsperada: record.versionJornadaEsperada as number,
    versionSeleccionLineasEsperada: record.versionSeleccionLineasEsperada as number,
    versionSeleccionParticipantesEsperada: record.versionSeleccionParticipantesEsperada as number,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseCloseJourneyRequest(value: unknown): CloseJourneyRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !closeJourneyFields.has(field)) ||
    typeof record.jornadaId !== "string" ||
    !safeIdPattern.test(record.jornadaId) ||
    !Number.isSafeInteger(record.versionEsperada) ||
    (record.versionEsperada as number) < 1 ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  return {
    jornadaId: record.jornadaId,
    versionEsperada: record.versionEsperada as number,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseRetryCloseJourneyRequest(value: unknown): RetryCloseJourneyRequest {
  return parseCloseJourneyRequest(value);
}

export function parseCancelDraftJourneyRequest(value: unknown): CancelDraftJourneyRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !cancelDraftJourneyFields.has(field)) ||
    typeof record.jornadaId !== "string" ||
    !safeIdPattern.test(record.jornadaId) ||
    !Number.isSafeInteger(record.versionEsperada) ||
    (record.versionEsperada as number) < 1 ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  if (!validReason(record.motivo)) throw domainErrors.draftCancellationReasonRequired();
  return {
    jornadaId: record.jornadaId,
    versionEsperada: record.versionEsperada as number,
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseReopenCancelledJourneyRequest(value: unknown): ReopenCancelledJourneyRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !reopenCancelledJourneyFields.has(field)) ||
    typeof record.jornadaId !== "string" ||
    !safeIdPattern.test(record.jornadaId) ||
    !Number.isSafeInteger(record.versionEsperada) ||
    (record.versionEsperada as number) < 1 ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  return {
    jornadaId: record.jornadaId,
    versionEsperada: record.versionEsperada as number,
    claveIdempotencia: record.claveIdempotencia
  };
}

function parseReviewBase(
  value: unknown,
  allowedFields: ReadonlySet<string>
): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !allowedFields.has(field))) {
    throw domainErrors.invalidArgument();
  }
  if (
    typeof record.conteoId !== "string" ||
    typeof record.claveIdempotencia !== "string" ||
    !safeIdPattern.test(record.conteoId) ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  return record;
}

function validReason(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= REVIEW_REASON_LIMIT;
}

export function parseApproveCountRequest(value: unknown): ApproveCountRequest {
  const record = parseReviewBase(value, approveCountFields);
  if (record.motivoExcepcion !== undefined && !validReason(record.motivoExcepcion)) {
    throw domainErrors.invalidArgument();
  }
  return {
    conteoId: record.conteoId as string,
    claveIdempotencia: record.claveIdempotencia as string,
    ...(record.motivoExcepcion === undefined
      ? {}
      : {motivoExcepcion: (record.motivoExcepcion as string).trim()})
  };
}

export function parseReturnCountRequest(value: unknown): ReturnCountRequest {
  const record = parseReviewBase(value, returnCountFields);
  if (!validReason(record.motivo)) throw domainErrors.returnReasonRequired();
  return {
    conteoId: record.conteoId as string,
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia as string
  };
}

export function parseInitiateCountCorrectionRequest(value: unknown): InitiateCountCorrectionRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !initiateCorrectionFields.has(field))) {
    throw domainErrors.invalidArgument();
  }
  if (
    typeof record.conteoId !== "string" ||
    typeof record.dispositivoId !== "string" ||
    typeof record.claveIdempotencia !== "string" ||
    !safeIdPattern.test(record.conteoId) ||
    !safeIdPattern.test(record.dispositivoId) ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  return {
    conteoId: record.conteoId,
    dispositivoId: record.dispositivoId,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseReassignCountCorrectionRequest(value: unknown): ReassignCountCorrectionRequest {
  const record = parseReviewBase(value, reassignCorrectionFields);
  if (
    typeof record.nuevoUsuarioId !== "string" ||
    !safeIdPattern.test(record.nuevoUsuarioId)
  ) {
    throw domainErrors.invalidArgument();
  }
  if (!validReason(record.motivo)) throw domainErrors.correctionReassignmentReasonRequired();
  return {
    conteoId: record.conteoId as string,
    nuevoUsuarioId: record.nuevoUsuarioId,
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia as string
  };
}

export function parseReleaseReservationRequest(value: unknown): ReleaseReservationRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !releaseReservationFields.has(field))) {
    throw domainErrors.invalidArgument();
  }
  if (
    typeof record.reservaId !== "string" ||
    typeof record.claveIdempotencia !== "string" ||
    !safeIdPattern.test(record.reservaId) ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  if (!validReason(record.motivo)) throw domainErrors.reservationReleaseReasonRequired();
  return {
    reservaId: record.reservaId,
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseReserveLineRequest(value: unknown): ReserveLineRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !requestFields.has(field))) {
    throw domainErrors.invalidArgument();
  }
  if (
    typeof record.jornadaLineaId !== "string" ||
    typeof record.dispositivoId !== "string" ||
    typeof record.claveIdempotencia !== "string" ||
    !safeIdPattern.test(record.jornadaLineaId) ||
    !safeIdPattern.test(record.dispositivoId) ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  return {
    jornadaLineaId: record.jornadaLineaId,
    dispositivoId: record.dispositivoId,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseSendCountRequest(value: unknown): SendCountRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !sendCountFields.has(field))) {
    throw domainErrors.invalidArgument();
  }
  if (
    typeof record.reservaId !== "string" ||
    typeof record.tokenReserva !== "string" ||
    typeof record.dispositivoId !== "string" ||
    typeof record.timestampDispositivo !== "string" ||
    typeof record.claveIdempotencia !== "string" ||
    !safeIdPattern.test(record.reservaId) ||
    !tokenPattern.test(record.tokenReserva) ||
    !safeIdPattern.test(record.dispositivoId) ||
    !timestampPattern.test(record.timestampDispositivo) ||
    !Number.isFinite(Date.parse(record.timestampDispositivo)) ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }

  const quantities = [record.hembras, record.machos, record.patrones];
  if (quantities.some((quantity) => !Number.isSafeInteger(quantity) || (quantity as number) < 0)) {
    throw domainErrors.invalidArgument();
  }
  const total = (record.hembras as number) + (record.machos as number) + (record.patrones as number);
  if (!Number.isSafeInteger(total)) throw domainErrors.invalidArgument();
  if (
    record.plantasMuertas !== undefined &&
    (!Number.isSafeInteger(record.plantasMuertas) || (record.plantasMuertas as number) < 0)
  ) {
    throw domainErrors.invalidArgument();
  }
  if (
    record.observaciones !== undefined &&
    (typeof record.observaciones !== "string" || record.observaciones.length > 4000)
  ) {
    throw domainErrors.invalidArgument();
  }

  return {
    reservaId: record.reservaId,
    tokenReserva: record.tokenReserva,
    dispositivoId: record.dispositivoId,
    hembras: record.hembras as number,
    machos: record.machos as number,
    patrones: record.patrones as number,
    ...(record.plantasMuertas === undefined ? {} : {plantasMuertas: record.plantasMuertas as number}),
    ...(record.observaciones === undefined ? {} : {observaciones: record.observaciones as string}),
    timestampDispositivo: record.timestampDispositivo,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseRegisterDiscardRequest(value: unknown): RegisterDiscardRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !registerDiscardFields.has(field)) ||
      typeof record.lineaId !== "string" || !safeIdPattern.test(record.lineaId) ||
      typeof record.dispositivoId !== "string" || !safeIdPattern.test(record.dispositivoId) ||
      typeof record.timestampDispositivo !== "string" || !timestampPattern.test(record.timestampDispositivo) ||
      !Number.isFinite(Date.parse(record.timestampDispositivo)) ||
      typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia) ||
      !Number.isSafeInteger(record.versionInventarioObservada) || (record.versionInventarioObservada as number) < 1 ||
      typeof record.causas !== "object" || record.causas === null || Array.isArray(record.causas)) {
    throw domainErrors.invalidArgument();
  }
  const quantities = [record.hembras, record.machos, record.patrones];
  if (quantities.some((quantity) => !Number.isSafeInteger(quantity) || (quantity as number) < 0)) {
    throw domainErrors.invalidArgument();
  }
  const total = quantities.reduce<number>((sum, quantity) => sum + (quantity as number), 0);
  if (!Number.isSafeInteger(total)) throw domainErrors.invalidArgument();
  if (total === 0) throw domainErrors.discardTotalRequired();

  const causes = record.causas as Record<string, unknown>;
  if (Object.keys(causes).length !== discardCauseFields.size ||
      Object.keys(causes).some((field) => !discardCauseFields.has(field))) {
    throw domainErrors.invalidArgument();
  }
  const causeValues = [...discardCauseFields].map((field) => causes[field]);
  if (causeValues.some((quantity) => !Number.isSafeInteger(quantity) || (quantity as number) < 0)) {
    throw domainErrors.invalidArgument();
  }
  if (causeValues.every((quantity) => quantity === 0)) throw domainErrors.discardCauseRequired();
  if (causeValues.some((quantity) => (quantity as number) > total)) {
    throw domainErrors.discardCauseExceedsTotal();
  }
  if (record.observaciones !== undefined &&
      (typeof record.observaciones !== "string" || record.observaciones.length > 4000)) {
    throw domainErrors.invalidArgument();
  }
  return {
    lineaId: record.lineaId,
    versionInventarioObservada: record.versionInventarioObservada as number,
    dispositivoId: record.dispositivoId,
    hembras: record.hembras as number,
    machos: record.machos as number,
    patrones: record.patrones as number,
    causas: {
      muertos: causes.muertos as number,
      nematodos: causes.nematodos as number,
      cuelloGanso: causes.cuelloGanso as number,
      raicesBifurcadas: causes.raicesBifurcadas as number,
      dobleInjertacion: causes.dobleInjertacion as number
    },
    ...(record.observaciones === undefined ? {} : {observaciones: record.observaciones as string}),
    timestampDispositivo: record.timestampDispositivo,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseApproveDiscardRequest(value: unknown): ApproveDiscardRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !approveDiscardFields.has(field)) ||
      typeof record.descarteId !== "string" || !safeIdPattern.test(record.descarteId) ||
      typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia) ||
      (record.motivoExcepcion !== undefined && !validReason(record.motivoExcepcion))) {
    throw domainErrors.invalidArgument();
  }
  return {
    descarteId: record.descarteId,
    ...(record.motivoExcepcion === undefined ? {} : {motivoExcepcion: (record.motivoExcepcion as string).trim()}),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseReturnDiscardRequest(value: unknown): ReturnDiscardRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((field) => !returnDiscardFields.has(field)) ||
      typeof record.descarteId !== "string" || !safeIdPattern.test(record.descarteId) ||
      typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)) {
    throw domainErrors.invalidArgument();
  }
  if (!validReason(record.motivo)) throw domainErrors.returnReasonRequired();
  return {
    descarteId: record.descarteId,
    motivo: (record.motivo as string).trim(),
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseRetryInventoryReportRequest(value: unknown): RetryInventoryReportRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw domainErrors.invalidArgument();
  }
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !retryInventoryReportFields.has(field)) ||
    typeof record.jornadaId !== "string" ||
    !safeIdPattern.test(record.jornadaId) ||
    typeof record.claveIdempotencia !== "string" ||
    !idempotencyPattern.test(record.claveIdempotencia)
  ) {
    throw domainErrors.invalidArgument();
  }
  return {jornadaId: record.jornadaId, claveIdempotencia: record.claveIdempotencia};
}

function isLoopbackOAuthRedirect(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 180) return false;
  try {
    const url = new URL(value);
    const port = Number(url.port);
    return url.protocol === "http:" && url.hostname === "127.0.0.1" &&
      Number.isInteger(port) && port >= 1024 && port <= 65535 &&
      url.pathname === "/" && url.search === "" && url.hash === "" &&
      url.username === "" && url.password === "";
  } catch {
    return false;
  }
}

export function parseStartGoogleDriveOAuthRequest(value: unknown): StartGoogleDriveOAuthRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !startGoogleDriveOAuthFields.has(field)) ||
    !["PLANTILLA", "CARPETA_SALIDA"].includes(record.tipoSeleccion as string) ||
    !isLoopbackOAuthRedirect(record.uriRedireccion) ||
    typeof record.desafioCodigo !== "string" || !/^[A-Za-z0-9_-]{43}$/u.test(record.desafioCodigo) ||
    typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  return {
    tipoSeleccion: record.tipoSeleccion as StartGoogleDriveOAuthRequest["tipoSeleccion"],
    uriRedireccion: record.uriRedireccion,
    desafioCodigo: record.desafioCodigo,
    claveIdempotencia: record.claveIdempotencia
  };
}

export function parseCompleteGoogleDriveOAuthRequest(value: unknown): CompleteGoogleDriveOAuthRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  const ids = record.idsSeleccionados;
  if (
    Object.keys(record).some((field) => !completeGoogleDriveOAuthFields.has(field)) ||
    typeof record.estado !== "string" || record.estado.length < 70 || record.estado.length > 300 ||
    typeof record.codigoAutorizacion !== "string" || record.codigoAutorizacion.length < 8 ||
    record.codigoAutorizacion.length > 2048 ||
    typeof record.verificadorCodigo !== "string" ||
    !/^[A-Za-z0-9._~-]{43,128}$/u.test(record.verificadorCodigo) ||
    !isLoopbackOAuthRedirect(record.uriRedireccion) ||
    !Array.isArray(ids) || ids.length !== 1 || typeof ids[0] !== "string" ||
    ids[0].length < 1 || ids[0].length > 240 ||
    record.alcanceConcedido !== "https://www.googleapis.com/auth/drive.file"
  ) throw domainErrors.invalidArgument();
  return {
    estado: record.estado,
    codigoAutorizacion: record.codigoAutorizacion,
    verificadorCodigo: record.verificadorCodigo,
    uriRedireccion: record.uriRedireccion,
    idsSeleccionados: [ids[0]],
    alcanceConcedido: record.alcanceConcedido
  };
}

export function parseRevokeGoogleDriveOAuthRequest(value: unknown): RevokeGoogleDriveOAuthRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw domainErrors.invalidArgument();
  const record = value as Record<string, unknown>;
  if (
    Object.keys(record).some((field) => !revokeGoogleDriveOAuthFields.has(field)) ||
    typeof record.claveIdempotencia !== "string" || !idempotencyPattern.test(record.claveIdempotencia)
  ) throw domainErrors.invalidArgument();
  return {claveIdempotencia: record.claveIdempotencia};
}

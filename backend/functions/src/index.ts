import {logger} from "firebase-functions";
import {HttpsError, onCall} from "firebase-functions/v2/https";
import {onDocumentWritten} from "firebase-functions/v2/firestore";

import type {ControlledErrorCode} from "./domain/contracts.js";
import {ActivateJourneyService} from "./domain/activateJourney.js";
import {
  CreateManageableUserService,
  ListManageableUsersService,
  UpdateUserRoleService,
  UpdateUserStatusService
} from "./domain/adminUsers.js";
import {
  CreateCatalogLineService,
  CreateCatalogLocationService,
  ListManageableCatalogService,
  UpdateCatalogLineService,
  UpdateCatalogLocationService
} from "./domain/catalog.js";
import {
  CloseJourneyService,
  ProcessCloseJourneyService,
  RetryCloseJourneyService
} from "./domain/closeJourney.js";
import {
  CancelDraftJourneyService,
  ReopenCancelledJourneyService
} from "./domain/cancelDraftJourney.js";
import {DomainError, domainErrors} from "./domain/errors.js";
import {
  ApproveDiscardService,
  ListDiscardLinesService,
  RegisterDiscardService,
  ReturnDiscardService
} from "./domain/discards.js";
import {InitiateCountCorrectionService} from "./domain/correctCount.js";
import {ListManageableCountStatisticsService} from "./domain/countStatistics.js";
import {
  CompleteGoogleDriveOAuthService,
  driveOAuthServiceAccountsFromEnvironment,
  GetGoogleDriveConnectionStatusService,
  RevokeGoogleDriveOAuthService,
  StartGoogleDriveOAuthService
} from "./domain/driveOAuth.js";
import {
  CreateDraftJourneyService,
  ListManageableJourneysService,
  UpdateDraftJourneyLinesService
} from "./domain/draftJourneys.js";
import {
  ListDraftJourneyParticipantsService,
  UpdateDraftJourneyParticipantsService
} from "./domain/draftParticipants.js";
import {ListActiveJourneysService} from "./domain/listActiveJourneys.js";
import {RegisterInitialInventoryService} from "./domain/initialInventory.js";
import {
  CreateProductionLotService,
  ListManageableLotsService,
  UpdateProductionLotLinesService
} from "./domain/productionLots.js";
import {ValidateMigrationPackageService} from "./domain/migrationPreflight.js";
import {
  ImportMigrationPackageService,
  ListMigrationImportsService,
  RevertMigrationImportService
} from "./domain/migrationImport.js";
import {ReassignCountCorrectionService} from "./domain/reassignCorrection.js";
import {ReleaseReservationService} from "./domain/releaseReservation.js";
import {ReserveLineService} from "./domain/reserveLine.js";
import {ApproveCountService, ReturnCountService} from "./domain/reviewCount.js";
import {SendCountService} from "./domain/sendCount.js";
import {
  parseApproveCountRequest,
  parseApproveDiscardRequest,
  parseActivateJourneyRequest,
  parseCancelDraftJourneyRequest,
  parseCloseJourneyRequest,
  parseCompleteGoogleDriveOAuthRequest,
  parseCreateCatalogLineRequest,
  parseCreateCatalogLocationRequest,
  parseCreateDraftJourneyRequest,
  parseCreateManageableUserRequest,
  parseCreateProductionLotRequest,
  parseGoogleDriveConnectionStatusRequest,
  parseInitiateCountCorrectionRequest,
  parseImportMigrationPackageRequest,
  parseListActiveJourneysRequest,
  parseListInventoryReportsRequest,
  parseListDiscardLinesRequest,
  parseListDraftJourneyParticipantsRequest,
  parseListManageableJourneysRequest,
  parseListManageableCatalogRequest,
  parseListManageableUsersRequest,
  parseListManageableLotsRequest,
  parseListMigrationImportsRequest,
  parseReassignCountCorrectionRequest,
  parseRegisterInitialInventoryRequest,
  parseRegisterDiscardRequest,
  parseRevertMigrationImportRequest,
  parseReopenCancelledJourneyRequest,
  parseRevokeGoogleDriveOAuthRequest,
  parseReleaseReservationRequest,
  parseReserveLineRequest,
  parseReturnCountRequest,
  parseReturnDiscardRequest,
  parseRetryInventoryReportRequest,
  parseRetryCloseJourneyRequest,
  parseSendCountRequest,
  parseStartGoogleDriveOAuthRequest,
  parseUpdateDraftJourneyLinesRequest,
  parseUpdateDraftJourneyParticipantsRequest,
  parseUpdateCatalogLineRequest,
  parseUpdateCatalogLocationRequest,
  parseUpdateUserRoleRequest,
  parseUpdateUserStatusRequest,
  parseUpdateProductionLotLinesRequest
} from "./domain/validation.js";
import {adminAuth, firestore} from "./firebase.js";
import {assertRuntimeEnvironment} from "./runtimeEnvironment.js";

function httpsCodeFor(code: ControlledErrorCode): ConstructorParameters<typeof HttpsError>[0] {
  if (code === "UNAUTHENTICATED") return "unauthenticated";
  if ([
    "INVALID_ARGUMENT",
    "USER_EMAIL_INVALID",
    "USER_PASSWORD_WEAK",
    "DISCARD_TOTAL_REQUIRED",
    "DISCARD_CAUSE_REQUIRED",
    "DISCARD_CAUSE_EXCEEDS_TOTAL",
    "COUNT_DEAD_PLANTS_REQUIRED",
    "COUNT_DEAD_PLANTS_NOT_ALLOWED",
    "DRIVE_OAUTH_STATE_INVALID",
    "DRIVE_OAUTH_SCOPE_INVALID",
    "DRIVE_OAUTH_SELECTION_INVALID"
  ].includes(code)) return "invalid-argument";
  if (code === "LINE_NOT_AVAILABLE") return "failed-precondition";
  if ([
    "JOURNEY_NOT_DRAFT",
    "JOURNEY_NAME_REQUIRED",
    "LINE_INACTIVE",
    "LINE_ALREADY_IN_ACTIVE_JOURNEY",
    "DUPLICATE_LINE_IDS",
    "PARTICIPANT_INACTIVE",
    "DUPLICATE_PARTICIPANT_IDS",
    "ACTIVATION_STALE_SUMMARY",
    "ACTIVATION_SELECTIONS_INCOMPLETE",
    "ACTIVATION_LINES_REQUIRED",
    "ACTIVATION_COUNTER_REQUIRED",
    "ACTIVATION_REVIEWER_REQUIRED",
    "ACTIVATION_LIMIT_EXCEEDED",
    "ACTIVATION_PARTICIPANT_INACTIVE",
    "ACTIVATION_PARTICIPANT_ROLE_CHANGED",
    "ACTIVATION_LINE_INACTIVE",
    "ACTIVATION_LINE_OCCUPIED",
    "JOURNEY_NOT_ACTIVE",
    "JOURNEY_CLOSE_STALE_VERSION",
    "JOURNEY_CLOSE_PENDING_LINES",
    "JOURNEY_CLOSE_ACTIVE_RESERVATIONS",
    "JOURNEY_CLOSE_PENDING_CORRECTIONS",
    "JOURNEY_CLOSE_LIMIT_EXCEEDED",
    "JOURNEY_CLOSE_OCCUPATION_MISMATCH",
    "JOURNEY_CLOSE_IN_PROGRESS",
    "JOURNEY_CLOSE_SCOPE_CHANGED",
    "JOURNEY_CLOSE_LEASE_LOST",
    "JOURNEY_CLOSE_PROCESSING_FAILED",
    "JOURNEY_CLOSE_NOT_RETRYABLE",
    "DRAFT_CANCELLATION_REASON_REQUIRED",
    "DRAFT_CANCELLATION_STALE_VERSION",
    "DRAFT_CANCELLATION_INVALID_STATE",
    "DRAFT_CANCELLATION_OPERATIONAL_DATA_EXISTS",
    "DRAFT_REOPEN_STALE_VERSION",
    "DRAFT_REOPEN_INVALID_STATE",
    "DRAFT_REOPEN_NOT_ALLOWED",
    "USER_PROFILE_STALE_VERSION",
    "SELF_DEACTIVATION_FORBIDDEN",
    "SELF_ADMIN_ROLE_REMOVAL_FORBIDDEN",
    "LAST_ACTIVE_ADMIN_REQUIRED",
    "USER_ROLE_CHANGE_BLOCKED_ACTIVE_WORK",
    "USER_PROFILE_NO_CHANGE",
    "CATALOG_LOCATION_INACTIVE",
    "CATALOG_STALE_VERSION",
    "CATALOG_DUPLICATE_CODE",
    "CATALOG_PARENT_CYCLE",
    "CATALOG_LOCATION_HAS_ACTIVE_CHILDREN",
    "CATALOG_LOCATION_HAS_ACTIVE_LINES",
    "CATALOG_LINE_OCCUPIED",
    "CATALOG_NO_CHANGE",
    "INVENTORY_INITIAL_LINE_INACTIVE",
    "INVENTORY_INITIAL_STALE_VERSION",
    "INVENTORY_ALREADY_EXISTS",
    "INVENTORY_INITIAL_ZERO_NOT_ALLOWED",
    "INVENTORY_INITIAL_SOURCE_INVALID",
    "INVENTORY_INITIAL_OPERATIONAL_ACTIVITY",
    "MIGRATION_HASH_MISMATCH",
    "MIGRATION_PACKAGE_NOT_ELIGIBLE",
    "MIGRATION_IMPORT_LIMIT_EXCEEDED",
    "MIGRATION_HASH_ALREADY_IMPORTED",
    "MIGRATION_IMPORT_NOT_APPLIED",
    "MIGRATION_IMPORT_STALE_VERSION",
    "MIGRATION_REVERSAL_REASON_REQUIRED",
    "MIGRATION_REVERSAL_BLOCKED",
    "INVENTORY_REPORT_PENDING_DISCARDS",
    "INVENTORY_REPORT_COUNT_INCOMPATIBLE",
    "INVENTORY_REPORT_CONFIGURATION_INVALID",
    "INVENTORY_REPORT_NOT_RETRYABLE",
    "LOT_STALE_VERSION",
    "LOT_NOT_ACTIVE",
    "LOT_LINE_ALREADY_ASSIGNED",
    "LOT_LINE_LIMIT_EXCEEDED",
    "DRIVE_OAUTH_CONFIGURATION_REQUIRED",
    "DRIVE_OAUTH_SESSION_EXPIRED",
    "DRIVE_OAUTH_SESSION_IN_PROGRESS",
    "DRIVE_OAUTH_INVALID_GRANT",
    "DRIVE_OAUTH_NOT_CONNECTED"
  ].includes(code)) return "failed-precondition";
  if (["RESERVATION_NOT_ACTIVE", "LINE_RESERVATION_MISMATCH", "LINE_NOT_IN_COUNT"].includes(code)) {
    return "failed-precondition";
  }
  if (["RESERVATION_RELEASED", "RESERVATION_ALREADY_COUNTED", "RESERVATION_RELEASE_REASON_REQUIRED"].includes(code)) {
    return "failed-precondition";
  }
  if (["COUNT_NOT_PENDING_REVIEW", "COUNT_LINE_MISMATCH", "EXCEPTION_REASON_REQUIRED", "INVENTORY_NOT_FOUND"].includes(code)) {
    return "failed-precondition";
  }
  if (["COUNT_NOT_RETURNED", "ACTIVE_RESERVATION_EXISTS"].includes(code)) return "failed-precondition";
  if ([
    "DISCARD_NOT_PENDING_REVIEW",
    "DISCARD_STALE_INVENTORY",
    "DISCARD_EXCEEDS_INVENTORY"
  ].includes(code)) return "failed-precondition";
  if ([
    "CORRECTION_REASSIGNMENT_REASON_REQUIRED",
    "CORRECTION_REASSIGNMENT_NO_CHANGE"
  ].includes(code)) {
    return "failed-precondition";
  }
  if (["IDEMPOTENCY_CONFLICT", "USER_EMAIL_ALREADY_EXISTS"].includes(code)) return "already-exists";
  if (code === "ENVIRONMENT_NOT_ALLOWED") return "failed-precondition";
  if (code === "INTERNAL_ERROR") return "internal";
  if ([
    "USER_NOT_FOUND",
    "JOURNEY_NOT_FOUND",
    "JOURNEY_LINE_NOT_FOUND",
    "LINE_NOT_FOUND",
    "PARTICIPANT_NOT_FOUND",
    "ACTIVATION_PARTICIPANT_NOT_FOUND",
    "ACTIVATION_LINE_NOT_FOUND",
    "RESERVATION_NOT_FOUND",
    "COUNT_NOT_FOUND",
    "DISCARD_NOT_FOUND",
    "CATALOG_LOCATION_NOT_FOUND",
    "CATALOG_LINE_NOT_FOUND",
    "MIGRATION_IMPORT_NOT_FOUND",
    "INVENTORY_REPORT_NOT_FOUND",
    "JOURNEY_CLOSE_JOB_NOT_FOUND",
    "LOT_NOT_FOUND"
  ].includes(code)) {
    return "not-found";
  }
  return "permission-denied";
}

function toHttpsError(error: DomainError): HttpsError {
  return new HttpsError(httpsCodeFor(error.code), error.message, {code: error.code});
}

const reserveLineService = new ReserveLineService(firestore);
const sendCountService = new SendCountService(firestore);
const approveCountService = new ApproveCountService(firestore);
const returnCountService = new ReturnCountService(firestore);
const initiateCountCorrectionService = new InitiateCountCorrectionService(firestore);
const reassignCountCorrectionService = new ReassignCountCorrectionService(firestore);
const releaseReservationService = new ReleaseReservationService(firestore);
const listActiveJourneysService = new ListActiveJourneysService(firestore);
const createDraftJourneyService = new CreateDraftJourneyService(firestore);
const updateDraftJourneyLinesService = new UpdateDraftJourneyLinesService(firestore);
const listManageableJourneysService = new ListManageableJourneysService(firestore);
const listDraftJourneyParticipantsService = new ListDraftJourneyParticipantsService(firestore);
const updateDraftJourneyParticipantsService = new UpdateDraftJourneyParticipantsService(firestore);
const activateJourneyService = new ActivateJourneyService(firestore);
const processCloseJourneyService = new ProcessCloseJourneyService(firestore);
const closeJourneyService = new CloseJourneyService(firestore);
const retryCloseJourneyService = new RetryCloseJourneyService(firestore);
const cancelDraftJourneyService = new CancelDraftJourneyService(firestore);
const reopenCancelledJourneyService = new ReopenCancelledJourneyService(firestore);
const listManageableUsersService = new ListManageableUsersService(firestore);
const createManageableUserService = new CreateManageableUserService(firestore, adminAuth);
const updateUserStatusService = new UpdateUserStatusService(firestore);
const updateUserRoleService = new UpdateUserRoleService(firestore);
const listManageableCatalogService = new ListManageableCatalogService(firestore);
const createCatalogLocationService = new CreateCatalogLocationService(firestore);
const updateCatalogLocationService = new UpdateCatalogLocationService(firestore);
const createCatalogLineService = new CreateCatalogLineService(firestore);
const updateCatalogLineService = new UpdateCatalogLineService(firestore);
const listManageableLotsService = new ListManageableLotsService(firestore);
const createProductionLotService = new CreateProductionLotService(firestore);
const updateProductionLotLinesService = new UpdateProductionLotLinesService(firestore);
const listManageableCountStatisticsService = new ListManageableCountStatisticsService(firestore);
const registerInitialInventoryService = new RegisterInitialInventoryService(firestore);
const validateMigrationPackageService = new ValidateMigrationPackageService(firestore);
const importMigrationPackageService = new ImportMigrationPackageService(firestore);
const listMigrationImportsService = new ListMigrationImportsService(firestore);
const revertMigrationImportService = new RevertMigrationImportService(firestore);
const listDiscardLinesService = new ListDiscardLinesService(firestore);
const registerDiscardService = new RegisterDiscardService(firestore);
const approveDiscardService = new ApproveDiscardService(firestore);
const returnDiscardService = new ReturnDiscardService(firestore);
const getGoogleDriveConnectionStatusService = new GetGoogleDriveConnectionStatusService(firestore);

const {writer: oauthWriterServiceAccount, report: reportServiceAccount} =
  ["listarLotesAdministrables", "listarEstadisticasConteos", "crearLoteProductivo", "actualizarLineasLote",
    "importarPaqueteMigracion", "validarPaqueteMigracion", "listarCatalogoAdministrable"]
    .includes(process.env.FUNCTION_TARGET ?? "")
    ? {}
    : driveOAuthServiceAccountsFromEnvironment();
const oauthWriterOptions = oauthWriterServiceAccount
  ? {region: "us-central1", serviceAccount: oauthWriterServiceAccount}
  : {region: "us-central1"};
const oauthReaderOptions = reportServiceAccount
  ? {region: "us-central1", serviceAccount: reportServiceAccount}
  : {region: "us-central1"};
export const importarPaqueteMigracion = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await importMigrationPackageService.execute(
      parseImportMigrationPackageRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en importarPaqueteMigracion", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarImportacionesMigracion = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListMigrationImportsRequest(request.data);
    return await listMigrationImportsService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarImportacionesMigracion", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const revertirImportacionMigracion = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await revertMigrationImportService.execute(
      parseRevertMigrationImportRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en revertirImportacionMigracion", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const validarPaqueteMigracion = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await validateMigrationPackageService.execute(request.data, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en validarPaqueteMigracion", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const registrarInventarioInicial = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await registerInitialInventoryService.execute(
      parseRegisterInitialInventoryRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en registrarInventarioInicial", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarCatalogoAdministrable = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListManageableCatalogRequest(request.data);
    return await listManageableCatalogService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarCatalogoAdministrable", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const crearUbicacion = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await createCatalogLocationService.execute(
      parseCreateCatalogLocationRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en crearUbicacion", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const actualizarUbicacion = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await updateCatalogLocationService.execute(
      parseUpdateCatalogLocationRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en actualizarUbicacion", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const crearLinea = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await createCatalogLineService.execute(parseCreateCatalogLineRequest(request.data), {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en crearLinea", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const actualizarLinea = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await updateCatalogLineService.execute(parseUpdateCatalogLineRequest(request.data), {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en actualizarLinea", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarLotesAdministrables = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListManageableLotsRequest(request.data);
    return await listManageableLotsService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarLotesAdministrables", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarEstadisticasConteos = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListManageableLotsRequest(request.data);
    return await listManageableCountStatisticsService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarEstadisticasConteos", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const crearLoteProductivo = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await createProductionLotService.execute(
      parseCreateProductionLotRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en crearLoteProductivo", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const actualizarLineasLote = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await updateProductionLotLinesService.execute(
      parseUpdateProductionLotLinesRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en actualizarLineasLote", {errorName: error instanceof Error ? error.name : "UnknownError"});
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarUsuariosAdministrables = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListManageableUsersRequest(request.data);
    return await listManageableUsersService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarUsuariosAdministrables", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const crearUsuarioAdministrable = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseCreateManageableUserRequest(request.data);
    return await createManageableUserService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en crearUsuarioAdministrable", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const actualizarEstadoUsuario = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseUpdateUserStatusRequest(request.data);
    return await updateUserStatusService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en actualizarEstadoUsuario", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const actualizarRolUsuario = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseUpdateUserRoleRequest(request.data);
    return await updateUserRoleService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en actualizarRolUsuario", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const cancelarJornadaBorrador = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseCancelDraftJourneyRequest(request.data);
    return await cancelDraftJourneyService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en cancelarJornadaBorrador", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const reabrirJornadaCancelada = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseReopenCancelledJourneyRequest(request.data);
    return await reopenCancelledJourneyService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en reabrirJornadaCancelada", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const cerrarJornada = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseCloseJourneyRequest(request.data);
    return await closeJourneyService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en cerrarJornada", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const reintentarCierreJornada = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseRetryCloseJourneyRequest(request.data);
    return await retryCloseJourneyService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en reintentarCierreJornada", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const activarJornada = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseActivateJourneyRequest(request.data);
    return await activateJourneyService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en activarJornada", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarParticipantesJornadaBorrador = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseListDraftJourneyParticipantsRequest(request.data);
    return await listDraftJourneyParticipantsService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarParticipantesJornadaBorrador", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const actualizarParticipantesJornadaBorrador = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseUpdateDraftJourneyParticipantsRequest(request.data);
    return await updateDraftJourneyParticipantsService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en actualizarParticipantesJornadaBorrador", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const crearJornadaBorrador = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseCreateDraftJourneyRequest(request.data);
    return await createDraftJourneyService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en crearJornadaBorrador", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const actualizarLineasJornadaBorrador = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseUpdateDraftJourneyLinesRequest(request.data);
    return await updateDraftJourneyLinesService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en actualizarLineasJornadaBorrador", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarJornadasAdministrables = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListManageableJourneysRequest(request.data);
    return await listManageableJourneysService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarJornadasAdministrables", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarJornadasActivas = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListActiveJourneysRequest(request.data);
    return await listActiveJourneysService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarJornadasActivas", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const reservarLinea = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseReserveLineRequest(request.data);
    return await reserveLineService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en reservarLinea", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const enviarConteo = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseSendCountRequest(request.data);
    return await sendCountService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en enviarConteo", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const iniciarCorreccionConteo = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseInitiateCountCorrectionRequest(request.data);
    return await initiateCountCorrectionService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en iniciarCorreccionConteo", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const reasignarCorreccionConteo = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseReassignCountCorrectionRequest(request.data);
    return await reassignCountCorrectionService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en reasignarCorreccionConteo", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const liberarReservaLinea = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseReleaseReservationRequest(request.data);
    return await releaseReservationService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en liberarReservaLinea", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const aprobarConteo = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseApproveCountRequest(request.data);
    return await approveCountService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en aprobarConteo", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const devolverConteo = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const payload = parseReturnCountRequest(request.data);
    return await returnCountService.execute(payload, {actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en devolverConteo", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarLineasDescarte = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListDiscardLinesRequest(request.data);
    return await listDiscardLinesService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarLineasDescarte", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const registrarDescarte = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await registerDiscardService.execute(
      parseRegisterDiscardRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en registrarDescarte", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const aprobarDescarte = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await approveDiscardService.execute(
      parseApproveDiscardRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en aprobarDescarte", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const devolverDescarte = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await returnDiscardService.execute(
      parseReturnDiscardRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en devolverDescarte", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const iniciarConexionGoogleDrive = onCall(oauthWriterOptions, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await new StartGoogleDriveOAuthService(firestore).execute(
      parseStartGoogleDriveOAuthRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en iniciarConexionGoogleDrive", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const completarConexionGoogleDrive = onCall(oauthWriterOptions, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await new CompleteGoogleDriveOAuthService(firestore).execute(
      parseCompleteGoogleDriveOAuthRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en completarConexionGoogleDrive", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const obtenerEstadoConexionGoogleDrive = onCall(oauthWriterOptions, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseGoogleDriveConnectionStatusRequest(request.data);
    return await getGoogleDriveConnectionStatusService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en obtenerEstadoConexionGoogleDrive", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const revocarConexionGoogleDrive = onCall(oauthReaderOptions, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    return await new RevokeGoogleDriveOAuthService(firestore).execute(
      parseRevokeGoogleDriveOAuthRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en revocarConexionGoogleDrive", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const listarInformesInventario = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    parseListInventoryReportsRequest(request.data);
    const {ListInventoryReportsService} = await import("./domain/inventoryReports.js");
    const listInventoryReportsService = new ListInventoryReportsService(firestore);
    return await listInventoryReportsService.execute({actorId: request.auth.uid});
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en listarInformesInventario", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const reintentarInformeInventario = onCall({region: "us-central1"}, async (request) => {
  try {
    assertRuntimeEnvironment();
    if (!request.auth?.uid) throw domainErrors.unauthenticated();
    const {RetryInventoryReportService} = await import("./domain/inventoryReports.js");
    const retryInventoryReportService = new RetryInventoryReportService(firestore);
    return await retryInventoryReportService.execute(
      parseRetryInventoryReportRequest(request.data), {actorId: request.auth.uid}
    );
  } catch (error) {
    if (error instanceof DomainError) throw toHttpsError(error);
    logger.error("Fallo interno en reintentarInformeInventario", {
      errorName: error instanceof Error ? error.name : "UnknownError"
    });
    throw toHttpsError(domainErrors.internal());
  }
});

export const procesarInformeInventario = onDocumentWritten({
  ...oauthReaderOptions,
  document: "informesInventario/{informeId}",
  retry: true
}, async (event) => {
  assertRuntimeEnvironment();
  const beforeState = event.data?.before.data()?.estado;
  const afterState = event.data?.after.data()?.estado;
  if (afterState !== "PENDIENTE" || beforeState === "PENDIENTE") return;
  const {ProcessInventoryReportService} = await import("./domain/inventoryReports.js");
  const processInventoryReportService = new ProcessInventoryReportService(firestore);
  await processInventoryReportService.execute(event.params.informeId);
});

export const procesarCierreJornada = onDocumentWritten({
  region: "us-central1",
  document: "trabajosCierreJornada/{trabajoId}",
  retry: true
}, async (event) => {
  assertRuntimeEnvironment();
  const beforeState = event.data?.before.data()?.estado;
  const afterState = event.data?.after.data()?.estado;
  if (afterState !== "PENDIENTE" || beforeState === "PENDIENTE") return;
  await processCloseJourneyService.processTriggered(
    event.params.trabajoId,
    event.data?.after.data()?.huellaAlcance
  );
});

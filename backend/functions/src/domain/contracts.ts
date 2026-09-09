export type UserRole = "AUXILIAR" | "SUPERVISOR" | "ADMINISTRADOR";

export type InventoryDeadPlantsSource = "CONTEO_FISICO" | "DESCARTES_APROBADOS";

export interface InventoryReportConfiguration {
  readonly habilitado: true;
  readonly mes: number;
  readonly anio: number;
  readonly fuentePlantasMuertas: InventoryDeadPlantsSource;
}

export type InventoryReportStatus =
  | "PENDIENTE"
  | "PROCESANDO"
  | "COMPLETADO"
  | "ERROR_REINTENTABLE"
  | "ERROR_PERMANENTE";

export type CentralLineState =
  | "DISPONIBLE"
  | "EN_CONTEO"
  | "PENDIENTE_REVISION"
  | "DEVUELTA"
  | "APROBADA";

export type ControlledErrorCode =
  | "UNAUTHENTICATED"
  | "INVALID_ARGUMENT"
  | "USER_NOT_FOUND"
  | "USER_INACTIVE"
  | "PERMISSION_DENIED"
  | "JOURNEY_NOT_FOUND"
  | "JOURNEY_NOT_ACTIVE"
  | "JOURNEY_NOT_DRAFT"
  | "JOURNEY_NAME_REQUIRED"
  | "JOURNEY_DRAFT_ACCESS_DENIED"
  | "JOURNEY_ACCESS_DENIED"
  | "JOURNEY_LINE_NOT_FOUND"
  | "LINE_NOT_FOUND"
  | "LINE_INACTIVE"
  | "LINE_ALREADY_IN_ACTIVE_JOURNEY"
  | "DUPLICATE_LINE_IDS"
  | "PARTICIPANT_NOT_FOUND"
  | "PARTICIPANT_INACTIVE"
  | "DUPLICATE_PARTICIPANT_IDS"
  | "ACTIVATION_STALE_SUMMARY"
  | "ACTIVATION_SELECTIONS_INCOMPLETE"
  | "ACTIVATION_LINES_REQUIRED"
  | "ACTIVATION_COUNTER_REQUIRED"
  | "ACTIVATION_REVIEWER_REQUIRED"
  | "ACTIVATION_LIMIT_EXCEEDED"
  | "ACTIVATION_PARTICIPANT_NOT_FOUND"
  | "ACTIVATION_PARTICIPANT_INACTIVE"
  | "ACTIVATION_PARTICIPANT_ROLE_CHANGED"
  | "ACTIVATION_LINE_NOT_FOUND"
  | "ACTIVATION_LINE_INACTIVE"
  | "ACTIVATION_LINE_OCCUPIED"
  | "JOURNEY_CLOSE_ACCESS_DENIED"
  | "JOURNEY_CLOSE_STALE_VERSION"
  | "JOURNEY_CLOSE_PENDING_LINES"
  | "JOURNEY_CLOSE_ACTIVE_RESERVATIONS"
  | "JOURNEY_CLOSE_PENDING_CORRECTIONS"
  | "JOURNEY_CLOSE_LIMIT_EXCEEDED"
  | "JOURNEY_CLOSE_OCCUPATION_MISMATCH"
  | "JOURNEY_CLOSE_IN_PROGRESS"
  | "JOURNEY_CLOSE_JOB_NOT_FOUND"
  | "JOURNEY_CLOSE_SCOPE_CHANGED"
  | "JOURNEY_CLOSE_LEASE_LOST"
  | "JOURNEY_CLOSE_PROCESSING_FAILED"
  | "JOURNEY_CLOSE_NOT_RETRYABLE"
  | "DRAFT_CANCELLATION_REASON_REQUIRED"
  | "DRAFT_CANCELLATION_STALE_VERSION"
  | "DRAFT_CANCELLATION_INVALID_STATE"
  | "DRAFT_CANCELLATION_OPERATIONAL_DATA_EXISTS"
  | "DRAFT_REOPEN_STALE_VERSION"
  | "DRAFT_REOPEN_INVALID_STATE"
  | "DRAFT_REOPEN_NOT_ALLOWED"
  | "USER_PROFILE_STALE_VERSION"
  | "SELF_DEACTIVATION_FORBIDDEN"
  | "SELF_ADMIN_ROLE_REMOVAL_FORBIDDEN"
  | "LAST_ACTIVE_ADMIN_REQUIRED"
  | "USER_ROLE_CHANGE_BLOCKED_ACTIVE_WORK"
  | "USER_PROFILE_NO_CHANGE"
  | "USER_EMAIL_ALREADY_EXISTS"
  | "USER_EMAIL_INVALID"
  | "USER_PASSWORD_WEAK"
  | "CATALOG_LOCATION_NOT_FOUND"
  | "CATALOG_LOCATION_INACTIVE"
  | "CATALOG_LINE_NOT_FOUND"
  | "CATALOG_STALE_VERSION"
  | "CATALOG_DUPLICATE_CODE"
  | "CATALOG_PARENT_CYCLE"
  | "CATALOG_LOCATION_HAS_ACTIVE_CHILDREN"
  | "CATALOG_LOCATION_HAS_ACTIVE_LINES"
  | "CATALOG_LINE_OCCUPIED"
  | "CATALOG_NO_CHANGE"
  | "LOT_NOT_FOUND"
  | "LOT_STALE_VERSION"
  | "LOT_NOT_ACTIVE"
  | "LOT_LINE_ALREADY_ASSIGNED"
  | "LOT_LINE_LIMIT_EXCEEDED"
  | "INVENTORY_INITIAL_LINE_INACTIVE"
  | "INVENTORY_INITIAL_STALE_VERSION"
  | "INVENTORY_ALREADY_EXISTS"
  | "INVENTORY_INITIAL_ZERO_NOT_ALLOWED"
  | "INVENTORY_INITIAL_SOURCE_INVALID"
  | "INVENTORY_INITIAL_OPERATIONAL_ACTIVITY"
  | "MIGRATION_HASH_MISMATCH"
  | "MIGRATION_PACKAGE_NOT_ELIGIBLE"
  | "MIGRATION_IMPORT_LIMIT_EXCEEDED"
  | "MIGRATION_HASH_ALREADY_IMPORTED"
  | "MIGRATION_IMPORT_NOT_FOUND"
  | "MIGRATION_IMPORT_NOT_APPLIED"
  | "MIGRATION_IMPORT_STALE_VERSION"
  | "MIGRATION_REVERSAL_REASON_REQUIRED"
  | "MIGRATION_REVERSAL_BLOCKED"
  | "LINE_NOT_AVAILABLE"
  | "RESERVATION_NOT_FOUND"
  | "RESERVATION_NOT_ACTIVE"
  | "RESERVATION_RELEASED"
  | "RESERVATION_RELEASE_NOT_ALLOWED"
  | "RESERVATION_RELEASE_REASON_REQUIRED"
  | "RESERVATION_ALREADY_COUNTED"
  | "RESERVATION_ACCESS_DENIED"
  | "DEVICE_MISMATCH"
  | "INVALID_RESERVATION_TOKEN"
  | "LINE_RESERVATION_MISMATCH"
  | "LINE_NOT_IN_COUNT"
  | "COUNT_NOT_FOUND"
  | "COUNT_NOT_RETURNED"
  | "COUNT_AUTHOR_MISMATCH"
  | "CORRECTION_RESPONSIBLE_MISMATCH"
  | "CORRECTION_REASSIGNMENT_NOT_ALLOWED"
  | "CORRECTION_ASSIGNEE_INACTIVE"
  | "CORRECTION_ASSIGNEE_UNAUTHORIZED"
  | "CORRECTION_REASSIGNMENT_REASON_REQUIRED"
  | "CORRECTION_REASSIGNMENT_NO_CHANGE"
  | "COUNT_NOT_PENDING_REVIEW"
  | "COUNT_LINE_MISMATCH"
  | "REVIEW_NOT_ALLOWED"
  | "SELF_APPROVAL_FORBIDDEN"
  | "EXCEPTION_REASON_REQUIRED"
  | "RETURN_REASON_REQUIRED"
  | "INVENTORY_NOT_FOUND"
  | "DISCARD_NOT_FOUND"
  | "DISCARD_NOT_PENDING_REVIEW"
  | "DISCARD_REVIEW_NOT_ALLOWED"
  | "DISCARD_STALE_INVENTORY"
  | "DISCARD_EXCEEDS_INVENTORY"
  | "DISCARD_TOTAL_REQUIRED"
  | "DISCARD_CAUSE_REQUIRED"
  | "DISCARD_CAUSE_EXCEEDS_TOTAL"
  | "COUNT_DEAD_PLANTS_REQUIRED"
  | "COUNT_DEAD_PLANTS_NOT_ALLOWED"
  | "INVENTORY_REPORT_NOT_FOUND"
  | "INVENTORY_REPORT_ACCESS_DENIED"
  | "INVENTORY_REPORT_NOT_RETRYABLE"
  | "INVENTORY_REPORT_PENDING_DISCARDS"
  | "INVENTORY_REPORT_COUNT_INCOMPATIBLE"
  | "INVENTORY_REPORT_CONFIGURATION_INVALID"
  | "DRIVE_OAUTH_CONFIGURATION_REQUIRED"
  | "DRIVE_OAUTH_SESSION_EXPIRED"
  | "DRIVE_OAUTH_SESSION_IN_PROGRESS"
  | "DRIVE_OAUTH_STATE_INVALID"
  | "DRIVE_OAUTH_SCOPE_INVALID"
  | "DRIVE_OAUTH_ACCOUNT_MISMATCH"
  | "DRIVE_OAUTH_SELECTION_INVALID"
  | "DRIVE_OAUTH_INVALID_GRANT"
  | "DRIVE_OAUTH_NOT_CONNECTED"
  | "ACTIVE_RESERVATION_EXISTS"
  | "IDEMPOTENCY_CONFLICT"
  | "ENVIRONMENT_NOT_ALLOWED"
  | "INTERNAL_ERROR";

export interface ReserveLineRequest {
  readonly jornadaLineaId: string;
  readonly dispositivoId: string;
  readonly claveIdempotencia: string;
}

export interface VisibleLocation {
  readonly vivero: string;
  readonly modulo: string;
  readonly cama: string;
  readonly linea: string;
  readonly nombreVisible: string;
  readonly orden: number;
}

export interface ReserveLineResult {
  readonly reservaId: string;
  readonly jornadaId: string;
  readonly jornadaLineaId: string;
  readonly estadoCentral: "EN_CONTEO";
  readonly tokenReserva: string;
  readonly reservadaEn: string;
  readonly version: number;
  readonly ubicacion: VisibleLocation;
}

export interface InitiateCountCorrectionRequest {
  readonly conteoId: string;
  readonly dispositivoId: string;
  readonly claveIdempotencia: string;
}

export interface InitiateCountCorrectionResult {
  readonly reservaId: string;
  readonly jornadaId: string;
  readonly jornadaLineaId: string;
  readonly conteoAnteriorId: string;
  readonly estadoCentral: "EN_CONTEO";
  readonly tipoReserva: "CORRECCION";
  readonly tokenReserva: string;
  readonly reservadaEn: string;
  readonly version: number;
  readonly versionConteoSiguiente: number;
  readonly ubicacion: VisibleLocation;
}

export interface ReassignCountCorrectionRequest {
  readonly conteoId: string;
  readonly nuevoUsuarioId: string;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface ReassignCountCorrectionResult {
  readonly reasignacionId: string;
  readonly conteoId: string;
  readonly jornadaLineaId: string;
  readonly autorOriginalUsuarioId: string;
  readonly responsableCorreccionUsuarioId: string;
  readonly responsableCorreccionNombreVisible: string;
  readonly actorUsuarioId: string;
  readonly motivo: string;
  readonly versionLinea: number;
  readonly reasignadaEn: string;
}

export interface SendCountRequest {
  readonly reservaId: string;
  readonly tokenReserva: string;
  readonly dispositivoId: string;
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly plantasMuertas?: number;
  readonly observaciones?: string;
  readonly timestampDispositivo: string;
  readonly claveIdempotencia: string;
}

export interface SendCountResult {
  readonly conteoId: string;
  readonly jornadaLineaId: string;
  readonly estadoCentral: "PENDIENTE_REVISION";
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly plantasMuertas?: number;
  readonly total: number;
  readonly versionConteo: number;
  readonly versionLinea: number;
  readonly recibidoEn: string;
}

/** Contexto construido exclusivamente desde Authentication y fuentes centrales. */
export interface TrustedOperationContext {
  readonly actorId: string;
}

export interface ActiveJourneySummary {
  readonly jornadaId: string;
  readonly nombreVisible: string;
  readonly estado: "ACTIVA";
  readonly rolEfectivo: UserRole;
  readonly puedeContar: boolean;
  readonly cantidadLineas: number;
  readonly version: number;
  readonly puedeCerrar: boolean;
  readonly configuracionInformeInventario?: InventoryReportConfiguration;
  readonly cantidadDescartesPendientes?: number;
}

export interface ListActiveJourneysResult {
  readonly jornadas: readonly ActiveJourneySummary[];
}

export interface CreateDraftJourneyRequest {
  readonly nombreVisible: string;
  readonly configuracionInformeInventario?: InventoryReportConfiguration;
  readonly claveIdempotencia: string;
}

export interface DraftJourneySummary {
  readonly jornadaId: string;
  readonly nombreVisible: string;
  readonly estado: "BORRADOR";
  readonly creadorUsuarioId: string;
  readonly creadorNombreVisible: string;
  readonly version: number;
  readonly cantidadLineas: number;
  readonly lineaIds: readonly string[];
  readonly creadaEn: string;
  readonly actualizadaEn: string;
  readonly configuracionInformeInventario?: InventoryReportConfiguration;
}

export interface CancelledDraftJourneySummary {
  readonly jornadaId: string;
  readonly nombreVisible: string;
  readonly estado: "INACTIVA";
  readonly tipoInactivacion: "CANCELACION_BORRADOR";
  readonly creadorUsuarioId: string;
  readonly creadorNombreVisible: string;
  readonly version: number;
  readonly cantidadLineas: number;
  readonly lineaIds: readonly string[];
  readonly participantes: readonly DraftParticipant[];
  readonly cancelacionId: string;
  readonly canceladaPorUsuarioId: string;
  readonly canceladaPorNombreVisible: string;
  readonly motivoCancelacion: string;
  readonly canceladaEn: string;
  readonly creadaEn: string;
  readonly actualizadaEn: string;
  readonly configuracionInformeInventario?: InventoryReportConfiguration;
}

export interface ClosingJourneySummary {
  readonly jornadaId: string;
  readonly nombreVisible: string;
  readonly estado: "CERRANDO";
  readonly creadorUsuarioId: string;
  readonly creadorNombreVisible: string;
  readonly version: number;
  readonly trabajoCierreId: string;
  readonly estadoTrabajo: "PENDIENTE" | "PROCESANDO" | "ERROR" | "COMPLETADO";
  readonly fase: "LINEAS" | "OCUPACIONES" | "AUTORIZACIONES" | "FINALIZAR" | "COMPLETADO";
  readonly cursor: number;
  readonly cantidadLineas: number;
  readonly cantidadOcupaciones: number;
  readonly cantidadAutorizaciones: number;
  readonly lineasProcesadas: number;
  readonly ocupacionesProcesadas: number;
  readonly autorizacionesProcesadas: number;
  readonly intentos: number;
  readonly errorCodigo?: string;
  readonly errorMensaje?: string;
  readonly actualizadaEn: string;
  readonly puedeReintentar: boolean;
}

export type CreateDraftJourneyResult = DraftJourneySummary;

export interface UpdateDraftJourneyLinesRequest {
  readonly jornadaId: string;
  readonly lineaIds: readonly string[];
  readonly claveIdempotencia: string;
}

export interface UpdateDraftJourneyLinesResult {
  readonly jornadaId: string;
  readonly estado: "BORRADOR";
  readonly version: number;
  readonly cantidadLineas: number;
  readonly lineaIds: readonly string[];
  readonly actualizadaEn: string;
}

export interface DraftCatalogLine {
  readonly lineaId: string;
  readonly nombreVisible: string;
  readonly seleccionable: boolean;
  readonly motivoNoSeleccionable?: "JORNADA_ACTIVA" | "JORNADA_CERRANDO" | "LINEA_INACTIVA";
  readonly ubicacion: VisibleLocation;
}

export interface ListManageableJourneysResult {
  readonly jornadas: readonly DraftJourneySummary[];
  readonly jornadasCanceladas: readonly CancelledDraftJourneySummary[];
  readonly jornadasCerrando: readonly ClosingJourneySummary[];
  readonly lineasCatalogo: readonly DraftCatalogLine[];
}

export interface ListDraftJourneyParticipantsRequest {
  readonly jornadaId: string;
}

export interface DraftParticipantInput {
  readonly usuarioId: string;
  readonly puedeContar: boolean;
}

export interface DraftParticipant extends DraftParticipantInput {
  readonly nombreVisible: string;
  readonly rol: UserRole;
}

export interface DraftParticipantCatalogEntry {
  readonly usuarioId: string;
  readonly nombreVisible: string;
  readonly rol: UserRole;
}

export interface ListDraftJourneyParticipantsResult {
  readonly jornadaId: string;
  readonly estado: "BORRADOR";
  readonly version: number;
  readonly versionSeleccionLineas: number;
  readonly versionSeleccionParticipantes: number;
  readonly participantes: readonly DraftParticipant[];
  readonly usuariosActivos: readonly DraftParticipantCatalogEntry[];
}

export interface UpdateDraftJourneyParticipantsRequest {
  readonly jornadaId: string;
  readonly participantes: readonly DraftParticipantInput[];
  readonly claveIdempotencia: string;
}

export interface UpdateDraftJourneyParticipantsResult {
  readonly jornadaId: string;
  readonly estado: "BORRADOR";
  readonly version: number;
  readonly cantidadParticipantes: number;
  readonly participantes: readonly DraftParticipant[];
  readonly actualizadaEn: string;
}

export interface ActivateJourneyRequest {
  readonly jornadaId: string;
  readonly versionJornadaEsperada: number;
  readonly versionSeleccionLineasEsperada: number;
  readonly versionSeleccionParticipantesEsperada: number;
  readonly claveIdempotencia: string;
}

export interface ActivateJourneyResult {
  readonly jornadaId: string;
  readonly estado: "ACTIVA";
  readonly version: number;
  readonly cantidadLineas: number;
  readonly cantidadParticipantes: number;
  readonly jornadaLineaIds: readonly string[];
  readonly participanteIds: readonly string[];
  readonly activadaEn: string;
}

export interface InventoryReportSummary {
  readonly informeId: string;
  readonly jornadaId: string;
  readonly jornadaNombreVisible: string;
  readonly estado: InventoryReportStatus;
  readonly mes: number;
  readonly anio: number;
  readonly fuentePlantasMuertas: InventoryDeadPlantsSource;
  readonly intentos: number;
  readonly errorCodigo?: string;
  readonly errorMensaje?: string;
  readonly archivoNombre?: string;
  readonly archivoEnlace?: string;
  readonly creadoEn: string;
  readonly actualizadoEn: string;
  readonly finalizadoEn?: string;
}

export interface CloseJourneyRequest {
  readonly jornadaId: string;
  readonly versionEsperada: number;
  readonly claveIdempotencia: string;
}

export interface ClosingJourneyResult {
  readonly jornadaId: string;
  readonly estado: "CERRANDO";
  readonly version: number;
  readonly trabajoCierreId: string;
  readonly huellaAlcance: string;
  readonly cantidadLineas: number;
  readonly cantidadAutorizaciones: number;
  readonly cantidadOcupaciones: number;
  readonly fase: "LINEAS" | "OCUPACIONES" | "AUTORIZACIONES" | "FINALIZAR";
  readonly cursor: number;
  readonly lineasProcesadas: number;
  readonly ocupacionesProcesadas: number;
  readonly autorizacionesProcesadas: number;
  readonly intentos: number;
  readonly iniciadoEn: string;
  readonly actualizadoEn: string;
}

export interface ClosedJourneyResult {
  readonly jornadaId: string;
  readonly estado: "INACTIVA";
  readonly version: number;
  readonly cantidadLineas: number;
  readonly cantidadAutorizaciones: number;
  readonly ocupacionesLiberadas: number;
  readonly cerradaEn: string;
  readonly informeInventario?: InventoryReportSummary;
}

export type CloseJourneyResult = ClosingJourneyResult | ClosedJourneyResult;

export interface RetryCloseJourneyRequest {
  readonly jornadaId: string;
  readonly versionEsperada: number;
  readonly claveIdempotencia: string;
}

export interface CancelDraftJourneyRequest {
  readonly jornadaId: string;
  readonly versionEsperada: number;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface CancelDraftJourneyResult {
  readonly jornadaId: string;
  readonly estado: "INACTIVA";
  readonly tipoInactivacion: "CANCELACION_BORRADOR";
  readonly version: number;
  readonly cancelacionId: string;
  readonly motivo: string;
  readonly canceladaPorUsuarioId: string;
  readonly canceladaPorNombreVisible: string;
  readonly canceladaEn: string;
}

export interface ReopenCancelledJourneyRequest {
  readonly jornadaId: string;
  readonly versionEsperada: number;
  readonly claveIdempotencia: string;
}

export interface ReopenCancelledJourneyResult {
  readonly jornadaId: string;
  readonly estado: "BORRADOR";
  readonly version: number;
  readonly cancelacionAnteriorId: string;
  readonly reabiertaEn: string;
}

export type UserRoleChangeBlocker = "JORNADA_ACTIVA" | "RESERVA_ACTIVA" | "CORRECCION_PENDIENTE";

export interface UserActiveWorkSummary {
  readonly jornadasActivas: number;
  readonly reservasActivas: number;
  readonly correccionesPendientes: number;
  readonly tieneTrabajoActivo: boolean;
  readonly bloqueosCambioRol: readonly UserRoleChangeBlocker[];
}

export interface ManageableUserSummary {
  readonly usuarioId: string;
  readonly nombreVisible: string;
  readonly rol: UserRole;
  readonly activo: boolean;
  readonly version: number;
  readonly puedeCambiarRol: boolean;
  readonly resumenTrabajoActivo: UserActiveWorkSummary;
}

export interface ListManageableUsersResult {
  readonly usuarios: readonly ManageableUserSummary[];
}

export interface CreateManageableUserRequest {
  readonly nombreVisible: string;
  readonly correo: string;
  readonly password: string;
  readonly rol: UserRole;
  readonly claveIdempotencia: string;
}

export interface CreateManageableUserResult extends ManageableUserSummary {
  readonly operacion: "USUARIO_CREADO";
  readonly creadoEn: string;
}

export interface UpdateUserStatusRequest {
  readonly usuarioId: string;
  readonly versionEsperada: number;
  readonly nuevoEstado: "ACTIVO" | "INACTIVO";
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface UpdateUserStatusResult extends ManageableUserSummary {
  readonly operacion: "ESTADO_USUARIO_ACTUALIZADO";
  readonly actualizadoEn: string;
}

export interface UpdateUserRoleRequest {
  readonly usuarioId: string;
  readonly versionEsperada: number;
  readonly nuevoRol: UserRole;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface UpdateUserRoleResult extends ManageableUserSummary {
  readonly operacion: "ROL_USUARIO_ACTUALIZADO";
  readonly actualizadoEn: string;
}

export interface CatalogLocationSummary {
  readonly ubicacionId: string;
  readonly codigo: string;
  readonly tipo: string;
  readonly ubicacionPadreId: string | null;
  readonly nombreVisible: string;
  readonly orden: number;
  readonly activa: boolean;
  readonly version: number;
  readonly cantidadHijosActivos: number;
  readonly cantidadLineasActivas: number;
}

export interface CatalogLineSummary {
  readonly lineaId: string;
  readonly ubicacionId: string;
  readonly codigo: string;
  readonly nombreVisible: string;
  readonly orden: number;
  readonly activa: boolean;
  readonly version: number;
  readonly ocupadaEnJornadaActiva: boolean;
  readonly seleccionesBorrador: number;
  readonly inventario: CatalogLineInventorySummary | null;
  readonly elegibleInventarioInicial: boolean;
  readonly motivoNoElegibleInventarioInicial: string | null;
}

export interface CatalogLineInventorySummary extends InventoryValues {
  readonly version: number;
  readonly origen: string;
  readonly actorUsuarioId: string;
  readonly actorNombreVisible: string;
  readonly actualizadoEn: string;
  readonly referenciaFuenteInicial: string | null;
  readonly plantasMuertasIniciales?: number;
}

export interface ListManageableCatalogResult {
  readonly ubicaciones: readonly CatalogLocationSummary[];
  readonly lineas: readonly CatalogLineSummary[];
}

export interface CreateCatalogLocationRequest {
  readonly codigo: string;
  readonly tipo: string;
  readonly ubicacionPadreId: string | null;
  readonly nombreVisible: string;
  readonly orden: number;
  readonly claveIdempotencia: string;
}

export interface UpdateCatalogLocationRequest {
  readonly ubicacionId: string;
  readonly versionEsperada: number;
  readonly nombreVisible: string;
  readonly orden: number;
  readonly activa: boolean;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface CatalogLocationResult extends CatalogLocationSummary {
  readonly operacion: "UBICACION_CREADA" | "UBICACION_ACTUALIZADA";
  readonly actualizadaEn: string;
}

export interface CreateCatalogLineRequest {
  readonly ubicacionId: string;
  readonly codigo: string;
  readonly nombreVisible: string;
  readonly orden: number;
  readonly claveIdempotencia: string;
}

export interface UpdateCatalogLineRequest {
  readonly lineaId: string;
  readonly versionEsperada: number;
  readonly nombreVisible: string;
  readonly orden: number;
  readonly activa: boolean;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface CatalogLineResult extends CatalogLineSummary {
  readonly operacion: "LINEA_CREADA" | "LINEA_ACTUALIZADA";
  readonly actualizadaEn: string;
}

export type ProductionLotState = "ACTIVO" | "FINALIZADO";

export interface ProductionLotInventorySummary extends InventoryValues {
  readonly lineasConInventario: number;
  readonly lineasSinInventario: number;
}

export interface ProductionLotSummary {
  readonly tipoLote?: "SIEMBRA" | "INJERTACION";
  readonly loteId: string;
  readonly nombreVisible: string;
  readonly fechaSiembra: string;
  readonly especie: string | null;
  readonly variedad: string | null;
  readonly estado: ProductionLotState;
  readonly version: number;
  readonly lineaIds: readonly string[];
  readonly inventario: ProductionLotInventorySummary;
  readonly creadoPorUsuarioId: string;
  readonly creadoEn: string;
  readonly actualizadoEn: string;
}

export interface ListManageableLotsResult {
  readonly lotes: readonly ProductionLotSummary[];
}

export interface CreateProductionLotRequest {
  readonly tipoLote?: "SIEMBRA" | "INJERTACION";
  readonly nombreVisible: string;
  readonly fechaSiembra: string;
  readonly especie: string | null;
  readonly variedad: string | null;
  readonly claveIdempotencia: string;
}

export interface CreateProductionLotResult extends ProductionLotSummary {
  readonly operacion: "LOTE_CREADO";
}

export interface UpdateProductionLotLinesRequest {
  readonly loteId: string;
  readonly versionEsperada: number;
  readonly lineaIds: readonly string[];
  readonly claveIdempotencia: string;
}

export interface UpdateProductionLotLinesResult extends ProductionLotSummary {
  readonly operacion: "LINEAS_LOTE_ACTUALIZADAS";
}

export interface CountStatisticsGroup {
  readonly clave: string;
  readonly nombreVisible: string;
  readonly cantidadConteos: number;
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly total: number;
}

export interface ManageableCountStatisticsResult {
  readonly cantidadConteosVigentes: number;
  readonly cantidadConteosHistoricos: number;
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly total: number;
  readonly porEstado: readonly CountStatisticsGroup[];
  readonly porAutor: readonly CountStatisticsGroup[];
  readonly porLote: readonly CountStatisticsGroup[];
}

export interface RegisterInitialInventoryRequest {
  readonly lineaId: string;
  readonly versionLineaEsperada: number;
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly referenciaFuente: string;
  readonly claveIdempotencia: string;
}

export interface RegisterInitialInventoryResult extends InventoryValues {
  readonly lineaId: string;
  readonly cargaInventarioInicialId: string;
  readonly jornadaId: string | null;
  readonly jornadaLineaId: string | null;
  readonly versionInventario: 1;
  readonly origen: "CARGA_INICIAL_ADMINISTRATIVA";
  readonly conteoAprobadoId: null;
  readonly referenciaFuente: string;
  readonly registradaPorUsuarioId: string;
  readonly registradaPorNombreVisible: string;
  readonly registradaEn: string;
}

export interface MigrationPackageMetadata {
  readonly nombrePaquete: string;
  readonly creadoEn: string;
  readonly referenciaFuente: string;
}

export interface MigrationPackageLocation {
  readonly claveExterna: string;
  readonly ubicacionPadreClaveExterna: string | null;
  readonly codigo: string;
  readonly tipo: string;
  readonly nombreVisible: string;
  readonly orden: number;
  readonly activa: boolean;
}

export interface MigrationPackageLine {
  readonly claveExterna: string;
  readonly ubicacionClaveExterna: string;
  readonly codigo: string;
  readonly nombreVisible: string;
  readonly orden: number;
  readonly activa: boolean;
}

export interface MigrationPackageInitialInventory {
  readonly lineaClaveExterna: string;
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly plantasMuertasIniciales?: number;
  readonly referenciaFuente: string;
  readonly lineaVaciaConfirmada?: boolean;
}

export interface MigrationCatalogPackageV1 {
  readonly formato: "paquete-migracion-catalogo-v1";
  readonly metadatos: MigrationPackageMetadata;
  readonly ubicaciones: readonly MigrationPackageLocation[];
  readonly lineas: readonly MigrationPackageLine[];
  readonly inventariosIniciales: readonly MigrationPackageInitialInventory[];
}

export type MigrationValidationEntity = "PAQUETE" | "UBICACION" | "LINEA" | "INVENTARIO_INICIAL";

export interface MigrationValidationIssue {
  readonly codigo: string;
  readonly severidad: "ERROR" | "ADVERTENCIA";
  readonly entidad: MigrationValidationEntity;
  readonly claveExterna: string | null;
  readonly mensaje: string;
}

export interface MigrationEntityConflictSummary {
  readonly nuevos: number;
  readonly coincidentes: number;
  readonly bloqueados: number;
}

export interface MigrationValidationResult {
  readonly formato: string;
  readonly hashPaquete: string;
  readonly cantidades: {
    readonly ubicaciones: number;
    readonly lineas: number;
    readonly inventariosIniciales: number;
  };
  readonly erroresBloqueantes: readonly MigrationValidationIssue[];
  readonly advertencias: readonly MigrationValidationIssue[];
  readonly resumenConflictos: {
    readonly ubicaciones: MigrationEntityConflictSummary;
    readonly lineas: MigrationEntityConflictSummary;
    readonly inventariosIniciales: MigrationEntityConflictSummary;
    readonly codigosExistentes: number;
    readonly clavesIncompatibles: number;
    readonly lineasConInventarioActual: number;
    readonly conflictosOperativos: number;
  };
  readonly aptoParaImportar: boolean;
  readonly soloValidacion: true;
}

export interface MigrationImportMapEntry {
  readonly claveExterna: string;
  readonly idInterno: string;
  readonly bloqueoCodigoId: string;
}

export interface ImportMigrationPackageRequest {
  readonly paquete: MigrationCatalogPackageV1;
  readonly hashEsperado: string;
  readonly confirmacionHash: string;
  readonly claveIdempotencia: string;
}

export interface MigrationImportResult {
  readonly importacionId: string;
  readonly hashPaquete: string;
  readonly estado: "APLICADA";
  readonly version: 1;
  readonly cantidades: {
    readonly ubicaciones: number;
    readonly lineas: number;
    readonly inventariosIniciales: number;
  };
  readonly escriturasRealizadas: number;
  readonly mapa: {
    readonly ubicaciones: readonly MigrationImportMapEntry[];
    readonly lineas: readonly MigrationImportMapEntry[];
  };
  readonly aplicadaPorUsuarioId: string;
  readonly aplicadaEn: string;
}

export interface MigrationImportSummary {
  readonly importacionId: string;
  readonly hashPaquete: string;
  readonly estado: "APLICADA" | "REVERTIDA";
  readonly version: number;
  readonly cantidades: MigrationImportResult["cantidades"];
  readonly escriturasRealizadas: number;
  readonly aplicadaPorUsuarioId: string;
  readonly aplicadaPorNombreVisible: string;
  readonly aplicadaEn: string;
  readonly reversionElegible: boolean;
  readonly bloqueosReversion: readonly string[];
  readonly revertidaPorUsuarioId?: string;
  readonly revertidaEn?: string;
  readonly motivoReversion?: string;
}

export interface ListMigrationImportsResult {
  readonly importaciones: readonly MigrationImportSummary[];
}

export interface RevertMigrationImportRequest {
  readonly importacionId: string;
  readonly versionEsperada: number;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface RevertMigrationImportResult {
  readonly importacionId: string;
  readonly hashPaquete: string;
  readonly estado: "REVERTIDA";
  readonly version: number;
  readonly documentosEliminados: number;
  readonly revertidaPorUsuarioId: string;
  readonly revertidaEn: string;
  readonly motivo: string;
}

/** Contrato de frontera reservado para una futura operación de revisión; no es enviarConteo. */
export interface SubmitCountRequest {
  readonly jornadaLineaId: string;
  readonly reservaId: string;
  readonly dispositivoId: string;
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly observaciones?: string;
  readonly claveIdempotencia: string;
}

export interface ReleaseReservationRequest {
  readonly reservaId: string;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface ReleaseReservationResult {
  readonly liberacionId: string;
  readonly reservaId: string;
  readonly jornadaLineaId: string;
  readonly tipoReserva: "INICIAL" | "CORRECCION";
  readonly estadoReserva: "LIBERADA";
  readonly estadoCentral: "DISPONIBLE" | "DEVUELTA";
  readonly versionLinea: number;
  readonly liberadaEn: string;
}

export interface ReturnCountRequest {
  readonly conteoId: string;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface ApproveCountRequest {
  readonly conteoId: string;
  readonly motivoExcepcion?: string;
  readonly claveIdempotencia: string;
}

export interface InventoryValues {
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly total: number;
}

export interface InventoryDifferences {
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly total: number;
}

export interface ApproveCountResult {
  readonly conteoId: string;
  readonly jornadaLineaId: string;
  readonly decisionId: string;
  readonly movimientoId: string;
  readonly estadoCentral: "APROBADA";
  readonly inventarioAnterior: InventoryValues;
  readonly inventarioNuevo: InventoryValues;
  readonly diferencias: InventoryDifferences;
  readonly versionInventario: number;
  readonly versionLinea: number;
  readonly aprobadaEn: string;
}

export interface ReturnCountResult {
  readonly conteoId: string;
  readonly jornadaLineaId: string;
  readonly decisionId: string;
  readonly estadoCentral: "DEVUELTA";
  readonly versionLinea: number;
  readonly devueltaEn: string;
}

export interface DiscardCauses {
  readonly muertos: number;
  readonly nematodos: number;
  readonly cuelloGanso: number;
  readonly raicesBifurcadas: number;
  readonly dobleInjertacion: number;
}

export interface DiscardLineSummary {
  readonly lineaId: string;
  readonly ubicacion: VisibleLocation;
  readonly inventario: InventoryValues;
  readonly versionInventario: number;
}

export interface ListDiscardLinesResult {
  readonly lineas: readonly DiscardLineSummary[];
}

export interface RegisterDiscardRequest {
  readonly lineaId: string;
  readonly versionInventarioObservada: number;
  readonly dispositivoId: string;
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly causas: DiscardCauses;
  readonly observaciones?: string;
  readonly timestampDispositivo: string;
  readonly claveIdempotencia: string;
}

export interface RegisterDiscardResult {
  readonly descarteId: string;
  readonly lineaId: string;
  readonly estado: "PENDIENTE_REVISION";
  readonly hembras: number;
  readonly machos: number;
  readonly patrones: number;
  readonly totalUnico: number;
  readonly causas: DiscardCauses;
  readonly versionInventarioObservada: number;
  readonly jornadaId?: string;
  readonly jornadaLineaId?: string;
  readonly recibidoEn: string;
}

export interface ApproveDiscardRequest {
  readonly descarteId: string;
  readonly motivoExcepcion?: string;
  readonly claveIdempotencia: string;
}

export interface ApproveDiscardResult {
  readonly descarteId: string;
  readonly lineaId: string;
  readonly decisionId: string;
  readonly movimientoId: string;
  readonly estado: "APROBADO";
  readonly inventarioAnterior: InventoryValues;
  readonly inventarioNuevo: InventoryValues;
  readonly versionInventario: number;
  readonly aprobadaEn: string;
}

export interface ReturnDiscardRequest {
  readonly descarteId: string;
  readonly motivo: string;
  readonly claveIdempotencia: string;
}

export interface ReturnDiscardResult {
  readonly descarteId: string;
  readonly lineaId: string;
  readonly decisionId: string;
  readonly estado: "DEVUELTO";
  readonly devueltoEn: string;
}

export interface ListInventoryReportsResult {
  readonly informes: readonly InventoryReportSummary[];
}

export interface RetryInventoryReportRequest {
  readonly jornadaId: string;
  readonly claveIdempotencia: string;
}

export interface RetryInventoryReportResult {
  readonly informeId: string;
  readonly jornadaId: string;
  readonly estado: "PENDIENTE";
  readonly reintentadoEn: string;
}

export type GoogleDriveSelectionKind = "PLANTILLA" | "CARPETA_SALIDA";

export type GoogleDriveConnectionState =
  | "NO_CONFIGURADO"
  | "CONECTADO_INCOMPLETO"
  | "LISTO"
  | "REVOCADO"
  | "REQUIERE_RECONEXION";

export interface StartGoogleDriveOAuthRequest {
  readonly tipoSeleccion: GoogleDriveSelectionKind;
  readonly uriRedireccion: string;
  readonly desafioCodigo: string;
  readonly claveIdempotencia: string;
}

export interface StartGoogleDriveOAuthResult {
  readonly urlAutorizacion: string;
  readonly expiraEn: string;
}

export interface CompleteGoogleDriveOAuthRequest {
  readonly estado: string;
  readonly codigoAutorizacion: string;
  readonly verificadorCodigo: string;
  readonly uriRedireccion: string;
  readonly idsSeleccionados: readonly [string];
  readonly alcanceConcedido: "https://www.googleapis.com/auth/drive.file";
}

export interface CompleteGoogleDriveOAuthResult {
  readonly estado: "CONECTADO_INCOMPLETO" | "LISTO";
  readonly tipoSeleccion: GoogleDriveSelectionKind;
  readonly nombreSeleccion: string;
  readonly actualizadoEn: string;
}

export interface GoogleDriveConnectionStatusResult {
  readonly estado: GoogleDriveConnectionState;
  readonly plantillaNombre?: string;
  readonly carpetaNombre?: string;
  readonly actualizadoEn?: string;
}

export interface RevokeGoogleDriveOAuthRequest {
  readonly claveIdempotencia: string;
}

export interface RevokeGoogleDriveOAuthResult {
  readonly estado: "REVOCADO";
  readonly revocadaEn: string;
}

export interface OperationResult {
  readonly accepted: boolean;
  readonly operationId: string;
}

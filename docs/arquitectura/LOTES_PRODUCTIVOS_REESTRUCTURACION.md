# Lotes productivos — reestructuración web

Un lote productivo representa una cohorte de plantas sembradas en una misma fecha. Puede abarcar líneas de diferentes módulos, pero una línea solo puede pertenecer a un lote activo a la vez.

## Modelo central

- `lotes/{loteId}` conserva nombre visible, fecha de siembra, especie y variedad opcionales, estado, versión y la lista ordenada de líneas.
- `asignacionesLineasLote/{lineaId}` materializa la asignación activa por línea y evita ambigüedad al consultar.
- El inventario continúa en `inventarioOficialLineas`; los totales del lote son resúmenes de lectura y no una nueva fuente oficial.
- Las jornadas históricas y operativas se conservan para compatibilidad, pero no definen el lote.

## Operaciones

- `listarLotesAdministrables`: lectura administrativa y resumen de inventario.
- `crearLoteProductivo`: creación transaccional, auditada e idempotente.
- `actualizarLineasLote`: asignación transaccional con versión esperada, máximo técnico de 200 líneas y exclusión de una línea ya asignada a otro lote activo.

Las escrituras directas sobre lotes y asignaciones están prohibidas por reglas. En esta fase solo un perfil central activo con rol `ADMINISTRADOR` usa estas operaciones.

## Decisiones pendientes

No se implementan todavía cierre de lotes, historial agronómico, fumigación, fertilización ni reglas productivas definitivas de especie/variedad. Esos flujos requieren contratos y trazabilidad propios.

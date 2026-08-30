# Estadísticas administrativas de conteos

`listarEstadisticasConteos` es una lectura exclusiva para administradores activos. Resume las versiones de conteo actualmente referenciadas por `jornadaLineas.conteoVigenteId` y mantiene separada la cantidad total de versiones históricas.

La respuesta agrupa cantidades por estado central, responsable y lote productivo activo. No modifica conteos, inventario ni jornadas, y no acepta identidad enviada por el cliente.

La primera implementación realiza agregación central sobre el volumen actual. Antes de manejar un historial de gran escala se deberá introducir paginación o agregados materializados auditables; no se debe ampliar la lectura indiscriminadamente.

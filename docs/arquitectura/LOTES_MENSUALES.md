# Lotes por mes y año

La interfaz distingue SIEMBRA e INJERTACION con botones. La identificación visible es MM/AAAA; nuevas fechas aceptan exclusivamente AAAA-MM, nunca días. El campo de transporte `fechaSiembra` se conserva por compatibilidad de la API y representa el periodo del tipo indicado por `tipoLote`; no se infiere que una fecha de injertación sea una siembra. Los registros previos sin tipo se leen como SIEMBRA y sus fechas se presentan con precisión mensual, sin modificar el documento histórico.

Cada línea puede tener una asignación activa por tipo. Las asignaciones de siembra mantienen su documento existente; las de injertación utilizan el prefijo `injerto-`. No se escriben inventarios ni movimientos al asignar lotes. El ID central del lote depende de tipo y periodo para impedir dos creaciones concurrentes del mismo lote; los reintentos conservan la idempotencia existente.

Sin fecha/asignación de injertación, la interfaz muestra únicamente **Sin injertación**, según la regla de presentación acordada. El inventario global se calcula desde las líneas, no sumando siembra e injertación. Los lotes siguen sujetos a permisos de administrador y a validación transaccional. No se aumenta el límite de 200 líneas por lote.

La carga de fechas reales y la publicación requieren desplegar las tres Callables de lotes compatibles antes del frontend. Esta implementación local no modifica por sí sola fechas productivas.

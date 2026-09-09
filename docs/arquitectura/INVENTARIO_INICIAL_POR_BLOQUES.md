# Inventario inicial por bloques

La importación v1 admite `plantasMuertasIniciales` opcional: entero seguro no negativo. Se conserva únicamente en la carga inicial inmutable y se expone en el catálogo como dato histórico separado. Nunca se suma al total vivo ni crea un descarte o movimiento ficticio. Las cargas anteriores sin ese dato continúan válidas y no se interpretan como mortalidad cero.

Un inventario vivo cero exige `lineaVaciaConfirmada=true`. La interpretación de espacios o guiones del archivo debe ser confirmada por su propietario antes de convertirlos.

Se mantiene el límite de 450 escrituras por transacción. Para un archivo mayor, se preparan paquetes independientes por módulo o germinador, cada uno con toda su jerarquía y sin padres compartidos entre paquetes. Cada paquete conserva su hash y clave idempotente. No se divide una transacción ni se eleva el límite. Si una operación falla, se detiene la secuencia y se reanuda usando las mismas claves; los bloques anteriores no se vuelven a crear. No se promete atomicidad global entre paquetes.

La regresión ficticia usa seis bloques de 76, 76, 76, 29, 14 y 4 líneas y simula pérdida de respuesta después de cada bloque. Comprueba conservación de muertas, total vivo e idempotencia.

Los archivos empresariales, paquetes, hashes y resultados operativos permanecen en almacenamiento local ignorado, nunca en Git. La fecha de conteo no se convierte en fecha de siembra ni crea un lote productivo. Germinador es una ubicación distinta de módulo.

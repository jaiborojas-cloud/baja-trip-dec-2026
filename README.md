# Baja California Sur · Diciembre 2026

Dashboard público de consulta del viaje del **15 al 20 de diciembre de 2026**. El repositorio es la fuente oficial; la primera carga de datos proviene exclusivamente del brief del usuario del 2 de diciembre de 2026.

## Desarrollo

Requiere Node.js 22.12+ (o 24+) y npm.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

Ruta local: `http://127.0.0.1:5173/`.

## Arquitectura

- `src/data/trip.json`: datos públicos, referencias, checklist e historial visible.
- `src/model.ts`: contrato TypeScript; estados de reserva y pago separados.
- `src/domain.ts`: cálculo de importes y asignación de registros a días.
- `src/main.tsx`: dashboard, navegación, itinerario, mapa Leaflet, filtros, gastos, checklist y decisiones.
- `src/style.css`: Tailwind 4 y diseño responsivo; paisaje ilustrado con CSS para funcionar sin imágenes externas.
- `vite.config.ts`: base de GitHub Pages y precaché PWA con Workbox.
- `tests/`: verificaciones de integridad de datos y reglas del dominio.
- `docs/DECISIONS.md`: decisiones técnicas y continuidad entre sesiones.

Los datos desconocidos son `null`. `status` admite confirmado, reservado, pendiente, propuesto, descartado y cancelado. `payment` admite pagado, parcial, pendiente y desconocido. `paidOn` es una fecha opcional de pago cuando existe evidencia. `amountPaid` y `balanceDue` conservan anticipo y saldo explícitos; no se deduce deuda de un pago desconocido. Los tours pueden incluir cita, regreso habitual y detalles estructurados del operador. No derivar pagos de la confirmación. Los hoteles se representan con entrada inclusiva y salida exclusiva. Los vuelos conservan un importe total y trayectos estructurados en `flightLegs`. Horarios del usuario interpretados como locales por aeropuerto. CENAM: BJX UTC−6 y BCS UTC−7. Cada trayecto conserva offsets para calcular su duración sin depender de la zona del navegador.

## Qué incluye esta versión

Resumen con importes conocidos, itinerario seleccionable por día, registros sin fecha, mapa con puntos aproximados y enlace a OpenStreetMap, filtros de reservas, presupuesto parcial, checklist local y exportación del JSON público. Las alertas proceden de contradicciones reportadas; no son un motor de navegación o tiempos de carretera. La ilustración de portada es decorativa; la galería fotográfica queda pendiente.

Importes conocidos: **$27,222.18 MXN**. Pagos explícitos: **$18,115.18 MXN**. Saldo explícito pendiente: **$3,700 MXN** (Baja Vice $2,200 tras anticipo de $400 sobre total de $2,600; Plaza Doradas $1,500 por pagar en hotel). Oasis $2,001 está pagado. Zar 15–16 fue cancelado por el usuario; se conservan $1,443 pagados sin asumir reembolso. Los totales son históricos/brutos e incluyen esa reserva cancelada. El pago de los vuelos de persona 2 por $5,407 está sin verificar; no es automáticamente un saldo pendiente. No existe un presupuesto total informado.

## Offline y privacidad

El build de producción precarga HTML, CSS, JavaScript, icono y datos empaquetados. Abrir una vez con conexión y esperar la instalación del service worker antes de viajar. El modo desarrollo no garantiza offline. El mapa de OpenStreetMap requiere conexión y no se descarga masivamente. El checklist usa `localStorage`, es exclusivo del navegador y no modifica el estado oficial del viaje. Descargar el JSON público permite conservar otra copia de los datos.

No guardar documentos, códigos, QR ni datos personales aquí: GitHub Pages y todos sus assets son públicos. Las modificaciones oficiales se hacen en el JSON con fuente, actualización e historial; este sitio no modifica reservas reales.

## GitHub Pages

El flujo `.github/workflows/pages.yml` ejecuta pruebas y build y publica `dist` en pushes a `main`, o al lanzarlo manualmente. En GitHub, seleccionar **Settings → Pages → Source → GitHub Actions**. La base configurada es `/` para el dominio personalizado `baja.nodorelacional.com`. Configurar ese dominio en Settings → Pages y un CNAME DNS `baja` hacia `jaiborojas-cloud.github.io` (DNS only). Con GitHub Actions, el dominio se administra en Settings; no requiere archivo CNAME. El flujo se activa al subir a main. La carpeta inicial solo tenía Git sin commits ni remoto configurado. Tras autorizar el acceso, Git permitió inspeccionar el remoto: contenía únicamente un README inicial. El conector de GitHub sigue devolviendo 404; la sincronización utiliza Git autenticado.

## Incertidumbres prioritarias

- Confirmar duración y regreso de Espíritu Santo + Balandra del 16: cita 10:45, salida 11:00, regreso habitual 17:30. El operador anuncia 6 horas, pero esa franja abarca 6 h 30 min. Saldo explícito $2,200.
- Pago, confirmación y horarios de persona 2 y números de vuelo de Volaris; tolerancia de recogida, garantía, combustible y traslado de Álamo.
- Horarios de entrada/salida y condiciones de Proyecto Palmita (antes Hotel Palmitas); estancia 19–20 dic y pago ya recuperados.
- Hospedaje 16–17 (One previsto por el usuario, aún propuesto) y 17–18. Zar adicional se conserva como alternativa histórica. Plaza Doradas 15–16 confirmado, $1,500 por pagar en hotel.
- Cumpleaños el 17: priorizar celebración y traslados de día; actividad, hospedaje y tour de Loreto por resolver.
- Compatibilidad entre salida de Oasis en Loreto y turno de Balandra el 19.

No hay coordenadas exactas verificadas de hoteles, rutas viales calculadas ni tiempos de traslado confirmados.

## Datos recuperados del historial

Se revisó el chat “Auditoría del viaje” (cinco intercambios accesibles). Se incorporaron el periodo 15–20 de Álamo desde el resumen anterior, Isla Coronado el 17 y Bahía Concepción el 18 como propuestas, y cena El Mirador el 19 y ballena jorobada el 20 como pendientes mencionados en aquel resumen del asistente. No equivalen a nuevas reservas confirmadas. Un recibo posterior confirma Espíritu Santo + Balandra el 16 dic para dos personas; cita 10:45 en Muelle Fiscal, salida 11:00. Una captura posterior permitió completar Proyecto Palmita (antes Hotel Palmitas): 19–20 dic en El Pescadero, $2,174 MXN pagados el 1 dic 2026. La imagen no forma parte del repositorio.

## Validación de esta entrega

Pruebas de integridad, anticipos, totales e itinerario mediante `npm test`. `npm run build`: aprobado, con service worker y 7 entradas de precaché. La vista previa del navegador integrado falló por timeout hacia localhost; revisión visual móvil y funcionamiento offline real pendientes. Implementación desarrollada en `codex/dashboard-inicial` e integrada sobre el historial remoto existente. GitHub Pages ya está configurado para GitHub Actions en baja.nodorelacional.com. El usuario autorizó explícitamente la publicación de los datos acumulados de tour, vuelos, auto y pagos el 2 dic 2026. La revisión más reciente aprobó 11 pruebas y el build de producción.


## Logística de cada actividad

Revisar todos los traslados, incluidos hotel/estacionamiento–muelle, espera de taxi, acceso final y equipaje. Registrar fuente, fecha y margen; evitar recorridos largos de noche. No afirmar estacionamiento seguro solo por reseñas. Confirmar control de acceso, personal, horario, tarifa y SUV.

MANGLE: dirección corroborada en directorios; reputación favorable con evidencia limitada y vigilancia sin verificar. Ruta OSM de referencia al muelle: 2.36 km a pie (31.4 min teóricos; prever 40–45) o 2.50 km por calles (prever 10–15 min en taxi más 10–15 de espera). Añadir estacionar y acceso final. Detalle y fuentes en trip.json, sección transfers. No se dispone de tráfico en vivo ni tarifa confirmada.


Uber opera en La Paz, BCS, verificado el 2 dic 2026 en https://www.uber.com/global/en/r/cities/la-paz-bs-mx/ . Registrado como alternativa MANGLE–muelle. Precio, recogida y disponibilidad concreta se consultan en la app; el margen de espera del plan no es ETA observado ni garantía de auto. Mantener taxi alternativo.


Regla nocturna explícita: máximo 60 minutos por traslado, preferiblemente menos de 30, sin imponer ese límite al manejo diurno. El itinerario local del 16 propone salir de Plaza Doradas a las 06:25 BCS (salida solar de referencia 06:52), con alternativas One o MANGLE antes de cita 10:45. Planes condicionales, no horarios garantizados: confirmar estacionamiento y equipaje, controlar espera del transporte y recalcular ante retrasos. Fuentes y desglose en departurePlans/transfers de trip.json.

## Cena propuesta del 16

El itinerario compara tres opciones: Claros Fish Jr., Asadero Rancho Viejo (Márquez de León 228) y Bismarkcito. `dinnerOptions` conserva fuentes, consulta, precios pendientes o referencia histórica y rutas peatonales calculadas desde One y hasta el muelle. Son propuestas sin reserva ni gasto comprometido. Confirmar cocina y precios antes de salir; el estacionamiento del hotel sigue pendiente de autorización.

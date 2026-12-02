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

Los datos desconocidos son `null`. `status` admite confirmado, reservado, pendiente, propuesto y descartado. `payment` admite pagado, pendiente y desconocido. `paidOn` es una fecha opcional de pago cuando existe evidencia. No derivar pagos de la confirmación. Los hoteles se representan con entrada inclusiva y salida exclusiva. Los vuelos conservan las fechas de ida y regreso sin suponer horarios ni aeropuertos.

## Qué incluye esta versión

Resumen con importes conocidos, itinerario seleccionable por día, registros sin fecha, mapa con puntos aproximados y enlace a OpenStreetMap, filtros de reservas, presupuesto parcial, checklist local y exportación del JSON público. Las alertas proceden de contradicciones reportadas; no son un motor de navegación o tiempos de carretera. La ilustración de portada es decorativa; la galería fotográfica queda pendiente.

Importes conocidos: **$10,724.18 MXN**. Pagos explícitos: **$8,864.18 MXN**. El pago de Oasis por $1,860 está sin verificar; no es automáticamente un saldo pendiente. No existe un presupuesto total informado.

## Offline y privacidad

El build de producción precarga HTML, CSS, JavaScript, icono y datos empaquetados. Abrir una vez con conexión y esperar la instalación del service worker antes de viajar. El modo desarrollo no garantiza offline. El mapa de OpenStreetMap requiere conexión y no se descarga masivamente. El checklist usa `localStorage`, es exclusivo del navegador y no modifica el estado oficial del viaje. Descargar el JSON público permite conservar otra copia de los datos.

No guardar documentos, códigos, QR ni datos personales aquí: GitHub Pages y todos sus assets son públicos. Las modificaciones oficiales se hacen en el JSON con fuente, actualización e historial; este sitio no modifica reservas reales.

## GitHub Pages

El flujo `.github/workflows/pages.yml` ejecuta pruebas y build y publica `dist` en pushes a `main`, o al lanzarlo manualmente. En GitHub, seleccionar **Settings → Pages → Source → GitHub Actions**. La base configurada es `/` para el dominio personalizado `baja.nodorelacional.com`. Configurar ese dominio en Settings → Pages y un CNAME DNS `baja` hacia `jaiborojas-cloud.github.io` (DNS only). Con GitHub Actions, el dominio se administra en Settings; no requiere archivo CNAME. El flujo se activa al subir a main. La carpeta inicial solo tenía Git sin commits ni remoto configurado. Tras autorizar el acceso, Git permitió inspeccionar el remoto: contenía únicamente un README inicial. El conector de GitHub sigue devolviendo 404; la sincronización utiliza Git autenticado.

## Incertidumbres prioritarias

- Fecha de Espíritu Santo (hora reportada: 11:00).
- Horarios y aeropuertos de Volaris; condiciones y horarios de Álamo.
- Horarios de entrada/salida y condiciones de Proyecto Palmita (antes Hotel Palmitas); estancia 19–20 dic y pago ya recuperados.
- Hospedaje del 16–17 y 17–18; Zar 16–17 es una alternativa.
- Tour de Loreto del 17 propuesto; recuperar detalles y confirmación.
- Compatibilidad entre salida de Oasis en Loreto y turno de Balandra el 19.

No hay coordenadas exactas verificadas de hoteles, rutas viales calculadas ni tiempos de traslado confirmados.

## Datos recuperados del historial

Se revisó el chat “Auditoría del viaje” (cinco intercambios accesibles). Se incorporaron el periodo 15–20 de Álamo desde el resumen anterior, Isla Coronado el 17 y Bahía Concepción el 18 como propuestas, y cena El Mirador el 19 y ballena jorobada el 20 como pendientes mencionados en aquel resumen del asistente. No equivalen a nuevas reservas confirmadas. La fecha de Espíritu Santo sigue sin recuperarse. Una captura posterior permitió completar Proyecto Palmita (antes Hotel Palmitas): 19–20 dic en El Pescadero, $2,174 MXN pagados el 1 dic 2026. La imagen no forma parte del repositorio.

## Validación de esta entrega

`npm test`: 4 pruebas aprobadas. `npm run build`: aprobado, con service worker y 7 entradas de precaché. La vista previa del navegador integrado falló por timeout hacia localhost; revisión visual móvil y funcionamiento offline real pendientes. Implementación desarrollada en `codex/dashboard-inicial` e integrada sobre el historial remoto existente. La publicación web depende de que GitHub Pages esté configurado para GitHub Actions.

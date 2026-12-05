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

Presupuesto vigente de reservas reales: **$33,399.18 MXN**. Pagado: **$26,819.18 MXN**. Saldo explícito: **$6,580 MXN** (Coronados $2,880, Baja Vice $2,200 y Plaza Doradas $1,500). Oasis17–18 está confirmado por el hotel y pagado. Zar cancelado conserva $1,443 pagados en historial y el usuario confirmó el 4 dic el reembolso recibido: seguimiento cerrado, sin descontarlo otra vez del presupuesto vigente. Los vuelos de ambas personas por $5,407 cada una están pagados e incluidos; viajan juntas con los mismos horarios. Solo faltan números de vuelo y check-in. Las propuestas no forman parte del presupuesto vigente. No existe un presupuesto objetivo total informado.

## Offline y privacidad

El build de producción precarga HTML, CSS, JavaScript, icono y datos empaquetados. Abrir una vez con conexión y esperar la instalación del service worker antes de viajar. El modo desarrollo no garantiza offline. El mapa de OpenStreetMap requiere conexión y no se descarga masivamente. El checklist usa `localStorage`, es exclusivo del navegador y no modifica el estado oficial del viaje. Descargar el JSON público permite conservar otra copia de los datos.

No guardar documentos, códigos, QR ni datos personales aquí: GitHub Pages y todos sus assets son públicos. Las modificaciones oficiales se hacen en el JSON con fuente, actualización e historial; este sitio no modifica reservas reales.

## GitHub Pages

El flujo `.github/workflows/pages.yml` ejecuta pruebas y build y publica `dist` en pushes a `main`, o al lanzarlo manualmente. En GitHub, seleccionar **Settings → Pages → Source → GitHub Actions**. La base configurada es `/` para el dominio personalizado `baja.nodorelacional.com`. Configurar ese dominio en Settings → Pages y un CNAME DNS `baja` hacia `jaiborojas-cloud.github.io` (DNS only). Con GitHub Actions, el dominio se administra en Settings; no requiere archivo CNAME. El flujo se activa al subir a main. La carpeta inicial solo tenía Git sin commits ni remoto configurado. Tras autorizar el acceso, Git permitió inspeccionar el remoto: contenía únicamente un README inicial. El conector de GitHub sigue devolviendo 404; la sincronización utiliza Git autenticado.

## Incertidumbres prioritarias

- Confirmar duración y regreso de Espíritu Santo + Balandra del 16: cita 10:45, salida 11:00, regreso habitual 17:30. El operador anuncia 6 horas, pero esa franja abarca 6 h 30 min. Saldo explícito $2,200.
- Pago, confirmación y horarios de persona 2 y números de vuelo de Volaris; tolerancia de recogida, garantía, combustible y traslado de Álamo.
- Horarios de entrada/salida y condiciones de Proyecto Palmita (antes Hotel Palmitas); estancia 19–20 dic y pago ya recuperados.
- Hospedaje 17–18 pendiente. One16–17 confirmado y permiso para dejar auto confirmado por el usuario; importe $2,100 MXN pagado. Zar adicional se conserva como alternativa histórica. Plaza Doradas 15–16 confirmado, $1,500 por pagar en hotel.
- Cumpleaños el 17: priorizar celebración y traslados de día; actividad, hospedaje y tour de Loreto por resolver.
- Compatibilidad entre salida de Oasis en Loreto y turno de Balandra el 19.

Hay referencias de hoteles y rutas viales/peatonales calculadas con OSM; no son tráfico en vivo ni tiempos de traslado garantizados.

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

El itinerario compara tres opciones: Claros Fish Jr., Piccolo Pomodoro y Dulce Romero. `dinnerOptions` conserva fuentes, consulta, precios pendientes o referencia histórica y rutas peatonales calculadas desde One y hasta el muelle. Son propuestas sin reserva ni gasto comprometido. Confirmar cocina y precios antes de salir; el permiso de dejar auto en One ya fue confirmado por el usuario; horario temprano, tarifa, equipaje y vigilancia pendientes.

## Propuesta terrestre del 17 y tour del 18

A petición del usuario, Bahía Concepción pasa del 18 al 17 y el tour de Loreto del 17 a la mañana del 18, aún sin operador ni cita. Se conservan las fechas anteriores en el historial. Noche adicional Oasis 17–18 propuesta, sin importe ni reserva; 18–19 pagado sigue intacto. `roadPlans` compara tres alternativas y conserva cronograma, combustible, regreso de día y fuentes. Salir One a las 07:00 tras desayuno sujeto a horario; El Requesón solo si pueden salir de Loreto antes de 13:30 y regresar desde la playa antes de 15:30. Todas las playas más Mulegé no se recomiendan ese día. Nivel inicial del tanque desconocido; estación urbana, Ciudad Constitución y Loreto son puntos de revisión/carga, no servicios confirmados.

One16–17: reserva y permiso de dejar auto confirmados por el usuario el02dic; importe $2,100 MXN pagado. Solo falta reservar la noche17–18. Oasis17–18 sigue como propuesta para unir con18–19 pagado; confirmar continuidad de habitación y estacionamiento.

Cena del16: terna activa Claros, Piccolo Pomodoro y Dulce Romero. Opciones anteriores conservadas con active:false, disponibles en JSON/historial. Menú oficial de Dulce Romero y horarios de cena verificados02dic; rangos de Piccolo son referencias de terceros. Ninguna cena reservada.

## Revisión del circuito panorámico del17

Salida a carretera máxima07:15, después de desayuno, check-out y combustible urbano. Hipótesis del usuario4h30 más20min en Constitución da llegada baseLoreto12:05 sin demoras. Terna recomendada Santispac10min, Coyote10 y Requesón30, condicionada a dejar equipaje y salir de Loreto antes12:30; regreso desde Requesón antes16:00. Seis playas y mirador se conservan como deseo, sin viabilidad validada: accesos y estacionar consumen tiempo y la proyección de regreso puede superar60min nocturnos. Cada propuesta anterior se conserva en decisiones.

## Elegir juntos · galería

Galería con cinco fotografías identificadas y licenciadas de Bahía Concepción, créditos en docs/IMAGE_CREDITS.md y metadatos en trip.json. Armenta queda sin foto verificada. Las fotos son históricas y no acreditan condiciones actuales. Se empaquetan localmente y se incluyen en la precaché PWA; necesitan una primera carga completa con conexión.

Cada persona puede marcar favoritas, quizá o pasar, y copiar sus preferencias. Se guardan solo en el navegador; no se sincronizan entre dispositivos ni modifican reservas o itinerario. El proyecto prioriza la participación de ambas personas en el regalo de cumpleaños, sin publicar identidades.

## Loreto17–19 · comidas y tour

Cena17 propuesta en restauranteDelCarmen deOasis (web hasta22:00), sin cena incluida por inferencia. Coronado18 con Sea and Land Tours elegido por usuario, previsto reservar03dic; oferta pública de referencia separada de reserva/precio/horario confirmado. Oasis18–19 ya pagado;17–18adicional pendiente. Después deltour: descanso y centro/misión/malecón, con tresopcionesdecena: MiLoreto,Zopilote,Oasis. Museo cierra15:00 segúnINAH, visita no garantizada. Rutas peatonales calculadas con márgenes; verificar acceso delhotel y punto deltour.

## Reservas vigentes y pendientes · actualización02dic

Oasis17–18: solicitud recibida, confirmación final pendiente, total$2,320, pagado$0, saldo$2,320. Se conserva separado del18–19 pagado. Reservaciones y Presupuesto solo incluyen confirmado/reservado y se ordenan por fecha. realReservations centraliza el filtro; totals conserva cálculo genérico para auditoría. Propuestas/cancelaciones y referencias se conservan en Decisiones, sin ruido en vistas principales.

Presupuesto vigente: $24,792.18, pagado$18,772.18, pendiente explícito$6,020. Zar cancelado$1,443 y vuelo persona2$5,407 no verificado quedan fuera de esta vista. No se supone reembolso recibido. Pendientes en columna derecha en escritorio y debajo en móvil. PlazoZar7días hábiles desde02dic; seguimiento11dic contando desde día siguiente y excluyendo finesdesemana, a corroborar con hotel. Alertas de app independientes: prueba02dic22:00 y seguimiento11dic09:00, America/Mexico_City.

## Actualización de pagos y sábado19

Oasis17–18 ya pagado2320; confirmación final del hotel pendiente de aportar. Vuelos2 pagados5407, incluidos como compra real, sin copiar fechas/horarios no aportados. Presupuesto vigente30199.18, pagado26499.18, saldo3700. El19: Loreto–TodosSantos–Palmita–ElMirador, mesa sugerida16:30 para puesta17:38; restaurante por reservar03dic. Balandra pasa a visita opcional con brazaletes pagados intactos. LocalPlans conserva tres alternativas y traslados calculados, con regreso nocturno corto y estacionamiento/equipaje pendientes de verificar.

## Limpieza de vistas ·02dic

Ambas personas comparten vuelos y horarios15/20 y pagos5407cadauna. Solo números de vuelo y check-in pendientes. Resumen usa summaryDays, Decisiones currentDecisions y antecedentes plegados. Preparativos agrupa accionesactive!==false sin borrar duplicados históricos. Mapa porcategorías con10trazadosOSRM de carretera, hoteles y lugares del plan, Balandraopcional. Fondo necesita internet; datos ytrazados se empaquetanoffline. No se presentan como navegación en vivo ni rutas de lancha.

## Estado vigente · 03 dic 2026

Proyección parcial principal **$44,213.18 MXN**; con tour opcional domingo **$48,813.18 MXN**. Pagado en reservas **$26,499.18**; saldo real **$3,700**. Estimaciones separadas, no pagos. Fuente de pendientes actual: `pendingTasks`; Oasis confirmado y vuelos compartidos pagados no son pendientes. Coronados sigue por reservar; El Mirador reservado para el19dic16:30. Desayunos18/19incluidos enOasis, horario pendiente. Armenta retirada de vistas activas. Hampton Inn Silao–AeropuertoBajío propuesto20–21, sin precio ni reserva; no se suma. Siguen reembolsoZar, regreso nocturnoBJX, pagos y condicioneslogísticas. Vista común de totales con `budgetProjection` y `BudgetOverview`. Qué llevar ofrece31casillas locales. Las secciones anteriores narran evolución histórica; no usar sus cifras previas como estado actual.

Diseño móvil actualizado03dic: paleta turquesa/azul mar/arena/coral, foto licenciada deElRequesón enportada ycrédito visible. Menúinferior, botónArriba ysafeareas iOS conservados. AlternativaHampton seconsulta enResumen ydomingo20 con enlacesGoogleMaps/Hilton.

Coronados18dic confirmado con Sea and Land para dos: total$3,200, anticipo$320 pagado04dic, saldo$2,880. Cita/muelle/regreso pendientes; oferta09:00 es orientativa. Estimación3200 archivada para no duplicar reserva; parque220 provisional. Proyección principal44213.18sin cambios.

Actualización04dic: usuario confirma citaCoronados18a09:00 enmarina juntoa restauranteBajaMar (horaBCS). SalidaOasis08:15propuesta; rutaúltimotramo/desayuno/resguardo yregreso porconfirmar.

ParqueCoronados: usuario informa04dic$130por persona,$260ambos,compra ahí mismo pendiente y aparte del tour. Proyección actual principal$44,253.18;con opcional$48,853.18.

Tarde18: tres alternativas en itinerario y presupuesto con GoogleMaps/fuentes. WineCellar referencia$595tabla+dos copas sin taxi/propina; Nopoló sin ruta/acceso/costo validados; centroZopilote rutaexistente. Consumos fuera de totales hastaelección y bolsa. Preferencia local compartible no sincroniza ni modifica datos. Fotos enlazadas, sin importar imágenes sin licencia.

## Consulta rápida y Calendario del iPhone

Hoy aparece en el menú y la barra móvil. Durante15–20dic abre esa vista al iniciar; fuera del viaje muestra Resumen y permite preparar cualquier día. La fecha se interpreta enAmerica/Mazatlan(BCS); BJX se muestraUTC−6. Lo siguiente es la próxima cita o salida con hora del día elegido; no infiere actividades completadas ni navegación en vivo.

`src/journey.ts` deriva siete citas de reservas vigentes (vuelos compartidos una vez, renta, tours yMirador) y seis salidas propuestas de `navigationPlans`. `src/TodayView.tsx` ofrece vista rápida y exportación. `.ics` usaUTC,UIDestables,CRLF/plegadoUTF8 y avisos1día/1hora; las propuestas son optin/TENTATIVE. No se inventan finales de tours ni check-in desconocidos. Prueba descargable a5min con aviso al inicio. Importar desdeMail cuandoSafari noofrezcaimportación; comprobaralertas ynotificaciones. Descargar no prueba importación yel sitio noenvíapush; nuevasexportaciones pueden duplicar eventos yno sincronizan.

Itinerario compacto: hora/actividad/Maps/saldo visibles, resto en desplegables. Detalles completos del día conservan todos los planes y fuentes. Hoy y Preparativos incluyen siete avisos manuales propuestos15min antes de salidas, con equivalenciaBCS/centro y botóncopiar; el usuario activaUrgente enRecordatoriosiOS26.2+,no enCalendario. Usuario confirmó prueba de aviso recibida04dic; alarmaurgente aún porcomprobar.

Mis avisos: lista local enSafari/localStorage(baja-my-notices-v1), botonesenitinerario/Hoy/avisosmanuales, estadosmanuales,filtros,copiar/quitar. No crea ni eliminaalarmas del iPhone ni sincroniza. Cambiosdehora,zona/título invalidanmarcaconfigurado. Los avisos coincidentes de salida/cita son accionesdistintas; revisarantesdeconfigurar.

## Estado offline y pagos del día

OfflineStatus compruebaHTMLdeíndice+JS/CSSdelaversiónabierta enCacheStorage, compatibilidadycontroldelserviceworker. No dependeúnicamente deonOfflineReady; no afirmaque mapas/externos estén guardados ni queSafari conserve cachéindefinidamente. Prueba manualmodoavión marcada porusuario, ligadaalJSactual.

DailyPayments enResumen/Hoy/Itinerario separasaldosrealesasociados al inicio deactividad, previsionesfechadas,opcionales ybolsascompartidas sinrepartir ni duplicar. plannedForenestimaciones indica día deplanificación,nofechacontractualdecobro. El18:2880+260=3140; totalesglobalessin cambios.

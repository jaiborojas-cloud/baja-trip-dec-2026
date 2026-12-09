# Registro de decisiones

## 2026-12-02 · Inicio

- Fuente de viaje: brief del usuario en esta sesión. No se han recibido comprobantes ni documentos privados.
- Inspección local: repositorio Git sin commits, archivos ni remoto configurado. GitHub no fue accesible por DNS en la shell y el conector devolvió 404. No se afirma haber inspeccionado el contenido remoto.
- Se adopta la arquitectura solicitada: React + TypeScript, Vite, Tailwind, Leaflet/OpenStreetMap, JSON y PWA. Destino: GitHub Pages, sin registro ni publicación en Sites.
- Se separan estado de reserva, pago, importe, fecha y fuente. Los datos no informados permanecen en null. Se conserva la diferencia entre reservado y confirmado.
- Guerrero Negro y Malarrimo permanecen como descartados; no se borran.
- Dos noches pendientes se muestran como dato reportado, sin asignar fechas porque Palmitas todavía no tiene fechas.
- Se señala el posible conflicto Loreto–Balandra del 19 sin inventar distancias, tiempos ni turno de acceso.
- La unión La Paz–Loreto del mapa es esquemática, sin promesa de ruta vial. Los puntos son referencias geográficas aproximadas, no direcciones verificadas.
- Avance del checklist exclusivamente local. Completar una tarea no cambia reservas ni confirma datos del viaje.
- Portada ilustrada con CSS; galería de fotografías y rutas detalladas quedan para una iteración posterior con fuentes verificadas.
- Service worker de producción precarga la aplicación y datos; los mapas requieren red. No se prometen mosaicos offline.
- No se han modificado reservas reales, publicado el sitio ni enviado cambios al remoto.

## Próximas decisiones con evidencia

1. Recuperar acceso al repositorio remoto y comparar su contenido antes de sincronizar.
2. Reconciliar Palmitas, dos noches pendientes y propuesta Zar 16–17.
3. Incorporar fecha de Espíritu Santo y detalles de Loreto.
4. Verificar traslado Loreto–Balandra contra horarios reales.
5. Completar galería con imágenes autorizadas, y evaluación móvil y offline en navegador.

## 2026-12-02 · Validación de la primera versión

- Dependencias instaladas; `package-lock.json` conserva las versiones resueltas para `npm ci`.
- `npm test`: 4 pruebas aprobadas de integridad, totales, noches y preservación de incertidumbres.
- `npm run build`: TypeScript y Vite aprobados. Workbox generó service worker con 7 entradas de precaché (433.09 KiB).
- Vista previa iniciada con Vite; el navegador integrado no pudo conectar al localhost (timeout). No se ha verificado visualmente en móvil ni probado offline en navegador. La generación del service worker no sustituye esa prueba.
- Rama local creada: `codex/dashboard-inicial`. No hay commit ni push; el remoto sigue sin verificarse.

## 2026-12-02 · Acceso autorizado a GitHub

- El usuario autorizó el acceso y la subida al repositorio.
- Git autenticado pudo leer main en 7fc1843; solo contenía README.md. Se conserva ese historial como base del dashboard.
- El conector continúa devolviendo 404; se utiliza Git para sincronizar.
- Se prepara la subida a main, que activa el flujo de GitHub Pages; esto no prueba que Pages ya esté configurado o desplegado.

## 2026-12-02 · Subdominio del viaje

- El usuario configuró en Cloudflare el CNAME baja.nodorelacional.com hacia jaiborojas-cloud.github.io, DNS only, según su captura.
- La base de Vite se cambia a / para servir assets y PWA desde la raíz del subdominio.
- El dominio personalizado se configura en GitHub Pages; el workflow de Actions no requiere archivo CNAME.
- La captura de DNS no confirma por sí sola la emisión del certificado ni el despliegue.

## 2026-12-02 · Incorporación del historial recuperado

- A petición del usuario se leyó el chat “Auditoría del viaje”. La herramienta devolvió cinco intercambios, sin más páginas; no se afirma haber recuperado todo el historial original del viaje.
- Se conserva como fuente la diferencia entre mensajes del usuario y propuestas o resúmenes del asistente.
- Álamo: periodo 15–20 recuperado del resumen previo, por cotejar con reserva; horarios desconocidos.
- Loreto: Isla Coronado fue la propuesta principal del asistente para el 17. El horario 12:00–12:30 no es una salida confirmada y no se asigna al campo horario.
- Se añade el recorrido propuesto del 18 por Bahía Concepción, El Requesón, Santispac y Mulegé.
- Se recuperan cena en El Mirador del 19 y ballena jorobada del 20 como pendientes mencionados en el resumen del asistente. Sin precios, horarios, ubicaciones exactas ni confirmaciones.
- No se incorporan como datos de reservas los horarios habituales, puntos de embarque o estimaciones de conducción sugeridos por el asistente.
- Palmitas y fecha de Espíritu Santo siguen sin recuperarse. Se mantienen sin inventar valores.
- El despliegue del ajuste de subdominio anterior terminó correctamente en GitHub Actions. El usuario confirmó que puede consultar el sitio.

## 2026-12-02 · Captura de Proyecto Palmita

- Evidencia: imagen de la reserva compartida en este chat. Se extraen exclusivamente datos públicos de viaje; no se copia ni publica la imagen.
- Nombre visible: Proyecto Palmita. Se conserva el id `palmitas` y el nombre anterior Hotel Palmitas como referencia histórica. Estado reservado; pago documentado no se convierte por sí solo en otro estado de reserva.
- Entrada 19 dic y salida 20 dic. El año se contextualiza en el viaje de diciembre de 2026 y el pago fechado 1 dic 2026 de la captura.
- Ubicación: km 62 Las Huertas, El Pescadero, BCS, 23300 México. No se estiman coordenadas a partir del mapa de la imagen.
- Importe total $2,174 MXN, pagado el 1 dic 2026. Se añade `paidOn` opcional al modelo. No se incorpora el crédito promocional al costo ni al pago del viaje.
- Totales actualizados: importes conocidos $10,724.18 MXN; pagos explícitos $8,864.18 MXN. Oasis $1,860 sigue con pago sin verificar.
- Cobertura reconciliada: Zar 15–16, Oasis 18–19 y Palmita 19–20. Sin hospedaje confirmado o reservado para 16–17 y 17–18. Zar 16–17 sigue como propuesta.
- Pendientes de Palmita: horarios de entrada/salida y condiciones. El checklist ya no pide fechas o precio recuperados.
- Se conserva la alerta del 19 y se añade el traslado posterior hacia El Pescadero, sin inventar tiempos de conducción.

## 2026-12-02 · Recibo y detalles de Baja Vice

- Recibo del 02/12/26 compartido por el usuario: evento 16/12/26, Espíritu Santo con Balandra, 2 personas a $1,300, total $2,600, depósito $400 y balance $2,200 MXN. No se publican la imagen, nombres, teléfonos ni otros datos personales del recibo.
- Usuario indica cita 10:45 en el Muelle Fiscal. Salida previamente confirmada 11:00; mensaje del operador informa regreso habitual 17:30, sujeto a condiciones.
- El anuncio dice 6 horas, mientras 11:00–17:30 son 6 h 30 min. Se documenta la diferencia sin reemplazar el regreso habitual por uno inventado.
- Modelo ampliado con pago parcial, anticipo y saldo documentados; campos de cita, regreso habitual e información del tour. El total no se cuenta como pagado: solo $400. Totales conocidos $13,324.18; pagados $9,264.18; saldo explícito pendiente $2,200. Oasis $1,860 sigue sin pago verificado, no sumado al saldo.
- Se incorporan recorrido, inclusiones, recomendaciones y condiciones como información del operador suministrada por el usuario. No se garantizan fauna, nado, arco natural ni todas las paradas. La condición de cancelación del recibo se conserva con alcance por aclarar.
- Balandra aparece en el tour del 16 y en el acceso terrestre adquirido para el 19. Se documentan ambas experiencias sin declarar equivalencia, eliminar registros ni cancelar reservas.
- El checklist deja de pedir la fecha recuperada y pide preparar el tour, verificar duración y resolver su saldo.

## 2026-12-02 · Vuelos aportados por el usuario

- Ida: 15 dic 2026, BJX–SJD, salida 16:39 y llegada 17:28. Regreso: 20 dic 2026, SJD–BJX, salida 17:58 y llegada 20:34.
- Importe informado: $5,407 MXN total, registrado una sola vez en `volaris`. No se divide por tramo ni se infiere cantidad de viajeros. Confirmación previa conservada; pago desconocido.
- Se añade `flightLegs` al modelo. Horas transcritas sin asignar zona horaria ni calcular duración con diferencias de reloj entre aeropuertos.
- Totales locales: conocidos $18,731.18; pagados $9,264.18; saldo explícito $2,200. Importe conocido con pago sin verificar: Oasis $1,860 + Volaris $5,407 = $7,267.
- Checklist y dashboard dejan de pedir los horarios y aeropuertos ya recibidos. Pendiente verificar pago, números de vuelo y zonas horarias.
- La subida anterior de los datos del tour fue rechazada por revisión automática al requerir autorización explícita para exponer su contenido en el sitio público. El usuario pide incorporar primero los vuelos; no se interpreta como respuesta a esa autorización. Los cambios de tour y vuelos permanecen locales hasta resolverla.

## 2026-12-02 · Pago individual y husos horarios

- El usuario aclara que sus vuelos cuestan $5,407 y están pagados. Se conserva `volaris` para persona 1, sin inventar fecha de pago.
- Solicita agregar el mismo importe para persona 2. Se registra otro concepto por $5,407, con pago, confirmación y horarios por verificar; no se copia una reserva ni se asume que está pagada.
- Total de vuelos $10,814; pagados explícitos de vuelos $5,407. Totales locales del viaje: conocidos $24,138.18, pagados $14,671.18, saldo explícito $2,200. Pago sin verificar con importe conocido: persona 2 $5,407 y Oasis $1,860.
- Fuente oficial consultada: CENAM, https://www.cenam.mx/hora_oficial/Default2.aspx (02 dic 2026), Guanajuato Zona Centro UTC−6 y Baja California Sur Zona Pacífico UTC−7. BCS tiene una hora menos en las fechas del viaje.
- Los horarios proporcionados se interpretan como locales de salida y llegada. Offsets explícitos en `flightLegs`; duraciones derivadas 109 min ida y 96 min regreso. La interfaz explica que no se debe restar otra hora al horario de llegada del boleto.
- Aviso visible en todas las secciones: citas del viaje en BCS en hora local; Muelle Fiscal 10:45 BCS equivale a 11:45 BJX.
- Los datos siguen locales, sin intentar eludir el rechazo de publicación previo.

## 2026-12-02 · Correo de Álamo

- Fuente: correo pegado por el usuario. Se extraen datos de viaje sin guardar el correo original, clave, URL de consulta, nombre de conductora, teléfono ni correo electrónico. No se abre el enlace de gestión de reserva.
- Recogida 15 dic 18:00, devolución 20 dic 15:00; misma sucursal Los Cabos Aeropuerto Check In. Horas locales UTC−7, conservadas en ISO con offset.
- Vehículo: Intermediate SUV, Hyundai Creta o similar. No se garantiza modelo específico. Se incluyen características reportadas por el proveedor.
- Pago $6,560.18 ya incluido en totales; no se duplica. Desglose: tiempo/kilometraje $3,127.65, TPL $630, CDW $525, médicos $255, RAP $255, impuestos $904.85 y aeropuerto $862.68. Suma $6,560.18. El descuento promocional no se incorpora como gasto ni pago.
- Se transcriben coberturas y exclusiones suministradas, incluida ausencia de DP; no se amplían garantías ni se interpreta asesoría de seguros. Requisitos documentales del correo se conservan sin nombres.
- Alerta calculada: solo 32 min de aterrizaje a recogida. Confirmar tolerancia por desembarque, equipaje y traslado. Regreso: 178 min entre devolución y salida del vuelo, que deben cubrir inspección, traslado y trámites de aeropuerto.
- El auto se muestra el día de recogida y el de devolución. No se modifica reserva ni se completa pre check-in.
- Garantía, combustible, límites de kilometraje y traslado a sucursal sin datos suficientes. Los horarios del auto dejan de figurar como faltantes.
- Totales del viaje sin cambios. Actualización local mientras sigue pendiente la autorización de publicación anterior.

## 2026-12-02 · Pago de Oasis y Zar

- Mensaje del usuario: Oasis $2,001 y Zar $1,443, ambos pagados. Se actualizan los registros existentes sin crear pagos duplicados ni asumir fecha de pago.
- Oasis: importe anterior $1,860 sustituido por $2,001 (+$141). El importe anterior y su procedencia permanecen en el historial y en la nota del registro.
- Zar: importe incorporado para la estancia ya confirmada 15–16. La alternativa Zar 16–17 sigue propuesta y no pagada ni confirmada por este mensaje.
- Fechas de hospedaje sin cambios. Horarios de entrada/salida siguen sin informar.
- Totales locales: conocidos $25,722.18; pagados $18,115.18; saldo explícito Baja Vice $2,200. Vuelos persona 2 por $5,407 con pago desconocido, sin contarlos como deuda.
- Se actualiza el resumen financiero para que Oasis ya no aparezca entre pagos sin verificar. Continúa pendiente la autorización de publicación previamente solicitada.

## 2026-12-02 · Publicación autorizada de la actualización acumulada

- El usuario autoriza explícitamente publicar después de revisar los cambios del tour, vuelos, auto y pagos de hoteles.
- Esta autorización resuelve el bloqueo anterior de revisión automática para publicar esos detalles de viaje. Se mantienen excluidos documentos, claves, nombres de viajeros, teléfonos y correos.
- Se verificó que main remoto coincide con la base local antes de integrar. Se publica mediante el flujo existente de GitHub Pages.
- Validación previa sin cambios de lógica posteriores: 11 pruebas aprobadas y build de producción correcto. Se revisan los datos públicos antes de subir.
- Los registros y decisiones históricas se conservan; las notas anteriores sobre trabajo local describen el estado de sus respectivas actualizaciones.

## 2026-12-02 · Cancelación reportada de Zar 15–16

- El usuario informa que ya canceló Zar 15–16; no se ejecutó ninguna cancelación desde esta aplicación.
- Estado cancelado incorporado; el registro y pago previo se conservan. No se infiere devolución, penalidad ni fecha de reembolso.
- Totales conservan importes históricos y pagos brutos hasta conocer reembolso; la interfaz lo aclara. La reserva cancelada no cubre noches ni aparece como actividad vigente.
- Tres noches por resolver: 15–16, 16–17, 17–18. Zar 16–17 continúa como propuesta independiente.
- Presupuesto para hotel 15–16: máximo 2,000 MXN total para dos personas. Preferencia evitar traslados largos nocturnos. No se registra una recomendación como reservación.

## 2026-12-02 · Plaza Doradas 15–16 reservado

- Captura del usuario muestra confirmación de Hotel Boutique Plaza Doradas, San José del Cabo: 15 dic entrada 15:00 y 16 dic salida 12:00. Año contextualizado en viaje de diciembre de 2026.
- Habitación Confort con 1 cama King, estacionamiento gratis, recepción 24/7, wifi, aire acondicionado, alberca y limpieza según captura. Capacidad publicada no se interpreta como cantidad de huéspedes.
- Mensajes posteriores aclaran importe $1,500 y pago pendiente en el hotel. Se conserva saldo explícito $1,500 sin contar ningún pago. Dentro del presupuesto reportado de $2,000, sin inventar desglose de impuestos.
- No se publica la captura ni se guardan el número de itinerario o correo. No se inventan dirección exacta ni coordenadas.
- Se añade registro nuevo conservando Zar cancelado y su pago histórico sin reembolso confirmado. No se ejecutan reservas ni cancelaciones reales.
- Quedan 16–17 y 17–18 sin hospedaje vigente. Salida del 16 por planear para llegar al Muelle Fiscal a las 10:45; el check-out máximo a las 12:00 no debe confundirse con la partida prevista.
- Totales históricos registrados $27,222.18, pagos brutos $18,115.18 y saldos explícitos $3,700: Baja Vice $2,200 + Plaza Doradas $1,500. Persona 2 con pago desconocido no se incluye en los saldos.

## 2026-12-02 · Publicación de Plaza Doradas autorizada

- El usuario autoriza explícitamente publicar Plaza Doradas del 15–16, su importe de 1,500 MXN pendiente de pagar en hotel y horarios de entrada/salida, con imagen y datos personales excluidos.
- Esta autorización resuelve el rechazo anterior de revisión automática para la nueva reserva.
- Validación sin cambios posteriores de lógica: 13 pruebas y build de producción correctos. Se comprueba que el remoto coincide con la base local y se revisa el JSON público antes de subir.

## 2026-12-02 · Intención One y cumpleaños del 17

- El usuario planea reservar One para 16–17 por cercanía al muelle. Se registra propuesto, sin importe, pago, horarios ni confirmación de distancia o estacionamiento temprano.
- Zar 16–17 permanece como alternativa histórica con nota de la preferencia nueva. Ninguna de las dos propuestas cubre una noche como reservación vigente.
- 17 dic es cumpleaños: se registra hito sin nombre en datos destinados al sitio público. Pendiente decidir dónde dormir 17–18 y cómo celebrar evitando trayectos largos nocturnos.
- No se modifica ninguna reserva ni se asume cena o actividad contratada. Totales sin cambios; actualización preparada localmente.

## 2026-12-02 · Plan B de estacionamiento MANGLE

- Captura y propuesta del usuario: Estacionamiento MANGLE para el tour del 16, como alternativa si One no autoriza estacionar antes del check-in.
- Se registra propuesto, sin precio, horario, disponibilidad, dirección exacta ni coordenadas verificadas. No se infiere cercanía al Muelle Fiscal.
- Confirmar recogida después del regreso habitual del tour 17:30 más traslado, tarifa completa y cupo para SUV. Las reseñas no garantizan seguridad o vigilancia.
- La imagen muestra también 4 Molinos; se advierte que es otro establecimiento. No se copian captura, nombres o comentarios de terceros.
- Se añade tipo estacionamiento al modelo. Totales sin cambios. Actualización local junto al plan de One y al hito del 17.

## 2026-12-02 · Reputación y traslados MANGLE

- Regla permanente solicitada: calcular todos los tramos y resolver estacionamiento/equipaje, luz, horarios y margen; añadida a AGENTS.md.
- Dirección corroborada en https://www.monitor.com.mx/164258/estacionamiento-mangle/ (Héroes de Independencia, entre 5 de Febrero y Antonio Navarro).
- https://elcentinelabcs.com/lugar/estacionamiento-mangle-la-paz publica 24.145823,-110.317607, valoración 5/5 y 24 h; sin cantidad verificable de opiniones ni confirmación del negocio. No garantiza seguridad.
- Destino de referencia: acceso al Muelle Fiscal 24.161194,-110.318436 publicado en MAPS.ME; validar punto de reunión con Baja Vice.
- Consultas reales 02 dic a OSRM/OSM: automóvil 2495.6 m, 147 s teóricos; peatón 2355.9 m, 1884.7 s. No son tráfico en vivo ni predicción del día 16.
- Plan conservador para taxi: 10–15 min de recorrido más 10–15 de espera; caminata 40–45 min. Añadir estacionar/equipaje 15–20 y acceso final 5. Objetivo llegar antes de cita 10:45; no se crea compromiso de servicio.
- Tarifa, disponibilidad, horario real, personal, cámaras, acceso controlado y condiciones de resguardo siguen por verificar. No copiar reseñas o nombres de terceros.
- Datos y rutas añadidos a la versión local; no se afirman puntos exactos de entrada ni estacionamiento seguro confirmado.

## 2026-12-02 · Uber en La Paz verificado

- Fuente primaria: https://www.uber.com/global/en/r/cities/la-paz-bs-mx/ confirma disponibilidad de la app en La Paz, Baja California Sur; no confundir con otras ciudades llamadas La Paz.
- Uber advierte que las recogidas pueden tardar más que en ciudades grandes. Se añade traslado alternativo MANGLE–Muelle Fiscal sin inventar tarifa ni confirmar servicio.
- Distancia vial OSM 2.50 km y margen en vehículo 10–15 min conservados; espera propuesta 15–30 min es colchón de planificación, no tiempo reportado por la app.
- Confirmar punto de recogida permitido, precio y vehículo el día del tour; mantener taxi como respaldo. No se infiere permiso o disponibilidad de recogida en aeropuerto.
- Tipo Uber añadido al modelo de traslados; fuente oficial visible en el itinerario. Totales sin cambios. Registro local.

## 2026-12-02 · Salida del 16 y regla de manejo nocturno

- Usuario aclara y pide como regla: máximo 60 min de conducción nocturna por traslado; preferir menos de 30. Sin límite diurno inferido. Regla durable en AGENTS y drivingRules.
- Fuentes de ubicación: Plaza Doradas sitio oficial 23.06246986,-109.70295630; One sitio oficial 24.15503,-110.31343. One anuncia estacionamiento; autorización temprana no confirmada.
- Rutas OSM consultadas 02 dic: Plaza–One 187358.7 m/152.49 min; Plaza–MANGLE 185993.6 m/150.42 min. Pasan por MEX1,1D,19. One–muelle peatonal 1037.6 m/13.83 min. Sin tráfico en vivo; peajes/costos por verificar.
- Sol 16 dic en San José 06:52 según https://www.timeanddate.com/sun/mexico/san-jose-del-cabo?month=12 . Salida propuesta 06:25, 27 min antes como referencia, no garantía de luz durante todo el recorrido.
- Conducción planeada 165–180 min; estacionar/equipaje20 y acceso final5. One con caminata20 permite llegar sobre10:10; MANGLE con Uber espera30 y traslado15 permite10:35, solo10 min antes de cita10:45.
- Confirmar estacionamiento/guardaequipaje con anticipación, resolver combustible/pago/check-out antes de06:25 y tener taxi alternativo. No se afirma conexión garantizada y no se recomiendan velocidad ni omitir descansos para cumplir. Si retraso, recalcular y contactar operador.
- Plan añadido a itinerario local, como propuesta. Totales y reservas sin cambios.

## 2026-12-02 · Tres opciones para cada decisión

- El usuario solicita siempre tres opciones para decisiones como restaurantes, hoteles, estacionamientos y tours, para comparar y evitar repetir búsquedas.
- Regla añadida a AGENTS.md: una recomendada y dos alternativas, con motivos, costos con fuente o pendientes, horario, distancias/tiempos, estacionamiento y límites.
- No se inventan alternativas viables para completar el número; marcar las provisionales si faltan verificaciones. No se modifican reservas ni importes por esta preferencia.

## 2026-12-02 · Publicación autorizada del plan logístico

- El usuario autoriza publicar los cambios acumulados: One propuesto, hito de cumpleaños sin nombre, MANGLE como alternativa, Uber verificado, rutas calculadas, salida propuesta del 16 y regla de máximo60 min nocturnos/preferir menos30.
- Ninguna propuesta pasa a reservada o confirmada por publicarse. No se incluyen imágenes, claves ni datos personales.
- Se verificó la base remota y el JSON antes de subir. Validación previa sin cambios posteriores de lógica: 18 pruebas aprobadas y build correcto. GitHub Actions vuelve a validar antes del despliegue.

## 2026-12-02 · Cena del 16: investigación y publicación autorizada

- Usuario pide buscar las tres opciones faltantes y publicar. Claros recomendada para cena temprana, Asadero Rancho Viejo de Márquez de León 228 para más margen y Bismarkcito frente al malecón. Ninguna se confirma ni se suma al presupuesto.
- Fuentes de horarios/ubicaciones: directorio El Centinela para Claros y Rancho Viejo; OpenTable y menú oficial del grupo Cleom 2025 para Bismarkcito. Horarios de diciembre y precios actuales no garantizados. No usar tacos de Bismarkcito después de las 18:00.
- Seis rutas OSM peatonales consultadas el 02 dic: One–Claros 696.4m/9.28min, Claros–muelle390.4m/5.21min; One–Rancho1271.4m/16.95min, Rancho–muelle1052.3m/14.03min; One–Bismark1579.5m/21.06min, Bismark–muelle673.5m/8.98min. Coordenadas de restaurantes del directorio son referencias, no seguridad verificada. UI muestra márgenes prudentes y fuentes.
- Comparación visible en itinerario del 16 y datos separados en dinnerOptions con contrato TypeScript. Se aclara estacionamiento por autorizar, custodia, regreso a One o MANGLE y alternativa ante cansancio. Se corrige encabezado genérico de traslados que decía al muelle incluso para otros destinos.
- Validación local: 18 pruebas aprobadas, TypeScript y build de producción correctos; precaché PWA generado. No se realizó nueva comprobación visual móvil ni navegación offline.

## 2026-12-02 · Propuesta del17–18, desayuno y combustible

- Usuario solicita BahíaConcepción del18 al17 y tourLoreto del17 a mañana18; fechas anteriores conservadas en notas e historial. No hay reserva real de tour modificada. NocheOasis17–18 añadida solo como propuesta; importe nuevo desconocido y18–19 pagado intacto.
- Rutas OSRM consultadas02dic con referencias OSM: One–Oasis358148.1m/260.29min; Oasis–Requesón93089.2m/67.47min; regreso93097.1m/67.54min; Requesón–Coyote15684.5m/11.99min; Coyote–Oasis108559.4m/78.5min; Coyote–Santispac6326.1m/4.88min; Santispac–Mulegé21411.3m/16.81min; Mulegé–Oasis135955.5m/98.64min. No representan tráfico ni estado real de carretera.
- Tres alternativas, recomendada soloRequesón con corteLoreto13:30/playa15:30; dosplayas solo adelantados yLoreto antes12:45; tranquila soloLoreto. Todas condicionadas a descansos/estacionamiento/comida/combustible. Ruta completa conMulegé unos631 km/7h40 teóricas, no recomendar todaslasparadas el17.
- Desayuno incluido segúnOne oficial, horario06–10 soloTrip.com: confirmar06 eljueves17. One siguepropuesto. Salida hotel07:00 con combustible y acceso urbano hasta07:30; llegadaOasis12:15–13:00 segúnparadas.
- Puesta solarLoreto17dic17:37 UTC−7 según sunrise-sunset.org/mx/loreto-baja-california-sur (calendario2026). La referencia Timeanddate @3998294 correspondía a otro punto: no usar como Loreto. Se usa solo referenciaLaPaz amanecer06:56 para salida; no asumirvisibilidad garantizada.
- Combustible inicial desconocido, no afirmar tanque lleno. ÁlamoMéxico publica recargo al devolver menosgasolina. Revisarcontrato/tipo/nivel y preparar el15 lo necesario para no demorar tour16. Candidatas: ATIAllende1015 (horario contradictorio, verificarantes), LaTrojeES13791CiudadConstitución (referencia logística, sinaval, valoraciónúnica negativa), ECONopoloSalvatierraLoreto (directorioEdenred2024–25). Precio y disponibilidad desconocidos; desvíoLoreto porcalcular. No fingir autonomía ni costo del auto similar.
- Oasisoficial anunciaestacionamiento y entrada15/salida11; no implica vigilancia ni permisoantesdeentrada. Confirmar estancia continua, custodia y muelle/hora deltour18 para calcular últimotramo.
- Cambios preparados localmente. Validación: 20 pruebas aprobadas y build de producción correcto con precaché PWA. Revisión visual móvil/offline no realizada en esta actualización.

## 2026-12-02 · One reservado y auto autorizado

- Usuario confirma reservaOne16–17 y permiso para dejarauto. Estado pasa de propuesto a confirmado; importe y pago siguen desconocidos. Campo parkingDetails separa permiso de tarifa, hora temprana, vigilancia y equipaje no confirmados.
- Queda solo17–18 sin reserva. Oasis17–18 recomendado para estancia continua con18–19, sin confirmar contratación ni costo adicional. Tres estrategias: estancia continua enOasis; otrohotel17–18 con custodia y transferencia18 acordadas; soloOasis18–19 con depósito temprano autorizado como respaldo. No se garantiza ninguna disponibilidad.
- Se actualizan resumen, checklist y condiciones del plan16; MANGLE queda respaldo histórico. Totalesmonetarios intactos; registros con datos de importe/pago sin verificar pasan de3 a4 por incorporaciónOne.

## 2026-12-02 · Importe de One

- Usuario informa $2,100 MXN para One16–17; se registra una sola vez. Pago desconocido: no se suma a pagado ni a saldo explícito. Conocidos históricos $29,322.18; pagado $18,115.18; saldo explícito $3,700 sin cambios.

## 2026-12-02 · Pago de One y comparación de cena solicitada

- Usuario confirma One $2,100 pagado; no fecha de pago. Total bruto pagado $20,215.18, conocidos $29,322.18, saldo explícito $3,700.
- Terna activa a petición del usuario: Claros, Piccolo Pomodoro, Dulce Romero. Se conservan Rancho Viejo y Bismarkcito con active:false; contrato opcional active en DinnerOption y filtro de presentación sin borrar registros.
- Dulce Romero: sitio y PDF oficiales publican horario restaurante lunes-sábado08–22 y cena15–22, dirección Allende167, pasta160/202, hamburguesa pollo180 y pizzas238/290. Ejemplo2pastas160+2cafés40=$400, sin propina, sujeto a vigencia. Piccolo: perfil administrado en Tripadvisor publica Mutualismo310/Ocampo y miércoles08–22; RestaurantGuru rango200–400 por persona, referencia sin carta vigente. Fuentes en JSON.
- Coordenadas de referencia ElCentinela: Piccolo24.159291,-110.318224; Dulce24.155848,-110.31908. Rutas peatonales consultadas02dic: One–Piccolo759.8m/10.13min; Piccolo–muelle277.7m/3.7min; One–Dulce764.5m/10.2min; Dulce–muelle778m/10.37min. Márgenes publicados; no certificación de iluminación o seguridad. Auto autorizado en One, custodia/vigilancia todavía pendientes.
- Actualización local validada: 21 pruebas aprobadas y build correcto con precaché PWA. No se realizó nueva revisión visual móvil/offline.

## 2026-12-02 · Circuito panorámico y límite07:15

- Usuario propone máximo07:15 ya en carretera,4h30 conducción y20min de gasolina en Constitución. Se registra cálculo base12:05 llegadaLoreto, no garantía ni renuncia a descansos. Desayuno/check-out/cargaLaPaz antes del corte.
- Se registran seis playas con prioridades y visitas10min salvoRequesón30:80min en playa, más maniobras, accesos, pagos y caminar. Recomendación3: Santispac,Coyote,Requesón, salidaLoreto12:30/Requesón16:00. Dosplayas como respaldo; seis+mirador proyectan18:15–18:45 y38–68min después de puesta17:37: no se acepta como plan viable por posible exceso delmáximo60. Mulegé pueblo no se añade.
- Fuentes primarias: turismo.mulege.gob.mx/mulege.html enumera playas y servicios; referenciasEscondida26.745447,-111.896174 de documento públicoCRT, Burro26.73278,-111.907 de suplemento científicoCopernicus; Armenta26.624462,-111.8094098 deNominatimOSM. AccesoEscondida de terracería reportado porPOSTA, no verificado en fechas delviaje.
- OSRM02dic: Oasis–mirador82694.2m/59.7min, mirador–Santispac31839m/22.48, Santispac–Escondida2998.5m/2.12, Escondida–Burro1828.3m/1.3, Burro–Coyote1499.3m/1.52, Coyote–Requesón15684.5m/12.05, Requesón–Armenta2765.9m/2.39, Armenta–Oasis90331.3m/65.15. Motor ajustaEscondida a camino564m lejos, no demuestra acceso completo ni distancia caminable exacta; reservar margen provisional y recortar si no se verifica.
- Mirador de captura identificado por título y pluscodeH689+Q9Concepción. Coordenada aproximada26.56694,-111.78156 inferida al completar código cercaLoreto; no punto de aparcamiento verificado. Solo parar con espacio permitido fuera de carriles, si no omitir. No se publica imagen.
- Tarifas y vigilancia de playas desconocidas, incluso para visitas10min; no asumir gratuidad ni custodia. Oasisextra17–18 y permiso temprano siguen pendientes. Alternativas previas conservadas en historial, sin reservas modificadas.

## 2026-12-02 · Fotos y participación en el regalo

- Usuario solicita fotos para facilitar elección compartida; finalidad del sitio como regalo de cumpleaños registrada en AGENTS sin nombres públicos.
- Cinco miniaturas Commons verificadas visualmente: Requesón, Santispac, Coyote, Burro y Escondida. CC BY-SA2.0 con fuente/autor/licencia/año por tarjeta y docs/IMAGE_CREDITS.md. Se conserva marca de agua de originales. Armenta sin foto identificada permanece explícitamente pendiente. No usar imágenes de búsqueda sin licencia verificada.
- Fotografías2007/2022 son referencia histórica, no estado actual. Archivos públicos propios de galería incluidos en precaché Workbox con patrónjpg.
- Galería propone favoritas/quizá/pasar guardadas en localStorage y copia de resumen para compartir. Sin nombres, backend, sincronización ni modificación del itinerario oficial por pulsar.
- Guía visual de Sites consultada, con destino GitHubPages establecido por usuario; no se crea Site ni otro proveedor.

- Validación:22 pruebas aprobadas, TypeScript/build correctos; precaché12 entradas,1.66MiB incluyendo5fotos. Miniaturas inspeccionadas visualmente. Vista previaIAB hacia127.0.0.1:5173 volvió a fallar por timeout; interacción móvil y offline real no comprobadas. El servidor local sí inició.

## 2026-12-02 · Restaurante Oasis y actividades18

- Usuario desea cenar/descansar enOasis17, confirma intención de reservar mañana03dic Coronado18 con Sea and Land Tours; no confirma compra ni noche adicional. Se conserva Oasis18–19 pagado y17–18propuesto.
- Oasis oficial anuncia restauranteDelCarmen y roomservice, horario general07:30–22 y comida/cena13–22; diferencia de desayuno07/07:30 pendiente. No repetir su atardecer genérico19:00 para diciembre: referencia solar18dic17:37. Cena no incluida ni pagada por inferencia. Menú oficialPDF2026 enlazado, precio total desconocido.
- Sea and Land Tours identificado por toursloreto.com (no usar oferta de empresa distinta explore-loreto.com). Página pública1600porpersona, salida orientativa09/regreso13:30–14:30, comida/bebidas/equipo y neopreno en invierno. Tarifa deparque110 publicada puede estar desactualizada: confirmar paquete completo. Todo en publicOffer separado, amount/time delregistro permanecennull.
- Tres opciones18: MiLoreto (Salvatierra50, referencia10–21:30), Zopilote(Davis13, horarios16:30/18–22 según fuente; menú primario hotel1697), Oasis. Orlando aparece temporalmentecerrado y LosMandiles se mudó aNopoló: no ofrecerlos como alternativas céntricas verificadas.
- Rutas peatonales OSRM02dic Oasis–MiLoreto1536.4m/20.49min, regreso20.52; Zopilote1336.6/17.82, regreso17.86; misión1486.3/19.82, regreso19.85; marina912.7/12.17, regreso12.24. ReferenciasNominatim/directorios; acceso real delhotel y atajosmalecón no verificados. Márgenes25–30,22–27,25–30 y20–25 respectivamente. Tour sumar10min y confirmar punto real antes de fijar salida.
- Propuesta ligera de misión/plaza/malecón, sinSanJavier ni conducciónextra. INAH publica museo martes-sábado09–15: no garantizar visita posttour. Tarifas, ingresoiglesia y condicionespeatonales pendientes.

- Validación final:23 pruebas aprobadas y build correcto con12 entradasPWA. Se corrigió formato de fechasISO detectado por prueba de márgenesÁlamo; valores originales de recogida/devolución conservados. Vista móvil/offline no repetida en esta actualización.

## 2026-12-02 · Limpieza de reservas y presupuesto; Oasis adicional y reembolso

- Captura del usuario: Oasis17–18,1noche/2adultos/estándar vista al mar,total2320,pagado0,saldo2320. El correo dice recibida y pendiente de confirmación. Se registra reservado+confirmationPending:true; nunca confirmado por inferencia. No se copia imagen ni identificadores/contactos personales.
- Usuario pide solo reservas reales y presupuesto sin ruido. realReservations filtra confirmado/reservado y ordena inicio/hora conocida/título; totals genérico se conserva para auditoría. Vistas usan9registros reales: total24792.18,pagado18772.18,saldo6020. No significa reembolso deZar; su1443pagado histórico sigue en archivo. Referencia vuelo persona2 de5407 y propuestas no se suman. Historial completo en Decisiones, no se borra nada.
- Pendientes en rail derecho de escritorio y flujo móvil: Zar, confirmaciónOasis, Coronado y vuelo2. Oasis recibido cubre solicitud para las5noches, con1confirmación final pendiente.
- Usuario indica Zar7días hábiles desdehoy02dic. Se calcula seguimiento11dic (desde día siguiente,lunes-viernes), no fecha de abono garantizado. Automatizaciones app creadas activas: prueba-de-alerta-del-viaje (02dic22:00 interpretado como22por hora actual20:43) y verificar-reembolso-de-hotel-zar (11dic09:00), horaAmerica/Mexico_City, una ejecución cada una. No se modifican reservas ni se contacta a nadie.

- Validación:25 pruebas aprobadas, TypeScript/build correctos, totales históricos y vigentes verificados separadamente. La UI se revisará sobre el despliegue; no se afirma prueba offline real.

## 2026-12-02 · Pagos y sábado19

- Usuario confirma pagoOasis17–18 por2320 y vuelos2 por5407. Oasis mantiene reservado/confirmationPending porque pago no prueba confirmación final; saldo0. Vuelos2 compra real reservada/pagada, sin inventar fechas u horarios. Historial anterior conservado. Presupuesto vigente30199.18,pagado26499.18,saldo3700.
- ElMirador19 elegido para atardecer, reserva futura03dic. OficialGuaycura13–21; sugerencia mesa16:30, puesta17:38 según sunrisesunset.io/mx/baja-california-sur/todos-santos/ calendarioDiciembre2026. No asumir mesa disponible ni promoción privada. OpenTable refiere más500/persona y40autos, no vigilancia.
- Balandra130pagado conserva status confirmado y nuevo itineraryRole:opcional; usuario informa tarde, CONANP13–17. No se cancela ni se infiere reembolso. Turno/cupo/comprobante por corroborar. Tresplanes: TodosSantos/Palmita/Mirador; descanso/Palmita/Mirador; Balandrabrief sincentro y salir14:00.
- Palmita23.368180035,-110.183717226 del mapa incrustado enweboficial; referencia, no portónexacto. Mirador23.4354314,-110.2330918 yTodosSantos23.450067,-110.225374 deNominatimOSM.
- Rutas02dic: Oasis–Troje145071.5m/103.79min; Troje–Todos287037.9/218.08; Oasis–Todos432109.4/321.86; Todos–Palmita11415.3/13.81; Palmita–Mirador13275.3/16.93; Mirador–Palmita12098.8/15.58; Oasis–Balandra382090.8/286.13; Balandra–Mirador111353.2/102.73. Margen nocturnoMirador–Palmita20–30min, máximo60 y preferencia<30. Seguridad/estacionamiento/equipaje sin verificar. No se asumen vías autorizadas solo por línea delmapa.
- Preparación y pendientes actualizados; no se crean recordatorios adicionales ni reservas reales.

- Validación:26 pruebas aprobadas y build correcto conprecachéPWA. Pago deOasis no altera confirmationPending; vuelos2 sinflightLegs inventados; Balandra conserva pago y condiciónopcional. Historial y presupuesto vigente cotejados. Último tramoBalandra–Palmita119106.5m/105.88min, margen115–135, añadido para alternativa.

## 2026-12-02 · Vuelos compartidos y limpieza de vistas

- Usuario confirma mismos vuelos y horarios para ambos. Se incorporan flightLegs con evidencia explícita; pagos5407cadauno intactos. Pendiente de horariospersona2 resuelto; números de vuelo/check-in permanecen.
- Resumen6días y6decisiones vigentes separados de la bitácora completa, conservada plegada. Preparativos agrupa16acciones vigentes, duplicados/respaldo conservados conactive:false. Progreso y conteos usan soloactivas, sin alterar marcas locales previas.
- Mapa incluye hoteles, muelle, playas, TodosSantos, Mirador yCoronado. Coronado26.117915,-111.2735184 segúnNominatimOSM. ReferenciaPlazaDoradas ya documentada con enlaceOSM; no se inventa fuentehotelera.
- DieztrazadosOSRM calculados02dic enmap-routes.json conoverview=simplified/geometries=geojson desdeURLsya verificadas. Se elimina línea recta, se añaden filtros yBalandraopcional. Sin tráfico en vivo, ni rutasmarinas inventadas. Accesos y estacionamientos exactos por corroborar.

- Se añade aviso de actualización PWA cuando haya serviceworker nuevo, para que futuras versiones puedan recargarse desde el sitio sin cerrar todas las pestañas. No altera preferencias locales. La primera actualización desde versiones anteriores puede requerir reabrir. Se limpian espacios de textos visibles sin tocar fechasISO ni URLs.

- Validación:29pruebas aprobadas, TypeScript/build correctos y12entradas deprecachéPWA. Presupuesto sin cambio30199.18,pagado26499.18,saldo3700. Pruebas verifican vuelos iguales, archivo conservado, accionesactivas ygeometrías de10rutas. Revisión visual deldespliegue pendiente.

## 2026-12-02 · Oasis confirmado y vuelos agrupados

Usuario confirma hotel Oasis17–18: confirmado y pagado, pendiente resuelto y preparativo archivado. No se infiere misma habitación ni custodia. Itinerario agrupa ambos billetes y muestra solo el trayecto del día; contabilidad conserva dos pagos. Se oculta el bloque sin fecha cuando está vacío. Usuario solicita mantener estos cambios locales sin publicar.

## 2026-12-02 · Orden del itinerario16

Ruta principal por One; MANGLE solo referencia breve de respaldo. Zar adicional y sección sin fecha retirados de esta vista, sin borrar datos. Tour antes del regreso habitual17:30 en tarjeta propia; cena al final con prioridad Piccolo, Dulce, Claros y enlaces de búsqueda GoogleMaps (no carta verificada). Cambios locales sin publicación.

## 2026-12-02 · Día17 cronológico y publicación autorizada

Vista única del17 con once pasos breves, estanciaOasis17–19 en una tarjeta confirmada/pagada4321. Los dos registros contables siguen separados; cena propuesta no pagada. Rutas y alternativas plegadas. Eliminadas contradicciones antiguas de confirmación en notas vigentes. Usuario autoriza publicar correcciones acumuladas15–17.

## 2026-12-02 · Día18 y oferta oficial Coronados

Página oficial revisada: cronograma09–14:30 orientativo,1600porpersona y parque110 publicado aparte; tarifa final por confirmar. Incluye picnic/bebidas/equipo/neopreno en invierno. Reserva/pago siguen desconocidos. Vista cronológica breve, traslado peatonal con margen, regreso y descanso; solo Zopilote activo para cena por instrucción explícita (excepción a terna). Enlaces oficial y GoogleMaps. Otras cenas archivadas.

## 2026-12-02 · Estimaciones presupuestarias

TourCoronados3200 + parque220 referencia porconfirmar y gasolina3000 de provisión, separados de pagos/saldos reales. Gasolina1400km (tramos medidos más provisión de tramos locales/aeropuerto no medidos),25/L usuario,13km/Lbase y12–15 supuesto. Consumo no homologado ni garantizado: Hyundai advierte diferencia entre laboratorio y uso real; vehículo Creta o similar aún no entregado. No se asume tanque lleno ni tipo de combustible real. Proyección parcial36619.18, sin comidas/peajes.

## 2026-12-02 · Comidas y días19/20

Mirador2500, cenaLaPaz1000 y bolsaOasis1500 segúnusuario;2500k interpretado2500MXN. Proyección41619.18, no pagos nuevos. Días19/20 en línea temporal, sin actividadballenas inventada. Palmita–SJD cálculoOSRM101275.9m/5011s hacia referencia pública aeropuerto; confirmar sucursalÁlamo, margen105–120min más30–45gas/acceso. Salida12 propuesta/devolución15/vuelo17:58 locales. Sustituir jergaOSM por etiquetas legibles, conservar atribución del mapa.

## 2026-12-02 · Aguascalientes a BJX

GAP149/día×6=894provisión. Virtus320km/15supuesto×25=533.33,reserva600. CentroAGS–parkingGAP148051.8m/6501.8s,plan3h+30parking,salida11/terminal14:30. Origen no domiciliario. Regreso20tras20:34excede60nocturnos:pendientepernocta/alternativa, sin inventar gasto. Proyección43113.18. Alerta app15dic10:30America/Mexico_City.

## 2026-12-02 · Equipaje y peajes

Qué llevar separado dePreparativos, conchecks locales.31objetos prácticos, sin compras deequipo incluido ni medicación recomendada. Volaris restricciones yCoronados consultados. RCO noviembre:autosEncarnación182/León192;corredor374por sentido, depende accesos. CAPUFE30nov:52aeropuerto–SanJosé,95SanJosé–CSL,120aeropuerto–CSL. Reserva1100peajes, no pago ni cotizaciónexacta. Proyección44213.18. Revisar ruta antes desalida; no afirmar sincasetas.

## 2026-12-02 · Domingo opcional

TourLosCabos20:4600ambos segúnusuario, propuesto/opcional no reservado. Revisar gasto previo y horarios antes decomprar. Totalprincipal44213.18, escenario48813.18conopcional. Actividad exacta yoperador sinconfirmar; antecedentejorobada conservado. No se asume compatible con devolución15/vuelo17:58.

## 2026-12-02 · Todos Santos domingo

SIC museoHistoriaRegional sáb/dom08–15, tarifa/aperturaespecífica20porconfirmar. Tresideas: museo,plazamisiónteatroexterior,galerías/café. Alternativas excluyentes demañana TodosSantos09:30–11/conregresohotel11:30 bajo custodiaequipaje autorizada;descanso;o tour4600. SalidaPalmita12 planbase. DirectoTodos–SJD110908.8m/5579.4s porOSRM, endpointaeropuerto aproximado; margen1h50–2h10 másgasolina/Álamo. No prometercompatibilidadsincondiciones.

## 2026-12-02 · Totales destacados y pendientes consistentes

Usuario no ve48813.18. Se destacan ambos escenarios enResumen,Presupuesto,Decisiones ydomingo con funcióncompartida budgetProjection. Pendientes reconciliados sinreabrir Oasis/vuelos resueltos; checklist actualizado con domingo,regresoBJX,logísticaOasis ypresupuesto faltante. README agregaestadoactual diferenciandohistorias.

## 2026-12-02 · Desembolso restante claro

EncabezadoPresupuesto:17714faltantesbase/22314conopcional. Tabla3700reservas pendientes +14014previsiones y4600opcional. Desglosegrupo14014derivadodesdeIDsdeestimaciones (sin importesduplicados). EtiquetaReservas porpagar sustituyeSaldo real. Pagado26499.18yproyecciones sin cambios; otrosgastosdesconocidos siguen explícitos.

## 2026-12-03 · Navegación móvil y lenguaje

Resumen: tarjetas accionables yPreparativos nombrados igual al menú, diferentes dePendientesdelviaje. GrupoÁlamoBJXarchivado por duplicado; acciones concretas conservadas. Botónarriba ybarra inferior móvil, safeareaSafari,menúscroll yobjetivos44px. GoogleMaps como búsqueda de nombre/lugar público en hoteles/restaurantes, sinIDs inventados. Sin cambios financieros. VerificaciónSafari física sujeta a disponibilidad de dispositivo.

## 2026-12-03 · DesayunoOasis y Armenta

Usuario confirma desayunos18/19incluidos enOasis. Campo breakfastDetails porreserva confecha yhorarionull; visibleenreservas/resumen/itinerario. Confirmar horario temprano19para salida07:15. Armenta ysu alternativa/rutas se archivanactive:false, no se borranhistóricos; galería5activas conserva6registros. Presupuesto sin cambios.

## 2026-12-03 · Mirador reservado

Usuario confirma reserva19dic16:30BCS. Estadoreservado, amountnull/paymentdesconocido; bolsa2500estimada se mantiene. Pendientecerrado ypreparativoarchivado, sin darpagoporhecho. Resumen/reservaciones/presupuesto/itinerario19 actualizados. Proyecciones sin cambio; realReservations ahora11 con1importe/pagodesconocido, no deuda inventada.

## 2026-12-03 · Hampton de respaldo y diseñoBCS

HamptonInnSilao–AeropuertoBajío propuesto20–21 a peticiónusuario. No reserva/pago/precio. Hilton publica4km,shuttle/parking/desayunogratuitos; confirmar nocturnidad/custodia/tarifa; parking no figura vigilado. Margen15–20min provisional+espera. Misma opción en resumen/itinerario20/pendientes/presupuesto. Mirador sigue reservado19a16:30 yGoogleMaps. Diseño mar/turquesa/arena/coral, fotoRequesón propia galería conatribución completa, aviso huso plegable; navegaciónmóvil ysafeareas conservadas.

## 2026-12-03 · Aqua Splash

Usuario eligePANTONE14-4812AquaSplash. Referencia oficialhttps://www.pantone.com/articles/press-releases/pantone-announces-color-of-the-year-2027-aqua-splash anuncia01dic2026. #86CED1 se usa como aproximación visual web, no equivalenciaimpresa certificada. Tinta#173F46paracontraste,crema/coralpara calidez. Hero estilo postal con fotoexistente/atribución,tarjetas aqua/arena, barraPWA/icon consistentes. Se conservan datos,botones44px,safeareas ypreferenciamovimientoreducido.

## 2026-12-04 · Reembolso cerrado y Coronados por elegir

Usuario confirma reembolso de Zar recibido; fecha e importe exactos del abono no detallados. Pago histórico1443 y cancelación conservados; pendiente resuelto y recordatorio11dic eliminado. Presupuesto vigente ya excluíaZar: sin doble descuento. Sea and Land no responde según usuario; sin reserva ni pago, queda en evaluación. Itinerario18 deja de usar su horario como plan vigente. Tres alternativas con fuentes oficiales y precios publicados claramente condicionados; cita, disponibilidad18, parque, equipo, políticas y tramos exactos siguen pendientes. Provisión3420 se conserva como referencia histórica, no como cotización de otras empresas.

## 2026-12-04 · Confirmación Coronados

Captura confirma18dic,dos personas,total3200,anticipo320,saldo2880. Reserva confirmada/pago parcial; no publicar identificador ni captura. Hora/muelle/regreso sin confirmar. Registro previo y estimación preservados en historial,3200 salen de estimaciones para no duplicar; parque220 provisional. Reservas33399.18,pagado26819.18,saldo6580; principal44213.18/opcional48813.18sin cambio. Se cierra reservar y abre logística; alternativas plegadas como archivo.

Actualización04dic: usuario confirma citaCoronados18a09:00 enmarina juntoa restauranteBajaMar (horaBCS). SalidaOasis08:15propuesta; rutaúltimotramo/desayuno/resguardo yregreso porconfirmar.

## 2026-12-04 · Regreso Coronados

Usuario informa regreso aproximado14:00BCS para18dic. Se actualiza returnTime con nota de estimación, itinerario, resumen, pendientes y preparativos. Caminata20–25min más desembarque hastaOasis, llegada14:30–14:45 condicionada. Sin cambios financieros.

## 2026-12-04 · Parque Coronados260

Usuario informa130por persona,260ambos,compra ahí mismo pendiente,no incluidos. Sustituye referencia220 (+40). Sin cambio reservas/pagos/saldos; principal44253.18,opcional48853.18,estimaciones10854,falta17434/22034. BrazaletesBalandra19son independientes y no se alteran.

## 2026-12-04 · Tarde18 para elegir

Tres opciones separadas con Maps,fuentes,costos y limitaciones; WineCellar295+2x150=595IVAincluido según carta, sinpropina/taxi,no cena completa. Nopolótramo/acceso/costos null,no promesa de agua caliente. Zopilote1.34km/22–27minapee referenciaexistente. Summary y timeline reemplazan cena impuesta por elección; historial conserva previo. Presupuesto incluye comparativa sin sumar alternativas ni crear bolsa no autorizada; totales44253.18/48853.18sin cambio. Preparaciónparque actualizada, quitado pendiente de precio ya confirmado. Preferencia local/compartir explícito, no sincronización. Fotos soloenlaces sin copiar assetsconlicenciadesconocida. No comprobación física de Safari/offline en esta sesión.

## 2026-12-04 · Comida18 breve

Orlando’s,MiLoreto ydelCarmenOasis como opciones breves conGoogleMaps, sin reserva ni sumarse a presupuesto. Referencias previas yfuentes04dic conservadasen historialpúblico; costos/ruta desconocidos se explicitan. Nocomprobación física Safari en estaedición.

## 2026-12-04 · Hoy, Lo siguiente y calendario

Autorizaciónusuario para primeras tresmejoras. Agenda derivada de reservas vigentes, vuelos deduplicados,horasUTC yvisualizaciónlocal. Hoy usaBCS/fechaelegida,previsualizaciónfuera delviaje yselector15–20. Próximoevento no asume finalización; enlacesMapsrequierenred/validaciónentrada. Seis salidaspropuestas enJSONcon fuente; calendario predeterminado solo7citas,planesoptin/TENTATIVE,avisos1día/1hora,UIDestable,CRLFyfold75bytesUTF8. Tests verifican vuelos109min,UTC,renta18/15BCS,alarmas,escape,medianoche ydesconocidos. PruebaICS5mincon1alarma inicio. Apple permiteimportarICSdesdeMail; sinpush ni sincronización/promesas de importación oavisos. CorregidavisualizaciónÁlamo:serializaciónoffset−06equivalente a18:00/15:00BCS, no19:00/16:00rotuladosUTC−7. Pagos/reservas sin cambios. Vista local noaccesibledesde navegadorautomatizado(timeout127.0.0.1); verificar publicado en ancho móvil. Safari físico yalarma real requieren comprobación delusuario.

Validación publicada04dic:40tests ybuildcorrectos; GitHubPagesfbfc44f desplegado. Navegador390×844:Hoy/vistaprevia15,selector18con08:15BCS,cita09:00encontenido,checkbox7→13eventos ydescargaICS exitosa. Botónprueba5min muestraestadoarchivo generado. Se aplicó actualizaciónPWA para evitar versiónantigua. No se importóarchivoenCalendario niseverificósonidoen iPhone físico; offline solo precachebuild12assets, no pruebadesconexión.

## 2026-12-04 · Itinerario compacto y avisos manuales

Autorizado porusuario. Timeline17/18/19/20 conservaordenexistente,15/16derivanagenda convuelos/renta; hoteldenoche yregresotour visibles. Logística,fuentes yopciones previas permanecenen detallescompletos, sinborrar datos. Hoycompacta detallelargodepróximoevento. ManualAlerts enHoy/Preparativos deriva6salidasnavigationPlans+salidaMirador16:00declosingDays; alarma15minantes claramentepropuesta, no reserva. Fechas2026 ydosrepresentacionesdelmismoinstanteBCS/centro; copiarlista nocreaalarmas. RecordatoriosUrgenteiOS26.2+ requieredecisión/permiso/pruebadelusuario. Reporteusuario:pruebaavisofuncionó,no afirmarsonidourgente. Presupuesto yreservas sin cambios.

Validación:41tests ybuildcorrectos. Versión2988a18 publicada yrevisadaa390×844:18cita09:00/saldo2880/regresoaprox14, detallesdesplegablesyopcionesOrlando/WineCellarpreservadas. Lista7horarios10:45centro,06:10/07:00/08:00/07:00/15:45/11:45BCS ybotóncopiarexitoso. Sin crearalarmasni comprobarurgenteenSafari/iPhonefísico. Introacortadaparaevitarocuparpantallaconavisos.

## 2026-12-04 · Mis avisos

Autorizado por usuario. Catálogo derivado14(7citas1hantes,7salidas15minantes),guardadoidempotente porID,perfil local validado sinincluirPII. NoticesProvider comparteestado enpágina,storageerroresvisibles. Configuración manual marcada porusuario; fingerprintdehora/zona/título obliga revisar cuandoactualiza. Quitar no borraiPhone. Accesos desdeHoy/itinerario/ManualAlerts ysecciónMisavisos con filtros/copiar. Sin cambios financieros.

## 2026-12-04 · Offline y Por pagar hoy

Autorizados. Estadooffline comprueba cachéHTML/entryJS/CSSycontroldelworker, onlineesindicadordeldispositivonopruebared. Marca de pruebamodoaviónmanual asociadaalbundleactual, no garantía automática. Maps/externos necesitared; Safari puede borraralmacenamiento. Tests con cachéantigua/incompleta/ausente.

PrevisionesplannedFor:18parque260,16cena1000,19Mirador2500,20opcional4600; resto nullcompartido. Saldos porfechaactividad no afirman fechadecobro. DailyPayments enResumen/Hoy/Itinerario, separa desconocidoMirador yevita cobrarBalandrapagada. Test asegura6580saldos,10854previsionescompartidas+fechadas sin duplicación. Totales44253.18/48853.18intactos.

Validación04dic:45tests/build yPages e2fa24b correctos. Browser390×844 aplicóactualizaciónPWA; OfflineStatus detectaInformaciónesencialguardada ypermiteComprobararchivos. Día18visible2880saldo+260previsión=3140. Guíademodoavión/externosvisible; checkboxprueba permanecefalse,noseafirmanavegaciónsinred nivalidaciónSafari físico. Presupuesto global sin cambios.

## 2026-12-09 · Revisión integral y mejoras visuales, móviles y de rendimiento (rama `antigravity/gemini-pro-mejoras`)

- **Correcciones visuales y PWA (Paquete 1)**:
  - Selector de días en `Itinerario` corregido con `repeat(6, minmax(0, 1fr))` y etiqueta compacta `DIC`, eliminando el desbordamiento horizontal en móvil (`390 px`) y el recorte del día 20 en escritorio (`1280 px`).
  - Contexto de apilamiento aislado (`isolation: isolate; z-index: 1`) en `.map` para que los controles de Leaflet no queden encima de la barra superior ni del menú inferior móvil.
  - Botón flotante `Arriba` visible solo tras desplazar la página (`scrollY > 320`), evitando superposiciones al cargar.
  - Generados íconos PNG a partir de `public/icon.svg` (`apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`, `favicon.ico`) e incorporados en `index.html`, manifest PWA y precaché Workbox.
  - Actualizadas etiquetas desactualizadas en `places` (`loreto`, `oasis-map`, `coronado-map`), alerta 3 de `alamo` (Plaza Doradas ya confirmado) y prioridad visible de `La Escondida` en galería (`5`, tras archivarse Armenta), sin modificar reservas, importes ni historial. Normalizados espacios faltantes en textos activos de `src/data/trip.json` y componentes.
- **Ergonomía móvil/escritorio y navegación por hash (Paquete 2)**:
  - Compactado `OfflineStatus` en una barra desplegable discreta junto al aviso de huso horario (manteniendo comprobación de caché y marca manual de modo avión); `NoticesFeedback` se oculta cuando está vacío o dentro de `Mis avisos`.
  - Reordenado `Resumen` para mostrar la portada postal arriba del pliegue; ocultada la lista duplicada de pendientes en escritorio (donde `PendingRail` ya es visible); rejillas `2×2` en resumen (`<1440 px`) y `2` columnas en `RemainingBudget`.
  - Menú lateral agrupado en tres bloques; `src/routing.ts` sincroniza pestañas y días con el hash de la URL (`#itinerario/18`, `#galeria`, etc.) permitiendo usar el botón Atrás y compartir enlaces directos. `<details className="full-day-details">` usa `key={selected}` para restablecerse al cambiar de día.
- **Rendimiento y elecciones compartidas (Paquete 3)**:
  - `TripMap` y Leaflet cargados bajo demanda con `React.lazy` + `Suspense` (reduciendo el bundle inicial de `672 kB` a `510 kB` y el CSS inicial de `62 kB` a `35 kB`, conservando los chunks en el precaché PWA).
  - Consolidados y formateados `src/style.css`, `src/baja-theme.css` y `src/main.tsx`, eliminando el bloque de tema duplicado anterior.
  - Añadido `SharedChoicePicker` (guardado solo en `localStorage` y compartible, sin sincronizar ni alterar reservas/presupuesto) para la cena del 16 en La Paz y la mañana del domingo 20.
- **Validación**: 47 pruebas aprobadas (`npm test`), build de producción y precaché PWA de 22 entradas (`npm run build`), más inspección visual real en navegador a `390×844` y `1280×800`. Sin cambios financieros ni modificación de reservaciones; listo en rama `antigravity/gemini-pro-mejoras` sin publicar en `main`.


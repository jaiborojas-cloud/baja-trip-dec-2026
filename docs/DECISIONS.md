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

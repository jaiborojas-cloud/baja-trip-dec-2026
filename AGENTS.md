# Continuidad del proyecto

Este repositorio es la fuente oficial del viaje del 15 al 20 de diciembre de 2026. Leer README.md, src/data/trip.json y docs/DECISIONS.md antes de hacer cambios.

- Idioma de interfaz y documentación: español. Stack: React, TypeScript, Vite, Tailwind, Leaflet y PWA estática en GitHub Pages.
- Separar datos de componentes. Actualizar `src/model.ts` al cambiar el contrato de `src/data/trip.json`.
- No inventar fechas, horarios, importes, ubicaciones exactas, estados ni comprobantes. Usar null para desconocidos. Conservar fuente y fecha de actualización.
- La confirmación y el pago son dimensiones independientes. Un importe conocido no demuestra que esté pagado ni que esté pendiente.
- Conservar registros anteriores, incluidas propuestas y descartados. Registrar cada cambio sustantivo en docs/DECISIONS.md y el historial público pertinente.
- Nunca incorporar nombres de viajeros, teléfonos, correos, localizadores, números de documentos, QR ni comprobantes privados al repositorio o bundle público.
- No modificar reservaciones reales. El checklist solo se guarda localmente, no confirma nada ni modifica el JSON.
- No asignar fechas a Palmitas ni a Espíritu Santo sin evidencia. Las dos noches pendientes son una declaración del usuario; no asignarlas a días específicos sin reconciliar Palmitas.
- Coordenadas del mapa: referencias aproximadas de lugares; no representan hoteles exactos. No presentar líneas rectas como rutas por carretera.
- Ejecutar `npm test` y `npm run build` tras cambios de datos o lógica. Verificar en móvil y offline si el entorno permite vista previa; documentar límites reales.
- Crear ramas con prefijo `codex/`. No desplegar en otro proveedor; el destino solicitado es GitHub Pages.
- Preferencia permanente del usuario: evitar traslados largos de noche. En cada tramo revisar origen/destino exactos, ruta vial o peatonal, distancia, tiempo calculado y fuente/fecha, margen de tráfico, paradas, luz diurna y husos. No dar por viable una conexión usando solo tiempo de conducción.
- Regla explícita de conducción nocturna: máximo 60 minutos por traslado; preferiblemente menos de 30 minutos. Este límite se refiere a la parte nocturna, no a la duración total de manejo diurno. Estimar minutos antes de salida del sol/después de puesta del sol con fecha, zona y fuente; advertir cuando se exceda el objetivo preferido y no presentar como viable un plan que supere 60 minutos nocturnos sin replantearlo con el usuario. No confundir crepúsculo con luz diurna plena ni prometer visibilidad por la hora solar.
- En cada actividad con auto resolver estacionamiento: disponibilidad, horario compatible con regreso, tarifa, cupo SUV, control de acceso, vigilancia y qué cubre el resguardo; prever equipaje y documentos. Reseñas positivas no equivalen a seguridad verificada. Si falta evidencia, marcar pendiente.
- Calcular también los últimos tramos: estacionamiento/hotel a muelle, taxi y espera, caminata final, dejar equipaje, trámites de renta y check-in. Incluir alternativa si falla estacionamiento o hay retraso. Separar tiempo del motor de rutas, tiempo prudente de planificación y horario confirmado; usar null si no se puede calcular con evidencia.
- Regla de decisiones: presentar siempre tres opciones comparables para restaurantes, hoteles, estacionamientos, tours y decisiones similares, ordenadas con una recomendada y dos alternativas. Para cada una incluir motivo, precio total o rango con fuente (o pendiente si no se verificó), horario compatible, distancia y tiempo desde el punto real del itinerario, estacionamiento/traslado y limitaciones relevantes. Facilitar elegir sin que el usuario deba repetir búsquedas. No rellenar la terna con lugares cerrados o incompatibles como si fueran viables: si no hay tres verificadas, explicitar qué alternativas siguen provisionales. No inventar precios, disponibilidad ni seguridad.

## Siguiente sesión

Revisar docs/DECISIONS.md para estado de validación. Obtener acceso al remoto, instalar dependencias si faltan, completar comprobación visual y confirmar cobertura de noches y traslados antes de editar el itinerario.

## Sitio para compartir y decidir juntos

- El viaje es un regalo de cumpleaños. El sitio debe dar visibilidad y oportunidad de elección a ambas personas, con lenguaje cálido y sin revelar nombres u otros datos personales en el bundle público.
- En decisiones de destinos, hoteles, comidas y actividades, mantener tres opciones comparables cuando existan; incluir fotos reales identificadas si se encuentran, motivo, costo con fuente o pendiente, tiempo, accesos y restricciones. No imponer la recomendación como elección acordada.
- Registrar autor, licencia, procedencia, fecha de consulta y antigüedad de cada fotografía; respetar créditos y licencias. No presentar fotos antiguas como estado actual ni usar imágenes de otra playa para completar una tarjeta. Si falta foto, indicar pendiente.
- Facilitar marcar preferencias y compartirlas explícitamente. Las selecciones del navegador son locales, no sincronizadas y no modifican JSON, reservas ni decisiones oficiales. Incorporar al estado oficial solo lo que el usuario confirme.

- Reservaciones y Presupuesto muestran solo registros reales vigentes (confirmado/reservado), ordenados por inicio. Propuestas, descartados, cancelaciones y referencias no verificadas permanecen en Decisiones/archivo y no se suman al presupuesto vigente. Reembolsos se siguen en Pendientes sin asumir cobro; preservar pago histórico. Una solicitud recibida pendiente de confirmación usa reservado y confirmationPending:true, sin promoverla a confirmado.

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

## Siguiente sesión

Revisar docs/DECISIONS.md para estado de validación. Obtener acceso al remoto, instalar dependencias si faltan, completar comprobación visual y confirmar cobertura de noches y traslados antes de editar el itinerario.

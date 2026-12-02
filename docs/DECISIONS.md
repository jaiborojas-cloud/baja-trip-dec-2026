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

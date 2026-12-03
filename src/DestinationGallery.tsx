import { useState } from 'react';
import type { GalleryDestination } from './model';

type Choice = 'favorita' | 'quizá' | 'pasar';
const key = 'baja-destination-choices-v1';
export function DestinationGallery({ destinations }: { destinations: GalleryDestination[] }) {
  const [choices, setChoices] = useState<Record<string, Choice>>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '{}');
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
      return Object.fromEntries(Object.entries(saved).filter(([id, value]) => destinations.some(d => d.id === id) && ['favorita', 'quizá', 'pasar'].includes(value)));
    } catch { return {}; }
  });
  const [message, setMessage] = useState('');
  const [summary, setSummary] = useState('');
  function choose(id: string, choice: Choice) {
    const next = { ...choices };
    if (next[id] === choice) delete next[id]; else next[id] = choice;
    setChoices(next);
    try { localStorage.setItem(key, JSON.stringify(next)); setMessage('Preferencia guardada en este navegador.'); }
    catch { setMessage('El navegador no permite guardar. Puedes copiar tus preferencias antes de cerrar.'); }
  }
  async function copy() {
    const text = 'Mis preferencias · playas del 17 de diciembre\n' + destinations.filter(d => choices[d.id]).map(d => `${d.name}: ${choices[d.id]}`).join('\n') + '\nPropuesta para conversar; falta revisar ruta, accesos y tiempos. No modifica el itinerario oficial.';
    setSummary(text);
    try { await navigator.clipboard.writeText(text); setMessage('Preferencias copiadas. Puedes pegarlas en el chat que elijas.'); }
    catch { setMessage('Selecciona y copia el texto de abajo para compartir tus preferencias.'); }
  }
  const selected = Object.keys(choices).length;
  return <section className="panel destination-gallery">
    <div className="section-title"><h2>¿Qué playas te gustaría conocer?</h2><span>{selected} con preferencia</span></div>
    <p>Explora las fotos y elige tus favoritas para construir el día juntos. Los minutos indicados son de visita: hay que sumar carretera, accesos y estacionamiento.</p>
    <p className="muted">Tus elecciones se guardan solo en este navegador. Compártelas para acordar el plan; marcar favoritas no cambia reservas ni el itinerario.</p>
    <div className="gallery-actions"><button className="gallery-copy" onClick={copy} disabled={!selected}>Copiar mis preferencias</button><span role="status" aria-live="polite">{message}</span></div>
    {summary && <label className="preference-summary">Resumen para compartir<textarea readOnly value={summary} rows={7} onFocus={e => e.target.select()} /></label>}
    <div className="destination-grid">{destinations.map(destination => <article className="destination-card" key={destination.id}>
      {destination.photo ? <><a href={destination.photo.src} target="_blank" rel="noreferrer" aria-label={`Abrir fotografía completa de ${destination.name}`}><img src={destination.photo.src} alt={destination.photo.alt} loading="lazy" decoding="async" width="1000" height="660" /></a><div className="photo-credit">Foto de {destination.photo.year} · {destination.photo.author}<br/><a href={destination.photo.sourceUrl} target="_blank" rel="noreferrer">Fuente original</a> · <a href={destination.photo.licenseUrl} target="_blank" rel="noreferrer">{destination.photo.license}</a></div></> : <div className="photo-pending">{destination.name}<small>Fotografía identificada pendiente</small></div>}
      <div className="destination-body"><h3>{destination.name}</h3><p className="destination-priority">{destination.priority} · {destination.visitMinutes} min de visita propuesta</p><p>{destination.note}</p><div className="destination-choices" role="group" aria-label={`Preferencia para ${destination.name}`}>{(['favorita', 'quizá', 'pasar'] as Choice[]).map(choice => <button key={choice} aria-pressed={choices[destination.id] === choice} onClick={() => choose(destination.id, choice)}>{({ favorita: 'Me encanta', quizá: 'Quizá', pasar: 'Pasaría' })[choice]}</button>)}</div></div>
    </article>)}</div>
    <p className="gallery-disclaimer">Fotografías históricas de referencia; no garantizan marea, clima, acceso, servicios ni seguridad actuales. Tarifas y estacionamiento de las playas pendientes de verificar. Algunas imágenes se encuadran en la tarjeta; pulsa la foto para verla completa.</p>
  </section>;
}

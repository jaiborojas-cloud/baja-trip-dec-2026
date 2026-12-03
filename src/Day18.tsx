import { PlaceLink } from './PlaceLink';
import type { TripData } from './model';

export function Day18({trip}:{trip:TripData}) {
  const offer=trip.records.find(r=>r.id==='loreto-tour')!.publicOffer!;
  const dinner=trip.dinnerOptions.find(o=>o.id==='zopilote18')!;
  return <>
    <div className="notice"><div><strong>Coronados · tour por reservar</strong><p>Horas locales BCS (UTC−7). El programa del operador es orientativo; la cita y el muelle exactos siguen por confirmar.</p><a href={offer.sourceUrl} target="_blank" rel="noreferrer">Ver tour oficial, fotos y condiciones</a></div></div>
    {trip.day18Timeline.map(step=><article className="record" key={step.title}><div className="record-body"><small>{step.time}</small><h3>{step.title}</h3><p>{step.detail}</p>{step.title==='Desayuno y preparación en Oasis'&&<PlaceLink url={trip.records.find(r=>r.id==='oasis')!.googleMapsUrl!}/>} {step.title==='Cena en Zopilote Brewing'&&<><p>{dinner.hours}</p><p>{dinner.priceNote}</p><p><a href={dinner.googleMapsUrl} target="_blank" rel="noreferrer">Google Maps · ubicación, fotos y menús disponibles</a> · <a href={dinner.sourceUrl} target="_blank" rel="noreferrer">Zopilote · sitio y carta</a></p></>}</div></article>)}
    <details className="tour-details"><summary>Preparativos, acceso al parque y rutas de consulta</summary><p>{offer.note}</p><p>Llevar traje de baño, toalla, gorra, lentes de sol y protección solar; zapatos si desean caminar por senderos. Alcohol y propinas se pagan aparte.</p><p>No asumir disponibilidad ni custodia del auto por tener hospedaje. Acordar acceso y resguardo con Oasis antes de salir.</p>{dinner.routes.map(route=><p key={route.origin}><a href={route.sourceUrl} target="_blank" rel="noreferrer">{route.origin} → {route.destination} · Ver ruta a pie</a></p>)}<small>Fuente del tour: Sea and Land Tours · consulta 02 dic 2026. Tiempos estimados sin tráfico en vivo. Revisar las condiciones al salir.</small></details>
  </>;
}

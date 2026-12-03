import { BedDouble } from 'lucide-react';
import { PlaceLink } from './PlaceLink';
import type { TripData } from './model';
export function ReturnStay({trip,compact=false}:{trip:TripData;compact?:boolean}) {
  const stay=trip.returnStay;
  return <section className="panel return-stay"><div className="section-title"><div><span className="section-kicker">Regreso con calma · 20 de diciembre</span><h2><BedDouble size={21}/> {stay.title}</h2></div><span className="badge propuesto">opcional · sin reserva</span></div><h3>{stay.name}</h3><p>{stay.note}</p><PlaceLink url={stay.mapsUrl}/><a className="text-link" href={stay.sourceUrl} target="_blank" rel="noreferrer">Consultar hotel y tarifa</a>{compact?<details><summary>Traslado y estacionamiento por confirmar</summary><p>{stay.transferNote}</p></details>:<p>{stay.transferNote}</p>}</section>;
}

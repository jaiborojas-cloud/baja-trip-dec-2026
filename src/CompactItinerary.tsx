import { SaveNoticeButton, useNotices } from './MyNotices';
import type {TripData,RecordItem} from './model';
import {journeyEvents,eventClock} from './journey';
import {PlaceLink} from './PlaceLink';

export function CompactItinerary({trip,selected}:{trip:TripData;selected:string}){
  const {catalog}=useNotices();
  const aliases:Record<string,string>={"La Paz → Loreto":"salida-loreto","Oasis → marina de Loreto":"salida-marina","Salir de Loreto":"salida-sur","Salir hacia El Mirador":"salida-mirador","Palmita → zona del aeropuerto SJD":"salida-sjd","Devolver SUV en Álamo":"alamo-return","Volaris SJD → BJX · ambas personas":"flight-2026-12-20-SJD-BJX"};
  const noticeId=(title:string,id?:string)=>catalog.find(c=>c.date===selected&&(c.id===aliases[title]||c.title===title||c.id===id))?.id;
  const events=journeyEvents(trip).filter(e=>e.date===selected);
  const detailed=selected==='2026-12-17'?trip.day17Timeline:selected==='2026-12-18'?trip.day18Timeline:trip.closingDays.find(d=>d.date===selected)?.steps;
  const hotel=trip.records.find(r=>r.kind==='hotel'&&['confirmado','reservado'].includes(r.status)&&r.start!==null&&r.end!==null&&r.start<=selected&&r.end>selected);
  function matched(title:string):RecordItem|undefined{
    const id=title.startsWith('Isla Coronados ·')?'loreto-tour':title.startsWith('El Mirador ·')?'mirador':title.startsWith('Proyecto Palmita')?'palmitas':title.startsWith('Hotel Oasis')?'oasis-extra-17':title==='Devolver SUV en Álamo'?'alamo':null;
    return trip.records.find(r=>r.id===id);
  }
  const destinations:Record<string,string>={
    'Desayuno en One':'One La Paz Baja California Sur',
    'La Paz → Loreto':'Hotel Oasis Loreto Baja California Sur',
    'Hotel Oasis · estancia 17–19':'Hotel Oasis Loreto Baja California Sur',
    'Santispac · 10 min':'Playa Santispac Baja California Sur',
    'El Coyote · 10 min':'Playa El Coyote Bahia Concepcion Baja California Sur',
    'El Requesón · 30 min':'Playa El Requeson Bahia Concepcion Baja California Sur',
    'Regreso directo a Oasis':'Hotel Oasis Loreto Baja California Sur',
    'Cumpleaños, cena y descanso':'Hotel Oasis Loreto Baja California Sur',
    'Desayuno y preparación en Oasis':'Hotel Oasis Loreto Baja California Sur',
    'Oasis → marina de Loreto':'Restaurante Baja Mar Marina Loreto Baja California Sur',
    'Volver a Oasis y descansar':'Hotel Oasis Loreto Baja California Sur',
    'Paseo por Todos Santos':'Plaza Todos Santos Baja California Sur',
    'Salir hacia El Mirador':'El Mirador Ocean View Restaurant Todos Santos',
    'Salir de Loreto':'Hotel Oasis Loreto Baja California Sur',
    'Volver directo a Palmita':'Proyecto Palmita El Pescadero Baja California Sur',
    'Palmita → zona del aeropuerto SJD':'Aeropuerto Internacional Los Cabos SJD',
    'Volaris SJD → BJX · ambas personas':'Aeropuerto Internacional Los Cabos SJD'
  };
  const steps=detailed?detailed.map(s=>({time:s.time,title:s.title,detail:s.detail,record:matched(s.title),location:matched(s.title)?.meetingPoint??matched(s.title)?.place??destinations[s.title]??null,maps:matched(s.title)?.googleMapsUrl??(destinations[s.title]?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(destinations[s.title]):null),proposed:!matched(s.title),source:null as string|null})):events.map(e=>({time:eventClock(e)+(e.end?' → llegada '+new Intl.DateTimeFormat('es-MX',{timeZone:e.date==='2026-12-20'?'America/Mexico_City':'America/Mazatlan',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(e.end))+(e.date==='2026-12-20'?' centro':' BCS'):''),title:e.title,detail:e.detail+'\n'+e.parking,record:trip.records.find(r=>r.id===e.id),location:e.location,maps:'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(e.location),proposed:e.proposed,source:e.source}));
  return <section className="compact-itinerary" aria-label="Itinerario rápido"><p>Horas BCS salvo indicación. Las estimaciones pueden cambiar; Maps muestra lugares de referencia.</p><ol className="compact-timeline">{steps.map((s,i)=><li key={s.title+i}><article><p className="compact-time">{s.time}</p><h3>{s.title}</h3>{s.record&&<span className={'badge '+s.record.status}>{s.record.status}{s.record.payment==='pagado'?' · pagado':''}</span>}{!s.record&&s.proposed&&<span className="badge propuesto">Plan · revisar horario</span>}{s.location&&<p>{s.location}</p>}{s.record?.balanceDue!=null&&s.record.balanceDue>0&&<p><strong>Saldo: {s.record.balanceDue.toLocaleString('es-MX',{style:'currency',currency:'MXN'})}</strong></p>}{s.maps&&<PlaceLink url={s.maps}/>}{noticeId(s.title,s.record?.id)&&<SaveNoticeButton id={noticeId(s.title,s.record?.id)!}/>}<details><summary>Logística y detalles</summary><p>{s.detail}</p>{s.source&&<small>{s.source}</small>}</details></article></li>)}</ol>{!detailed&&trip.records.filter(r=>r.kind==='tour'&&r.start===selected&&r.returnTime&&r.status==='confirmado').map(r=><article className="record" key={'return-'+r.id}><div className="record-body"><p className="compact-time">{r.returnTime} · regreso aproximado</p><h3>Regreso de {r.title}</h3><p>Sujeto al clima y operación. Revisar el último traslado al hotel en los detalles del día.</p></div></article>)}{hotel&&<article className="record night-card"><div className="record-body"><h3>Esta noche · {hotel.title}</h3><p>{hotel.payment==='pagado'?'Hospedaje pagado':'Revisar pago de hospedaje'} · {hotel.status}</p>{hotel.googleMapsUrl&&<PlaceLink url={hotel.googleMapsUrl}/>}<details><summary>Entrada, equipaje y estacionamiento</summary><p>{hotel.note}</p></details></div></article>}<p>Para elegir comidas, playas o actividades y consultar rutas, abre los detalles completos del día abajo.</p></section>;
}

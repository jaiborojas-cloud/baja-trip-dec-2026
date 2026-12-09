import type { TripData } from './model';

export interface JourneyEvent {
  id:string; title:string; date:string; at:string; end?:string; location:string;
  detail:string; parking:string; source:string; proposed:boolean; balance:number|null;
}
export function bcsDate(now:Date) {
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mazatlan',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  return ['year','month','day'].map(k=>parts.find(p=>p.type===k)!.value).join('-');
}
export function tripDay(trip:Pick<TripData,'start'|'end'>,now:Date) {
  const day=bcsDate(now);return day<trip.start?trip.start:day>trip.end?trip.end:day;
}
export function journeyEvents(trip:TripData):JourneyEvent[] {
  const result:JourneyEvent[]=trip.navigationPlans.map(p=>({...p,at:`${p.date}T${p.time}:00${p.offset}`,detail:p.detail,proposed:true,balance:null}));
  for(const r of trip.records) {
    if(!['confirmado','reservado'].includes(r.status)||r.confirmationPending)continue;
    const common={location:r.meetingPoint??r.place??'Ubicación pendiente',detail:r.note,source:r.source,proposed:false,balance:r.balanceDue??null,parking:'Revisar acceso, equipaje y resguardo en el itinerario; una reserva no garantiza vigilancia.'};
    if(r.flightLegs) {
      // Las dos personas comparten vuelos: una cita, dos pagos independientes.
      for(const l of r.flightLegs) {
        const id=`flight-${l.date}-${l.origin}-${l.destination}`;
        if(result.some(e=>e.id===id))continue;
        result.push({...common,id,title:`Vuelo ${l.origin} → ${l.destination} · ambas personas`,date:l.date,at:`${l.date}T${l.departureTime}:00${l.departureOffset}`,end:`${l.date}T${l.arrivalTime}:00${l.arrivalOffset}`,location:l.origin==='BJX'?'Aeropuerto Internacional del Bajío BJX':'Aeropuerto Internacional de Los Cabos SJD',detail:`${r.note}\nSalida local ${l.departureTime} ${l.origin} UTC${l.departureOffset}; llegada local ${l.arrivalTime} ${l.destination} UTC${l.arrivalOffset}.`,balance:0,parking:l.origin==='BJX'?'BJX: provisión $894 por 6 días; confirmar tarifa y resguardo.':'Devolver Álamo 15:00 y confirmar traslado a terminal.'});
      }
    } else if(r.rentalDetails&&r.start&&r.end) {
      for(const [suffix,title,date,at] of [['pickup','Recoger SUV Álamo',r.start,r.rentalDetails.pickupAt],['return','Devolver SUV Álamo',r.end,r.rentalDetails.dropoffAt]]) {
        result.push({...common,id:`${r.id}-${suffix}`,title,date,at,location:r.rentalDetails.branch,parking:r.rentalDetails.alerts.join(' ')});
      }
    } else if(r.start&&r.time&&r.itineraryRole!=='opcional'&&['tour','comida'].includes(r.kind)) {
      result.push({...common,id:r.id,title:r.title,date:r.start,at:`${r.start}T${r.meetingTime??r.time}:00-07:00`,parking:r.id==='espiritu'?'One autorizó dejar auto; confirmar equipaje y acceso temprano.':r.id==='loreto-tour'?'Auto y equipaje en Oasis bajo resguardo acordado. Brazaletes aparte: $260 ambos.':r.id==='mirador'?'Confirmar estacionamiento y custodia en El Mirador. Regreso a Palmita 20–30 min propuestos.':common.parking});
    }
  }
  return result.sort((a,b)=>Date.parse(a.at)-Date.parse(b.at));
}
export function nextJourneyEvent(events:JourneyEvent[],day:string,now:Date) {
  const list=events.filter(e=>e.date===day);
  return day===bcsDate(now)?list.find(e=>Date.parse(e.at)>=now.getTime())??null:list[0]??null;
}
export function eventClock(event:JourneyEvent) {
  const central=event.at.endsWith('-06:00')&&!event.id.startsWith('alamo-');
  return new Intl.DateTimeFormat('es-MX',{timeZone:central?'America/Mexico_City':'America/Mazatlan',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(event.at))+ (central?' · centro UTC−6':' · BCS UTC−7');
}
export function manualAlarms(trip:TripData) {
  const departures=trip.navigationPlans.map(p=>({id:p.id,title:p.title,at:`${p.date}T${p.time}:00${p.offset}`,date:p.date,offset:p.offset,source:p.source}));
  const mirador=trip.closingDays.find(d=>d.date==='2026-12-19')?.steps.find(s=>s.title==='Salir hacia El Mirador');
  if(mirador&&/^\d{2}:\d{2}/.test(mirador.time))departures.push({id:'salida-mirador',title:mirador.title,at:`2026-12-19T${mirador.time.slice(0,5)}:00-07:00`,date:'2026-12-19',offset:'-07:00',source:'Plan del 19 en el repositorio; horario propuesto'});
  return departures.sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)).map(d=>({...d,alarmAt:new Date(Date.parse(d.at)-15*60000).toISOString()}));
}
const escapeText=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
const utc=(s:string)=>new Date(s).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
function fold(line:string) {
  const encoder=new TextEncoder();let out='',chunk='',bytes=0;
  for(const c of line){const size=encoder.encode(c).length;if(bytes+size>75){out+=chunk+'\r\n';chunk=' ';bytes=1;}chunk+=c;bytes+=size;}
  return out+chunk;
}
export function calendarText(events:JourneyEvent[],stamp:Date):string {
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Baja 2026//Viaje compartido//ES','CALSCALE:GREGORIAN','X-WR-CALNAME:Baja California Sur · diciembre 2026'];
  for(const e of events){
    lines.push('BEGIN:VEVENT',`UID:${e.id}@baja.nodorelacional.com`,`DTSTAMP:${utc(stamp.toISOString())}`,`DTSTART:${utc(e.at)}`);
    if(e.end)lines.push(`DTEND:${utc(e.end)}`);
    lines.push(`SUMMARY:${escapeText((e.proposed?'PROPUESTO · ':'')+e.title)}`,`LOCATION:${escapeText(e.location)}`,`DESCRIPTION:${escapeText(e.detail+'\n'+e.parking+'\nFuente: '+e.source+'\nConsultar cambios en https://baja.nodorelacional.com/ . Importación manual; no modifica reservas.')}`,`STATUS:${e.proposed?'TENTATIVE':'CONFIRMED'}`);
    for(const trigger of ['-P1D','-PT1H'])lines.push('BEGIN:VALARM',`TRIGGER:${trigger}`,'ACTION:DISPLAY',`DESCRIPTION:${escapeText(e.title)}`,'END:VALARM');
    lines.push('END:VEVENT');
  }
  return lines.concat('END:VCALENDAR').map(fold).join('\r\n')+'\r\n';
}
export function calendarTest(now:Date) {
  const at=new Date(now.getTime()+5*60000).toISOString();
  const e:JourneyEvent={id:`prueba-${now.getTime()}`,title:'Prueba de aviso · Baja 2026',date:bcsDate(new Date(at)),at,location:'Tu iPhone',detail:'Prueba local de calendario. No es una actividad ni reserva del viaje.',parking:'',source:'Prueba generada al pulsar el botón',proposed:false,balance:null};
  // Evento a cinco minutos; aviso al inicio para dar tiempo de importarlo.
  return calendarText([e],now).replace(/TRIGGER:-P1D/g,'TRIGGER:PT0S').replace(/BEGIN:VALARM\r\nTRIGGER:-PT1H[\s\S]*?END:VALARM\r\n/,'');
}

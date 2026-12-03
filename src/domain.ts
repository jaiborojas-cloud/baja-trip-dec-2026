import type { RecordItem, FlightLeg } from './model';
export function realReservations(records:RecordItem[]) {
  return records.filter(r=>r.status==='confirmado'||r.status==='reservado')
    .sort((a,b)=>(a.start??'9999').localeCompare(b.start??'9999')||(a.time??'99:99').localeCompare(b.time??'99:99')||a.title.localeCompare(b.title,'es'));
}
export function flightMinutes(leg:FlightLeg) {
  return (Date.parse(`${leg.date}T${leg.arrivalTime}:00${leg.arrivalOffset}`)-Date.parse(`${leg.date}T${leg.departureTime}:00${leg.departureOffset}`))/60000;
}
export function totals(records:RecordItem[]) {
  const active=records.filter(r=>r.status!=='descartado'&&r.status!=='propuesto');
  return {
    known:active.reduce((s,r)=>s+(r.amount??0),0),
    paid:active.reduce((s,r)=>s+(r.amountPaid??(r.payment==='pagado'?(r.amount??0):0)),0),
    pending:active.reduce((s,r)=>s+(r.balanceDue??(r.payment==='pendiente'?(r.amount??0):0)),0),
    unverified:active.filter(r=>r.amount===null||r.payment==='desconocido').length
  };
}
export function onDay(r:RecordItem,day:string) { return r.status!=='cancelado' && (r.start===day || (r.end===day && (r.kind==='vuelo'||r.kind==='auto')) || (r.kind==='hotel' && r.start!==null && r.end!==null && day>=r.start && day<r.end)); }

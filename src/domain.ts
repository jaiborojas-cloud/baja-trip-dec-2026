import type { RecordItem, FlightLeg, TripData } from './model';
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

// Agrupación de presentación: los registros contables originales se conservan.
export function itineraryRecords(records:RecordItem[], day:string):RecordItem[] {
  const visible=records.filter(r=>onDay(r,day)&&r.status!=='descartado'&&!['zar-alternativa','mangle-parking'].includes(r.id));
  const first=visible.find(r=>r.id==='volaris');
  const second=visible.find(r=>r.id==='volaris-persona-2');
  if (!first || !second || !first.flightLegs || JSON.stringify(first.flightLegs)!==JSON.stringify(second.flightLegs) || first.payment!==second.payment || first.status!==second.status) return visible;
  return visible.filter(r=>r.id!==second.id).map(r=>r.id!==first.id?r:{...first,
    title:'Vuelos Volaris · ambas personas',
    amount:first.amount!==null&&second.amount!==null?first.amount+second.amount:null,
    flightLegs:first.flightLegs?.filter(leg=>leg.date===day),
    note:'Ambas personas viajan juntas. Importe conjunto de ida y vuelta: $10,814 MXN ($5,407 por persona), pagado. Horas locales de cada aeropuerto: Baja California Sur tiene una hora menos que Guanajuato. Números de vuelo por recuperar.'
  });
}

export function budgetProjection(trip:Pick<TripData,'records'|'budgetEstimates'>) {
  const reservations=totals(realReservations(trip.records));
  const planned=trip.budgetEstimates.filter(e=>!e.optional).reduce((sum,e)=>sum+e.amount,0);
  const optional=trip.budgetEstimates.filter(e=>e.optional).reduce((sum,e)=>sum+e.amount,0);
  return {paid:reservations.paid,confirmedBalance:reservations.pending,base:Math.round((reservations.known+planned)*100)/100,optional,withOptional:Math.round((reservations.known+planned+optional)*100)/100};
}
export function dailyPayments(trip:Pick<TripData,'records'|'budgetEstimates'>,day:string){
  const records=realReservations(trip.records).filter(r=>r.start===day);
  const reservations=records.map(r=>({id:r.id,title:r.title,amount:r.balanceDue??(r.payment==='pendiente'?r.amount:null)})).filter((r):r is {id:string;title:string;amount:number}=>r.amount!==null&&r.amount>0);
  const expected=trip.budgetEstimates.filter(e=>e.plannedFor===day&&!e.optional);
  const optional=trip.budgetEstimates.filter(e=>e.plannedFor===day&&e.optional);
  const shared=trip.budgetEstimates.filter(e=>e.plannedFor===null&&!e.optional);
  return {reservations,expected,optional,shared,unknown:records.filter(r=>r.payment==='desconocido'),reservedTotal:reservations.reduce((s,r)=>s+r.amount,0),expectedTotal:expected.reduce((s,e)=>s+e.amount,0)};
}

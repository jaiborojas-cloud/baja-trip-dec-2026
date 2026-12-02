import type { RecordItem } from './model';
export function totals(records:RecordItem[]) { const active=records.filter(r=>r.status!=='descartado'&&r.status!=='propuesto'); return {known:active.reduce((s,r)=>s+(r.amount??0),0),paid:active.filter(r=>r.payment==='pagado').reduce((s,r)=>s+(r.amount??0),0),unverified:active.filter(r=>r.amount===null||r.payment==='desconocido').length}; }
export function onDay(r:RecordItem,day:string) { return r.start===day || (r.end===day && r.kind==='vuelo') || (r.kind==='hotel' && r.start!==null && r.end!==null && day>=r.start && day<r.end); }

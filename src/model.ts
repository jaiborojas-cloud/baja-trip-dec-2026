export type ReservationStatus = 'confirmado' | 'reservado' | 'pendiente' | 'propuesto' | 'descartado';
export type PaymentStatus = 'pagado' | 'pendiente' | 'desconocido';
export interface RecordItem { id:string; title:string; kind:'vuelo'|'auto'|'hotel'|'tour'|'acceso'|'comida'; status:ReservationStatus; payment:PaymentStatus; paidOn?:string|null; amount:number|null; start:string|null; end:string|null; time:string|null; place:string|null; note:string; source:string; }
export interface Place { id:string; name:string; lat:number; lng:number; description:string; }
export interface TripData { title:string; start:string; end:string; updated:string; currency:string; records:RecordItem[]; places:Place[]; checklist:{id:string;title:string}[]; decisions:{date:string;title:string;detail:string}[]; }

import type {TripData} from './model';
import {journeyEvents,manualAlarms} from './journey';
export interface NoticeCandidate {id:string;title:string;date:string;at:string;zone:string;proposed:boolean;note:string}
export interface SavedNotice {id:string;fingerprint:string;configured:boolean}
export function noticeCandidates(trip:TripData):NoticeCandidate[]{
  const alarms=manualAlarms(trip);
  const confirmed=journeyEvents(trip).filter(e=>!e.proposed).map(e=>({id:e.id,title:e.title,date:e.date,at:new Date(Date.parse(e.at)-3600000).toISOString(),zone:e.id.startsWith('flight-2026-12-15')?'America/Mexico_City':'America/Mazatlan',proposed:false,note:'Aviso una hora antes de la cita. Revisa hora y zona al configurarlo en el iPhone.'}));
  return [...confirmed,...alarms.map(e=>({id:e.id,title:e.title,date:e.date,at:e.alarmAt,zone:e.offset==='-06:00'?'America/Mexico_City':'America/Mazatlan',proposed:true,note:'Aviso recomendado 15 min antes de una salida propuesta. Confirmar logística antes de crear la alarma.'}))].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at));
}
export const noticeFingerprint=(n:NoticeCandidate)=>JSON.stringify([n.at,n.zone,n.title,n.proposed]);
export function parseSavedNotices(value:unknown,catalog:NoticeCandidate[]):SavedNotice[]{
  if(!Array.isArray(value))return [];
  const seen=new Set<string>();
  return value.filter((v):v is SavedNotice=>!!v&&typeof v==='object'&&typeof v.id==='string'&&typeof v.fingerprint==='string'&&typeof v.configured==='boolean'&&catalog.some(c=>c.id===v.id)&&!seen.has(v.id)&&!!seen.add(v.id));
}

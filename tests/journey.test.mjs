import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const trip=JSON.parse(readFileSync(new URL('../src/data/trip.json',import.meta.url),'utf8'));
const js=ts.transpileModule(readFileSync(new URL('../src/journey.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;
const {manualAlarms,journeyEvents,bcsDate,tripDay,nextJourneyEvent,eventClock,calendarText,calendarTest}=await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

test('agenda deriva siete citas reales, agrupa vuelos y deja planes separados',()=>{
  const events=journeyEvents(trip),real=events.filter(e=>!e.proposed);
  assert.equal(real.length,7);assert.equal(new Set(events.map(e=>e.id)).size,events.length);
  assert.equal(real.filter(e=>e.id.startsWith('flight-')).length,2);
  assert.equal(events.filter(e=>e.proposed).length,6);
  assert.ok(!events.some(e=>/zar|balandra|hampton/.test(e.id)));
  const coronados=real.find(e=>e.id==='loreto-tour');assert.equal(coronados.at,'2026-12-18T09:00:00-07:00');assert.equal(coronados.balance,2880);assert.equal(coronados.end,undefined);
  const unknown={...trip,records:trip.records.map(r=>r.id==='mirador'?{...r,time:null}:r)};
  assert.ok(!journeyEvents(unknown).some(e=>e.id==='mirador'));
});
test('día BCS y próxima cita no dependen de la zona del dispositivo',()=>{
  assert.equal(bcsDate(new Date('2026-12-18T06:30:00Z')),'2026-12-17');
  assert.equal(tripDay(trip,new Date('2026-12-04T12:00:00Z')),'2026-12-15');
  assert.equal(tripDay(trip,new Date('2027-01-01T12:00:00Z')),'2026-12-20');
  const events=journeyEvents(trip);
  assert.equal(nextJourneyEvent(events,'2026-12-18',new Date('2026-12-18T15:20:00Z')).id,'loreto-tour');
  assert.equal(nextJourneyEvent(events,'2026-12-18',new Date('2026-12-18T22:00:00Z')),null);
  assert.equal(eventClock(events.find(e=>e.id==='alamo-pickup')),'18:00 · BCS UTC−7');
});
test('calendario conserva husos, duración de vuelos y avisos sin duplicar pagos',()=>{
  const stamp=new Date('2026-12-04T18:00:00Z'),events=journeyEvents(trip);
  const real=calendarText(events.filter(e=>!e.proposed),stamp),unfold=real.replace(/\r\n /g,'');
  assert.equal((real.match(/BEGIN:VEVENT/g)||[]).length,7);
  assert.ok(unfold.includes('DTSTART:20261215T223900Z'));
  assert.ok(unfold.includes('DTEND:20261216T002800Z'));
  assert.ok(unfold.includes('DTSTART:20261220T220000Z'));
  assert.equal((real.match(/BEGIN:VALARM/g)||[]).length,14);
  assert.ok(!real.includes('TENTATIVE'));assert.ok(!real.includes('PROPUESTO'));
  for(const line of real.split('\r\n'))assert.ok(new TextEncoder().encode(line).length<=75);
  const plans=calendarText(events,stamp);assert.equal((plans.match(/STATUS:TENTATIVE/g)||[]).length,6);
  assert.equal((real.match(/TRIGGER:-P1D/g)||[]).length,7);
  assert.equal((real.match(/TRIGGER:-PT1H/g)||[]).length,7);
});
test('prueba se agenda a cinco minutos con una sola alerta al inicio y texto escapado',()=>{
  const output=calendarTest(new Date('2026-12-04T18:00:00Z'));
  assert.ok(output.includes('DTSTART:20261204T180500Z'));assert.equal((output.match(/BEGIN:VALARM/g)||[]).length,1);assert.ok(output.includes('TRIGGER:PT0S'));
  const e=journeyEvents(trip)[0];const escaped=calendarText([{...e,title:'A,B;C\\D\nE'}],new Date('2026-12-04T18:00:00Z')).replace(/\r\n /g,'');
  assert.ok(escaped.includes('A\\,B\\;C\\\\D\\nE'));
});


test('avisos manuales son siete propuestas15min antes con husos correctos',()=>{
 const alarms=manualAlarms(trip);assert.equal(alarms.length,7);
 for(const a of alarms)assert.equal(Date.parse(a.at)-Date.parse(a.alarmAt),15*60000);
 assert.equal(alarms.find(a=>a.id==='salida-bjx').alarmAt,'2026-12-15T16:45:00.000Z');
 assert.equal(alarms.find(a=>a.id==='salida-marina').alarmAt,'2026-12-18T15:00:00.000Z');
 assert.equal(alarms.find(a=>a.id==='salida-mirador').alarmAt,'2026-12-19T22:45:00.000Z');
 assert.equal(journeyEvents(trip).filter(e=>!e.proposed).length,7);
});

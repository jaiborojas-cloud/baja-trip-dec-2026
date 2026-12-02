import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const data=JSON.parse(readFileSync(new URL('../src/data/trip.json',import.meta.url),'utf8'));
const js=ts.transpileModule(readFileSync(new URL('../src/domain.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;
const {totals,onDay}=await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
test('registros únicos, estados válidos y desconocidos explícitos',()=>{assert.equal(new Set(data.records.map(r=>r.id)).size,data.records.length);for(const r of data.records){assert.ok(['confirmado','reservado','pendiente','propuesto','descartado'].includes(r.status));assert.ok(['pagado','pendiente','desconocido'].includes(r.payment));assert.ok(r.source);for(const key of ['start','end','time','amount'])assert.notEqual(r[key],undefined);if(r.start)assert.match(r.start,/^2026-12-\d{2}$/);if(r.amount!==null)assert.ok(r.amount>=0)}});
test('totales no convierten pago desconocido en deuda',()=>{assert.deepEqual(totals(data.records),{known:8550.18,paid:6690.18,unverified:5});const oasis=data.records.find(r=>r.id==='oasis');assert.equal(oasis.payment,'desconocido');assert.equal(totals([...data.records,{...oasis,id:'discarded',status:'descartado',payment:'pagado',amount:999}]).paid,6690.18)});
test('entrada inclusiva y salida exclusiva del hotel; vuelo de regreso visible',()=>{const oasis=data.records.find(r=>r.id==='oasis');assert.ok(onDay(oasis,'2026-12-18'));assert.equal(onDay(oasis,'2026-12-19'),false);assert.ok(onDay(data.records.find(r=>r.id==='volaris'),'2026-12-20'))});
test('conserva descartados e incertidumbres reportadas',()=>{assert.equal(data.records.find(r=>r.id==='palmitas').start,null);assert.equal(data.records.find(r=>r.id==='espiritu').start,null);assert.equal(data.records.find(r=>r.id==='espiritu').time,'11:00');assert.equal(data.records.filter(r=>r.status==='descartado').length,2);assert.equal(data.records.find(r=>r.id==='loreto-tour').status,'propuesto')});


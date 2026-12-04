import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const data=JSON.parse(readFileSync(new URL('../src/data/trip.json',import.meta.url),'utf8'));
const compile=path=>ts.transpileModule(readFileSync(new URL(path,import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;
const journey='data:text/javascript;base64,'+Buffer.from(compile('../src/journey.ts')).toString('base64');
const js=compile('../src/notices.ts').replace("'./journey'",JSON.stringify(journey));
const {noticeCandidates,noticeFingerprint,parseSavedNotices}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('catálogo combina avisos de citas y salidas sin duplicados ni horarios desconocidos',()=>{
 const c=noticeCandidates(data);assert.equal(c.length,14);assert.equal(new Set(c.map(x=>x.id)).size,14);
 assert.equal(c.find(x=>x.id==='salida-marina').at,'2026-12-18T15:00:00.000Z');
 assert.equal(c.find(x=>x.id==='loreto-tour').at,'2026-12-18T15:00:00.000Z');
 assert.equal(c.find(x=>x.id==='flight-2026-12-15-BJX-SJD').zone,'America/Mexico_City');
 assert.ok(!c.some(x=>x.id==='zar'||x.id==='hampton-return'));
});
test('lista local valida entradas, descarta duplicados y no confirma cambios de horario',()=>{
 const c=noticeCandidates(data),item=c[0],entry={id:item.id,fingerprint:noticeFingerprint(item),configured:true};
 assert.deepEqual(parseSavedNotices(null,c),[]);
 assert.deepEqual(parseSavedNotices([entry,entry,{id:'inventado',fingerprint:'x',configured:true},{id:c[1].id,fingerprint:'x',configured:'yes'}],c),[entry]);
 assert.notEqual(entry.fingerprint,noticeFingerprint({...item,at:'2026-12-15T15:00:00Z'}));
 assert.notEqual(entry.fingerprint,noticeFingerprint({...item,zone:'America/Mazatlan'}));
});

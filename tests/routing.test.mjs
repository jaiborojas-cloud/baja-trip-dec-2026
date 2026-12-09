import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const js = ts.transpileModule(
  readFileSync(new URL('../src/routing.ts', import.meta.url), 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.ESNext } }
).outputText;
const { parseHash, buildHash, validDay } = await import(
  `data:text/javascript;base64,${Buffer.from(js).toString('base64')}`
);

test('hash routing interpreta pestañas, días válidos y respaldos seguros', () => {
  assert.deepEqual(parseHash('', 'Resumen', 15), { tab: 'Resumen', day: 15 });
  assert.deepEqual(parseHash('#itinerario/18', 'Resumen', 15), { tab: 'Itinerario', day: 18 });
  assert.deepEqual(parseHash('#galeria', 'Resumen', 15), { tab: 'Galería', day: 15 });
  assert.deepEqual(parseHash('#equipaje', 'Hoy', 16), { tab: 'Qué llevar', day: 16 });
  assert.deepEqual(parseHash('#itinerario/99', 'Resumen', 16), { tab: 'Itinerario', day: 16 });
  assert.deepEqual(parseHash('#desconocido', 'Hoy', 17), { tab: 'Hoy', day: 17 });
  assert.equal(buildHash('Itinerario', 19), '#itinerario/19');
  assert.equal(buildHash('Presupuesto', 19), '#presupuesto');
  assert.equal(validDay(14, 15), 15);
  assert.equal(validDay(20, 15), 20);
});

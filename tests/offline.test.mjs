import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const js=ts.transpileModule(readFileSync(new URL('../src/offline.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {inspectOfflineAssets}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const index='https://example.org/index.html',entry='https://example.org/assets/current.js',css='https://example.org/assets/style.css';
const response=text=>({ok:true,text:async()=>text});
test('offline no confirma caché antigua, incompleta ni HTML ausente',async()=>{
 const cache=new Map([[index,response('<script src="/assets/current.js"></script>')],[entry,response('js')],[css,response('css')]]);
 const match=async key=>cache.get(key);
 assert.equal(await inspectOfflineAssets(match,index,entry,[css]),true);
 cache.delete(css);assert.equal(await inspectOfflineAssets(match,index,entry,[css]),false);
 cache.set(css,response('css'));cache.set(index,response('<script src="/assets/old.js"></script>'));assert.equal(await inspectOfflineAssets(match,index,entry,[css]),false);
 cache.delete(index);assert.equal(await inspectOfflineAssets(match,index,entry,[css]),false);
 assert.equal(await inspectOfflineAssets(match,index,'',[css]),false);
});

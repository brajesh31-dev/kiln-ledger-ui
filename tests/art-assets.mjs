import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
const json=async rel=>JSON.parse(await readFile(new URL(rel,import.meta.url),'utf8'));
const [catalog,manifest]=await Promise.all([json('../catalog.json'),json('../assets/scene-assets.json')]);
assert.equal(catalog.length,44);
assert.deepEqual(Object.keys(manifest).sort(),catalog.map(row=>row[0]).sort());
for(const [slug] of catalog){
 const files=manifest[slug];
 assert.ok(Array.isArray(files)&&files.length>0,slug);
 const root=new URL('../'+slug+'/',import.meta.url);
 assert.deepEqual((await readdir(root)).filter(x=>/^scene(?:-[a-z0-9]+)*\.webp$/.test(x)).sort(),[...files].sort(),slug);
 for(const name of files){
  assert.match(name,/^scene(?:-[a-z0-9]+)*\.webp$/);
  const head=await readFile(new URL(name,root));
  assert.ok(head.length>20,slug+'/'+name);
  assert.equal(head.toString('ascii',0,4),'RIFF',slug+'/'+name);
  assert.equal(head.toString('ascii',8,12),'WEBP',slug+'/'+name);
 }
}
console.log('44 component artwork inventories and WebP signatures verified.');

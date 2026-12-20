import {readFile,writeFile,mkdir} from 'node:fs/promises';
const catalog=JSON.parse(await readFile('catalog.json','utf8'));
if(catalog.length!==44||new Set(catalog.map(c=>c[0])).size!==44)throw new Error('Exactly 44 distinct controls are required');
const name='Kiln Ledger UI', version='1.0.0', pages='https://brajesh31-dev.github.io/kiln-ledger-ui/', cdn='https://cdn.jsdelivr.net/gh/brajesh31-dev/kiln-ledger-ui@v1.0.0/';
const sceneAssets=JSON.parse(await readFile('assets/scene-assets.json','utf8'));
const items=catalog.map(([slug,title,category,description])=>({name:slug,title,category,description,element:'kiln-'+slug,source:cdn+slug+'/index.js',assets:(sceneAssets[slug]??[]).map(a=>cdn+slug+'/'+a),preview:pages+slug+'/',package:'@brajesh31-dev/kiln-'+slug,registry:pages+'r/'+slug+'.json'}));
const serialized=JSON.stringify({name,version,umbrella:'@brajesh31-dev/kiln-ledger-ui',items},null,2)+'\n';
if(process.argv.includes('--check')||process.argv.includes('--dist')){
 if(await readFile('registry.json','utf8')!==serialized)throw new Error('Registry is stale');
} else await writeFile('registry.json',serialized);
if(process.argv.includes('--dist')){
 await mkdir('dist/r',{recursive:true});await writeFile('dist/registry.json',serialized);
 for(const it of items){
  const src=it.name+'/index.js';
  let content=await readFile(src,'utf8');
  for(const media of sceneAssets[it.name]??[]){
   content=content.replaceAll("'./"+media+"'","'"+cdn+it.name+"/"+media+"'");
  }
  await writeFile('dist/r/'+it.name+'.json',JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry-item.json',name:it.name,title:it.title,description:it.description,type:'registry:component',files:[{path:src,type:'registry:file',target:'components/kiln/'+it.name+'.js',content}]},null,2)+'\n');
 }
}

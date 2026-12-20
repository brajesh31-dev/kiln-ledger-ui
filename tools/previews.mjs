import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
const from=(where)=>new URL('../'+where,import.meta.url);
const cards=JSON.parse(await readFile(from('catalog.json'),'utf8'));
const sceneAssets=JSON.parse(await readFile(from('assets/scene-assets.json'),'utf8'));
const mode=process.argv[2]??'';
if(!['','--check','--dist'].includes(mode))throw new Error('Unknown preview build mode');
const names=new Set();
for(const card of cards){
 if(card.length!==4||!card.every(x=>typeof x==='string'&&x.trim())||!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(card[0])||names.has(card[0]))throw new Error('Invalid card entry: '+JSON.stringify(card));
 names.add(card[0]);
}
if(cards.length<1||cards.length>44)throw new Error('Wrong instrument count for this development preview');
if(mode==='--dist'){
 const paths=['index.html','assets/ledger.css',...cards.flatMap(([s])=>[s+'/index.html',s+'/index.js',...(sceneAssets[s]??[]).map(a=>s+'/'+a)])];
 for(const path of paths){
  const dest=from('dist/'+path);
  await mkdir(new URL('./',dest),{recursive:true});await copyFile(from(path),dest);
 }
 process.exit(0);
}
async function emit(path,contents){
 if(mode==='--check'){
  if(await readFile(from(path),'utf8')!==contents)throw new Error('Preview is stale: '+path);
 }else await writeFile(from(path),contents);
}
const esc=(s)=>String(s).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function head(title,root,scripts){
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${root}assets/ledger.css">
${scripts.map(s=>'<script type="module" src="'+s+'"></script>').join('\n')}
</head>`;
}
const sections=cards.map(([slug,name,category,summary],i)=>`<article class="sheet" id="${slug}"><div class="meta"><span class="accent">Study ${String(i+1).padStart(2,'0')} / ${esc(category)}</span><span>Live instrument</span></div><h2>${esc(name)}</h2><p>${esc(summary)}</p>
<kiln-${slug}></kiln-${slug}>
<div class="links"><a href="./${slug}/" aria-label="Full preview: ${esc(name)}">Full preview ↗</a><code>npm i @brajesh31-dev/kiln-${slug}</code></div></article>`).join('\n');
await emit('index.html',`${head('Kiln Ledger · A porcelain instrument library','./',cards.map(([s])=>'./'+s+'/index.js'))}
<body><main>
<div class="mast"><span>Workshop ledger / no. 03</span><span>Material studies &nbsp;·&nbsp; Porcelain</span></div>
<h1>Kiln Ledger</h1>
<p class="intro">A collection of small instruments from the ceramic workbench. Try each mechanism before taking it into your own interface.</p>
${sections}
<footer class="kicker">Kiln Ledger UI &nbsp;·&nbsp; Original interactive studies</footer>
</main></body></html>
`);
for(const [slug,name,category,summary] of cards){
 await emit(slug+'/index.html',`${head(name+' · Kiln Ledger','../',['./index.js'])}
<body><main class="full">
<div class="mast"><a href="../#${slug}">Back to the ledger</a><span>${esc(category)}</span></div>
<h1>${esc(name)}</h1>
<p class="intro">${esc(summary)}</p>
<section class="sheet" aria-label="Live ${esc(name)} preview"><kiln-${slug}></kiln-${slug}></section>
<footer class="kicker">Kiln Ledger UI &nbsp;·&nbsp; Live instrument</footer>
</main></body></html>
`);
}

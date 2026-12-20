import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const cwd=process.cwd();
const out=path.resolve(process.argv[2]??'release');
const src=fs.mkdtempSync(path.join(os.tmpdir(),'kiln-release-'));
const catalog=JSON.parse(fs.readFileSync('catalog.json','utf8'));
const names=catalog.map(x=>x[0]);if(names.length!==44||new Set(names).size!==44)throw Error('Expected 44 distinct controls');
fs.mkdirSync(out,{recursive:true});
const scope='@brajesh31-dev',version='1.0.0';
const assets=JSON.parse(fs.readFileSync('assets/scene-assets.json','utf8'));
if(Object.entries(assets).some(([n,a])=>!names.includes(n)||!Array.isArray(a)||a.some(f=>!/^scene(?:-[a-z0-9]+)*\.webp$/.test(f))))throw Error('Unexpected media path');
const defs=names.map(n=>['kiln-'+n,[n]]).concat([['kiln-ledger-ui',names]]);
const hashes=[],manifest=[];
for(const [slug,parts] of defs){
 const dir=path.join(src,slug);fs.mkdirSync(dir);
 const name=scope+'/'+slug,all=parts.length>1;
 const publishConfig={access:'public'};
 const imports=parts.map(n=>'import '+JSON.stringify('./'+n+'/index.js')+';').join('\n')+'\n';
 if(all)fs.writeFileSync(path.join(dir,'index.js'),imports);
 for(const n of parts){
  fs.mkdirSync(path.join(dir,n));
  fs.copyFileSync(path.join(cwd,n,'index.js'),path.join(dir,n,'index.js'));
  for(const asset of assets[n]??[])fs.copyFileSync(path.join(cwd,n,asset),path.join(dir,n,asset));
 }
 fs.copyFileSync('LICENSE',path.join(dir,'LICENSE'));
 fs.writeFileSync(path.join(dir,'README.md'),'# '+slug+'\n\n'+parts.map(n=>'- [<'+n+'>](https://brajesh31-dev.github.io/kiln-ledger-ui/'+n+'/)' ).join('\n')+'\n\nUse in a browser or client-side module: `import "'+name+'"`. The UI contains illustrative controls only.\n');
 const entry=all?'./index.js':'./'+parts[0]+'/index.js';
 fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify({name,version,type:'module',description:'Original Kiln Ledger porcelain workbench UI',license:'MIT',author:'Brajesh Kumar',repository:{type:'git',url:'git+https://github.com/brajesh31-dev/kiln-ledger-ui.git'},homepage:'https://brajesh31-dev.github.io/kiln-ledger-ui/',main:entry,exports:all?{'.':entry,...Object.fromEntries(parts.map(n=>['./'+n,'./'+n+'/index.js']))}:{'.':entry},sideEffects:true,files:['index.js',...parts,'LICENSE','README.md'],publishConfig},null,2)+'\n');
 const [asset]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--json','--pack-destination',out],{cwd:dir,encoding:'utf8'}));
 if(asset.name!==name||asset.version!==version||!asset.integrity.startsWith('sha512-'))throw Error('Bad package '+name);
 const bytes=fs.readFileSync(path.join(out,asset.filename));const sha256=createHash('sha256').update(bytes).digest('hex');
 if(asset.integrity!=='sha512-'+createHash('sha512').update(bytes).digest('base64'))throw Error('Bad package hash: '+name);
 const table=execFileSync('tar',['tzf',path.join(out,asset.filename)],{encoding:'utf8'}).trim().split('\n').sort();
 const expected=['package/LICENSE','package/README.md','package/package.json',...parts.flatMap(n=>['package/'+n+'/index.js',...(assets[n]??[]).map(a=>'package/'+n+'/'+a)]),...(all?['package/index.js']:[])].sort();
 if(table.join('\n')!==expected.join('\n'))throw Error('Unexpected package paths in '+name);
 for(const n of parts)for(const f of ['index.js',...(assets[n]??[])]){
  const file=execFileSync('tar',['xOzf',path.join(out,asset.filename),'package/'+n+'/'+f]);
  if(!file.equals(fs.readFileSync(path.join(cwd,n,f))))throw Error('Source differs: '+n+'/'+f);
 }
 manifest.push({name,version,filename:asset.filename,integrity:asset.integrity,sha256});
 hashes.push(sha256+'  '+asset.filename);
}
const m=JSON.stringify(manifest,null,2)+'\n';
fs.writeFileSync(path.join(out,'pack-manifest.json'),m);hashes.push(createHash('sha256').update(m).digest('hex')+'  pack-manifest.json');
fs.writeFileSync(path.join(out,'SHA256SUMS'),hashes.join('\n')+'\n');
fs.rmSync(src,{recursive:true,force:true});
console.log(manifest.length+' npm packages verified (44 individual and 1 umbrella).');

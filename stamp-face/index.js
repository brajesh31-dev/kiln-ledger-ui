const names=['Arc','Ring','Star'];
const glyphs=[
 'M4 23q10-21 20 0M8 23q6-12 12 0',
 'M14 3a11 11 0 1 1 0 22 11 11 0 1 1 0-22',
 'M14 2v24M2 14h24M5.5 5.5l17 17m0-17-17 17'
];
const mark=i=>'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="'+glyphs[i]+'" fill="none" stroke-width="1.9" stroke-linecap="round"/></svg>';
const geometry=[284,499,713];
export class KilnStampFace extends HTMLElement {
 #stamps=[];#timer=0;#flight=null;
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#402d21}
  figure{position:relative;margin:0;isolation:isolate;aspect-ratio:3/2;overflow:hidden;background:#986142}
  figure>img,.flight{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.flight{z-index:4;overflow:visible;visibility:hidden}
  .mask{position:absolute;top:0;left:var(--source);width:12%;height:37%;background:var(--plate) 4% 9%/820% 270% no-repeat;visibility:hidden;z-index:2;pointer-events:none}
  figure.stamping .flight,figure.stamping .mask{visibility:visible}
  .tools{position:absolute;top:9%;left:22%;right:23%;height:13%;display:flex;justify-content:space-between;gap:.3rem;z-index:3}
  .tools button{min-height:44px;min-width:44px;padding:0 .28rem;border:1px solid #f5e0bb80;background:#3d251a9c;color:#fff1d6;border-radius:3px;cursor:pointer;font:.82rem ui-monospace,monospace}
  .tools button[aria-pressed=true]{outline:2px solid #ffddaa}
  .slab{position:absolute;inset:50% 9% 10%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:.2rem}
  .cell{display:grid;place-items:center;color:#692f20;text-shadow:1px 1px #eab27e;font:clamp(1.25rem,6vw,3.85rem)/1 Georgia,serif}
  .cell svg{width:min(60%,3.2rem);height:auto;stroke:#6d3122;filter:drop-shadow(1px .7px #eab27ea0)}.cell:not(:empty){animation:impress .16s both}
  .controls{display:flex;gap:.45rem;align-items:center;flex-wrap:wrap;padding:.72rem 0;font:.84rem ui-monospace,monospace}
  .controls label{display:flex;align-items:center;gap:.4rem}
  .controls button,select{min-height:44px;background:#f1dfc4;color:inherit;font:inherit;padding:.3rem .5rem;border:1px solid #aa9070;border-radius:3px}
  button{cursor:pointer}button:disabled{opacity:.47;cursor:default}
  :focus-visible{outline:3px solid #a34b36;outline-offset:1px}
  output{display:block;width:100%;min-height:1.4rem;font:.82rem ui-monospace,monospace}
  @keyframes impress{from{transform:scale(.85);opacity:.35}to{transform:scale(1);opacity:1}}
  @media(prefers-reduced-motion:reduce){.cell:not(:empty){animation:none}}
  </style>
  <figure><img alt="Three wooden dies above an unmarked slab of terracotta">
  <div class="mask"></div>
  <div class="slab" aria-hidden="true">${Array.from({length:8},()=>'<span class="cell"></span>').join('')}</div>
  <svg aria-hidden="true" class="flight" viewBox="0 0 1000 666" preserveAspectRatio="none"><defs><clipPath id="crop"><path></path></clipPath></defs><image clip-path="url(#crop)" width="1000" height="666"></image></svg>
  <div class="tools" role="group" aria-label="Choose a die">${names.map((v,i)=>'<button type="button" aria-label="Select '+v+' die" data-d="'+i+'">'+v+'</button>').join('')}</div></figure>
  <div class="controls"><label>Die <select>${names.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select></label><button type="button" class="impress">Imprint</button><button type="button" class="undo">Undo last</button><output aria-live="polite"></output></div>`;
  this.image=new URL('./scene.webp',import.meta.url).href;
  root.querySelector('img').src=this.image;root.querySelector('svg image').setAttribute('href',this.image);
  this.die=root.querySelector('select');this.figure=root.querySelector('figure');
  this.engage=root.querySelector('.impress');this.undo=root.querySelector('.undo');
  this.engage.addEventListener('click',()=>this.#impression());
  this.undo.addEventListener('click',()=>{this.#cancel();if(this.#stamps.length){this.#stamps.pop();this.#signal();}else this.#draw();});
  this.die.addEventListener('change',()=>{this.#cancel();this.#draw();});
  root.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>{this.#cancel();this.die.value=b.dataset.d;this.#draw();}));
 }
 connectedCallback(){this.figure.style.setProperty('--plate','url("'+this.image+'")');this.#draw();}
 disconnectedCallback(){this.#cancel();}
 get stamps(){return this.#stamps.map(i=>names[i]);}
 #cancel(){clearTimeout(this.#timer);this.#timer=0;this.#flight?.cancel();this.figure.classList.remove('stamping');}
 #signal(){this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{stamps:this.stamps}}));}
 #draw(){const root=this.shadowRoot;root.querySelectorAll('.cell').forEach((c,i)=>{const kind=this.#stamps[i];if(kind===undefined){if(c.firstChild)c.replaceChildren();delete c.dataset.kind;}else if(c.dataset.kind!==String(kind)){c.innerHTML=mark(kind);c.dataset.kind=String(kind);}});
  this.engage.disabled=this.#stamps.length===8||!!this.#timer;this.undo.disabled=this.#stamps.length===0&&!this.#timer;
  root.querySelectorAll('[data-d]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.d===this.die.value)));
  root.querySelector('output').value=this.#stamps.length?'Imprints '+this.#stamps.length+' of 8: '+this.stamps.join(', '):'Clean tile · 0 of 8';
 }
 #impression(){
  if(this.#stamps.length===8||this.#timer)return;
  this.#flight?.cancel();
  const which=Number(this.die.value),root=this.shadowRoot;
  const land=()=>{this.#timer=0;this.#stamps.push(which);this.#signal();};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){land();return;}
  const x=geometry[which],box=this.figure.getBoundingClientRect(),cell=root.querySelectorAll('.cell')[this.#stamps.length].getBoundingClientRect();
  const dx=cell.left+cell.width/2-(box.left+x/1000*box.width),dy=cell.top+cell.height/2-(box.top+.32*box.height);
  root.querySelector('clipPath path').setAttribute('d','M'+(x-55)+' 3h106l6 115-18 42 17 53-13 20h-91l-9-20 15-53-15-38z');
  this.figure.style.setProperty('--source',x/10-6+'%');
  this.figure.classList.add('stamping');
  this.#flight=root.querySelector('.flight').animate([
   {transform:'translate(0,0)',offset:0},
   {transform:'translate('+dx+'px,'+dy+'px)',offset:.55},
   {transform:'translate('+dx+'px,'+(dy-4)+'px)',offset:.64},
   {transform:'translate(0,0)',offset:1}
  ],{duration:400,easing:'cubic-bezier(.16,.76,.3,1)'});
  this.#timer=setTimeout(land,220);this.#flight.onfinish=()=>this.figure.classList.remove('stamping');this.#draw();
 }
}
if(!customElements.get('kiln-stamp-face'))customElements.define('kiln-stamp-face',KilnStampFace);

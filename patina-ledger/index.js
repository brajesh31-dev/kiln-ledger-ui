const original=[
 {id:'P-021',date:'2026-03-18',level:2,name:'Satin brass',face:5},
 {id:'P-014',date:'2026-01-21',level:1,name:'Pale slip',face:34},
 {id:'P-042',date:'2026-11-04',level:3,name:'Oxide wash',face:64},
 {id:'P-025',date:'2026-06-08',level:2,name:'Stone salt',face:93}
];
export class KilnPatinaLedger extends HTMLElement {
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#493528}
  .rack{margin:0;list-style:none;padding:clamp(.6rem,2.5vw,1.3rem);background:linear-gradient(135deg,#eedec2,#e3d0b0);border-block:1px solid #aa9272;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(.5rem,2vw,1.1rem)}
  li{display:grid;min-width:0;gap:.28rem;padding:.45rem .36rem;border-bottom:1px solid #ab9070}
  .chip{aspect-ratio:.74;background:var(--swatches) var(--face) 52%/558% 262% no-repeat;display:block}
  .name{font:clamp(.93rem,2.3vw,1.3rem)/1.1 Georgia,serif}
  time,small{font:.82rem/1.25 ui-monospace,monospace}small{display:block}
  .bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.52rem;padding:.7rem 0;font:.84rem ui-monospace,monospace}
  select{min-height:44px;background:#f8ebd3;color:inherit;border:1px solid #aa9377;border-radius:3px;padding:.35rem .48rem;font:inherit}
  :focus-visible{outline:3px solid #863b25;outline-offset:2px}
  @media(max-width:530px){.rack{grid-template-columns:repeat(2,minmax(0,1fr))}}
  </style><ol class="rack" aria-label="Patina variation records"></ol>
  <div class="bar"><label>Order by <select><option value="original">Shelf position</option><option value="date">Oldest first</option><option value="level">Finish grade</option></select></label><output aria-live="polite"></output></div>`;
  this.mode=root.querySelector('select');this.list=root.querySelector('ol');this.source=new URL('./scene.webp',import.meta.url).href;
  this.nodes=new Map(original.map(x=>{const n=document.createElement('li');n.dataset.id=x.id;n.innerHTML=`<i class="chip" aria-hidden="true" style="--face:${x.face}%"></i><span class="name">${x.name}</span><small>${x.id} · grade ${x.level}</small><time datetime="${x.date}">${x.date}</time>`;return [x.id,n];}));
  this.mode.addEventListener('change',()=>{
   this.#draw(true);this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{order:this.records.map(x=>x.id)}}));
  });
 }
 connectedCallback(){this.style.setProperty('--swatches','url("'+this.source+'")');this.#draw(false);}
 get records(){const r=original.map(x=>({...x}));const mode=this.mode.value;
  if(mode==='date')r.sort((a,b)=>a.date.localeCompare(b.date));
  if(mode==='level')r.sort((a,b)=>b.level-a.level||a.date.localeCompare(b.date));
  return r;
 }
 #draw(move){
  const before=new Map();
  if(move&&!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const [k,n] of this.nodes)before.set(k,n.getBoundingClientRect());
  const r=this.records;
  for(const x of r)this.list.append(this.nodes.get(x.id));
  for(const [k,rect] of before){
   const n=this.nodes.get(k),p=n.getBoundingClientRect();n.getAnimations().forEach(a=>a.cancel());
   if(rect.left!==p.left||rect.top!==p.top)n.animate([{transform:'translate('+(rect.left-p.left)+'px,'+(rect.top-p.top)+'px) rotate(-1deg)'},{transform:'translate(0,0) rotate(0deg)'}],{duration:350,easing:'cubic-bezier(.22,.75,.3,1)'});
  }
  this.shadowRoot.querySelector('output').value=r.length+' records · '+(this.mode.selectedOptions[0]?.text??'');
 }
}
if(!customElements.get('kiln-patina-ledger'))customElements.define('kiln-patina-ledger',KilnPatinaLedger);

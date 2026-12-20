const original=[
 {id:'P-021',date:'2026-03-18',level:2,name:'Satin brass',color:'#a08460'},
 {id:'P-014',date:'2026-01-21',level:1,name:'Pale slip',color:'#c6a180'},
 {id:'P-042',date:'2026-11-04',level:3,name:'Oxide wash',color:'#92735b'},
 {id:'P-025',date:'2026-06-08',level:2,name:'Stone salt',color:'#839388'}
];
export class KilnPatinaLedger extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
   *{box-sizing:border-box}:host{display:block}
   .rack{margin:0;list-style:none;padding:clamp(.5rem,2.5vw,1rem);border:1px solid #806f5d;border-radius:4px;background:#a49077;display:grid;gap:.35rem}
   li{display:grid;min-width:0;grid-template-columns:30px minmax(0,1fr) auto;align-items:center;gap:.55rem;background:#efe1c7;padding:.38rem;border:1px solid #98846b;border-radius:2px;box-shadow:0 2px #74634f}
   .chip{aspect-ratio:1;background:linear-gradient(155deg,#ffffff55,transparent 65%),var(--tone);border:1px solid #77705f;border-radius:3px}
   time,small{font:.7rem ui-monospace,monospace}small{display:block}
   .bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.45rem;padding:.7rem 0;font:.8rem ui-monospace,monospace}
   select{min-height:44px;background:#f8ebd3;color:inherit;border:1px solid #aa9377;border-radius:3px;padding:.35rem .45rem;font:inherit}
   :focus-visible{outline:2px solid #863b25;outline-offset:2px}
  </style><ol class="rack" aria-label="Patina variation records"></ol>
  <div class="bar"><label>Order by <select><option value="original">Shelf position</option><option value="date">Oldest first</option><option value="level">Finish grade</option></select></label><output aria-live="polite"></output></div>`;
  this.mode=this.shadowRoot.querySelector('select');this.list=this.shadowRoot.querySelector('ol');
  this.mode.addEventListener('change',()=>{this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{order:this.records.map(x=>x.id)}}));});
 }
 connectedCallback(){this.#draw();}
 get records(){const r=original.map(x=>({...x}));const mode=this.mode.value;
  if(mode==='date')r.sort((a,b)=>a.date.localeCompare(b.date));
  if(mode==='level')r.sort((a,b)=>b.level-a.level||a.date.localeCompare(b.date));
  return r;
 }
 #draw(){let r=this.records;this.list.innerHTML=r.map(x=>`<li><i class="chip" aria-hidden="true" style="--tone:${x.color}"></i><span>${x.name}<small>${x.id} · grade ${x.level}</small></span><time datetime="${x.date}">${x.date}</time></li>`).join('');this.shadowRoot.querySelector('output').value=r.length+' records · '+(this.mode.selectedOptions[0]?.text??'');}
}
if(!customElements.get('kiln-patina-ledger'))customElements.define('kiln-patina-ledger',KilnPatinaLedger);

const src=name=>new URL(name,import.meta.url).href;
const offered=.52;
export class KilnArchiveTicket extends HTMLElement{
 #ticket='';#depth=0;#drag=null;
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#423022}
  .machine{position:relative;isolation:isolate;aspect-ratio:3/2;overflow:hidden;background:#8a6a4b;margin:0}
  .bench{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .way{position:absolute;inset:37.8% 19% 9.5%;overflow:hidden;pointer-events:none;z-index:1}
  .card{position:absolute;left:0;right:0;top:0;height:95%;transform:translateY(calc((var(--depth,0) - 1) * 100%));transition:transform .45s cubic-bezier(.23,.8,.32,1);filter:drop-shadow(2px 4px 2px #2b1d1678);pointer-events:auto;touch-action:none;cursor:grab}
  .card:active{cursor:grabbing}.card[data-dragging]{transition:none}.card[hidden]{display:none}
  .card img{width:100%;height:100%;position:absolute;inset:0;object-fit:fill;pointer-events:none}
  .folio{position:absolute;inset:16% 14% 13%;color:#5b3726;font:700 clamp(.55rem,2.18vw,1.14rem)/1.25 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere;overflow:hidden;margin:0;pointer-events:none}
  .ticket{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(14rem,100%),1fr));gap:.6rem;padding:.62rem 0}
  .stack{min-width:0;display:grid;gap:.35rem;align-content:start}
  label{display:grid;gap:.2rem;font:.8rem ui-monospace,monospace}
  input,button,textarea{color:inherit;min-height:44px;max-width:100%;padding:.35rem .55rem;background:#f7ead1;border:1px solid #a79176;border-radius:3px;font:inherit}
  textarea{min-height:5.4rem;resize:vertical}button{cursor:pointer;font:.8rem ui-monospace,monospace}button:disabled{opacity:.52;cursor:default}.prepare{background:#68492e;color:#fff4dd}.actions{display:flex;flex-wrap:wrap;gap:.35rem}
  output{display:block;font:.8rem ui-monospace,monospace;padding:.2rem 0}:focus-visible{outline:2px solid #903e29;outline-offset:2px}
  @media(prefers-reduced-motion:reduce){.card{transition:none}}
  </style>
  <figure class="machine" aria-hidden="true"><img class="bench" alt=""><div class="way"><div class="card" hidden><img alt=""><pre class="folio"></pre></div></div></figure>
  <div class="ticket">
    <form class="stack"><label>Specimen ID <input name="sample" maxlength="22" required></label><label>Cabinet <input name="cabinet" maxlength="25" required></label><label>Optional note <input name="note" maxlength="65"></label><button type="submit" class="prepare">Prepare ticket</button></form>
    <div class="stack"><label>Text ticket <textarea readonly></textarea></label><div class="actions"><button class="take" type="button" disabled>Take ticket</button><button class="copy" type="button" disabled>Copy ticket</button></div></div>
  </div><output aria-live="polite"></output>`;
  const q=s=>this.shadowRoot.querySelector(s);this.card=q('.card');this.take=q('.take');this.copy=q('.copy');this.out=q('output');this.text=q('textarea');this.plate=q('.folio');
  q('.bench').src=src('./scene.webp');q('.card img').src=src('./scene-ticket.webp');
  q('form').addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements,a=f.sample.value.trim(),b=f.cabinet.value.trim(),n=f.note.value.trim();if(!a||!b){this.#invalidate('Enter a specimen ID and cabinet.');return; }
   this.#drag=null;delete this.card.dataset.dragging;this.#ticket='SPECIMEN: '+a+'\nCABINET: '+b+(n?'\nNOTE: '+n:'');this.text.value=this.plate.textContent=this.#ticket;
   this.card.hidden=false;this.#setDepth(0);void this.card.offsetHeight;this.#setDepth(offered);
   this.take.disabled=false;this.copy.disabled=false;this.out.value='Ticket ready.';this.#emit('ready');
  });
  q('form').addEventListener('input',()=>{if(this.#ticket)this.#invalidate('Inputs changed. Prepare a new ticket.');});
  this.take.addEventListener('click',()=>this.#take());
  this.copy.addEventListener('click',async()=>{if(!this.#ticket)return;const value=this.#ticket;try{await navigator.clipboard.writeText(value);if(this.#ticket===value)this.out.value='Ticket copied.';}catch{if(this.#ticket!==value)return;this.text.focus();this.text.select();this.out.value='Text selected. Use your device copy command.';}});
  this.card.addEventListener('pointerdown',e=>{if(this.take.disabled||!e.isPrimary||e.button!==0||this.#drag)return;this.#drag={id:e.pointerId,y:e.clientY,depth:this.#depth};this.card.dataset.dragging='';this.card.setPointerCapture(e.pointerId);});
  this.card.addEventListener('pointermove',e=>{if(e.pointerId!==this.#drag?.id)return;this.#setDepth(Math.max(.18,Math.min(1,this.#drag.depth+(e.clientY-this.#drag.y)/this.card.offsetHeight)));});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])this.card.addEventListener(type,e=>{if(e.pointerId!==this.#drag?.id)return;const ready=type==='pointerup'&&this.#depth>=.79;this.#drag=null;delete this.card.dataset.dragging;if(ready)this.#take();else this.#setDepth(offered);});
 }
 #emit(state){this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{ticket:this.#ticket,state}}));}
 #setDepth(value){this.#depth=value;this.card.style.setProperty('--depth',String(value));}
 #take(){if(this.take.disabled||!this.#ticket)return;this.#setDepth(1);this.take.disabled=true;this.out.value='Ticket taken.';this.#emit('taken');}
 #invalidate(message){this.#ticket='';this.#drag=null;delete this.card.dataset.dragging;this.#setDepth(0);this.card.hidden=true;this.take.disabled=this.copy.disabled=true;this.plate.textContent=this.text.value='';this.out.value=message;this.#emit('empty');}
}
if(!customElements.get('kiln-archive-ticket'))customElements.define('kiln-archive-ticket',KilnArchiveTicket);

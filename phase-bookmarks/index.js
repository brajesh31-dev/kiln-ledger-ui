const image=new URL('./scene.webp',import.meta.url).href;
class PhaseBookmarks extends HTMLElement {
 #marks=new Set([25,68]);#drag=null;
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#33271f;--pos:50%}figure{position:relative;isolation:isolate;aspect-ratio:3/2;margin:0;background:#a78b67;overflow:hidden}
  figure img{position:absolute;width:100%;height:100%;object-fit:cover;inset:0;pointer-events:none}
  .rail{position:absolute;inset:61% 13% 17%;touch-action:pan-y;cursor:ew-resize;outline-offset:-3px}
  .spine{position:absolute;left:0;right:0;top:55%;border-top:1px solid #5938219c}
  .mark,.p{position:absolute;transform:translateX(-50%);width:10px;pointer-events:none;top:8%;height:62%;background:linear-gradient(90deg,#6c3329,#a5644c 38%,#b67256 73%,#733a2c);clip-path:polygon(0 0,100% 0,100% 100%,50% 85%,0 100%);box-shadow:1px 3px 2px #38271980}
  .p{left:var(--pos);height:72%;width:14px;top:0;background:linear-gradient(90deg,#776244,#c7aa6f 37%,#967249);filter:drop-shadow(1px 2px 1px #42321e80)}
  .row{display:flex;gap:.45rem;flex-wrap:wrap;align-items:center;padding:.5rem 0;font:.8rem ui-monospace,monospace}
  label{display:flex;flex:1 1 10rem;align-items:center;gap:.4rem}input{accent-color:#89573d;min-width:4.5rem;width:100%;min-height:44px}
  button{background:#f7ead1;color:inherit;border:1px solid #a79176;border-radius:3px;min-height:44px;font:inherit;padding:.4rem .65rem;cursor:pointer}output{font:.8rem ui-monospace,monospace}:focus-visible{outline:2px solid #8b452d;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><img alt=""><div class="rail"><i class="spine"></i><div class="marks"></div><i class="p"></i></div></figure>
  <div class="row"><label>Mark position <input type="range" min="0" max="100" value="50"></label><button type="button" class="add">Add mark</button></div><div class="row list" role="group" aria-label="Saved marks"></div><output aria-live="polite"></output>`;
  const q=s=>this.shadowRoot.querySelector(s);
  q('img').src=image;this.slider=q('input');this.rail=q('.rail');
  this.slider.addEventListener('input',()=>this.#position());
  q('.add').addEventListener('click',()=>{this.#marks.add(this.slider.valueAsNumber);this.#changed();});
  q('.list').addEventListener('click',e=>{const b=e.target.closest('button[data-n]');if(!b)return;this.#marks.delete(Number(b.dataset.n));this.#changed();(q('.list button')||q('.add')).focus();});
  this.rail.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary||this.#drag)return;this.#drag={id:e.pointerId,old:this.slider.value};this.rail.setPointerCapture(e.pointerId);this.#seek(e);});
  this.rail.addEventListener('pointermove',e=>{if(e.pointerId===this.#drag?.id)this.#seek(e);});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])this.rail.addEventListener(type,e=>{if(e.pointerId!==this.#drag?.id)return;if(type!=='pointerup')this.slider.value=this.#drag.old;this.#drag=null;this.#position();});
 }
 connectedCallback(){this.#paint();}
 get marks(){return [...this.#marks].sort((a,b)=>a-b);}
 #seek(e){const box=this.rail.getBoundingClientRect();this.slider.value=String(Math.min(100,Math.max(0,Math.round(100*(e.clientX-box.left)/box.width))));this.#position();}
 #position(){this.style.setProperty('--pos',this.slider.value+'%');}
 #paint(){const q=s=>this.shadowRoot.querySelector(s),a=this.marks;this.#position();q('.marks').innerHTML=a.map(n=>`<i class="mark" style="left:${n}%"></i>`).join('');q('.list').innerHTML=a.map(n=>`<button type="button" data-n="${n}" aria-label="Remove mark ${n} percent">${n}% ×</button>`).join('');q('output').value=a.length+(a.length===1?' mark':' marks');}
 #changed(){this.#paint();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{marks:this.marks}}));}
}
if(!customElements.get('kiln-phase-bookmarks'))customElements.define('kiln-phase-bookmarks',PhaseBookmarks);

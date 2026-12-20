const H=6,W=12;
export class KilnTextureComb extends HTMLElement {
 #cells=new Set(); #position=0; #painting=false; #last=null;
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  .scene{position:relative;aspect-ratio:3/2;isolation:isolate}.scene>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}.bed{position:absolute;inset:18.3% 8% 12.5% 16.5%;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));background:transparent;touch-action:none}
  .bed button{width:100%;height:100%;border:0;border-radius:2px;padding:0;min-height:16px;background:transparent;cursor:crosshair}
  .bed button[aria-pressed=true]{background:repeating-linear-gradient(7deg,transparent 0 4px,#653926c7 5px,#d1976eac 6.5px,transparent 7.5px 10px);border-radius:22% 5% 15% 24%;mix-blend-mode:multiply}
  .bed button:focus-visible{outline:2px solid #633b30;outline-offset:-2px}
  .ctrl{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap;padding:.6rem 0;font:.81rem ui-monospace,monospace}
  .clear{font:inherit;color:inherit;min-height:44px;background:#f6ebd7;border:1px solid #ac9a80;border-radius:3px;padding:.3rem .7rem;cursor:pointer}
  </style>
  <div class="scene"><img alt="Untouched clay slab with a scoring comb beside it"><div class="bed" role="group" aria-label="Clay texture. Use arrow keys to move; press space to score.">${Array.from({length:H*W},(_,i)=>`<button type="button" data-id="${i}" tabindex="${i?-1:0}" aria-label="Row ${Math.floor(i/W)+1}, column ${i%W+1}" aria-pressed="false"></button>`).join('')}</div></div>
  <div class="ctrl"><output aria-live="polite">0 marks</output><button type="button" class="clear">Smooth clay</button></div>`;
  const root=this.shadowRoot,bed=root.querySelector('.bed');
  root.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  this.buttons=[...bed.children];
  const at=(x,y)=>root.elementFromPoint(x,y)?.closest('[data-id]');
  bed.addEventListener('pointerdown',e=>{
    const target=e.target.closest('[data-id]');if(!target||e.button!==0)return;
    this.#painting=true;bed.setPointerCapture(e.pointerId);this.#move(Number(target.dataset.id));this.#last=this.#position;this.#mark(this.#position);
  });
  bed.addEventListener('pointermove',e=>{if(!this.#painting)return;const hit=at(e.clientX,e.clientY);if(hit)this.#line(Number(hit.dataset.id));else this.#last=null;});
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>bed.addEventListener(type,()=>{this.#painting=false;this.#last=null;}));
  bed.addEventListener('click',e=>{const i=e.target.closest('[data-id]')?.dataset.id;if(e.detail===0&&i!==undefined)this.#mark(Number(i));});
  bed.addEventListener('keydown',e=>{
    const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-W,ArrowDown:W}[e.key];if(dir===undefined)return;
    e.preventDefault();this.#move(Math.max(0,Math.min(H*W-1,this.#position+dir)));this.buttons[this.#position].focus();
  });
  root.querySelector('.clear').addEventListener('click',()=>{this.#cells.clear();this.buttons.forEach(button=>button.setAttribute('aria-pressed','false'));this.#announce();});
 }
 get marks(){return [...this.#cells].sort((a,b)=>a-b);}
 #move(i){this.buttons[this.#position].tabIndex=-1;this.#position=i;this.buttons[i].tabIndex=0;}
 #mark(i,notify=true){if(this.#cells.has(i))return false;this.#cells.add(i);this.buttons[i].setAttribute('aria-pressed','true');if(notify)this.#announce();return true;}
 #line(dest){
  if(this.#last===null){this.#last=dest;this.#mark(dest);return;}
  let x=this.#last%W,y=Math.floor(this.#last/W),dx=dest%W-x,dy=Math.floor(dest/W)-y;
  const steps=Math.max(Math.abs(dx),Math.abs(dy));let changed=false;
  for(let i=1;i<=steps;i++){const a=Math.round(x+dx*i/steps),b=Math.round(y+dy*i/steps);if(this.#mark(b*W+a,false))changed=true;}
  this.#last=dest;if(changed)this.#announce();
 }
 #announce(){this.shadowRoot.querySelector('output').value=this.#cells.size+(this.#cells.size===1?' mark':' marks');this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{marks:this.marks}}));}
}
if(!customElements.get('kiln-texture-comb'))customElements.define('kiln-texture-comb',KilnTextureComb);

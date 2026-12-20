const H=6,W=12;
export class KilnTextureComb extends HTMLElement {
 #cells=new Set(); #position=0; #painting=false;
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  .bed{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:1px;background:#925d46;padding:4px;border-radius:6px;border:1px solid #774b37;touch-action:none}
  .bed button{width:100%;aspect-ratio:1.18;border:0;border-radius:2px;padding:0;min-height:19px;background:linear-gradient(125deg,#e9a985,#bd764f);cursor:crosshair}
  .bed button[aria-pressed=true]{background:linear-gradient(100deg,#844934 0 18%,#a05d42 22% 36%,#d68c65 40% 58%,#f0ad84 60% 73%,#cc815c 78%);box-shadow:inset 0 0 0 1px #a7684d}
  .bed button:focus-visible{outline:2px solid #633b30;outline-offset:-2px}
  .ctrl{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap;padding:.6rem 0;font:.81rem ui-monospace,monospace}
  .clear{font:inherit;color:inherit;min-height:44px;background:#f6ebd7;border:1px solid #ac9a80;border-radius:3px;padding:.3rem .7rem;cursor:pointer}
  </style>
  <div class="bed" role="group" aria-label="Clay texture. Use arrow keys to move; press space to score.">${Array.from({length:H*W},(_,i)=>`<button type="button" data-id="${i}" tabindex="${i?-1:0}" aria-label="Row ${Math.floor(i/W)+1}, column ${i%W+1}" aria-pressed="false"></button>`).join('')}</div>
  <div class="ctrl"><output aria-live="polite">0 marks</output><button type="button" class="clear">Smooth clay</button></div>`;
  const root=this.shadowRoot,bed=root.querySelector('.bed');
  this.buttons=[...bed.children];
  const at=(x,y)=>root.elementFromPoint(x,y)?.closest('[data-id]');
  bed.addEventListener('pointerdown',e=>{
    const target=e.target.closest('[data-id]');if(!target||e.button!==0)return;
    this.#painting=true;bed.setPointerCapture(e.pointerId);this.#move(Number(target.dataset.id));this.#mark(this.#position);
  });
  bed.addEventListener('pointermove',e=>{if(!this.#painting)return;const hit=at(e.clientX,e.clientY);if(hit)this.#mark(Number(hit.dataset.id));});
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>bed.addEventListener(type,()=>{this.#painting=false;}));
  bed.addEventListener('click',e=>{const i=e.target.closest('[data-id]')?.dataset.id;if(e.detail===0&&i!==undefined)this.#mark(Number(i));});
  bed.addEventListener('keydown',e=>{
    const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-W,ArrowDown:W}[e.key];if(dir===undefined)return;
    e.preventDefault();this.#move(Math.max(0,Math.min(H*W-1,this.#position+dir)));this.buttons[this.#position].focus();
  });
  root.querySelector('.clear').addEventListener('click',()=>{this.#cells.clear();this.buttons.forEach(button=>button.setAttribute('aria-pressed','false'));this.#announce();});
 }
 get marks(){return [...this.#cells].sort((a,b)=>a-b);}
 #move(i){this.buttons[this.#position].tabIndex=-1;this.#position=i;this.buttons[i].tabIndex=0;}
 #mark(i){if(this.#cells.has(i))return;this.#cells.add(i);this.buttons[i].setAttribute('aria-pressed','true');this.#announce();}
 #announce(){this.shadowRoot.querySelector('output').value=this.#cells.size+(this.#cells.size===1?' mark':' marks');this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{marks:this.marks}}));}
}
if(!customElements.get('kiln-texture-comb'))customElements.define('kiln-texture-comb',KilnTextureComb);

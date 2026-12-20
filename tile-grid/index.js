const shape = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 45 45 8m-24 44 31-31M8 28 28 8" stroke="currentColor" stroke-width="2" opacity=".45"/></svg>';
export class KilnTileGrid extends HTMLElement {
 #selected=new Set([0,1,4,6,8,9]);
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  .bed{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:min(100%,31rem);gap:5px;margin:auto;background:#b4a28a;padding:clamp(.4rem,2vw,1rem);border:1px solid #716148;border-radius:4px}
  button{font:inherit;color:inherit;cursor:pointer}
  .bed button{min-height:44px;aspect-ratio:1.28;background:#72665380;color:#54473a;border:1px inset #8d7b64;border-radius:3px;text-align:left;padding:.2rem .42rem;font:.72rem ui-monospace,monospace;position:relative;overflow:hidden}
  .bed button[aria-pressed=true]{background:linear-gradient(135deg,#efc39d,#c08b64);border:1px solid #987451;box-shadow:0 2px #7d523e}
  svg{position:absolute;inset:0;height:100%;width:100%;display:none}button[aria-pressed=true] svg{display:block}
  .bar{display:flex;justify-content:space-between;align-items:center;gap:.5rem;padding:.65rem 0;font:.81rem ui-monospace,monospace}
  .bar button{min-height:44px;border:1px solid #a99a84;background:#f4ead5;border-radius:3px;padding:.25rem .6rem}
  :focus-visible{outline:2px solid #753922;outline-offset:2px}
  </style>
  <div class="bed" role="group" aria-label="Tile positions">${Array.from({length:12},(_,i)=>'<button type="button" data-cell="'+i+'">'+String(i+1).padStart(2,'0')+shape+'</button>').join('')}</div>
  <div class="bar"><output aria-live="polite"></output><button type="button" class="clear">Clear tiles</button></div>`;
  this.tiles=[...this.shadowRoot.querySelectorAll('[data-cell]')];
  this.tiles.forEach((tile,i)=>tile.addEventListener('click',()=>{
   if(this.#selected.has(i))this.#selected.delete(i);else this.#selected.add(i);
   this.#notify();
  }));
  this.shadowRoot.querySelector('.clear').addEventListener('click',()=>{this.#selected.clear();this.#notify();});
 }
 connectedCallback(){this.#draw();}
 get occupied(){return [...this.#selected].sort((a,b)=>a-b);}
 #notify(){this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{occupied:this.occupied,area:this.#selected.size*25}}));}
 #draw(){this.tiles.forEach((tile,i)=>tile.setAttribute('aria-pressed',String(this.#selected.has(i))));this.shadowRoot.querySelector('output').value=this.#selected.size+' / 12 · '+(this.#selected.size*25)+' cm²';}
}
if(!customElements.get('kiln-tile-grid'))customElements.define('kiln-tile-grid',KilnTileGrid);

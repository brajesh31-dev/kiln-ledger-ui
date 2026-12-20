export class KilnTileGrid extends HTMLElement {
 #selected=new Set([0,1,4,6,8,9]);
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  .bed{position:relative;aspect-ratio:3/2;background:#544434;margin:auto;isolation:isolate}
  .bed>img{position:absolute;width:100%;height:100%;inset:0;object-fit:cover;pointer-events:none}
  button{font:inherit;color:inherit;cursor:pointer}
  .bed button{position:absolute;left:var(--left);top:var(--top);width:20%;height:26.2%;background:transparent;border:0;color:#ffebca;min-height:44px;min-width:44px;text-align:left;padding:.2rem .42rem;font:.82rem ui-monospace,monospace;display:grid;place-items:start;isolation:isolate}
  .bed button span{z-index:1;background:#33291e99;padding:.12rem .3rem;border-radius:2px;align-self:end}
  .bed button i{position:absolute;inset:0;background:var(--tile) center center/100% 100% no-repeat;opacity:0;transform:translateY(-9%) scale(1.045);filter:drop-shadow(2px 4px 3px #21170f80);transition:transform .26s cubic-bezier(.21,.76,.3,1.18),opacity .17s}
  .bed button[aria-pressed=true] i{opacity:1;transform:translateY(0) scale(1)}
  .bar{display:flex;justify-content:space-between;align-items:center;gap:.5rem;padding:.65rem 0;font:.83rem ui-monospace,monospace}
  .bar button{min-height:44px;border:1px solid #a99a84;background:#f4ead5;border-radius:3px;padding:.25rem .6rem}
  :focus-visible{outline:3px solid #9b6141;outline-offset:1px}
  @media(prefers-reduced-motion:reduce){.bed button i{transition:none}}
  </style>
  <div class="bed" role="group" aria-label="Tile positions"><img alt="Stone board with twelve charcoal tile recesses">${Array.from({length:12},(_,i)=>'<button type="button" data-cell="'+i+'" style="--left:'+([5.8,28.9,51.5,74][i%4])+'%;--top:'+([6.9,36.8,66.1][Math.floor(i/4)])+'%"><i aria-hidden="true"></i><span>'+String(i+1).padStart(2,'0')+'</span></button>').join('')}</div>
  <div class="bar"><output aria-live="polite"></output><button type="button" class="clear">Clear tiles</button></div>`;
  this.tiles=[...this.shadowRoot.querySelectorAll('[data-cell]')];
  this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  this.media=new URL('./scene-tile.webp',import.meta.url).href;
  this.tiles.forEach((tile,i)=>tile.addEventListener('click',()=>{
   if(this.#selected.has(i))this.#selected.delete(i);else this.#selected.add(i);
   this.#notify();
  }));
  this.shadowRoot.querySelector('.clear').addEventListener('click',()=>{this.#selected.clear();this.#notify();});
 }
 connectedCallback(){this.style.setProperty('--tile','url("'+this.media+'")');this.#draw();}
 get occupied(){return [...this.#selected].sort((a,b)=>a-b);}
 #notify(){this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{occupied:this.occupied,area:this.#selected.size*25}}));}
 #draw(){this.tiles.forEach((tile,i)=>tile.setAttribute('aria-pressed',String(this.#selected.has(i))));this.shadowRoot.querySelector('output').value=this.#selected.size+' / 12 · '+(this.#selected.size*25)+' cm²';}
}
if(!customElements.get('kiln-tile-grid'))customElements.define('kiln-tile-grid',KilnTileGrid);

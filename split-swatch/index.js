export class KilnSplitSwatch extends HTMLElement {
 #drag=null;
 static observedAttributes=['split'];
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--split:50%;--seam:50%;color:#473224}
  figure{position:relative;isolation:isolate;margin:0;aspect-ratio:3/2;overflow:hidden;background:#d4bd98;touch-action:pan-y;cursor:ew-resize}
  figure img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .incised{clip-path:polygon(5.3% 9.2%,var(--seam) 8.8%,var(--seam) 89%,5.3% 88.7%)}
  .edge{position:absolute;top:7.8%;bottom:10.4%;left:var(--seam);border-left:2px solid #f4e5c1;filter:drop-shadow(1px 0 #5e4a34);pointer-events:none}
  .carriage{display:grid;place-items:center;position:absolute;left:var(--seam);top:68%;width:44px;height:44px;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 2px 5px #3c2a1db3;background:#e9cc99;color:#5f3924;border:1px solid #a78050;font:1rem ui-monospace,monospace;pointer-events:none}
  .controls{display:grid;grid-template-columns:max-content minmax(0,1fr) 4ch;align-items:center;gap:.65rem;padding:.77rem 0 .5rem;font:.83rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#885b3c;margin:0}output{text-align:right}
  .legend{display:flex;justify-content:space-between;border-top:1px solid #d2b99a;padding:.45rem 0 .7rem;font:.82rem ui-monospace,monospace}
  :focus-visible{outline:3px solid #8a4630;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><img class="ash" alt=""><img class="incised" alt=""><div class="edge"></div><div class="carriage">↔</div></figure>
  <div class="controls"><label for="split">Incised area</label><input id="split" type="range" min="0" max="100" value="50"><output for="split">50%</output></div>
  <div class="legend" aria-hidden="true"><span>INCISED SLIP</span><span>PLAIN ASH</span></div>`;
  root.querySelector('.ash').src=new URL('./scene.webp',import.meta.url).href;
  root.querySelector('.incised').src=new URL('./scene-incised.webp',import.meta.url).href;
  this.figure=root.querySelector('figure');this.field=root.querySelector('input');
  this.field.addEventListener('input',()=>{this.split=this.field.valueAsNumber;this.#event('kiln-input');});
  this.field.addEventListener('change',()=>this.#event('kiln-change'));
  this.figure.addEventListener('pointerdown',e=>{if(e.button!==0)return;this.#drag={id:e.pointerId,before:this.split};this.figure.setPointerCapture(e.pointerId);this.#pointer(e);});
  this.figure.addEventListener('pointermove',e=>{if(e.pointerId===this.#drag?.id)this.#pointer(e);});
  this.figure.addEventListener('pointerup',e=>{if(e.pointerId!==this.#drag?.id)return;this.#pointer(e);this.#drag=null;this.#event('kiln-change');});
  for(const event of ['pointercancel','lostpointercapture'])this.figure.addEventListener(event,e=>{if(e.pointerId!==this.#drag?.id)return;this.split=this.#drag.before;this.#drag=null;this.#event('kiln-input');});
 }
 get split(){const n=Number(this.getAttribute('split')??50);return Math.min(100,Math.max(0,Number.isFinite(n)?Math.round(n):50));}
 set split(n){this.setAttribute('split',String(n));}
 connectedCallback(){this.#draw();}
 attributeChangedCallback(){this.#draw();}
 #event(name){this.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail:{split:this.split}}));}
 #pointer(e){const r=this.figure.getBoundingClientRect();this.split=((e.clientX-r.left)/r.width*100-5.3)/.887;this.#event('kiln-input');}
 #draw(){this.field.value=this.split;this.style.setProperty('--split',this.split+'%');this.style.setProperty('--seam',(5.3+.887*this.split)+'%');this.shadowRoot.querySelector('output').value=this.split+'%';}
}
if(!customElements.get('kiln-split-swatch'))customElements.define('kiln-split-swatch',KilnSplitSwatch);

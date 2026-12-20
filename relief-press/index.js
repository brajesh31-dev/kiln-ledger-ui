const art=f=>new URL(f,import.meta.url).href;
export class KilnReliefPress extends HTMLElement {
 static observedAttributes=['depth'];
 #stroke=0;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  :host{display:block;--depth:0;--contact:0;color:#38291e}
  *{box-sizing:border-box}figure{position:relative;margin:0;isolation:isolate;aspect-ratio:3/2;overflow:hidden;background:#dac7ac}
  .plate,.imprint{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .imprint{opacity:var(--contact);clip-path:polygon(12% 46%,87.4% 46%,87.4% 86%,12% 86%)}
  .occlusion{position:absolute;top:45.3%;left:12%;right:12.8%;height:3%;background:linear-gradient(#482b2359,transparent);opacity:calc(var(--depth) * .62);pointer-events:none}
  .head{position:absolute;left:12%;width:76%;top:calc(-32% + var(--depth) * 31%);height:auto;pointer-events:none;filter:drop-shadow(3px 8px 5px #392a2759)}
  .head-control{top:calc(8% + var(--depth) * 31%);left:calc(50% - 22px);position:absolute;min-width:44px;min-height:44px;border:1px solid #e4cc9d8c;background:#593d2c47;border-radius:50%;color:#ffe6b5;font:1rem ui-monospace,monospace;cursor:pointer}
  .state{position:absolute;top:8%;right:4%;background:#f6e6cdbd;color:#5b3728;padding:.35rem .45rem;font:.82rem/1.3 ui-monospace,monospace;text-align:right;border-top:1px solid #a68063}
  .controls{padding:.8rem 0 1rem;display:grid;grid-template-columns:max-content minmax(0,1fr) 4ch;gap:.65rem;align-items:center;font:.84rem ui-monospace,monospace}
  input{width:100%;accent-color:#943b28;min-height:44px;margin:0}
  :focus-visible{outline:3px solid #8c3d2b;outline-offset:3px}
  output{text-align:right;font-variant-numeric:tabular-nums}
  </style>
  <figure><img class="plate" alt="An unmarked terracotta tile in a rough stone fixture"><img class="imprint" alt="" aria-hidden="true"><div class="occlusion"></div><img class="head" alt="" aria-hidden="true"><button type="button" class="head-control" aria-label="Lower the die">↓</button><span class="state" aria-hidden="true">CLEAR OF CLAY</span></figure>
  <div class="controls"><label for="depth">Pressure</label><input id="depth" type="range" min="0" max="100" value="0"><output for="depth">0%</output></div>`;
  root.querySelector('.plate').src=art('./scene.webp');
  root.querySelector('.imprint').src=art('./scene-mark.webp');
  root.querySelector('.head').src=art('./scene-die.webp');
  this.field=root.querySelector('input');
  this.field.addEventListener('input',()=>{cancelAnimationFrame(this.#stroke);this.depth=this.field.valueAsNumber;this.#event('kiln-input');});
  this.field.addEventListener('change',()=>this.#event('kiln-change'));
  root.querySelector('.head-control').addEventListener('click',()=>this.#drive(this.depth>65?0:100));
 }
 attributeChangedCallback(){this.#paint();}
 connectedCallback(){this.#paint();}
 disconnectedCallback(){cancelAnimationFrame(this.#stroke);}
 get depth(){const v=Number(this.getAttribute('depth'));return Math.max(0,Math.min(100,Math.round(v||0)));}
 set depth(v){this.setAttribute('depth',String(Math.max(0,Math.min(100,Math.round(Number(v)||0)))));}
 #event(name){this.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail:{depth:this.depth,contact:this.depth>=70}}));}
 #paint(){
  const n=this.depth,root=this.shadowRoot;
  this.field.value=String(n);
  this.style.setProperty('--depth',String(n/100));this.style.setProperty('--contact',String(Math.max(0,(n-70)/30)));
  root.querySelector('output').value=n+'%';
  root.querySelector('.state').textContent=n>=70?'DIE IN CONTACT':'CLEAR OF CLAY';
  const button=root.querySelector('.head-control');button.textContent=n>65?'↑':'↓';button.setAttribute('aria-label',n>65?'Lift the die':'Lower the die');
 }
 #drive(to){
  cancelAnimationFrame(this.#stroke);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){this.depth=to;this.#event('kiln-change');return;}
  const from=this.depth;let start=null;
  const frame=t=>{if(start===null)start=t;const u=Math.min(1,(t-start)/(210+Math.abs(to-from)*2.4)),v=u*u*(3-2*u);
   this.depth=from+(to-from)*v;
   if(u<1)this.#stroke=requestAnimationFrame(frame);else this.#event('kiln-change');
  };
  this.#stroke=requestAnimationFrame(frame);
 }
}
if(!customElements.get('kiln-relief-press'))customElements.define('kiln-relief-press',KilnReliefPress);

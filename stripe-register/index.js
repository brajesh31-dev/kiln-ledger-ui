export class KilnStripeRegister extends HTMLElement {
 #drag=null;
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--offset:11px;color:#3f2a21}
  figure{margin:0;position:relative;aspect-ratio:3/2;isolation:isolate;overflow:hidden;cursor:ew-resize;touch-action:pan-y;background:#d9c7a9}
  figure img{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .ink{position:absolute;inset:26% 17% 25%;overflow:hidden;mix-blend-mode:multiply}
  .black,.red{position:absolute;inset:0;background:repeating-linear-gradient(90deg,#4f4236 0 2px,transparent 3px 17px);clip-path:polygon(0 5%,100% 5%,100% 64%,0 91%)}
  .red{transform:translateX(var(--offset));background:repeating-linear-gradient(90deg,#ad4837 0 2px,transparent 3px 17px);clip-path:polygon(0 32%,100% 57%,100% 92%,0 94%)}
  .rule{position:absolute;top:75%;left:28%;right:28%;height:1px;background:#7f6850}
  .cursor{position:absolute;top:72.5%;left:calc(50% + var(--offset));width:7%;height:6%;border:1px solid #8b5d42;border-radius:2px;background:linear-gradient(#c6ad88,#8f7151);transform:translateX(-50%);box-shadow:0 2px 2px #5d3b2aac;pointer-events:none}
  .cursor::after{content:'';width:2px;height:100%;display:block;background:#9d3a2b;margin:auto}
  .tag{position:absolute;top:16%;left:17%;color:#654234;font:.83rem ui-monospace,monospace;letter-spacing:.05em}
  .row{display:flex;flex-wrap:wrap;align-items:center;gap:.65rem;padding:.7rem 0;font:.84rem ui-monospace,monospace}
  label{display:flex;align-items:center;gap:.5rem;flex:1 1 11rem}input{width:100%;min-height:44px;accent-color:#9d523c}
  button{min-height:44px;background:#f7ebd4;border:1px solid #8b755f;border-radius:3px;padding:.3rem .65rem;font:inherit;color:inherit;cursor:pointer}
  output{min-width:5.5ch}:focus-visible{outline:3px solid #863b25;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><img alt=""><div class="tag">REGISTER PROOF / 02</div><div class="ink"><div class="black"></div><div class="red"></div></div><div class="rule"></div><div class="cursor"></div></figure>
  <div class="row"><label>Red offset <input type="range" min="-14" max="14" value="11"></label><output aria-live="polite"></output><button type="button">Snap to register</button></div>`;
  this.field=root.querySelector('input');this.figure=root.querySelector('figure');root.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  this.field.addEventListener('input',()=>this.#set('kiln-input'));
  this.field.addEventListener('change',()=>this.#set('kiln-change'));
  root.querySelector('button').addEventListener('click',()=>{this.field.value='0';this.#set('kiln-change');});
  this.figure.addEventListener('pointerdown',e=>{if(e.button!==0)return;this.#drag={id:e.pointerId,value:this.field.value};this.figure.setPointerCapture(e.pointerId);this.#point(e);});
  this.figure.addEventListener('pointermove',e=>{if(e.pointerId===this.#drag?.id)this.#point(e);});
  this.figure.addEventListener('pointerup',e=>{if(e.pointerId!==this.#drag?.id)return;this.#point(e);this.#drag=null;this.#set('kiln-change');});
  for(const type of ['pointercancel','lostpointercapture'])this.figure.addEventListener(type,e=>{if(e.pointerId!==this.#drag?.id)return;this.field.value=this.#drag.value;this.#drag=null;this.#set('kiln-input');});
 }
 connectedCallback(){this.#draw();}
 get alignment(){const offset=this.field.valueAsNumber;return {offset,aligned:offset===0};}
 #point(e){const box=this.figure.getBoundingClientRect(),x=100*(e.clientX-box.left)/box.width;this.field.value=Math.round((x-50)*28/70);this.#set('kiln-input');}
 #set(type){this.#draw();this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:this.alignment}));}
 #draw(){const a=this.alignment;this.style.setProperty('--offset',a.offset+'px');this.shadowRoot.querySelector('output').value=a.aligned?'Aligned':(a.offset>0?'+':'')+a.offset+' px';}
}
if(!customElements.get('kiln-stripe-register'))customElements.define('kiln-stripe-register',KilnStripeRegister);

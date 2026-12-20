export class KilnContourRegister extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  :host{display:block;--pos:50%}*{box-sizing:border-box}
  figure{position:relative;margin:0;isolation:isolate;aspect-ratio:3/2;overflow:hidden;background:#cbb38f}figure img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  svg{display:block;width:100%;position:absolute;inset:10% 0 9%;height:81%;mix-blend-mode:multiply}
  .guide{position:absolute;inset:8% auto 8% var(--pos);border-left:1px dashed #3d3131;pointer-events:none}
  .tag{position:absolute;left:10%;top:8%;font:.68rem ui-monospace,monospace;background:#fff5de;padding:.3rem .45rem;color:#392c26}
  .controls{display:grid;grid-template-columns:auto 1fr 4ch;gap:.55rem;align-items:center;padding:1rem 0;font:.83rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#9e492f;min-width:0}output{text-align:right}
  :focus-visible{outline:2px solid #943b28;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><img alt="">
  <svg viewBox="0 0 600 250" preserveAspectRatio="none">
   <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 20V0h20" fill="none" stroke="#71685c" opacity=".38"/></pattern><clipPath id="trace"><rect x="0" y="0" width="300" height="250"/></clipPath></defs>
   
   <path d="M65 187q45-15 77-5t64-25q44-81 78-64t66 4q34-23 56 14t67 42q42 0 60 24" fill="none" stroke="#575749" stroke-width="2" stroke-dasharray="3 4"/>
   <path d="M65 181q44-10 78-11t62-25q44-74 80-54t65-6q33-27 56 9t67 48q38 2 60 29" fill="none" stroke="#963f2e" stroke-width="4" clip-path="url(#trace)"/>
   <path d="M65 204h468" stroke="#71675a"/><path d="M65 199v10m117-10v10m117-10v10m117-10v10m117-10v10" stroke="#71675a"/>
  </svg><div class="guide"></div><div class="tag">Section Drawing / CR-05</div></figure>
  <div class="controls"><label for="trace-position">Trace extent</label><input id="trace-position" type="range" min="0" max="100" value="50"><output for="trace-position">50%</output></div>`;
  this.field=this.shadowRoot.querySelector('input');
  this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  this.field.addEventListener('input',()=>{this.progress=this.field.valueAsNumber;this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{progress:this.progress}}));});
 }
 static observedAttributes=['progress'];
 get progress(){const v=Number(this.getAttribute('progress')??50);return Math.max(0,Math.min(100,Number.isFinite(v)?Math.round(v):50));}
 set progress(v){this.setAttribute('progress',String(v));}
 connectedCallback(){this.#draw();}
 attributeChangedCallback(){this.#draw();}
 #draw(){const n=this.progress,x=65+4.68*n;this.field.value=String(n);this.shadowRoot.querySelector('output').value=n+'%';
 this.shadowRoot.querySelector('clipPath rect').setAttribute('width',String(x));this.shadowRoot.querySelector('.guide').style.left=(x/6)+'%';}
}
if(!customElements.get('kiln-contour-register'))customElements.define('kiln-contour-register',KilnContourRegister);

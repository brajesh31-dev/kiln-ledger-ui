export class KilnThicknessCaliper extends HTMLElement {
 #left=20; #right=72;
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
   *{box-sizing:border-box}:host{display:block;--left:20%;--right:72%}
   figure{margin:0;position:relative;height:clamp(10rem,26vw,19rem);background:#bbae95;border:1px solid #7c6d5c;border-radius:4px;overflow:hidden;padding:1rem}
   .rail{position:absolute;inset:32% 6% auto;height:22%;border:1px solid #514737;background:repeating-linear-gradient(90deg,#4b4338 0 1px,transparent 1px 5%) top/100% 41% no-repeat,linear-gradient(#cbc4b4,#a69b88,#786d5e);border-radius:4px;box-shadow:0 5px 8px #544b3d55}
   .slot{position:absolute;inset:38% 6% 6%}
   .jaw{position:absolute;top:0;bottom:11%;width:10px;background:linear-gradient(90deg,#4b483f,#a89c85 40%,#666052);border:1px solid #524431;border-radius:2px;box-shadow:2px 3px 4px #5e514766}
   .jaw::after{content:'';position:absolute;bottom:0;width:26px;height:9px;background:#6c6050;border-radius:1px}
   .left{left:var(--left);transform:translateX(-100%)}.left::after{right:0}
   .right{left:var(--right)}.right::after{left:0}
   .gap{position:absolute;left:var(--left);right:calc(100% - var(--right));bottom:12%;height:17%;background:#bd6f50;border-bottom:4px solid #844f3f;border-radius:4px}
   .face{position:absolute;left:1rem;top:.65rem;background:#eee2cb;color:#463a2b;padding:.2rem .45rem;font: .73rem ui-monospace,monospace}
   label{display:grid;grid-template-columns:12ch 1fr 4ch;gap:.55rem;align-items:center;font:.8rem ui-monospace,monospace}input{width:100%;min-height:44px;margin:0;accent-color:#805237}output{text-align:right}
   :focus-visible{outline:2px solid #943b28;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><div class="face">Gap <b></b></div><div class="rail"></div><div class="slot"><div class="gap"></div><div class="jaw left"></div><div class="jaw right"></div></div></figure>
  <label>Left jaw <input type="range" min="0" max="72" value="20"><output>20</output></label>
  <label>Right jaw <input type="range" min="20" max="100" value="72"><output>72</output></label>
  <p style="margin:.2rem 0 .8rem;font:.8rem ui-monospace,monospace">Gap: <output class="gap-output" aria-live="polite"></output> mm</p>`;
  this.fields=[...this.shadowRoot.querySelectorAll('input')];
  this.fields.forEach((field,i)=>field.addEventListener('input',()=>{
   this.setJaws(i===0?field.valueAsNumber:this.#left,i===1?field.valueAsNumber:this.#right);
   this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:this.measurement}));
  }));
 }
 get measurement(){return {left:this.#left,right:this.#right,gap:this.#right-this.#left};}
 connectedCallback(){this.#draw();}
 setJaws(left,right){
  if(!Number.isFinite(left)||!Number.isFinite(right)) throw new TypeError('Jaw positions must be finite numbers');
  this.#left=Math.max(0,Math.min(100,Math.round(left)));
  this.#right=Math.max(this.#left,Math.min(100,Math.round(right)));
  this.#draw();
 }
 #draw(){
  const {left,right,gap}=this.measurement;const root=this.shadowRoot;
  this.style.setProperty('--left',left+'%');this.style.setProperty('--right',right+'%');
  this.fields[0].max=right;this.fields[1].min=left;
  this.fields[0].value=left;this.fields[1].value=right;
  root.querySelectorAll('label output')[0].value=left;root.querySelectorAll('label output')[1].value=right;
  root.querySelector('.gap-output').value=gap;root.querySelector('.face b').textContent=gap+' mm';
 }
}
if(!customElements.get('kiln-thickness-caliper'))customElements.define('kiln-thickness-caliper',KilnThicknessCaliper);

export class KilnRakingStand extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--angle:25deg;--sx:2px;--sy:5px;--lx:37%}
  .bay{position:relative;isolation:isolate;display:grid;place-items:center;min-height:clamp(12rem,29vw,21rem);overflow:hidden;background:#56574c;border:1px solid #4c443b;border-radius:4px}
  .beam{position:absolute;inset:0;background:radial-gradient(ellipse at var(--lx) 8%,#fff4d4a8,#fff8d320 43%,transparent 70%);pointer-events:none}
  .tile{position:relative;width:min(67%,19rem);aspect-ratio:1.8;border-radius:8px;transform:rotate(-4deg);box-shadow:var(--sx) var(--sy) 15px #291c1bb3,0 7px #715e49;background:linear-gradient(var(--angle),#a59477,#f3d7ac 55%,#a58b69);display:grid;place-items:center;padding:9% 10%;overflow:hidden}
  .tile svg{width:100%;height:100%;filter:drop-shadow(var(--sx) var(--sy) 1px #6c583b9c)}
  .lamp{position:absolute;top:.75rem;left:var(--lx);transform:translateX(-50%);width:23px;height:9px;border-radius:2px;background:#fff0c5;box-shadow:0 0 17px #ffe0a5}
  .strip{display:grid;grid-template-columns:auto 1fr 4ch;gap:.7rem;align-items:center;padding:1rem 0;font:.83rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#866130}output{text-align:right}
  :focus-visible{outline:2px solid #943b28;outline-offset:2px}
  </style>
  <div class="bay" aria-hidden="true"><div class="beam"></div><div class="lamp"></div><div class="tile"><svg viewBox="0 0 210 86"><g fill="none" stroke="#f6e4bd" stroke-width="6" stroke-linecap="round"><path d="M14 72q32-64 63-15T132 50q34-57 63 14"/><path d="M18 46q26-48 55-14t55-1q38-46 63 7"/><path d="M19 24q23-27 54-13t57-1q32-18 57 6"/></g></svg></div></div>
  <div class="strip"><label for="angle">Lamp angle</label><input id="angle" type="range" min="-60" max="60" value="-15"><output for="angle">−15°</output></div>`;
  this.field=this.shadowRoot.querySelector('input');
  this.field.addEventListener('input',()=>{this.angle=this.field.valueAsNumber;this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{angle:this.angle}}));});
 }
 static observedAttributes=['angle'];
 get angle(){const v=Number(this.getAttribute('angle')??-15);return Math.max(-60,Math.min(60,Number.isFinite(v)?Math.round(v):-15));}
 set angle(n){this.setAttribute('angle',String(n));}
 attributeChangedCallback(){this.#draw();}
 connectedCallback(){this.#draw();}
 #draw(){const n=this.angle;this.field.value=String(n);
  this.style.setProperty('--lx',(50+n*.55)+'%');this.style.setProperty('--angle',(90+n)+'deg');
  this.style.setProperty('--sx',(-n*.13).toFixed(2)+'px');this.style.setProperty('--sy',(3+Math.abs(n)*.04)+'px');
  this.shadowRoot.querySelector('output').value=(n<0?'−'+(-n):n)+'°';
 }
}
if(!customElements.get('kiln-raking-stand'))customElements.define('kiln-raking-stand',KilnRakingStand);

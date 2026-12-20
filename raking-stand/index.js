export class KilnRakingStand extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--angle:75deg;--sx:2px;--sy:5px;--lx:42%}
  .bay{position:relative;isolation:isolate;margin:0;aspect-ratio:3/2;overflow:hidden;background:#56574c}
  .bay img{width:100%;height:100%;display:block;object-fit:cover}
  .shade{position:absolute;inset:0;clip-path:polygon(14% 15%,85% 14%,86% 86%,13.8% 87%);background:linear-gradient(var(--angle),#2a1f135c,transparent 38%,transparent 61%,#21180e66);mix-blend-mode:multiply}
  .beam{position:absolute;inset:0;clip-path:polygon(14% 15%,85% 14%,86% 86%,13.8% 87%);background:radial-gradient(ellipse at var(--lx) 23%,#fff0c885,transparent 51%);mix-blend-mode:screen;pointer-events:none}
  .rail{height:2%;top:1%;left:28%;right:28%;background:linear-gradient(#8d755d,#382b23);box-shadow:0 1px 3px #21180f;position:absolute;border-radius:3px;pointer-events:none}
  .lamp{position:absolute;top:1%;left:var(--lx);transform:translateX(-50%);width:7%;min-width:28px;height:7%;border:1px solid #634c35;border-radius:3px 3px 8px 8px;background:linear-gradient(#584639,#a58c65 62%,#ffdf98 64%,#eecc8d);box-shadow:0 2px 3px #261a12bb,0 6px 13px #f7cc84ad;pointer-events:none}
  .hatch{position:absolute;bottom:7%;left:6%;right:6%;height:1px;background:#e7ce9c55;pointer-events:none}
  .strip{display:grid;grid-template-columns:auto minmax(0,1fr) 4ch;gap:.7rem;align-items:center;padding:.8rem 0;font:.84rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#866130;margin:0}output{text-align:right}
  :focus-visible{outline:2px solid #943b28;outline-offset:2px}
  </style>
  <figure class="bay" aria-hidden="true"><img alt="Carved relief on a dark workshop table"><div class="shade"></div><div class="beam"></div><div class="rail"></div><div class="lamp"></div><div class="hatch"></div></figure>
  <div class="strip"><label for="angle">Lamp angle</label><input id="angle" type="range" min="-60" max="60" value="-15"><output for="angle">−15°</output></div>`;
  this.field=this.shadowRoot.querySelector('input');
  this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  this.field.addEventListener('input',()=>{this.angle=this.field.valueAsNumber;this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{angle:this.angle}}));});
 }
 static observedAttributes=['angle'];
 get angle(){const v=Number(this.getAttribute('angle')??-15);return Math.max(-60,Math.min(60,Number.isFinite(v)?Math.round(v):-15));}
 set angle(n){this.setAttribute('angle',String(n));}
 attributeChangedCallback(){this.#draw();}
 connectedCallback(){this.#draw();}
 #draw(){const n=this.angle;this.field.value=String(n);
  this.style.setProperty('--lx',(50+n*.34)+'%');this.style.setProperty('--angle',(90+n)+'deg');
  this.style.setProperty('--sx',(-n*.13).toFixed(2)+'px');this.style.setProperty('--sy',(3+Math.abs(n)*.04)+'px');
  this.shadowRoot.querySelector('output').value=(n<0?'−'+(-n):n)+'°';
 }
}
if(!customElements.get('kiln-raking-stand'))customElements.define('kiln-raking-stand',KilnRakingStand);

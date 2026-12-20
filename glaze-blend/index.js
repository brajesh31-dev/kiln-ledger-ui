export class KilnGlazeBlend extends HTMLElement {
  constructor(){
    super();
    this.attachShadow({mode:'open'}).innerHTML=`
    <style>
     *{box-sizing:border-box}:host{display:block;--blend:.5;--sample:#949480}figure{margin:0;position:relative;padding:2rem clamp(.8rem,7vw,5rem);background:#e0d8c9;border:1px solid #817769;border-radius:4px}
     .tiles{height:clamp(9rem,23vw,15rem);display:grid;grid-template-columns:.75fr 1.45fr .75fr;gap:clamp(.45rem,3vw,1.6rem);align-items:center}
     i,.sample{display:block;border-radius:9px;position:relative;background:linear-gradient(152deg,#fff8 3%,transparent 33%,transparent 64%,#25181930),var(--sample);box-shadow:0 3px #4a3f32,0 11px 13px #4a3f3240,inset 0 0 0 1px #372f2c60,inset 1px 3px #fff6;overflow:hidden}
     i{height:64%}.sample{height:95%;transform:rotate(-2deg)}
     .sample::after,i::after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='21' height='20'%3E%3Cpath fill='%23534133' opacity='.25' d='M2 3h1v1H2zM8 17h1v1H8zM15 7h2v1h-2z'/%3E%3C/svg%3E");pointer-events:none}
     .captions,.values{display:flex;align-items:center;justify-content:space-between;gap:1rem;font:.72rem/1.4 ui-monospace,monospace;letter-spacing:.05em}.captions{margin-top:1rem}.shift{display:grid;gap:.15rem;padding:1rem 0;font:.83rem ui-monospace,monospace}
     input{width:100%;min-height:44px;accent-color:#566e67;margin:0}:focus-visible{outline:2px solid #943b28;outline-offset:2px}
    </style>
    <figure aria-hidden="true"><div class="tiles"><i style="--sample:#c4935a"></i><div class="sample"></div><i style="--sample:#527d85"></i></div><div class="captions"><span>Ochre</span><span>Sample</span><span>Blue ash</span></div></figure>
    <div class="shift"><div class="values"><label for="blend">Blue ash in visual blend</label><output for="blend">50%</output></div><input id="blend" type="range" min="0" max="100" value="50"></div>`;
    this.field=this.shadowRoot.querySelector('input');
    this.field.addEventListener('input',()=>{this.blend=this.field.valueAsNumber;this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{blend:this.blend}}));});
  }
  static observedAttributes=['blend'];
  get blend(){const v=Number(this.getAttribute('blend')??50);return Math.max(0,Math.min(100,Number.isFinite(v)?Math.round(v):50));}
  set blend(v){this.setAttribute('blend',String(v));}
  connectedCallback(){this.#draw();}
  attributeChangedCallback(){this.#draw();}
  #draw(){const n=this.blend,t=n/100;const rgb=[196,147,90].map((x,i)=>Math.round(x+([82,125,133][i]-x)*t));
    this.style.setProperty('--sample','rgb('+rgb.join(',')+')');
    this.field.value=String(n);this.shadowRoot.querySelector('output').value=n+'%';
  }
}
if(!customElements.get('kiln-glaze-blend'))customElements.define('kiln-glaze-blend',KilnGlazeBlend);

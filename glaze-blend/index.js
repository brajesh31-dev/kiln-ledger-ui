export class KilnGlazeBlend extends HTMLElement {
  constructor(){
    super();
    this.attachShadow({mode:'open'}).innerHTML=`
    <style>
    *{box-sizing:border-box}:host{display:block;--sample:#949480}
    figure{margin:0;position:relative;isolation:isolate;aspect-ratio:3/2;}
    img{display:block;width:100%;height:100%;object-fit:cover}
    .mixed{position:absolute;inset:0;background:color-mix(in srgb,var(--sample) 62%,#fff);mix-blend-mode:multiply;clip-path:polygon(32% 35.5%,66.7% 35.5%,66.5% 67.3%,31.8% 67.6%);pointer-events:none}
    .witness{position:absolute;left:34%;right:34%;top:74%;text-align:center;font:.82rem ui-monospace,monospace;letter-spacing:.06em;color:#503a2a;border-top:1px solid #a18463;padding-top:.45rem}
    .sedge{position:absolute;top:33%;height:38%;border:1px solid transparent;border-radius:5px;background:transparent;cursor:pointer;color:#35271e;font:.82rem ui-monospace,monospace}
    .sedge span{position:absolute;top:119%;left:0;right:0;text-align:center;font:inherit;white-space:nowrap}
    .left{left:9%;width:19.5%}.right{right:8.2%;width:20%}.sedge:hover,.sedge[aria-pressed=true]{border-color:#8c5638}
    .values{display:flex;align-items:center;justify-content:space-between;gap:.55rem;font:.82rem/1.4 ui-monospace,monospace;color:#4c3d30}.shift{display:grid;gap:.15rem;padding:.8rem 0;font:.84rem ui-monospace,monospace}
    input{width:100%;min-height:44px;accent-color:#6e775f;margin:0}:focus-visible{outline:2px solid #943b28;outline-offset:2px}
    </style>
    <figure><img alt="Ochre, neutral and sea-ash porcelain swatches on a cream workbench"><div class="mixed" aria-hidden="true"></div>
    <div class="witness" aria-hidden="true">WORKING MIX</div>
    <button class="sedge left" aria-label="Select pure ochre"><span>Ochre</span></button>
    <button class="sedge right" aria-label="Select pure ash"><span>Ash</span></button></figure>
    <div class="shift"><div class="values"><label for="blend">Ash in visual blend</label><output for="blend">50%</output></div><input id="blend" type="range" min="0" max="100" value="50"></div>`;
    this.field=this.shadowRoot.querySelector('input');
    this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
    const choose=value=>{this.blend=value;this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{blend:value}}));};
    this.shadowRoot.querySelector('.left').addEventListener('click',()=>choose(0));
    this.shadowRoot.querySelector('.right').addEventListener('click',()=>choose(100));
    this.field.addEventListener('input',()=>{this.blend=this.field.valueAsNumber;this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{blend:this.blend}}));});
  }
  static observedAttributes=['blend'];
  get blend(){const v=Number(this.getAttribute('blend')??50);return Math.max(0,Math.min(100,Number.isFinite(v)?Math.round(v):50));}
  set blend(v){this.setAttribute('blend',String(v));}
  connectedCallback(){this.#draw();}
  attributeChangedCallback(){this.#draw();}
  #draw(){const n=this.blend,t=n/100;const rgb=[196,147,90].map((x,i)=>Math.round(x+([82,125,133][i]-x)*t));
    this.style.setProperty('--sample','rgb('+rgb.join(',')+')');
    this.field.value=String(n);this.shadowRoot.querySelector('.left').setAttribute('aria-pressed',String(n===0));this.shadowRoot.querySelector('.right').setAttribute('aria-pressed',String(n===100));this.shadowRoot.querySelector('output').value=n+'%';
  }
}
if(!customElements.get('kiln-glaze-blend'))customElements.define('kiln-glaze-blend',KilnGlazeBlend);

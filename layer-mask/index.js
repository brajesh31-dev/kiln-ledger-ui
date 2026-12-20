const media=new URL('./scene.webp',import.meta.url).href;
const specimens=['Body','Slip','Marks','Glaze'];
class LayerMask extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#33271f}figure{position:relative;isolation:isolate;aspect-ratio:3/2;margin:0;background:#7f6851;overflow:hidden}
  figure img,figure svg,figure i{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  figure img{object-fit:cover}
  figure [data-layer]{transition:opacity .24s}
  .surface{background:#d0b084;mix-blend-mode:color;opacity:.58;clip-path:polygon(19% 10%,80% 14%,80% 89%,19% 88%,25% 66%,17.5% 47%,23% 34%)}
  .glare{clip-path:polygon(18% 5%,81% 5%,81% 95%,18% 95%);background:linear-gradient(140deg,transparent 38%,#fffcdf55 47%,transparent 56%);mix-blend-mode:screen}
  .panel{position:absolute;inset:0;width:100%;height:100%;background:radial-gradient(ellipse,#3e2f2630,#5d4631);pointer-events:none}
  figure .absent{opacity:0}
  fieldset{margin:.6rem 0 0;padding:.45rem .65rem;border:1px solid #a99176;border-radius:3px;display:flex;flex-wrap:wrap;gap:.6rem;font:.82rem ui-monospace,monospace}label{display:flex;align-items:center;gap:.24rem;min-height:44px;cursor:pointer}
  input{accent-color:#936349}:focus-visible{outline:2px solid #8b452d;outline-offset:2px}output{display:block;padding:.4rem 0;font:.8rem ui-monospace,monospace}
  @media(prefers-reduced-motion:reduce){figure [data-layer]{transition:none}}
  </style>
  <figure aria-hidden="true"><div class="panel"></div><img data-layer="Body" alt=""><i class="surface" data-layer="Slip"></i><svg data-layer="Marks" viewBox="0 0 300 200"><path d="M91 133c12-11 25-15 28-8s-13 17-20 16m24-1 23-13m5 2q11-7 18 0m-63-15 48-17" stroke="#ead8ac" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".72"/><path d="M91 134c12-11 25-15 28-8s-13 17-20 16m24-1 23-13m5 2q11-7 18 0m-63-15 48-17" stroke="#34271f" stroke-width=".68" stroke-linecap="round" fill="none" opacity=".58"/></svg><i class="glare" data-layer="Glaze"></i></figure>
  <fieldset><legend>Visible layers</legend>${specimens.map(x=>`<label><input type="checkbox" value="${x}" checked>${x}</label>`).join('')}</fieldset><output aria-live="polite"></output>`;
  this.shadowRoot.querySelector('img').src=media;
  this.shadowRoot.querySelector('fieldset').addEventListener('change',()=>{this.#paint();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{layers:this.layers}}));});
 }
 connectedCallback(){this.#paint();}
 get layers(){return [...this.shadowRoot.querySelectorAll('input:checked')].map(e=>e.value);}
 #paint(){const a=this.layers;for(const el of this.shadowRoot.querySelectorAll('[data-layer]'))el.classList.toggle('absent',!a.includes(el.dataset.layer));this.shadowRoot.querySelector('output').value=a.join(', ')||'No layers visible';}
}
if(!customElements.get('kiln-layer-mask'))customElements.define('kiln-layer-mask',LayerMask);

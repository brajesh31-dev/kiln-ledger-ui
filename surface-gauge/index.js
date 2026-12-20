const five=['Untouched','Faint','Defined','Deep','Pronounced'];
export class KilnSurfaceGauge extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--dial:0deg}
  figure{position:relative;isolation:isolate;margin:0;aspect-ratio:3/2;background:#a39683;overflow:hidden}
  img,svg{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
  .needle{transform-origin:600px 380px;transform:rotate(var(--dial));transition:transform .36s cubic-bezier(.14,.85,.31,1.1)}
  .row{display:flex;flex-wrap:wrap;align-items:center;gap:.65rem;padding:.7rem 0;font:.8rem ui-monospace,monospace}
  label{display:flex;flex:1 1 11.5rem;align-items:center;gap:.45rem}input{width:100%;min-height:44px;accent-color:#90664b}
  output{min-width:14ch}:focus-visible{outline:2px solid #863b25;outline-offset:2px}
  @media(prefers-reduced-motion:reduce){.needle{transition:none}}
  </style><figure aria-hidden="true"><img alt=""><svg viewBox="0 0 1200 800">
  <g class="needle">
   <path d="M592 412 605 412 606 179 599 162 594 180z" fill="#42271f" opacity=".35" transform="translate(4 5)"/>
   <path d="M590 403 607 403 606 184 599 162 593 185z" fill="#7e3022" stroke="#482e22" stroke-width="2"/>
   <path d="M599 371v-176" stroke="#c78654" stroke-width="2"/>
  </g>
  <circle cx="600" cy="380" r="17" fill="#392d25" stroke="#926f50" stroke-width="3"/><circle cx="597" cy="375" r="5" fill="#a58b64"/>
  </svg></figure>
  <div class="row"><label>Relief rating <input type="range" min="0" max="4" value="2"></label><output aria-live="polite"></output></div>`;
  this.field=this.shadowRoot.querySelector('input');this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;this.field.addEventListener('input',()=>{this.#draw();this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:this.rating}));});
 }
 connectedCallback(){this.#draw();}
 get rating(){const level=this.field.valueAsNumber;return {level,label:five[level]};}
 #draw(){const a=this.rating;this.style.setProperty('--dial',(33*a.level-66)+'deg');this.field.setAttribute('aria-valuetext',a.label);this.shadowRoot.querySelector('output').value=a.label+' · '+(a.level+1)+'/5';}
}
if(!customElements.get('kiln-surface-gauge'))customElements.define('kiln-surface-gauge',KilnSurfaceGauge);

const five=['Untouched','Faint','Defined','Deep','Pronounced'];
export class KilnSurfaceGauge extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--dial:0deg}
  figure{margin:0;display:grid;place-items:center;padding:1rem;background:#a39683;border:1px solid #70634f;border-radius:4px}
  svg{width:min(100%,21rem);height:auto;display:block}
  .needle{transform-origin:120px 121px;transform:rotate(var(--dial));transition:transform .36s cubic-bezier(.14,.85,.31,1.1)}
  .row{display:flex;flex-wrap:wrap;align-items:center;gap:.65rem;padding:.7rem 0;font:.8rem ui-monospace,monospace}
  label{display:flex;flex:1 1 11.5rem;align-items:center;gap:.45rem}input{width:100%;min-height:44px;accent-color:#90664b}
  output{min-width:14ch}:focus-visible{outline:2px solid #863b25;outline-offset:2px}
  @media(prefers-reduced-motion:reduce){.needle{transition:none}}
  </style><figure aria-hidden="true"><svg viewBox="0 0 240 153">
  <path d="M8 145 C8 48 49 8 120 8s112 40 112 137z" fill="#eae0ca" stroke="#75664f" stroke-width="4"/>
  <path d="M40 121 a80 80 0 0 1 160 0" fill="none" stroke="#967450" stroke-width="8"/>
  <path d="M40 121h12 m148 0h-12 M120 41v12 M63.4 64.4l9 9m104.2-9-9 9" stroke="#48392a" stroke-width="2"/>
  <g class="needle"><path d="M116 131 120 53l4 78z" fill="#8c4538"/></g>
  <circle cx="120" cy="121" r="8" fill="#675b4d"/><circle cx="120" cy="121" r="3" fill="#c1a67e"/>
  </svg></figure>
  <div class="row"><label>Relief rating <input type="range" min="0" max="4" value="2"></label><output aria-live="polite"></output></div>`;
  this.field=this.shadowRoot.querySelector('input');this.field.addEventListener('input',()=>{this.#draw();this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:this.rating}));});
 }
 connectedCallback(){this.#draw();}
 get rating(){const level=this.field.valueAsNumber;return {level,label:five[level]};}
 #draw(){const a=this.rating;this.style.setProperty('--dial',(45*a.level-90)+'deg');this.field.setAttribute('aria-valuetext',a.label);this.shadowRoot.querySelector('output').value=a.label+' · '+(a.level+1)+'/5';}
}
if(!customElements.get('kiln-surface-gauge'))customElements.define('kiln-surface-gauge',KilnSurfaceGauge);

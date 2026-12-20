const img=new URL('./scene.webp',import.meta.url).href;
const lights=[
 ['warm','Lamp','#ffc76c','#ffae415d'],
 ['neutral','Neutral','#efe1c2','#f9e8ab2f'],
 ['cool','Window','#aacded','#8ecaff68']
];
export class KilnLightBooth extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  figure{margin:0;position:relative;isolation:isolate;aspect-ratio:3/2;background:#776955;overflow:hidden}
  img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .wash{position:absolute;inset:12% 22% 20% 14%;border-radius:45% 45% 13% 13%;background:radial-gradient(ellipse at 50% 18%,var(--color),var(--shadow) 45%,transparent 77%);mix-blend-mode:screen;opacity:.69;transition:background .28s;pointer-events:none}
  .read{position:absolute;right:4%;bottom:6%;font:.73rem ui-monospace,monospace;letter-spacing:.06em;background:#312a22d9;color:#fff4dc;border:1px solid #af9569;padding:.3rem .45rem}
  fieldset{margin:.65rem 0 0;padding:.4rem .6rem .5rem;border:1px solid #b3a286;border-radius:3px;color:inherit;display:flex;gap:.8rem;flex-wrap:wrap}
  fieldset,output{font:.8rem ui-monospace,monospace}label{display:flex;gap:.25rem;align-items:center;min-height:44px;cursor:pointer}
  input{accent-color:#866048}:focus-visible{outline:2px solid #863b25;outline-offset:2px}output{display:block;padding:.4rem 0}
  @media(prefers-reduced-motion:reduce){.wash{transition:none}}
  </style>
  <figure aria-hidden="true"><img alt=""><div class="wash"></div><span class="read"></span></figure>
  <fieldset><legend>Reference illuminant</legend>${lights.map(([id,name])=>`<label><input type="radio" name="lamp" value="${id}" ${id==='neutral'?'checked':''}>${name}</label>`).join('')}</fieldset><output aria-live="polite"></output>`;
  this.shadowRoot.querySelector('img').src=img;
  this.shadowRoot.querySelector('fieldset').addEventListener('change',()=>{this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{illuminant:this.illuminant}}));});
 }
 connectedCallback(){this.#draw();}
 get illuminant(){return this.shadowRoot.querySelector('input:checked')?.value??'neutral';}
 #draw(){const id=this.illuminant,[,label,c,s]=lights.find(x=>x[0]===id),f=this.shadowRoot.querySelector('figure');f.style.setProperty('--color',c);f.style.setProperty('--shadow',s);f.querySelector('.read').textContent={warm:'LAMP',neutral:'NEUTRAL',cool:'WINDOW'}[id];this.shadowRoot.querySelector('output').value=label+' selected for comparison';}
}
if(!customElements.get('kiln-light-booth'))customElements.define('kiln-light-booth',KilnLightBooth);

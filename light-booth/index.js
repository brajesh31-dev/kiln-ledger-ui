const lights=[
 ['warm','Lamp','#f4c278','#d9aa75'],
 ['neutral','Neutral','#e9dec9','#c8ae8e'],
 ['cool','Window','#c9dbef','#adaca2']
];
export class KilnLightBooth extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  .booth{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;background:#817464;border:1px solid #685746;border-radius:4px;padding:clamp(.35rem,2vw,1rem)}
  .cell{display:grid;align-content:center;justify-items:center;gap:.65rem;text-align:center;min-height:clamp(8rem,22vw,13rem);background:radial-gradient(ellipse at top,var(--light),#4b4b461a 64%),#988c79;border:1px solid #6c5e4e;border-radius:4px;color:#231e19;padding:.3rem}
  .cell.is-chosen{box-shadow:inset 0 0 0 2px #f7edd4}
  .sample{width:78%;aspect-ratio:1.4;border-radius:6px;background:linear-gradient(149deg,#fff8,transparent 50%,#312d2427),var(--tone);box-shadow:0 4px #605345,0 8px 9px #483b3c83}
  .tag{font:.7rem ui-monospace,monospace}
  fieldset{margin:.65rem 0 0;padding:.4rem .6rem .5rem;border:1px solid #b3a286;border-radius:3px;color:inherit;display:flex;gap:.8rem;flex-wrap:wrap}
  fieldset,output{font:.8rem ui-monospace,monospace}label{display:flex;gap:.25rem;align-items:center;min-height:44px;cursor:pointer}
  input{accent-color:#866048}:focus-visible{outline:2px solid #863b25;outline-offset:2px}output{display:block;padding:.4rem 0}
  </style>
  <div class="booth" aria-hidden="true">${lights.map(([id,name,light,tone])=>`<div data-lamp="${id}" class="cell" style="--light:${light};--tone:${tone}"><div class="sample"></div><span class="tag">${name}</span></div>`).join('')}</div>
  <fieldset><legend>Reference illuminant</legend>${lights.map(([id,name])=>`<label><input type="radio" name="lamp" value="${id}" ${id==='neutral'?'checked':''}>${name}</label>`).join('')}</fieldset><output aria-live="polite"></output>`;
  this.shadowRoot.querySelector('fieldset').addEventListener('change',()=>{this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{illuminant:this.illuminant}}));});
 }
 connectedCallback(){this.#draw();}
 get illuminant(){return this.shadowRoot.querySelector('input:checked')?.value??'neutral';}
 #draw(){const id=this.illuminant;this.shadowRoot.querySelectorAll('.cell').forEach(c=>c.classList.toggle('is-chosen',c.dataset.lamp===id));this.shadowRoot.querySelector('output').value=lights.find(p=>p[0]===id)[1]+' selected for comparison';}
}
if(!customElements.get('kiln-light-booth'))customElements.define('kiln-light-booth',KilnLightBooth);

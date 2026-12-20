const faces=['Arc','Ring','Star'];
const marks=['⌒','○','✳'];
export class KilnStampFace extends HTMLElement {
 #history=[];
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  :host{display:block}*{box-sizing:border-box}
  .slab{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.35rem;padding:clamp(.45rem,3vw,1.5rem);border:1px solid #965438;border-radius:9px;background:repeating-linear-gradient(168deg,#ffefca10 0 2px,transparent 2px 8px),linear-gradient(135deg,#d9976e,#bd7256);box-shadow:inset 1px 2px 3px #e8b68a,0 3px #985943}
  .cell{aspect-ratio:1.25;display:grid;place-items:center;box-shadow:inset 0 0 0 1px #80524033;color:#783c2a;text-shadow:1px 1px #f0b789;font-size:clamp(1.2rem,6vw,3rem)}
  .cell:not(:empty){animation:settle .24s both}
  .actions{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;padding:.8rem 0 .5rem;font:.8rem ui-monospace,monospace}
  label{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem}
  button,select{font:inherit;color:inherit;min-height:44px;border:1px solid #a99a84;border-radius:3px;background:#f5e7d2;padding:.4rem .65rem}
  button:not(:disabled){cursor:pointer}button:disabled{opacity:.5}
  :focus-visible{outline:2px solid #753922;outline-offset:2px}
  output{width:100%;min-height:1.4rem;font:.8rem ui-monospace,monospace}
  @keyframes settle{from{transform:scale(1.14);opacity:.35}to{transform:scale(1);opacity:1}}
  @media(prefers-reduced-motion:reduce){.cell:not(:empty){animation:none}}
  </style>
  <div aria-hidden="true" class="slab">${Array.from({length:8},()=>'<div class="cell"></div>').join('')}</div>
  <div class="actions"><label>Die <select>${faces.map((face,i)=>'<option value="'+i+'">'+face+'</option>').join('')}</select></label><button type="button" class="impress">Imprint</button><button type="button" class="undo">Undo last</button><output aria-live="polite"></output></div>`;
  let root=this.shadowRoot;
  this.die=root.querySelector('select');this.cells=[...root.querySelectorAll('.cell')];
  this.impress=root.querySelector('.impress');this.undo=root.querySelector('.undo');this.out=root.querySelector('output');
  this.impress.addEventListener('click',()=>{if(this.#history.length<8){this.#history.push(Number(this.die.value));this.#notify();}});
  this.undo.addEventListener('click',()=>{if(this.#history.length){this.#history.pop();this.#notify();}});
 }
 connectedCallback(){this.#draw();}
 get stamps(){return this.#history.map(i=>faces[i]);}
 #notify(){this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{stamps:this.stamps}}));}
 #draw(){this.cells.forEach((cell,i)=>{let text=marks[this.#history[i]]??'';if(cell.textContent!==text)cell.textContent=text;});
  this.impress.disabled=this.#history.length===8;this.undo.disabled=this.#history.length===0;
  this.out.value=this.stamps.length ? 'Imprints '+this.stamps.length+' of 8: '+this.stamps.join(', ') : 'Clean tile · 0 of 8';
 }
}
if(!customElements.get('kiln-stamp-face'))customElements.define('kiln-stamp-face',KilnStampFace);

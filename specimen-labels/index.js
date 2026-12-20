export class KilnSpecimenLabels extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}.desk{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1rem;padding:clamp(.6rem,3vw,1.3rem);border:1px solid #8d7662;background:#b69e80;border-radius:4px}
  .tag{position:relative;padding:1rem 1.2rem 2rem;align-self:center;background:#f6edde;min-height:8rem;border-radius:2px;border:1px solid #a89b84;box-shadow:2px 5px 10px #4b3c30aa;transform:rotate(-2deg);overflow-wrap:anywhere}
  .tag::after{content:'';position:absolute;width:8px;height:8px;border-radius:100%;background:#92806d;top:8px;right:8px}
  .tag small{font:.71rem ui-monospace,monospace;text-transform:uppercase;letter-spacing:.11em}.title{display:block;font:1.35rem/1.2 Georgia,serif;margin:.65rem 0 .4rem}
  form{display:grid;gap:.45rem;font:.8rem ui-monospace,monospace;}
  label{display:grid;gap:.1rem}input,button{font:inherit;color:inherit;background:#f9efdb;border:1px solid #8e765b;border-radius:3px;padding:.35rem .5rem;min-height:44px;width:100%;min-width:0}button{cursor:pointer}
  :focus-visible{outline:2px solid #6f3f2f;outline-offset:2px}
  @media(max-width:475px){.desk{grid-template-columns:1fr}}
  </style>
  <div class="desk"><form><label>Sample ID <input name="sample" maxlength="14" value="K-010"></label><label>Title <input name="title" maxlength="38" value="Warm porcelain"></label><label>Note <input name="note" maxlength="60" value="Fine scoring · left edge"></label><button type="reset">Reset label</button></form>
  <div class="tag" aria-label="Label preview"><small class="sample"></small><strong class="title"></strong><span class="note"></span></div></div>`;
  this.form=this.shadowRoot.querySelector('form');
  this.form.addEventListener('submit',e=>e.preventDefault());
  this.form.addEventListener('input',()=>this.#update(true));
  this.form.addEventListener('reset',e=>{e.preventDefault();for(const field of this.form.querySelectorAll('input'))field.value=field.defaultValue;this.#update(true);});
 }
 connectedCallback(){this.#update(false);}
 get label(){const fields=this.form.elements;return {sample:fields.sample.value.trim(),title:fields.title.value.trim(),note:fields.note.value.trim()};}
 #update(notify){
  const label=this.label;let root=this.shadowRoot;
  root.querySelector('.sample').textContent=label.sample||'Unnumbered specimen';
  root.querySelector('.title').textContent=label.title||'Untitled sample';
  root.querySelector('.note').textContent=label.note||'No note recorded';
  if(notify)this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{...label}}));
 }
}
if(!customElements.get('kiln-specimen-labels'))customElements.define('kiln-specimen-labels',KilnSpecimenLabels);

export class KilnSpecimenLabels extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#32271e}
  .desk{position:relative;display:grid;gap:.6rem}
  .scene{position:relative;margin:0;aspect-ratio:3/2;isolation:isolate;overflow:hidden;background:#ba956a}
  .scene img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .tag{position:absolute;left:25%;right:12%;top:27%;bottom:23%;min-width:0;overflow:auto;display:grid;align-content:center;gap:clamp(.1rem,1vw,.65rem);mix-blend-mode:multiply;}
  .tag small{font:.82rem ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em;color:#8a432e}
  .tag .title{display:block;font:clamp(1rem,3.6vw,2.5rem)/1.12 Georgia,serif;overflow-wrap:anywhere;font-weight:400;letter-spacing:-.035em}
  .tag .note{font:clamp(.84rem,2vw,1.25rem)/1.22 Georgia,serif;overflow-wrap:anywhere;border-block-start:1px solid #ae936d;padding-top:.3rem}
  form{display:grid;grid-template-columns: minmax(0,1fr) minmax(0,1.45fr) minmax(0,1.75fr) auto;gap:.4rem;align-items:end;font:.82rem ui-monospace,monospace;padding:.2rem 0 .75rem}
  label{display:grid;gap:.12rem;min-width:0}input,button{font:inherit;color:inherit;background:#fbefda;border:1px solid #9d8668;border-radius:3px;padding:.35rem .5rem;min-height:44px;width:100%;min-width:0}button{cursor:pointer}
  form:focus-within+.scene .tag{filter:contrast(1.08)}
  :focus-visible{outline:2px solid #6f3f2f;outline-offset:2px}
  @media(max-width:620px){form{grid-template-columns:1fr 1fr}}
  </style>
  <div class="desk"><figure class="scene"><img alt="An ivory specimen label tied to a warm ceramic tile"><div class="tag" aria-label="Label preview"><small class="sample"></small><strong class="title"></strong><span class="note"></span></div></figure><form><label>Sample ID <input name="sample" maxlength="14" value="K-010"></label><label>Title <input name="title" maxlength="38" value="Warm porcelain"></label><label>Note <input name="note" maxlength="60" value="Fine scoring · left edge"></label><button type="reset">Reset label</button></form></div>`;
  this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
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

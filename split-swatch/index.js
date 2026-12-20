export class KilnSplitSwatch extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>:host{display:block;--split:50%}*{box-sizing:border-box}
  figure{margin:0;display:grid;place-items:center;min-height:clamp(12rem,30vw,20rem);padding:1rem;background:#c8b99e;border:1px solid #817361;border-radius:4px}
  .sample{position:relative;aspect-ratio:2;width:min(100%,30rem);overflow:hidden;border:1px solid #59473a;border-radius:11px;background:#768875;box-shadow:0 4px #534f3c,0 10px 11px #503e3644}
  .surface{position:absolute;inset:0;background:repeating-linear-gradient(130deg,transparent 0 14px,#57433341 15px 17px,transparent 18px 25px),linear-gradient(155deg,#e7bc8e,#a36b49);clip-path:inset(0 calc(100% - var(--split)) 0 0)}
  .edge{position:absolute;left:var(--split);height:100%;border-left:2px solid #f3e8cf;filter:drop-shadow(1px 0 #3b2f25)}
  figcaption{width:min(100%,30rem);display:flex;justify-content:space-between;gap:.5rem;font:.75rem ui-monospace,monospace}
  .controls{display:grid;grid-template-columns:auto 1fr 4ch;align-items:center;gap:.55rem;padding:.6rem 0;font:.8rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#83593b}output{text-align:right}
  :focus-visible{outline:2px solid #863b25;outline-offset:2px}</style>
  <figure aria-hidden="true"><div class="sample"><div class="surface"></div><div class="edge"></div></div><figcaption><span>Incised slip</span><span>Plain ash</span></figcaption></figure>
  <div class="controls"><label for="split">Incised area</label><input id="split" type="range" min="0" max="100" value="50"><output for="split">50%</output></div>`;
  this.field=this.shadowRoot.querySelector('input');this.field.addEventListener('input',()=>{
   this.split=this.field.valueAsNumber;
   this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{split:this.split}}));
  });
 }
 static observedAttributes=['split'];
 get split(){const n=Number(this.getAttribute('split')??50);return Math.min(100,Math.max(0,Number.isFinite(n)?Math.round(n):50));}
 set split(n){this.setAttribute('split',String(n));}
 connectedCallback(){this.#draw();}
 attributeChangedCallback(){this.#draw();}
 #draw(){this.field.value=this.split;this.style.setProperty('--split',this.split+'%');this.shadowRoot.querySelector('output').value=this.split+'%';}
}
if(!customElements.get('kiln-split-swatch'))customElements.define('kiln-split-swatch',KilnSplitSwatch);

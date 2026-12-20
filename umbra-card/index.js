const luminance=(n)=>{const s=n/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4;};
export class KilnUmbraCard extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  :host{display:block;--value:#b5b5b5;--ink:#252525}*{box-sizing:border-box}
  .card{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border:1px solid #746c5e;border-radius:4px;overflow:hidden;text-align:center}
  .shade,.ref{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:.6rem;min-height:12rem;padding:.5rem}
  .shade{background:var(--value);color:var(--ink)}.ref{background:#fafafa;color:#252525}
  strong{font:clamp(1rem,5vw,2.4rem) Georgia,serif}small{font:.7rem ui-monospace,monospace}
  .inputs{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:.5rem;padding:.7rem 0;font:.8rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#705b4a}output{grid-column:1/-1}
  :focus-visible{outline:2px solid #863b25;outline-offset:2px}
  </style>
  <div class="card" aria-hidden="true"><div class="shade"><strong>Aa</strong><small>TEST SHADE</small></div><div class="ref"><strong>Aa</strong><small>PAPER REFERENCE</small></div></div>
  <div class="inputs"><label for="shade">Gray value</label><input id="shade" type="range" min="0" max="255" value="181"><output for="shade" aria-live="polite"></output></div>`;
  this.field=this.shadowRoot.querySelector('input');this.field.addEventListener('input',()=>{
   this.#draw();this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:this.contrast}));
  });
 }
 get contrast(){
  const gray=this.field.valueAsNumber,y=luminance(gray),dark=luminance(37),light=luminance(250);
  const cd=(Math.max(y,dark)+.05)/(Math.min(y,dark)+.05),cl=(Math.max(light,y)+.05)/(Math.min(light,y)+.05);
  return {gray,ratio:Math.max(cd,cl),ink:cd>=cl?'dark':'light'};
 }
 connectedCallback(){this.#draw();}
 #draw(){const c=this.contrast;this.style.setProperty('--value','rgb('+[c.gray,c.gray,c.gray].join(',')+')');this.style.setProperty('--ink',c.ink==='dark'?'#252525':'#fafafa');this.shadowRoot.querySelector('output').value='Gray '+c.gray+' · '+c.ink+' ink · '+c.ratio.toFixed(2)+':1';}
}
if(!customElements.get('kiln-umbra-card'))customElements.define('kiln-umbra-card',KilnUmbraCard);

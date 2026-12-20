const luminance=(n)=>{const s=n/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4;};
export class KilnUmbraCard extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  :host{display:block;--value:#b5b5b5;--ink:#252525;color:#382b21}*{box-sizing:border-box}
  figure{position:relative;margin:0;isolation:isolate;aspect-ratio:3/2;background:#996e48}
  figure>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .card{position:absolute;left:20%;right:10%;top:21%;bottom:18%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));text-align:center;gap:5%}
  .shade,.ref{display:grid;align-content:center;justify-items:center;min-width:0;gap:.35rem}
  .shade{background:var(--value);color:var(--ink);box-shadow:inset 0 0 0 1px #46382432;clip-path:polygon(1% 1%,99% 0,100% 98%,0 100%)}
  .ref{color:#252525;position:relative}.ref::before{content:'';position:absolute;inset:.75rem 0;border-left:1px solid #94775569;pointer-events:none}
  strong{font:clamp(1.35rem,7vw,4.2rem)/1.05 Georgia,serif;letter-spacing:-.08em}small{font:.82rem/1.3 ui-monospace,monospace;letter-spacing:.045em;overflow-wrap:anywhere}
  .inputs{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:.52rem;padding:.7rem 0;font:.83rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#705b4a;margin:0}output{grid-column:1/-1}
  :focus-visible{outline:3px solid #863b25;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><img alt=""><div class="card"><div class="shade"><strong>Aa</strong><small>TEST SHADE</small></div><div class="ref"><strong>Aa</strong><small>REFERENCE</small></div></div></figure>
  <div class="inputs"><label for="shade">Gray value</label><input id="shade" type="range" min="0" max="255" value="181"><output for="shade" aria-live="polite"></output></div>`;
  this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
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

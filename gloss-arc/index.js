export class KilnGlossArc extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--turn:0deg;--light:48%;--flair:.86}
  figure{margin:0;position:relative;display:grid;place-items:center;height:clamp(12rem,30vw,22rem);background:radial-gradient(ellipse at top,#d9cbb3,#8f7d6b);border:1px solid #786552;border-radius:4px;perspective:630px;overflow:hidden;}
  .stage{position:absolute;top:12%;width:min(72%,33rem);height:75%;border:1px dashed #917b64;border-radius:50%;transform:rotateX(60deg)}
  .panel{width:min(61%,25rem);aspect-ratio:1.48;background:#777d67;border-bottom:5px solid #4e5347;border-radius:10px;box-shadow:1px 18px 22px #433a36a1;position:relative;overflow:hidden;transform:rotateY(var(--turn)) rotateX(12deg);border-top:1px solid #b8ae89}
  .panel::after{content:'';position:absolute;inset:0;background:linear-gradient(94deg,transparent calc(var(--light) - 13%),#faf0c6b9 var(--light),transparent calc(var(--light) + 11%));opacity:var(--flair)}
  .panel::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(140deg,transparent 0 22px,#4f5448 23px 24px,transparent 25px 36px);opacity:.23}
  .strip{display:grid;grid-template-columns:auto 1fr 5ch;gap:.55rem;align-items:center;padding:.75rem 0;font:.8rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#6e6e57}output{text-align:right}
  :focus-visible{outline:2px solid #863b25;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><div class="stage"></div><div class="panel"></div></figure>
  <div class="strip"><label for="turn">Tile turn</label><input id="turn" type="range" min="-48" max="48" value="0"><output for="turn"></output></div>`;
  this.field=this.shadowRoot.querySelector('input');
  this.field.addEventListener('input',()=>{this.#draw();this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{angle:this.angle}}));});
 }
 connectedCallback(){this.#draw();}
 get angle(){return this.field.valueAsNumber;}
 #draw(){const a=this.angle;this.style.setProperty('--turn',a+'deg');this.style.setProperty('--light',48-a*.8+'%');this.style.setProperty('--flair',String(.93-Math.abs(a)*.011));this.shadowRoot.querySelector('output').value=a+'°';}
}
if(!customElements.get('kiln-gloss-arc'))customElements.define('kiln-gloss-arc',KilnGlossArc);

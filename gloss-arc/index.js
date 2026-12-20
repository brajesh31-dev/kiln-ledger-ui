export class KilnGlossArc extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--turn:0deg;--light:48%;--flair:.86}
  figure{margin:0;position:relative;display:grid;place-items:center;aspect-ratio:3/2;background:#bdad92;perspective:680px;overflow:hidden;isolation:isolate}
  .stage{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .panel{position:relative;width:51%;top:-10%;aspect-ratio:1.78;background:var(--tile) center center/contain no-repeat;transform:rotateY(var(--turn)) rotateX(8deg);filter:drop-shadow(4px 11px 7px #342b23a8);pointer-events:none}
  .panel::after{content:'';position:absolute;inset:0;background:linear-gradient(94deg,transparent calc(var(--light) - 13%),#faf0c6b9 var(--light),transparent calc(var(--light) + 11%));opacity:var(--flair);mask:var(--tile) center/contain no-repeat}
  .stamp{position:absolute;top:8%;right:6%;font:.82rem ui-monospace,monospace;letter-spacing:.05em;color:#422e1e;background:#f6e8cdbe;padding:.32rem .48rem;border-top:1px solid #9d805b}
  .strip{display:grid;grid-template-columns:auto 1fr 5ch;gap:.55rem;align-items:center;padding:.75rem 0;font:.8rem ui-monospace,monospace}
  input{width:100%;min-height:44px;accent-color:#6e6e57}output{text-align:right}
  :focus-visible{outline:2px solid #863b25;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><img class="stage" alt=""><div class="panel"></div><div class="stamp">REFLECTION ARC</div></figure>
  <div class="strip"><label for="turn">Tile turn</label><input id="turn" type="range" min="-48" max="48" value="0"><output for="turn"></output></div>`;
  this.field=this.shadowRoot.querySelector('input');
  this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  this.tile=new URL('./scene-tile.webp',import.meta.url).href;
  this.field.addEventListener('input',()=>{this.#draw();this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{angle:this.angle}}));});
 }
 connectedCallback(){this.style.setProperty('--tile','url("'+this.tile+'")');this.#draw();}
 get angle(){return this.field.valueAsNumber;}
 #draw(){const a=this.angle;this.style.setProperty('--turn',a+'deg');this.style.setProperty('--light',48-a*.8+'%');this.style.setProperty('--flair',String(.93-Math.abs(a)*.011));this.shadowRoot.querySelector('output').value=a+'°';}
}
if(!customElements.get('kiln-gloss-arc'))customElements.define('kiln-gloss-arc',KilnGlossArc);

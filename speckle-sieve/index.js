const specks=[2,4,1,6,3,5,4,1,2,7,5,3,6,2,4,5,7,1,3,2,7,4,1,5,6,3,5];
export class KilnSpeckleSieve extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  .sieve{background:#baab90;border:1px solid #7d6d55;border-radius:4px;padding:1rem;text-align:center}
  .dish{margin:auto;width:min(100%,24rem);aspect-ratio:2;background:repeating-linear-gradient(45deg,#7a695238 0 1px,transparent 1px 5px),#dbc7a8;position:relative;border:4px double #665e4b;border-radius:48%;box-shadow:0 4px 10px #66534155}
  i{position:absolute;left:var(--x);top:var(--y);width:var(--s);height:var(--s);transform:translate(-50%,-50%) rotate(-25deg);border-radius:35%;background:#753f28;transition:opacity .26s,transform .32s}
  i.pass{opacity:.12;transform:translate(-50%,16px) rotate(32deg)}
  .row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.5rem;padding:.75rem 0;font:.8rem ui-monospace,monospace}
  select{min-height:44px;border:1px solid #a5977c;background:#f9ebd3;padding:.3rem .5rem;font:inherit;color:inherit}
  :focus-visible{outline:2px solid #863b25;outline-offset:2px}
  @media(prefers-reduced-motion:reduce){i{transition:none}}
  </style>
  <div class="sieve" aria-hidden="true"><div class="dish">${specks.map((n,i)=>'<i style="--s:'+n*2+'px;--x:'+(18+(i*23)%65)+'%;--y:'+(21+(i*17)%62)+'%"></i>').join('')}</div></div>
  <div class="row"><label>Display mesh <select><option value="2">Fine · 2</option><option value="4">Medium · 4</option><option value="6">Coarse · 6</option></select></label><output aria-live="polite"></output></div>`;
  this.select=this.shadowRoot.querySelector('select');this.specks=[...this.shadowRoot.querySelectorAll('i')];
  this.select.addEventListener('change',()=>{
   this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:this.counts}));
  });
 }
 connectedCallback(){this.#draw();}
 get counts(){const threshold=Number(this.select.value),passed=specks.filter(x=>x<=threshold).length;return {threshold,passed,retained:specks.length-passed};}
 #draw(){const m=this.counts;this.specks.forEach((el,i)=>el.classList.toggle('pass',specks[i]<=m.threshold));this.shadowRoot.querySelector('output').value=m.passed+' pass · '+m.retained+' retained';}
}
if(!customElements.get('kiln-speckle-sieve'))customElements.define('kiln-speckle-sieve',KilnSpeckleSieve);

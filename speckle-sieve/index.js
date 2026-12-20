const sizes=[2,4,1,6,3,5,4,1,2,7,5,3,6,2,4,5,7,1,3,2,7,4,1,5,6,3,5];
const pts=[[33,39],[38,24],[42,31],[44,50],[47,22],[50,34],[53,28],[58,25],[60,42],[63,30],[67,49],[40,43],[38,55],[43,57],[47,38],[48,62],[52,46],[53,56],[55,36],[58,54],[62,59],[64,37],[65,51],[57,65],[34,47],[44,34],[61,32]];
export class KilnSpeckleSieve extends HTMLElement {
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#432f21}
  figure{position:relative;margin:0;isolation:isolate;aspect-ratio:3/2;overflow:hidden;background:#79644c}
  figure>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  i{position:absolute;left:var(--x);top:var(--y);width:var(--s);aspect-ratio:1;transform:translate(-50%,-50%) rotate(var(--r));background:var(--chips) var(--col) var(--row)/400% 200% no-repeat;filter:drop-shadow(1px 2px 1px #3b241ca6);transition:top .32s cubic-bezier(.15,.61,.2,1),left .26s ease,transform .3s ease;pointer-events:none}
  i{clip-path:polygon(25% 28%,56% 26%,88% 47%,81% 70%,57% 91%,21% 81%,12% 62%)}
  i:nth-of-type(4n+1){clip-path:polygon(42% 28%,62% 43%,89% 48%,82% 65%,44% 88%,18% 83%,18% 66%)}
  i:nth-of-type(4n+3){clip-path:polygon(53% 27%,75% 38%,90% 65%,72% 88%,14% 76%,24% 52%)}
  i.pass{left:var(--fall-x);top:var(--fall-y);transform:translate(-50%,-50%) rotate(45deg) scale(.76)}
  .rim{clip-path:polygon(20% 53%,25% 60%,32% 68%,40% 71%,50% 72%,61% 70%,69% 64%,75% 57%,78% 49%,76% 65%,70% 76%,57% 81%,43% 82%,32% 77%,25% 68%);z-index:1}
  .reveal{z-index:2;position:absolute;right:4%;top:7%;color:#493a2b;background:#f3e6cccf;border-top:1px solid #9e8160;padding:.18rem .45rem;font:.82rem ui-monospace,monospace;letter-spacing:.03em}
  .row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.52rem;padding:.78rem 0;font:.84rem ui-monospace,monospace}
  select{min-height:44px;border:1px solid #a5977c;background:#f9ebd3;padding:.3rem .5rem;font:inherit;color:inherit}
  :focus-visible{outline:3px solid #863b25;outline-offset:2px}
  @media(prefers-reduced-motion:reduce){i{transition:none}}
  </style>
  <figure aria-hidden="true"><img alt=""><div class="reveal">SPECIMEN SIEVE</div>${sizes.map((n,i)=>{const [x,y]=pts[i];return '<i style="--x:'+x+'%;--y:'+y+'%;--s:'+(1.6+n*.72)+'%;--r:'+(i*49%120-60)+'deg;--col:'+((i%4)*100/3)+'%;--row:'+(i%8<4?0:100)+'%;--fall-x:'+(30+(i*19)%42)+'%;--fall-y:'+(87+(i*11)%10)+'%"></i>';}).join('')}<img class="rim" alt=""></figure>
  <div class="row"><label>Display mesh <select><option value="2">Fine · 2</option><option value="4">Medium · 4</option><option value="6">Coarse · 6</option></select></label><output aria-live="polite"></output></div>`;
  root.querySelectorAll('figure img').forEach(img=>{img.src=new URL('./scene.webp',import.meta.url).href;});
  this.chips=new URL('./scene-grains.webp',import.meta.url).href;
  this.select=root.querySelector('select');this.specks=[...root.querySelectorAll('i')];
  this.select.addEventListener('change',()=>{this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:this.counts}));});
 }
 connectedCallback(){this.style.setProperty('--chips','url("'+this.chips+'")');this.#draw();}
 get counts(){const threshold=Number(this.select.value),passed=sizes.filter(n=>n<=threshold).length;return {threshold,passed,retained:sizes.length-passed};}
 #draw(){const m=this.counts;this.specks.forEach((el,i)=>el.classList.toggle('pass',sizes[i]<=m.threshold));this.shadowRoot.querySelector('output').value=m.passed+' pass · '+m.retained+' retained';}
}
if(!customElements.get('kiln-speckle-sieve'))customElements.define('kiln-speckle-sieve',KilnSpeckleSieve);

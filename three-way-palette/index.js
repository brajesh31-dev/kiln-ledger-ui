const triangle=[[50,9],[9,90],[91,90]],centroid={x:50,y:63};
const colors=[[185,115,87],[207,182,130],[108,140,130]];
export class KilnThreeWayPalette extends HTMLElement {
 #weights=[1/3,1/3,1/3];
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--pigment:#a19476}
  figure{margin:0;display:grid;grid-template-columns:1fr minmax(5rem,.65fr);align-items:center;gap:.7rem;background:#beac8e;border:1px solid #8a745e;border-radius:4px;padding:clamp(.45rem,3vw,1.4rem)}
  svg{display:block;width:100%;max-height:17rem;touch-action:none;cursor:crosshair}
  .tile{aspect-ratio:1.1;background:linear-gradient(135deg,#fff6,transparent 45%),var(--pigment);border:1px solid #7b6c51;border-radius:7px;box-shadow:0 5px #6d5c46,0 11px 14px #6c564455}
  .controls{display:flex;align-items:center;flex-wrap:wrap;gap:.4rem;padding:.7rem 0;font:.78rem ui-monospace,monospace}
  button{min-height:44px;border:1px solid #9b8668;background:#f2e2c4;color:inherit;border-radius:3px;font:inherit;padding:.25rem .45rem;cursor:pointer}
  :focus-visible{outline:2px solid #863b25;outline-offset:2px}
  output{min-width:100%;min-height:1.3rem}
  </style><figure aria-hidden="true">
   <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="blend"><stop stop-color="#cfb682"/><stop offset="1" stop-color="#6c8c82"/></linearGradient><linearGradient id="slip" x2="0" y2="1"><stop stop-color="#b97357"/><stop offset="1" stop-color="#b97357" stop-opacity="0"/></linearGradient></defs>
    <path d="M50 9 9 90h82Z" fill="url(#blend)" stroke="#675541"/><path d="M50 9 9 90h82Z" fill="url(#slip)"/>
    <path d="M50 9v81M9 90l61.5-40.5M91 90 29.5 49.5" fill="none" stroke="#655743" stroke-width=".35" opacity=".5"/>
    <circle cx="${centroid.x}" cy="${centroid.y}" r="3.2" fill="#fbefda" stroke="#342b22" stroke-width="1.2"/>
   </svg><div class="tile"></div></figure>
  <div class="controls"><button type="button" data-p="0">More red slip</button><button type="button" data-p="1">More chalk</button><button type="button" data-p="2">More ash</button><button type="button" data-p="reset">Even blend</button><output aria-live="polite"></output></div>`;
  const svg=this.shadowRoot.querySelector('svg');let drag=null;
  const sample=e=>{
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
   const a=(90-p.y)/81,sum=1-a,left=(91-41*a-p.x)/82;
   this.setWeights(a,left,sum-left);
  };
  svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=e.pointerId;svg.setPointerCapture(drag);sample(e);});
  svg.addEventListener('pointermove',e=>{if(e.pointerId===drag)sample(e);});
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>svg.addEventListener(type,()=>drag=null));
  this.shadowRoot.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const p=b.dataset.p;this.setWeights(...(p==='reset'?[1,1,1]:this.#weights.map((w,i)=>w*.85+(i===Number(p) ? .15 : 0))));}));
 }
 connectedCallback(){this.#draw();}
 get weights(){return [...this.#weights];}
 setWeights(a,b,c){
  if(![a,b,c].every(Number.isFinite))return;
  const v=[a,b,c].map(w=>Math.max(0,Math.min(1,w))),total=v[0]+v[1]+v[2];
  this.#weights=total?v.map(w=>w/total):[1/3,1/3,1/3];
  this.#draw();this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:{weights:this.weights}}));
 }
 #draw(){
  const root=this.shadowRoot,dot=root.querySelector('circle'),w=this.#weights;
  const RGB=colors[0].map((_,i)=>Math.round(colors.reduce((v,c,j)=>v+c[i]*w[j],0)));
  dot.setAttribute('cx',triangle.reduce((v,p,j)=>v+p[0]*w[j],0));
  dot.setAttribute('cy',triangle.reduce((v,p,j)=>v+p[1]*w[j],0));
  this.style.setProperty('--pigment','rgb('+RGB.join(',')+')');
  const integers=w.map(x=>Math.floor(x*100));const descending=[0,1,2].sort((a,b)=>(w[b]*100-integers[b])-(w[a]*100-integers[a]));
  let deficit=100-integers.reduce((a,b)=>a+b,0);
  for(let i=0;i<deficit;i++)integers[descending[i%3]]++;
  root.querySelector('output').value=integers[0]+'% slip, '+integers[1]+'% chalk, '+integers[2]+'% ash';
 }
}
if(!customElements.get('kiln-three-way-palette'))customElements.define('kiln-three-way-palette',KilnThreeWayPalette);

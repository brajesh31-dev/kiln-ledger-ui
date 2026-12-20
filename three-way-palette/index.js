const triangle=[[49,14],[14,82],[83,82]],centroid={x:48.67,y:59.33};
const colors=[[185,115,87],[207,182,130],[108,140,130]];
export class KilnThreeWayPalette extends HTMLElement {
 #weights=[1/3,1/3,1/3];
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--pigment:#a19476}
  figure{position:relative;margin:0;isolation:isolate;aspect-ratio:3/2;overflow:hidden;background:#695243}
  figure img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  svg{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}
  path{stroke:#f0d4a2;stroke-opacity:.75;fill:none}
  .controls{display:flex;align-items:center;flex-wrap:wrap;gap:.47rem;padding:.72rem 0;font:.82rem ui-monospace,monospace}
  button{min-height:44px;border:1px solid #9b8668;background:#f2e2c4;color:inherit;border-radius:3px;font:inherit;padding:.25rem .48rem;cursor:pointer}
  :focus-visible{outline:3px solid #863b25;outline-offset:2px}
  output{min-width:100%;min-height:1.3rem}
  </style><figure aria-hidden="true"><img alt="">
   <svg viewBox="0 0 100 100" preserveAspectRatio="none">
    <path d="M49 14 14 82h69Z" stroke-width=".38"/>
    <path d="M49 14v68M14 82l52-34M83 82 31.5 48" stroke-dasharray="1 2" stroke-width=".27"/>
    <circle cx="${centroid.x}" cy="${centroid.y}" r="3.15" fill="var(--pigment)" stroke="#f5dfae" stroke-width=".65"/>
   </svg></figure>
  <div class="controls"><button type="button" data-p="0">More red slip</button><button type="button" data-p="1">More chalk</button><button type="button" data-p="2">More ash</button><button type="button" data-p="reset">Even blend</button><output aria-live="polite"></output></div>`;
  const svg=this.shadowRoot.querySelector('svg');let drag=null;this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  const sample=e=>{
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
   const a=(82-p.y)/68,sum=1-a,left=(83-34*a-p.x)/69;
   this.setWeights(a,left,sum-left);
  };
  svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={id:e.pointerId,before:this.weights};svg.setPointerCapture(drag.id);sample(e);});
  svg.addEventListener('pointermove',e=>{if(e.pointerId===drag?.id)sample(e);});
  svg.addEventListener('pointerup',e=>{if(e.pointerId!==drag?.id)return;sample(e);drag=null;this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{weights:this.weights}}));});
  for(const type of ['pointercancel','lostpointercapture'])svg.addEventListener(type,e=>{if(e.pointerId!==drag?.id)return;const {before}=drag;drag=null;this.setWeights(...before);});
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

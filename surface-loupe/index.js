export class KilnSurfaceLoupe extends HTMLElement {
 #x=50;#y=50;#gesture=null;
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--x:50%;--y:50%;color:#473224}
  .surface{position:relative;aspect-ratio:3/2;isolation:isolate;overflow:hidden;margin:0;cursor:crosshair;touch-action:none;background:#d4c1a2}
  .plate{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .lens{position:absolute;top:var(--y);left:var(--x);width:clamp(3.3rem,15vw,7.5rem);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:4px solid #74634c;box-shadow:4px 7px 8px #5b4c35aa,inset 0 0 0 1px #fff7db;overflow:hidden;pointer-events:none;background:#d6b589}
  .inside{position:absolute;max-width:none;pointer-events:none}
  .lens::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,#fff7 2%,transparent 42%);box-shadow:inset 0 0 0 2px #f5d3a080}
  .handle{position:absolute;top:var(--y);left:var(--x);margin:0;width:clamp(3.3rem,15vw,7.5rem);height:.72rem;transform:rotate(38deg) translate(calc(50% + clamp(1rem,2vw,1.9rem)),-50%);transform-origin:0 50%;background:linear-gradient(#aa8150,#6e543b,#48352b);border:1px solid #664935;border-radius:2px 5px 5px 2px;box-shadow:1px 2px 4px #3927198f;pointer-events:none}
  .controls{display:flex;justify-content:space-between;align-items:center;gap:.5rem;padding:.65rem 0;font:.82rem ui-monospace,monospace;flex-wrap:wrap}
  button{min-width:44px;min-height:44px;background:#f3e6cb;color:inherit;border:1px solid #a59277;border-radius:3px;cursor:pointer}
  button:focus-visible{outline:3px solid #863b25;outline-offset:2px}
  </style>
  <figure aria-hidden="true" class="surface"><img class="plate" alt=""><div class="handle"></div><div class="lens"><img class="inside" alt=""></div></figure>
  <div class="controls"><output aria-live="polite"></output><div role="group" aria-label="Move lens"><button type="button" data-d="-1,0" aria-label="Lens left">←</button> <button type="button" data-d="0,-1" aria-label="Lens up">↑</button> <button type="button" data-d="0,1" aria-label="Lens down">↓</button> <button type="button" data-d="1,0" aria-label="Lens right">→</button></div></div>`;
  this.surface=root.querySelector('.surface');this.lens=root.querySelector('.lens');this.inside=root.querySelector('.inside');
  const asset=new URL('./scene.webp',import.meta.url).href;root.querySelector('.plate').src=asset;this.inside.src=asset;
  this.observer=new ResizeObserver(()=>this.#draw());
  this.surface.addEventListener('pointerdown',e=>{if(e.button!==0)return;this.#gesture={id:e.pointerId,x:this.#x,y:this.#y};this.surface.setPointerCapture(e.pointerId);this.#positionAt(e);});
  this.surface.addEventListener('pointermove',e=>{if(e.pointerId===this.#gesture?.id)this.#positionAt(e);});
  this.surface.addEventListener('pointerup',e=>{if(e.pointerId!==this.#gesture?.id)return;this.#gesture=null;this.#positionAt(e);this.#signal('kiln-change');});
  for(const type of ['pointercancel','lostpointercapture'])this.surface.addEventListener(type,e=>{
   if(e.pointerId!==this.#gesture?.id)return;const {x,y}=this.#gesture;this.#gesture=null;this.moveTo(x,y);
  });
  root.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const [x,y]=b.dataset.d.split(',').map(Number);this.moveTo(this.#x+x*10,this.#y+y*10);this.#signal('kiln-change');}));
 }
 connectedCallback(){this.observer.observe(this.surface);this.#draw();}
 disconnectedCallback(){this.observer.disconnect();this.#gesture=null;}
 get position(){return {x:this.#x,y:this.#y};}
 moveTo(x,y){if(!Number.isFinite(x)||!Number.isFinite(y))return;
  this.#x=Math.max(8,Math.min(92,Math.round(x)));this.#y=Math.max(12,Math.min(88,Math.round(y)));this.#draw();this.#signal('kiln-input');
 }
 #signal(name){this.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail:this.position}));}
 #positionAt(e){const r=this.surface.getBoundingClientRect();this.moveTo(100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height);}
 #draw(){
  const {width,height}=this.surface.getBoundingClientRect(),zoom=2.2;
  this.style.setProperty('--x',this.#x+'%');this.style.setProperty('--y',this.#y+'%');
  const centerX=this.lens.clientWidth/2,centerY=this.lens.clientHeight/2;
  this.inside.style.width=width*zoom+'px';this.inside.style.height=height*zoom+'px';
  this.inside.style.left=centerX-width*zoom*this.#x/100+'px';this.inside.style.top=centerY-height*zoom*this.#y/100+'px';
  this.shadowRoot.querySelector('output').value='Lens '+this.#x+'% across, '+this.#y+'% down';
 }
}
if(!customElements.get('kiln-surface-loupe'))customElements.define('kiln-surface-loupe',KilnSurfaceLoupe);

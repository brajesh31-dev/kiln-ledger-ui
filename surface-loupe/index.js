const grain="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='52' height='37'%3E%3Cg fill='%23594c38' opacity='.44'%3E%3Cpath d='M4 7h2v2H4zm11 8h1v1h-1zm19-10h2v1h-2zm7 19h3v2h-3zm-21 8h2v2h-2z'/%3E%3C/g%3E%3Cpath d='m3 35 15-10 15 3 14-13' stroke='%23f8e4ba' stroke-opacity='.35' fill='none'/%3E%3C/svg%3E\")";
export class KilnSurfaceLoupe extends HTMLElement {
 #x=50;#y=50;
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  :host{display:block;--x:50%;--y:50%;--dx:0px;--dy:0px}*{box-sizing:border-box}
  .surface{position:relative;height:clamp(13rem,30vw,19rem);overflow:hidden;margin:0;border:1px solid #7b674e;border-radius:4px;background:${grain},linear-gradient(145deg,#e3c49c,#b9946c);cursor:crosshair;touch-action:none}
  .lens{pointer-events:none;position:absolute;top:var(--y);left:var(--x);width:clamp(3.1rem,13vw,6.5rem);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:4px solid #5f5949;box-shadow:4px 7px 8px #5b4c35aa,inset 0 0 0 1px #fff7db;overflow:hidden;background:${grain} var(--dx) var(--dy)/104px 74px,#dec59b}
  .lens::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,#fff7,transparent 51%)}
  .controls{display:flex;justify-content:space-between;align-items:center;gap:.5rem;padding:.65rem 0;font:.8rem ui-monospace,monospace;flex-wrap:wrap}
  button{min-width:44px;min-height:44px;background:#f3e6cb;color:inherit;border:1px solid #a59277;border-radius:3px;cursor:pointer}
  button:focus-visible{outline:2px solid #863b25;outline-offset:2px}
  </style><figure aria-hidden="true" class="surface"><div class="lens"></div></figure>
  <div class="controls"><output aria-live="polite"></output><div role="group" aria-label="Move lens"><button type="button" data-d="-1,0" aria-label="Lens left">←</button> <button type="button" data-d="0,-1" aria-label="Lens up">↑</button> <button type="button" data-d="0,1" aria-label="Lens down">↓</button> <button type="button" data-d="1,0" aria-label="Lens right">→</button></div></div>`;
  const surface=this.shadowRoot.querySelector('.surface');let finger=null;
  function inbound(el,event){const r=el.getBoundingClientRect();return [100*(event.clientX-r.left)/r.width,100*(event.clientY-r.top)/r.height];}
  surface.addEventListener('pointerdown',e=>{if(e.button!==0)return;finger=e.pointerId;surface.setPointerCapture(finger);this.moveTo(...inbound(surface,e));});
  surface.addEventListener('pointermove',e=>{if(e.pointerId===finger)this.moveTo(...inbound(surface,e));});
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>surface.addEventListener(type,()=>finger=null));
  this.shadowRoot.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const [x,y]=b.dataset.d.split(',').map(Number);this.moveTo(this.#x+x*10,this.#y+y*10);}));
 }
 connectedCallback(){this.#draw();}
 get position(){return {x:this.#x,y:this.#y};}
 moveTo(x,y){if(!Number.isFinite(x)||!Number.isFinite(y))return;
  this.#x=Math.max(8,Math.min(92,Math.round(x)));this.#y=Math.max(12,Math.min(88,Math.round(y)));this.#draw();
  this.dispatchEvent(new CustomEvent('kiln-input',{bubbles:true,composed:true,detail:this.position}));
 }
 #draw(){this.style.setProperty('--x',this.#x+'%');this.style.setProperty('--y',this.#y+'%');this.style.setProperty('--dx',-2*this.#x+'px');this.style.setProperty('--dy',-2*this.#y+'px');this.shadowRoot.querySelector('output').value='Lens '+this.#x+'% across, '+this.#y+'% down';}
}
if(!customElements.get('kiln-surface-loupe'))customElements.define('kiln-surface-loupe',KilnSurfaceLoupe);

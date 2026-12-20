const art=name=>new URL(name,import.meta.url).href;
const clamp=(n,min,max)=>Math.round(Math.min(max,Math.max(min,n)));
export class KilnSizeNest extends HTMLElement{
 #drag=null;
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#3a2a22}
  figure{position:relative;isolation:isolate;aspect-ratio:3/2;margin:0;background:#b09a7f;overflow:hidden}
  .sheet{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .bed{position:absolute;inset:15% 12%;display:grid;place-items:center}
  .recess,.piece{position:absolute;display:block;text-align:center;aspect-ratio:2.1;transform-origin:center}
  .recess{width:62%;border:1px dashed #65422e;background:#46301718;box-shadow:inset 0 0 0 2px #ffffdd70;border-radius:4px;pointer-events:none}
  .piece{width:47%;touch-action:none;cursor:ew-resize;filter:drop-shadow(1px 4px 3px #39382f76)}
  .piece img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none}
  .piece::before,.piece::after{content:'';position:absolute;top:20%;height:60%;width:2px;background:#e8ddaf;box-shadow:0 0 0 1px #31282080;z-index:1}
  .piece::before{left:4%}.piece::after{right:4%}.piece.wide{filter:drop-shadow(0 0 2px #a14530) drop-shadow(2px 3px 2px #47342a9a)}
  .guide{position:absolute;left:50%;top:50%;width:100%;height:1px;transform:translate(-50%,-50%);background:#77593b55;pointer-events:none}
  .read{font:.72rem ui-monospace,monospace;position:absolute;bottom:6%;right:12%;color:#523521;background:#f6ead1cc;padding:.15rem .3rem;pointer-events:none}
  .row{padding:.65rem 0;display:flex;flex-wrap:wrap;gap:.4rem .7rem;font:.81rem ui-monospace,monospace}
  label{display:flex;flex:1 1 12rem;align-items:center;gap:.45rem}input{width:100%;min-width:4.5rem;min-height:44px;accent-color:#8e5a42}
  output{font:.81rem ui-monospace,monospace}:focus-visible{outline:2px solid #8f4531;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><img class="sheet" alt=""><div class="bed"><div class="guide"></div><div class="recess"></div><div class="piece"><img alt=""></div></div><span class="read"></span></figure>
  <div class="row"><label>Recess width <input class="r" type="range" min="30" max="85" value="62"></label><label>Piece width <input class="w" type="range" min="15" max="95" value="47"></label></div><output aria-live="polite"></output>`;
  const q=s=>this.shadowRoot.querySelector(s);this.bed=q('.bed');this.outer=q('.recess');this.piece=q('.piece');this.r=q('.r');this.w=q('.w');this.read=q('.read');this.out=q('output');
  q('.sheet').src=art('./scene.webp');q('.piece img').src=art('./scene-piece.webp');
  for(const f of [this.r,this.w])f.addEventListener('input',()=>{this.#draw();this.#emit();});
  this.piece.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary||this.#drag)return;const a=this.bed.getBoundingClientRect();this.#drag={id:e.pointerId,x:e.clientX,direction:e.clientX<a.left+a.width/2?-1:1,width:a.width,old:this.w.valueAsNumber};this.piece.setPointerCapture(e.pointerId);});
  this.piece.addEventListener('pointermove',e=>{const d=this.#drag;if(e.pointerId!==d?.id)return;this.w.value=String(clamp(d.old+200*d.direction*(e.clientX-d.x)/d.width,Number(this.w.min),Number(this.w.max)));this.#draw();});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])this.piece.addEventListener(type,e=>{if(e.pointerId!==this.#drag?.id)return;const old=this.#drag.old;this.#drag=null;if(type==='pointerup')this.#emit();else{this.w.value=String(old);this.#draw();}});
 }
 connectedCallback(){this.#draw();}
 get fit(){const recess=this.r.valueAsNumber,piece=this.w.valueAsNumber;return {recess,piece,clearance:recess-piece};}
 #emit(){this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:this.fit}));}
 #draw(){const {recess,piece,clearance}=this.fit;this.outer.style.width=recess+'%';this.piece.style.width=piece+'%';this.piece.classList.toggle('wide',clearance<0);this.read.textContent=piece+' / '+recess+' mm';this.out.value=clearance===0?'Flush fit':clearance>0?clearance+' mm total clearance':-clearance+' mm too wide';}
}
if(!customElements.get('kiln-size-nest'))customElements.define('kiln-size-nest',KilnSizeNest);

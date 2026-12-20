const url=name=>new URL(name,import.meta.url).href;
const code=n=>'K-'+String(n).padStart(3,'0');
export class KilnBatchStamp extends HTMLElement{
 #committed=[];#undo=null;#generation=0;#motion=null;#pressing=false;
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#3c281c}
  figure{position:relative;isolation:isolate;aspect-ratio:3/2;margin:0;background:#816451;overflow:hidden}
  .bench{position:absolute;width:100%;height:100%;inset:0;object-fit:cover;pointer-events:none}
  .sheet{position:absolute;inset:27% 17% 20%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));align-items:center;justify-items:center;cursor:pointer;touch-action:manipulation}
  .ink{color:#743e34;font:700 clamp(.55rem,2.4vw,1.28rem) ui-monospace,monospace;white-space:nowrap;opacity:.45;mix-blend-mode:multiply;transform:rotate(-1.3deg);pointer-events:none}
  .ink.set{color:#602a20;opacity:.98;text-shadow:0 .25px #752d22}.ink:nth-child(3n+2){transform:rotate(.9deg)}
  .strike{position:absolute;left:90%;top:32%;width:14%;height:32%;object-fit:contain;transform:translate(-50%,-91%) rotate(15deg);filter:drop-shadow(4px 9px 3px #24180c87);z-index:2;pointer-events:none}
  .form,.acts{display:flex;flex-wrap:wrap;align-items:center;gap:.38rem .7rem;padding:.55rem 0;font:.8rem ui-monospace,monospace}.acts{padding-top:0}
  label{display:flex;align-items:center;gap:.25rem}button,input{min-height:44px;font:inherit;color:inherit}
  input{width:6.25ch;padding:.3rem;background:#fffaed;border:1px solid #a99578;border-radius:3px}
  button{padding:.42rem .65rem;border:1px solid #a99578;background:#f6e7cd;border-radius:3px;cursor:pointer}button:disabled{opacity:.5;cursor:default}.press{color:#fff2db;background:#604025;border-color:#604025}
  :focus-visible{outline:2px solid #934b34;outline-offset:2px}
  output{font:.8rem ui-monospace,monospace}
  </style>
  <figure aria-label="Ink trial">
    <img class="bench" alt="">
    <div class="sheet" role="list" aria-label="Paper proof"></div>
    <img class="strike" alt="">
  </figure>
  <div class="form">
    <label>First identifier <input class="begin" type="number" min="1" max="999" value="31"></label>
    <label>Number of stamps <input class="count" type="number" min="1" max="9" value="4"></label>
  </div>
  <div class="acts"><button type="button" class="press">Press batch</button><button type="button" class="undo" disabled>Undo impression</button><output aria-live="polite"></output></div>`;
  const q=s=>this.shadowRoot.querySelector(s);this.field=q('.sheet');this.head=q('.strike');
  q('.bench').src=url('./scene.webp');this.head.src=url('./scene-head.webp');
  this.press=q('.press');this.undo=q('.undo');this.first=q('.begin');this.total=q('.count');this.out=q('output');
  this.press.addEventListener('click',()=>this.#ink());
  this.field.addEventListener('click',()=>this.#ink());
  for(const input of [this.first,this.total])input.addEventListener('input',()=>{this.#stop();this.#draw();this.#send();});
  this.undo.addEventListener('click',()=>{if(this.#undo===null)return;this.#stop();this.#committed=this.#undo;this.#undo=null;this.#draw('Last impression removed.');this.#send();});
 }
 connectedCallback(){this.#draw();}
 disconnectedCallback(){this.#stop();}
 get identifiers(){const a=this.first.valueAsNumber,v=this.total.valueAsNumber;if(!Number.isFinite(a)||!Number.isFinite(v))return [];const f=Math.max(1,Math.min(999,Math.round(a))),n=Math.max(1,Math.min(9,1000-f,Math.round(v)));return Array.from({length:n},(_,i)=>code(f+i));}
 #stop(){this.#generation++;this.#motion?.cancel();this.#motion=null;if(this.#pressing){this.#committed=[...(this.#undo??[])];this.#undo=null;this.#pressing=false;}}
 #draw(message){const ids=this.identifiers;this.field.innerHTML=ids.map(t=>`<span class="ink ${this.#committed.includes(t)?'set':''}" role="listitem">${t}</span>`).join('');this.press.disabled=!ids.length;this.undo.disabled=this.#undo===null;this.out.value=message??(ids.length?ids.length+' in proof':'Enter both numbers');}
 #send(){this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{identifiers:this.identifiers,impressions:[...this.#committed]}}));}
 async #ink(){
  const ids=this.identifiers;if(!ids.length||this.press.disabled)return;
  this.#stop();const gen=this.#generation,old=[...this.#committed],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.#undo=old;this.#committed=[];this.#draw();
  this.press.disabled=true;this.undo.disabled=true;this.#pressing=true;
  try{
   for(const [i,t] of ids.entries()){
    if(!reduced){
     const f=this.field.parentElement.getBoundingClientRect(),cell=this.field.children[i].getBoundingClientRect();
     const x=(cell.left+cell.width/2-f.left)-f.width*.90,y=(cell.top+cell.height*.6-f.top)-f.height*.32;
     const down=`translate(calc(-50% + ${x}px),calc(-91% + ${y}px)) rotate(0deg)`;
     const lift=`translate(calc(-50% + ${x}px),calc(-105% + ${y}px)) rotate(-2deg)`;
     const from=getComputedStyle(this.head).transform;this.#motion?.cancel();
     this.#motion=this.head.animate([{transform:from},{transform:lift,offset:.72},{transform:down}],{duration:i===0?260:110,fill:'forwards',easing:'cubic-bezier(.21,.77,.29,1)'});
     await this.#motion.finished;if(gen!==this.#generation)return;
    }
    this.#committed.push(t);this.field.children[i]?.classList.add('set');
   }
   if(!reduced&&this.#motion){const last=getComputedStyle(this.head).transform;this.#motion.cancel();this.#motion=this.head.animate([{transform:last},{transform:'translate(-50%,-91%) rotate(15deg)'}],{duration:230,easing:'cubic-bezier(.2,.76,.27,1)'});await this.#motion.finished;}
   if(gen!==this.#generation)return;
   this.#pressing=false;this.#draw(ids.length===1?'One impression set.':ids.length+' impressions set.');this.#send();
  }catch{if(gen===this.#generation){this.#stop();this.#draw('Impression cancelled.');}}
 }
}
if(!customElements.get('kiln-batch-stamp'))customElements.define('kiln-batch-stamp',KilnBatchStamp);

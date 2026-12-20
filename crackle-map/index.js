const W=5,H=4,N=W*H;
export class KilnCrackleMap extends HTMLElement {
 #chosen=new Set([3,8,9,13,15]);
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  figure{position:relative;margin:0;isolation:isolate;aspect-ratio:3/2;background:#be9a78}
  img{display:block;width:100%;height:100%;object-fit:cover;position:absolute;inset:0;pointer-events:none}
  .plate{position:absolute;inset:8% 8.4% 9% 8%;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));gap:0;touch-action:manipulation}
  .cell{appearance:none;position:relative;min-height:36px;min-width:0;border:1px solid #75493737;border-radius:1px;background:transparent;color:#633b2c;cursor:pointer;padding:0;font:.81rem ui-monospace,monospace}
  .cell span{position:absolute;top:2px;left:3px;padding:0 .15rem;background:#f0d2a871;border-radius:2px;z-index:1}
  .cell svg{display:none;position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply}
  .cell[aria-pressed=true]{background:color-mix(in srgb,var(--group,#ddc38e) 30%,#8c4d2420);color:#34291d}.cell[aria-pressed=true] svg{display:block}
  @media(max-width:420px){.cell{min-height:0}}
  .bar{display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap;padding:.7rem 0;font:.79rem ui-monospace,monospace}
  .clear{min-height:44px;background:#f8ebd2;border:1px solid #a69479;border-radius:3px;color:inherit;font:inherit;cursor:pointer;padding:.4rem .65rem}
  :focus-visible{outline:2px solid #863b25;outline-offset:2px}
  </style>
  <figure><img alt="Clay lattice marked for crack inspection"><div class="plate" role="group" aria-label="Adjacent cracked cells">${Array.from({length:N},(_,i)=>`<button class="cell" type="button" aria-label="Cell ${i+1}"><span>${i+1}</span><svg viewBox="0 0 40 36" aria-hidden="true"><path fill="none" stroke="#563b31" d="M0 17 15 16 22 13 40 22M20 0 19 9 22 13 17 26 23 36M17 26 4 33"/></svg></button>`).join('')}</div></figure>
  <div class="bar"><output aria-live="polite"></output><button type="button" class="clear">Clear map</button></div>`;
  this.cells=[...this.shadowRoot.querySelectorAll('.cell')];
  this.shadowRoot.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  this.cells.forEach((b,i)=>b.addEventListener('click',()=>{if(this.#chosen.has(i))this.#chosen.delete(i);else this.#chosen.add(i);this.#notify();}));
  this.shadowRoot.querySelector('.clear').addEventListener('click',()=>{this.#chosen.clear();this.#notify();});
 }
 connectedCallback(){this.#draw();}
 get groups(){
  let rest=new Set([...this.#chosen].sort((a,b)=>a-b)), groups=[];
  while(rest.size){
   let a=rest.values().next().value;rest.delete(a);const group=[a];
   for(let i=0;i<group.length;i++){
    const k=group[i];for(const x of [k-W,k+W,k%W?k-1:-1,k%W===W-1?-1:k+1])if(rest.delete(x))group.push(x);
   }
   groups.push(group.map(x=>x+1).sort((a,b)=>a-b));
  }
  return groups;
 }
 #notify(){this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{groups:this.groups}}));}
 #draw(){const colors=['#c8a67d','#aeac8c','#d8ae98','#bab4a0'],g=this.groups;
  this.cells.forEach((b,i)=>{const j=g.findIndex(group=>group.includes(i+1));b.setAttribute('aria-pressed',String(j>=0));b.style.setProperty('--group',j>=0?colors[j%colors.length]:'');});
  this.shadowRoot.querySelector('output').value=this.#chosen.size+' marked · '+g.length+' connected '+(g.length===1?'group':'groups');
 }
}
if(!customElements.get('kiln-crackle-map'))customElements.define('kiln-crackle-map',KilnCrackleMap);

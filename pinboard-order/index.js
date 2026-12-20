const samples=[
 ['Biscuit','#d5b08b'],
 ['River ash','#799a8d'],
 ['Red slip','#ac6454'],
 ['Blue-grey','#778b9b']
];
export class KilnPinboardOrder extends HTMLElement {
 #items=[0,1,2,3];
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  ol{margin:0;list-style:none;display:grid;gap:.5rem;background:#85725d;padding:clamp(.5rem,3vw,1.2rem);border-radius:4px;border:1px solid #5b4938;}
  li{display:grid;grid-template-columns:1.5rem 1.9rem minmax(4ch,1fr) auto auto;align-items:center;gap:.48rem;padding:.35rem;background:#eadbc2;box-shadow:0 3px 2px #4f423384;border-radius:3px;min-width:0}
  .id{font:.72rem ui-monospace,monospace}
  .clay{aspect-ratio:1;border:1px solid #6d5b4d;border-radius:4px;background:linear-gradient(140deg,#ffffff72,transparent 60%),var(--tone)}
  .arrow{display:grid;place-items:center;width:44px;min-height:44px;background:#f7ebd6;border:1px solid #a59173;border-radius:3px;font:inherit;color:#443529;cursor:pointer}
  .arrow[aria-disabled=true]{opacity:.35;cursor:default}
  .arrow:focus-visible{outline:2px solid #743f28;outline-offset:2px}
  output{display:block;padding:.4rem 0;font:.8rem/1.4 ui-monospace,monospace;min-height:2.3rem}
  </style>
  <ol aria-label="Swatch order"></ol><output aria-live="polite"></output>`;
  this.list=this.shadowRoot.querySelector('ol');this.out=this.shadowRoot.querySelector('output');
  this.list.addEventListener('click',e=>{
   const control=e.target.closest('button');if(!control||control.getAttribute('aria-disabled')==='true')return;
   let id=Number(control.closest('li').dataset.id), step=Number(control.dataset.step),i=this.#items.indexOf(id),dest=i+step;
   if(dest<0||dest>=this.#items.length)return;
   [this.#items[i],this.#items[dest]]=[this.#items[dest],this.#items[i]];
   this.#draw();this.list.querySelector('li[data-id="'+id+'"] button[data-step="'+step+'"]').focus();
   this.out.value=samples[id][0]+' moved to position '+(dest+1)+' of '+this.#items.length;
   this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{order:this.order}}));
  });
 }
 connectedCallback(){this.#draw();}
 get order(){return this.#items.map(id=>samples[id][0]);}
 #draw(){this.list.innerHTML=this.#items.map((id,i)=>{
  const [name,tone]=samples[id];return `<li data-id="${id}"><span class="id">${i+1}</span><span class="clay" aria-hidden="true" style="--tone:${tone}"></span><span>${name}</span><button type="button" class="arrow" data-step="-1" aria-disabled="${i===0}" aria-label="Move ${name} up">↑</button><button type="button" class="arrow" data-step="1" aria-disabled="${i===this.#items.length-1}" aria-label="Move ${name} down">↓</button></li>`;
 }).join('');}
}
if(!customElements.get('kiln-pinboard-order'))customElements.define('kiln-pinboard-order',KilnPinboardOrder);

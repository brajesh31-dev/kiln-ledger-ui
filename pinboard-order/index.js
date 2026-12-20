const pieces=[['Biscuit',0],['River ash',100],['Red slip',50],['Blue-grey',100]];
export class KilnPinboardOrder extends HTMLElement {
 #items=[0,1,2,3];
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
    <style>
    *{box-sizing:border-box}:host{display:block;color:#32251b}
    figure{margin:0;position:relative;isolation:isolate;aspect-ratio:3/2;background:#6b4230}
    figure>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
    ol{position:absolute;inset:0;list-style:none;padding:0;margin:0;pointer-events:none}
    li{position:absolute;top:var(--top);left:13.5%;right:11%;width:auto;height:17.2%;display:grid;grid-template-columns:minmax(2.5rem,.65fr) minmax(0,1fr) auto auto;align-items:center;gap:.34rem;padding:.18rem .36rem;min-width:0;border-radius:3px;background:linear-gradient(120deg,#f8ebcf,#d3b18a);border:1px solid #a38465;box-shadow:2px 4px 5px #281911b5;pointer-events:auto}
    .clay{height:75%;background:var(--samples) center var(--sample)/100% 310% no-repeat;border:1px solid #735740;border-radius:2px}
    li[data-id="3"] .clay{filter:saturate(.55) hue-rotate(52deg)}
    .name{font:clamp(.84rem,2.4vw,1.22rem)/1.05 Georgia,serif;min-width:0;overflow-wrap:anywhere}
    button{min-height:44px;min-width:44px;color:#432d20;cursor:pointer;background:#f1debb;border:1px solid #9e8262;border-radius:3px;font:1rem ui-monospace,monospace}
    button[aria-disabled=true]{opacity:.45;cursor:default}
    :focus-visible{outline:2px solid #713724;outline-offset:1px}
    output{display:block;padding:.5rem 0;font:.83rem ui-monospace,monospace;min-height:1.7rem}
    @media(max-width:480px){li{height:20%;gap:.15rem;top:calc(var(--top) - 1.5%);padding:.1rem .2rem}.clay{height:71%}button{min-width:44px;min-height:44px}}
    </style><figure><img alt="Four old brass rails on red cork"><ol aria-label="Swatch order"></ol></figure><output aria-live="polite"></output>`;
  root.querySelector('img').src=new URL('./scene.webp',import.meta.url).href;
  this.samples=new URL('./scene-chips.webp',import.meta.url).href;
  this.list=root.querySelector('ol');this.out=root.querySelector('output');
  this.nodes=pieces.map(([name,position],i)=>{
   const node=document.createElement('li');node.dataset.id=String(i);
   node.innerHTML=`<div class="clay" aria-hidden="true" style="--sample:${position}%"></div><span class="name">${name}</span><button type="button" data-step="-1" aria-label="Move ${name} up">↑</button><button type="button" data-step="1" aria-label="Move ${name} down">↓</button>`;
   return node;
  });
  this.list.addEventListener('click',e=>{
   const button=e.target.closest('button');if(!button||button.getAttribute('aria-disabled')==='true')return;
   const id=Number(button.closest('li').dataset.id),step=Number(button.dataset.step),i=this.#items.indexOf(id),target=i+step;
   if(target<0||target>=this.#items.length)return;
   const old=new Map(this.nodes.map(n=>[n,n.getBoundingClientRect()]));
   [this.#items[i],this.#items[target]]=[this.#items[target],this.#items[i]];
   this.#render();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const node of this.nodes){
    const delta=old.get(node).top-node.getBoundingClientRect().top;
    if(Math.abs(delta)<1)continue;
    node.getAnimations().forEach(a=>a.cancel());node.animate([{transform:'translateY('+delta+'px) rotate(-1deg)'},{transform:'translateY(0) rotate(0deg)'}],{duration:320,easing:'cubic-bezier(.18,.75,.23,1.06)'});
   }
   button.focus();this.out.value=pieces[id][0]+' moved to position '+(target+1)+' of '+this.#items.length;
   this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{order:this.order}}));
  });
 }
 connectedCallback(){this.style.setProperty('--samples','url("'+this.samples+'")');this.#render();}
 get order(){return this.#items.map(i=>pieces[i][0]);}
 #render(){this.#items.forEach((idx,i)=>{const node=this.nodes[idx];
  node.style.setProperty('--top',(9.8+i*19.6)+'%');
  node.querySelector('[data-step="-1"]').setAttribute('aria-disabled',String(i===0));
  node.querySelector('[data-step="1"]').setAttribute('aria-disabled',String(i===this.#items.length-1));this.list.append(node);
 });}
}
if(!customElements.get('kiln-pinboard-order'))customElements.define('kiln-pinboard-order',KilnPinboardOrder);

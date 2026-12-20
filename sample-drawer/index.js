const entries=[['01','Chalk','Linear scoring',10.3,25.8,13.8,0],['02','Iron slip','Comb marks',37.1,24.9,49.3,50],['03','Sea ash','Pressed circles',62.7,25,83.7,100]];
export class KilnSampleDrawer extends HTMLElement {
 static observedAttributes=['selected'];
 constructor(){
  super();const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;color:#37261a}
  .cabinet{position:relative;aspect-ratio:3/2;isolation:isolate;background:#e6d5bd}
  .cabinet>img{position:absolute;width:100%;height:100%;object-fit:cover;pointer-events:none}
  details{position:absolute;left:6.5%;right:6.8%;top:var(--top);height:var(--h);overflow:hidden}
  summary{position:absolute;inset:0;list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:flex-start;font:.85rem ui-monospace,monospace;padding:0 1rem;color:#fff4d9;z-index:3}
  summary::-webkit-details-marker{display:none}
  summary span{font:.85rem Georgia,serif;text-shadow:1px 1px 2px #1c110a;background:#301d139e;padding:.28rem .4rem;border-radius:2px;line-height:1.2}
  summary small{display:block;font:.81rem ui-monospace,monospace;color:#ffdeb1}
  .tray{position:absolute;inset:0;background:var(--specimens) center var(--swatch)/100% 300% no-repeat,#28211a;box-shadow:inset 0 -14px 13px #1f1309ad}
  .face{position:absolute;inset:0;background:var(--wood) 50% var(--wood-y)/115.35% 388% no-repeat,#724a2d;transform-origin:bottom;pointer-events:none}
  details[open] .face{animation:withdraw .38s cubic-bezier(.12,.72,.26,1.04) both;transform:translateY(72%) scaleY(.58)}
  details[open] summary span{align-self:end;margin-bottom:.45rem}
  :focus-visible{outline:3px solid #f6cb85;outline-offset:-5px}
  output{display:block;font:.84rem/1.3 ui-monospace,monospace;min-height:1.6rem;padding:.6rem 0}
  @keyframes withdraw{from{transform:translateY(0) scaleY(1)}60%{transform:translateY(75%) scaleY(.54)}to{transform:translateY(72%) scaleY(.58)}}
  @media(prefers-reduced-motion:reduce){details[open] .face{animation:none}}
  </style>
  <div class="cabinet"><img alt="Walnut cabinet with three brass specimen pulls">
  ${entries.map(([id,n,d,top,h,y,sw])=>`<details style="--top:${top}%;--h:${h}%;--wood-y:${y}%;--swatch:${sw}%"><summary><span><small>${id}</small>${n}</span></summary><div aria-hidden="true" class="tray" title="${d}"><div class="face"></div></div></details>`).join('')}
  </div><output aria-live="polite">All drawers closed</output>`;
  const wood=new URL('./scene.webp',import.meta.url).href,specimens=new URL('./scene-samples.webp',import.meta.url).href;
  root.querySelector('img').src=wood;this.drawers=[...root.querySelectorAll('details')];
  this.drawers.forEach((d,i)=>d.querySelector('summary').addEventListener('click',e=>{e.preventDefault();this.selected=d.open?'':entries[i][0];this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{selected:this.selected}}));}));
  this.art={wood,specimens};
 }
 get selected(){const n=this.getAttribute('selected');return entries.some(p=>p[0]===n)?n:'';}
 set selected(v){if(v)this.setAttribute('selected',v);else this.removeAttribute('selected');}
 connectedCallback(){this.style.setProperty('--wood','url("'+this.art.wood+'")');this.style.setProperty('--specimens','url("'+this.art.specimens+'")');this.#draw();}
 attributeChangedCallback(){this.#draw();}
 #draw(){const t=this.selected,e=entries.find(p=>p[0]===t);this.drawers.forEach((d,i)=>{d.open=entries[i][0]===t;});this.shadowRoot.querySelector('output').value=e?e[1]+' · '+e[2]:'All drawers closed';}
}
if(!customElements.get('kiln-sample-drawer'))customElements.define('kiln-sample-drawer',KilnSampleDrawer);

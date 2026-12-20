const pieces=[
 ['01','Chalk','#d3c1a7','Linear scoring'],
 ['02','Iron slip','#ad6452','Comb marks'],
 ['03','Sea ash','#76918b','Pressed circles']
];
export class KilnSampleDrawer extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block}
  .cabinet{margin:0;padding:clamp(.65rem,3vw,1.4rem);background:#ad8564;border:1px solid #684b3d;border-radius:4px;box-shadow:inset 0 0 21px #73543a71;display:grid;gap:.55rem}
  details{position:relative;background:#d3ad83;border:1px solid #6b4e38;box-shadow:1px 3px #79583f;color:#2c241e}
  summary{display:grid;grid-template-columns:3ch 1fr auto;gap:.75rem;padding:.55rem .75rem;align-items:center;min-height:3.15rem;cursor:pointer;font-size:1.12rem;list-style:none;background:repeating-linear-gradient(0deg,#fff2 0 1px,transparent 1px 8px),#dfbc94;}
  summary::-webkit-details-marker{display:none}small{font:.72rem ui-monospace,monospace}
  summary::after{content:'';width:2.6rem;height:.54rem;border:1px solid #4a3826;border-radius:6px;background:linear-gradient(#a98862,#453321);box-shadow:0 2px 2px #4d351e88}
  details[open] summary::after{background:linear-gradient(#4a3526,#9e7d56)}
  .tray{background:#46352c;padding:.9rem;display:flex;align-items:center;gap:1rem;color:#f5e7ce;transform-origin:top}
  details[open] .tray{animation:slide 340ms cubic-bezier(.15,.79,.3,1.01)}
  .clay{display:grid;place-items:center;width:clamp(4rem,22vw,8rem);height:3.2rem;flex:none;background:linear-gradient(148deg,#fff6,transparent 58%),var(--tone);border-radius:6px;box-shadow:0 4px #251f1a;font-size:1.6rem;color:#30261f80;letter-spacing:.14em}
  p{margin:0}.tray span{display:block;font-size:.75rem;font-family:ui-monospace,monospace}
  :focus-visible{outline:2px solid #842e1d;outline-offset:-3px}
  @keyframes slide{from{transform:translateY(-9px) scaleY(.8);opacity:.4}to{transform:translateY(0) scaleY(1);opacity:1}}
  @media(prefers-reduced-motion:reduce){details[open] .tray{animation:none}}
  </style>
  <div class="cabinet">${pieces.map(([id,name,tone,marks],i)=>`<details><summary><small>${id}</small>${name}</summary><div class="tray"><div class="clay" style="--tone:${tone}" aria-hidden="true">${['≡','⌇⌇','◌◌'][i]}</div><p>${marks}<span>PORCELAIN SPECIMEN ${id}</span></p></div></details>`).join('')}</div>`;
  this.drawers=[...this.shadowRoot.querySelectorAll('details')];
  this.drawers.forEach((d,i)=>d.querySelector('summary').addEventListener('click',e=>{
   e.preventDefault();this.selected=d.open?'':pieces[i][0];
   this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:{selected:this.selected}}));
  }));
 }
 static observedAttributes=['selected'];
 get selected(){const n=this.getAttribute('selected');return pieces.some(p=>p[0]===n)?n:'';}
 set selected(v){if(v)this.setAttribute('selected',v);else this.removeAttribute('selected');}
 connectedCallback(){this.#draw();}
 attributeChangedCallback(){this.#draw();}
 #draw(){this.drawers.forEach((d,i)=>{d.open=pieces[i][0]===this.selected;});}
}
if(!customElements.get('kiln-sample-drawer'))customElements.define('kiln-sample-drawer',KilnSampleDrawer);

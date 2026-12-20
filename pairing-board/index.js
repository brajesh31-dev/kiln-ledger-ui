const mount=(host)=>{
const root=host.shadowRoot, q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)], out=q('output');
const art=q('.bench img');art.src=new URL('./scene.webp',import.meta.url).href;
const show=v=>{if(out)out.value=String(v);};
const emit=detail=>host.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail}));
const on=(selector,event,fn)=>q(selector).addEventListener(event,fn);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));

host.style.setProperty('--chips','url("'+new URL('./scene-chips.webp',import.meta.url).href+'")');
const animateChip=(from,to,key)=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!from.animate)return;
 const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
 if(!a.width||!b.width)return;
 const flight=document.createElement('i');flight.className='floater';flight.dataset.k=key;
 Object.assign(flight.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});
 root.append(flight);to.classList.add('landing');
 const m=flight.animate([{transform:'none'},{transform:'translate('+(b.left+(b.width-a.width)/2-a.left)+'px,'+(b.top+(b.height-a.height)/2-a.top)+'px) rotate(-3deg)'},{transform:'translate('+(b.left+(b.width-a.width)/2-a.left)+'px,'+(b.top+(b.height-a.height)/2-a.top)+'px)'}],{duration:360,easing:'cubic-bezier(.19,.75,.29,1)'});
 const release=()=>{flight.remove();to.classList.remove('landing');};m.onfinish=release;m.oncancel=release;
};
const shapes=[['crescent','◒'],['circle','●'],['triangle','▲']],matched=new Set();let selected='';
q('.chips').innerHTML=shapes.map(([s,g])=>'<button data-s="'+s+'" aria-label="Select '+s+' chip">'+g+'</button>').join('');
q('.sockets').innerHTML=[shapes[1],shapes[2],shapes[0]].map(([s,g])=>'<button data-t="'+s+'" aria-label="Match '+s+' outline">'+g+'</button>').join('');
const paint=(msg='')=>{qa('[data-s]').forEach(b=>{b.disabled=matched.has(b.dataset.s);b.setAttribute('aria-pressed',String(b.dataset.s===selected));});qa('[data-t]').forEach(b=>{b.disabled=matched.has(b.dataset.t);b.classList.toggle('matched',b.disabled);});show((msg?msg+' ':'')+matched.size+' of 3 matched');};
on('.chips','click',e=>{const b=e.target.closest('button');if(!b)return;selected=b.dataset.s;paint('Selected '+selected+'.');});on('.sockets','click',e=>{const b=e.target.closest('button');if(!b)return;if(selected!==b.dataset.t){paint(selected?'Outline does not match.':'Choose a chip first.');return;}const key=selected,source=q('[data-s="'+key+'"]');matched.add(key);selected='';paint('Placed.');animateChip(source,b,key);const next=q('.chips button:not(:disabled)')||q('.clear');next.focus();emit({matches:[...matched]});});on('.clear','click',()=>{matched.clear();selected='';paint();emit({matches:[]});});paint();

};
class Instrument extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML="<style>.chips button[aria-pressed=true]{outline:2px solid #f2cda1;background:#ba8a67}.sockets button{background:#64513f;color:#ecdbbb;border-style:dashed}.sockets button.matched{background:#c5a17e;color:#38291d;opacity:1}.chips button,.sockets button{font-size:1.45rem;min-height:3.5rem}*{box-sizing:border-box}:host{display:block;color:#33271f}button,input,select{font:.82rem ui-monospace,monospace;color:inherit;min-height:44px;max-width:100%;accent-color:#89583c}:focus-visible{outline:2px solid #8b452d;outline-offset:2px}.controls{display:flex;gap:.5rem;padding:.65rem 0;flex-wrap:wrap}.controls label{display:flex;align-items:center;gap:.4rem;font:.8rem ui-monospace,monospace}.controls input{flex:1;min-width:4.5rem}output{display:block;padding:.3rem 0;font:.8rem ui-monospace,monospace}.bench{position:relative;margin:0;isolation:isolate;overflow:hidden}.bench>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}@media(prefers-reduced-motion:reduce){*{transition:none!important}}.bench{aspect-ratio:3/2}.bench .sockets{position:absolute;inset:23% 7% 18%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5%}.chips{display:flex;align-items:center;justify-content:center;gap:6%;padding:.6rem 0}.chips button,.sockets button{display:grid;place-items:center;position:relative;font:1.6rem Georgia,serif;cursor:pointer;border-radius:3px}.chips button{background:#f5e8cf;border:1px solid #ad906f;width:24%;max-width:10rem;min-height:62px}.chips button[aria-pressed=true]{outline:2px solid #8d4b33;outline-offset:2px;transform:translateY(-3px)}.chips button:disabled{opacity:.2}.sockets button{color:#624d39;background:#e6cf9a34;border:1px dashed #79654b}.sockets button.matched{color:transparent;border-color:transparent;background:transparent}.chips button::before,.sockets button.matched::before,.floater::before{content:'';position:absolute;top:50%;left:50%;width:75%;max-width:5rem;aspect-ratio:1;transform:translate(-50%,-50%);background:var(--chips) var(--chip-pos,0%) center/300% auto no-repeat;filter:drop-shadow(1px 2px 1px #46352672)}.chips button{color:transparent;padding:0}.chips button::after{content:attr(data-s);color:#493022;position:absolute;left:2px;right:2px;bottom:1px;text-align:center;text-transform:capitalize;font:.62rem ui-monospace,monospace}.chips button::before{top:44%}[data-s=circle],[data-t=circle],.floater[data-k=circle]{--chip-pos:50%}[data-s=triangle],[data-t=triangle],.floater[data-k=triangle]{--chip-pos:100%}.floater{position:fixed;pointer-events:none;z-index:3}.sockets .landing{opacity:0}.clear{background:#f7ead1;border:1px solid #a79176;border-radius:3px;padding:.35rem .7rem;cursor:pointer}</style><div class=\"bench\"><img aria-hidden=\"true\" alt=\"\"><div class=\"cardgrid sockets\" role=\"group\" aria-label=\"Choose an outline\"></div></div><div class=\"cardgrid chips\" role=\"group\" aria-label=\"Choose a chip\"></div><div class=\"controls\"><button class=\"clear\">Reset board</button></div><output aria-live=\"polite\"></output>";this.done=false;}
 connectedCallback(){if(!this.done){this.done=true;this.stop=mount(this);}}
 disconnectedCallback(){if(this.stop)this.stop();}
}
if(!customElements.get("kiln-pairing-board"))customElements.define("kiln-pairing-board",Instrument);

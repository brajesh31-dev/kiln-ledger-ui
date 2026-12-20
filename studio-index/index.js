const mount=(host)=>{
const root=host.shadowRoot, q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)], out=q('output');
const art=q('.bench img');art.src=new URL('./scene.webp',import.meta.url).href;
const show=v=>{if(out)out.value=String(v);};
const emit=detail=>host.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail}));
const on=(selector,event,fn)=>q(selector).addEventListener(event,fn);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));

host.style.setProperty('--shelf','url("'+art.src+'")');
const slips=[['Warm chalk','Light','Matte','#cdb59a'],['Green slip','Cool','Matte','#869783'],['Red oxide','Warm','Matte','#b4775e'],['Pale rust','Warm','Satin','#bf9172'],['Salt glaze','Light','Gloss','#dbca91'],['Blue ash','Cool','Satin','#81989a']];
const paint=()=>{const a=q('.tone').value,b=q('.finish').value,rows=slips.filter(([,t,f])=>(a==='Any'||a===t)&&(b==='Any'||b===f));q('.records').innerHTML=rows.map(([n])=>{const i=slips.findIndex(x=>x[0]===n),c=i%3,r=Math.floor(i/3);return '<div class="sample" style="--x:'+c*100/3+'%;--r:'+(2-c)*100/3+'%;--y:'+r*50+'%;--b:'+(1-r)*50+'%;--px:'+c*50+'%;--py:'+r*100+'%"><span>'+n+'</span></div>';}).join('')||'<p class="paper">No sample fits both filters.</p>';show(rows.length+(rows.length===1?' specimen':' specimens'));return {tone:a,finish:b,matches:rows.map(([n])=>n)};};qa('select').forEach(e=>e.addEventListener('change',()=>emit(paint())));paint();

};
class Instrument extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML="<style>*{box-sizing:border-box}:host{display:block;color:#33271f}button,input,select{font:.82rem ui-monospace,monospace;color:inherit;min-height:44px;max-width:100%;accent-color:#89583c}:focus-visible{outline:2px solid #8b452d;outline-offset:2px}.controls{display:flex;gap:.5rem;padding:.65rem 0;flex-wrap:wrap}.controls label{display:flex;align-items:center;gap:.4rem;font:.8rem ui-monospace,monospace}.controls input{flex:1;min-width:4.5rem}output{display:block;padding:.3rem 0;font:.8rem ui-monospace,monospace}.bench{position:relative;margin:0;isolation:isolate;overflow:hidden}.bench>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}@media(prefers-reduced-motion:reduce){*{transition:none!important}}.bench{aspect-ratio:3/2;background:#6d563f}.bench>img{filter:brightness(.36) saturate(.62)}.records{position:absolute;inset:0;pointer-events:none}.sample{position:absolute;inset:var(--y) var(--r) var(--b) var(--x);background-image:var(--shelf);background-size:300% 200%;background-position:var(--px) var(--py);border:1px solid #fbe8b343;box-shadow:0 0 0 1px #412e1d42;display:flex;align-items:end}.sample span{font:.73rem ui-monospace,monospace;color:#fff3d4;padding:.2rem .3rem;background:#2f221bba;overflow-wrap:anywhere}.paper{position:absolute;inset:auto 4% 5%;background:#f1dfc1;padding:.55rem;margin:0;color:#3d2b21;font:.81rem ui-monospace,monospace}</style><div class=\"bench\"><img aria-hidden=\"true\" alt=\"\"><div class=\"cardgrid records\"></div></div><div class=\"controls\"><label>Tone <select class=\"tone\"><option>Any</option><option>Warm</option><option>Cool</option><option>Light</option></select></label><label>Finish <select class=\"finish\"><option>Any</option><option>Matte</option><option>Satin</option><option>Gloss</option></select></label></div><output aria-live=\"polite\"></output>";this.done=false;}
 connectedCallback(){if(!this.done){this.done=true;this.stop=mount(this);}}
 disconnectedCallback(){if(this.stop)this.stop();}
}
if(!customElements.get("kiln-studio-index"))customElements.define("kiln-studio-index",Instrument);

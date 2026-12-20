const mount=(host)=>{
const root=host.shadowRoot, q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)], out=q('output');
const art=q('.bench img');art.src=new URL('./scene.webp',import.meta.url).href;
const show=v=>{if(out)out.value=String(v);};
const emit=detail=>host.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail}));
const on=(selector,event,fn)=>q(selector).addEventListener(event,fn);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));

const a=q('.a'),b=q('.b');const paint=()=>{const x=a.valueAsNumber,y=b.valueAsNumber;a.max=y;b.min=x;q('.strip').style.setProperty('--x',x+'%');q('.strip').style.setProperty('--y',y+'%');const widths=[x,y-x,100-y];show(widths.map(v=>v+'%').join(' / '));return widths;};qa('input').forEach(e=>e.addEventListener('input',()=>emit({widths:paint()})));
const rail=q('.strip');let drag=null;
const val=e=>{const box=rail.getBoundingClientRect();return Math.min(100,Math.max(0,Math.round((e.clientX-box.left)*100/box.width)));};
const seek=e=>{const f=drag.field;f.value=String(Math.max(Number(f.min),Math.min(Number(f.max),val(e))));paint();};
rail.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary||drag)return;const v=val(e),field=Math.abs(a.valueAsNumber-v)<=Math.abs(b.valueAsNumber-v)?a:b;drag={id:e.pointerId,field,old:field.value};rail.setPointerCapture(e.pointerId);seek(e);});
rail.addEventListener('pointermove',e=>{if(e.pointerId===drag?.id)seek(e);});
for(const t of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(t,e=>{if(e.pointerId!==drag?.id)return;if(t==='pointerup')emit({widths:paint()});else{drag.field.value=drag.old;paint();}drag=null;});paint();

};
class Instrument extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML="<style>.strip{min-height:3.5rem;margin:auto;max-width:30rem}.controls label{flex:1 1 12rem}*{box-sizing:border-box}:host{display:block;color:#33271f}button,input,select{font:.82rem ui-monospace,monospace;color:inherit;min-height:44px;max-width:100%;accent-color:#89583c}:focus-visible{outline:2px solid #8b452d;outline-offset:2px}.controls{display:flex;gap:.5rem;padding:.65rem 0;flex-wrap:wrap}.controls label{display:flex;align-items:center;gap:.4rem;font:.8rem ui-monospace,monospace}.controls input{flex:1;min-width:4.5rem}output{display:block;padding:.3rem 0;font:.8rem ui-monospace,monospace}.bench{position:relative;margin:0;isolation:isolate;overflow:hidden}.bench>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}@media(prefers-reduced-motion:reduce){*{transition:none!important}}.bench{aspect-ratio:3/2}.strip{position:absolute;inset:30% 8% 32%;touch-action:pan-y;cursor:ew-resize}.strip::before{content: \"\";position:absolute;inset:35% 0 32%;background:linear-gradient(90deg,#f0cc9520 0 var(--x),#763f3829 var(--x) var(--y),#596b4e44 var(--y))}.strip i{position:absolute;left:var(--i);width:2px;top:-12%;height:123%;background:#6a4c2d;box-shadow:1px 0 #ead6a9}.strip i::before{content:'';position:absolute;top:-2px;left:-4px;width:10px;aspect-ratio:1;background:radial-gradient(circle at 44% 32%,#d6be83,#5b3824);border-radius:50%}.strip i+i{--i:var(--y)}.controls label{flex:1 1 12rem}</style><div class=\"bench\"><img aria-hidden=\"true\" alt=\"\"><div class=\"strip\" aria-hidden=\"true\"><i style=\"--i:var(--x)\"></i><i></i></div></div><div class=\"controls\"><label>First boundary <input class=\"a\" type=\"range\" min=\"0\" max=\"64\" value=\"28\"></label><label>Second boundary <input class=\"b\" type=\"range\" min=\"28\" max=\"100\" value=\"64\"></label></div><output aria-live=\"polite\"></output>";this.done=false;}
 connectedCallback(){if(!this.done){this.done=true;this.stop=mount(this);}}
 disconnectedCallback(){if(this.stop)this.stop();}
}
if(!customElements.get("kiln-test-strip"))customElements.define("kiln-test-strip",Instrument);

const mount=(host)=>{
const root=host.shadowRoot, q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)], out=q('output');
const art=q('.bench img');art.src=new URL('./scene.webp',import.meta.url).href;
const show=v=>{if(out)out.value=String(v);};
const emit=detail=>host.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail}));
const on=(selector,event,fn)=>q(selector).addEventListener(event,fn);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));

const points=[[18,31],[37,67],[58,26],[82,63],[22,73],[67,49],[88,31],[49,49],[75,78],[29,45],[55,76],[90,66]];let count=0;
const paint=()=>{q('.field').innerHTML=points.slice(0,count).map(([x,y])=>'<i style="left:'+x+'%;top:'+y+'%"></i>').join('');q('.up').disabled=count===12;q('.down').disabled=q('.reset').disabled=count===0;show(count+' of 12 inspection marks');};
for(const p of [['.up',1],['.down',-1],['.reset',-12]])on(p[0],'click',()=>{count=clamp(count+p[1],0,12);paint();if(p[1]>0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)q('.field i:last-child')?.animate([{transform:'translate(-50%,-92%) scale(1.5)',opacity:.4},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:240,easing:'cubic-bezier(.19,.76,.3,1)'});emit({count});});paint();

};
class Instrument extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML="<style>.field i{position:absolute;width:13px;height:13px;border-radius:100%;background:#6d4b38;border:1px solid #4d3227;box-shadow:inset 0 2px #a37457,0 1px #edb28f}*{box-sizing:border-box}:host{display:block;color:#33271f}button,input,select{font:.82rem ui-monospace,monospace;color:inherit;min-height:44px;max-width:100%;accent-color:#89583c}:focus-visible{outline:2px solid #8b452d;outline-offset:2px}.controls{display:flex;gap:.5rem;padding:.65rem 0;flex-wrap:wrap}.controls label{display:flex;align-items:center;gap:.4rem;font:.8rem ui-monospace,monospace}.controls input{flex:1;min-width:4.5rem}output{display:block;padding:.3rem 0;font:.8rem ui-monospace,monospace}.bench{position:relative;margin:0;isolation:isolate;overflow:hidden}.bench>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}@media(prefers-reduced-motion:reduce){*{transition:none!important}}.bench{aspect-ratio:3/2;background:#b08b61}.field{position:absolute;inset:13% 9% 12%}.field i{border:1px solid #f2d085;background:#4e2b1c62;box-shadow:0 0 0 1px #54291e,0 1px 2px #4a2b1c;border-radius:50%;width:15px;height:15px;transform:translate(-50%,-50%)}button{padding:.35rem .55rem;background:#f7ead1;border:1px solid #a79176;border-radius:3px;cursor:pointer}</style><div class=\"bench\"><img aria-hidden=\"true\" alt=\"\"><div class=\"surface field\"></div></div><div class=\"controls\"><button class=\"up\">Mark void</button><button class=\"down\">Undo last</button><button class=\"reset\">Clear</button></div><output aria-live=\"polite\"></output>";this.done=false;}
 connectedCallback(){if(!this.done){this.done=true;this.stop=mount(this);}}
 disconnectedCallback(){if(this.stop)this.stop();}
}
if(!customElements.get("kiln-void-counter"))customElements.define("kiln-void-counter",Instrument);

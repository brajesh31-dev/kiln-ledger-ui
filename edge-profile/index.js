const mount=(host)=>{
const root=host.shadowRoot, q=s=>root.querySelector(s), qa=s=>[...root.querySelectorAll(s)], out=q('output');
const art=q('.bench img');art.src=new URL('./scene.webp',import.meta.url).href;
const show=v=>{if(out)out.value=String(v);};
const emit=detail=>host.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail}));
const on=(selector,event,fn)=>q(selector).addEventListener(event,fn);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));

const data={square:['M52 29h196v72H52z','Perpendicular corner'],chamfer:['M52 29h156l40 34v38H52z','Straight cut between the faces'],rounded:['M52 29h156q40 0 40 42v30H52z','A continuous radius joins the faces']};
const paint=()=>{const profile=q('input:checked').value,[shape,name]=data[profile];q('.shape').setAttribute('d',shape);q('.hat').setAttribute('d',shape);show(name);return profile;};on('fieldset','change',()=>emit({profile:paint()}));paint();

};
class Instrument extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML="<style>*{box-sizing:border-box}:host{display:block;color:#33271f}button,input,select{font:.82rem ui-monospace,monospace;color:inherit;min-height:44px;max-width:100%;accent-color:#89583c}:focus-visible{outline:2px solid #8b452d;outline-offset:2px}.controls{display:flex;gap:.5rem;padding:.65rem 0;flex-wrap:wrap}.controls label{display:flex;align-items:center;gap:.4rem;font:.8rem ui-monospace,monospace}.controls input{flex:1;min-width:4.5rem}output{display:block;padding:.3rem 0;font:.8rem ui-monospace,monospace}.bench{position:relative;margin:0;isolation:isolate;overflow:hidden}.bench>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}@media(prefers-reduced-motion:reduce){*{transition:none!important}}.bench{aspect-ratio:3/2}.plate{position:absolute;top:27%;width:57%;left:5%;background:#ecdfbfcc;box-shadow:0 2px 3px #4a3a2e4f;transform:rotate(-1deg)}.plate svg{width:100%;display:block}.shape{filter:drop-shadow(1px 2px 1px #54483c74)}fieldset{border:1px solid #b49b7c;margin:.6rem 0 0;border-radius:3px}</style><div class=\"bench\"><img aria-hidden=\"true\" alt=\"\"><div class=\"plate\"><svg viewBox=\"0 0 300 130\" aria-hidden=\"true\"><defs><pattern id=\"hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 7 7 0\" stroke=\"#764c39\" opacity=\".4\"/></pattern></defs><path d=\"M28 29h244M28 101h244M52 12v108m196-108v108\" stroke=\"#73563e\" stroke-dasharray=\"3 3\"/><path class=\"shape\" fill=\"#c28d68\" stroke=\"#674333\" stroke-width=\"2\"/><path class=\"hat\" fill=\"url(#hatch)\"/></svg></div></div><fieldset class=\"controls\"><legend>Section profile</legend><label><input type=\"radio\" name=\"profile\" value=\"square\" checked>Square</label><label><input type=\"radio\" name=\"profile\" value=\"chamfer\">Chamfer</label><label><input type=\"radio\" name=\"profile\" value=\"rounded\">Rounded</label></fieldset><output aria-live=\"polite\"></output>";this.done=false;}
 connectedCallback(){if(!this.done){this.done=true;this.stop=mount(this);}}
 disconnectedCallback(){if(this.stop)this.stop();}
}
if(!customElements.get("kiln-edge-profile"))customElements.define("kiln-edge-profile",Instrument);

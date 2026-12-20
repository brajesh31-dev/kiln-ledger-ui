export class KilnStripeRegister extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`
  <style>
  *{box-sizing:border-box}:host{display:block;--offset:11px}
  figure{margin:0;display:grid;place-items:center;padding:clamp(.8rem,4vw,3rem);background:#c5b299;border:1px solid #857260;border-radius:4px;overflow:hidden}
  .proof{aspect-ratio:2;width:min(100%,31rem);box-shadow:0 7px 12px #71564c55;background:#f6e8cc;position:relative;overflow:hidden}
  .black,.red{position:absolute;inset:8%;background:repeating-linear-gradient(90deg,#4f4236 0 2px,transparent 3px 17px);clip-path:polygon(0 0,100% 0,100% 64%,0 90%)}
  .red{transform:translateX(var(--offset));background:repeating-linear-gradient(90deg,#ad4837 0 2px,transparent 3px 17px);clip-path:polygon(0 30%,100% 64%,100% 100%,0 100%)}
  .row{display:flex;flex-wrap:wrap;align-items:center;gap:.65rem;padding:.7rem 0;font:.8rem ui-monospace,monospace}
  label{display:flex;align-items:center;gap:.5rem;flex:1 1 11rem}input{width:100%;min-height:44px;accent-color:#9d523c}
  button{min-height:44px;background:#f7ebd4;border:1px solid #8b755f;border-radius:3px;padding:.3rem .65rem;font:inherit;color:inherit;cursor:pointer}
  output{min-width:5.5ch}:focus-visible{outline:2px solid #863b25;outline-offset:2px}
  </style>
  <figure aria-hidden="true"><div class="proof"><div class="black"></div><div class="red"></div></div></figure>
  <div class="row"><label>Red offset <input type="range" min="-14" max="14" value="11"></label><output aria-live="polite"></output><button type="button">Snap to register</button></div>`;
  this.field=this.shadowRoot.querySelector('input');this.field.addEventListener('input',()=>this.#signal());
  this.shadowRoot.querySelector('button').addEventListener('click',()=>{this.field.value='0';this.#signal();});
 }
 connectedCallback(){this.#draw();}
 get alignment(){const offset=this.field.valueAsNumber;return {offset,aligned:offset===0};}
 #signal(){this.#draw();this.dispatchEvent(new CustomEvent('kiln-change',{bubbles:true,composed:true,detail:this.alignment}));}
 #draw(){const a=this.alignment;this.style.setProperty('--offset',a.offset+'px');this.shadowRoot.querySelector('output').value=a.aligned?'Aligned':(a.offset>0?'+':'')+a.offset+' px';}
}
if(!customElements.get('kiln-stripe-register'))customElements.define('kiln-stripe-register',KilnStripeRegister);

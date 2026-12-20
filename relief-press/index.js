const css = `
:host{display:block;color:#29241f;font-family:ui-monospace,monospace;--depth:0}
*{box-sizing:border-box}
figure{margin:0;background:#d5c4a7;position:relative;overflow:hidden;isolation:isolate;border-radius:4px;border:1px solid #6a5646}
svg{display:block;width:100%;height:auto;min-height:13rem;max-height:31rem}
.head{transform:translateY(calc(var(--depth) * 27px));transition:transform 440ms cubic-bezier(.19,.85,.27,1.09)}
.imprint{opacity:calc(var(--depth) * .83);transition:opacity 240ms linear}
#badge{position:absolute;top:1rem;left:1rem;background:#efe7d1;color:#45382c;border:1px solid #8c765e;padding:6px 9px;font-size:.67rem;letter-spacing:.13em}
.controls{padding:1rem 0;display:grid;grid-template-columns: minmax(9ch,1fr) minmax(0,4fr) 4ch; gap:12px;align-items:center}
input{width:100%;accent-color:#943b28;min-height:44px;margin:0}
:focus-visible{outline:2px solid #963e2b;outline-offset:3px}
output{text-align:right;font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:reduce){.head,.imprint{transition:none}}
`;
const scene = `<figure>
<svg viewBox="0 0 660 330" aria-hidden="true">
<defs>
<linearGradient id="bench" x2=".95" y2="1"><stop stop-color="#ddcaac"/><stop offset="1" stop-color="#a78b70"/></linearGradient>
<linearGradient id="clay" x2="0" y2="1"><stop stop-color="#e9a987"/><stop offset="0.5" stop-color="#cc7a58"/><stop offset="1" stop-color="#ad6148"/></linearGradient>
<linearGradient id="steel" x2="1" y2="0"><stop stop-color="#553c30"/><stop offset=".42" stop-color="#856a52"/><stop offset="1" stop-color="#3b2b24"/></linearGradient>
<pattern id="marks" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M1 2h1M6 5h1" stroke="#654431" stroke-opacity=".17"/></pattern>
<pattern id="lines" width="27" height="27" patternUnits="userSpaceOnUse"><path d="M0 27V0h27" fill="none" stroke="#674739" stroke-width=".6" opacity=".34"/></pattern>
</defs>
<path fill="url(#bench)" d="M0 0h660v330H0z"/>
<path fill="url(#lines)" d="M58 76h544v215H58z"/>
<path d="M48 289h565M48 76h565M97 315V70m468 245V70" stroke="#715944" stroke-width="1"/>
<ellipse cx="339" cy="265" rx="187" ry="36" fill="#412e23" opacity=".22"/>
<path d="M184 201q3-25 28-26l240 1q24 1 27 27l-2 54q-3 21-24 24l-239-2q-26 0-29-23z" fill="#744635"/>
<path d="M181 193q2-22 28-24l241 1q25 1 27 25l-2 51q-3 25-27 25l-235-2q-27 0-30-25z" fill="url(#clay)" stroke="#7a4b39"/>
<path d="M181 193q2-22 28-24l241 1q25 1 27 25l-2 51q-3 25-27 25l-235-2q-27 0-30-25z" fill="url(#marks)"/>
<g class="imprint" fill="none">
<path d="M236 237q82-47 188 0m-174 8q75-37 161 0m-147 7q69-28 132 0" stroke="#763c2d" stroke-width="4"/>
<path d="M236 240q82-47 188 0m-174 8q75-37 161 0m-147 7q69-28 132 0" stroke="#f3b593" stroke-width="2"/>
</g>
<g class="head">
<path d="M301-35h58v139h-58z" fill="url(#steel)" stroke="#453429"/>
<path d="M294 74h72v16h-72z" fill="#493629"/><path d="M297 73h66v6h-66z" fill="#c29f75"/>
<path d="M251 97q2-11 14-12h129q12 1 15 12v69l-159 2z" fill="url(#steel)" stroke="#382923"/>
<path d="M252 156h156v14q-1 12-12 12H265q-13 0-13-12z" fill="#4c382c" stroke="#2f251e"/>
<path d="M263 154h136" stroke="#cca57b" stroke-width="2"/>
<circle cx="273" cy="120" r="4" fill="#ca9f6c"/><circle cx="388" cy="120" r="4" fill="#ca9f6c"/>
<path d="M313 123h34m-26 7h18" stroke="#e4c394" opacity=".8"/>
</g>
</svg>
<span id="badge">PORCELAIN &nbsp;/&nbsp; R-01</span>
</figure>`;
export class KilnReliefPress extends HTMLElement {
  static observedAttributes=['depth'];
  constructor(){
    super();
    this.attachShadow({mode:'open'}).innerHTML='<style>'+css+'</style>'+scene+
      '<div class="controls"><label for="depth">Pressure</label><input id="depth" type="range" min="0" max="100" value="0"><output for="depth">0%</output></div>';
    this.field=this.shadowRoot.querySelector('input');
    this.field.addEventListener('input',()=>{
      this.depth=this.field.valueAsNumber;
      this.dispatchEvent(new CustomEvent('kiln-input',{detail:{depth:this.depth},bubbles:true,composed:true}));
    });
    this.field.addEventListener('change',()=>{
      this.dispatchEvent(new CustomEvent('kiln-change',{detail:{depth:this.depth},bubbles:true,composed:true}));
    });
  }
  get depth(){return Math.max(0,Math.min(100,Math.round(Number(this.getAttribute('depth'))||0)));}
  set depth(value){this.setAttribute('depth',String(Math.max(0,Math.min(100,Math.round(Number(value)||0)))));}
  attributeChangedCallback(){this.#paint();}
  connectedCallback(){this.#paint();}
  #paint(){
    this.field.value=String(this.depth);
    this.style.setProperty('--depth',String(this.depth/100));
    this.shadowRoot.querySelector('output').value=this.depth+'%';
  }
}
if(!customElements.get('kiln-relief-press')) customElements.define('kiln-relief-press',KilnReliefPress);

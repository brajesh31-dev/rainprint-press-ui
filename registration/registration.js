const marks=Array.from({length:44},(_,i)=>{const x=51+i*83%410,y=28+i*47%149;return 'M'+x+' '+y+'l-5 14'}).join(' ');
const grain=Array.from({length:105},(_,i)=>{const x=48+i*79%420,y=26+i*137%229;return 'M'+x+' '+y+'l'+(2+i%7)+' '+(i%5-2)}).join(' ');
const lines='M56 173q46-24 98-11t99-10t101 0t108-13M58 193q41-24 95-12t94-9t105-4t109-14M61 214q48-23 92-13t93-6t103-6t116-18M63 234q43-24 100-15t91-8t102-4t106-22M77 251q41-22 92-12t92-9t105-6t83-19';
const art='<path d="'+marks+'" stroke-width="1.8"/><path d="'+lines+'" stroke-width="3"/>';
const read=n=>Math.max(-8,Math.min(8,Math.round(Number(n)||0)));
export class RainRegistration extends HTMLElement{
 #root;#saved={x:0,y:0};#draft={x:0,y:0};
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#f0e5c8;color:#292820;padding:clamp(1rem,3vw,1.7rem);font:15px/1.45 system-ui;color-scheme:light}
  *{box-sizing:border-box}small,legend,output{font:700 .74rem ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}h2{font:normal clamp(1.85rem,5vw,3rem)/1 Georgia,serif;margin:.4rem 0}p{margin:.6rem 0}
  svg{width:100%;height:auto;max-height:480px;display:block;background:#dcca9e;margin:1rem 0;border:1px solid #8a7755;box-shadow:0 6px 16px #62452138}
  .ink{mix-blend-mode:multiply;transition:transform .15s ease-out}.platen{animation-duration:620ms;animation-fill-mode:both}
  [data-stage=preview] .platen{transform:translateY(7px)}[data-stage=press] .platen{animation-name:impress}
  @keyframes impress{0%{transform:translateY(7px)}23%{transform:translateY(-2px)}64%{transform:translateY(31px)}76%{transform:translateY(29px)}100%{transform:translateY(0)}}
  fieldset{border:0;padding:0;margin:0;min-width:0}legend{margin-bottom:.4rem}.axes,.actions{display:flex;flex-wrap:wrap;gap:.55rem}.axes label{display:grid;flex:1 1 9rem}input{width:100%;min-height:44px;margin:0;accent-color:#88422a}
  button{font:inherit;min-height:44px;padding:.55rem .85rem;border:1px solid #554633;background:#e5d6b4;color:#26251e;border-radius:2px;cursor:pointer}button:first-child{background:#30483f;color:#ffedce}button:disabled{opacity:.52;cursor:default}.actions{margin-top:.7rem}:focus-visible{outline:3px solid #965037;outline-offset:3px}
  @media(prefers-reduced-motion:reduce){.platen,.ink{animation:none!important;transition:none!important}}
  </style><section aria-label="Two-color registration"><small>01 · Register / print</small><h2>Rain plate</h2><p>Shift the rust impression against the black keyline. Proof the overlap, then press to commit.</p>
  <svg viewBox="0 0 520 278" aria-hidden="true" data-stage="rest"><defs><pattern id="paper" width="13" height="9" patternUnits="userSpaceOnUse"><path d="M1 1h3m4 4h2m-7 3h2" stroke="#745a36" stroke-opacity=".27" stroke-width=".5"/></pattern></defs>
  <path fill="#f8eccd" d="M29 9 493 12 497 262 26 271Z"/><path fill="url(#paper)" d="M29 9 493 12 497 262 26 271Z"/>
  <path d="M35 25h13m-6-7v14m425-7h12m-6-7v14M37 251h12m-6-6v13m424-8h13m-7-5v12" stroke="#595243" fill="none"/>
  <path d="${grain}" fill="none" stroke="#795c38" stroke-width=".75" opacity=".44"/>
  <g stroke="#26332b" fill="none" stroke-linecap="round">${art}</g><g class="ink" stroke="#a24529" fill="none" stroke-linecap="round">${art}</g>
  <g class="platen"><path d="M17 5h485l-9 18H25Z" fill="#31372d"/><path d="M25 22h469l-3 4H29Z" fill="#a76745" opacity=".65"/><path d="M26 9h463" stroke="#92a081" stroke-width="2"/><path d="M33 14h20m410 0h20" stroke="#c9b486" stroke-width="2"/></g></svg>
  <fieldset><legend>Offset in millimeters</legend><div class="axes"><label>Horizontal <input id="x" type="range" min="-8" max="8" value="0" aria-label="Horizontal offset"><output for="x">0 mm</output></label><label>Vertical <input id="y" type="range" min="-8" max="8" value="0" aria-label="Vertical offset"><output for="y">0 mm</output></label></div></fieldset>
  <div class="actions"><button disabled>Press proof</button><button disabled>Cancel proof</button></div><p role="status">In register. No draft.</p></section>`;
  for(const k of ['x','y'])this.#root.getElementById(k).oninput=e=>{this.#draft[k]=read(e.target.value);this.#paint(this.#dirty()?'preview':'rest')};
  const [press,cancel]=this.#root.querySelectorAll('button');
  press.onclick=()=>{if(!this.#dirty())return;this.#saved={...this.#draft};this.#paint('press');this.dispatchEvent(new CustomEvent('rain-register',{detail:this.value,bubbles:true,composed:true}));this.#focus()};
  cancel.onclick=()=>this.#cancel();
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#dirty()){e.preventDefault();this.#cancel()}});
  this.#root.querySelector('.platen').onanimationend=()=>{const svg=this.#root.querySelector('svg');if(svg.dataset.stage==='press')svg.dataset.stage='rest'};
 }
 get value(){return {...this.#saved}}
 set value(v){this.#saved={x:read(v?.x),y:read(v?.y)};this.#draft={...this.#saved};this.#paint('rest')}
 #focus(){this.#root.getElementById('x').focus()}
 #dirty(){return ['x','y'].some(k=>this.#draft[k]!==this.#saved[k])}
 #cancel(){this.#draft={...this.#saved};this.#paint('rest');this.#focus()}
 #paint(stage){
  const {x,y}=this.#draft;
  this.#root.querySelector('svg').dataset.stage=stage==='press'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'rest':stage;
  this.#root.querySelector('.ink').style.transform='translate('+2.4*x+'px,'+2.4*y+'px)';
  for(const k of ['x','y']){this.#root.getElementById(k).value=this.#draft[k];this.#root.querySelector('output[for='+k+']').value=this.#draft[k]+' mm'}
  for(const b of this.#root.querySelectorAll('button'))b.disabled=!this.#dirty();
  this.#root.querySelector('[role=status]').textContent=(stage==='preview'?'Draft offset':stage==='press'?'Proof committed':'Committed offset')+': '+x+' mm horizontal, '+y+' mm vertical.';
 }
}
if(!customElements.get('rain-registration'))customElements.define('rain-registration',RainRegistration);

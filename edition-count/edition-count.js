export class RainEditionCount extends HTMLElement{
 #root;#state={accepted:0,spoiled:0};#last;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#e5d4aa;color:#28251c;padding:clamp(1rem,3vw,1.7rem);font:15px/1.45 system-ui;color-scheme:light}
  h2{font:normal clamp(1.85rem,5vw,3rem)/1 Georgia,serif;margin:.4rem 0}p{margin:.65rem 0}small{font:700 .74rem ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
  dl{display:flex;justify-content:space-around;gap:.65rem;margin:1rem 0;padding:.9rem;background:repeating-linear-gradient(0deg,#34362b 0,#34362b 4px,#303228 5px);color:#f6ebcd}
  dd{font:clamp(1.6rem,5vw,2.5rem) Georgia,serif;margin:.2rem 0 0}dd[data-struck]{animation:strike .36s both}@keyframes strike{0%{transform:translateY(-5px);opacity:.35}60%{transform:translateY(3px)}100%{transform:none;opacity:1}}
  .actions{display:flex;flex-wrap:wrap;gap:.5rem}button{font:inherit;min-height:44px;background:#f2e5bf;color:#211f17;border:1px solid #625436;border-radius:2px;padding:.5rem .8rem;cursor:pointer}button:first-child{background:#30483f;color:#ffedce}button:disabled{opacity:.52;cursor:default}button:focus-visible{outline:3px solid #965037;outline-offset:3px}
  @media(prefers-reduced-motion:reduce){dd[data-struck]{animation:none}}
  </style><section aria-label="Print edition counter"><small>03 · Count / check</small><h2>Edition ledger</h2><p>Log accepted and spoiled impressions separately. Undo the most recent mark if you miscount.</p>
  <dl><div><dt>Accepted</dt><dd id="accepted">0</dd></div><div><dt>Spoiled</dt><dd id="spoiled">0</dd></div><div><dt>Total</dt><dd id="total">0</dd></div></dl>
  <div class="actions"><button>Accept one</button><button>Mark spoiled</button><button disabled>Undo last mark</button></div><p role="status">No impressions logged.</p></section>`;
  const [a,b,u]=this.#root.querySelectorAll('button');
  a.onclick=()=>this.#edit('accepted',1);b.onclick=()=>this.#edit('spoiled',1);
  u.onclick=()=>{if(this.#last){const k=this.#last;this.#edit(k,-1);(k==='accepted'?a:b).focus()}};
 }
 get value(){return {...this.#state,total:this.#state.accepted+this.#state.spoiled}}
 #edit(key,delta){
  if(delta===1&&this.value.total>=9999)return;
  this.#state[key]+=delta;this.#last=delta===1?key:null;
  const val=this.value,[a,b,u]=this.#root.querySelectorAll('button');
  for(const [k,n] of Object.entries(val)){const d=this.#root.getElementById(k);d.textContent=n;d.removeAttribute('data-struck');if(k===key||k==='total'){void d.offsetWidth;d.setAttribute('data-struck','')}}
  u.disabled=!this.#last;a.disabled=b.disabled=val.total===9999;if(delta===1&&a.disabled)u.focus();
  this.#root.querySelector('[role=status]').textContent=(delta===1?'Logged ':'Undid ')+key+' impression. '+val.total+' total.';
  this.dispatchEvent(new CustomEvent('rain-edition',{detail:{...val,action:delta===1?key:'undo'},bubbles:true,composed:true}));
 }
}
if(!customElements.get('rain-edition-count'))customElements.define('rain-edition-count',RainEditionCount);

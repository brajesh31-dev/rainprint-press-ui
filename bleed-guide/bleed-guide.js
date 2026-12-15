const defaults={width:148,height:210,bleed:3,safe:5};
const labels={width:'Trim width',height:'Trim height',bleed:'Bleed on each edge',safe:'Safe inset on each edge'};
const round=n=>Math.round(n*10)/10;
export function measure({width,height,bleed,safe}){
 if(![width,height,bleed,safe].every(Number.isFinite)||width<1||height<1||bleed<0||safe<0||width<=2*safe||height<=2*safe)return null;
 return {stockWidth:round(width+2*bleed),stockHeight:round(height+2*bleed),safeWidth:round(width-2*safe),safeHeight:round(height-2*safe)};
}
export class RainBleedGuide extends HTMLElement{
 #root;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#ddd4b5;color:#25241a;padding:clamp(1rem,3vw,1.7rem);font:15px/1.45 system-ui;color-scheme:light}*{box-sizing:border-box}
  h2{font:normal clamp(1.85rem,5vw,3rem)/1 Georgia,serif;margin:.4rem 0}p{margin:.65rem 0}small,legend{font:700 .74rem ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
  fieldset{padding:0;border:0;margin:0;min-width:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));gap:.5rem}legend{margin-bottom:.5rem}label{display:grid;align-content:space-between;gap:.3rem}input{width:100%;min-width:0;min-height:44px;padding:.4rem;background:#f6efdc;color:#221e17;border:1px solid #61543d;font:inherit}
  input[aria-invalid=true]{border:2px solid #9a3926}input:focus-visible{outline:3px solid #965037;outline-offset:2px}svg{display:block;width:100%;height:180px;margin-top:.8rem;background:#252e25}
  rect{transition:x .24s,y .24s,width .24s,height .24s}svg[data-valid=false] rect{visibility:hidden}@media(prefers-reduced-motion:reduce){rect{transition:none}}
  </style><section aria-label="Bleed and safe-area calculator"><small>02 · Cut / rule</small><h2>Paper margins</h2><p>Calculate your starting sheet and the area where ink stays clear of the trim.</p><fieldset><legend>Dimensions in millimeters</legend>
  ${Object.entries(labels).map(([k,l])=>'<label>'+l+'<input type="number" required id="'+k+'" min="'+(['width','height'].includes(k)?1:0)+'" max="4000" step=".1" value="'+defaults[k]+'"></label>').join('')}</fieldset>
  <svg viewBox="0 0 260 172" aria-hidden="true"><path d="M18 24h18m-9-9v18m198-9h18m-9-9v18M18 148h18m-9-9v18m198-9h18m-9-9v18" fill="none" stroke="#c6af80"/><rect data-stock fill="#b97052"/><rect data-trim fill="#d6c38e"/><rect data-safe fill="#ebdbb8" stroke="#564c38" stroke-dasharray="2 3"/></svg><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));this.#paint(false);
 }
 get value(){return Object.fromEntries(Object.keys(defaults).map(k=>[k,this.#root.getElementById(k).valueAsNumber]))}
 #paint(emit){
  const val=this.value,inputs=[...this.#root.querySelectorAll('input')],validFields=inputs.every(el=>el.validity.valid);
  const result=validFields?measure(val):null;
  for(const el of inputs)el.setAttribute('aria-invalid',String(!el.validity.valid||(el.id==='safe'&&validFields&&!result)));
  this.#root.querySelector('svg').dataset.valid=String(!!result);
  this.#root.querySelector('[role=status]').textContent=result?`Sheet ${result.stockWidth} × ${result.stockHeight} mm · Safe area ${result.safeWidth} × ${result.safeHeight} mm`:validFields?'Safe inset must leave a positive width and height.':'Enter a valid dimension in each field.';
  if(!result)return;
  const scale=Math.min(176/result.stockWidth,142/result.stockHeight);
  for(const [name,w,h] of [['stock',result.stockWidth,result.stockHeight],['trim',val.width,val.height],['safe',result.safeWidth,result.safeHeight]]){
   const el=this.#root.querySelector('[data-'+name+']');
   for(const [k,n] of Object.entries({x:130-w*scale/2,y:86-h*scale/2,width:w*scale,height:h*scale}))el.setAttribute(k,n);
  }
  if(emit)this.dispatchEvent(new CustomEvent('rain-measure',{detail:{...val,...result},bubbles:true,composed:true}));
 }
}
if(!customElements.get('rain-bleed-guide'))customElements.define('rain-bleed-guide',RainBleedGuide);

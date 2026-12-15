import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {mkdir,readFile} from 'node:fs/promises';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('dist');
const server=createServer(async(req,res)=>{
 try{
  const route=new URL(req.url,'http://127.0.0.1').pathname;
  const file=resolve(root,'.'+route+(route.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+sep))return res.writeHead(404).end();
  const ext=file.split('.').at(-1);
  res.setHeader('Content-Type',({html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml'})[ext]||'text/plain');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const proof=process.env.PROJECT_EVIDENCE;
if(proof)await mkdir(proof,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_BIN,args:['--no-sandbox']});
const errors=[];

try{
 const p=await browser.newPage({viewport:{width:1240,height:980}});p.on('pageerror',e=>errors.push(String(e)));
 assert.equal((await p.goto(base+'/')).status(),200);
 const live=await (await p.request.get(base+'/version.json')).json();
 assert.deepEqual(live,{version:'1.0.0',sha:process.env.GITHUB_SHA??null});
 const reg=p.locator('rain-registration'),x=reg.getByRole('slider',{name:'Horizontal offset'}),y=reg.getByRole('slider',{name:'Vertical offset'});await x.waitFor();
 await reg.evaluate(e=>{window.commits=[];e.addEventListener('rain-register',v=>commits.push(v.detail))});
 await x.press('ArrowRight');await y.press('ArrowDown');
 assert.equal(await reg.locator('svg').getAttribute('data-stage'),'preview');
 assert.deepEqual(await reg.evaluate(e=>e.value),{x:0,y:0});
 if(proof)await p.screenshot({path:join(proof,'plate-preview.png'),fullPage:true});
 await y.press('Escape');assert.equal(await x.inputValue(),'0');assert.equal(await y.inputValue(),'0');
 assert.deepEqual(await p.evaluate(()=>commits),[]);
 await x.press('ArrowLeft');await y.press('ArrowUp');
 const frames=await reg.evaluate(e=>{
  const root=e.shadowRoot;root.querySelector('button').click();
  const platen=root.querySelector('.platen'),animation=platen.getAnimations()[0];animation.pause();
  const samples=[0,142,397,620].map(t=>{animation.currentTime=t;return new DOMMatrix(getComputedStyle(platen).transform).m42});
  animation.currentTime=397;return samples;
 });
 assert.ok(frames[0]>=6&&frames[1]<=0&&frames[2]>=28&&Math.abs(frames[3])<1,JSON.stringify(frames));
 assert.deepEqual(await reg.evaluate(e=>e.value),{x:-1,y:1});assert.deepEqual(await p.evaluate(()=>commits),[{x:-1,y:1}]);
 if(proof)await p.screenshot({path:join(proof,'plate-contact.png'),fullPage:true});
 await reg.evaluate(e=>e.shadowRoot.querySelector('.platen').getAnimations()[0].play());
 await p.waitForFunction(()=>document.querySelector('rain-registration').shadowRoot.querySelector('svg').dataset.stage==='rest');
 const guide=p.locator('rain-bleed-guide'),safe=guide.getByRole('spinbutton',{name:'Safe inset on each edge'});assert.match(await guide.getByRole('status').textContent(),/154 × 216 mm.*138 × 200 mm/);
 await safe.fill('75');assert.equal(await safe.getAttribute('aria-invalid'),'true');assert.equal(await guide.locator('svg').getAttribute('data-valid'),'false');
 await safe.fill('9');assert.match(await guide.getByRole('status').textContent(),/130 × 192 mm/);
 const edit=p.locator('rain-edition-count');await edit.getByRole('button',{name:'Accept one'}).press('Enter');await edit.getByRole('button',{name:'Mark spoiled'}).click();
 assert.deepEqual(await edit.evaluate(e=>e.value),{accepted:1,spoiled:1,total:2});await edit.getByRole('button',{name:'Undo last mark'}).press('Enter');
 assert.deepEqual(await edit.evaluate(e=>e.value),{accepted:1,spoiled:0,total:1});
 for(const [route,tag] of [['registration','rain-registration'],['bleed-guide','rain-bleed-guide'],['edition-count','rain-edition-count']]){
  assert.equal((await p.goto(base+'/'+route+'/')).status(),200);await p.locator(tag).locator('h2').waitFor();
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('main > *')].filter(e=>e.tagName.includes('-')).map(e=>e.localName)),[tag]);
  if(proof)await p.screenshot({path:join(proof,route+'-desktop.png'),fullPage:true});
 }
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const m=await ctx.newPage();m.on('pageerror',e=>errors.push(String(e)));await m.goto(base+'/');
 const r=m.locator('rain-registration'),mx=r.getByRole('slider',{name:'Horizontal offset'});await mx.waitFor();
 const box=await mx.boundingBox();await m.touchscreen.tap(box.x+box.width*.88,box.y+box.height/2);assert.notEqual(await mx.inputValue(),'0');
 await r.getByRole('button',{name:'Cancel proof'}).tap();assert.equal(await mx.inputValue(),'0');
 await m.touchscreen.tap(box.x+box.width*.88,box.y+box.height/2);await r.getByRole('button',{name:'Press proof'}).tap();
 assert.notEqual((await r.evaluate(e=>e.value)).x,0);assert.equal(await r.locator('svg').getAttribute('data-stage'),'rest');
 assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
 await m.locator('rain-edition-count').getByRole('button',{name:'Accept one'}).tap();
 assert.equal((await m.locator('rain-edition-count').evaluate(e=>e.value)).accepted,1);
 if(proof)await m.screenshot({path:join(proof,'gallery-mobile-reduced.png'),fullPage:true});
 await ctx.close();
 assert.deepEqual(errors,[]);
 console.log('Chromium verified 4 built routes, true staged proof geometry, keyboard, 390px touch and reduced motion.');
}finally{await browser.close();server.close()}

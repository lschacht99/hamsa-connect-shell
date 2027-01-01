// Browser interaction QA using the Chrome already installed on the standard runner.
// No packages, paid runner, remote login, account creation, network calls or artifacts.
import {spawn,execFileSync} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {guides} from './catalog-data.js';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const base=process.env.HN_QA_URL||'http://127.0.0.1:8765/';
const chrome=process.env.CHROME_BIN||execFileSync('sh',['-c','command -v google-chrome || command -v chromium'],{encoding:'utf8'}).trim();
async function until(fn,label,ms=12000){const deadline=Date.now()+ms;let err;while(Date.now()<deadline){try{const x=await fn();if(x)return x;}catch(e){err=e;}await pause(100);}throw Error('Timeout: '+label+(err?' ('+err.message+')':''));}
async function withBrowser(width,height,label,desktopOnly=false,rootMobile=false){
 const profile=await mkdtemp(join(tmpdir(),'hn-shell-chrome-'));
 const p=spawn(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
 let ws;try{
  const port=await until(async()=> (await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0],'Chrome port');
  const target=await until(async()=> (await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(x=>x.type==='page'),'Chrome page');
  ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.addEventListener('open',res,{once:true});ws.addEventListener('error',rej,{once:true});});
  let next=0;const pending=new Map();const uncaught=[];
  ws.addEventListener('message',e=>{const d=JSON.parse(e.data);if(d.id&&pending.has(d.id)){const f=pending.get(d.id);pending.delete(d.id);d.error?f.reject(Error(d.error.message)):f.resolve(d.result);}if(d.method==='Runtime.exceptionThrown')uncaught.push(d.params?.exceptionDetails?.text||'Runtime exception');});
  const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++next;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
  const evalJS=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
  const ready=txt=>until(()=>evalJS('document.querySelector("main")?.innerText.includes('+JSON.stringify(txt)+')'),txt);
  const exists=sel=>until(()=>evalJS('Boolean(document.querySelector('+JSON.stringify(sel)+'))'),sel);
  const click=async sel=>{await exists(sel);await evalJS('document.querySelector('+JSON.stringify(sel)+').click()');};
  const input=async(sel,val)=>{await exists(sel);await evalJS('(()=>{let e=document.querySelector('+JSON.stringify(sel)+');e.value='+JSON.stringify(val)+';e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}));})()');};
  const open=async hash=>{await send('Page.navigate',{url:((desktopOnly||rootMobile)?base.replace(/\/app\/$/,'/'):base)+hash});};

  await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['https://*']});await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  await open('#discover');await exists('[data-social-card]');
  assert(await evalJS('!document.querySelector(".sd-tutorial").hidden'));assert(await evalJS('document.querySelector("[data-action=socialSave]").getBoundingClientRect().height>=55'));
  for(const w of [320,390,430]){await send('Emulation.setDeviceMetricsOverride',{width:w,height,deviceScaleFactor:1,mobile:true});await pause(60);const geometry=await evalJS(`(()=>{const h=document.querySelector('.sd-tutorial').getBoundingClientRect(),c=document.querySelector('.sd-card').getBoundingClientRect(),p=document.querySelector('.e7pass').getBoundingClientRect(),s=document.querySelector('.e7save').getBoundingClientRect(),d=document.querySelector('.e7details').getBoundingClientRect();return {tutorialOutside:!document.querySelector('.sd-card .sd-tutorial')&&h.bottom<=c.top,arrows:document.querySelectorAll('.sd-action-arrow').length,noRepeated:!document.querySelector('.sd-direction-pass,.sd-direction-save'),order:p.right<=d.left&&d.right<=s.left,tappable:p.height>=55&&s.height>=55,inside:p.left>=0&&s.right<=innerWidth,width:innerWidth}})()`);assert.ok(geometry.tutorialOutside&&geometry.arrows===2&&geometry.noRepeated&&geometry.order&&geometry.tappable&&geometry.inside,JSON.stringify(geometry));console.log('Discover compact swipe cue '+w+'px PASS');}
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});await pause(100);
  const id=()=>evalJS('document.querySelector("[data-social-card]").dataset.activityId');let original=await id();
  const touch=async(dx,dy)=>{let point=await evalJS('(()=>{let r=document.querySelector("[data-social-card] .e7image").getBoundingClientRect();return {x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)}})()');await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});for(let f of [.33,.66,1]){await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:point.x+dx*f,y:point.y+dy*f}]});await pause(24)}await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await pause(350)};
  await touch(8,-85);assert.equal(await id(),original);await touch(-110,1);assert.notEqual(await id(),original);await click('.discovery-undo');assert.equal(await id(),original);
  await click('[data-action=socialSave]');await exists('#join[open]');await click('#join [data-action=cancel]');await exists('[data-social-card]');
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await evalJS('localStorage.removeItem("hn.discovery.swipeHint.v2")');await send('Page.reload',{ignoreCache:true});await until(()=>evalJS('Boolean(document.querySelector(".sd-tutorial:not([hidden])"))'),'reduced-motion swipe cue');assert(await evalJS('getComputedStyle(document.querySelector(".sd-tutorial-card")).animationName==="none"'));
  await open('#read/sri-lanka-coast-highlands');await exists('[data-action=readerJourney]');await click('[data-action=readerJourney]');await exists('#coverButton');await until(()=>evalJS('Boolean(document.querySelector("#journey")?.dataset.playbackRate)&&document.documentElement.classList.contains("published-journey-mode")'),'journey initialized');await click('#coverButton');await until(()=>evalJS('!document.querySelector("#journey").classList.contains("cover-active")&&Boolean(document.querySelector("#journey").dataset.journeyProgress)'),'first journey stop');if(await evalJS('Boolean(document.querySelector("#gestureIntro[open]"))'))await click('#gestureIntro');
  for(const w of [320,390,430]){await send('Emulation.setDeviceMetricsOverride',{width:w,height,deviceScaleFactor:1,mobile:true});await until(()=>evalJS('document.querySelector(".location").getBoundingClientRect().top>=document.querySelector(".topbar").getBoundingClientRect().bottom'),'journey header separation');const h=await evalJS(`(()=>{const bar=document.querySelector('.topbar'),title=document.querySelector('.identity .title'),location=document.querySelector('.location'),tools=[...document.querySelectorAll('.journey-tools>a,.journey-tools>button')].filter(b=>!b.hidden).map(b=>b.getBoundingClientRect()),r=bar.getBoundingClientRect(),t=title.getBoundingClientRect();return {width:innerWidth,minimalTitle:t.width===0&&t.height===0&&r.height<=64,separated:r.bottom<=location.getBoundingClientRect().top,controls:tools.length===5&&tools.every((b,i)=>b.left>=0&&b.right<=innerWidth&&(!i||tools[i-1].right<=b.left)),height:r.height}})()`);assert(h.minimalTitle&&h.separated&&h.controls,JSON.stringify(h));console.log('Immersive header '+w+'px PASS');}await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});
  const speed=()=>evalJS('Number(document.querySelector("#journey").dataset.playbackRate)');
  await click('#sceneSpeed');assert.equal(await speed(),2);await click('#sceneSpeed');assert.equal(await speed(),3);await click('#sceneSpeed');assert.equal(await speed(),1);
  await click('#scenePlay');await pause(150);
  const pt=await evalJS('(()=>{for(let y=190;y<450;y+=20){for(let x=80;x<310;x+=30){let e=document.elementFromPoint(x,y);if(e&&document.querySelector("#journey").contains(e)&&!e.closest("button,a,input,select,textarea,dialog,[role=button],.topbar,.marker,#realMapAttribution,.memory-zone"))return{x,y}}}return null})()');assert(pt);
  const hold=()=>send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});const release=()=>send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await hold();await pause(450);assert.equal(await speed(),2);await release();await pause(80);assert.equal(await speed(),1);
  await hold();await pause(450);await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:pt.x,y:pt.y+90}]});await pause(90);await release();await pause(200);assert.equal(await speed(),2);await click('#sceneSpeed');assert.equal(await speed(),3);await hold();await pause(450);assert.equal(await speed(),3);await release();await pause(200);await click('#sceneSpeed');assert.equal(await speed(),1);
  assert.deepEqual(uncaught,[]);console.log('Touch swipe, save gate, vertical cancel, undo, reduced motion, speed button, temporary 2x and drag lock passed');
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}}
await withBrowser(390,844,'mobile interaction');

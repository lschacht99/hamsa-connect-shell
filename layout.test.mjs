// Browser interaction QA using the Chrome already installed on the standard runner.
// No packages, paid runner, remote login, account creation, network calls or artifacts.
import {spawn,execFileSync} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {blank,KEY} from './state.js';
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
  await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['https://*','http://www.*']});await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});

  await open('#home');await exists('main > *');
  const member={...blank(),member:true,profile:{...blank().profile,name:'Leah',review:'approved-demo'}};
  await evalJS('localStorage.setItem('+JSON.stringify(KEY)+','+JSON.stringify(JSON.stringify(member))+')');
  await send('Page.reload');await ready('Winter Adventures');
  const routes=['home','explore','explore/activities','discover/company-demo/bangkok','destinations','destination/thailand','destination/thailand/food/all/map/kosher','destination/japan/guide','read/sri-lanka-coast-highlands','community','community/circles','circle/united-states','community/travel-buddies','community/upcoming-demo','inbox/busy-messages','inbox/busy-notifications','inbox/travel-matches-demo','trips','trips/saved-guides','edit/demo-shared-japan','profile/traveler-maya','profile','pesach','program/P27-001','pesach/independent-samui','retreats'];
  for(const route of routes){
   await open('#'+route);await until(()=>evalJS('location.hash==="#'+route+'" && document.readyState==="complete" && !!document.querySelector("main > *")'),route);
   await pause(180);
   const d=await evalJS(`(()=>{let m=document.querySelector('main'),bound=m.getBoundingClientRect(),sw=document.documentElement.scrollWidth,cw=document.documentElement.clientWidth;const sel=e=>e.tagName+'.'+Array.from(e.classList).join('.');let overflow=[],textclip=[];for(const e of document.querySelectorAll('main *, #join[open] *')){if(e.closest('svg,canvas,.leaflet-container,.maplibregl-map')||!e.getClientRects().length)continue;let r=e.getBoundingClientRect();if(!r.width||!r.height)continue;let parent=e.parentElement, excluded=false;while(parent&&parent!==m&&parent!==document.body){let s=getComputedStyle(parent);if(['auto','scroll','hidden','clip'].includes(s.overflowX)){excluded=true;break}parent=parent.parentElement}if(!excluded&&(r.left<bound.left-3||r.right>bound.right+3))overflow.push([sel(e),Math.round(r.left),Math.round(r.right)]);if(e.matches('button,a,input,select,label')&&e.clientWidth>0&&e.scrollWidth>e.clientWidth+5&&getComputedStyle(e).overflowX==='visible')textclip.push([sel(e),e.textContent.trim().slice(0,36),e.scrollWidth,e.clientWidth]);}return {cw,sw,overflow:overflow.slice(0,8),textclip:textclip.slice(0,8),heading:m.querySelector('h1')?.textContent};})()`);
   console.log('LAYOUT',JSON.stringify({width,route,...d}));
   assert.ok(d.sw<=d.cw+2,route+' page overflows viewport');
   if(route==='explore')assert.ok(!d.textclip.some(x=>x[0].includes('explore-country-tile')),route+' destination tiles fit');
   if(route==='pesach/independent-samui')assert.ok(!d.textclip.some(x=>x[0].includes('pesach-destination-person')),route+' traveler labels fit');
   if(route==='explore/activities'){
    await click('.discovery-filter summary');
    assert.ok(await evalJS(`(()=>{const p=document.querySelector('.discovery-filter-panel'),r=p.getBoundingClientRect(),m=document.querySelector('main').getBoundingClientRect();return r.left>=m.left-1&&r.right<=m.right+1&&r.width>0})()`),'Discover filters stay within app');
    await click('.discovery-filter summary');
   }
   if(route==='edit/demo-shared-japan'){
    await ready('Japan with friends');assert.ok(!d.overflow.some(x=>/journal-(inline|note|day-tools)/.test(x[0])),route+' day controls remain inside the planner');await click('[data-action=tripInviteOpen]');await exists('#join[open]');
    assert.ok(await evalJS(`(()=>{let r=document.querySelector('#join').getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1})()`),'invite drawer fits');
    await click('#join [data-action=journalClose]');
   }
  }
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}}
await withBrowser(320,720,'narrow mobile');await withBrowser(390,844,'mobile');await withBrowser(768,900,'tablet');
await withBrowser(1360,900,'desktop website',true);

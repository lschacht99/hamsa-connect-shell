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
  await send('Runtime.enable');await send('Page.enable');await send('Network.enable');if(process.env.HN_QA_OFFLINE)await send('Network.setBlockedURLs',{urls:['https://*','http://www.*']});await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});
  await open('#discover/map');await exists('#mapPanel .map-stop-list [data-action=mapStop]');
  await click('#mapPanel .map-stop-list [data-action=mapStop]');await exists('.activity-world-back');
  await exists('#mapPanel .map-stop-list [data-action=mapActivityDetails]');
  const link='#mapPanel .map-stop-list [data-action=mapActivityDetails]';
  const id=await evalJS('document.querySelector('+JSON.stringify(link)+').dataset.id');
  const name=await evalJS('document.querySelector('+JSON.stringify(link)+').textContent');
  await evalJS('window.__initialMap=document.querySelector("#realMap");window.__initialHash=location.hash;window.__initialStorage=localStorage.getItem('+JSON.stringify(KEY)+')');
  // Use the real map pin when map tiles are available, else its exact existing dispatch path.
  let realPin=false;
  if(!process.env.HN_QA_OFFLINE){try{await until(()=>evalJS('Array.from(document.querySelectorAll(".discovery-activity-pin")).some(b=>b.title?.includes('+JSON.stringify(name)+')||b.getAttribute("aria-label")?.includes('+JSON.stringify(name)+'))'),'map activity pin',9000);
   await evalJS('Array.from(document.querySelectorAll(".discovery-activity-pin")).find(b=>b.title?.includes('+JSON.stringify(name)+')||b.getAttribute("aria-label")?.includes('+JSON.stringify(name)+')).click()');realPin=true;}catch{}}
  if(!realPin)await evalJS(`(()=>{const b=document.createElement('button');b.dataset.action='mapStop';b.dataset.id=${JSON.stringify(id)};document.querySelector('#mapPanel').append(b);b.click();b.remove()})()`);
  await exists('#foodPinDetail:not([hidden]) [data-action=mapActivityDetails]');
  await click('#foodPinDetail [data-action=mapActivityDetails]');await exists('#join[open] .reader-detail-dialog');
  const title=await evalJS('document.querySelector("#join .activity-detail h2").textContent');
  await click('#join [aria-label="Close details"]');await exists('#foodPinDetail[hidden]');
  assert.ok(await evalJS('window.__initialMap===document.querySelector("#realMap")&&location.hash===window.__initialHash&&localStorage.getItem('+JSON.stringify(KEY)+')===window.__initialStorage'));
  await evalJS('document.querySelector('+JSON.stringify(link)+').scrollIntoView({block:"center"});window.__scroll=scrollY');
  await click(link);await exists('#join[open] .reader-detail-dialog');assert.equal(await evalJS('document.querySelector("#join .activity-detail h2").textContent'),title);
  await click('#join [aria-label="Close details"]');await exists('#foodPinDetail[hidden]');assert.ok(await evalJS('window.__initialMap===document.querySelector("#realMap")&&location.hash===window.__initialHash&&Math.abs(scrollY-window.__scroll)<3&&localStorage.getItem('+JSON.stringify(KEY)+')===window.__initialStorage'));
  await open('#discover/company-demo/fushimi');await exists('.discovery-detail-page .activity-detail');
  assert.equal(await evalJS('location.hash'),'#discover/company-demo/fushimi');
  assert.deepEqual(uncaught,[]);
  console.log('Discover map detail drawer '+width+'px PASS; '+(realPin?'real map pin':'pin dispatch fallback')+'; list, close, retained map node/hash/storage/scroll, direct share path');
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}}
await withBrowser(390,844,'mobile map');

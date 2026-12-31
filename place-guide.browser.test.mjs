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
  await open('#discover');await exists('[data-social-card]');
  await click('.discovery-filter summary');
  await input('#discoveryDestinationQuery','Chicago');
  await until(()=>evalJS('Array.from(document.querySelectorAll("[data-action=socialDestination]")).some(b=>b.dataset.id===JSON.stringify(["United States","Chicago"]))'),'Chicago result');
  await evalJS('Array.from(document.querySelectorAll("[data-action=socialDestination]")).find(b=>b.dataset.id===JSON.stringify(["United States","Chicago"])).click()');
  let found=false;
  for(let i=0;i<25;i++){
   await exists('[data-social-card]');
   const title=await evalJS('document.querySelector("[data-social-card] h2").textContent');
   if(title==='Field Museum'){found=true;break}
   await click('[data-action=socialPass]');await pause(350);
  }
  assert(found,'Field Museum in Chicago deck');
  await click('[data-action=socialDetails]');await exists('.place-guide-visit');
  const detail=await evalJS(`(()=>{const d=document.querySelector('.activity-detail'),facts=[...d.querySelectorAll('.place-guide-fact')];return{title:d.querySelector('h1,h2').textContent,text:d.innerText,heading:d.querySelector('.place-guide-overview h3').textContent,facts:facts.map(r=>{const label=r.querySelector('h4'),value=r.querySelector('strong,p'),rl=label.getBoundingClientRect(),rv=value.getBoundingClientRect();return{label:label.textContent,value:value.textContent,below:rv.top>=rl.bottom,align:Math.abs(rv.x-rl.x)<2,height:r.getBoundingClientRect().height,alignStyle:getComputedStyle(value).textAlign}}),width:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,actions:!!d.querySelector('[data-action=socialAdd]'),plans:!!d.querySelector('.activity-plans'),links:[...d.querySelectorAll('.place-guide-citation a')].map(a=>a.href)}})()`);
  assert.equal(detail.title,'Field Museum'); assert.equal(detail.heading,'Overview');
  assert.deepEqual(detail.facts.map(f=>f.label),['Admission','Opening hours','Time to allow']);
  assert(detail.facts.every(f=>f.below&&f.align&&f.alignStyle==='left'&&f.height>52),JSON.stringify(detail.facts));
  assert(detail.links.every(x=>x.startsWith('https://www.fieldmuseum.org/'))&&detail.links.length===2);
  assert.match(detail.text,/Daily 9 AM–5 PM/);assert.doesNotMatch(detail.text,/Thanksgiving|Christmas/);
  assert.equal(detail.width,detail.scrollWidth);assert(detail.actions&&detail.plans);
  assert.deepEqual(uncaught,[]);
  if(process.env.HN_QA_SCREENSHOT&&width===393){await evalJS('document.querySelector(".place-guide-overview").scrollIntoView({block:"start"})');await pause(100);const img=await send('Page.captureScreenshot',{format:'png'});await import('node:fs/promises').then(fs=>fs.writeFile(process.env.HN_QA_SCREENSHOT,Buffer.from(img.data,'base64')))}
  console.log('Expanded place guide '+width+'px PASS: overview, facts stacked left, official links, concise weekly hours, original controls, no horizontal overflow',detail.facts);
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}}
for(const width of [320,393,1440])await withBrowser(width,width<500?852:900,'place guide');

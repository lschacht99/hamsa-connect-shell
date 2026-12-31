// Local review only: synthetic trip in an isolated browser profile and no remote traffic.
import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {blank,dates,KEY} from './state.js';
const base=process.env.HN_QA_URL||'http://127.0.0.1:8874/app/';
const chrome=process.env.CHROME_BIN||execFileSync('sh',['-c','command -v google-chrome || command -v chromium'],{encoding:'utf8'}).trim();
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label,timeout=12000){const end=Date.now()+timeout;let error;while(Date.now()<end){try{const result=await fn();if(result)return result}catch(e){error=e}await pause(100)}throw Error('Timeout: '+label+(error?' ('+error.message+')':''));}
async function run(width,height){
 const profile=await mkdtemp(join(tmpdir(),'hn-range-'));
 const p=spawn(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
 let ws;
 try{
 const port=await wait(async()=>(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0],'Chrome port');
 const target=await wait(async()=>(await(await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(x=>x.type==='page'),'Chrome page');
 ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true})});
 let i=0;const pending=new Map();const errors=[];
 ws.addEventListener('message',e=>{const d=JSON.parse(e.data);if(d.id&&pending.has(d.id)){const c=pending.get(d.id);pending.delete(d.id);d.error?c.reject(Error(d.error.message)):c.resolve(d.result);}if(d.method==='Runtime.exceptionThrown')errors.push(d.params?.exceptionDetails?.text||'Runtime exception');});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++i;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 const js=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
 const exists=sel=>wait(()=>js('Boolean(document.querySelector('+JSON.stringify(sel)+'))'),sel);
 const click=async sel=>{await exists(sel);const pt=await js('(()=>{const e=document.querySelector('+JSON.stringify(sel)+');e.scrollIntoView({block:"nearest"});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()');
  if(width<500){await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  else{await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...pt});await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...pt});}
 };
 const day=d=>'[data-trip-range-day="'+d+'"]',saved=()=>js('Object.keys(JSON.parse(localStorage.getItem('+JSON.stringify(KEY)+')).trips.find(t=>t.id==="range-qa").days)');
 const s=blank();s.member=true;s.trips=[{id:'range-qa',title:'Calendar QA trip',country:'United States',visibility:'private',days:Object.fromEntries(dates('2027-01-04','2027-01-18').map(d=>[d,[]]))}];
 await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['https://*','http://www.*']});await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});if(width<500)await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 await send('Page.addScriptToEvaluateOnNewDocument',{source:'if(!localStorage.getItem('+JSON.stringify(KEY)+'))localStorage.setItem('+JSON.stringify(KEY)+','+JSON.stringify(JSON.stringify(s))+')'});
 await send('Page.navigate',{url:base+'#edit/range-qa'});
 await exists('.trip-date-pencil');await click('.trip-date-pencil');await exists('#join[open] #quickDateRange');
 assert.equal(await js('document.querySelectorAll(".trip-range-day[aria-pressed=true]").length'),15);
 assert.match(await js('document.querySelector("#tripRangeMonth").textContent'),/January 2027/);
 const geo=await js('(()=>{const e=document.querySelector(".trip-range-grid"),r=e.getBoundingClientRect(),d=e.querySelector(".trip-range-day").getBoundingClientRect();return {width:r.width,left:r.left,right:r.right,dayWidth:d.width,dayHeight:d.height,scroll:document.documentElement.scrollWidth,viewport:innerWidth}})()');
 assert.ok(geo.left>=0&&geo.right<=width+1&&geo.dayWidth>=40&&geo.dayHeight>=44&&geo.scroll<=width+2,JSON.stringify(geo));
 if(process.env.HN_RANGE_SCREENSHOT&&width===393){let pic=await send('Page.captureScreenshot',{format:'png'});await writeFile(process.env.HN_RANGE_SCREENSHOT,Buffer.from(pic.data,'base64'));}
 await click(day('2027-01-29'));assert.equal(await js('document.querySelector("[data-action=quickDatesSave]").disabled'),true);
 await click('[data-trip-range-month="1"]');await click(day('2027-02-04'));assert.equal(await js('document.querySelectorAll(".trip-range-day[aria-pressed=true]").length'),4);
 assert.equal(await js('document.querySelector("#quickStartDate").value'),'2027-01-29');assert.equal(await js('document.querySelector("#quickEndDate").value'),'2027-02-04');
 await click('[data-trip-range-month="-1"]');assert.equal(await js('document.querySelectorAll(".trip-range-day[aria-pressed=true]").length'),3);
 await click('#join [data-action=journalClose]');assert.equal((await saved()).length,15);assert.equal((await saved())[0],'2027-01-04');
 await click('.trip-date-pencil');await click(day('2027-01-29'));await click('[data-trip-range-month="1"]');await click(day('2027-02-04'));await click('[data-action=quickDatesSave]');
 await wait(async()=>!await js('document.querySelector("#join").open'),'saved close');assert.deepEqual(await saved(),dates('2027-01-29','2027-02-04'));
 await click('.trip-date-pencil');await click('[data-trip-range-clear]');assert.ok(await js('document.querySelector("[data-action=quickDatesSave]").disabled'));await click(day('2027-01-31'));await js('document.activeElement.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight",bubbles:true,cancelable:true}))');
 assert.equal(await js('document.activeElement.dataset.tripRangeDay'),'2027-02-01');
 await click(day('2027-02-01'));await click(day('2027-02-01'));await click(day('2027-02-01'));await click('[data-action=quickDatesSave]');
 await wait(async()=>!await js('document.querySelector("#join").open'),'same-day saved close');assert.deepEqual(await saved(),['2027-02-01']);
 assert.deepEqual(errors,[]);console.log('Date range '+width+'px: actual planner entry, visual range, cross-month, explicit save, close/cancel and same-day PASS '+JSON.stringify(geo));
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}
}
for(const [w,h] of [[320,740],[393,852],[1440,900]])await run(w,h);

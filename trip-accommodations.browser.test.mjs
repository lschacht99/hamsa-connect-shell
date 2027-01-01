// Local review only: synthetic trip in an isolated browser profile and no remote traffic.
import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {blank,dates,KEY} from './state.js';
const base=process.env.HN_QA_URL||'http://127.0.0.1:8765/app/';
const chrome=process.env.CHROME_BIN||execFileSync('sh',['-c','command -v google-chrome || command -v chromium'],{encoding:'utf8'}).trim();
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label,timeout=12000){const end=Date.now()+timeout;let error;while(Date.now()<end){try{const result=await fn();if(result)return result}catch(e){error=e}await pause(100)}throw Error('Timeout: '+label+(error?' ('+error.message+')':''));}
async function run(width,height){
 const profile=await mkdtemp(join(tmpdir(),'hn-trip-stay-overview-'));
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
 const click=async sel=>{await exists(sel);const pt=await js('(()=>{const e=document.querySelector('+JSON.stringify(sel)+');e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()');
  if(width<500){await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  else{await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...pt});await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...pt});}
 };
 const s=blank();s.member=true;s.trips=[{id:'stay-search-qa',title:'USA test trip',country:'United States',visibility:'private',selectedDay:'2027-01-04',days:Object.fromEntries(dates('2027-01-04','2027-01-08').map(d=>[d,[]])),stays:[{id:'b',name:'Second Hotel',city:'Albany',address:'Second address',lat:42.65,lng:-73.75,locationStatus:'mapped',checkin:'2027-01-06',checkout:'2027-01-08',status:'staying'},{id:'a',name:'First Hotel',city:'Brooklyn',lat:40.69,lng:-73.99,locationStatus:'mapped',checkin:'2027-01-04',checkout:'2027-01-06',status:'staying'},{id:'c',name:'No Pin Hotel',address:'Some address',locationStatus:'address-only',checkin:'2027-01-07',checkout:'2027-01-08',status:'considering'}]}];
 await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['https://*','http://www.*']});await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});if(width<500)await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 await send('Page.addScriptToEvaluateOnNewDocument',{source:'if(!localStorage.getItem('+JSON.stringify(KEY)+'))localStorage.setItem('+JSON.stringify(KEY)+','+JSON.stringify(JSON.stringify(s))+')'});
 await send('Page.navigate',{url:base+'#edit/stay-search-qa'});
 await exists('[data-action=lodgingPlannerMap]');
 await click('[data-action=lodgingPlannerMap]');
 await exists('.trip-stay-overview');
 assert.equal(await js('location.hash'),'#edit/stay-search-qa');
 assert.deepEqual(await js('Array.from(document.querySelectorAll(".trip-stay-overview-card")).map(e=>e.dataset.stayId)'),['a','b','c']);
 assert.equal(await js('document.querySelectorAll(".trip-stay-overview-card [data-action=tripStayPin]").length'),2);
 assert.match(await js('document.querySelector("[data-stay-id=c]").textContent'),/Pin missing/);
 assert.equal(await js('document.querySelector("[data-action=lodgingPlannerMap]").getAttribute("aria-pressed")'),'true');
 await click('[data-stay-id=b] [data-action=tripStayPin]');await exists('#mapDetail:not([hidden])');
 assert.match(await js('document.querySelector("#mapDetail").textContent'),/Second Hotel/);
 await click('[data-stay-id=b] [data-action=journalStay]');await exists('#stayEditId');assert.equal(await js('document.querySelector("#stayEditId").value'),'b');
 await click('#join [data-action=journalClose]');
 await click('.trip-stay-overview [data-action=newStay]');await exists('#stayName');assert.equal(await js('document.querySelector("#stayName").value'),'');
 await click('#join [data-action=journalClose]');
 await click('.planner-map-switch [data-id=all]');await wait(()=>js('!document.querySelector(".trip-stay-overview")'),'return to trip map');
 await click('.planner-map-switch [data-action=plannerMapScope]:not([data-id=all])');await click('[data-action=lodgingPlannerMap]');await exists('.trip-stay-overview-card.is-current-day');
 assert.equal(await js('document.querySelectorAll(".trip-stay-overview-card").length'),3);
 const geo=await js('document.documentElement.scrollWidth');assert(geo<=width+2,geo);
 await click('.trip-stay-overview [data-action=journalHotel]');await exists('.stays-planner-context');
 assert.match(await js('location.hash'),/stays/);
 assert.deepEqual(errors,[]);console.log('Trip accommodations '+width+'px: all stays, mapped/unmapped, edit, add, day context, search and no overflow PASS');
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}
}
for(const [w,h] of [[320,740],[393,852],[1440,900]])await run(w,h);




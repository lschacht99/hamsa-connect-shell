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
 const profile=await mkdtemp(join(tmpdir(),'hn-stay-search-'));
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
 const s=blank();s.member=true;s.trips=[{id:'stay-search-qa',title:'USA test trip',country:'United States',visibility:'private',days:Object.fromEntries(dates('2027-01-04','2027-01-06').map(d=>[d,[]]))}];
 await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['https://*','http://www.*']});await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});if(width<500)await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 await send('Page.addScriptToEvaluateOnNewDocument',{source:'if(!localStorage.getItem('+JSON.stringify(KEY)+'))localStorage.setItem('+JSON.stringify(KEY)+','+JSON.stringify(JSON.stringify(s))+')'});
 await send('Page.navigate',{url:base+'#stays/'+encodeURIComponent('United States|Seaside Park|stay-search-qa|2027-01-04|2027-01-05')});
 await exists('.stays-planner-context');
 await click('.stay-search-clear');await exists('#staySuggestions:not([hidden])');
 const type=async q=>{await js('(()=>{const e=document.querySelector("#staySearchDest");e.focus();e.value='+JSON.stringify(q)+';e.dispatchEvent(new Event("input",{bubbles:true}))})()')};
 await type('Brook');await exists('#staySuggestions [role=option]');
 const options=await js('Array.from(document.querySelectorAll("#staySuggestions [role=option]")).map(x=>x.textContent)');
 assert(options.some(x=>/Brooklyn, United States.*mapped/.test(x)),JSON.stringify(options));assert(!options.some(x=>/France|Japan/.test(x)));
 await click('#staySuggestions [data-id="Brooklyn, United States"]');
 await wait(()=>js('document.querySelector("#staySearchDest").value==="Brooklyn, United States"&&document.querySelector("#staySuggestions").hidden'),"touch selects city");
 assert.equal(await js('new URL(document.querySelector("#staySearchLive").href).searchParams.get("ss")'),'Brooklyn, United States');
 assert.equal(await js('document.querySelector(".stay-trip-day").textContent.includes("Jan 4")'),true);
 await click('.stay-search-clear');await type('Seaside Park');await exists('.stay-suggestion-custom');
 assert.match(await js('document.querySelector(".stay-suggestion-custom").textContent'),/No mapped stays found/);
 await click('.stay-suggestion-custom');
 assert.equal(await js('new URL(document.querySelector("#staySearchLive").href).searchParams.get("ss")'),'Seaside Park, United States');
 assert.equal(await js('new URL(document.querySelector("#staySearchLive").href).searchParams.get("checkin")'),'2027-01-04');
 assert.equal(await js('document.querySelectorAll("#staySearchResults .stay-card").length'),0);
 await click('.stay-search-clear');await type('Alb');await exists('#staySuggestions [role=option]');
 const geo=await js('(()=>{const p=document.querySelector("#staySuggestions").getBoundingClientRect(),e=document.querySelector("#staySuggestions [role=option]").getBoundingClientRect();return {left:p.left,right:p.right,width:innerWidth,row:e.height,overflow:document.documentElement.scrollWidth}})()');assert(geo.left>=0&&geo.right<=width+2&&geo.row>=44&&geo.overflow<=width+2,JSON.stringify(geo));
 await js('document.querySelector("#staySearchDest").dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowDown",bubbles:true,cancelable:true}))');
 await js('document.querySelector("#staySearchDest").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true,cancelable:true}))');
 assert.match(await js('document.querySelector("#staySearchDest").value'),/Albany/);
 assert.deepEqual(errors,[]);console.log('Stay autocomplete '+width+'px: mapped choices, real touch, keyboard, manual destination fallback, dated Booking.com and no horizontal overflow PASS');
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}
}
for(const [w,h] of [[320,740],[393,852],[1440,900]])await run(w,h);

// Actual Chrome guest progress and map reveal QA. External requests are blocked.
import {spawn,execFileSync} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const base=process.env.HN_QA_URL||'http://127.0.0.1:8765/';
const root=base.replace(/\/app\/$/,'/');
const chrome=process.env.CHROME_BIN||execFileSync('sh',['-c','command -v google-chrome || command -v chromium'],{encoding:'utf8'}).trim();
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,label){const end=Date.now()+18000;let err;while(Date.now()<end){try{const x=await fn();if(x)return x;}catch(e){err=e;}await pause(100);}throw Error('Timeout: '+label+' '+(err?.message||''));}
const profile=await mkdtemp(join(tmpdir(),'hn-quest-chrome-'));
const proc=spawn(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws;
try{
 const port=await until(async()=> (await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0],'Chrome port');
 const target=await until(async()=> (await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(x=>x.type==='page'),'Chrome page');
 ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.addEventListener('open',res,{once:true});ws.addEventListener('error',rej,{once:true});});
 let next=0;const pending=new Map();const errors=[];ws.addEventListener('message',e=>{const d=JSON.parse(e.data);if(d.id&&pending.has(d.id)){const f=pending.get(d.id);pending.delete(d.id);d.error?f.reject(Error(d.error.message)):f.resolve(d.result);}if(d.method==='Runtime.exceptionThrown')errors.push(d.params?.exceptionDetails?.text||'Runtime exception');});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++next;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 const ev=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
 const exists=s=>until(()=>ev('!!document.querySelector('+JSON.stringify(s)+')'),s);
 const click=async s=>{await exists(s);await ev('document.querySelector('+JSON.stringify(s)+').click()');};
 const stage=async s=>exists('[data-quest-scene="'+s+'"]');const body=()=>ev('document.querySelector("main").innerText');
 const size=async(w,mobile=true)=>{await send('Emulation.setDeviceMetricsOverride',{width:w,height:844,deviceScaleFactor:1,mobile});await pause(100);assert(await ev('document.documentElement.scrollWidth<=innerWidth+2'));};
 await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['https://*']});
 await size(393);await send('Page.navigate',{url:root+'app/#quest'});await exists('.qe-tile');assert.equal(await ev('document.querySelectorAll(".qe-tile").length'),10);assert.equal(await ev('document.querySelector(".qe-search").open'),false);assert(await ev('Array.from(document.querySelectorAll(".qe-tile-art img")).every(e=>e.src.includes("/photos/quest-original/"))'));
 await size(320);await size(393);await click('.qe-search summary');await ev('(()=>{const input=document.querySelector("[data-catalog=questQuery]");input.value="Troy";input.dispatchEvent(new Event("input",{bubbles:true}));})()');assert.equal(await ev('document.querySelectorAll(".qe-tile").length'),1);
 await click('a[href="#quest/troy"]');await stage('intro');assert.match(await body(),/In Uncle Sam/);assert(!/Franklin Pedestrian Alley|Soldiers and Sailors Monument/.test(await body()));assert(!await ev('!!document.querySelector("#mapPanel")'));assert.equal(await ev('document.querySelector(".qe-original-launch").href'), 'https://www.hamsanomads.com/app/troy-sidequest.html');assert.equal(await ev('document.querySelector(".qe-fieldbook-preview").open'),false);
 await click('.qe-fieldbook-preview summary');await click('[data-action="questBegin"]');await stage('approach');assert(!/Franklin Pedestrian Alley|Soldiers and Sailors Monument/.test(await body()));assert(!await ev('!!document.querySelector(".qe-directions[open]")'));
 await click('.qe-story-content .qe-directions summary');assert.match(await body(),/Monument Square/);assert(!/Franklin Pedestrian Alley/.test(await body()));
 await click('[data-action="questClue"]');await stage('clue');assert.match(await body(),/Which two groups are honored/);assert(!/Franklin Pedestrian Alley/.test(await body()));assert(await ev('document.querySelector("#mapPanel").hidden'));
 await click('[data-action="map"]');await until(()=>ev('!document.querySelector("#mapPanel").hidden'),'revealed map');assert(!/Franklin Pedestrian Alley/.test(await body()));
 await click('[data-action="questCheckpoint"]');await stage('discovery');assert.match(await body(),/1 of 8 chapters explored/);assert.match(await body(),/military service/);assert(!await ev('!!document.querySelector("#join[open]")'));
 await click('[data-action="questNext"]');await stage('approach');assert(!/Franklin Pedestrian Alley/.test(await body()));
 await send('Page.reload',{ignoreCache:true});await stage('intro');assert.match(await body(),/1 of 8 chapters explored/);await click('.qe-fieldbook-preview summary');await click('[data-action="questBegin"]');await stage('approach');await click('.qe-story-content .qe-primary');await stage('clue');assert.match(await body(),/Inspect the installed artwork/);assert(!/Franklin/.test(await body()));await click('.qe-story-content .qe-directions summary');assert.match(await body(),/Franklin/);await size(320);await size(393);
 await click('[data-action="quest"]');await exists('#join[open]');await click('#join [data-action="complete"]');await exists('[data-action="unquest"]');await send('Page.navigate',{url:root+'app/#trips/saved-walks'});await exists('a[href="#quest/troy"]');await click('a[href="#quest/troy"]');await exists('[data-quest-scene]');assert.match(await body(),/1 of 8 chapters explored/);if(await ev('!!document.querySelector("[data-action=questIntro]")'))await click('[data-action=questIntro]');await stage('intro');await click('.qe-back');await exists('.qe-tile');
 await send('Page.navigate',{url:root+'#quest'});await exists('.qe-tile');await size(1440,false);await until(()=>ev('document.querySelector(".qe-hub-art")?.complete&&document.querySelector(".qe-hub-art")?.naturalWidth>0'),'local hero loads');await until(()=>ev('document.querySelector(".qe-tile-art img")?.naturalWidth>0'),'local cover loads');assert.deepEqual(errors,[]);
 console.log('Chrome: app guest starts free, location hidden until explicitly requested, current clue only, map scoped, progress survives reload; 320/393/1440 no overflow.');
}finally{ws?.close();proc.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}

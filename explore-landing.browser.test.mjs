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
  await open('#explore');await ready('Find your next journey');
  await evalJS('localStorage.setItem('+JSON.stringify(KEY)+',JSON.stringify({...'+JSON.stringify(blank())+',filters:{query:"",country:"",sort:"newest"}}))');
  await send('Page.reload');await ready('Find your next journey');
  assert(await evalJS('!document.querySelector("#exploreFilterStatus, #journeySort, .explore-search-close") && !document.querySelector("#exploreJourneys").innerText.includes("Newest first")'));
  const panel='.explore-filter-panel';
  const geometry=()=>evalJS(`(()=>{const d=document.querySelector('.explore-filter-panel'),f=d.querySelector('.explore-filter-fields'),r=document.querySelector('.explore-journey-rail'),cards=[...r.querySelectorAll('.g-editorial-card')];return{open:d.open,fields:f.getBoundingClientRect().height,photoTop:r.querySelector('img')?.getBoundingClientRect().top,viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,cards:cards.map(c=>{const a=c.querySelector('a:not(.reader-author)'),by=c.querySelector('.reader-author'),p=c.querySelector('.story-card-excerpt');return {gap:by?Math.round(by.getBoundingClientRect().top-p.getBoundingClientRect().bottom):Math.round(c.getBoundingClientRect().bottom-p.getBoundingClientRect().bottom),height:c.getBoundingClientRect().height}})}})()`);
  let g=await geometry();assert(!g.open&&g.fields===0&&g.photoTop<310,JSON.stringify(g));assert(g.cards.every(c=>c.gap<25),JSON.stringify(g.cards));assert.equal(g.scroll,g.viewport);
  assert(await evalJS('(()=>{const s=document.querySelector(".explore-filter-panel summary").getBoundingClientRect(),h=document.querySelector(".explore-itineraries-heading").getBoundingClientRect(),title=document.querySelector(".explore-title").getBoundingClientRect();return s.top>=title.bottom-1&&Math.abs(s.top-h.top)<2})()'));
  await click(panel+' summary');await exists('#query');assert(await evalJS('document.querySelector(".explore-filter-panel").open'));
  await input('#query','Pa');await exists('#itinerarySearchTags [data-id="Paris"]');await click('#itinerarySearchTags [data-id="Paris"]');assert.equal(await evalJS('document.querySelector("#query").value'),'Paris');assert(await evalJS('document.querySelector("#results .g-editorial-card")!==null'));await click('[data-action=exploreResetFilters]');
  const fieldHeight=await evalJS('document.querySelector(".explore-filter-fields").getBoundingClientRect().height');assert(fieldHeight<150,fieldHeight);
  await input('#country','Vietnam');await input('#query','Old Quarter');
  assert.equal(await evalJS('document.querySelector("#country").value'), 'Vietnam');
  assert(await evalJS('document.querySelector(".explore-filter-panel summary").classList.contains("has-active-filters")'));
  assert(await evalJS('document.querySelector("#results .g-editorial-card")!==null'));
  await send('Page.reload');await ready('Find your next journey');g=await geometry();assert(!g.open&&g.fields===0,JSON.stringify(g));
  assert.equal(await evalJS('document.querySelector("#query").value'), '');assert.equal(await evalJS('document.querySelector("#country").value'), '');
  assert(await evalJS('!document.querySelector("#exploreFilterStatus, #journeySort, .explore-search-close")'));
  assert.equal(await evalJS('document.querySelectorAll(".explore-filter-panel summary svg").length'),1);
  await click(panel+' summary'); await input('#query','Old Quarter');
  await open('#home');await exists('main > *');await open('#explore');await ready('Find your next journey');g=await geometry();assert(!g.open&&g.fields===0);
  assert.equal(await evalJS('document.querySelector("#query").value'), '');
  await click(panel+' summary'); await input('#query','Old Quarter'); await click('[data-action=exploreResetFilters]');assert.equal(await evalJS('document.querySelector("#query").value'),''); await click('[data-action=exploreSearchDone]');
  await exists('.hamsa-route-rail');await click(panel+' summary');await click('[data-action=exploreSearchDone]');assert(!(await geometry()).open);
  await open('#explore/hamsa-routes');await ready('Hamsa Routes');assert(!(await geometry()).open);
  await open('#explore');await ready('Find your next journey');
  await exists('.explore-quest-feature a[href="#quest"]');assert.equal(await evalJS('document.querySelectorAll(".explore-quest-teaser").length'),3);
  await click('.explore-itineraries-heading a');await ready('Travel itineraries');await exists('.itinerary-gallery-grid .g-editorial-card');
  assert(await evalJS('!document.querySelector(".explore-quest-feature,.hamsa-route-rail,.explore-destinations-feature,#journeySort,#exploreFilterStatus")'));
  const galleryCount=await evalJS('document.querySelectorAll("#results .g-editorial-card").length');assert(galleryCount>1);
  await input('#query','Jap');await exists('#itinerarySearchTags [data-id="Japan"]');await click('#itinerarySearchTags [data-id="Japan"]');assert(await evalJS('[...document.querySelectorAll("#results .g-editorial-card")].every(c=>c.innerText.includes("Japan"))'));await input('#query','');
  await input('#country','Vietnam');await input('#query','Old Quarter');assert(await evalJS('document.querySelectorAll("#results .g-editorial-card").length>0 && [...document.querySelectorAll("#results .g-editorial-card")].every(c=>c.innerText.includes("Vietnam"))'));
  await input('#query','zzzz-no-such-itinerary');await ready('No matching itineraries');
  await click('.itinerary-gallery > a.country-back');await ready('Find your next journey');assert(!(await geometry()).open);
  if(process.env.HN_QA_SCREENSHOT&&width===393){const img=await send('Page.captureScreenshot',{format:'png'});await import('node:fs/promises').then(fs=>fs.writeFile(process.env.HN_QA_SCREENSHOT,Buffer.from(img.data,'base64')))}
  assert.deepEqual(uncaught,[]);console.log('Explore '+width+'px PASS: always closed on reload/re-entry/route index, useful filters and clear, compact open fields ('+fieldHeight+'px), photos high, natural card height, no overflow');
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}}
for(const width of [320,393,1440])await withBrowser(width,width<500?852:900,'Explore landing');

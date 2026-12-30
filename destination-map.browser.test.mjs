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
  await open('#explore');await exists('.start-guide-link');await click('.start-guide-link');await exists('#hnGuidedTour:not([hidden])');
  await until(()=>evalJS('document.querySelector("#hnTourProgress")?.textContent.includes("1 of 8")'),'tour starts in actual Explore');
  assert.equal(await evalJS('location.hash'),'#explore');
  await exists('#hnTourSpot:not([hidden])');
  const tourFit=await evalJS('(()=>{const r=document.querySelector("#hnGuidedTour").getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight})()');assert.ok(tourFit,'tour tooltip inside phone viewport');
  for(const [step,path,selector] of [[2,'#read/japan-tokyo-kansai','[data-action=readerJourney]'],[3,'#destination/thailand/guide','#guide-context-map'],[4,'#stays/Thailand%7CKoh%20Samui','#lodgingMapPanel'],[5,'#discover','[data-social-card]'],[6,'#trips','main h1'],[7,'#community','.connect-entry-pair'],[8,'#retreats','main h1']]){
    await click('#hnTourNext');await until(()=>evalJS('location.hash==='+JSON.stringify(path)+'&&document.querySelector("#hnTourProgress")?.textContent.includes("'+step+' of 8")'),'tour visits '+path);await exists(selector);
    if([2,5].includes(step)){await exists('#hnTourDemo iframe');if(width===390){
      const before=await evalJS('localStorage.getItem('+JSON.stringify(KEY)+')');
      const end=step===2?'There you go':'Your own saved places were not changed';
      await until(()=>evalJS('document.querySelector("#hnTourText")?.textContent.includes('+JSON.stringify(end)+')'),'animated feature '+step+' completes',30000);
      const observed=await evalJS('(()=>{const f=document.querySelector("#hnTourDemo iframe"),d=f.contentDocument;return {day:d.querySelector("#dayLabel")?.textContent,journal:!!d.querySelector("#storyDialog[open]"),saved:!!d.querySelector(".saved-activity-row")}})()');
      if(step===2){assert.match(observed.day,/Day 2/);assert.ok(observed.journal)}else assert.ok(observed.saved);
      assert.equal(await evalJS('localStorage.getItem('+JSON.stringify(KEY)+')'),before,'animated feature never changes real saved state');
    }}
    if(step===6){await exists('#hnTourDemo iframe');if(width===390){
      const before=await evalJS('localStorage.getItem('+JSON.stringify(KEY)+')');
      await until(()=>evalJS('document.querySelector("#hnTourText")?.textContent.includes("Nothing was added")'),'animated import example completes',25000);
      const observed=await evalJS('(()=>{const f=document.querySelector("#hnTourDemo iframe"),d=f.contentDocument,c=d.querySelector(".trip-card");return {path:f.contentWindow.location.hash,name:c?.innerText,count:d.querySelectorAll(".trip-card").length,mode:d.documentElement.classList.contains("hn-tour-demo-frame")}})()');
      assert.equal(observed.path,'#trips');assert.equal(observed.count,1);assert.ok(observed.mode&&/Japan/.test(observed.name)&&/1 day/.test(observed.name),JSON.stringify(observed));
      assert.equal(await evalJS('localStorage.getItem('+JSON.stringify(KEY)+')'),before,'animated example never changes real saved trips');
      await click('#hnTourReplay');await exists('#hnTourDemo iframe');
    }}
  }
  await click('#hnTourBack');await until(()=>evalJS('location.hash==="#community"&&document.querySelector("#hnTourProgress")?.textContent.includes("7 of 8")'),'tour back works');
  await click('#hnTourNext');await until(()=>evalJS('location.hash==="#retreats"'),'tour final screen');
  await click('#hnTourNext');await until(()=>evalJS('!document.querySelector("#hnGuidedTour")'),'tour Done removes overlay');
  await open('#start');await exists('#hnGuidedTour:not([hidden])');await click('#hnTourSkip');await until(()=>evalJS('!document.querySelector("#hnGuidedTour")'),'tour can exit');
  await open('#destination/new-zealand');await exists('.destination-map-place-row');
  await click('.destination-map-locations summary');await exists('.destination-map-place-row .destination-place-thumb');
  let rows=await evalJS('Array.from(document.querySelectorAll(".destination-map-place-row")).map(e=>({id:e.dataset.id,action:e.dataset.action,name:e.querySelector(".destination-place-name").textContent,photo:!!e.querySelector("img"),icon:!!e.querySelector("svg")}))');
  assert.ok(rows.length>=10&&rows.some(r=>r.photo)&&rows.every(r=>r.icon),JSON.stringify(rows));
  const hook=rows.find(r=>r.name.includes('Hooker Valley Track'));assert.ok(hook,JSON.stringify(rows));
  await click('.destination-map-place-row[data-action="'+hook.action+'"][data-id="'+hook.id+'"]');await exists('#join[open]');assert.ok(await evalJS('document.querySelector("#join").textContent.includes("Hooker Valley")'));await click('#join [data-action=cancel]');
  // Dispatch the same mapStop action as a pin, independent of external map tile availability.
  await evalJS(`(()=>{const b=document.createElement('button');b.dataset.action='mapStop';b.dataset.id=${JSON.stringify(hook.id)};document.querySelector('#mapPanel').append(b);b.click();b.remove()})()`);
  await exists('#foodPinDetail:not([hidden]) .food-pin-footer');
  const geometry=await evalJS(`(()=>{const map=document.querySelector('#realMap').getBoundingClientRect(),card=document.querySelector('#foodPinDetail .food-pin-card').getBoundingClientRect(),footer=document.querySelector('#foodPinDetail .food-pin-footer').getBoundingClientRect(),icons=[...document.querySelectorAll('#foodPinDetail .food-pin-actions > *')].map(x=>x.getBoundingClientRect());return {mapBottom:map.bottom,cardBottom:card.bottom,footerBottom:footer.bottom,iconBottom:Math.max(...icons.map(x=>x.bottom)),iconCount:icons.length,footerTop:footer.top,cardTop:card.top,mapTop:map.top,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth}})()`);
  assert.ok(geometry.iconCount===3&&geometry.cardBottom<=geometry.mapBottom-7&&geometry.iconBottom<=geometry.cardBottom-5&&geometry.cardTop>=geometry.mapTop&&geometry.overflow<=2,JSON.stringify(geometry));
  await click('#foodPinDetail [data-action=closeFoodPin]');
  await click('.destination-map-filter summary');await click('[data-action=destinationMapFilter][data-id=nature]');
  await exists('.destination-map-place-row');
  const filtered=await evalJS('Array.from(document.querySelectorAll(".destination-map-place-row")).map(e=>e.querySelector(".destination-place-thumb").dataset.kind)');
  assert.ok(filtered.length>0&&filtered.length<rows.length&&filtered.every(k=>["nature","water"].includes(k)),JSON.stringify(filtered));
  assert.equal(await evalJS('document.querySelector(".destination-map-filter summary span").textContent'),'Nature & outdoors');assert.ok(await evalJS('Array.from(document.querySelectorAll(".destination-place-name")).some(e=>e.textContent.includes("Hooker Valley Track"))'));
  await click('.destination-map-filter summary');await click('[data-action=destinationMapFilter][data-id=all]');
  assert.equal(await evalJS('document.querySelectorAll(".destination-map-place-row").length'),rows.length);
  await click('[data-action=closeMap]');await exists('#mapPanel[hidden]');await click('[data-action=mapDiscovery]');await exists('#mapPanel:not([hidden]) .destination-map-place-row');
  await open('#destination/new-zealand/guide');await exists('.guide-food-resources');
  assert.equal(await evalJS('document.querySelectorAll(".country-guide-page .food-guide-entry").length'),0);
  assert.equal(await evalJS('document.querySelector(".guide-food-resources .guide-small-action").getAttribute("href")'),'#destination/new-zealand/food');
  await exists('.guide-floating-tools');
  await evalJS('window.scrollTo({top:0,behavior:"instant"})');await pause(200);
  assert.equal(await evalJS('getComputedStyle(document.querySelector(".guide-floating-tools")).visibility'),'hidden');
  await evalJS('window.scrollTo({top:640,behavior:"instant"})');
  await until(()=>evalJS('document.querySelector(".guide-floating-tools").classList.contains("guide-tools-visible")'),'guide controls appear on downward scroll');
  await pause(240);
  assert.ok(await evalJS('(()=>{const r=document.querySelector(".guide-floating-tools").getBoundingClientRect();return r.bottom<=innerHeight-8&&innerHeight-r.bottom<38&&r.left>=0&&r.right<=innerWidth})()'),'guide controls close to bottom, no extra floating gap');
  await evalJS('window.scrollTo({top:320,behavior:"instant"})');
  await until(()=>evalJS('getComputedStyle(document.querySelector(".guide-floating-tools")).visibility==="hidden"'),'guide controls hide on upward scroll');
  await click('.guide-food-resources a[href="#destination/new-zealand/food"]');await exists('.food-guide');
  await open('#destination/thailand/guide');await exists('#guide-context-map .destination-map-place-row');
  assert.equal(await evalJS('document.querySelector("#guide-context-map h2").innerText'),'Thailand map');
  const allThai=await evalJS('Array.from(document.querySelectorAll("#guide-context-map .destination-place-name")).map(e=>e.textContent)');
  assert.ok(allThai.some(n=>/Bangkok|Grand Palace/i.test(n))&&allThai.some(n=>/Chiang Mai/i.test(n)),JSON.stringify(allThai));
  await open('#destination/thailand/guide/samui');await exists('#guide-context-map .destination-map-place-row');
  assert.equal(await evalJS('document.querySelector("#guide-context-map h2").innerText'),'Koh Samui map');
  const samui=await evalJS('Array.from(document.querySelectorAll("#guide-context-map .destination-place-name")).map(e=>e.textContent)');
  assert.ok(samui.length<allThai.length&&!samui.some(n=>/Chabad Bangkok|Grand Palace|Chiang Mai/i.test(n)),JSON.stringify(samui));
  await open('#stays/Thailand%7CKoh%20Samui');await exists('#lodgingMapPanel[hidden]');await click('#lodgingMapToggle');await exists('#lodgingMapPanel:not([hidden])');await exists('#lodgingMapToggle svg');
  const stayGeometry=await evalJS('(()=>{const h=document.querySelector(".stays-heading"),r=h.getBoundingClientRect(),m=document.querySelector("#lodgingMapHost").getBoundingClientRect(),t=document.querySelector("#lodgingMapToggle").getBoundingClientRect();return {headerHeight:r.height,mapTop:m.top,mapHeight:m.height,closeInside:t.left>=m.left&&t.right<=m.right&&t.top>=m.top&&t.bottom<=m.bottom,overflow:document.documentElement.scrollWidth-innerWidth}})()');
  assert.ok(stayGeometry.headerHeight<=45&&stayGeometry.mapHeight>=205&&stayGeometry.mapTop<380&&stayGeometry.closeInside&&stayGeometry.overflow<=2,JSON.stringify(stayGeometry));
  assert.equal(await evalJS('document.querySelectorAll(".stay-map-legend button[aria-pressed=true]").length'),3);
  await click('[data-action=lodgingLayer][data-id=hotel]');assert.equal(await evalJS('document.querySelector("[data-action=lodgingLayer][data-id=hotel]").getAttribute("aria-pressed")'),'false');
  await click('[data-action=lodgingLayer][data-id=hotel]');assert.equal(await evalJS('document.querySelector("[data-action=lodgingLayer][data-id=hotel]").getAttribute("aria-pressed")'),'true');
  await click('#lodgingMapToggle');await exists('#lodgingMapPanel[hidden]');assert.equal(await evalJS('document.querySelector("#lodgingMapToggle").getAttribute("aria-label")'),'Show map');
  await click('#lodgingMapToggle');await exists('#lodgingMapPanel:not([hidden])');
  await open('#community/upcoming-demo-demo-vietnam-spring');await exists('[aria-label="Shared activity details · Hanoi Old Quarter"]');
  await click('[aria-label="Shared activity details · Hanoi Old Quarter"]');await exists('#join[open] .planned-visit-information');
  const publicInfo=await evalJS('(()=>{const d=document.querySelector("#join .living-offer-sheet"),v=d.querySelector(".planned-visit-information"),r=d.querySelector(".living-offer-roster");return {text:v.innerText,website:v.querySelector(".activity-visitor-link")?.href,map:v.querySelector(".activity-visit-map-link")?.href,roster:r.innerText,order:!!(v.compareDocumentPosition(r)&4),width:d.scrollWidth,client:d.clientWidth}})()');
  assert.ok(publicInfo.text.includes("Free to walk")&&publicInfo.text.includes("1–2 hours")&&publicInfo.website.includes("visithanoi.hanoi.gov.vn")&&publicInfo.map.includes("21.034")&&publicInfo.order&&publicInfo.width<=publicInfo.client+2,JSON.stringify(publicInfo));
  assert.ok(!publicInfo.roster.includes("Dovid Levin"),"guest roster must remain anonymous");
  assert.ok(await evalJS('!!document.querySelector("#join .planned-activity-detail .cc-detail-heading")&&!!document.querySelector("#join .planned-activity-detail .planned-status-line .cc-status")&&!!document.querySelector("#join .planned-activity-detail .cc-roster-heading")&&!!document.querySelector("#join .planned-activity-detail .compact-activity-actions .planned-locked-chat")'));
  await click('#join [data-action=journalClose]');
  await open('#discover');await exists('.discovery-filter>summary');await click('.discovery-filter>summary');await input('#discoveryDestinationQuery','Thailand');assert.ok(await evalJS('document.querySelector("#discoveryDestinationResults").innerText.includes("Thailand")'));
  await click(`[data-action=socialDestination][data-id='["Thailand",""]']`);await exists('.discovery-active-destination');assert.ok(await evalJS('document.querySelector(".discovery-active-destination").textContent==="Thailand"'));
  await click('.discovery-filter>summary');await input('#discoveryDestinationQuery','Bangkok');assert.ok(await evalJS('document.querySelector("#discoveryDestinationResults").innerText.includes("Bangkok")'));
  await click(`[data-action=socialDestination][data-id='["Thailand","Bangkok"]']`);assert.ok(await evalJS('document.querySelector(".discovery-active-destination").textContent==="Bangkok, Thailand"'));
  await click('.discovery-filter>summary');await click(`[data-action=socialDestination][data-id='["",""]']`);assert.ok(await evalJS('!document.querySelector(".discovery-active-destination")'));
  await open('#destination/united-states');await ready('United States');await exists('.destination-map');
  assert.ok(await evalJS('document.querySelector("main").innerText.includes("New York City: Jewish stories across generations")'));
  await open('#destination/united-states/guide');await ready('United States travel guide');assert.ok(await evalJS('document.querySelector("main").innerText.includes("Museum at Eldridge Street")&&document.querySelector("main").innerText.includes("Weitzman")'));
  await open('#destination/israel');await ready('Israel');await exists('.destination-map');
  assert.ok(await evalJS('document.querySelector("main").innerText.includes("Jerusalem: layers of Jewish history")'));
  await open('#destination/israel/guide');await ready('Israel travel guide');assert.ok(await evalJS('document.querySelector("main").innerText.includes("Western Wall Plaza")&&document.querySelector("main").innerText.includes("Yad Vashem")'));
  console.log(label+' destination map controls, card geometry, thumbnail rows, details, filters and guide hierarchy PASS',JSON.stringify(geometry));
 }finally{ws?.close();p.kill();await pause(200);await rm(profile,{recursive:true,force:true}).catch(()=>{})}
}
for(const w of [320,390,430])await withBrowser(w,844,w+'px');

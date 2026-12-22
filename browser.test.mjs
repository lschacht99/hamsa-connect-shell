// Browser interaction QA using the Chrome already installed on the standard runner.
// No packages, paid runner, remote login, account creation, network calls or artifacts.
import {spawn,execFileSync} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const base=process.env.HN_QA_URL||'http://127.0.0.1:8765/';
const chrome=process.env.CHROME_BIN||execFileSync('sh',['-c','command -v google-chrome || command -v chromium'],{encoding:'utf8'}).trim();
async function until(fn,label,ms=12000){const deadline=Date.now()+ms;let err;while(Date.now()<deadline){try{const x=await fn();if(x)return x;}catch(e){err=e;}await pause(100);}throw Error('Timeout: '+label+(err?' ('+err.message+')':''));}
async function withBrowser(width,height,label){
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
  const open=async hash=>{await send('Page.navigate',{url:base+hash});};
  await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['https://*','http://www.*']});await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});
  await open('');await ready('Winter Adventures');assert.equal(await evalJS('document.querySelectorAll('+JSON.stringify('nav a[href="#trips"]')+').length'),0,'guest nav excludes private workspace');
  await click('nav a[href="#explore"]');await ready('Find your next journey');await input('#country','Vietnam');await input('#query','Old Quarter');
  await click('[data-action="nav"][data-id="read/vietnam-north-central"]');await ready('Vietnam: Hanoi to Ho Chi Minh City');
  await click('[data-action="save"]');await exists('dialog[open]');await click('dialog [data-action="cancel"]');assert.equal(await evalJS('document.querySelector("dialog").open'),false,'cancel leaves reader');
  await click('[data-action="save"]');await click('dialog [data-action="complete"]');await exists('nav a[href="#trips"]');
  assert.equal(await evalJS('document.querySelector("[data-action=save]").textContent'),'Saved','save resumed');
  await click('[data-action="copy"]');await ready('Plan your trip');await input('#tripTitle','Browser QA private trip');await click('details summary');await input('[data-field=note]','private QA note');await input('[data-field=tip]','shareable QA tip');await input('[data-new]','Coffee break');await click('[data-action=add]');await ready('Coffee break');
  const privateUrl=await evalJS('location.href');
  const timeOrigin=await evalJS('performance.timeOrigin');await send('Page.reload');await until(()=>evalJS('performance.timeOrigin>'+timeOrigin),'new document after reload');await ready('Plan your trip');assert.equal(await evalJS('document.querySelector("#tripTitle").value'),'Browser QA private trip');assert.equal(await evalJS('document.querySelector("[data-field=note]").value'),'private QA note');
  await input('#audience','friend');assert.equal(await evalJS('document.querySelector("#shareInfo").innerText.includes("private QA note")'),false);assert.equal(await evalJS('document.querySelector("#shareInfo").innerText.includes("shareable QA tip")'),true);
  await input('#audience','public');await click('[data-action=publish]');await exists('[data-action=unpublish]');
  await click('header [data-id=profile]');await ready('My traveler profile');await input('[data-profile=name]','Example traveler');await input('[data-profile=countries]','Japan,Vietnam');await click('[data-action=review]');await ready('Simulated approved');await click('nav a[href="#community"]');await ready('Travel circles');await click('[data-action=circle][data-id=Japan]');await ready('Joined in this local simulation');
  await click('header [data-id=inbox]');await ready('Local example conversation');await input('#message','Sample message');await click('[data-action=message]');await ready('Sample message');
  await click('header [data-id=profile]');await click('[data-action=signout]');await open(privateUrl.slice(base.length));await ready('Make this journey yours');assert.equal(await evalJS('Boolean(document.querySelector("#tripTitle"))'),false);
  await click('nav a[href="#explore"]');await ready('Find your next journey');assert.equal(await evalJS('document.querySelector("#query").value'),'Old Quarter');assert.equal(await evalJS('document.querySelector("#country").value'),'Vietnam');
  assert.equal(await evalJS('document.documentElement.scrollWidth<=window.innerWidth'),true,'no horizontal overflow on Explore');
  await ready('Browser QA private trip');const storyLink=await evalJS('Array.from(document.querySelectorAll(".g-editorial-card")).find(c=>c.querySelector("h3")?.textContent==="Browser QA private trip")?.querySelector("a[data-action=nav]")?.dataset.id');assert.ok(storyLink);await open('#'+storyLink);await ready('shareable QA tip');assert.equal(await evalJS('document.querySelector("main").innerText.includes("private QA note")'),false);const storyUrl=await evalJS('location.href');await click('header [data-action=join]');await click('dialog [data-action=complete]');await open(privateUrl.slice(base.length));await ready('Plan your trip');await click('[data-action=unpublish]');await open(storyUrl.slice(base.length));await ready('Itinerary unavailable');await click('header [data-id=profile]');await click('[data-action=signout]');
  await open('#destinations');await ready('92 destinations');await input('[data-catalog=guideQuery]','Japan');await ready('Japan');await click('a[href="#destination/japan"]');await ready('Save guide');await click('[data-action=guide]');await click('dialog [data-action=complete]');await ready('Saved guide');await open('#programs');await ready('135 listings');await input('[data-catalog=programQuery]','Saddlebrook');await ready('Saddlebrook Resort');await click('[data-action=program][data-id=P27-001]');await exists('[data-action=unsaveProgram][data-id=P27-001]');await open('#trips');await ready('Saddlebrook Resort');await ready('Japan');await open('#programs');assert.equal(await evalJS('document.querySelector("[data-catalog=programQuery]").value'),'Saddlebrook');await click('[data-action=unsaveProgram][data-id=P27-001]');await exists('[data-action=program][data-id=P27-001]');await click('header [data-id=profile]');await click('[data-action=signout]');await open('#program/P27-001');await ready('Saddlebrook Resort');await click('[data-action=program][data-id=P27-001]');await exists('dialog[open]');await click('dialog [data-action=cancel]');await ready('Saddlebrook Resort');
  await click('nav a[href="#retreats"]');await click('[data-action=nav][data-id="event/sample-event"]');await ready('Sample retreat application');await click('[data-action=guestApply]');await exists('dialog[open]');await click('[data-action=finishApply]');assert.ok(await evalJS('document.querySelector("dialog").innerText.includes("No registration or email sent")'));
  await click('dialog [data-action=cancel]');assert.deepEqual(uncaught,[],'no browser runtime exceptions');console.log(label+': full guest/member, profile, local story share/revoke, and application preview journey passed');
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true});}}
await withBrowser(1360,900,'desktop Chrome');await withBrowser(390,844,'mobile-sized Chrome');

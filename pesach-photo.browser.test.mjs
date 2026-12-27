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
  for(const city of ['samui','phuket','playa','cusco','cascais','goa','capetown','chiangmai','tokyo']){
   await open('#pesach/independent-'+city);await exists('.pesach-outing-primary [data-id^="'+city+'|"]');
   const coverage=await evalJS(`(async()=>{const rows=[...document.querySelectorAll('.pesach-outing-card')]; await Promise.all(rows.map(async r=>{const i=r.querySelector('img');if(i){i.loading='eager';try{await i.decode()}catch{}}})); return {total:rows.length,withPhoto:rows.filter(r=>r.querySelector('img')?.naturalWidth>0).length,missing:rows.filter(r=>!r.querySelector('img')?.naturalWidth).map(r=>r.querySelector('strong').textContent),credit:rows.filter(r=>r.querySelectorAll('.pesach-outing-credits a').length===2).length,primary:document.querySelectorAll('.pesach-outing-primary').length,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+2}})()`);
   console.log(city,JSON.stringify(coverage));
   assert.equal(coverage.primary,3);assert.equal(coverage.total,coverage.withPhoto,city+' missing: '+coverage.missing.join(', '));assert.equal(coverage.total,coverage.credit);assert.equal(coverage.overflow,false);
   await click('.pesach-outing-primary [data-action=pesachRouteDetails]');await exists('#join[open] .activity-detail');assert.ok(await evalJS('Boolean(document.querySelector("#join .activity-detail img"))'));await click('#join [aria-label="Close details"]');
  }
  assert.deepEqual(uncaught,[]);console.log(label+': every outing card and its licensed image loaded; drawer verified.');
 }finally{ws?.close();p.kill();await pause(150);await rm(profile,{recursive:true,force:true,maxRetries:8,retryDelay:200});}}
await withBrowser(390,844,'Mobile');
await withBrowser(1360,900,'Desktop',true);

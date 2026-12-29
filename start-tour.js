// A guided tour over actual review screens. No account, booking, save, or
// message is submitted automatically. The user can exit at any point.
export const tourSteps=[
 {route:'explore',match:/^explore(?:\/|$)/,targets:['#results .g-editorial-card','#results .journey-pick','.explore-title'],title:'Find your next journey',copy:'Browse travel itineraries here. Tap one to see the route and daily activities.',next:'Open a sample'},
 {route:'read/japan-tokyo-kansai',match:/^read\//,targets:['[data-action="readerJourney"]','.reader-top'],title:'Experience the route',copy:'Watch how the immersive journey moves between places and days.',next:'Next',demo:'journey'},
 {route:'destination/thailand/guide',match:/^destination\/[^/]+(?:\/guide(?:\/|$)|$)/,targets:['#guide-context-map .line','#guide-context-map','.destination-map .line'],title:'Get to know a destination',copy:'Find Chabad, kosher places and things to do. Tap map pins for details, or use Filter to see just what you need.',next:'Next'},
 {route:'stays/Thailand%7CKoh%20Samui',match:/^stays\//,targets:['.stay-map-legend','.stay-search-strip'],title:'Choose where to stay',copy:'See hotels near Jewish life and kosher food. Use the map layers and walking links to compare locations.',next:'Next'},
 {route:'discover',match:/^discover(?:\/|$)/,targets:['[data-social-card] .e7image','[data-social-card]','.discovery-heading'],title:'Save things you love',copy:'Watch how to save an activity or pass on it.',next:'Next',demo:'discover'},
 {route:'trips',match:/^trips(?:\/|$)/,targets:['.my-trips-heading','#content [data-action="join"]','#content h1'],title:'Make it your own',copy:'Watch how to copy one day from a shared itinerary into your own private trip.',next:'Next',demo:'import'},
 {route:'community',match:/^community(?:\/|$)/,targets:['.connect-entry-pair','.connect-page-head'],title:'Find people to travel with',copy:'Join a destination circle or look for a travel buddy. Share dates only if you want to find people nearby.',next:'Next'},
 {route:'retreats',match:/^retreats(?:\/|$)/,targets:['.featured-card','.hn-event-featured','#content h1'],title:'Come on an adventure with us',copy:'See upcoming Hamsa Nomads Shabbos retreats and events. Open an event to learn more and apply.',next:'Done'}
];
const storageKey='hn-guided-tour-v1';
const hashPath=()=>location.hash.replace(/^#/,'')||'home';
function readTour(){try{const x=JSON.parse(sessionStorage.getItem(storageKey));return x?.active&&Number.isInteger(x.index)&&x.index>=0&&x.index<tourSteps.length?x.index:-1}catch{return -1}}
function saveTour(index){try{if(index<0)sessionStorage.removeItem(storageKey);else sessionStorage.setItem(storageKey,JSON.stringify({active:true,index}))}catch{}}
if(typeof window!=='undefined'&&!new URLSearchParams(location.search||'').has('tourDemo')){
 let index=readTour(),panel=null,spot=null,target=null,raf=0,scrollPending=false,lastHash='',lastIndex=-1,demo=null,demoTimeout=0,demoPlayed=false;
 const icon='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
 function closeDemo(){clearTimeout(demoTimeout);demo?.remove();demo=null;try{for(let i=sessionStorage.length-1;i>=0;i--){const k=sessionStorage.key(i);if(k?.startsWith('hamsa.tour.journey.'))sessionStorage.removeItem(k)}}catch{}}
 function teardown(){closeDemo();panel?.remove();spot?.remove();panel=spot=target=null;lastIndex=-1;lastHash=''}
 function finish(){index=-1;saveTour(index);teardown();if(hashPath()==='start')location.hash='explore'}
 function go(i){closeDemo();demoPlayed=false;if(i<0||i>=tourSteps.length){if(i>=tourSteps.length)finish();return}index=i;saveTour(index);scrollPending=true;const path=tourSteps[i].route;if(hashPath()!==path)location.hash=path;else render()}
 function create(){
  if(panel)return;
  spot=document.createElement('div');spot.id='hnTourSpot';spot.setAttribute('aria-hidden','true');spot.hidden=true;document.body.append(spot);
  panel=document.createElement('aside');panel.id='hnGuidedTour';panel.setAttribute('aria-label','Hamsa Connect guided tour');panel.hidden=true;
  panel.innerHTML='<div class="tour-panel-top"><span id="hnTourProgress"></span><button type="button" id="hnTourSkip" aria-label="Exit guided tour">'+icon+'</button></div><div id="hnTourCopy" aria-live="polite"><h2 id="hnTourTitle"></h2><p id="hnTourText"></p></div><div class="tour-panel-actions"><button type="button" id="hnTourReplay" hidden>Replay ↻</button><button type="button" id="hnTourTry" hidden>Try it</button><button type="button" id="hnTourBack">Back</button><button type="button" id="hnTourNext"></button></div>';
  document.body.append(panel);
  panel.querySelector('#hnTourSkip').addEventListener('click',finish);
  panel.querySelector('#hnTourBack').addEventListener('click',()=>go(index-1));
  panel.querySelector('#hnTourNext').addEventListener('click',()=>go(index+1));
  panel.querySelector('#hnTourReplay').addEventListener('click',()=>openDemo());
  panel.querySelector('#hnTourTry').addEventListener('click',()=>{closeDemo();panel.querySelector('#hnTourTry').hidden=true;panel.querySelector('#hnTourReplay').hidden=false;panel.querySelector('#hnTourText').textContent=tourSteps[index].copy;schedulePlace()});
 }
 function openDemo(){
  closeDemo();demoPlayed=true;spot.hidden=true;const replay=panel.querySelector('#hnTourReplay');replay.hidden=true;panel.querySelector('#hnTourTry').hidden=false;
  const step=tourSteps[index],mode=step.demo;panel.querySelector('#hnTourTitle').textContent=step.title;panel.querySelector('#hnTourText').textContent=step.copy;
  demo=document.createElement('section');demo.id='hnTourDemo';demo.setAttribute('aria-label','Animated feature example');
  const url=new URL(/\/app\/(?:index\.html)?$/.test(location.pathname)?location.href:new URL('app/',location.href));url.searchParams.set('tourDemo',mode);url.hash=mode==='discover'?'discover':'read/japan-tokyo-kansai';
  demo.innerHTML='<div class="tour-demo-badge">Practice mode · your trips stay unchanged</div><iframe title="Interactive feature walkthrough" sandbox="allow-scripts allow-same-origin" tabindex="-1"></iframe>';
  const frame=demo.querySelector('iframe');frame.src=url.href;document.body.append(demo);
  demoTimeout=setTimeout(()=>{if(!demo)return;closeDemo();replay.hidden=false;panel.querySelector('#hnTourTry').hidden=true;panel.querySelector('#hnTourText').textContent='The example could not load. Tap Replay to try again, or continue the tour.';schedulePlace()},12000);
  schedulePlace();
 }
 window.addEventListener('message',e=>{
  if(!demo||e.origin!==location.origin||e.source!==demo.querySelector('iframe')?.contentWindow||e.data?.type!=='hn-itinerary-demo')return;
  clearTimeout(demoTimeout);const status=e.data.status;
  if(typeof e.data.text==='string')panel.querySelector('#hnTourText').textContent=e.data.text;
  if(status==='done'||status==='error')panel.querySelector('#hnTourReplay').hidden=false;else demoTimeout=setTimeout(()=>{if(!demo)return;closeDemo();panel.querySelector('#hnTourReplay').hidden=false;panel.querySelector('#hnTourTry').hidden=true;panel.querySelector('#hnTourText').textContent='The example stopped. Replay or continue the tour.';schedulePlace()},16000);
  if(status==='error'){closeDemo();panel.querySelector('#hnTourTry').hidden=true;}
  schedulePlace();
 });
 function visibleTarget(step){for(const selector of step.targets){const el=document.querySelector(selector);if(el){const r=el.getBoundingClientRect();if(r.width>0&&r.height>0)return el}}return null}
 function place(){
  raf=0;if(index<0||!panel||panel.hidden)return;if(demo){spot.hidden=true;panel.style.top='auto';panel.style.bottom='12px';demo.style.bottom=Math.ceil(panel.getBoundingClientRect().height+20)+'px';return;}if(!tourSteps[index].match.test(hashPath())){spot.hidden=true;return}
  if(document.querySelector('dialog[open]')){panel.hidden=true;spot.hidden=true;return}
  target=visibleTarget(tourSteps[index]);const r=target?.getBoundingClientRect(),nav=document.getElementById('nav'),navRect=nav?.getBoundingClientRect();
  const navHeight=nav&&getComputedStyle(nav).visibility!=='hidden'&&navRect.bottom>innerHeight-5?Math.max(0,innerHeight-navRect.top):0;
  const space=innerHeight-navHeight;
  const visible=r&&r.bottom>65&&r.top<space-10&&r.right>0&&r.left<innerWidth;
  if(visible){const x=Math.max(5,r.left-6),y=Math.max(66,r.top-6),right=Math.min(innerWidth-5,r.right+6),bottom=Math.min(space-4,r.bottom+6);Object.assign(spot.style,{left:x+'px',top:y+'px',width:Math.max(1,right-x)+'px',height:Math.max(1,bottom-y)+'px'});spot.hidden=false}else spot.hidden=true;
  // Prefer the opposite side of the target. On small screens stay above the bottom nav.
  const panelHeight=panel.getBoundingClientRect().height,roomBelow=r?space-r.bottom:space,roomAbove=r?r.top-66:0;
  if(visible&&roomBelow<panelHeight+20&&roomAbove>roomBelow){panel.style.top='76px';panel.style.bottom='auto'}else{panel.style.top='auto';panel.style.bottom=Math.max(12,navHeight+8)+'px'}
 }
 function schedulePlace(){if(!raf)raf=requestAnimationFrame(place)}
 function render(){
  const path=hashPath();
  if(path==='start'){go(0);return}
  if(index<0){teardown();return}
  // If the visitor taps a real control leading into another tour screen,
  // follow that screen instead of dragging them back to our canned example.
  const actual=tourSteps.findIndex(s=>s.match.test(path));
  if(actual>=0&&actual!==index){closeDemo();demoPlayed=false;index=actual;saveTour(index);scrollPending=false}
  create();
  if(document.querySelector('dialog[open]')){panel.hidden=true;spot.hidden=true;return}
  const step=tourSteps[index],onStep=step.match.test(path),changed=lastIndex!==index||lastHash!==path;
  panel.hidden=false;
  if(changed){
   panel.querySelector('#hnTourProgress').textContent='Explore Hamsa Connect · '+(index+1)+' of '+tourSteps.length;
   panel.querySelector('#hnTourTitle').textContent=onStep?step.title:'Continue the tour';
   panel.querySelector('#hnTourText').textContent=onStep?step.copy:'Take your time here. Continue whenever you’re ready.';
   panel.querySelector('#hnTourBack').hidden=index===0;panel.querySelector('#hnTourReplay').hidden=true;panel.querySelector('#hnTourTry').hidden=true;
   panel.querySelector('#hnTourNext').textContent=onStep?step.next:'Continue';
   lastIndex=index;lastHash=path;
  }
  if(!onStep){closeDemo();spot.hidden=true;panel.style.top='auto';panel.style.bottom='max(76px,env(safe-area-inset-bottom))';return}
  if(step.demo){if(!demoPlayed)openDemo();if(demo){schedulePlace();return}}else closeDemo();
  target=visibleTarget(step);
  if(scrollPending&&target){scrollPending=false;const rect=target.getBoundingClientRect();if(rect.top<68||rect.bottom>innerHeight-120)target.scrollIntoView({block:'center',behavior:'instant'});}
  schedulePlace();
 }
 window.addEventListener('hashchange',()=>requestAnimationFrame(render));
 window.addEventListener('resize',schedulePlace,{passive:true});window.addEventListener('scroll',schedulePlace,{passive:true});
 document.addEventListener('keydown',e=>{if(index>=0&&e.key==='Escape'&&!document.querySelector('dialog[open]'))finish()});
 document.addEventListener('click',e=>{if(e.target.closest('#startTourButton'))go(0)});
 document.addEventListener('close',()=>requestAnimationFrame(render),true);
 const content=document.getElementById('content');if(content)new MutationObserver(()=>{if(index>=0||hashPath()==='start')render()}).observe(content,{childList:true,subtree:true});
 const dialog=document.getElementById('join');if(dialog)new MutationObserver(()=>{if(index>=0)render()}).observe(dialog,{attributes:true,attributeFilter:['open']});
 render();
}

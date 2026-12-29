// Runs only inside the tour's disposable iframe. The shell's demo mode
// initializes fresh in-memory member state, never accessing actual saved trips.
const mode=typeof window!=='undefined'&&window.parent!==window?new URLSearchParams(location.search||'').get('tourDemo'):null;
if(['import','journey','discover'].includes(mode)){
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 document.documentElement.classList.add('hn-tour-demo-frame');
 const say=(text,status='running')=>window.parent.postMessage({type:'hn-itinerary-demo',text,status},location.origin);
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const until=async(fn)=>{for(let i=0;i<100;i++){const v=fn();if(v)return v;await wait(80)}throw Error('Example control unavailable')};
 const find=selector=>until(()=>{const e=document.querySelector(selector);return e&&e.getBoundingClientRect().height>0?e:null});
 async function show(el,text,activate=true){
  say(text);const target=el.closest('label')||el;
  target.scrollIntoView({block:'center',inline:'nearest',behavior:reduced?'instant':'smooth'});await wait(reduced?180:420);
  target.classList.add('tour-demo-point');await wait(reduced?450:850);
  if(activate){el.click();await wait(400)}
  target.classList.remove('tour-demo-point');
 }
 async function importExample(){
  const button=await find('.shell-reader-actions [data-action="copy"]');
  await show(button,'First, tap Use itinerary on a route you like.');
  const field=await find('#importStart');await show(field,'Choose your trip start date.',false);
  const future=new Date(Date.now()+21*86400000).toISOString().slice(0,10);field.value=future;field.dispatchEvent(new Event('change',{bubbles:true}));await wait(550);
  await show(await find('[data-action="importCustomize"]'),'Choose days or stops if you don’t want the whole route.');
  const day=await find('#importCustom:not([hidden]) [data-import-day]');
  await show(day,'Select Day 1. All the activities on that day are selected.');
  if(!day.checked)throw Error('Example day was not selected');
  await show(await find('#importCustom:not([hidden]) [data-action="confirmImport"]'),'Tap Use selected activities to make a private copy.');
  await until(()=>location.hash.startsWith('#edit/'));
  const edit=await find('.planner-topline');say('Your own itinerary is ready, with just the day you chose.');await wait(1400);
  await show(await find('.planner-topline a[href="#trips"]'),'Go back to My Trips to find the new itinerary.');
  await until(()=>location.hash==='#trips');
  const trip=await find('#content a[href^="#edit/"]');
  await show(trip,'Here it is in My Trips, ready for you to personalize.',false);
  say('Example complete. Nothing was added to your own trips.','done');
 }
 async function swipe(element,from,to,text){
  say(text);const finger=document.createElement('div');finger.className='tour-demo-finger';finger.setAttribute('aria-hidden','true');document.body.append(finger);
  const rect=element.getBoundingClientRect(),coords=(p)=>({x:rect.left+p[0],y:rect.top+p[1]});
  const a=coords(from),b=coords(to),pointerId=733;const paint=(x,y)=>{finger.style.left=Math.max(8,Math.min(innerWidth-8,x))+'px';finger.style.top=Math.max(8,Math.min(innerHeight-8,y))+'px'};
  const event=(type,x,y,buttons)=>element.dispatchEvent(new PointerEvent(type,{pointerId,pointerType:'touch',isPrimary:true,bubbles:true,cancelable:true,clientX:x,clientY:y,button:0,buttons}));
  paint(a.x,a.y);await wait(320);event('pointerdown',a.x,a.y,1);
  const count=reduced?2:22;for(let i=1;i<=count;i++){const t=i/count,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;paint(x,y);event('pointermove',x,y,1);await wait(reduced?0:32)}
  event('pointerup',b.x,b.y,0);await wait(220);finger.remove();
 }
 async function discoverExample(){
  let c=await find('[data-social-card]');c.scrollIntoView({block:'center',behavior:'instant'});await wait(250);
  const id=c.dataset.activityId,r=c.getBoundingClientRect();
  await swipe(c,[r.width*.3,r.height*.45],[r.width*.92,r.height*.45],'Swipe right to save an activity you like.');
  c=await until(()=>{const n=document.querySelector('[data-social-card]');return n&&n.dataset.activityId!==id?n:null});await wait(550);
  const id2=c.dataset.activityId,r2=c.getBoundingClientRect();
  await swipe(c,[r2.width*.7,r2.height*.45],[r2.width*.06,r2.height*.45],'Swipe left to pass and see the next idea.');
  await until(()=>{const n=document.querySelector('[data-social-card]');return n&&n.dataset.activityId!==id2?n:null});await wait(350);
  await show(await find('[data-action="socialTab"][data-id="saved"]'),'Open Saved to find the activities you kept.');
  const row=await find('.saved-activity-row');await show(row,'Your saved activity is here and ready to add to a trip.',false);
  say('Example complete. Your own saved places were not changed.','done');
 }
 async function journeyExample(){
  const cover=await find('#coverButton');await show(cover,'Tap Begin journey to enter the immersive map.');
  await until(()=>document.querySelector('#journeyCover')?.hidden);
  const map=await find('#journey');const r=map.getBoundingClientRect();
  const first=document.querySelector('#memoryTitle')?.textContent;await wait(500);
  await swipe(map,[r.width-12,r.height*.47],[Math.min(-12,r.width-Math.max(300,Math.min(620,r.width*.85))-24),r.height*.47],'Swipe sideways to travel from one activity to the next.');
  await until(()=>document.querySelector('#memoryTitle')?.textContent!==first&&document.querySelector('#journey')?.dataset.journeyPhase==='arrival');
  await wait(650);
  const day=document.querySelector('#dayLabel')?.textContent;
  await swipe(map,[r.width*.5,r.height*.65],[r.width*.5,r.height*.20],'Swipe up to go to the next day. The day and location update.');
  await until(()=>document.querySelector('#dayLabel')?.textContent!==day&&document.querySelector('#journey')?.dataset.journeyPhase==='arrival');
  await wait(800);
  await show(await find('#memory'),'Tap the activity card to open its photos, journal notes and place details.');
  await find('#storyDialog[open]');
  const details=document.querySelector('#storyDialog .published-place-detail');
  if(details){details.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});await wait(800)}
  say('There you go: explore day by day, open memories, or return to the itinerary list.','done');
 }
 async function run(){
  if(mode==='discover')return discoverExample();
  if(mode==='import')return importExample();
  if(new URLSearchParams(location.search).has('published'))return journeyExample();
  const launch=await find('[data-action="readerJourney"]');await show(launch,'Tap Immersive journey to experience the route on the map.');
 }
 run().catch(()=>say('This example could not finish. You can replay it or continue.','error'));
}

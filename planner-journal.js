import {tripAllowsCountry} from './state.js?v=20261224-foodmap2';
// Source-derived local adapter of exact Vercel planner.js journalView (raw SHA-1 3c81cb8e00c3ea05ea39814a9647947212685c2f).
// Storage remains the portable shell's private device-local trip schema; no calls to original auth/RPC.
const journalPaths={
  note:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4M3 12h4M3 17h4M10 8h6M10 12h6M10 16h4"/>',
  jewish:'<path d="m12 3 8 14H4Zm0 18L4 7h16Z"/>',
  heart:'<path d="M20.8 8.6c0 4.5-8.8 9.4-8.8 9.4S3.2 13.1 3.2 8.6C3.2 3.6 9 2.6 12 6c3-3.4 8.8-2.4 8.8 2.6Z"/>',
  chevron:'<path d="m9 18 6-6-6-6"/>',
  pin:'<path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  food:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 3-3 6-3 9h5M19 3v18"/>',
  nature:'<path d="m2 20 7-12 4 6 3-4 6 10zM7 20h10"/><circle cx="18" cy="5" r="2"/>',
  culture:'<path d="m3 9 9-6 9 6H3m2 2v7m5-7v7m4-7v7m5-7v7M3 21h18"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h3"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.8 5.2L8 16l2.8-5.2z"/>',
  bed:'<path d="M3 19V6M21 19v-7H3m0 4h18M6 12V8h5v4"/>',
  map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  up:'<path d="m6 15 6-6 6 6"/>',
  undo:'<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
  route:'<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M6 8v5a5 5 0 0 0 5 5h5"/>',
  list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h2m-2 6h2m-2 6h2"/>',
  photos:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 5-5 4 4 4-5 5 5"/>',
  focus:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/><circle cx="12" cy="12" r="3"/>',
  maximize:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  minimize:'<path d="M9 3v6H3m12-6v6h6m-6 12v-6h6M9 21v-6H3"/>',
  users:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M17 13a5 5 0 0 1 4 5v2"/>'
};
function journalIcon(name){return '<svg class="tab-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(journalPaths[name]||'')+'</svg>';}

export function journalPrefs(t){
 const days=Object.keys(t?.days||{}).sort(),selected=days.includes(t.selectedDay)?t.selectedDay:days[0],raw=t.journal||{};
 return {layout:raw.layout==='photos'?'photos':'compact',legs:raw.legs===true,expanded:Array.isArray(raw.expanded)?raw.expanded.filter(d=>days.includes(d)):[selected],selected};
}
function jewishCalendarDay(date,t){const weekday=new Date(date+'T12:00:00Z').getUTCDay(),hebrew=new Intl.DateTimeFormat('en-u-ca-hebrew',{month:'long',day:'numeric',timeZone:'UTC'}).formatToParts(new Date(date+'T12:00:00Z')),day=Number(hebrew.find(p=>p.type==='day')?.value),month=hebrew.find(p=>p.type==='month')?.value,israel=/^israel$/i.test(t.dayMeta?.[date]?.country||t.country||'');return {weekday,day,month,israel};}
export function holidayBadge(date,t){
 if(t.jewish===false)return '';
 const {weekday,day,month,israel}=jewishCalendarDay(date,t),badges=[];
 if(month==='Nisan'&&day===14)badges.push('Erev Pesach');
 if(month==='Nisan'&&day>=15&&day<=(israel?21:22))badges.push('Pesach');
 if(month==='Sivan'&&(day===6||(!israel&&day===7)))badges.push('Shavuos');
 if(weekday===6)badges.push('Shabbos');
 if(!badges.length&&weekday===5)badges.push('Erev Shabbos');
 return badges.join(' · ');
}
function restrictedDay(date,t){if(t.jewish===false)return false;const {weekday,day,month,israel}=jewishCalendarDay(date,t);return weekday===6||month==='Sivan'&&(day===6||(!israel&&day===7))||month==='Nisan'&&(day===15||day===21||(!israel&&(day===16||day===22)));}

export function journalLocked(stop){return !!(stop?.packageId||stop?.routeLocked||stop?.shabbosWalk)}
export function journalBase(t,d){return t.dayMeta?.[d]?.base||t.country||'Unassigned destination'}
const jp=(x)=>typeof x?.lat==='number'&&typeof x?.lng==='number'&&Number.isFinite(x.lat)&&Number.isFinite(x.lng)&&Math.abs(x.lat)<=90&&Math.abs(x.lng)<=180;
function journalDistance(a,b){if(!jp(a)||!jp(b))return null;const rad=Math.PI/180,dy=(b.lat-a.lat)*rad,dx=(b.lng-a.lng)*rad;return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.sin(dy/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dx/2)**2)));}
function journalCategory(r){const x=String(r.category||'').toLowerCase();return /nature|outdoor|park|adventure/.test(x)?'nature':/heritage|culture|museum/.test(x)?'culture':/food|meal|dining/.test(x)?'food':/jewish|shabbos/.test(x)?'jewish':/hotel|lodging|stay/.test(x)?'bed':'pin';}
export function formatTime12(value){const m=String(value||'').match(/^([01]\d|2[0-3]):([0-5]\d)$/);if(!m)return value||'';const hour=Number(m[1]);return (hour%12||12)+':'+m[2]+' '+(hour<12?'AM':'PM');}
// Only use chosen lodging when there is one unambiguous option; never pick a different hotel silently.
const namedRouteQuery=(name,location,country)=>[...new Set([name,location,country].map(v=>String(v||'').trim().replaceAll('|','/')).filter(Boolean))].join(', ');
export function dayRouteStops(t,date){
 const stays=t.stays||[],choose=rows=>{const actual=rows.filter(s=>s.status==='staying');return actual.length===1?actual[0]:actual.length===0&&rows.length===1?rows[0]:null;};
 const morning=stays.filter(s=>s.checkin<date&&s.checkout>=date),evening=stays.filter(s=>s.checkin<=date&&s.checkout>date);
 const start=choose(morning),end=choose(evening),base=journalBase(t,date);
 const place=(s,kind,loc)=>({name:s.name,kind,query:namedRouteQuery(s.name,s.address||s.base||loc,t.country),located:jp(s)||!!s.address||!!s.name&&!!loc,lat:s.lat,lng:s.lng});
 const items=(t.days[date]||[]).filter(r=>String(r.name||'').trim()).map(r=>({name:r.name,kind:r.category==='food'?(r.mealType||'Meal'):'Activity',query:namedRouteQuery(r.name,r.address||r.activityFacts?.place||r.place||r.city||base,r.country||t.country),located:(!r.country||tripAllowsCountry(t,r.country,date))&&(jp(r)||!!String(r.address||'').trim()||!!r.catalogRef&&!!r.activityFacts?.place),lat:r.country&&!tripAllowsCountry(t,r.country,date)?null:r.lat,lng:r.country&&!tripAllowsCountry(t,r.country,date)?null:r.lng,time:formatTime12(r.time),minutes:r.minutes}));
 if(start)items.unshift(place(start,'Start at accommodation',journalBase(t,start.checkin)));
 if(end)items.push(place(end,'Return to accommodation',journalBase(t,end.checkin)));
 return {items,ambiguous:(!start&&morning.length>1)||(!end&&evening.length>1)};
}
export function dayRouteLinks(t,date){
 const {items,ambiguous}=dayRouteStops(t,date),mode=restrictedDay(date,t)?'walking':({Driving:'driving',Walking:'walking',Transit:'transit',Cycling:'bicycling'}[t.preferences?.transport]||'driving');
 const build=segment=>{const p=new URLSearchParams({api:'1',travelmode:mode,origin:segment[0].query,destination:segment.at(-1).query});if(segment.length>2)p.set('waypoints',segment.slice(1,-1).map(r=>r.query).join('|'));return 'https://www.google.com/maps/dir/?'+p;};
 // Consumer Directions supports 9 destinations including the last; use 8 intermediate stops.
 // Mobile browser URLs support 3 intermediate stops. Public transit is pairwise.
 const routable=items.filter(r=>r.located),unlocated=items.length-routable.length;const segments=limit=>{const output=[];for(let i=0;i<routable.length-1;){let end=Math.min(i+limit-1,routable.length-1);while(end>i+1&&build(routable.slice(i,end+1)).length>2048)end--;const segment=routable.slice(i,end+1);output.push({url:build(segment),items:segment});i=end;}return output;};
 const noTravel=!(t.days[date]||[]).length&&(mode==='walking'||items.length===2&&items[0].query===items[1].query);const links=noTravel?[]:segments(mode==='transit'?2:5),appLinks=noTravel?[]:segments(mode==='transit'?2:10);
 return {items,links,appLinks,ambiguous,unlocated};
}
export function dayLeg(a,b,t,date){if(!a||!b||a.query===b.query||!(a.located||jp(a))||!(b.located||jp(b)))return null;const mode=restrictedDay(date,t)?'walking':({Driving:'driving',Walking:'walking',Transit:'transit',Cycling:'bicycling'}[t.preferences?.transport]||'driving');const km=journalDistance(a,b),miles=km===null||km<.01?null:km*0.621371,p=new URLSearchParams({api:'1',origin:a.query,destination:b.query,travelmode:mode});return {url:'https://www.google.com/maps/dir/?'+p,miles,from:a.name,to:b.name};}
const journalDuration=n=>n>=60?Math.floor(n/60)+'h'+(n%60?' '+n%60+'m':''):n+'m';
export function journalQuickNoteMarkup(date,id,value,esc){const key=date+'|'+id,note=String(value||'');return '<button type="button" class="journal-quick-note" data-action="quickVisitNoteOpen" data-id="'+esc(key)+'" data-visit-note="'+esc(key)+'" aria-label="'+(note?'Edit private note':'Add private note')+'" title="'+(note?'Edit private note':'Add private note')+'">'+'<span>Note</span></button>';}
export function journalView(t,helpers){
 const {esc,photo,formatDate,hasUndo,readOnly=false,allowPrivateNotes=!readOnly,noteForStop=(r)=>r.note||'',foodHints=()=>0,photoForStop=r=>r.storyPhotos?.[0]||r.photo||''}=helpers,all=Object.keys(t.days||{}).sort(),p=journalPrefs(t),every=all.every(d=>p.expanded.includes(d));
 const button=(html,action,id='',cls='',label='',extra='')=>'<button type="button" class="'+cls+'" data-action="'+esc(action)+'" data-id="'+esc(id)+'" '+(label?'aria-label="'+esc(label)+'" title="'+esc(label)+'" ':'')+extra+'>'+html+'</button>';
 let n=0;const numbers=new Map();for(const d of all)for(const r of t.days[d])if(jp(r)&&(!r.country||tripAllowsCountry(t,r.country,d)))numbers.set(d+'|'+r.id,++n);
 const jump='<label class="journal-jump-compact" hidden><select id="editDay" data-journal-jump aria-label="Jump to day">'+all.map((d,i)=>'<option value="'+esc(d)+'" '+(d===p.selected?'selected':'')+'>'+esc(formatDate(d))+' · Day '+(i+1)+'</option>').join('')+'</select></label>';
 const toolbar='<div class="journal-toolbar"><div class="journal-toolbar-start"><h2 class="planner-itinerary-heading">Itinerary</h2>'+jump+button(journalIcon(every?'up':'down')+'<span>'+(every?'Collapse':'Expand')+'</span>','journalExpand','','quiet journal-expand-all',every?'Collapse all days':'Expand all days')+'</div><div class="journal-tools">'+(readOnly?'':button(journalIcon('undo'),'journalUndo','','quiet journal-tool','Undo last itinerary change',hasUndo?'':'disabled'))+'<div class="journal-view-toggle" role="group" aria-label="Itinerary layout">'+button(journalIcon('list'),'journalLayout','compact','quiet','Compact view','aria-pressed="'+(p.layout==='compact')+'"')+button(journalIcon('photos'),'journalLayout','photos','quiet','Photo view','aria-pressed="'+(p.layout==='photos')+'"')+(p.layout==='compact'?button(journalIcon('route'),'journalLegs','','quiet journal-legs-toggle','Show or hide directions between stops','aria-pressed="'+p.legs+'"'):'')+'</div></div></div>';
 return '<section class="trip-journal journal-layout-'+p.layout+(p.legs&&p.layout==='compact'?' journal-has-legs':'')+'" aria-label="Trip itinerary">'+toolbar+all.map((date,i)=>{
  const rows=t.days[date]||[],base=journalBase(t,date),open=p.expanded.includes(date),badge=holidayBadge(date,t),notes=t.dayNotes?.[date]||'',detail=t.dayMeta?.[date]||{},body='journal-body-'+date;
  const dayRoutes=dayRouteLinks(t,date),routeItems=dayRoutes.items,routeOffset=routeItems[0]?.kind==='Start at accommodation'?1:0;const legMarkup=(a,b)=>{if(!p.legs||p.layout!=='compact')return '';const leg=dayLeg(a,b,t,date);if(!leg)return '';const miles=leg.miles===null?'':leg.miles<.1?'&lt;0.1 mi':'~'+leg.miles.toFixed(1)+' mi';return '<div class="journal-leg"><a href="'+esc(leg.url)+'" target="_blank" rel="noopener noreferrer" title="'+esc(leg.miles===null?'Open directions':'Approximate straight-line distance; open directions for road or walking distance')+'" aria-label="'+esc('Directions from '+leg.from+' to '+leg.to+(leg.miles===null?'':', approximate straight-line '+leg.miles.toFixed(1)+' miles'))+'">'+journalIcon('route')+(miles?'<span>'+miles+'</span>':'')+'<span aria-hidden="true">↗</span></a></div>';};const hasStay=(t.stays||[]).some(s=>s.checkin<=date&&s.checkout>=date);const inlineTools=readOnly?'':'<div class="journal-inline-tools">'+button('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span class="journal-tool-label">Activity</span>','journalAdd',date,'journal-inline-add','Add activity to day '+(i+1))+button(journalIcon('food')+(foodHints(date)?'<i class="food-idea-dot" aria-hidden="true"></i>':'')+'<span class="journal-tool-label">Meal</span>','journalMeal',date,'journal-inline-add journal-inline-meal',(foodHints(date)?foodHints(date)+' food suggestions; ':'')+'Add meal to day '+(i+1))+(!hasStay?button('<span class="journal-bed-add">'+journalIcon('bed')+'<b aria-hidden="true">+</b></span><span class="journal-tool-label">Stay</span>','journalHotel',date,'journal-inline-hotel','Find a stay for day '+(i+1)):'')+'</div>';const head='<div class="journal-day-head">'+button('<span class="journal-day-label"><small>'+esc(formatDate(date))+' · Day '+(i+1)+'</small><span class="journal-day-city"><strong title="'+esc(base)+'">'+esc(base)+'</strong>'+(badge?'<span class="journal-badge-slot">'+badge.split(' · ').map(v=>'<span class="journal-holiday'+(v.includes('Pesach')?' journal-holiday-pesach':'')+'">'+esc(v)+'</span>').join('')+'</span>':'')+'</span></span><span class="journal-count">'+(open?'':rows.length+' '+(rows.length===1?'stop':'stops'))+'</span>'+journalIcon(open?'up':'down'),'journalDay',date,'quiet journal-day-toggle',(open?'Collapse':'Expand')+' day '+(i+1)+', '+base,'aria-expanded="'+open+'" aria-controls="'+body+'"')+'<div class="journal-day-tools">'+(open&&p.layout==='compact'?inlineTools:'')+(readOnly?'':button(journalIcon('note')+((notes||detail.title||detail.description||detail.storyText||detail.storyPhotos?.length)?'<span class="note-dot"></span>':'')+'<span class="journal-tool-label">Day notes</span>','journalNote',date,'journal-note-button','Day '+(i+1)+' notes'))+'</div></div>';
  const stays=t.stays||[],checkout=stays.filter(s=>s.checkout===date),checkin=stays.filter(s=>s.checkin===date);
  const stayRow=(s,status)=>readOnly?'<div class="quiet journal-stay-row journal-stay-transition"><span class="journal-stay-symbol">'+journalIcon('bed')+'</span><span class="journal-stay-transition-label">'+esc(status)+'</span><strong>'+esc(s.name)+'</strong></div>':button('<span class="journal-stay-symbol">'+journalIcon('bed')+'</span><span class="journal-stay-transition-label">'+esc(status)+'</span><strong title="'+esc(s.name)+'">'+esc(s.name)+'</strong><small>'+esc(s.suggested&&s.status!=='staying'?'Suggested':s.status||'considering')+'</small>','journalStay',s.id,'quiet journal-stay-row journal-stay-transition',status+' '+s.name);
  const acts=rows.map((r,k)=>{
   const locked=journalLocked(r),symbol=journalCategory(r),num=numbers.get(date+'|'+r.id),leg=legMarkup(routeItems[k+routeOffset-1],routeItems[k+routeOffset]),image=photoForStop(r),note=allowPrivateNotes?noteForStop(r,date):'';
   return (p.layout==='photos'?'':leg)+'<article class="journal-card stop'+(r.country&&!tripAllowsCountry(t,r.country,date)?' journal-country-conflict':'')+'" data-journal-stop="'+esc(r.id)+'" data-index="'+k+'" data-date="'+esc(date)+'" draggable="'+(!locked&&!readOnly)+'">'+(p.layout==='photos'?'<div class="journal-media kind-'+symbol+'">'+(image?photo(image,r.name):journalIcon(symbol))+'</div>':'')+button((p.layout==='compact'?'<span class="journal-category kind-'+symbol+'">'+journalIcon(symbol)+'</span>':'')+'<span class="journal-stop-copy"><h3>'+esc(r.name)+'</h3><small>'+esc([formatTime12(r.time),r.mealType||'',r.minutes?journalDuration(Number(r.minutes)):'',r.country&&!tripAllowsCountry(t,r.country,date)?'Outside trip · '+r.country:!routeItems[k+routeOffset]?.located&&!readOnly?'Add location':''].filter(Boolean).join(' · '))+'</small>'+(allowPrivateNotes?'<small class="journal-visit-note-snippet" data-visit-note-snippet="'+esc(date+'|'+r.id)+'" '+(note?'':'hidden')+'>'+esc(String(note).trim().slice(0,100))+'</small>':'')+'</span>'+(num?'<span class="journal-map-number" aria-label="Map stop '+num+'">'+num+'</span>':''),'journalStop',date+'|'+r.id,'journal-card-open','View '+r.name)+(allowPrivateNotes?journalQuickNoteMarkup(date,r.id,note,esc):'')+(!locked&&!readOnly?'<button type="button" class="journal-grip" data-journal-grip data-action="journalStop" data-id="'+esc(date+'|'+r.id)+'" aria-label="Drag or move '+esc(r.name)+'">⠿</button>':'')+'</article>';
  }).join('');
  return '<section id="journal-'+esc(date)+'" data-editor-day="'+esc(date)+'" data-journal-day="'+esc(date)+'" class="journal-day'+(restrictedDay(date,t)?' journal-restricted':'')+(!rows.length?' journal-empty':'')+(open?' journal-open':' journal-collapsed')+(date===p.selected?' is-selected journal-selected':'')+'">'+head+'<div id="'+body+'" class="journal-day-body"'+(open?'':' hidden')+'>'+(detail.foodPlanNote?'<p class="journal-food-note">'+esc(detail.foodPlanNote)+'</p>':'')+(dayRoutes.appLinks.length===1?'<a class="journal-day-route-link journal-day-route-direct" href="'+esc(dayRoutes.appLinks[0].url)+'" target="_blank" rel="noopener noreferrer" aria-label="Open day '+(i+1)+' in Google Maps">'+journalIcon('route')+'<span>'+ (dayRoutes.unlocated?'Mapped stops route':'Full day route') +'</span></a>':dayRoutes.appLinks.length>1?button(journalIcon('route')+'<span>Day route · '+dayRoutes.appLinks.length+' parts</span>','journalDayDirections',date,'quiet journal-day-route-link','Day '+(i+1)+' directions'):'')+(!readOnly&&detail.storyPhotos?.length?'<div class="journal-story-photos">'+detail.storyPhotos.map(src=>'<div>'+photo(src,detail.title||base)+'</div>').join('')+'</div>':'')+checkout.map(s=>stayRow(s,'Check-out')).join('')+'<div class="journal-rail" data-journal-rail="'+esc(date)+'" aria-label="Day '+(i+1)+' activities">'+acts+(p.layout==='compact'&&rows.length&&routeItems.at(-1)?.kind==='Return to accommodation'?legMarkup(routeItems.at(-2),routeItems.at(-1)):'')+(p.layout==='photos'?inlineTools:'')+'</div>'+checkin.map(s=>stayRow(s,'Check-in')).join('')+'</div></section>';
 }).join('')+'</section>';
}
// Source-derived pointer / drag affordances. Only validated, unlocked existing local stops are moved.
export function wireJournalDrag(root,getTrip,move){
 let drag=null,touch=null,frame=0;
 const source=row=>{const t=getTrip(),d=row?.dataset.date,id=row?.dataset.journalStop,r=t?.days[d]?.find(s=>s.id===id);return r&&!journalLocked(r)?{trip:t.id,date:d,id}:null};
 const target=el=>{const t=getTrip(),row=el?.closest('[data-journal-stop]'),section=el?.closest('[data-journal-day]');return row?{date:row.dataset.date,index:Number(row.dataset.index)}:section?{date:section.dataset.journalDay,index:(t?.days[section.dataset.journalDay]||[]).length}:null};
 const clear=()=>root.querySelectorAll('.journal-drop-target,.journal-drop-before').forEach(el=>el.classList.remove('journal-drop-target','journal-drop-before'));
 const paint=(from,el)=>{clear();const dest=target(el),t=getTrip();if(!from||!dest||from.trip!==t?.id||!t.days[dest.date])return false;el?.closest('[data-journal-day]')?.classList.add('journal-drop-target');el?.closest('[data-journal-stop]')?.classList.add('journal-drop-before');return true};
 root.addEventListener('dragstart',e=>{drag=source(e.target.closest('[data-journal-stop]'));if(!drag){e.preventDefault();return}e.dataTransfer.setData('text/plain','itinerary activity');e.dataTransfer.effectAllowed='move'});
 root.addEventListener('dragover',e=>{if(drag&&paint(drag,e.target)){e.preventDefault();e.dataTransfer.dropEffect='move'}});
 root.addEventListener('drop',e=>{if(!drag)return;const to=target(e.target),from=drag;drag=null;clear();if(to){e.preventDefault();move(from,to)}});
 root.addEventListener('dragend',()=>{drag=null;clear()});
 function tick(){if(!touch)return;const y=touch.y;if(y<95)window.scrollBy(0,-10);else if(y>innerHeight-80)window.scrollBy(0,10);paint(touch.from,document.elementFromPoint(touch.x,y));frame=requestAnimationFrame(tick)}
 root.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const grip=e.target.closest('[data-journal-grip]'),from=grip&&source(grip.closest('[data-journal-stop]'));if(!from)return;e.preventDefault();grip.setPointerCapture(e.pointerId);touch={from,pointer:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY};frame=requestAnimationFrame(tick)});
 root.addEventListener('pointermove',e=>{if(touch?.pointer===e.pointerId){touch.x=e.clientX;touch.y=e.clientY}});
 function finish(e,apply){if(touch?.pointer!==e.pointerId)return;const from=touch.from,to=target(document.elementFromPoint(e.clientX,e.clientY)),moved=Math.hypot(e.clientX-touch.startX,e.clientY-touch.startY)>8;touch=null;cancelAnimationFrame(frame);clear();if(apply&&moved&&to)move(from,to)}
 root.addEventListener('pointerup',e=>finish(e,true));root.addEventListener('pointercancel',e=>finish(e,false));
}

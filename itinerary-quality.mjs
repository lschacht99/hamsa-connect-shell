// Authoring side only; no user data, bookings, scraping, or external calls.
// Evidence must be checked by the researcher, then this gate tests coherence and coverage.
export const PROFILES = Object.freeze({
 family: {maxStops:3,minBuffer:75,focus:['ageSuitability','restrooms','mealBreaks','roomFit']},
 solo: {maxStops:4,minBuffer:60,focus:['arrivalAccess','transport','flexibility']},
 couple: {maxStops:3,minBuffer:60,focus:['pace','sharedInterests','roomFit']},
 friends: {maxStops:4,minBuffer:60,focus:['groupCapacity','roomFit','booking']},
 active: {maxStops:3,minBuffer:90,focus:['difficulty','weather','equipment','fallback']},
 heritage: {maxStops:4,minBuffer:60,focus:['visitorAccess','context','alternatives']},
 accessible: {maxStops:3,minBuffer:90,focus:['mobility','accessibleTransport','roomFit','restrooms']}
});
const text = x => typeof x === 'string' && x.trim().length>0;
const positive = x => Number.isFinite(x)&&x>0;
const nzero = x => Number.isFinite(x)&&x>=0;
const iso = x => typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+'T00:00:00Z'))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const https = x => {try{let u=new URL(x);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false}};
const mapped = x => x&&Number.isFinite(x.lat)&&Math.abs(x.lat)<=90&&Number.isFinite(x.lng)&&Math.abs(x.lng)<=180&&text(x.address)&&https(x.coordinateSource)&&https(x.officialUrl)&&Array.isArray(x.sources)&&x.sources.some(s=>https(s.url));
const religiousAnchor = x => x?.type==='jewish'&&/chabad|synagogue|shul|prayer|minyan|congregation/i.test([x.subtype,x.name,...(x.tags||[])].join(' '));
const kosher = x => mapped(x)&&x.type==='food'&&text(x.kosher?.supervision)&&!/^\s*(unknown|unverified|none|not verified)\b/i.test(x.kosher.supervision)&&!['vegan','vegetarian','non-kosher'].includes(String(x.kosher?.type).toLowerCase());
const dayIndex = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const min = x => Number.isInteger(x)&&x>=0&&x<=1440;
const WALK_LIMIT = 30;
const dayDiff=(a,b)=>Math.floor((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/86400000);
const normalized = x=>String(x||'').trim().toLowerCase();
const routeEvidence=(v,asOf,maxAgeDays=180)=>v&&https(v.source)&&iso(v.checked)&&v.checked<=asOf&&dayDiff(v.checked,asOf)<=maxAgeDays;
function priceEvidence(p,asOf){
 return p&&positive(p.amount)&&/^[A-Z]{3}$/.test(p.currency)&&['per-room-per-night','per-room-total'].includes(p.basis)&&p.taxesFeesIncluded===true&&iso(p.checkIn)&&iso(p.checkOut)&&p.checkOut>p.checkIn&&iso(p.checked)&&p.checked<=asOf&&dayDiff(p.checked,asOf)<=30&&p.checkIn>=p.checked&&p.status==='sample-not-live'&&positive(p.adults)&&Number.isInteger(p.adults)&&positive(p.rooms)&&Number.isInteger(p.rooms)&&Number.isInteger(p.children)&&p.children>=0&&https(p.source)&&text(p.cancellation);
}
const roomNightAmount=p=>p.basis==='per-room-total'?p.amount/dayDiff(p.checkIn,p.checkOut):p.amount;
function validatedWalk(v,hotelId,anchorId,asOf,limit){return v&&v.from===hotelId&&v.to===anchorId&&v.mode==='walk'&&v.basis==='routed'&&positive(v.minutes)&&positive(v.distanceMeters)&&v.minutes<=limit&&https(v.directionsUrl)&&routeEvidence(v,asOf);}
function addIssue(list,code,where,detail){list.push({code,where,detail});}
export function reviewItinerary(plan,places,{asOf=new Date().toISOString().slice(0,10)}={}){
 if(!iso(asOf))throw new TypeError('asOf must be a valid ISO date');
 const p=plan||{}, B=[],W=[], blocker=(c,w,d)=>addIssue(B,c,w,d),warn=(c,w,d)=>addIssue(W,c,w,d);
 const byId=new Map((places||[]).map(x=>[x.id,x]));
 const profile=PROFILES[p.profile]; const party=p.party||{}, days=Array.isArray(p.days)?p.days:[], stays=Array.isArray(p.stays)?p.stays:[];
 if(!Array.isArray(p.interests)||!p.interests.length||!p.interests.every(text))blocker('interests','trip','Choose one or more distinct activity themes.');
 if(!text(p.id)||!text(p.title)||!text(p.country)||!profile||!text(p.why)||!text(p.season)||!text(p.start)||!text(p.end)||!text(p.transport))blocker('brief','trip','State a distinct traveler focus, season, entry/exit, and transport.');
 if(!positive(party.adults)||!Number.isInteger(party.adults)||!Number.isInteger(party.children)||party.children<0||!positive(party.rooms)||!Number.isInteger(party.rooms)||!text(party.roomPreference))blocker('party','trip','Set adults, children, room count and actual bed/room preference.');
 if(p.profile==='family'&&(!(party.children>0)||!text(party.childAges)))blocker('family-ages','trip','Record family ages to test activities and hotel room suitability.');
 if(p.profile==='solo'&&(party.adults!==1||party.children!==0))blocker('solo-party','trip','Solo brief must represent one traveler.');
 for(const f of profile?.focus||[])if(!text(p.profileNotes?.[f]))blocker('profile-detail','trip',`Explain ${f} for this specific traveler.`);
 if(!['weekday-template','dated'].includes(p.dateMode))blocker('calendar','trip','Choose weekday template or dated itinerary.');
 if(!days.length||days.length>30)blocker('days','trip','Supply chronological day plans.');
 if(!['observant','not-observant'].includes(p.shabbosMode))blocker('shabbos-mode','trip','Make Shabbos needs explicit.');
 if(p.dateMode==='dated'&&!iso(p.startDate))blocker('start-date','trip','Dated itinerary needs exact start date.');
 const cap=p.budget?.maxRoomPerNight,cur=p.budget?.currency;
 if(stays.length&&(!positive(cap)||!/^[A-Z]{3}$/.test(cur)||!text(p.budget?.rationale)))blocker('budget','trip','Define reasonable nightly room cap, currency and market/party rationale.');
 const maxWalk=p.maxShabbosWalkMinutes??WALK_LIMIT;
 if(!positive(maxWalk))blocker('walking-limit','trip','Set an actual walking budget appropriate to party preferences.');
 const dayNumbers=new Set(days.map(d=>d.day));
 const stayFor=d=>stays.filter(s=>s.checkInDay<=d&&s.checkOutDay>d);
 for(const s of stays){
  const w=`stay ${s.base||'?'} days ${s.checkInDay}–${s.checkOutDay}`;
  if(!text(s.base)||!Number.isInteger(s.checkInDay)||!Number.isInteger(s.checkOutDay)||s.checkInDay>=s.checkOutDay||!dayNumbers.has(s.checkInDay)||!dayNumbers.has(s.checkOutDay))blocker('stay-dates',w,'Overnight check-in/out must align exactly with route days.');
  const hset=new Set(), valid=[];let comparisonDates=null;
  for(const h of Array.isArray(s.hotels)?s.hotels:[]){
   const x=byId.get(h.placeId),anchor=byId.get(h.anchorId);const wh=w+' '+(x?.name||h.placeId||'?');
   if(!mapped(x)||x?.type!=='hotel'||normalized(x.country)!==normalized(p.country)||!https(x.officialUrl)||hset.has(h.placeId)){blocker('hotel-identity',wh,'Hotel is missing, duplicated or not exact mapped property.');continue} hset.add(h.placeId);
   if(!mapped(anchor)||normalized(anchor.country)!==normalized(p.country)||!(kosher(anchor)||religiousAnchor(anchor))||!text(h.anchorPurpose))blocker('hotel-anchor',wh,'Use exact public kosher meal/davening anchor and purpose.');
   if(!validatedWalk(h.walk,h.placeId,h.anchorId,asOf,maxWalk))blocker('hotel-walk',wh,'Exact walking directions and evidenced routed duration/distance; straight-line distance is not sufficient.');
   if(!text(h.roomFit)||!routeEvidence(h.roomEvidence,asOf)||!text(h.checkin)||!text(h.checkout)||!min(h.checkinMinute)||!min(h.checkoutMinute))blocker('hotel-room',wh,'Record room occupancy/beds and check-in/out with evidence.');
   if(!priceEvidence(h.price,asOf)||h.price.currency!==cur||h.price.adults!==party.adults||h.price.children!==party.children||h.price.rooms!==party.rooms||dayDiff(h.price.checkIn,h.price.checkOut)!==s.checkOutDay-s.checkInDay||(p.dateMode==='dated'&&iso(p.startDate)&&(dayDiff(p.startDate,h.price.checkIn)!==s.checkInDay-1||dayDiff(p.startDate,h.price.checkOut)!==s.checkOutDay-1))){
    blocker('hotel-price',wh,'Missing comparable dated all-in price for exact party/room count; mark price unknown, not cheap.');
   }else{
    const sample=[h.price.checkIn,h.price.checkOut].join('/');
    if(comparisonDates!==null&&sample!==comparisonDates)blocker('hotel-comparison-dates',wh,'Compare hotel prices on the same sample dates.');
    comparisonDates??=sample;
    const amount=roomNightAmount(h.price);
    if(amount>cap)warn('over-budget',wh,`Sample nightly rate ${amount.toFixed(2)} ${cur} exceeds cap ${cap}.`);
    else if(validatedWalk(h.walk,h.placeId,h.anchorId,asOf,maxWalk)&&mapped(anchor)&&text(h.roomFit)&&routeEvidence(h.roomEvidence,asOf)&&text(h.checkin)&&text(h.checkout))valid.push({id:h.placeId,amount,criteria:h.criteria||''});
   }
   if(!text(h.cancellation)||!text(h.priceCaveat))warn('hotel-rate-caveat',wh,'Make sample price and cancellation caveat explicit to traveler.');
   if(p.shabbosMode==='observant'&&days.some(d=>d.shabbos===true&&d.day>=s.checkInDay&&d.day<s.checkOutDay)){
    if(!text(h.shabbosAccess)||!text(h.mealBackup)||!text(h.eruvNote))blocker('shabbos-hotel',wh,'Confirm Shabbos access or list concrete questions; eruv and backup meals explicitly separate.');
    if(!['confirmed','ask-property'].includes(h.shabbosAccessStatus))blocker('shabbos-status',wh,'Clearly distinguish confirmed accommodation from property questions.');
    const prayer=byId.get(h.shabbosPrayerAnchorId),mealAnchor=byId.get(h.shabbosMealAnchorId);
    if(!mapped(prayer)||!religiousAnchor(prayer)||!validatedWalk(h.shabbosPrayerWalk,h.placeId,h.shabbosPrayerAnchorId,asOf,maxWalk)||!mapped(mealAnchor)||!(kosher(mealAnchor)||religiousAnchor(mealAnchor))||!validatedWalk(h.shabbosMealWalk,h.placeId,h.shabbosMealAnchorId,asOf,maxWalk))blocker('shabbos-anchor-walks',wh,'Verify specific Shabbos meal and prayer routes, not generic neighborhood distance.');
    if(h.shabbosAccessStatus==='ask-property')warn('hotel-shabbos-unconfirmed',wh,'Shabbos access is not verified; traveler must confirm before booking.');
   }
  }
  if(hset.size<2)blocker('hotel-shortlist',w,'Seek two exact lodging options, or hold as draft with explicit reason.');
  if(valid.length<1)blocker('hotel-affordability',w,'No evidenced lodging at or below defined budget and walk threshold.');
  if(s.recommendedHotelId&&!valid.some(h=>h.id===s.recommendedHotelId))blocker('hotel-ranking',w,'Primary recommendation must be a verified budget/anchor-fit hotel.');
  if(valid.length>1&&s.recommendedHotelId&&valid[0].id!==s.recommendedHotelId&&!text(s.rankingReason))warn('ranking-rationale',w,'Explain why the chosen hotel is best for this specific party.');
 }
 let previousWeekday=null;
 for(let i=0;i<days.length;i++){
  const d=days[i],w=`day ${d.day??i+1}`,wd=dayIndex.indexOf(d.weekday);
  if(d.day!==i+1||wd<0||!text(d.base)||!text(d.goal)||!['full','arrival','departure','shabbos','transfer'].includes(d.kind))blocker('day-order',w,'Set ordered day, real weekday, base, purpose and day type.');
  if(previousWeekday!==null&&wd!==(previousWeekday+1)%7)blocker('weekday-order',w,'Sequence consecutive weekdays, not isolated templates.');
  previousWeekday=wd;
  if(p.dateMode==='dated'&&iso(p.startDate)&&iso(d.date)){
   if(dayDiff(p.startDate,d.date)!==i||new Date(d.date+'T00:00:00Z').getUTCDay()!==wd)blocker('date-weekday',w,'Actual calendar date does not match weekday sequence.');
  }else if(p.dateMode==='dated')blocker('day-date',w,'Dated day needs an exact date.');
  if(i<days.length-1&&stayFor(d.day).length!==1)blocker('overnight',w,'Every overnight requires exactly one check-in/out-matched base.');
  if(stayFor(d.day).some(s=>normalized(s.base)!==normalized(d.base)))blocker('base-mismatch',w,'Hotel base must match planned overnight base.');
  const stops=Array.isArray(d.stops)?d.stops:[],legs=Array.isArray(d.legs)?d.legs:[],meals=Array.isArray(d.meals)?d.meals:[];
  const shabbat=p.shabbosMode==='observant'&&wd===6;
  if(shabbat&&(!d.shabbos||d.kind!=='shabbos'))blocker('shabbos-day',w,'Saturday is an explicit Shabbos rest day, not ordinary tourism.');
  if(!min(d.startMinute)||!min(d.endMinute)||d.endMinute<=d.startMinute)blocker('day-window',w,'Use internal planning window in minutes; do not publish as confirmed times.');
  if(!nzero(d.bufferMinutes)||d.bufferMinutes<(profile?.minBuffer||60))blocker('day-buffer',w,'Add profile-specific explicit buffer for rest, queues, transit and changes.');
  if(stops.filter(s=>['activity','heritage','nature'].includes(s.kind)).length>(profile?.maxStops||4))blocker('pace',w,'Too many major activities for this traveler profile.');
  if(!text(d.fallback))blocker('day-fallback',w,'Include practical fallback if a venue closes or weather changes.');
  let activityMinutes=0,travelMinutes=0,mealMinutes=0;
  const stopIds=new Set(), timetable=[];
  for(let j=0;j<stops.length;j++){
   const s=stops[j],x=byId.get(s.placeId),ws=w+' '+(x?.name||s.placeId||'?');
   if(!mapped(x)||normalized(x.country)!==normalized(p.country)||stopIds.has(s.placeId))blocker('place',ws,'Missing, duplicated or out-of-country canonical place.');
   stopIds.add(s.placeId);
   if(x?.type==='jewish'&&/chabad/i.test(x.subtype||'')&&s.kind==='activity')blocker('chabad-not-activity',ws,'Chabad is a meal/prayer/contact resource, not tourism.');
   if(!positive(s.durationMinutes)||!routeEvidence(s.visitEvidence,asOf)||!min(s.startMinute)||!min(s.endMinute)||s.endMinute-s.startMinute<s.durationMinutes)blocker('visit-window',ws,'Supply realistic duration, internally allocated start/end, source/date.');
   else {activityMinutes+=s.durationMinutes;timetable.push([s.startMinute,s.endMinute,s.placeId]);}
   if(!Array.isArray(s.openWeekdays)||!s.openWeekdays.includes(d.weekday)||!min(s.opensMinute)||!min(s.closesMinute)||s.startMinute<s.opensMinute||s.endMinute>s.closesMinute)blocker('opening',ws,'Visit overlaps unknown/closed hours; verify particular weekday and reservation.');
   if(!text(s.bookingNote))warn('booking',ws,'Add admission/reservation/queue specifics; unknown is not free.');
   if(shabbat&&(!['rest','walk','prayer'].includes(s.kind)||s.electronicRequired||s.paidEntry))blocker('shabbos-activity',ws,'Only compatible non-ticketed walking/rest/prayer during Shabbos.');
  }
  for(const l of legs){
   if(!text(l.from)||!text(l.to)||!['walk','transit','drive','taxi','rail','ferry','flight'].includes(l.mode)||!positive(l.minutes)||!['routed','operator-timetable'].includes(l.basis)||!routeEvidence(l,asOf)||!https(l.directionsUrl))blocker('leg-evidence',w,'Every actual transfer needs mode, exact endpoints, source and documented duration.');
   else travelMinutes+=l.minutes;
   if(shabbat&&l.mode!=='walk')blocker('shabbos-transport',w,'No motorized or electronic-dependent transport during Shabbos.');
  }
  // Visits and meals can be kept in one sequence without counting an identical venue twice.
  const ordered=Array.isArray(d.sequence)?d.sequence:[];
  if(!Array.isArray(ordered)||ordered.length<2||ordered[0]!==d.startAnchor||ordered.at(-1)!==d.endAnchor||!mapped(byId.get(d.startAnchor))||!mapped(byId.get(d.endAnchor)))blocker('anchors',w,'Start and finish at actual hotel/arrival/departure/public anchor.');
  const tonight=stayFor(d.day)[0],lastNight=stayFor(d.day-1)[0];
  if(tonight?.recommendedHotelId&&d.endAnchor!==tonight.recommendedHotelId)blocker('night-return-anchor',w,'End at the selected hotel for tonight.');
  if(lastNight?.recommendedHotelId&&d.startAnchor!==lastNight.recommendedHotelId)blocker('morning-hotel-anchor',w,'Start from the chosen previous-night hotel.');
  for(const s of stops)if(!ordered.includes(s.placeId))blocker('sequence-stop',w,`Unscheduled stop ${s.placeId}.`);
  for(let j=1;j<ordered.length;j++)if(ordered[j]!==ordered[j-1]&&!legs.some(l=>l.from===ordered[j-1]&&l.to===ordered[j]))blocker('leg-missing',w,`Missing leg ${ordered[j-1]} → ${ordered[j]}.`);
  const required=d.kind==='arrival'?['dinner']:d.kind==='departure'?['breakfast']:['breakfast','lunch','dinner'];
  for(const kind of required)if(!meals.some(m=>m.kind===kind))blocker('meal-missing',w,`Plan ${kind} or explicitly sourced practical alternative.`);
  for(const m of meals){
   const pm=byId.get(m.placeId),wm=w+' '+(m.kind||'meal');
   if(!['restaurant','reserved-shabbos-meal','grocery','packed-from-provisions','hotel-self-catering'].includes(m.method)||!routeEvidence(m.evidence,asOf)||!text(m.logistics)||!positive(m.durationMinutes)||!min(m.startMinute)||!min(m.endMinute)||m.endMinute-m.startMinute<m.durationMinutes||!text(m.backup))blocker('meal-logistics',wm,'Meal needs actual source, allocated time and a usable backup.');
   else{mealMinutes+=m.durationMinutes;timetable.push([m.startMinute,m.endMinute,m.placeId||m.kind]);}
   if(!kosher(pm)&&!(m.method==='reserved-shabbos-meal'&&mapped(pm)&&religiousAnchor(pm)&&text(m.kosherEvidence)))blocker('meal-kosher',wm,'Use branch-specific kosher restaurant/grocery or documented community meal; vegan is not kosher.');
   if(['packed-from-provisions','hotel-self-catering'].includes(m.method)&&!text(m.provisionsTiming))blocker('provisions-timing',wm,'Identify when and where provisions are bought before they are needed.');
   if(shabbat&&!['reserved-shabbos-meal','packed-from-provisions','hotel-self-catering'].includes(m.method))blocker('shabbos-meal',wm,'Pre-arranged meal or pre-purchased provisions, not shopping/restaurant payment on Shabbos.');
   if(['restaurant','grocery','reserved-shabbos-meal'].includes(m.method)&&!ordered.includes(m.placeId))blocker('sequence-meal',wm,'Meal venue must be physically in day route.');
   if(m.method==='restaurant'&&(!m.openWeekdays?.includes(d.weekday)||!min(m.opensMinute)||!min(m.closesMinute)||m.startMinute<m.opensMinute||m.endMinute>m.closesMinute))blocker('meal-open',wm,'Restaurant operating window not evidenced or meal outside hours.');
  }
  timetable.sort((a,b)=>a[0]-b[0]);
  for(let j=0;j<timetable.length;j++){
   const t=timetable[j];
   if(t[0]<d.startMinute||t[1]>d.endMinute||(j&&t[0]<timetable[j-1][1]))blocker('schedule-overlap',w,`Overlapping or outside-window activity/meal ${t[2]}.`);
  }
  let lastEnd=d.startMinute, accumulatedTravel=0, lastAnchor=ordered[0], consumed=new Set();
  for(let j=0;j<ordered.length;j++){
   const a=ordered[j];if(j){const l=legs.find(l=>l.from===ordered[j-1]&&l.to===a);if(l&&positive(l.minutes))accumulatedTravel+=l.minutes;}
   const next=timetable.find((t,k)=>!consumed.has(k)&&t[2]===a&&t[0]>=lastEnd);
   if(next){if(next[0]-lastEnd<accumulatedTravel)blocker('leg-time-window',w,`Not enough time between ${lastAnchor} and ${a} for documented travel.`);consumed.add(timetable.indexOf(next));lastEnd=next[1];lastAnchor=a;accumulatedTravel=0;}
  }
  if(min(d.endMinute)&&lastEnd+accumulatedTravel>d.endMinute)blocker('return-time',w,'Return/end transfer does not fit before end of day.');
  if(min(d.startMinute)&&min(d.endMinute)&&activityMinutes+travelMinutes+mealMinutes+(d.bufferMinutes||0)>d.endMinute-d.startMinute)blocker('day-overloaded',w,'Visits + measured travel + meals + buffer exceed day envelope.');
  if(p.shabbosMode==='observant'&&wd===5){
   const f=d.friday||{};
   if(!text(f.provisionPlan)||!text(f.mealReservation)||!text(f.checkInPlan)||!positive(f.minutesBeforeCandleLighting)||f.minutesBeforeCandleLighting<90)blocker('friday-prep',w,'Complete hotel check-in, kosher food and meal plan at least 90 min before candle lighting.');
   if(p.dateMode==='dated'){
    if(!routeEvidence(f.localTime,asOf)||!min(f.candleLightingMinute)||!min(f.readyMinute)||f.readyMinute>f.candleLightingMinute-90)blocker('friday-time',w,'Use date/location-specific candle-lighting source and a distinct pre-Shabbos ready time, not evening meal end time.');
    const recommended=tonight?.hotels?.find(h=>h.placeId===tonight.recommendedHotelId);
    if(tonight?.checkInDay===d.day&&recommended&&(!min(recommended.checkinMinute)||recommended.checkinMinute>f.readyMinute)&&!(f.earlyCheckInConfirmed===true&&routeEvidence(f.earlyCheckInEvidence,asOf)))blocker('friday-hotel-checkin',w,'Normal hotel check-in misses planned Shabbos buffer; arrive Thursday or confirm earlier room access before booking.');
    for(const l of legs)if(l.mode!=='walk'&&(!min(l.startMinute)||!min(l.endMinute)||l.endMinute>f.readyMinute))blocker('friday-late-transport',w,'Friday motorized legs must end before the preparation deadline.');
    for(const m of meals)if(m.startMinute>=f.candleLightingMinute&&['restaurant','grocery'].includes(m.method))blocker('friday-meal-after-candles',w,'Friday night dinner must be reserved/prepared before Shabbos.');
   }else for(const l of legs)if(l.mode!=='walk'&&l.period!=='before-shabbos')blocker('friday-template-transport',w,'Friday template must explicitly place motorized travel before Shabbos.');
   if(p.dateMode==='weekday-template'&&!text(f.relativeTiming))blocker('friday-template',w,'Use relative candle-lighting timing; no invented clock time.');
  }
 }
 if(!text(p.budget?.costNotes))warn('costs','trip','Separate room/night, per-person admission, transport, meal cost and unknowns.');
 const score=Math.max(0,100-B.length*8-W.length*3);
 return {readiness:B.length?'draft':'ready-for-editor-review',score,blockers:B,warnings:W,counts:{days:days.length,stays:stays.length,hotels:stays.reduce((n,s)=>n+(s.hotels?.length||0),0)}};
}
export function auditLegacyRoutes(routes,places){
 const ids=new Map(places.map(p=>[p.id,p]));
 return routes.map(r=>{
  const days=r.days||[],stops=days.flatMap(d=>d.placeIds||[]).map(id=>ids.get(id));
  return {id:r.id,country:r.country,title:r.title,dayCount:days.length,overnightBases:[...new Set(days.slice(0,-1).map(d=>d.overnight).filter(x=>text(x)&&!/^departure$/i.test(x)))],mappedStopOccurrences:stops.filter(mapped).length,stopOccurrences:stops.length,explicitHotelStops:stops.filter(s=>s?.type==='hotel').length,hasFoodPlan:text(r.foodPlan)||text(r.kosherPlan),hasShabbosPlan:text(r.shabbosPlan),dossier:!!r.qualityDossier,audienceNote:text(r.audience),status:r.qualityDossier?'check-dossier':'legacy-suggestion-needs-dossier'};
 });
}

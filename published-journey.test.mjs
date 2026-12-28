import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const code=readFileSync(new URL('./published-journey.js',import.meta.url),'utf8');const {explicitMapCoordinates,mappedJourneyTrip,journeyCoverage,buildPublishedJourney}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const yes=[['https://www.google.com/maps/search/?api=1&query=35.123,139.19',35.123,139.19],['https://maps.google.com/?q=35.5,139.2',35.5,139.2],['https://www.google.com/maps/place/Temple/@35.5,139.2,12z/data=!3d35.6!4d139.3',35.6,139.3]];
for(const [url,lat,lng] of yes)assert.deepEqual(explicitMapCoordinates(url),{lat,lng},url);
for(const url of ['https://www.google.com/maps/place/Temple/@35.5,139.2,12z','https://maps.app.goo.gl/foo','https://www.google.com/maps/dir/?destination=35.6,139.3','https://www.google.com/maps/search/?api=1&query=Temple','https://google.com.evil.example/maps?q=35.6,139.3','https://www.google.com/maps/search/%ZZ'])assert.equal(explicitMapCoordinates(url),null,url);
const d='2027-01-01',t={id:'mixed',title:'Mixed',country:'Japan',days:{[d]:[{id:'a',name:'A',lat:35,lng:139},{id:'b',name:'Unmapped',source:'https://www.google.com/maps/search/?api=1&query=Temple'},{id:'c',name:'C',source:yes[0][0]}]}},mapped=mappedJourneyTrip(t);
assert.equal(mapped.days[d][1].lat,undefined);assert.equal(mapped.days[d][2].lat,35.123);assert.equal(t.days[d][2].lat,undefined);assert.equal(journeyCoverage(mapped).eligible,true);
const stops=buildPublishedJourney(mapped).chapters[0].stops;assert.deepEqual(stops.map(s=>s.name),['A','Unmapped','C']);assert.deepEqual(stops.map(s=>s.unmapped),[false,true,false]);assert.equal(journeyCoverage({...mapped,days:{...mapped.days,'2027-01-02':[{id:'d',name:'No anchor'}]}}).eligible,false);
assert.equal(mappedJourneyTrip(t,r=>r.id==='b'?{lat:35.4,lng:139.5}:null).days[d][1].lat,35.4);
console.log('Mixed mapped/unmapped Journey, safe explicit Maps coordinate parsing, verified canonical resolver and missing-day guard passed');
assert.equal(buildPublishedJourney({...mapped,kind:'local-story',days:{'2000-01-01':mapped.days[d]}}).chapters[0].date,'','Synthetic privacy dates are not calendar dates');assert.equal(buildPublishedJourney(mapped).chapters[0].date,d,'Real itinerary dates stay visible');

// The actual standalone pointer route functions are extracted (no DOM needed).
const html=readFileSync(new URL('./journey-lab/travel-journal/index.html',import.meta.url),'utf8');
const startFn=html.indexOf('function pointerRouteContext('),endFn=html.indexOf('function previewPointerHorizontal(');assert(startFn>=0&&endFn>startFn);
const {pointerRouteContext:ptrCtx,pointerDragPosition:ptrMove,pointerAnchorAt:ptrAnchor}=new Function(html.slice(startFn,endFn)+';return {pointerRouteContext,pointerDragPosition,pointerAnchorAt}')();
const anchors=[.18,1.22,5.65,6.01,8.4],near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' != '+b),initial=anchors[0],ctx=ptrCtx(anchors,initial);
const paused=ptrMove(anchors,ctx,initial,120,300);near(paused,.596);assert.equal(ptrAnchor(anchors,paused),-1);
const resumed=ptrCtx(anchors,paused,{origin:ctx.origin}),second=ptrMove(anchors,resumed,paused,90,300);near(second,.908);
const reversing=ptrCtx(anchors,second,{origin:ctx.origin});near(ptrMove(anchors,reversing,second,-90,300),paused);
near(ptrMove(anchors,resumed,paused,2000,300),anchors[1]);near(ptrMove(anchors,resumed,paused,-2000,300),anchors[0]);
const transfer=ptrCtx(anchors,anchors[1]);near(ptrMove(anchors,transfer,anchors[1],180,300),anchors[1]+.6*(anchors[2]-anchors[1]));near(ptrMove(anchors,transfer,anchors[1],2000,300),anchors[2]);
near(ptrMove(anchors,ptrCtx(anchors,anchors[2]),anchors[2],2000,300),anchors[3]);near(ptrMove(anchors,ptrCtx(anchors,anchors[3]),anchors[3],-2000,300),anchors[2]);
near(ptrMove(anchors,ptrCtx(anchors,anchors.at(-1)),anchors.at(-1),2000,300),anchors.at(-1));
const pointerHandler=html.slice(html.indexOf('function pointerDone(e)'),html.indexOf("journey.addEventListener('click',"));assert(!pointerHandler.includes('settleHorizontal('),'Pointer release/cancel must not start an automatic settle');
console.log('Continuous pointer progress: partial pause/resume/reverse, adjacent-stop clamp, long transfer and short segment, no automatic release settle passed');

// Bookmark bridge uses exactly the app's savedPlaces data and preserves all other fields.
const modeCode=readFileSync(new URL('./journey-lab/travel-journal/published-mode.js',import.meta.url),'utf8');
const bkBegin=modeCode.indexOf('const validPlace='),bkEnd=modeCode.indexOf('const findSavePlace=');
const {isSavedPlace,toggleSavedPlace}=new Function(modeCode.slice(bkBegin,bkEnd)+';return {isSavedPlace,toggleSavedPlace}')();
const record={id:'guide:japan:1',aliases:['japan|local','guide:japan:1']},member={member:true,savedPlaces:['japan|local','other'],trips:[{title:'Private draft'}],profile:{name:'example'}};
assert.equal(isSavedPlace(member,record),true);const removed=toggleSavedPlace(member,record);assert.deepEqual(removed.savedPlaces,['other']);assert.deepEqual(removed.trips,member.trips);assert.deepEqual(removed.profile,member.profile);assert.deepEqual(member.savedPlaces,['japan|local','other']);
const added=toggleSavedPlace(removed,record);assert.deepEqual(added.savedPlaces,['other','guide:japan:1']);assert.equal(toggleSavedPlace({...member,member:false},record),null);assert.equal(toggleSavedPlace(member,null),null);
const savedStop=buildPublishedJourney(mapped,{savePlace:r=>r.id==='a'?record:null}).chapters[0].stops;assert.deepEqual(savedStop[0].savePlace,record);assert.equal(savedStop[1].savePlace,null);assert.equal(savedStop[2].savePlace,null);
assert(readFileSync(new URL('./state.js',import.meta.url),'utf8').includes("KEY='hn-portable-shell-review-v1'"));
console.log('Published bookmark bridge: same canonical savedPlaces, alias removal, guest gate, unchanged private drafts, linked stop only passed');
// Day story/photos are an optional, independent opening, never attributed to a particular activity.
const daily=buildPublishedJourney({...mapped,dayMeta:{[d]:{base:'Tokyo',title:'Our day in Tokyo',storyText:'Day-level reflection',publishedNote:'Day-level private note selected for publication',foodPlanNote:'Bring lunch'}}},{author:'Published traveler',photoURL:x=>x,dayImages:()=>[{photo:'https://example.test/day.jpg',photoAlt:'Day upload',personal:true}],sharedImages:r=>r.id==='a'?[{photo:'https://example.test/activity.jpg',photoAlt:'Activity upload',personal:true}]:[]}).chapters[0].stops;
assert.equal(daily[0].dayJournal.entries[0].author,'Published traveler');assert.equal(daily[0].dayJournal.entries[0].text,'Day-level reflection');assert.equal(daily[0].dayJournal.entries[1].text,'Day-level private note selected for publication');assert.equal(daily[0].dayJournal.photos[0].url,'https://example.test/day.jpg');assert.equal(daily[0].photos[0].url,'https://example.test/activity.jpg');assert.equal(daily[0].photos.length,1);assert.equal(daily[1].dayJournal,undefined);assert.equal(daily[2].dayJournal,undefined);assert.equal(daily[0].dayJournal.practical,'Bring lunch');
assert.equal(buildPublishedJourney(mapped).chapters[0].stops[0].dayJournal,undefined,'No invented daily journal');
console.log('Day journal belongs to first day opening only; notes/photos preserve provenance, activity gallery remains separate, optional journal not fabricated');
const distanceBegin=html.indexOf('function journeyDistanceKm('),distanceEnd=html.indexOf('function memoryGeography(');
const {journeyDistanceKm,defaultJourneyMode}=new Function(html.slice(distanceBegin,distanceEnd)+';return {journeyDistanceKm,defaultJourneyMode}')();
const ny={lat:40.75,lng:-73.98},walkable={lat:40.76,lng:-73.98},driveable={lat:40,lng:-74},distant={lat:25.77,lng:-80.19};
assert(journeyDistanceKm(ny,walkable)<1.6);assert.deepEqual(defaultJourneyMode('unknown',ny,walkable),{mode:'walk',inferred:true});assert.deepEqual(defaultJourneyMode('unknown',ny,driveable),{mode:'car',inferred:true});assert.deepEqual(defaultJourneyMode('unknown',ny,distant),{mode:'plane',inferred:true});assert.deepEqual(defaultJourneyMode('train',ny,distant),{mode:'train',inferred:false});assert.deepEqual(defaultJourneyMode('unknown',ny,{...distant,unmapped:true}),{mode:'unknown',inferred:false});assert.deepEqual(defaultJourneyMode('unknown',null,distant),{mode:'unknown',inferred:false});
assert(html.includes('class="journey-opening"')&&html.includes('Begin journey')&&!html.includes('<footer>Swipe to travel</footer>'));assert(html.includes("coverState='transition'")&&html.includes('finishOpening'));
console.log('Photo entrance and explicit/inferred transport thresholds: walk/car/plane, real mode wins, unresolved stays unknown passed');
assert.deepEqual(defaultJourneyMode('bus',ny,distant),{mode:'bus',inferred:false});assert.equal(buildPublishedJourney({...mapped,days:{[d]:mapped.days[d].map((r,i)=>i===1?{...r,arriveBy:'bus'}:r)}}).chapters[0].stops[1].arriveBy,'bus');

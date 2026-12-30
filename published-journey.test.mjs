import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const code=readFileSync(new URL('./published-journey.js',import.meta.url),'utf8');const {explicitMapCoordinates,explicitGoogleMapsLink,journeyMapsLink,mappedJourneyTrip,journeyCoverage,buildPublishedJourney}=await import('./published-journey.js');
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
const horizontalCompletion=html.slice(html.indexOf('function finishPointerHorizontal('),html.indexOf('function show(index,'));
assert(!horizontalCompletion.includes('jumpDayChapter('),'Horizontal pointer/wheel/key arrival must never display a blocking day card');
const verticalNavigate=html.slice(html.indexOf('function navigate(axis,delta)'),html.indexOf('function moveStop(delta)'));
assert(verticalNavigate.includes('return jumpDayChapter(n)'),'Vertical navigation still uses the chapter transition');
console.log('Continuous pointer progress: partial pause/resume/reverse, adjacent-stop clamp, long transfer and short segment, no automatic release settle or horizontal chapter overlay passed');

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
// Same asset used by the traveler and reference catalog retains personal origin, credit, and ordering.
const duplicateSource=buildPublishedJourney(mapped,{author:'Leah',photoURL:x=>x,sharedImages:r=>r.id==='a'?[{photo:'https://example.test/activity.jpg',photoAlt:'Our photo',personal:true,author:'Moshé'},{photo:'https://example.test/second.jpg',personal:true,author:'Leah'}]:[],placeImage:r=>r.id==='a'?{photo:'https://example.test/activity.jpg',photoAlt:'Catalog place'}:null}).chapters[0].stops[0].photos;
assert.deepEqual(duplicateSource.map(x=>[x.origin,x.author,x.url]),[['Traveler photo','Moshé','https://example.test/activity.jpg'],['Traveler photo','Leah','https://example.test/second.jpg']]);

console.log('Day journal belongs to first day opening only; notes/photos preserve provenance, activity gallery remains separate, optional journal not fabricated');
const distanceBegin=html.indexOf('function journeyDistanceKm('),distanceEnd=html.indexOf('function memoryGeography(');
const {journeyDistanceKm,defaultJourneyMode}=new Function(html.slice(distanceBegin,distanceEnd)+';return {journeyDistanceKm,defaultJourneyMode}')();
const ny={lat:40.75,lng:-73.98},walkable={lat:40.76,lng:-73.98},driveable={lat:40,lng:-74},distant={lat:25.77,lng:-80.19};
assert(journeyDistanceKm(ny,walkable)<1.6);assert.deepEqual(defaultJourneyMode('unknown',ny,walkable),{mode:'walk',inferred:true});assert.deepEqual(defaultJourneyMode('unknown',ny,driveable),{mode:'car',inferred:true});assert.deepEqual(defaultJourneyMode('unknown',ny,distant),{mode:'plane',inferred:true});assert.deepEqual(defaultJourneyMode('train',ny,distant),{mode:'train',inferred:false});assert.deepEqual(defaultJourneyMode('unknown',ny,{...distant,unmapped:true}),{mode:'unknown',inferred:false});assert.deepEqual(defaultJourneyMode('unknown',null,distant),{mode:'unknown',inferred:false});
assert(html.includes('class="journey-opening"')&&html.includes('Begin journey')&&!html.includes('<footer>Swipe to travel</footer>'));assert(html.includes("coverState='transition'")&&html.includes('finishOpening'));
console.log('Photo entrance and explicit/inferred transport thresholds: walk/car/plane, real mode wins, unresolved stays unknown passed');
assert.deepEqual(defaultJourneyMode('bus',ny,distant),{mode:'bus',inferred:false});assert.equal(buildPublishedJourney({...mapped,days:{[d]:mapped.days[d].map((r,i)=>i===1?{...r,arriveBy:'bus'}:r)}}).chapters[0].stops[1].arriveBy,'bus');

const explicitMap='https://www.google.com/maps/place/Shibuya+Crossing/data=!3d35.6595!4d139.7005';
assert.equal(explicitGoogleMapsLink(explicitMap),explicitMap);
assert.equal(explicitGoogleMapsLink('https://maps.app.goo.gl/AbCdEf123456'), 'https://maps.app.goo.gl/AbCdEf123456');
for(const invalid of ['https://www.google.com/maps','https://www.google.com/maps/@35,139,15z','https://www.google.com/maps/dir/?destination=35,139','https://maps.google.com/?ll=35,139','https://www.google.com.evil.example/maps?q=foo','https://example.com/maps/place/Foo','javascript:alert(1)','https://evil@maps.google.com/?q=foo'])assert.equal(explicitGoogleMapsLink(invalid),'',invalid);
assert.equal(journeyMapsLink({name:'Place',mapUrl:explicitMap,lat:35,lng:139}),explicitMap);
assert.equal(new URL(journeyMapsLink({name:'Named place',lat:35.123,lng:139.19})).searchParams.get('query'),'35.123,139.19');
assert.equal(new URL(journeyMapsLink({name:'Named place',address:'1 Example street, Tokyo'})).searchParams.get('query'),'Named place, 1 Example street, Tokyo');
assert.equal(journeyMapsLink({name:'No exact location',lat:35,lng:139,unmapped:true}),'');
assert.equal(journeyMapsLink({name:'Private address',address:'1 Example street',private:true}),'');
assert.equal(journeyMapsLink({name:'Private accommodation',address:'1 Example street'},{localStory:true}),'');
assert.equal(journeyMapsLink({name:'Free day',category:'day',lat:35,lng:139}),'');
assert.equal(stops[1].mapLocationUrl,'','fallback map position never becomes an activity link');
assert.equal(new URL(stops[0].mapLocationUrl).searchParams.get('query'),'35,139');
assert.equal(stops[2].mapLocationUrl,yes[0][0]);
const stayStops=buildPublishedJourney({...mapped,stays:[{id:'h',name:'Public hotel',suggested:true,checkin:d,address:'2 Hotel road, Tokyo'}]}).chapters[0].stops;
assert.equal(stayStops.at(-1).unmapped,true);assert.equal(new URL(stayStops.at(-1).mapLocationUrl).searchParams.get('query'),'Public hotel, 2 Hotel road, Tokyo');
const unknownStay=buildPublishedJourney({...mapped,stays:[{id:'h',name:'Unknown stay',suggested:true,checkin:d}]}).chapters[0].stops.at(-1);
assert.equal(unknownStay.unmapped,true);assert.equal(unknownStay.mapLocationUrl,'','hotel day context is never passed off as an exact pin');
const linkBegin=modeCode.indexOf('const safeMapLink='),linkEnd=modeCode.indexOf('const bookmarkMarkup=');
const {safeMapLink,mapPinMarkup}=new Function('const esc=s=>String(s);'+modeCode.slice(linkBegin,linkEnd)+';return {safeMapLink,mapPinMarkup}')();
assert.equal(safeMapLink(explicitMap),explicitMap);
assert.equal(safeMapLink('https://www.google.com/maps/@35,139,15z'),'');
assert.equal(safeMapLink('https://www.google.com.evil.example/maps?q=foo'),'');
assert.equal(mapPinMarkup({name:'No pin',mapLocationUrl:''}),'');
const pin=mapPinMarkup({name:'Shibuya',mapLocationUrl:explicitMap});assert(pin.includes('aria-label="Open Shibuya in Google Maps"')&&pin.includes('target="_blank"')&&pin.includes('rel="noopener noreferrer"')&&pin.includes('<svg')&&!pin.includes('<span'));
assert(modeCode.includes('bookmarkMarkup(s.savePlace)+pin'),'map action follows saved-place action');
console.log('Journey map pin uses exact public Maps link, coordinates or known address, rejects invented/private locations, and renders an accessible icon beside bookmark');

// The same reviewed visitor facts reach immersive place details; no invented city facts or intermediary links.
const enriched=buildPublishedJourney({...mapped,days:{[d]:mapped.days[d].map((r,i)=>i===0?{...r,category:'sights',activityFacts:{duration:'1 hour',price:'MXN 320 general admission (published)',hours:'Closed Monday',source:'https://museum.example.org/visit',checked:'2026-12-28',practical:{booking:'Reserve in advance',logistics:'Leave large bags at coat check',reservationUrl:'https://museum.example.org/tickets',accessibility:'Some areas accessible'}},researchSources:[{url:'https://museum.example.org/access',kind:'official',claim:'Access information'}]}:i===2?{...r,category:'destination',activityFacts:{duration:'45 minutes',price:'Unknown'}}:r)}}).chapters[0].stops;
assert.equal(enriched[0].duration,'1 hour');assert.equal(enriched[0].price,'MXN 320 general admission (published)');assert.equal(enriched[0].hours,'Closed Monday');
assert(enriched[0].visitNotes.some(x=>x.label==='Booking'&&x.value==='Reserve in advance'));assert(enriched[0].visitLinks.some(x=>x.url==='https://museum.example.org/tickets'));assert.equal(enriched[0].checked,'2026-12-28');assert.equal(enriched[0].sources[0].url,'https://museum.example.org/access');
assert.equal(enriched[2].duration,undefined,'city/destination is not a timed stop');assert.equal(enriched[2].price,undefined);
const canonical=buildPublishedJourney({...mapped,days:{[d]:mapped.days[d].map((r,i)=>i===0?{...r,category:'jewish'}:r)}},{placeDetails:r=>r.id==='a'?{activityFacts:{hours:'Open weekdays',price:'Ask for current price',practical:{reservationUrl:'https://bookasher.com/place'}},community:{shabbos:'Meals by reservation',book:'https://community.example.org/shabbos',website:'https://community.example.org/'}}:null}).chapters[0].stops[0];
assert.equal(canonical.price,'');assert(canonical.visitNotes.some(x=>x.label==='Shabbos meals'));assert(canonical.visitLinks.some(x=>x.url==='https://community.example.org/shabbos'));assert(!canonical.visitLinks.some(x=>/bookasher/.test(x.url)));
assert(modeCode.includes('published-visit-facts')&&modeCode.includes('published-visit-notes')&&modeCode.includes('single-photo')&&modeCode.includes('Sources & photo credits'));
assert(html.includes('#storyDialog .published-gallery.single-photo img')&&html.includes('#richMemory:has(.published-memory)>.close'));
console.log('Immersive visitor facts, community reservations, omitted unknowns, and compact gallery controls passed.');

// Story moments only use personal images or explicitly labeled fictional examples.
// The day-level photo is never relabeled as a photo of the current place.
const start=modeCode.indexOf('const storyPreview=s=>'),end=modeCode.indexOf('window.JourneyMemoryJournal={',start);
assert(start>=0&&end>start);
const makeStoryPreview=data=>new Function('data','images','traveler','safeImage',modeCode.slice(start,end)+';return storyPreview')(data,s=>s.photos||[],p=>/traveler/i.test(p.origin)&&!/example/i.test(p.origin),s=>s);
const preview=makeStoryPreview({author:'Leah'});
const personal={url:'/personal.jpg',origin:'Traveler photo',author:'Leah',alt:'Our visit'};
const official={url:'/place.jpg',origin:'Place photo'};
const example={url:'/example.jpg',origin:'Example photo · stock',author:'Sample'};
assert.deepEqual(preview({name:'A',photos:[official,example]}).photos,[]);
assert.deepEqual(preview({name:'A',photos:[official,personal]}).photos,[{url:'/personal.jpg',alt:'Our visit',author:'Leah',example:false,day:null}]);
assert.equal(preview({name:'A',photos:[personal,{...personal,url:'/second.jpg',author:'Moshé'}]}).photos[1].author,'Moshé');
assert.equal(makeStoryPreview({author:'Example traveler',demoKind:'fictional'})({name:'A',photos:[example]}).photos[0].example,true);
const day={day:2,photos:[{...personal,origin:'Day photo · traveler'}],entries:[{author:'Leah',text:'Day reflection'}]};
assert.equal(preview({name:'A',dayJournal:day}).photos[0].day,2);
assert.equal(preview({name:'A',dayJournal:day}).dayEntry,true);
assert.deepEqual(preview({name:'A',dayJournal:day,entries:[{author:'Moshé',text:'Stop note'}]}).photos,[]);
assert.equal(preview({name:'A',dayJournal:day,entries:[{author:'Moshé',text:'Stop note'}]}).entry.author,'Moshé');
assert(html.includes('id="storyPhotoNext"')&&html.includes('story-moment')&&html.includes('prefers-reduced-motion'));
console.log('Personal photo story: attributed multi-author, fictional example labels, day vs. stop distinction, ordinary place fallback passed.');

// Position the photo away from the geographic pin and the lower journal caption.
const floatBegin=html.indexOf('function floatingStoryPosition('),floatEnd=html.indexOf('function positionStoryPhoto(',floatBegin);
const floatingStoryPosition=new Function(html.slice(floatBegin,floatEnd)+';return floatingStoryPosition')();
const mobile={width:390,height:670,photoWidth:140,photoHeight:87,cardTop:525,safeTop:160};
for(const point of [{x:195,y:300},{x:350,y:360},{x:14,y:200},null]){const p=floatingStoryPosition(mobile,point);assert(p.x>=12&&p.x+mobile.photoWidth<=mobile.width-12);assert(p.y>=mobile.safeTop&&p.y+mobile.photoHeight<=mobile.cardTop-12);}
const atPin=floatingStoryPosition(mobile,{x:194,y:275});assert(atPin.x>=218||atPin.x+140<=170,'Do not cover the active map pin');
assert(html.includes('--story-float-width:clamp(132px,36vw,188px)')&&html.includes('box-shadow:none;backdrop-filter:none'),'Photo never grows to a full-width card');
console.log('Map-first floating story photo: safe viewport position near the active pin, restrained dimensions, and compact journal caption passed.');

// Cinematic playback has a distinct route-duration policy; it does not change manual arrow/swipe timing.
const durationStart=html.indexOf('function scenePlaybackDuration('),durationEnd=html.indexOf('function glideSceneTo(',durationStart);
const sceneDuration=new Function(html.slice(durationStart,durationEnd)+';return scenePlaybackDuration')();
const pathSpan={kind:'travel',start:.18,end:.70,seg:{a:{x:1,y:2},b:{x:2,y:3}}};
assert(sceneDuration([pathSpan],0,.88)>=4000);
assert.equal(sceneDuration([],0,.36),650,'same coordinate gets no fake moving path');
assert.equal(sceneDuration([{...pathSpan,seg:null}],0,.88),2000,'context-only transfer has no invented line');
assert(html.includes('ease:t=>t,explicitPlayback:true')&&html.includes('if(sceneGliding){stopTrail();horizontalTravel=null;sceneGliding=false}'),'explicit playback follows route and pause stops movement');
console.log('Cinematic playback: full geographic segment, same-pin dissolve, pause and resume, manual swipe independent of playback passed.');

// Film captions never invent traveler notes, and the clock never adds exact times to broad labels.
const capStart=html.indexOf('function scenePhase('),capEnd=html.indexOf('function hideSceneFilm(',capStart);
const film=new Function('published',html.slice(capStart,capEnd)+';return {sceneTime,sceneTimeLabel,sceneCaptionFor,sceneExcerpt,sceneDuplicateText}')({author:'Leah',demoKind:'fictional'});
assert.equal(film.sceneTimeLabel(film.sceneTime('Morning · 9 am')),'Morning · 9:00 AM');
assert.equal(film.sceneTimeLabel(film.sceneTime('14:35')),'Afternoon · 2:35 PM');
assert.equal(film.sceneTimeLabel(film.sceneTime('Afternoon')),'Afternoon');
assert.equal(film.sceneTime('Whenever'),null);
assert.equal(film.sceneTimeLabel(film.sceneTime('Night · 10:30 pm')),'Night · 10:30 PM');
assert.equal(film.sceneCaptionFor(null,{kind:'stop',name:'A',s:{}}),null);
assert.equal(film.sceneCaptionFor(null,{kind:'stop',name:'A',s:{entries:[{author:'Moshé',text:'We took a wonderful walk here.'}],about:'A real site with gardens.'}}).credit,'Moshé · example');
assert.equal(film.sceneCaptionFor(null,{kind:'stop',name:'A',s:{travelerTips:[{text:'Reserve ahead for the morning slot.',url:'https://example.com',by:'Traveler journal'}]}}).credit,'Traveler journal');
assert.equal(film.sceneCaptionFor(null,{kind:'stop',name:'A',s:{travelerTips:[{text:'This should not be published.',url:'javascript:bad()'}]}}),null);
assert(film.sceneExcerpt('A'.repeat(200))==='');
const incomingJournal='We wandered down a beautiful winding path before stopping for coffee. The rain cleared just as we got there.';
const incomingCaption=film.sceneCaptionFor(null,{kind:'stop',name:'A',s:{entries:[{text:incomingJournal}],about:'A hillside café'}});
assert(film.sceneDuplicateText(incomingJournal,incomingCaption));assert(film.sceneDuplicateText(incomingCaption.text,incomingCaption));assert(!film.sceneDuplicateText('The terrace had a beautiful view.',incomingCaption));assert(!film.sceneDuplicateText(incomingJournal,null));
assert(html.includes('sceneDisplayedCaptions.set(span.to.id,cap)')&&html.includes('.filter(e=>!sceneDuplicateText(e.text,shownCaption))'),'Only already displayed incoming excerpts are omitted from stop playback');
assert(html.includes('sceneAdvancing=true;sceneRestId=null;hideSceneFilm();if(!jumpDayChapter(next.id))'));
assert(html.includes('if(chapterLocked){if(!sceneAdvancing)')&&html.includes('if(!next){pauseScenePlayback();showEnd();return}'));
assert(html.includes('syncSceneFilm(span,t)')&&html.includes('#sceneNarration{position:absolute;z-index:10'));
console.log('Film narration: published source provenance, safe tip URLs, scheduled/qualitative time, chapter continuation and finish passed.');

/* Multi-photo stops use the actual photo order and scale their dwell time to the content. */
const beatStart=html.indexOf('function sceneStopBeat('),beatEnd=html.indexOf('let sceneStartPhoto=',beatStart);
const stopBeat=new Function(html.slice(beatStart,beatEnd)+';return sceneStopBeat')();
assert.deepEqual(stopBeat(0,3,0),{dwell:7800,photo:0,entry:0});
assert.equal(stopBeat(2700,3,0).photo,1);
assert.equal(stopBeat(5300,3,0).photo,2);
assert.equal(stopBeat(2700,3,0,2).photo,0);
assert.equal(stopBeat(3500,0,3).entry,1);
assert.equal(stopBeat(3500,0,3).dwell,10200);
const playbackStart=modeCode.indexOf('const playbackPhotos=s=>'),playbackEnd=modeCode.indexOf(' window.JourneyMemoryJournal={',playbackStart);
const makePlayback=new Function('storyPreview','images','traveler','safeImage',modeCode.slice(playbackStart,playbackEnd)+';return {playbackPhotos,playbackEntries}');
const playback=makePlayback(preview,s=>s.photos||[],p=>/traveler/i.test(p.origin)&&!/example/i.test(p.origin),s=>s);
const licensed={...official,credit:{source:'https://example.com/photo',license:'CC BY'}};
assert.deepEqual(playback.playbackPhotos({name:'A',photos:[licensed,personal,example]}).map(p=>p.kind),['traveler','place']);
assert.equal(playback.playbackPhotos({name:'A',photos:[official,example]}).length,0);
assert.equal(playback.playbackEntries({name:'A',entries:[{text:'Stop memory'}],dayJournal:day})[0].dayEntry,false);
assert.equal(playback.playbackEntries({name:'A',dayJournal:day})[0].dayEntry,true);
assert(html.includes("if(storyMomentPhotos.length&&beat.photo!==storyMomentIndex)")&&html.includes("if(storyMomentEntries.length&&beat.entry!==storyEntryIndex)"));
console.log('Immersive stop scheduling: every eligible photo and entry has dwell time, personal photos first, licensed place fallback; day context separate.');

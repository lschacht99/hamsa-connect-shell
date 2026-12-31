import test from 'node:test';import assert from 'node:assert/strict';
import {lodgingPublicAnchors,lodgingAnchorDistance,lodgingDestinationChoice,lodgingBookingSearch,lodgingDatedBooking,lodgingNearby,lodgingDistanceLabel,lodgingRank,validStayDates,lodgingCatalog,lodgingMapPoints,lodgingRecommendation,lodgingCurated} from './lodging-search.js';
test('explicit destination, dates, guests and rooms form a safe untracked booking search',()=>{const u=new URL(lodgingBookingSearch({destination:'Koh Samui, Thailand',checkin:'2027-04-21',checkout:'2027-04-29',adults:2,rooms:1}));assert.equal(u.hostname,'www.booking.com');assert.equal(u.searchParams.get('checkin'),'2027-04-21');assert.equal(u.searchParams.get('group_adults'),'2');assert.equal(u.searchParams.get('aid'),null);assert(!validStayDates('2027-02-30','2027-03-02'));assert.equal(new URL(lodgingBookingSearch({destination:'Tokyo',checkin:'2027-06-01',checkout:'2027-05-31'})).searchParams.get('checkin'),null);});
test('tracked link not modified; direct exact property gets date options',()=>{let b={provider:'booking',url:'https://www.booking.com/hotel/th/samui-green.html',tracked:false};assert.equal(new URL(lodgingDatedBooking(b,{checkin:'2027-04-21',checkout:'2027-04-29'}).url).pathname,'/hotel/th/samui-green.html');assert.equal(lodgingDatedBooking({...b,tracked:true},{checkin:'2027-04-21',checkout:'2027-04-29'}).url,b.url)});
test('only verified nearby public venue pins, kosher food and exact country',()=>{const h={country:'Thailand',lat:10,lng:100,coordinateSource:'verified'},p={country:'Thailand',address:'public location',lat:10.001,lng:100,coordinateSource:'verified'},rows=[{...p,name:'Chabad',category:'jewish'},{...p,name:'Kosher cafe',category:'food',diet:'kosher'},{...p,lat:10,lng:100,name:'Vegan cafe',category:'food',diet:'vegan'},{...p,name:'Synagogue museum',category:'jewish',lat:10,lng:100},{...p,name:'Private Chabad',address:'',lat:10,lng:100,category:'jewish'}];const n=lodgingNearby(h,rows);assert.equal(n.community.name,'Chabad');assert.equal(n.food.name,'Kosher cafe');assert.match(lodgingDistanceLabel(n.food.distanceKm),/straight line/);assert.deepEqual(lodgingNearby({...h,coordinateSource:''},rows),{community:null,food:null})});
test('budget only includes evidence and distance ranks independently; merge aliases',()=>{const rows=[{name:'unknown'},{name:'budget',budgetEvidence:'official economy brand'},{name:'nearest',walkVerified:3}];assert.deepEqual(lodgingRank(rows,'budget').map(x=>x.name),['budget']);assert.equal(lodgingRank(rows,'closest')[0].name,'nearest');assert.equal(lodgingCatalog({name:'Samui',country:'Thailand',hotels:[{name:'Samui Green Hotel',walk:2}]},{shortlist:[{name:'Samui Green Hotel',page:'https://samuigreenhotel.com'}]}).length,1);});

test('optional map only includes verified visible hotel candidates and public related anchors; no route numbering',()=>{const p={name:'Hotel',lat:1,lng:2,coordinateSource:'public'},rows=[{...p,nearby:{community:{...p,name:'Chabad',address:'Public address',category:'jewish'}}},{name:'Unverified',lat:0,lng:0}];const pins=lodgingMapPoints(rows);assert.deepEqual(pins.map(p=>p.category),['hotel','jewish']);assert(pins.every(p=>p.number===0));assert.equal(lodgingMapPoints(rows,0).length,0)});

test('source checked Samui and Paris pins share canonical records and exact booking targets',async()=>{
 const {hotelPlaces,researchHotels}=await import('./hotel-catalog.js');
 const {cityResearch}=await import('./travel-research-data.js');
 const {hotelBookingLink,cityHotelBookingLink,officialHotelWebsite,namedBookingSearch}=await import('./booking-links.js');
 const hotels=hotelPlaces([]),samui=lodgingCatalog({id:'samui',name:'Koh Samui',country:'Thailand'},cityResearch.samui,hotels),paris=researchHotels('France');
 assert.equal(samui.length,6);assert.equal(lodgingMapPoints(samui).length,5);
 for(const h of [...samui.filter(h=>h.id),...paris]){
  assert(h.coordinateSource&&Number.isFinite(h.lat)&&Number.isFinite(h.lng));
  assert(h.id?.startsWith('hotel:')&&officialHotelWebsite(h.website));
  const booking=hotelBookingLink(h.id);if(h.id.startsWith('hotel:fr-overnight-')){assert.equal(booking,null,'Unverified exact booking listing must not be invented');const fallback=namedBookingSearch(h.name,h.city,h.country);assert(fallback.scope==='search'&&!fallback.tracked&&new URL(fallback.url).searchParams.get('ss').includes(h.name));}else assert(booking?.scope==='exact'&&!booking.tracked);
  if(h.country==='Thailand')assert.equal(booking.url,cityHotelBookingLink('samui',h.name).url);
 }
 const originalParis=paris.filter(h=>h.id.startsWith('hotel:fr-paris-ibis'));assert.equal(originalParis.length,3);assert.equal(lodgingRank(originalParis,'budget').length,3);assert.equal(paris.filter(h=>h.id.startsWith('hotel:fr-overnight-')).length,7);
 assert(samui.find(h=>h.name==='Samui Green Hotel').budgetSource);
});

test('full stays map shows multiple nearby public Jewish and kosher points only',()=>{
 const h={name:'Hotel',country:'Thailand',lat:10,lng:100,coordinateSource:'public'},p={country:'Thailand',address:'Public visitor address',lat:10.01,lng:100,coordinateSource:'public'};
 const points=lodgingMapPoints([h],12,[{...p,name:'Chabad',category:'jewish'},{...p,name:'Synagogue',category:'jewish',lat:10.02},{...p,name:'Kosher cafe',category:'food',diet:'kosher',lat:10.03},{...p,name:'Kosher market',category:'food',diet:'kosher',lat:10.04},{...p,name:'Vegan bar',category:'food',diet:'vegan'},{...p,name:'Far Chabad',category:'jewish',lat:11},{...p,name:'Private synagogue',category:'jewish',address:''}]);
 assert.deepEqual(points.map(p=>p.name),['Hotel','Chabad','Synagogue','Kosher cafe','Kosher market']);
 assert(points.every(p=>p.number===0));
});

test('city or country search resolves real destination choices across countries',()=>{const choices=[{name:'Paris',country:'France'},{name:'Paris',country:'United States'},{name:'France',country:'France'},{name:'Koh Samui',country:'Thailand'}];assert.deepEqual(lodgingDestinationChoice('Paris, France',choices,'Thailand'),choices[0]);assert.deepEqual(lodgingDestinationChoice('Koh Samui',choices,'France'),choices[3]);assert.deepEqual(lodgingDestinationChoice('France',choices,'Thailand'),choices[2]);assert.deepEqual(lodgingDestinationChoice('Lyon, France',choices,'Thailand'),{name:'Lyon',country:'France',id:''});assert.deepEqual(lodgingDestinationChoice('Paris',choices,'United States'),choices[1]);});

test('exact public focus anchors include Jewish heritage and kosher food but no private or vegan places; ranking compares selected point',()=>{const p={id:'x',name:'Shul',country:'France',city:'Paris',category:'jewish',lat:48.8,lng:2.4,address:'Public',coordinateSource:'source'};const a={...p,id:'a',name:'Kosher café',category:'food',diet:'kosher',lng:2.41};const places=[p,a,{...p,id:'v',category:'food',diet:'vegan'},{...p,id:'private',address:''},{...p,id:'other',city:'Lyon'}];assert.equal(lodgingPublicAnchors({name:'Paris',country:'France'},places).length,2);const rows=[{...p,id:'hotel-1',name:'Hotel one',lng:2.4},{...p,id:'hotel-2',name:'Hotel two',lng:2.41}];assert.equal(lodgingRank(rows,'closest',a)[0].id,'hotel-2');assert.equal(lodgingAnchorDistance({...p,coordinateSource:''},a),null);});
test('Shabbos stay notes require approved member, exact property, firsthand experience and month; pending notes are not public',async()=>{const {stayReviewMarkup,stayReviewRows,submitStayReview,withdrawStayReview}=await import('./stay-shabbos-reviews.js');const h={id:'hotel:exact-property',category:'hotel'},s={member:true,profile:{review:'approved-demo'}},draft={claims:{key:'yes',stairs:'yes'},month:'2026-12',note:'Asked for a mechanical key.',firsthand:true};assert.throws(()=>submitStayReview({},h,draft,{id:'test'}));assert.throws(()=>submitStayReview(s,h,{...draft,firsthand:false},{id:'test'}));const updated=submitStayReview(s,h,draft,{id:'test'});assert.equal(stayReviewRows(updated,h).pending.length,1);assert.equal(stayReviewRows(updated,h).approved.length,0);assert.equal(stayReviewRows({...updated,member:false},h).pending.length,0);assert.equal(stayReviewRows(updated,{...h,id:'hotel:other'}).pending.length,0);assert.match(stayReviewMarkup(updated,h,String),/Pending review/);assert.equal(withdrawStayReview(updated,h,'test').stayReviews.length,0);});

test('Tokyo shortlist has both exact property map pins, distinct from Takanawa Chabad',async()=>{
 const {hotelPlaces,findStayHotel}=await import('./hotel-catalog.js');
 const {cityResearch}=await import('./travel-research-data.js');
 const rows=lodgingCatalog({id:'tokyo',name:'Tokyo',country:'Japan'},cityResearch.tokyo,hotelPlaces([]));
 const pins=lodgingMapPoints(rows).filter(p=>p.category==='hotel');
 assert(pins.some(p=>p.name==='ENT TERRACE OMORI SANNO'&&p.lat===35.5926805));
 assert(pins.some(p=>p.name==='JR-EAST HOTEL METS OMORI'&&p.lat===35.588535));
 assert.equal(findStayHotel([],{name:'JR-EAST HOTEL METS OMORI'},'Japan').id,'hotel:jp-tokyo-mets-omori');
});
test('location form saves exact coordinates, city hotel identity and manually supplied addresses without inventing pins',async()=>{
 const {stayLocationInput,selectedStayLocation}=await import('./stay-location.js');
 const {hotelPlaces}=await import('./hotel-catalog.js');
 const {addLocalStay}=await import('./state.js');
 const {mapModel}=await import('./map-view.js');
 const hotel=selectedStayLocation(hotelPlaces([]),'JR-EAST HOTEL METS OMORI');
 const exact=stayLocationInput({hotel});
 assert.equal(exact.hotelId,hotel.id);assert.equal(exact.lat,35.588535);
 const typed=stayLocationInput({address:'Example address',pin:'https://www.google.com/maps/search/?api=1&query=35.5,139.5'});
 assert.equal(typed.lat,35.5);assert.equal(typed.lng,139.5);assert.equal(typed.locationStatus,'mapped');
 assert.equal(stayLocationInput({address:'Example address'}).locationStatus,'address-only');
 assert.equal(stayLocationInput({pin:'https://maps.app.goo.gl/Example'}).locationStatus,'address-only');
 assert.throws(()=>stayLocationInput({pin:'https://example.com'}));
 const trip={mapMode:'planner',days:{'2027-01-01':[],'2027-01-02':[],'2027-01-03':[],'2027-01-04':[]}};
 const t=addLocalStay(trip,{name:hotel.name,checkin:'2027-01-02',checkout:'2027-01-03',status:'considering',location:exact},'stay-id');
 assert.equal(t.stays[0].lat,exact.lat);
 assert.equal(mapModel(t,'2027-01-01').points.filter(p=>p.stayPin).length,0);
 assert.equal(mapModel(t,'2027-01-02').points.filter(p=>p.stayPin).length,1);
 assert.equal(mapModel(t,'2027-01-03').points.filter(p=>p.stayPin).length,1);
 assert.equal(mapModel(t,'2027-01-04').points.filter(p=>p.stayPin).length,0);
 assert.equal(mapModel(t,'all').points.filter(p=>p.stayPin).length,1);
});

test('curated stays preserve verified pins, community source and repeated independent positive traveler reports, never infer endorsement',()=>{const base={id:'hotel:verified',name:'Verified',address:'123 Main St',lat:1,lng:2,coordinateSource:'public'};const community={...base,researchSources:[{kind:'official',claim:'Community recommends downtown hotels near Woodside',url:'https://www.chabadsilverspring.com/visitors'}]};assert.equal(lodgingRecommendation(community).label,'Community recommended');assert.equal(lodgingRecommendation({...community,coordinateSource:''}),null);const neutral={...base,id:'hotel:neutral',researchSources:[{kind:'official',claim:'Hotel close to Chabad.',url:'https://hotel.example/'}]};assert.equal(lodgingRecommendation(neutral),null);const r={kind:'traveler',verified:true,recommended:true,sourceId:'a',url:'https://example.com/a'};assert.equal(lodgingRecommendation({...base,recommendations:[r,r]}),null);assert.equal(lodgingRecommendation({...base,recommendations:[r,{...r,sourceId:'b',url:'https://example.com/b'}]}).label,'Recommended by travelers');assert.deepEqual(lodgingCurated([neutral,{...base,id:'hotel:no-pin',coordinateSource:''},community]).map(h=>h.id),['hotel:verified','hotel:neutral']);});

test('Jerusalem curated researched hotels have exact booking URLs, verified pins and source provenance',async()=>{const {researchHotels}=await import('./hotel-catalog.js');const {hotelBookingLink}=await import('./booking-links.js');const rows=researchHotels('Israel');assert(rows.length>=3);for(const h of rows.filter(h=>h.id.startsWith('hotel:il-jerusalem-'))){assert(h.address&&h.coordinateSource&&h.lat>31&&h.lng>35);assert.equal(hotelBookingLink(h.id)?.scope,'exact');assert.equal(lodgingRecommendation(h),null)}assert(rows.find(h=>h.name==='Prima Palace Hotel').practical.logistics.includes('Shabbos'));});

test('country-only planner requires a city; city choices stay inside the selected country',async()=>{
 const {plannerLodgingDestination}=await import('./lodging-search.js');
 const choices=[{name:'United States',country:'United States'},{name:'Albany',country:'United States'},{name:'Paris',country:'France'}];
 assert.equal(plannerLodgingDestination('United States',choices,'United States'),null);
 assert.equal(plannerLodgingDestination('',choices,'United States'),null);
 assert.equal(plannerLodgingDestination('Paris, France',choices,'United States'),null);
 assert.deepEqual(plannerLodgingDestination('Albany, United States',choices,'United States'),choices[1]);
 assert.deepEqual(plannerLodgingDestination('Philadelphia',choices,'United States'),{id:'',name:'Philadelphia',country:'United States'});
});
test('planner accommodation uses active city and continuous uncovered nights, not the first city in a country',async()=>{
 const {plannerStayDay,plannerStayRange,plannerStayDatesAllowed}=await import('./lodging-search.js');
 const days=Object.fromEntries(['2027-01-04','2027-01-05','2027-01-06','2027-01-07','2027-01-08'].map(d=>[d,[]]));
 const t={country:'United States',days,selectedDay:'2027-01-06',dayMeta:{'2027-01-04':{base:'Albany'},'2027-01-05':{base:'Albany'},'2027-01-06':{base:'Brooklyn'},'2027-01-07':{base:'Brooklyn'}}};
 const range=plannerStayRange(t,d=>plannerStayDay(t,d));
 assert.deepEqual(range,{country:'United States',city:'Brooklyn',date:'2027-01-06',end:'2027-01-08',planner:true});
 assert.equal(plannerStayRange(t,d=>plannerStayDay(t,d),'2027-01-04').end,'2027-01-05');
 assert.equal(plannerStayRange(t,d=>plannerStayDay(t,d),'2027-01-08').end,'');
 assert.equal(plannerStayDatesAllowed({checkin:range.date,checkout:range.end},Object.keys(t.days)),true);
 assert.equal(plannerStayDatesAllowed({checkin:'2027-01-08',checkout:'2027-01-09'},Object.keys(t.days)),false);
 const loose={country:'United States',days,selectedDay:'2027-01-04'};
 assert.equal(plannerStayRange(loose,d=>plannerStayDay(loose,d)).city,'');
 assert.equal(plannerStayRange(loose,d=>plannerStayDay(loose,d)).end,'2027-01-08');
 const inf={...loose,days:{...days,'2027-01-04':[{catalogRef:'albany-1'},{catalogRef:'albany-2'}]}};
 assert.equal(plannerStayDay(inf,'2027-01-04',()=> 'Albany').city,'Albany');
 assert.equal(plannerStayDay(inf,'2027-01-04',r=>r.catalogRef==='albany-1'?'Albany':'Baltimore').city,'');
});

test('destination autocomplete is city-scoped, accent insensitive, mapped only and searches hotel names',async()=>{
 const {lodgingDestinationSuggestions}=await import('./lodging-search.js');
 const pin={address:'Official address',lat:1,lng:2,coordinateSource:'verified'};
 const choices=[{id:'paris',name:'Paris',country:'France'},{name:'Paris',country:'United States'},{name:'Montréal',country:'Canada'},{name:'Seaside Park',country:'United States'},{name:'United States',country:'United States'}];
 const hotels=[{...pin,id:'a',city:'Paris',country:'France',name:'Hotel Bastille'},{...pin,id:'a',city:'Paris',country:'France',name:'Hotel Bastille'},{...pin,id:'b',city:'Paris',country:'United States',name:'Texas hotel'},{...pin,id:'c',city:'Montréal',country:'Canada',name:'Hotel du Parc'},{...pin,id:'bad',city:'Seaside Park',country:'United States',coordinateSource:''}];
 assert.deepEqual(lodgingDestinationSuggestions('Par',choices,hotels,'France').map(x=>[x.name,x.country,x.count]),[['Paris','France',1]]);
 assert.equal(lodgingDestinationSuggestions('Montreal',choices,hotels)[0].name,'Montréal');
 assert.equal(lodgingDestinationSuggestions('Bastille',choices,hotels)[0].country,'France');
 assert.equal(lodgingDestinationSuggestions('Paris, USA',choices,hotels)[0].country,'United States');
 assert.equal(lodgingDestinationSuggestions('Seaside Park',choices,hotels,'United States').length,0);
 assert.equal(lodgingDestinationSuggestions('France',choices,hotels,'United States').length,0);
 assert.equal(lodgingDestinationSuggestions('',choices,hotels,'United States').length,1);
});

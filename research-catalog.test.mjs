import assert from 'node:assert/strict';
import {guidePlaceRef} from './place-index.js';
import {researchPlaces,researchRoutes} from './research-catalog-data.js';
import {guides,details,researchGuideRefs} from './catalog-data.js';
import {foodPlaces,researchFoodRefs} from './food-catalog.js';
import {example} from './public-content.js';
const ids=new Set(researchPlaces.map(p=>p.id));
assert.equal(ids.size,researchPlaces.length,'No duplicate source IDs');
for(const p of researchPlaces){
 assert(p.name&&p.country&&p.city&&p.description&&p.officialUrl.startsWith('https://')&&p.sources.length);
 assert(!/bookasher/i.test(p.officialUrl));
 assert(!Number.isFinite(p.lat)||Number.isFinite(p.lng)&&p.coordinateSource&&p.address);
 if(!p.address)assert(!p.mapsUrl&&!Number.isFinite(p.lat));
 if(p.type==='food'&&!(p.tags||[]).some(t=>/temporarily-closed|permanently-closed/.test(t)))assert(researchFoodRefs[p.id]||!guides.some(g=>g.title===p.country));
 else if(['jewish','activity'].includes(p.type)&&!(p.tags||[]).includes('temporarily-closed')&&guides.some(g=>g.title===p.country))assert(researchGuideRefs[p.id]);
}
const suggestions=example.filter(r=>r.suggestedRoute);
const references=new Set();
for(const [guide,rows] of Object.entries(details))for(const [i,row] of (rows.stops||[]).entries()) {
 const ref=guidePlaceRef(guide,row,i); references.add(ref);
 if(row.researchAdded){assert.equal(ref,guidePlaceRef(guide,row,i+1000),'New canonical IDs cannot change as the catalog grows'); assert.equal(researchGuideRefs[row.researchId],ref);}
 else assert.equal(ref,'guide:'+guide+':'+i,'Legacy saved IDs preserved');
}
for(const r of foodPlaces)references.add(r.id);
for(const route of suggestions){assert.equal(route.author.name,'Hamsa Nomads');assert.equal(route.kind,'suggested-route');const stops=Object.values(route.days).flat();assert(stops.length,route.id);assert(stops.every(s=>references.has(s.catalogRef)),route.id);assert(Object.keys(route.days).every(d=>d.startsWith('2000-')),route.id);}
assert(suggestions.some(t=>t.country==='Mexico')&&suggestions.some(t=>t.country==='France'));
console.log('Unified research projections:',researchPlaces.length,'places,',researchRoutes.length,'route drafts,',suggestions.length,'resolvable suggested routes');

import {preferredRouteWeekday} from './research-catalog.js';
assert.equal(preferredRouteWeekday([{note:'Sunday arrival'},{note:'Explore'},{note:'Tuesday tour'}]),'Sunday');
assert.equal(preferredRouteWeekday([{note:'Arrival'},{shabbosRest:true}]),'Friday');
assert.equal(preferredRouteWeekday([{weekday:'Mon'},{note:'Friday departure'}]),'');

import {researchHotels} from './hotel-catalog.js';
import {researchPesachCandidates} from './research-pesach.js';
assert.equal(researchHotels('Philippines').length,3);
for(const p of researchPesachCandidates)assert(researchGuideRefs[p.placeKey]||researchFoodRefs[p.placeKey]||foodPlaces.find(r=>r.id===p.placeKey),p.city);

import {officialHotelWebsite} from './booking-links.js';
for(const r of researchHotels())assert(officialHotelWebsite(r.website),r.name);

// Journey viability is a first-class catalog quality gate, beyond simply having Maps links.
import {journeyCoverage} from './published-journey.js';
import {routeLegs} from './map-view.js';
const pinnedStops = t => Object.values(t.days).flat().filter(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng));
const immersiveSuggestions=suggestions.filter(t=>journeyCoverage(t,routeLegs(t)).eligible);
assert(immersiveSuggestions.length>=124, 'Source-backed Journey coverage must not regress');
assert(suggestions.filter(t=>pinnedStops(t).length<2).length===0, 'All suggested routes need at least two actual map pins');
assert(suggestions.flatMap(pinnedStops).length>=771,'Source-backed mapped route stops must not regress');
console.log('Immersive suggested routes:', immersiveSuggestions.length, 'of', suggestions.length, 'mapped stop occurrences:', suggestions.flatMap(pinnedStops).length);

assert(suggestions.every(t=>typeof t.cardBlurb==='string'&&t.cardBlurb.length>=60&&t.cardBlurb.length<=115),'All Hamsa route cards carry concise editorial copy');
assert.equal(new Set(suggestions.map(t=>t.cardBlurb)).size,suggestions.length,'Route blurbs must be distinct');

// Mexico has all real visits mapped, the Shabbos chapter is explicitly identified,
// and the route carries a practical suggested rhythm rather than invented clock times.
import { buildPublishedJourney } from './published-journey.js';
const mx=suggestions.find(t=>t.title==='Mexico City: Jewish Heritage & Pyramids');
assert(mx&&Object.values(mx.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)));
const mexicoJourney=buildPublishedJourney(mx,{legs:routeLegs(mx)});
assert(mexicoJourney&&mexicoJourney.chapters[3].shabbos===true);
assert.equal(mexicoJourney.chapters[2].shabbos,false,'Friday visit to Chabad is not itself Shabbos');
assert(mexicoJourney.chapters[0].stops.some(s=>s.time.includes('Dinner')));
assert(mexicoJourney.chapters[1].stops.some(s=>s.time==='Morning'));
assert(mexicoJourney.chapters[1].stops.some(s=>s.time==='Afternoon'));

// Verified practical fields survive the guide, meal, and actual itinerary projections.
import {activityDeckRows,activityDetailsMarkup,socialDiscoveryPage} from './social-discovery.js';
import {foodAsActivity} from './food-catalog.js';
import {researchPracticalFacts} from './research-catalog.js';
const canonicalGuideRecord=id=>Object.entries(details).flatMap(([gid,d])=>(d.stops||[]).map((row,i)=>({row,ref:guidePlaceRef(gid,row,i)}))).find(x=>x.ref===researchGuideRefs[id])?.row;
const apopo=researchPlaces.find(r=>r.name==='APOPO Visitor Center');
assert(apopo);
const apopoGuide=canonicalGuideRecord(apopo.id);
assert.equal(apopoGuide.activityFacts.practical.reservation,'https://booking.apopo.org/');
assert.equal(apopoGuide.activityFacts.checked,apopo.checked);
assert.deepEqual(apopoGuide.researchSources,apopo.sources);
const candidateDeck=activityDeckRows(suggestions);
const apopoActivity=activityDeckRows([{id:'apopo-fixture',country:apopo.country,days:{'2000-01-03':[{id:'apopo',name:apopo.name,...apopoGuide}]}}])[0];
assert(apopoActivity);
const acropolis=researchPlaces.find(r=>r.name==='Acropolis of Athens');
const acropolisActivity=candidateDeck.find(a=>a.title===acropolis.name);
assert(acropolisActivity);assert.deepEqual(acropolisActivity.practical,canonicalGuideRecord(acropolis.id).activityFacts.practical);
assert.equal(acropolisActivity.checked,acropolis.checked);assert.deepEqual(acropolisActivity.researchSources,acropolis.sources);
assert.equal(apopoActivity.practical.reservation,'https://booking.apopo.org/');
assert.equal(apopoActivity.checked,apopo.checked);
assert.equal(apopoActivity.website,apopo.officialUrl);
assert.equal(apopoActivity.mapsUrl,apopo.mapsUrl);
assert.deepEqual(apopoActivity.researchSources,apopo.sources);
const apopoMarkup=activityDetailsMarkup(apopoActivity,{inline:true});
assert.match(apopoMarkup,/href="https:\/\/booking.apopo.org\/"[^>]*>Book \/ reserve/);
assert.match(apopoMarkup,/US\$10 adult/);
assert.match(apopoMarkup,/45–60 minutes/);
assert.match(apopoMarkup,/Information checked/);
assert(!apopoMarkup.includes('Published or source-attributed'));
const gallery=researchPlaces.find(r=>r.name==='National Art Gallery of The Bahamas');
const galleryGuide=canonicalGuideRecord(gallery.id);
const galleryActivity=activityDeckRows([{id:'gallery-fixture',country:gallery.country,days:{'2000-01-03':[{id:'gallery',name:gallery.name,...galleryGuide}]}}])[0];
assert(galleryActivity);
assert.equal(galleryActivity.practical.logistics,gallery.practical.logistics);
const galleryMarkup=activityDetailsMarkup(galleryActivity,{inline:true});
assert.match(galleryMarkup,/Adult admission \$10/);
assert.match(galleryMarkup,/West Hill Street/);
assert.match(galleryMarkup,/Closed Mondays/);
assert(galleryMarkup.indexOf('Before you go')<galleryMarkup.indexOf('Plans for this activity'));
const glitter=researchPlaces.find(r=>r.name==='Glitter Restaurant');
const glitterActivity=foodAsActivity(foodPlaces.find(r=>r.id===researchFoodRefs[glitter.id]));
assert.equal(glitterActivity.practical.foodType,glitter.kosher.type);
assert.equal(glitterActivity.practical.foodReservationUrl,glitter.kosher.reservationUrl);
const glitterMarkup=activityDetailsMarkup(glitterActivity,{inline:true});
assert.match(glitterMarkup,/Glatt kosher advertised by hotel/);
assert.match(glitterMarkup,/https:\/\/glitter.mesa.express\//);
assert.doesNotMatch(glitterMarkup,/Reserve Shabbos meals/);
assert.deepEqual(researchPracticalFacts({practical:{unsupported:'no',hours:'covered elsewhere'},kosher:{type:'Meat'}}),{foodType:'Meat'});
const bare=activityDetailsMarkup({id:'bare',title:'Plain place',country:'France',category:'sights',practical:{}},{inline:true});
assert.doesNotMatch(bare,/Before you go|Book \/ reserve|Time to allow/);
const unsafe=activityDetailsMarkup({id:'unsafe',title:'Place',country:'France',category:'sights',practical:{reservationUrl:'javascript:alert(1)',reservation:'https://bookasher.com/tour'}},{inline:true});
assert.doesNotMatch(unsafe,/javascript|bookasher|Book \/ reserve/);
const cityDetail=activityDetailsMarkup({id:'city',title:'Paris',country:'France',category:'destination',minutes:45,duration:'45 minutes'},{inline:true});
assert.doesNotMatch(cityDetail,/Time to allow|45 min/);
const stack=activityDetailsMarkup({id:'stack',title:'Stack',country:'France',category:'sights',practical:{booking:'Booking note',ticket:'Ticket note',transport:'Transport note',season:'Season note'}},{inline:true});
assert.match(stack,/More practical information/);
assert(stack.indexOf('Season note')>stack.indexOf('More practical information'));
const galleryCard=socialDiscoveryPage({member:true,social:{}},[galleryActivity]);
assert.match(galleryCard,/Adult admission \$10/);assert.match(galleryCard,/1–3 hours/);
assert.doesNotMatch(galleryCard,/West Hill Street/);
console.log('Verified practical fields, direct links, food reservations, checked dates, omission, and concise cards passed.');
const synagogue=researchPlaces.find(r=>r.name==='Great Synagogue of Rome and Jewish Museum');
const synGuide=canonicalGuideRecord(synagogue.id);
const synActivity=activityDeckRows([{id:'synagogue-fixture',country:synagogue.country,days:{'2000-01-03':[{id:'syn',name:synagogue.name,...synGuide}]}}])[0];
const synMarkup=activityDetailsMarkup(synActivity,{inline:true});
assert.match(synMarkup,/activity-summary/);
assert(synMarkup.includes(synagogue.description));
assert.match(synMarkup,/Shabbos meals/);
assert(synMarkup.includes(synagogue.photos[0].credit.author),'Community photo attribution retained');
assert.match(glitterMarkup,/Upmarket Glatt kosher Argentine grill/,'Distinct restaurant description retained');
assert.doesNotMatch(glitterMarkup,/activity-summary[^>]*>Dine in ·/);
import {activityFactSignals} from './social-discovery.js';
assert.deepEqual(activityFactSignals({category:'destination',minutes:45}),[]);
assert.deepEqual(activityFactSignals({category:'sights',duration:'1–3 hours',price:'Adult admission $10 as published (check current pricing)'}),['Adult admission $10','1–3 hours']);
assert.deepEqual(activityFactSignals({category:'sights',price:'Unknown cost',duration:'unknown'}),[]);
console.log('Community/food unique descriptions and photo credits restored; compact reader facts omit unknowns and city durations.');

import {kosherShopping,kosherShoppingFor} from './kosher-shopping.js';
assert.equal(Object.keys(kosherShopping).length,14);
for(const [id,s] of Object.entries(kosherShopping)){assert.ok(guides.some(g=>g.id===id));assert.ok(s.authority&&s.summary&&s.checked==='2026-12-28');assert.ok(s.url.startsWith('https://'));assert.ok(s.links.every(([l,v])=>l&&v.startsWith('https://')));}
assert.equal(kosherShoppingFor('thailand').url,'https://www.thaikashrut.com/category.html/');assert.equal(kosherShoppingFor('__proto__'),null);
console.log('14 official kosher shopping references match real destination IDs; no product list copied.');

// Dec 28 map audit: all Mexico and Peru suggested trip stops resolve after legacy and reviewed-place merging.
const reviewedMexPeru=example.filter(t=>t.suggestedRoute&&['Mexico','Peru'].includes(t.country));
assert.equal(reviewedMexPeru.length,6);
for(const t of reviewedMexPeru)for(const stop of Object.values(t.days).flat()){
 assert(Number.isFinite(stop.lat)&&Number.isFinite(stop.lng)&&stop.coordinateSource&&stop.address, t.id+' unmapped stop '+stop.name);
}
const dec28MappedIds=['mexico-mexico-city-ajla-tecamachalco','mexico-san-miguel-de-allende-el-charco-del-ingenio','peru-tucume-tucume-archaeological-complex','peru-checacupe-palccoyo-rainbow-mountains','peru-puerto-maldonado-tambopata-national-reserve','mexico-mexico-city-papalote-museo-del-nino','mexico-piste-ik-kil-cenote','mexico-cabo-san-lucas-natural-history-museum','peru-cusco-san-pedro-market','peru-lima-national-museum-archaeology-anthropology-history','fr-paris-il-palazzo','fr-paris-jardin-des-plantes','fr-chamonix-mont-blanc-montenvers-mer-de-glace-railway','spain-madrid-rimmon','spain-madrid-cares','spain-madrid-fuego'];
for(const id of dec28MappedIds){const p=researchPlaces.find(p=>p.id===id);assert(p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.address&&p.coordinateSource&&p.officialUrl&&p.mapsUrl, id);assert(p.sources.some(s=>s.url===p.coordinateSource),id+' coordinate evidence');assert(researchGuideRefs[id]||researchFoodRefs[id],id+' canonical projection');}
const limaMuseum=researchPlaces.find(p=>p.id==='peru-lima-museo-judio-peru');assert(!limaMuseum.address&&!limaMuseum.mapsUrl&&!Number.isFinite(limaMuseum.lat));assert(/Monday–Thursday/.test(limaMuseum.practical.hours));

// Public visitor points: exact operator/municipal address matching, no broad destination centroids.
const reviewedPublicPins=["portugal-lisbon-coach-museum","portugal-porto-dom-luis-bridge","portugal-porto-serralves","portugal-porto-livraria-lello","portugal-porto-palacio-bolsa","portugal-porto-le-j","portugal-porto-club-j-market","za-johannesburg-kosherworld","za-sandton-strathavon-chabad","za-johannesburg-schwarma-bar","za-sandton-burger-brew","za-cape-town-checkers-sea-point","za-cape-town-spar-sea-point","za-cape-town-pick-n-pay-sea-point","za-cape-town-the-press-bar-grill","fr-carpentras-synagogue","fr-cavaillon-musee-juif-comtadin","spain-cordoba-casa-de-sefarad","spain-malaga-la-makolet","spain-malaga-carniceria-kosher","ae-dubai-rimon","ae-dubai-chlew"];
for(const id of reviewedPublicPins){const p=researchPlaces.find(r=>r.id===id);assert(p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.coordinateSource&&p.address,id);assert(p.sources.some(s=>s.url===p.coordinateSource),id+' source');assert(researchGuideRefs[id]||researchFoodRefs[id],id+' projection');}
for(const id of ['za-cape-town-checkers-sea-point','za-cape-town-spar-sea-point','za-cape-town-pick-n-pay-sea-point']){const p=researchPlaces.find(r=>r.id===id);assert.equal(p.kosher.type,'kosher-labelled sections only');assert.match(p.kosher.supervision,/not the entire shop/);}
assert.equal(researchFoodRefs['ae-dubai-meatos'],researchFoodRefs['ae-dubai-rimon']);assert(!foodPlaces.some(p=>p.researchId==='ae-dubai-meatos'));assert(!researchFoodRefs['ae-abu-dhabi-sababa']);assert(!foodPlaces.some(p=>p.researchId==='ae-abu-dhabi-sababa'));
assert.equal(researchPlaces.find(r=>r.id==='ae-dubai-chlew').coordinateAccuracy,'building');assert(!researchPlaces.find(r=>r.id==='portugal-porto-dom-luis-bridge').practical.duration);
for(const trip of suggestions.filter(t=>t.country==='Portugal'))for(const stop of Object.values(trip.days).flat())assert(Number.isFinite(stop.lat)&&Number.isFinite(stop.lng),trip.id+' '+stop.name);

// Verified UK, Polish and Romanian public venue points, certification distinctions and closure.
const decemberPublicFoodPins=["gb-london-bagels-bar-coffee-house","gb-london-bagels-bar-grill-house","gb-london-beef-bass-chelsea","gb-london-elis-pizza-golders-green","gb-london-hummus-bar-golders-green","gb-london-1070-kitchen-at-selfridges-food-hall","pl-warsaw-kosher-delight","pl-warsaw-bekef","ro-bucharest-moise-house","ro-predeal-moise-house","ro-brasov-shalom-restaurant","ro-oradea-jewish-history-museum","gb-london-kasa-bar-grill","gb-london-burger-bar-temple-fortune","gb-london-kaifeng","gb-london-beit-cafe","gb-london-novellino","gb-london-novellino-bistro","gb-london-kosher-deli-hendon"];
for(const id of decemberPublicFoodPins){const p=researchPlaces.find(r=>r.id===id);assert(p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.address&&p.coordinateSource,id);assert(p.sources.some(s=>s.url===p.coordinateSource),id+' map evidence');assert(researchFoodRefs[id]||researchGuideRefs[id],id+' projection');}
const recordById=id=>researchPlaces.find(r=>r.id===id);
assert.equal(recordById('gb-london-bagels-bar-coffee-house').kosher.type,'dairy');assert.equal(recordById('gb-london-bagels-bar-grill-house').kosher.type,'meat');assert.notEqual(researchFoodRefs['gb-london-bagels-bar-coffee-house'],researchFoodRefs['gb-london-bagels-bar-grill-house']);assert.equal(recordById('gb-london-novellino').kosher.type,'dairy');assert.equal(recordById('gb-london-novellino-bistro').kosher.type,'meat');assert.equal(recordById('gb-london-1070-kitchen-at-selfridges-food-hall').coordinateAccuracy,'building');assert.match(recordById('gb-london-1070-kitchen-at-selfridges-food-hall').kosher.type,/prepacked food only/);assert.equal(recordById('ro-predeal-moise-house').coordinateAccuracy,'building');assert.equal(recordById('ro-brasov-shalom-restaurant').coordinateAccuracy,'building');assert(!recordById('ro-cluj-napoca-muzeon').mapsUrl&&!recordById('ro-cluj-napoca-muzeon').address&&!researchGuideRefs['ro-cluj-napoca-muzeon']);

// Ten new destination hubs: exact public place evidence, full route resolution, and separate dietary categories.
import {existsSync} from 'node:fs';
import {communityRecords as reviewedCommunities} from './community-records.js';
const tenDestinations=["Canada","Australia","New Zealand","South Korea","Taiwan","Ireland","Scotland","Iceland","Georgia","Malta"];
const newReviewedPlaces=researchPlaces.filter(p=>tenDestinations.includes(p.country));
assert.equal(newReviewedPlaces.length,198);
for(const p of newReviewedPlaces){assert(Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.address&&p.coordinateSource&&p.mapsUrl,p.id);assert(p.sources.some(s=>s.url===p.coordinateSource),p.id+' coordinate evidence');assert(p.officialUrl.startsWith('https://')&&!/bookasher/.test(p.officialUrl),p.id);if(p.type==='food')assert(p.kosher&&researchFoodRefs[p.id],p.id+' diet & food projection');if(p.type==='activity'||p.type==='jewish')assert(researchGuideRefs[p.id],p.id+' guide projection');}
const tenRoutes=suggestions.filter(t=>tenDestinations.includes(t.country));assert.equal(tenRoutes.length,29);assert.equal(tenRoutes.flatMap(t=>Object.values(t.days).flat()).length,301);assert(tenRoutes.every(t=>journeyCoverage(t,routeLegs(t)).eligible));for(const t of tenRoutes)for(const s of Object.values(t.days).flat())assert(Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.address&&s.coordinateSource,t.id+' '+s.name);
for(const country of tenDestinations){const g=guides.find(g=>g.title===country);assert(g,country);assert(details[g.id]?.practical?.length>=3,country+' practical orientation');assert(details[g.id].stops.length>=10,country+' guide places');}
for(const id of ['tw-taipei-ooh-cha-cha','tw-taipei-plants','ie-dublin-cornucopia','sc-edinburgh-holycow','mt-qawra-anurakti-healthy-hub']){assert.equal(foodPlaces.find(p=>p.id===researchFoodRefs[id]).diet,'vegan');assert(!reviewedCommunities.some(c=>c.researchId===id),id+' is not kosher/community');}
const reykjavikFood=foodPlaces.find(p=>p.id===researchFoodRefs['is-reykjavik-beit-shvidler']);assert(reykjavikFood&&reykjavikFood.diet==='kosher'&&reykjavikFood.source==='https://www.jewishiceland.com/koshermeals');assert.equal(reykjavikFood.lat,64.146626);assert(researchGuideRefs['is-reykjavik-beit-shvidler']);assert(!foodPlaces.some(r=>r.country==='Malta'&&r.diet==='kosher'));
const tenPhotoPaths=["photos/research/hamsa-20261228-oradea-jewish-museum.webp","photos/research/hamsa-20261228-cn-tower.webp","photos/research/hamsa-20261228-granville-market.webp","photos/research/hamsa-20261228-capilano-bridge.webp","photos/research/hamsa-20261228-ubc-museum-anthropology.webp","photos/research/hamsa-20261228-sydney-opera-house.webp","photos/research/hamsa-20261228-auckland-museum.webp","photos/research/hamsa-20261228-sky-tower.webp","photos/research/hamsa-20261228-hobbiton.webp","photos/research/hamsa-20261228-christchurch-gardens.webp","photos/research/hamsa-20261228-milford-sound.webp","photos/research/hamsa-20261228-gyeongbokgung.webp","photos/research/hamsa-20261228-bukchon-hanok.webp","photos/research/hamsa-20261228-gamcheon-village.webp","photos/research/tw-taipei-101.webp","photos/research/tw-taipei-palace-museum.webp","photos/research/tw-new-taipei-jiufen-old-street.webp","photos/research/tw-new-taipei-shifen-waterfall.webp","photos/research/hamsa-20261228-sun-moon-lake.webp","photos/research/hamsa-20261228-irish-jewish-museum.webp","photos/research/hamsa-20261228-trinity-old-library.webp","photos/research/hamsa-20261228-cork-public-museum.webp","photos/research/hamsa-20261228-cliffs-of-moher.webp","photos/research/hamsa-20261228-garnethill-synagogue.webp","photos/research/hamsa-20261228-edinburgh-castle.webp","photos/research/hamsa-20261228-urquhart-castle.webp","photos/research/hamsa-20261228-thingvellir-hakid.webp","photos/research/is-golden-circle-geysir.webp","photos/research/is-golden-circle-gullfoss.webp","photos/research/is-south-coast-seljalandsfoss.webp","photos/research/ge-tbilisi-great-synagogue.webp","photos/research/ge-kutaisi-synagogue.webp","photos/research/ge-batumi-synagogue.webp","photos/research/mt-birgu-fort-st-angelo.webp","photos/research/mt-qrendi-hagar-qim-mnajdra.webp","photos/research/mt-gozo-ggantija.webp"];
for(const path of tenPhotoPaths){const p=researchPlaces.find(p=>p.photos?.some(x=>x.localUrl==='./'+path));const img=p?.photos?.find(x=>x.localUrl==='./'+path);assert(img?.credit?.source&&img?.credit?.author&&img?.credit?.license&&existsSync(path),path+' real credited image');}
console.log('Ten new destinations:',newReviewedPlaces.length,'mapped places,',tenRoutes.length,'routes,',tenRoutes.flatMap(t=>Object.values(t.days).flat()).length,'mapped stops,',tenPhotoPaths.length,'credited assets.');

const {researchPlaces:mergedReviewed}=await import('./research-catalog.js');
const {vietnamDepthPlaces}=await import('./vietnam-visitor-depth.js');
const {publicActivityCoordinates,publicActivityFacts}=await import('./public-content.js');
assert.equal(new Set(mergedReviewed.map(p=>p.id)).size,mergedReviewed.length);
for(const p of vietnamDepthPlaces){assert.ok(researchGuideRefs[p.id],p.id);assert.ok(Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.address&&p.coordinateSource,p.id);assert.equal(publicActivityFacts[p.name].source,p.officialUrl);assert.ok(publicActivityFacts[p.name].description.length>70);}
const women=mergedReviewed.find(p=>p.id==='vn-hanoi-womens-museum');assert.ok(women.photos.length&&Number.isFinite(women.lat));
const north=example.find(x=>x.id==='vietnam-north-central'),northFour=Object.values(north.days).slice(0,4).flat();assert.equal(northFour.length,13);assert.ok(northFour.every(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng)||publicActivityCoordinates[p.name]));
assert.ok(details.vietnam.practical.some(x=>x.title==='Ninh Binh · Jewish travel'));
console.log('Northern Vietnam: eight new linked research places, Women’s Museum pin and 13/13 first four route occurrences mapped.');

const {usaIsraelPlaces,usaIsraelRoutes}=await import('./usa-israel-depth.js');
assert.equal(usaIsraelPlaces.length,46);
for(const p of usaIsraelPlaces){assert.ok(Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.address&&p.coordinateSource&&p.officialUrl.startsWith('https://'),p.id);assert.ok(p.type==='food'?researchFoodRefs[p.id]:researchGuideRefs[p.id],p.id);}
for(const country of ['United States','Israel']){const g=guides.find(x=>x.title===country);assert.ok(g&&details[g.id].stops.length>=12);const routes=example.filter(x=>x.country===country&&x.suggestedRoute);assert(routes.length>=(country==='United States'?6:3));assert.ok(routes.flatMap(t=>Object.values(t.days).flat()).every(x=>Number.isFinite(x.lat)&&Number.isFinite(x.lng)&&x.catalogRef));}
assert.equal(usaIsraelRoutes.length,9);
assert.equal(usaIsraelPlaces.filter(p=>p.photos?.[0]?.credit?.license).length,9);
console.log('USA and Israel country guides, 46 exact mapped places, nine immersive routes and nine licensed photos passed.');

const nyNew=usaIsraelPlaces.filter(p=>['usa-nyc-shearith-israel','usa-nyc-center-jewish-history','usa-nyc-central-synagogue','usa-nyc-bialystoker','usa-nyc-midtown-chabad','usa-nyc-chabad-westside','usa-nyc-mount-sinai','usa-nyc-ohel','usa-glen-cove-hmtc','usa-nyc-mendys-jcm','usa-nyc-chocolatte-jcm','usa-nyc-malka-uws','usa-nyc-ellis-island','usa-albany-market32-kosher'].includes(p.id));
assert.equal(nyNew.length,14);
assert(nyNew.every(p=>p.sources.some(s=>s.url===p.coordinateSource)));
assert.match(nyNew.find(p=>p.id==='usa-albany-market32-kosher').kosher.supervision,/not the entire supermarket/);
assert.match(nyNew.find(p=>p.id==='usa-nyc-malka-uws').kosher.supervision,/verify renewal/);
assert(details['united-states'].practical.some(x=>x.title==='Brooklyn – Crown Heights · Jewish travel'));
const nyNewRoutes=suggestions.filter(t=>['hamsa-route-us-nyc-midtown-shabbos-4','hamsa-route-us-nyc-neighborhoods-2','hamsa-route-us-nyc-long-island-reflection-2'].includes(t.id));
assert.equal(nyNewRoutes.length,3);
for(const route of nyNewRoutes){assert(journeyCoverage(route,routeLegs(route)).eligible);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef));}
console.log('New York: 14 more reviewed locations, three mapped routes, current branch kosher sources, regional logistics.');

// Restaurant signals are exact venue IDs, not star defaults or a claim of Hamsa reviews.
const {restaurantSignals,restaurantSignalFor,restaurantSignalMarkup}=await import('./restaurant-signals.js');
assert.equal(Object.keys(restaurantSignals).length,7);
for(const [id,x] of Object.entries(restaurantSignals)){assert.ok(foodPlaces.some(p=>p.id===id));assert.ok(x.rating>0&&x.rating<=5&&x.count>0&&x.provider==='Tripadvisor'&&x.checked==='2026-12-28');assert.match(restaurantSignalMarkup({id}),/restaurant-price/);assert.match(restaurantSignalMarkup({id},{detail:true}),/External reviews and price range/);}
assert.equal(restaurantSignalMarkup({id:'food:usa-nyc-lox-jewishmuseum'}),'','Never transfer a branch rating');
assert.equal(restaurantSignalMarkup({id:'food:usa-albany-market32-kosher'}),'','No placeholder or grocery rating');
assert.equal(restaurantSignalFor({id:'__proto__'}),null);
const ratedFood=foodAsActivity(foodPlaces.find(p=>p.id==='food:usa-nyc-lox-bergson'));
assert.match(activityDetailsMarkup(ratedFood,{inline:true}),/4.1 out of 5 from 34 Tripadvisor reviews/);
assert.match(activityDetailsMarkup(ratedFood,{inline:true}),/restaurant-price/);
console.log('Restaurant rating and price provenance, branch specificity, and compact detail signals passed.');

const {brooklynDepthPlaces,brooklynDepthRoutes}=await import('./brooklyn-visitor-depth.js');
assert.equal(brooklynDepthPlaces.length,23);
assert.equal(new Set(brooklynDepthPlaces.map(p=>p.id)).size,23);
for(const p of brooklynDepthPlaces){
 assert(p.officialUrl.startsWith('https://')&&p.address&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.coordinateSource&&p.sources.some(s=>s.url===p.coordinateSource),p.id);
 if(p.type==='food')assert(p.kosher?.supervision&&researchFoodRefs[p.id],p.id);
 else if(p.type==='hotel')assert(researchHotels('United States').some(h=>h.id==='hotel:'+p.id&&h.website===p.officialUrl&&h.lat===p.lat),p.id);
 else assert(researchGuideRefs[p.id],p.id);
 for(const im of p.photos||[])assert(im.credit?.author&&im.credit?.license&&existsSync(im.localUrl.slice(2)),p.id);
}
assert.equal(brooklynDepthPlaces.filter(p=>p.photos?.length).length,6);
assert.equal(brooklynDepthRoutes.length,3);
for(const r of brooklynDepthRoutes){const route=example.find(t=>t.id==='hamsa-route-'+r.id);assert(route&&journeyCoverage(route,routeLegs(route)).eligible,r.id);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef),r.id);}
assert.match(mergedReviewed.find(p=>p.id==='usa-nyc-jcm').practical.hours,/Fri–Sat closed/);
assert(details['united-states'].practical.some(x=>x.title==='Brooklyn – Borough Park · Jewish travel'));
console.log('Brooklyn: 23 individually sourced mapped places including three hotels, six credited photos, three fully mapped routes and corrected museum schedule.');
const {queensDepthPlaces,queensDepthRoutes}=await import('./queens-visitor-depth.js');
assert.equal(queensDepthPlaces.length,23);
for(const p of queensDepthPlaces){
 assert(p.officialUrl.startsWith('https://')&&p.address&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.sources.some(s=>s.url===p.coordinateSource),p.id);
 if(p.type==='food')assert(p.kosher?.supervision&&researchFoodRefs[p.id],p.id);
 else if(p.type==='hotel')assert(researchHotels('United States').some(h=>h.id==='hotel:'+p.id&&h.website===p.officialUrl&&h.lat===p.lat),p.id);
 else assert(researchGuideRefs[p.id],p.id);
 for(const im of p.photos||[])assert(im.credit?.author&&im.credit?.license&&existsSync(im.localUrl.slice(2)),p.id);
 for(const t of p.travelerTips||[])assert(t.url&&t.by&&t.text);
}
assert.equal(queensDepthPlaces.filter(p=>p.photos?.length).length,7);
assert.equal(queensDepthRoutes.length,3);
for(const r of queensDepthRoutes){const route=example.find(t=>t.id==='hamsa-route-'+r.id);assert(route&&journeyCoverage(route,routeLegs(route)).eligible,r.id);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef),r.id);}
assert(details['united-states'].practical.some(x=>x.title==='Queens – Forest Hills and Rego Park · Jewish travel'));
console.log('Queens: 23 exact mapped places, six religious institutions, six attractions, eight food venues, three hotels and three mapped routes.');
const {longIslandDepthPlaces,longIslandDepthRoutes}=await import('./long-island-visitor-depth.js');
assert.equal(longIslandDepthPlaces.length,27);
for(const p of longIslandDepthPlaces){
 assert(p.officialUrl.startsWith('https://')&&p.address&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.sources.some(s=>s.url===p.coordinateSource),p.id);
 if(p.type==='food')assert(p.kosher?.supervision&&researchFoodRefs[p.id],p.id);
 else if(p.type==='hotel')assert(researchHotels('United States').some(h=>h.id==='hotel:'+p.id&&h.website===p.officialUrl&&h.lat===p.lat),p.id);
 else assert(researchGuideRefs[p.id],p.id);
 for(const im of p.photos||[])assert(im.credit?.author&&im.credit?.license&&existsSync(im.localUrl.slice(2)),p.id);
}
assert.equal(longIslandDepthRoutes.length,3);
for(const r of longIslandDepthRoutes){const route=example.find(t=>t.id==='hamsa-route-'+r.id);assert(route&&journeyCoverage(route,routeLegs(route)).eligible,r.id);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef),r.id);}
assert.match(longIslandDepthPlaces.find(p=>p.id==='usa-li-allegria').practical.logistics,/20 minutes/);
assert(details['united-states'].practical.some(x=>x.title==='Long Island – Five Towns · Jewish travel'));
console.log('Long Island: 27 fully mapped places, three mapped routes, exact hotel walking estimates attributed to local Chabad, verified food sources.');
const {capitalDepthPlaces,capitalDepthRoutes}=await import('./capital-region-visitor-depth.js');
assert.equal(capitalDepthPlaces.length,17);
for(const p of capitalDepthPlaces){
 assert(p.address&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.sources.some(s=>s.url===p.coordinateSource),p.id);
 if(p.type==='hotel')assert(researchHotels('United States').some(h=>h.id==='hotel:'+p.id&&h.website===p.officialUrl&&h.lat===p.lat),p.id);
 else assert(researchGuideRefs[p.id],p.id);
 for(const im of p.photos||[])assert(im.credit?.author&&im.credit?.license&&existsSync(im.localUrl.slice(2)),p.id);
}
assert.equal(capitalDepthRoutes.length,3);
for(const r of capitalDepthRoutes){const route=example.find(t=>t.id==='hamsa-route-'+r.id);assert(route&&journeyCoverage(route,routeLegs(route)).eligible,r.id);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef),r.id);}
assert(details['united-states'].practical.some(x=>x.title==='Albany – Orthodox visitor guide · Jewish travel'));
console.log('Capital Region: 17 mapped places, three lodging pins, four photos, three locally grounded tours.');
const {hudsonDepthPlaces,hudsonDepthRoutes}=await import('./hudson-valley-visitor-depth.js');
assert.equal(hudsonDepthPlaces.length,28);
for(const p of hudsonDepthPlaces){
 assert(p.address&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.sources.some(s=>s.url===p.coordinateSource),p.id);
 if(p.type==='food')assert(p.kosher?.supervision&&researchFoodRefs[p.id],p.id);
 else if(p.type==='hotel')assert(researchHotels('United States').some(h=>h.id==='hotel:'+p.id&&h.website===p.officialUrl&&h.lat===p.lat),p.id);
 else assert(researchGuideRefs[p.id],p.id);
 for(const im of p.photos||[])assert(im.credit?.author&&im.credit?.license&&existsSync(im.localUrl.slice(2)),p.id);
}
assert.equal(hudsonDepthRoutes.length,4);
for(const r of hudsonDepthRoutes){const route=example.find(t=>t.id==='hamsa-route-'+r.id);assert(route&&journeyCoverage(route,routeLegs(route)).eligible,r.id);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef),r.id);}
assert(details['united-states'].practical.some(x=>x.title==='Kingston – Shabbos and kosher food · Jewish travel'));
console.log('Hudson Valley: 28 mapped records, four routes, eight food sources, three lodging pins, and six exact-site images.');

const {njDepthPlaces,njDepthRoutes}=await import('./nj-shore-visitor-depth.js');
assert.equal(njDepthPlaces.length,29);
for(const p of njDepthPlaces){
 assert(p.address&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.sources.some(s=>s.url===p.coordinateSource),p.id);
 if(p.type==='food')assert(p.kosher?.supervision&&researchFoodRefs[p.id],p.id);
 else if(p.type==='hotel')assert(researchHotels('United States').some(h=>h.id==='hotel:'+p.id&&h.website===p.officialUrl&&h.lat===p.lat),p.id);
 else assert(researchGuideRefs[p.id],p.id);
 for(const im of p.photos||[])assert(im.credit?.author&&im.credit?.license&&existsSync(im.localUrl.slice(2)),p.id);
}
assert.equal(njDepthRoutes.length,3);
for(const r of njDepthRoutes){const route=example.find(t=>t.id==='hamsa-route-'+r.id);assert(route&&journeyCoverage(route,routeLegs(route)).eligible,r.id);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef),r.id);}
assert(details['united-states'].practical.some(x=>x.title==='Deal and Long Branch – Shabbos near the shore · Jewish travel'));
assert(njDepthPlaces.find(p=>p.id==='usa-nj-wave').lat<40.305);
assert.match(njDepthPlaces.find(p=>p.id==='usa-nj-beachliner').practical.logistics,/Dec 31 2026/);
console.log('New Jersey: 29 individually mapped places, three mapped routes, four lodging records, four licensed photos.');

const {baltimoreDepthPlaces,baltimoreDepthRoutes}=await import('./baltimore-visitor-depth.js');
assert.equal(baltimoreDepthPlaces.length,27);
for(const p of baltimoreDepthPlaces){
 assert(p.address&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.sources.some(s=>s.url===p.coordinateSource),p.id);
 if(p.type==='food')assert(p.kosher?.supervision&&researchFoodRefs[p.id],p.id);
 else if(p.type==='hotel')assert(researchHotels('United States').some(h=>h.id==='hotel:'+p.id&&h.website===p.officialUrl&&h.lat===p.lat),p.id);
 else assert(researchGuideRefs[p.id],p.id);
 for(const im of p.photos||[])assert(im.credit?.author&&im.credit?.license&&existsSync(im.localUrl.slice(2)),p.id);
}
assert.equal(baltimoreDepthRoutes.length,3);
for(const r of baltimoreDepthRoutes){const route=example.find(t=>t.id==='hamsa-route-'+r.id);assert(route&&journeyCoverage(route,routeLegs(route)).eligible,r.id);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef),r.id);}
assert(details['united-states'].practical.some(x=>x.title==='Baltimore – downtown Jewish heritage & Shabbos · Jewish travel'));
assert.match(baltimoreDepthPlaces.find(p=>p.id==='usa-balt-doubletree').practical.logistics,/outside its eruv/);
assert.match(baltimoreDepthPlaces.find(p=>p.id==='usa-balt-taam').kosher.supervision,/Apr 30 2027/);
console.log('Baltimore: 27 individually mapped places, three mapped routes, four lodging records, five licensed photos.');

const {dcDepthPlaces,dcDepthRoutes}=await import('./dc-visitor-depth.js');
assert.equal(dcDepthPlaces.length,34);
for(const p of dcDepthPlaces){
 assert(p.address&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.sources.some(s=>s.url===p.coordinateSource),p.id);
 if(p.type==='food')assert(p.kosher?.supervision&&researchFoodRefs[p.id],p.id);
 else if(p.type==='hotel')assert(researchHotels('United States').some(h=>h.id==='hotel:'+p.id&&h.website===p.officialUrl&&h.lat===p.lat),p.id);
 else assert(researchGuideRefs[p.id],p.id);
 for(const im of p.photos||[])assert(im.credit?.author&&im.credit?.license&&existsSync(im.localUrl.slice(2)),p.id);
}
assert.equal(dcDepthRoutes.length,4);
for(const r of dcDepthRoutes){const route=example.find(t=>t.id==='hamsa-route-'+r.id);assert(route&&journeyCoverage(route,routeLegs(route)).eligible,r.id);assert(Object.values(route.days).flat().every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.catalogRef),r.id);}
assert(details['united-states'].practical.some(x=>x.title==='Washington, DC – Jewish heritage and kosher meals · Jewish travel'));
assert.match(dcDepthPlaces.find(p=>p.id==='usa-dc-churchill').practical.logistics,/CHABAD/);
assert.match(dcDepthPlaces.find(p=>p.id==='usa-dc-kesher').practical.logistics,/Sunday/);
console.log('DC: 34 mapped places, four routes, six hotels and four licensed site photos.');

const {chabadStopPurpose}=await import('./research-catalog.js');
const house={category:'jewish',name:'Chabad of Test',researchSubtype:'chabad',description:'Advance kosher meal arrangements'};
assert.equal(chabadStopPurpose(house,{weekday:'Monday',note:'Reserve meals'}).resourceOnly,true);
assert.equal(chabadStopPurpose(house,{weekday:'Friday',note:'Collect kosher meals'}).resourceOnly,false);
assert.match(chabadStopPurpose(house,{weekday:'Saturday'}).communityPurpose,/Shabbos davening/);
assert.equal(chabadStopPurpose({...house,category:'food'},{weekday:'Monday'}),null);
assert.equal(chabadStopPurpose({...house,researchSubtype:'heritage museum'},{weekday:'Monday'}),null);
assert(suggestions.some(t=>Object.values(t.dayMeta).some(m=>m.description.includes('Contact ahead (not a scheduled visit)'))));
assert(suggestions.flatMap(t=>Object.values(t.days).flat()).filter(s=>s.resourceOnly).every(s=>s.communityPurpose&&!s.suggestedPeriod));
const pavee=mergedReviewed.find(p=>p.id==='fr-paris-synagogue-de-la-rue-pavee');assert(pavee.photos.some(x=>x.credit.author==='Mbzt'&&existsSync(x.localUrl.slice(2))));
const paris=example.find(t=>t.title==='Paris through Jewish history and art');assert(paris&&Object.values(paris.days).flat().some(s=>/rue Pavée/.test(s.name)&&s.photo?.endsWith('paris-rue-pavee.webp')));
console.log('Chabad practical purposes, conditional meal stops and Paris exact-site photo passed.');

// Overnight USA/Israel additions must be resolvable, mapped, sourced and fully attributable.
{
 const {usaOvernightPlaces,usaOvernightRoutes}=await import('./usa-overnight-depth.js');
 const {israelOvernightPlaces,israelOvernightRoutes}=await import('./israel-overnight-depth.js');
 const {researchPlaces:merged}=await import('./research-catalog.js');
 const {existsSync,statSync}=await import('node:fs');
 const newIds=new Set([...usaOvernightPlaces,...israelOvernightPlaces].map(p=>p.id));
 const routeIds=new Set([...usaOvernightRoutes,...israelOvernightRoutes].map(r=>'hamsa-route-'+r.id));
 const places=merged.filter(p=>newIds.has(p.id)),routes=example.filter(r=>routeIds.has(r.id));
 assert.equal(places.length,117);assert.equal(newIds.size,117);
 assert.equal(places.filter(p=>p.country==='United States').length,71);
 assert.equal(places.filter(p=>p.country==='Israel').length,46);
 assert.equal(places.filter(p=>p.type==='food').length,50);
 assert.equal(places.filter(p=>p.practical?.menuUrl).length,24);
 for(const p of places){
  assert(Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.coordinateSource&&p.address&&p.officialUrl.startsWith('https://')&&p.sources.length>=2,p.id);
  if(p.type==='food')assert(p.kosher?.supervision,p.id);
  for(const img of p.photos||[]){assert(existsSync(new URL(img.localUrl,import.meta.url))&&statSync(new URL(img.localUrl,import.meta.url)).size<200000&&img.credit.author&&img.credit.source&&img.credit.license,p.id);}
 }
 assert.equal(places.filter(p=>p.photos?.length).length,35);
 assert.equal(routes.length,9);assert(routes.every(r=>r.photo&&r.photoCredit&&journeyCoverage(r,routeLegs(r)).eligible));
 assert.equal(routes.flatMap(pinnedStops).length,54);
 assert(activityDetailsMarkup({title:'Menu test',practical:{menuUrl:'https://example.org/menu'}}).includes('Menu ↗'));
 console.log('Overnight expansion: 117 mapped records, 50 kosher listings, 24 menu links, 9 route covers, 54 mapped stops, 35 credited photos.');
}

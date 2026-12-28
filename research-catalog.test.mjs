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
 if(p.type==='food')assert(researchFoodRefs[p.id]||!guides.some(g=>g.title===p.country));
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

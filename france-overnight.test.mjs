import assert from 'node:assert/strict';
import {franceOvernightPlaces as records,franceOvernightOrientationCities} from './france-overnight-depth.js';
import {researchPlaces,projectResearchGuides,projectResearchFood,researchPracticalFacts} from './research-catalog.js';
import {researchHotels} from './hotel-catalog.js';
const counts=Object.fromEntries(['activity','food','hotel','jewish'].map(t=>[t,records.filter(p=>p.type===t).length]));
assert.deepEqual(counts,{activity:2,food:14,hotel:7,jewish:8});
assert.equal(franceOvernightOrientationCities.length,4);
assert.equal(new Set(records.map(p=>p.id)).size,records.length);
assert.equal(new Set(researchPlaces.map(p=>p.id)).size,researchPlaces.length);
for(const p of records){
 assert(researchPlaces.some(r=>r.id===p.id),p.id+' joined source catalog');
 assert(p.country==='France'&&p.city&&p.address&&p.name&&p.description);
 assert(Number.isFinite(p.lat)&&p.lat>42&&p.lat<51&&Number.isFinite(p.lng)&&p.lng>-6&&p.lng<9);
 assert.equal(p.coordinateAccuracy,'building');assert(p.coordinateSource.includes('data.geopf.fr'));
 assert(p.sources.length>=2);for(const s of p.sources)assert.equal(new URL(s.url).protocol,'https:');
 if(p.type==='food'){assert(p.kosher.supervision&&researchPracticalFacts(p).supervision);assert(p.tags.includes('kosher-food'));}
 if(p.type==='hotel'){
   assert(p.practical.walkingRoute.meters>0&&p.practical.walkingRoute.minutes<=15);
   assert(p.practical.walkingRoute.directionsUrl&&p.practical.booking);
   const h=researchHotels('France').find(x=>x.id==='hotel:'+p.id);assert(h&&h.lat===p.lat&&h.practical.walkingRoute);
 }
}
const guides=[{id:'france',title:'France'}],details={france:{stops:[]}},foods=[];
const refs=projectResearchGuides(guides,details);const foodRefs=projectResearchFood(foods);
for(const p of records.filter(p=>['activity','jewish'].includes(p.type)))assert(refs[p.id],p.id);
for(const p of records.filter(p=>p.type==='food'))assert(foodRefs[p.id],p.id);
console.log('France review projection passed:',counts);

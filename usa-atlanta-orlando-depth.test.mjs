import assert from 'node:assert/strict';
import {usaAtlantaOrlandoPlaces as rows,usaAtlantaOrlandoOrientationCities as cities,usaAtlantaOrlandoStagedCandidates as staged} from './usa-atlanta-orlando-depth.js';
import {researchPlaces} from './research-catalog.js';
import {researchHotels} from './hotel-catalog.js';
import {lodgingRecommendation} from './lodging-search.js';
assert.equal(rows.length,32);assert.equal(cities.length,2);assert.equal(staged.length,2);
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
for(const r of rows){
 assert.equal(researchPlaces.filter(p=>p.id===r.id).length,1,r.id);
 assert(r.address&&Number.isFinite(r.lat)&&Number.isFinite(r.lng)&&r.sources.length>=3);
 assert(r.coordinateAccuracy.includes('PointAddress')&&r.mapsUrl.startsWith('https://'));
 if(r.type==='food')assert(r.kosher.supervision);
 if(r.type==='hotel'){assert(rows.some(a=>a.id===r.walkingRoute.anchorId));assert.equal(r.walkingRoute.verifiedEntrance,false);assert(!r.practical.price.match(/\$\d/));}
}
const hotels=researchHotels('United States').filter(h=>rows.some(p=>'hotel:'+p.id===h.id));
assert.equal(hotels.length,10);for(const h of hotels)assert(lodgingRecommendation(h),h.name);
console.log('Atlanta/Orlando source-backed catalog: 32 integrated, 10 curated lodging records, 2 held candidates.');

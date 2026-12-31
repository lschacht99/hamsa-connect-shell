import assert from 'node:assert/strict';
import {israelNorthNegevPlaces as rows} from './israel-north-negev-depth.js';
import {researchPlaces,researchPracticalFacts,projectResearchGuides,projectResearchFood} from './research-catalog.js';
import {researchHotels} from './hotel-catalog.js';
const norm = s => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
assert.equal(rows.length,27);
assert.equal(new Set(rows.map(x=>x.id)).size,rows.length);
for (const r of rows) {
  assert(r.lat>29&&r.lat<34&&r.lng>34&&r.lng<36,r.id);
  assert(r.sources.length>=2&&r.address&&r.officialUrl.startsWith('https://'),r.id);
  assert.equal(researchPlaces.filter(q=>q.id===r.id).length,1,r.id);
  assert(!researchPlaces.some(q=>q.id!==r.id&&q.country===r.country&&norm(q.name)===norm(r.name)),r.id);
  assert.equal(researchPracticalFacts(r).logistics,r.practical.logistics);
  if (r.type==='food') assert(r.kosher.supervision&&r.practical.menuUrl);
}
const guides=[{id:'israel',title:'Israel',country:'Israel'}], details={israel:{stops:[],photos:[],practical:[]}};
const guideRefs=projectResearchGuides(guides,details), foodRefs=projectResearchFood([]);
for (const r of rows.filter(r=>r.type==='jewish'||r.type==='activity')) assert(guideRefs[r.id],r.id);
for (const r of rows.filter(r=>r.type==='food')) assert(foodRefs[r.id],r.id);
assert.equal(researchHotels('Israel').filter(r=>r.id.startsWith('hotel:il-nn')).length,8);
assert.equal(rows.find(r=>r.id==='il-nn-prima-galil').practical.walkToChabadMeters,249);
assert.equal(rows.find(r=>r.id==='il-nn-astoria').practical.walkToChabadMeters,542);
assert.match(rows.find(r=>r.id==='il-nn-leonardo-negev').practical.logistics,/unresolved/);
console.log('Israel north/Negev reviewed place batch projected successfully:',rows.length);

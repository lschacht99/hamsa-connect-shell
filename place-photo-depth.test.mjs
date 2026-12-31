import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {reviewedPlacePhotos,withReviewedPlacePhoto} from './place-photo-depth-20261231.js';
import {researchPlaces} from './research-catalog.js';
import {details,researchGuideRefs} from './catalog-data.js';
import {guidePlaceRef} from './place-index.js';
import {example} from './public-content.js';
const rows=new Map(Object.entries(details).flatMap(([g,d])=>(d.stops||[]).map((row,i)=>[guidePlaceRef(g,row,i),row])));
let routeOccurrences=0;
for(const [id,photo] of Object.entries(reviewedPlacePhotos)){
 const record=researchPlaces.find(p=>p.id===id);
 assert(record,id);
 assert.equal(record.photos[0].localUrl,photo.localUrl,id);
 const guide=rows.get(researchGuideRefs[id]);
 assert.equal(guide.photo,photo.localUrl,id);
 assert.equal(guide.photoAlt,photo.photoAlt,id);
 assert.deepEqual(guide.credit,photo.credit,id);
 assert.match(photo.source,/^https:\/\/commons\.wikimedia\.org\//);
 assert.match(photo.credit.license,/^https:\/\/creativecommons\.org\//);
 assert(photo.credit.author&&photo.credit.licenseName&&photo.credit.changes,id);
 const bytes=readFileSync(photo.localUrl);
 assert(bytes.length<200000,id);
 assert.equal(bytes.subarray(0,4).toString(),'RIFF');
 assert.equal(bytes.subarray(8,12).toString(),'WEBP');
 for(const stop of example.flatMap(t=>Object.values(t.days||{}).flat()).filter(s=>s.catalogRef===researchGuideRefs[id])){
  assert.equal(stop.photo,photo.localUrl,id);assert.deepEqual(stop.credit,photo.credit,id);routeOccurrences++;
 }
 const old={id,photos:[{localUrl:'original'}]};assert.equal(withReviewedPlacePhoto(old),old);
}
assert.match(reviewedPlacePhotos['usa-brooklyn-jewish-brooklyn-tour'].photoAlt,/neighborhood context, not a tour photograph/);
assert.match(reviewedPlacePhotos['usa-brooklyn-jewish-brooklyn-tour'].credit.changes,/not a photo of the tour itself/);
console.log(Object.keys(reviewedPlacePhotos).length,'new credited place photos;',routeOccurrences,'published route-stop occurrences verified');

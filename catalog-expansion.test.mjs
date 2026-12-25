import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { details } from './catalog-data.js';
import { foodRows, foodMapUrl } from './food-catalog.js';
const keys=new Set(); let total=0,photos=0,mapped=0;
for(const country of ['portugal','south-africa','peru','india']){
 for(const p of details[country].stops){
  assert(p.catalogKey&&!keys.has(p.catalogKey));keys.add(p.catalogKey);total++;
  assert.match(p.source,/^https:\/\//);assert.equal(p.checked,'2026-12-25');
  if(Number.isFinite(p.lat)){mapped++;assert(Number.isFinite(p.lng));assert.match(p.coordinateSource,/^https:\/\//);}
  if(p.fee!==undefined){assert(p.fee>0&&p.currency&&p.priceType&&p.priceChecked===p.checked);}
  if(p.photo){photos++;assert(existsSync(p.photo));assert(statSync(p.photo).size<200000);assert(p.credit.author&&p.credit.licenseName&&p.credit.changes);assert.match(p.credit.source,/^https:\/\/commons.wikimedia.org\/wiki\/File:/);assert.match(p.credit.license,/^https:\/\/creativecommons.org\//);}
 }
}
const confidential=details['south-africa'].stops.find(p=>p.catalogKey==='za-cpt-chabad-travelers');assert(!confidential.address&&!Number.isFinite(confidential.lat));
const food=[...foodRows('Portugal'),...foodRows('South Africa')].filter(r=>r.certificationSource);assert.equal(food.length,8);for(const r of food){assert.equal(r.diet,'kosher');assert(r.address);assert.match(foodMapUrl(r),/^https:\/\/www.google.com\/maps\//);assert.match(r.certificationSource,/^https:\/\//);}
assert.equal(total,34);assert.equal(photos,24);console.log({total,photos,mapped,food:food.length});

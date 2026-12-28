import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { details } from './catalog-data.js';
import { foodRows, foodMapUrl } from './food-catalog.js';
const keys=new Set(); let total=0,photos=0,mapped=0;
for(const country of ['portugal','south-africa','peru','india']){
 for(const p of details[country].stops.filter(r=>!r.researchAdded)){
  assert(p.catalogKey&&!keys.has(p.catalogKey));keys.add(p.catalogKey);total++;
  assert.match(p.source,/^https:\/\//);assert.match(p.checked,/^2026-12-(25|26)$/);
  if(Number.isFinite(p.lat)){mapped++;assert(Number.isFinite(p.lng));assert.match(p.coordinateSource,/^https:\/\//);}
  if(p.fee!==undefined){assert(p.fee>0&&p.currency&&p.priceType&&p.priceChecked===p.checked);}
  if(p.photo){photos++;assert(existsSync(p.photo));assert(statSync(p.photo).size<200000);assert(p.credit.author&&p.credit.licenseName&&p.credit.changes);assert.match(p.credit.source,/^https:\/\/commons.wikimedia.org\/wiki\/File:/);assert.match(p.credit.license,/^https:\/\/creativecommons.org\//);}
 }
}
const confidential=details['south-africa'].stops.find(p=>p.catalogKey==='za-cpt-chabad-travelers');assert(!confidential.address&&!Number.isFinite(confidential.lat));
const food=[...foodRows('Portugal'),...foodRows('South Africa')].filter(r=>r.certificationSource&&!r.researchAdded);assert.equal(food.length,8);for(const r of food){assert.equal(r.diet,'kosher');assert(r.address);assert.match(foodMapUrl(r),/^https:\/\/www.google.com\/maps\//);assert.match(r.certificationSource,/^https:\/\//);}
assert.equal(total,56);assert.equal(photos,27);console.log({total,photos,mapped,food:food.length});
const thailand=details.thailand.stops.filter(p=>p.catalogKey&&!p.researchAdded);
assert.equal(thailand.length,14);assert.equal(thailand.filter(p=>p.photo).length,11);assert.equal(thailand.filter(p=>Number.isFinite(p.lat)).length,12);assert.equal(new Set(thailand.map(p=>p.catalogKey)).size,14);
for(const p of thailand){assert.match(p.source,/^https:\/\//);assert.match(p.checked,/^2026-12-(25|27)$/);if(Number.isFinite(p.lat))assert.match(p.coordinateSource,/^https:\/\//);if(p.photo){assert(existsSync(p.photo));assert(statSync(p.photo).size<200000);assert(p.credit.author&&p.credit.license&&p.credit.source);}if(p.fee)assert(p.currency==='THB'&&p.priceChecked&&p.priceType);}
const beth=details.thailand.stops[7];assert.equal(beth.catalogKey,'th-bkk-beth-elisheva');assert.match(beth.address,/La Maison/);assert(!Number.isFinite(beth.lat));assert.match(thailand.find(p=>p.catalogKey==='th-bkk-even-chen').address,/320 Silom/);
const thaiFood=foodRows('Thailand'),jcafe=thaiFood.find(r=>r.id==='food:th-bkk-jcafe'),jdeli=thaiFood.find(r=>r.id==='food:th-bkk-jdeli');assert.match(jcafe.service,/Dairy café/);assert.match(jcafe.note,/J Deli/);assert.match(jdeli.service,/Meat restaurant/);assert.match(jdeli.certificationSource,/jewishthailand.com/);assert.equal(jcafe.lat,jdeli.lat);assert.equal(jcafe.lng,jdeli.lng);assert.notEqual(jcafe.source,jdeli.source);assert(thaiFood.every(r=>Number.isFinite(r.lat)&&Number.isFinite(r.lng)&&r.coordinateSource));assert(!thaiFood.some(r=>r.name.includes('Broccoli Revolution')));console.log('Thailand food: separately verified dairy and meat venues share a building pin; all thirty records mapped.');
const japan=details.japan.stops.filter(p=>p.catalogKey&&!p.researchAdded);
assert.equal(japan.length,16);assert.equal(japan.filter(p=>p.photo).length,8);assert.equal(japan.filter(p=>p.fee).length,6);
assert.equal(new Set(japan.map(p=>p.catalogKey)).size,16);
for(const p of japan){assert.match(p.source,/^https:\/\//);assert.match(p.checked,/^2026-12-(25|27)$/);if(Number.isFinite(p.lat))assert.match(p.coordinateSource,/^https:\/\//);if(p.photo){assert(existsSync(p.photo));assert(statSync(p.photo).size<200000);assert.match(p.credit.source,/^https:\/\/commons.wikimedia.org\/wiki\/File:/);assert.match(p.credit.license,/^https:\/\/creativecommons.org\//);assert(p.credit.author&&p.credit.changes);}if(p.fee)assert(p.currency==='JPY'&&p.priceChecked&&p.priceType);}
const omori=japan.find(p=>p.catalogKey==='jp-tokyo-omori');assert(!omori.address&&!Number.isFinite(omori.lat));
const jcj=japan.find(r=>r.catalogKey==='jp-tokyo-jcj');assert(jcj.address&&!Number.isFinite(jcj.lat));const kyoto=japan.find(r=>r.catalogKey==='jp-kyoto-chabad');assert(kyoto.address&&Number.isFinite(kyoto.lat)&&kyoto.coordinateSource);
const kobe=foodRows('Japan').find(r=>r.id==='food:jp-kobe-chabad-store');assert.equal(kobe.diet,'kosher');assert.equal(kobe.lat,34.699364);assert.match(kobe.certificationSource,/jewishkobeosaka.com/);
console.log('Japan: nine new guide entries, seven existing updated, eight licensed photos, six published fees, and one kosher store.');

const peru=details.peru.stops.filter(r=>!r.researchAdded);assert.equal(peru.length,29);assert.equal(peru.filter(r=>Number.isFinite(r.lat)).length,29);assert.equal(new Set(peru.map(r=>r.catalogKey)).size,29);assert(peru.some(r=>r.city==='Lima'&&r.catalogKey==='pe-lima-larco'&&r.fee===50));assert.equal(foodRows('Peru').find(r=>r.id==='food:pe-lima-chabad').diet,'kosher');console.log('Peru expansion: 21 new mapped activities, Lima community and kosher food.');

const tokyoMuseum=japan.find(p=>p.catalogKey==='jp-tokyo-national-museum');assert.equal(tokyoMuseum.fee,1000);assert.match(tokyoMuseum.website,/tnm.jp/);
import {pesachRoutePhotoSources} from './pesach-activity-photos.js';
for(const [key,p] of Object.entries(pesachRoutePhotoSources)){
 assert(p.photoAlt&&p.credit.author&&p.credit.changes,key);
 assert(existsSync(p.photo)&&statSync(p.photo).size<200000,key);
 assert.match(p.credit.source,/^https:\/\/commons.wikimedia.org\/wiki\/File:/,key);
 assert.match(p.credit.license,/^https:\/\/creativecommons.org\//,key);
 assert(!/\b(?:NC|ND)\b/.test(p.credit.licenseName),key);
}
console.log('All Pesach route photographs are local, compressed and separately attributed.');

const mexico=details.mexico.stops.filter(r=>!r.researchAdded);assert.equal(mexico.length,9);assert.equal(new Set(mexico.map(p=>p.catalogKey)).size,9);assert.equal(mexico.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng)).length,9);
for(const p of mexico){assert.match(p.source,/^https:\/\//);assert(p.website&&p.checked==='2026-12-27'&&p.credit.author&&p.credit.license&&p.credit.source&&p.photoAlt);assert(existsSync(p.photo)&&statSync(p.photo).size<200000);if(Number.isFinite(p.lat))assert.match(p.coordinateSource,/^https:\/\//);}
const reef=mexico.find(p=>p.catalogKey==='mx-cozumel-reef');assert(reef?.coordinateSource&&reef.address.includes('operator pickup varies')&&Number.isFinite(reef.lat));console.log('Riviera Maya: nine attributed activities, nine mapped locations, five new local photos; reef site distinct from boat pickup.');

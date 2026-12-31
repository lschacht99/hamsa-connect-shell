import test from 'node:test';
import assert from 'node:assert/strict';
import {researchPlaces,projectResearchGuides} from './research-catalog.js';
import {withVisitorInfoReview,visitorInfoReviewQueue} from './visitor-info-review.js';
import {activityDetailsMarkup,activityVisitInformationMarkup} from './social-discovery.js';
test('verified Chicago visitor fields and maintenance metadata',()=>{
 const rows=researchPlaces.filter(r=>['us-il-artinstitute','us-il-field','us-il-garfield','us-il-holocaust'].includes(r.id));
 assert.equal(rows.length,4);
 for(const r of rows){
  assert(r.practical.price&&r.practical.hours);
  assert.equal(r.visitorInfoReview.hoursChecked,'2026-12-31');
  assert.equal(r.visitorInfoReview.admissionChecked,'2026-12-31');
  assert.equal(r.visitorInfoReview.cadenceDays,30);
  assert.deepEqual(withVisitorInfoReview(r),r);
 }
 const today=visitorInfoReviewQueue(researchPlaces,'2026-12-31');
 assert(!today.some(r=>rows.some(p=>p.id===r.id)));
 assert(today.some(r=>r.fields.some(f=>f.reason==='missing')));
 assert(visitorInfoReviewQueue(rows,'2027-01-30').every(r=>r.fields.every(f=>f.reason==='stale')));
 const later={...rows[0],visitorInfoReview:{...rows[0].visitorInfoReview,hoursChecked:'2027-01-01'},practical:{...rows[0].practical,hours:'Updated official hours'}};
 assert.equal(withVisitorInfoReview(later).practical.hours,'Updated official hours');
});
test('mapped Art Institute facts project through actual guide into both detail views',()=>{
 const guides=[],details={};projectResearchGuides(guides,details);
 const row=Object.values(details).flatMap(g=>g.stops||[]).find(r=>r.name==='Art Institute of Chicago');
 assert(row);const a={id:'art',title:row.name,category:'heritage',...row.activityFacts};
 for(const html of [activityDetailsMarkup(a),activityVisitInformationMarkup(a)]){
  assert.match(html,/Opening hours/);assert.match(html,/USD 32/);assert.match(html,/Admission/);assert.match(html,/Tue closed/);
  assert.match(html,/Official tickets/);assert.match(html,/Official hours/);assert.match(html,/Dec 31, 2026/);
  assert.doesNotMatch(html,/scheduled-visitor-attraction|cadenceDays/);
 }
 const blank={...a,price:'',hours:''};
 assert.match(activityDetailsMarkup(blank),/Check current admission/);assert.match(activityDetailsMarkup(blank),/Check current hours/);
});
test('Trang An activity is the boat ride, with original guide ID and verified departure pin',async()=>{
 const {publicActivityFacts,example}=await import('./public-content.js');
 const {details,researchGuideRefs}=await import('./catalog-data.js');
 const row=researchPlaces.find(p=>p.id==='vn-ninh-binh-trang-an-boat');
 assert.equal(researchGuideRefs[row.id],'guide:vietnam:4');
 assert.equal(details.vietnam.stops.filter(p=>/Trang An Boat Ride/.test(p.name)).length,1);
 assert.equal(row.lat,20.25273);assert.equal(row.lng,105.91808);
 const fact=publicActivityFacts[row.name];assert.match(fact.price,/300,000/);
 assert.match(fact.practical.ticket,/ticket counter/);
 assert.match(fact.practical.logistics,/life jacket/);
 assert.equal(fact.practical.visitorInfo.admissionChecked,'2026-12-31');
 const route=example.find(t=>t.id==='vietnam-north-central');const stops=Object.values(route.days).flat().filter(r=>r.name===row.name);
 assert.equal(stops.length,2);assert(stops.every(r=>r.lat===row.lat&&r.lng===row.lng));
});

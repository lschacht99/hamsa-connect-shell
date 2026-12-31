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

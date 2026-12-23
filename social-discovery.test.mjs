import assert from 'node:assert/strict';
import {discoveryDefaults,socialState,activityDeckRows,deckRemaining,dispatchSocial,resumeSocial,cancelSocial,upcomingProjection,publishUpcoming,revokeUpcoming,activityOffers,requestJoinActivity,respondJoin,inboxProjection,mutualOverlap,socialDiscoveryPage,savedActivityRows,travelMatchRequest,travelMatchLink,canViewUpcoming,followUpcoming,requestJoinLeg} from './social-discovery.js';
const day='2027-07-10',next='2027-07-11';
const routes=[{id:'route-a',country:'Japan',kind:'Suggested itinerary',photo:'./photos/japan.webp',days:{[day]:[{id:'stop-a',name:'Temple',category:'heritage',note:'private source note',fee:'',minutes:45}], [next]:[{id:'stop-b',name:'Park',category:'nature'}]}},{id:'story',kind:'local-story',country:'Japan',days:{'2000-01-01':[{id:'secret',name:'Local story'}]}}];
const rows=activityDeckRows(routes); assert.equal(rows.length,2);assert.equal(rows[0].id,'route-a:stop-a');assert(!JSON.stringify(rows).includes('private source note'));const a=rows[0];const trip={id:'private-a',source:'route-a',country:'Japan',title:'Hidden title',days:{[day]:[{id:'stop-a',name:'Temple',note:'hidden note'}],[next]:[{id:'stop-b',name:'Park'}]},stays:[{name:'Private lodging'}]};
let guest={member:false,profile:{review:'pending'},trips:[trip]};let s=dispatchSocial(guest,'socialSave',a.id,rows);assert.equal(socialState(s).pending.id,a.id);assert.equal(socialState(s).saved.length,0);assert.equal(socialState(cancelSocial(s)).pending,null);s=resumeSocial({...s,member:true},rows);assert.deepEqual(socialState(s).saved,[a.id]);assert.equal(deckRemaining(s,rows).length,1);s=dispatchSocial(s,'socialPass',rows[1].id,rows);assert.equal(deckRemaining(s,rows).length,0);s=dispatchSocial(s,'socialUndo','',rows);assert.equal(deckRemaining(s,rows).length,1);s=dispatchSocial(s,'socialCountry','Thailand',rows);assert.equal(deckRemaining(s,rows).length,0);assert.equal(socialState(s).saved[0],a.id);s=dispatchSocial(s,'socialCountry','',rows);
const approved={...s,profile:{review:'approved-demo'},trips:[trip,{...trip,id:'private-b'}]};const options={visible:true,matchDates:true,start:day,end:next,intentions:['activity','shabbos','arbitrary'],offers:[{activityId:a.id,date:day},{activityId:rows[1].id,date:day}]};assert.throws(()=>upcomingProjection(guest,'private-a',options,rows),/approval/i);assert.throws(()=>upcomingProjection(approved,'private-a',{...options,visible:false},rows),/opt-in/i);assert.throws(()=>upcomingProjection(approved,'private-a',{...options,start:'2027-02-30'},rows),/dates/i);const p=upcomingProjection(approved,'private-a',options,rows,'alice');assert.equal(p.offers.length,1);assert.deepEqual(p.intentions,['activity','shabbos']);assert(!JSON.stringify(p).includes('Hidden title'));assert(!JSON.stringify(p).includes('Private lodging'));assert(!JSON.stringify(p).includes('hidden note'));
let q=publishUpcoming(approved,'private-a',options,rows,'alice');q=publishUpcoming(q,'private-b',{...options,matchDates:false},rows,'bob');assert.equal(mutualOverlap(q,'alice').length,0);q=publishUpcoming(q,'private-b',options,rows,'bob');assert.equal(mutualOverlap(q,'alice').length,1);const offer=activityOffers(q,rows,'alice').find(x=>x.planId==='private-b');assert(offer&&!offer.isOwn);assert.throws(()=>requestJoinActivity(q,activityOffers(q,rows,'alice').find(x=>x.isOwn).id,rows,'alice'),/another/i);q=requestJoinActivity(q,offer.id,rows,'alice');q=requestJoinActivity(q,offer.id,rows,'alice');assert.equal(inboxProjection(q,'alice').requests.length,1);const rid=inboxProjection(q,'bob').requests[0].id;assert.equal(inboxProjection(respondJoin(q,rid,'accepted','alice'),'alice').shared.length,0);q=respondJoin(q,rid,'accepted','bob');assert.equal(inboxProjection(q,'alice').shared.length,1);assert.equal(inboxProjection(q,'unknown').shared.length,0);q=revokeUpcoming(q,'private-b','bob');assert.equal(inboxProjection(q,'alice').shared.length,0);assert.equal(mutualOverlap(q,'alice').length,0);
const render=socialDiscoveryPage(guest,rows);assert.match(render,/Swipe left to pass · right to save/);assert.match(render,/data-action="socialDetails"/);assert(!render.includes('private source note'));assert.match(socialDiscoveryPage(dispatchSocial(guest,'socialTab','going',rows),rows),/No one has shared plans yet./);assert.deepEqual(discoveryDefaults().upcoming,[]);console.log('Social discovery local contracts passed');

const legOptions={...options,intentions:['trip'],legs:[{start:day,end:next}]};
let tripPlans=publishUpcoming(approved,'private-a',legOptions,rows,'alice');
tripPlans=publishUpcoming(tripPlans,'private-b',legOptions,rows,'bob');
const leg= socialState(tripPlans).upcoming.find(p=>p.owner==='bob').legs[0];
assert.throws(()=>followUpcoming(tripPlans,'private-a','alice'),/another/i);
tripPlans=followUpcoming(tripPlans,'private-b','alice');
assert.equal(socialState(tripPlans).followingUpcoming.length,1);
tripPlans=requestJoinLeg(tripPlans,leg.id,'alice');
assert.equal(inboxProjection(tripPlans,'alice').requests[0].kind,'trip-leg');
tripPlans=revokeUpcoming(tripPlans,'private-b','bob');
assert.equal(inboxProjection(tripPlans,'alice').requests.length,0);
assert.equal(socialState(tripPlans).followingUpcoming.length,0);

// Activities carry actual admission and planning duration, not itinerary-day masquerading as a meetup.
const {example,publicActivityFacts}=await import('./public-content.js');
const content=structuredClone(example);
for(const t of content)for(const stop of Object.values(t.days).flat())stop.activityFacts=publicActivityFacts[stop.name];
const real=activityDeckRows(content);
const tomb=real.find(x=>x.title==='Tu Duc imperial tomb'),museum=real.find(x=>x.title==='Vietnam Museum of Ethnology');
assert.equal(tomb.price,'VND 150,000');assert.equal(museum.price,'VND 40,000');
assert.equal(tomb.photo,'./photos/discovery/tu-duc.webp');assert.equal(museum.photo,'./photos/discovery/ethnology.webp');
const detailState=dispatchSocial(guest,'socialDetails',museum.id,real);
const detailHTML=socialDiscoveryPage(detailState,real);
assert.match(detailHTML,/VND 40,000/);assert.match(detailHTML,/2–3 hours/);assert.match(detailHTML,/Suggested planning estimate/);assert.match(detailHTML,/Visitor information &amp; price source/);assert(!detailHTML.includes('Read the original itinerary for context'));
const noWrongPhoto=real.find(x=>x.title==='Thuy Xuan incense craft village');assert.equal(noWrongPhoto.photo,'');
const guestPlans=socialDiscoveryPage(dispatchSocial({...q,member:false},'socialDetails',a.id,rows),rows);
assert(!guestPlans.includes('Request to join'));
let livePlans=publishUpcoming(approved,'private-b',{...options,offers:[{activityId:a.id,date:day}],matchDates:true},rows,'bob');
livePlans={...livePlans,social:{...socialState(livePlans),actor:'alice'}};
const liveHTML=socialDiscoveryPage(dispatchSocial(livePlans,'socialDetails',a.id,rows),rows);
assert.match(liveHTML,/Jul 10, 2027/);assert.match(liveHTML,/Request to join/);
assert(!liveHTML.includes('Hidden title'));
console.log('Public source facts, exact photos, time estimates and explicit dated activity offers passed');

const {activityDetailsMarkup,googleMapsUrl}=await import('./social-discovery.js');
const bare=activityDetailsMarkup({id:'unknown',title:'Unnamed activity',place:'Vietnam',category:'sights',price:'Boat ticket to verify',description:'A scenic spot.'});
assert(!bare.includes('to verify'));assert(!bare.includes('Time to allow'));assert(!bare.includes('Read the itinerary'));assert(bare.includes('maps/search/?api=1'));
const inline=activityDetailsMarkup(museum,{inline:true,saved:[museum.id],approved:true});
assert.match(inline,/VND 40,000/);assert.match(inline,/aria-pressed="true"/);assert.match(inline,/Open in Google Maps/);assert.match(inline,/activity-inline/);
assert(googleMapsUrl(museum).includes(encodeURIComponent('Vietnam Museum of Ethnology, Cau Giay, Hanoi')));

const multiRows=[...rows,{id:'thai:test',country:'Thailand',title:'Thai stop',category:'sights'}];let savedReview={...approved,social:{...socialState(approved),tab:'saved',saved:[rows[0].id,'thai:test'],country:'Japan'}};assert.equal(savedActivityRows(savedReview,multiRows).length,2);savedReview=dispatchSocial(savedReview,'socialSavedCountry','Thailand',multiRows);assert.deepEqual(savedActivityRows(savedReview,multiRows).map(x=>x.id),['thai:test']);assert.equal(socialState(savedReview).country,'Japan');assert.match(socialDiscoveryPage(savedReview,multiRows),/Filter saved activities/);assert(!socialDiscoveryPage(savedReview,multiRows).includes('data-action="socialDetails" data-id="route-a:stop-a"'));savedReview=dispatchSocial(savedReview,'socialSavedMap','',multiRows);assert.match(socialDiscoveryPage(savedReview,multiRows,{mapContent:'<div>Saved map</div>'}),/Saved map/);savedReview=dispatchSocial(savedReview,'socialTab','discover',multiRows);assert.equal(socialState(savedReview).savedMap,false);console.log('Saved filters independent of discovery and optional map toggle passed');

const privateMatchOptions={...options,visible:false,matchOnly:true,matchDates:true,matchAudience:'women',matchIdentity:'woman',matchName:'Alex P.'};
let datesOnly=publishUpcoming(approved,'private-a',privateMatchOptions,rows,'alice');const privateWindow=socialState(datesOnly).upcoming.find(p=>p.id==='private-a');assert.equal(privateWindow.visible,false);assert.equal(privateWindow.matchOnly,true);assert.deepEqual(privateWindow.offers,[]);assert.deepEqual(privateWindow.legs,[]);assert(!JSON.stringify(privateWindow).includes('Private lodging'));assert(!JSON.stringify(privateWindow).includes('Hidden title'));
datesOnly=publishUpcoming(datesOnly,'private-b',{...privateMatchOptions,matchName:'Rachel B.'},rows,'bob');let overlap=mutualOverlap(datesOnly,'alice')[0];assert.equal(overlap.otherName,'Rachel B.');assert.equal(overlap.start,day);assert.equal(overlap.end,next);assert(!Object.hasOwn(overlap,'matchIdentity'));assert(!canViewUpcoming(datesOnly,privateWindow,'bob'));datesOnly=travelMatchRequest(datesOnly,overlap.id,'alice');let matchRequest=travelMatchLink(datesOnly,overlap);assert.equal(matchRequest.status,'pending');assert.equal(matchRequest.owner,'bob');datesOnly=respondJoin(datesOnly,matchRequest.id,'accepted','bob');assert.equal(travelMatchLink(datesOnly,overlap).status,'accepted');
datesOnly=publishUpcoming(datesOnly,'private-b',{...privateMatchOptions,matchAudience:'men',matchIdentity:'man'},rows,'bob');assert.equal(mutualOverlap(datesOnly,'alice').length,0);assert.equal(mutualOverlap(datesOnly,'bob').length,0);datesOnly=publishUpcoming(datesOnly,'private-a',{...privateMatchOptions,matchAudience:'men',matchIdentity:'man'},rows,'alice');assert.equal(mutualOverlap(datesOnly,'alice').length,1);datesOnly=publishUpcoming(datesOnly,'private-b',{...privateMatchOptions,visible:true,matchOnly:false,matchDates:false,matchAudience:'men',matchIdentity:'man'},rows,'bob');assert.equal(mutualOverlap(datesOnly,'alice').length,0);assert.equal(canViewUpcoming(datesOnly,socialState(datesOnly).upcoming.find(x=>x.id==='private-b'),'alice'),true);assert.equal(canViewUpcoming(datesOnly,socialState(datesOnly).upcoming.find(x=>x.id==='private-b'),'unknown'),false);
console.log('Match-only dates, mutual gender preference, private-data exclusions and request acceptance passed');

import assert from 'node:assert/strict';
import {circleFeedMarkup,plannedActivityDateLead} from './circle-model.js';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(n,a,id)=>'<button data-action="'+a+'" data-id="'+esc(id)+'">'+esc(n)+'</button>';
const info={id:'area-us-new-york-city',key:'United States'};
const post={id:'walk',key:'United States',owner:'maya',body:'A winter walk together.',proposal:{kind:'activity',title:'Brooklyn winter waterfront walk',place:'Brooklyn',start:'2099-01-02',capacity:8},scheduled:'2099-01-02T14:00',requests:[{actor:'eli',status:'accepted'},{actor:'local',status:'accepted'}],questions:[]};
const markup=(p,actor='local',canPost=true)=>circleFeedMarkup(info,[p],actor,canPost,'all',true,{esc,btn,focused:p.id});
const going=markup(post);
assert.match(going,/cc-activity-detail/);assert.match(going,/You’re going/);assert.match(going,/cc-status-going/);
assert(going.indexOf('Brooklyn winter waterfront walk')<going.indexOf('planned-about')&&going.indexOf('planned-about')<going.indexOf('cc-roster'));
assert(going.indexOf('cc-roster')<going.indexOf('data-action="circleChatOpen"'));
assert.equal((going.match(/<b>3 \/ 8<\/b> going/g)||[]).length,1);
assert(!going.includes('<small>3 going</small>'));
assert.match(going,/Message host/);assert.match(going,/Questions/);
const open=markup({...post,requests:[]});assert.match(open,/Request to join/);assert.match(open,/cc-group-locked/);assert(!open.includes('data-action="circleChatOpen"'));
const pending=markup({...post,requests:[{actor:'local',status:'pending'}]});assert.match(pending,/Waiting for host/);assert.match(pending,/Withdraw request/);assert(!pending.includes('data-action="circleChatOpen"'));
const host=markup(post,'maya');assert.match(host,/You’re hosting/);assert.match(host,/Activity settings/);
const closed=markup({...post,closed:true,requests:[]});assert.match(closed,/This activity is closed/);assert(!closed.includes('Request to join'));
console.log('Activity detail hierarchy and participant state regressions passed');

assert.match(going,/compact-date-lead/);assert.doesNotMatch(going,/planned-calendar|cc-detail-host-row/);assert.match(going,/Jan 2/);assert.match(plannedActivityDateLead({date:'Date poll',esc}),/Date poll/);assert.match(plannedActivityDateLead({iso:'2099-01-02',end:'2099-01-04',date:'Jan 2 – Jan 4',esc}),/Jan 2 – Jan 4/);assert.equal((going.match(/cc-roster-host"/g)||[]).length,1);assert.match(markup(post,'local',false),/cc-detail-host-row/);

assert.doesNotMatch(host,/cc-question-expand/);assert.match(host,/<summary><svg[^>]*>.*?<span>Questions<\/span><\/summary>/);assert.match(host,/data-action="circleChatOpen"/);assert.doesNotMatch(open,/cc-question-expand/);

const linked=({...post,catalogRef:'guide:public-place'});const enriched=()=>'<section class="planned-visit-information">Visitor info</section>';const circleVisit=(p)=>circleFeedMarkup(info,[p],'local',true,'all',true,{esc,btn,focused:p.id,visitInformation:enriched});assert.match(circleVisit(linked),/planned-visit-information/);assert.doesNotMatch(circleVisit(post),/planned-visit-information/);console.log('Only catalog-linked circle activities receive visitor facts');

const {plannedActivityDetailBody,plannedActivityLockedChat}=await import('./circle-model.js');
const common=plannedActivityDetailBody({lead:'LEAD',status:'STATUS',about:'ABOUT',visit:'VISIT',roster:'ROSTER',actions:'REQUEST',secondary:plannedActivityLockedChat({esc})+'CONTACT'});
for(const [a,b] of [['LEAD','STATUS'],['STATUS','ABOUT'],['ABOUT','VISIT'],['VISIT','ROSTER'],['ROSTER','REQUEST'],['REQUEST','CONTACT']])assert.ok(common.indexOf(a)<common.indexOf(b));
assert.match(common,/cc-detail-actions planned-primary-actions/);assert.match(common,/cc-detail-secondary date-led-secondary compact-activity-actions/);assert.match(common,/cc-group-locked planned-locked-chat/);
assert.match(open,/cc-detail-secondary date-led-secondary compact-activity-actions/);

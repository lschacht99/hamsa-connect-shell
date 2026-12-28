import assert from 'node:assert/strict';
import {shareResults,sharePickerMarkup} from './shared-travel-card.js';
import {circleParticipantMessage,circleFeedMarkup,circleAskHost} from './circle-model.js';
const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const choices=[{id:'route:a',title:'Japan',kind:'Itinerary',savedRank:1},{id:'activity:a',title:'Kyoto walk',kind:'Activity',savedRank:5},{id:'activity:b',title:'Another stop',kind:'Activity',savedRank:4},{id:'activity:c',title:'Third stop',kind:'Activity',savedRank:3},{id:'guide:a',title:'Japan guide',kind:'Destination',savedRank:6}];
const results=shareResults(choices,esc);assert.match(results,/Saved itineraries/);assert.match(results,/Saved activities/);assert.equal((results.match(/data-action="chooseShareItem"/g)||[]).length,4);assert.match(shareResults(choices,esc,'Kyoto','all'),/Kyoto walk/);assert(!sharePickerMarkup('attachment',choices,esc).includes('hn-share-selected'));
const post={id:'x',owner:'maya',proposal:{kind:'activity'},requests:[{actor:'noa',status:'accepted'},{actor:'eli',status:'pending'}],participantMessages:[]},attachment={id:'route:a',title:'Japan',href:'read/a',kind:'Itinerary'};
const newPosts=circleParticipantMessage([post],'x','noa','',attachment);assert.equal(newPosts[0].participantMessages.length,1);assert.deepEqual(newPosts[0].participantMessages[0].attachment,attachment);assert.equal(newPosts[0].participantMessages[0].body,'');
assert.throws(()=>circleParticipantMessage([post],'x','eli','',attachment));assert.throws(()=>circleParticipantMessage([post],'x','noa',''));assert.equal(post.participantMessages.length,0);

const focused=(p,actor='noa',canPost=true)=>circleFeedMarkup({id:'japan',key:'Japan'},[p],actor,canPost,'all',false,{esc,btn:(n,a,id)=>'<button data-action="'+a+'" data-id="'+esc(id)+'">'+n+'</button>',focused:p.id});
const future={...post,key:'Japan',body:'Walk',proposal:{kind:'activity',title:'Walk',start:'2099-01-01',place:'Tokyo',capacity:8},questions:[]};
const past={...future,proposal:{...future.proposal,start:'2020-01-01'}};
assert.match(focused(past),/No questions were published/);assert(!focused(past).includes('data-host-question'));
assert.match(focused({...past,questions:[{id:'q',actor:'eli',body:'Where?',status:'answered',answer:'Near the station'}]}),/Near the station/);
assert.throws(()=>circleAskHost([past],past.id,'noa','New question','q'));
assert.match(focused(future),/No questions yet/);assert.match(focused(future),/data-host-question/);
assert(!focused(future,'eli',false).includes('data-host-question'));assert.match(focused(future,'eli',false),/Approved members/);
assert.match(focused(future),/cc-member-settings/);assert.match(focused(future),/Leave activity/);
assert.match(focused(future,'eli'),/Withdraw request/);assert(!focused(future,'eli',false).includes('cc-member-settings'));assert.match(focused(past),/Who can see I joined/);assert(!focused(past).includes('Leave activity'));
assert.match(focused(future,'maya'),/cc-host-settings/);assert(!focused(future,'maya').includes('cc-member-settings'));
console.log('Grouped saves, attachment-only permission, question empty/history states and participation roles passed');


// Regression: question card identity is tied to the actual question pair, not an arbitrary member ID.
const {circleInboxQuestionPeer,circleInboxQuestionMarkup,circleInboxRequestMarkup}=await import('./circle-model.js');
const q={id:'q-shimon',actor:'shimon',body:'Please',status:'pending'};
const travelPost={id:'nine-arch-test',key:'Sri Lanka',owner:'noa',proposal:{kind:'activity',title:'Nine Arch Bridge sunrise walk',start:'2099-01-01'},body:'Sunrise walk',questions:[q],requests:[{actor:'shimon',status:'pending'}]};
const question={p:travelPost,q,incoming:true,person:'Shimon Abecassis',cid:'sri-lanka',mode:'demo'};
assert.equal(circleInboxQuestionPeer(travelPost,q.id,'noa',{signedIn:true}),'shimon');
assert.equal(circleInboxQuestionPeer(travelPost,q.id,'shimon',{signedIn:true}),'noa');
assert.equal(circleInboxQuestionPeer(travelPost,q.id,'eli',{signedIn:true}),'');
assert.equal(circleInboxQuestionPeer(travelPost,'unknown','noa',{signedIn:true}),'');
assert.equal(circleInboxQuestionPeer(travelPost,q.id,'noa',{signedIn:false}),'');
assert.equal(circleInboxQuestionPeer(travelPost,q.id,'noa',{signedIn:true,mode:'local'}),'');
for(const key of ['demo|noa|shimon','demo|shimon|noa']){
 const prefs={[key]:{blockedAt:'2026-12-28T00:00:00Z'}};
 assert.equal(circleInboxQuestionPeer(travelPost,q.id,'noa',{signedIn:true,prefs}),'');
 assert(!circleInboxQuestionMarkup(question,{esc,actor:'noa',signedIn:true,contactPrefs:prefs}).includes('data-action="inboxQuestionProfile"'));
}
const questionCard=circleInboxQuestionMarkup(question,{esc,actor:'noa',signedIn:true});
assert.equal((questionCard.match(/data-action="inboxQuestionProfile"/g)||[]).length,2);
assert.match(questionCard,/cc-portrait-shimon/);assert.match(questionCard,/Shimon Abecassis/);
assert.match(questionCard,/data-id="sri-lanka\|nine-arch-test\|q-shimon\|demo"/);
assert.match(questionCard,/data-action="circleDemoJump" data-id="nine-arch-test"/);
assert.match(questionCard,/data-action="inboxQuestionAnswer"/);assert.match(questionCard,/data-action="inboxQuestionDismiss"/);
assert(!circleInboxQuestionMarkup(question,{esc,actor:'noa',signedIn:false}).includes('data-action="inboxQuestionProfile"'));
const request={p:travelPost,r:travelPost.requests[0],incoming:true,cid:'sri-lanka',demo:true};
const ctx={esc,btn:(n,a,id)=>'<button data-action="'+a+'" data-id="'+esc(id)+'">'+esc(n)+'</button>',actor:'noa',signedIn:true};
assert.equal((circleInboxRequestMarkup(request,ctx).match(/data-action="circleRequestProfile"/g)||[]).length,2);
assert(!circleInboxRequestMarkup(request,{...ctx,contactPrefs:{'demo|shimon|noa':{blockedAt:'x'}}}).includes('data-action="circleRequestProfile"'));
assert(!circleInboxRequestMarkup(request,{...ctx,signedIn:false}).includes('data-action="circleRequestProfile"'));
console.log('Inbox question and join-request profile actions are separate, identity-bound, signed-in and block-aware');

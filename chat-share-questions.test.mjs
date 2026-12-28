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


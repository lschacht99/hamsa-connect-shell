
import assert from 'node:assert/strict';
import {sharedNotesDemoId,seededSharedNotes,updateSharedNote,sharedPublishedNotes,sharedNotesStory} from './state.js';
const source={id:'source',photo:'photo',days:{'2027-06-07':[{id:'c',name:'Colombo',note:'SECRET',storyText:'SECRET',storyPhotos:['SECRET'],lat:6.9,lng:79.8}]}};
const trip={...source,id:sharedNotesDemoId,sharedNotes:seededSharedNotes()};
assert.equal(sharedPublishedNotes(trip).length,3);
const next=updateSharedNote(trip,'rachel',{text:'not shared',private:'SECRET',share:false});
assert.equal(sharedPublishedNotes(next).length,2);
assert.equal(trip.sharedNotes.rachel.share,true);
assert.equal(next.sharedNotes.eli.text,trip.sharedNotes.eli.text);
const again=updateSharedNote(next,'rachel',{text:'my shared comment',private:'SECRET',share:true});
const publicStory=sharedNotesStory(source,again);
assert.equal(publicStory.days['2000-02-01'][0].contributions.length,3);
assert.equal(publicStory.days['2000-02-01'][0].contributions[1].author,'Rochel Stein');
assert(!JSON.stringify(publicStory).includes('SECRET'));
assert(!JSON.stringify(publicStory).includes('2027-06-07'));
assert(!JSON.stringify(publicStory).includes('not shared'));
assert.throws(()=>updateSharedNote(trip,'unknown',{text:'x',share:true}));
console.log('Collaborative example per-author publication and private-note exclusion passed');

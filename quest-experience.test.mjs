import assert from 'node:assert/strict';
import {questsCatalog} from './quest-catalog.js';
import {questFieldbooks} from './quest-fieldbooks.js';
import {questQueryRows,questHubMarkup,questDetailMarkup,questScene,questTransition,revealedQuestStops,questValidProgress} from './quest-experience.js';
const q=questsCatalog.find(q=>q.id==='troy'),f=questFieldbooks.troy;
assert.equal(questsCatalog.length,10);
for(const quest of questsCatalog){const fieldbook=questFieldbooks[quest.id];assert.equal(quest.stops.length,8);assert.equal(fieldbook.chapters.length,8);assert(quest.source.startsWith('https://www.hamsanomads.com/app/'));assert(/field.?test/i.test(quest.status));for(const c of fieldbook.chapters){assert(c.prompt&&c.photo.url&&c.photo.credit&&c.photo.source);assert(!('answers' in c));assert(!('after' in c));assert(!('finalAnswer' in c));}const intro=questDetailMarkup(quest,[],undefined);assert(intro.includes('Free beta')&&intro.includes(quest.source)&&intro.includes('Begin the story'));assert(!intro.includes('Mark visited')&&!intro.includes('data-action="questCheckpoint"')&&!intro.includes('maps/search'));assert(!intro.includes('BELONGIN'));assert(!intro.includes('PAGGANK'));}
assert.equal(questQueryRows(questsCatalog,{questQuery:'Troy'}).length,1);assert.equal(questQueryRows(questsCatalog,{questQuery:'Paris 3rd'}).length,1);assert.equal(questQueryRows(questsCatalog,{questCountry:'France'}).length,2);
const hub=questHubMarkup(questsCatalog,{},{});assert(hub.includes('10 original routes')&&hub.includes('mailto:'));assert(!hub.includes('qe-search" open'));
let s=questTransition(q,[],undefined,'questBegin');assert.equal(questScene(q,s.done,s.view).stage,'approach');
let approach=questDetailMarkup(q,s.done,s.view);assert(approach.includes('The next page is waiting')&&approach.includes('Map &amp; directions'));assert(!approach.includes(f.chapters[1].title)&&!approach.includes(f.chapters[1].prompt));
let rejected=questTransition(q,s.done,s.view,'questClue',7);assert.deepEqual(rejected,s);
s=questTransition(q,s.done,s.view,'questClue',0);assert.equal(questScene(q,s.done,s.view).stage,'clue');let clue=questDetailMarkup(q,s.done,s.view);assert(clue.includes('Your observation')&&clue.includes('Continue after observing')&&clue.includes('Open map of revealed clues'));assert(!clue.includes(f.chapters[0].history));assert(!clue.includes(f.chapters[1].prompt));assert.deepEqual(revealedQuestStops(q,s.done,s.view).map(x=>x.id),['monument']);
s=questTransition(q,s.done,s.view,'questCheckpoint',0);assert.deepEqual(s.done,['monument']);assert.equal(s.view.stage,'discovery');assert(questDetailMarkup(q,s.done,s.view).includes('Pause &amp; reflect'));assert(!questDetailMarkup(q,s.done,s.view).includes(f.chapters[1].prompt));
s=questTransition(q,s.done,s.view,'questNext');assert.equal(questScene(q,s.done,s.view).index,1);assert.deepEqual(revealedQuestStops(q,s.done,s.view).map(x=>x.id),['monument']);assert.equal(questScene(q,s.done,undefined).next,1);assert.deepEqual(questValidProgress(q,['music','monument','unknown','monument']),['monument','music']);
for(let i=1;i<8;i++){s=questTransition(q,s.done,s.view,'questClue',i);s=questTransition(q,s.done,s.view,'questCheckpoint',i);s=questTransition(q,s.done,s.view,'questNext');}
assert.equal(questScene(q,s.done,s.view).stage,'complete');assert.equal(s.done.length,8);assert(questDetailMarkup(q,s.done,s.view).includes('not a solved or GPS-verified quest'));
console.log('Ten original fieldbooks, 80 clues, no answer fields, sequential reveal/progress, explicit map scope, free beta and original runtime links passed.');

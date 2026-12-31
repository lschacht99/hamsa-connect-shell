import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {desktopFooter,desktopHeader} from './site-chrome.js';
const terms=readFileSync(new URL('./terms.html',import.meta.url),'utf8');
const shell=readFileSync(new URL('./shell.js',import.meta.url),'utf8');
const css=readFileSync(new URL('./terms.css',import.meta.url),'utf8');
assert.match(terms, /noindex,nofollow/);
assert.match(terms, /Not yet effective/);
assert.match(terms, /browser-local storage/);
for(const id of ['scope','accounts','accuracy','reservations','content','community','privacy','rights','availability','responsibility','changes']){
 assert.equal((terms.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
 assert.equal((terms.match(new RegExp('href="#'+id+'"','g'))||[]).length,1);
}
for(const phrase of ['current kosher certification','Calculated times','not make or cancel a booking','affiliate or sponsored links','You keep ownership','unrelated advertising','background checks','same browser','mandatory consumer remedies','event terms','privacy notice'])assert.ok(terms.includes(phrase),phrase);
assert.ok(!terms.includes('mandatory arbitration'));
assert.match(terms, /href="https:\/\/www\.hamsanomads\.com\/terms\.html"/);
assert.match(terms, /href="https:\/\/www\.hamsanomads\.com\/privacy\.html"/);
for(const member of [false,true]){
 assert.match(desktopHeader(member,'home'), /href="\.\/terms\.html"/);
 assert.match(desktopFooter(member), /href="\.\/terms\.html"/);
}
assert.equal((shell.match(/Hamsa Connect Terms of Use \(review draft\)/g)||[]).length,2);
assert.equal((shell.match(/'hn-app'\)\?'\.\.\/terms\.html':'\.\/terms\.html'/g)||[]).length,2);
assert.match(css, /max-width:500px/);
console.log('Review terms scope, practical safeguards, event separation, navigation and mobile layout passed');

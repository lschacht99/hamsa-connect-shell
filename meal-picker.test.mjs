import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {foodPlaces,foodAsPlace,foodLabels,mealPickerCityKey,mealPickerContext,mealPickerResults,mealPickerEvidence,localDayFood,insertTimedMeal} from './food-catalog.js';
import {tripAllowsCountry} from './state.js';

const date='2027-01-04',country='United States';
const us=foodPlaces.filter(r=>r.country===country),bk=us.find(r=>r.city==='Brookline'&&r.diet==='kosher'),ba=us.find(r=>r.city==='Baltimore'&&r.diet==='kosher');
assert.ok(bk&&ba,'existing catalog has both test cities');
const bkCity=mealPickerCityKey(bk),baCity=mealPickerCityKey(ba);
const plan=()=>({id:'qa-food-picker',country,title:'US test trip',days:{[date]:[]},dayMeta:{}});
test('country-only trips require city or an explicit name search, even with one catalog city',()=>{
 const t=plan(),c=mealPickerContext(us,t,date);
 assert.equal(c.selectedCity,'');assert.equal(mealPickerResults(us,c).needsLocation,true);assert.deepEqual(mealPickerResults(us,c).items,[]);
 assert.equal(mealPickerResults(us,c,{query:'b'}).needsLocation,true);
 const byCity=mealPickerResults(us,c,{city:bkCity});assert.ok(byCity.items.length);assert.ok(byCity.items.every(r=>r.city==='Brookline'&&r.diet==='kosher'));assert.ok(byCity.items.length<=6);
 const byName=mealPickerResults(us,c,{query:bk.name});assert.ok(byName.items.some(r=>r.id===bk.id));assert.ok(byName.items.length<=6);
 assert.equal(mealPickerContext([bk],t,date).selectedCity,'');
});
test('explicit day base, known stop and confirmed stay resolve safely; multi-city days prompt a choice',()=>{
 const t=plan();t.dayMeta[date]={base:'Brookline, Massachusetts',country};
 assert.equal(mealPickerContext(us,t,date).selectedCity,bkCity);
 t.dayMeta[date]={base:'Brookline – Baltimore',country};const m=mealPickerContext(us,t,date);
 assert.equal(m.selectedCity,'');assert.deepEqual(new Set(m.dayCities),new Set([bkCity,baCity]));
 t.dayMeta[date]={};t.days[date]=[{catalogRef:'known'}];const mapped=mealPickerContext(us,t,date,()=>({city:'Baltimore',country,lat:ba.lat,lng:ba.lng,coordinateSource:ba.coordinateSource}));
 assert.equal(mapped.selectedCity,baCity);
 t.days[date]=[{city:'Brookline',country},{city:'Baltimore',country}];assert.equal(mealPickerContext(us,t,date).selectedCity,'');
 t.days[date]=[];t.stays=[{hotelId:'known',status:'staying',checkin:date,checkout:'2027-01-06',city:'Baltimore',country}];assert.equal(mealPickerContext(us,t,date).selectedCity,baCity);
 t.stays[0].status='considering';assert.equal(mealPickerContext(us,t,date).selectedCity,'');
 t.days[date]=[{city:'Brookline',country:'France'}];assert.equal(mealPickerContext(us,t,date).selectedCity,'','do not infer from an out-of-country legacy stop');
});
test('large city list stays bounded; dietary and verification evidence are explicit',()=>{
 const rows=Array.from({length:60},(_,i)=>({...bk,id:'qa-'+i,name:'Test place '+i,diet:i%4===0?'vegan':'kosher'})),c=mealPickerContext(rows,{...plan(),dayMeta:{[date]:{base:'Brookline'}}},date);
 assert.equal(mealPickerResults(rows,c,{city:bkCity}).items.length,6);
 assert.equal(mealPickerResults(rows,c,{city:bkCity,limit:999}).items.length,18);
 assert.ok(mealPickerResults(rows,c,{city:bkCity,pref:'vegan'}).items.every(r=>r.diet==='vegan'));
 assert.match(mealPickerEvidence({diet:'vegan'}),/certification not verified/i);
 assert.match(mealPickerEvidence({diet:'kosher'}),/confirm current supervision/i);
 assert.equal(mealPickerEvidence({diet:'kosher',activityFacts:{practical:{supervision:'Local authority'}}}),'Listed supervision: Local authority');
});
// Exercise the actual shell's drawer render and action dispatcher in a lightweight DOM fixture.
// This does not claim browser layout verification; that is in meal-picker.browser.test.mjs.
function drawerHarness(t){
 const source=readFileSync(new URL('./shell.js',import.meta.url),'utf8');
 const script=source.slice(source.indexOf('const mealPrefOptions='),source.indexOf('\nfunction destination('));
 const controls=new Map(),modeButtons=['own','find'].map(id=>({dataset:{id},setAttribute(k,v){this[k]=v;}}));
 const make=()=>({value:'',hidden:false,disabled:false,textContent:'',innerHTML:'',querySelectorAll(){return []}});
 const elem=id=>controls.get(id)||null;
 const dialog={...make(),open:false,showModal(){this.open=true;},close(){this.open=false;}};
 controls.set('join',dialog);
 const host={};Object.defineProperty(host,'innerHTML',{set(html){host.html=html;
   for(const key of Array.from(controls.keys()))if(!['join','joinBody'].includes(key))controls.delete(key);
   for(const m of html.matchAll(/<(input|select|div|span|button|details)\b([^>]*\sid="([^"]+)"[^>]*)>/g)){
    const el=make();el.hidden=/\bhidden\b/.test(m[2]);el.value=m[2].match(/\bvalue="([^"]*)"/)?.[1]||'';
    if(m[1]==='select'){
     const opts=html.slice(m.index+m[0].length).split('</select>')[0];
     el.value=opts.match(/<option\s+value="([^"]*)"\s+selected\s*>/)?.[1]||opts.match(/<option\s+value="([^"]*)"/)?.[1]||'';
     if(m[3]==='mealType')el.value='Lunch';
    }
    controls.set(m[3],el);
   }
 }});
 controls.set('joinBody',host);
 const state={savedPlaces:[]};let saved=0,remembered=0;
 const known=id=>foodPlaces.find(r=>r.id===id),escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const api=new Function('$','document','state','foodPlaces','foodLabels','foodAsPlace','mealPickerContext','mealPickerResults','mealPickerEvidence','localDayFood','insertTimedMeal','tripAllowsCountry','getPlace','canonicalPlace','esc','formatDate','readerIcon','readerX','collabViewer','journalRemember','journalPrefs','setJournal','uid','save','render','notice',script+'\nreturn {showJournalMeal,handleMealPicker,refreshMealPicker,addJournalMeal};')(
 elem,{querySelectorAll:()=>modeButtons},state,foodPlaces,foodLabels,foodAsPlace,mealPickerContext,mealPickerResults,mealPickerEvidence,localDayFood,insertTimedMeal,tripAllowsCountry,known,id=>id,escape,v=>v,()=>'<button aria-label="Close">Close</button>','',()=>false,()=>remembered++,()=>({expanded:[]}),()=>{},()=>String(remembered),()=>saved++,()=>{},()=>{});
 return {...api,elem,host,counts:()=>({saved,remembered})};
}
test('actual meal drawer: packed default, city/search-only results, select and save canonical timed meal',()=>{
 const t=plan(),h=drawerHarness(t);h.showJournalMeal(t,date);
 assert.match(h.host.html,/My own food/);assert.match(h.host.html,/Find a place/);assert.doesNotMatch(h.host.html,/<select id="mealPlace"/);
 assert.equal(h.elem('mealMode').value,'own');assert.equal(h.elem('mealPickerPanel').hidden,true);assert.equal(h.elem('mealAddButton').disabled,false);
 const before=JSON.stringify(t);h.handleMealPicker(t,date,'mealPickerMode','find');
 assert.equal(h.elem('mealPickerPanel').hidden,false);assert.equal(h.elem('mealAddButton').disabled,true);
 assert.equal(h.elem('mealPickerResults').innerHTML,'');
 h.elem('mealCity').value=bkCity;h.refreshMealPicker(t,date);
 assert.match(h.elem('mealPickerResults').innerHTML,/Brookline/);assert.doesNotMatch(h.elem('mealPickerResults').innerHTML,/Baltimore/);
 h.elem('mealSearch').value=bk.name;h.refreshMealPicker(t,date);
 h.handleMealPicker(t,date,'mealPickerSelect',bk.id);
 assert.equal(h.elem('mealPlace').value,bk.id);assert.equal(h.elem('mealAddButton').disabled,false);
 assert.ok(h.elem('mealSelectedSummary').innerHTML.includes(bk.name.replaceAll('&','&amp;')));
 assert.equal(JSON.stringify(t),before,'no saved itinerary changes before the explicit Add meal action');
 h.elem('mealTime').value='12:15';h.addJournalMeal(t,date);
 assert.equal(t.days[date][0].catalogRef,bk.id);assert.equal(t.days[date][0].address,bk.address);assert.equal(t.days[date][0].lat,bk.lat);assert.equal(t.days[date][0].time,'12:15');assert.equal(t.days[date][0].city,'Brookline');
 assert.deepEqual(h.counts(),{saved:1,remembered:1});
});
test('actual drawer: city and dietary filter changes invalidate a stale selection; cancel leaves state untouched; own meal still works',()=>{
 const t=plan(),h=drawerHarness(t);h.showJournalMeal(t,date);h.handleMealPicker(t,date,'mealPickerMode','find');
 h.elem('mealCity').value=bkCity;h.elem('mealSearch').value=bk.name;h.refreshMealPicker(t,date);h.handleMealPicker(t,date,'mealPickerSelect',bk.id);
 h.elem('mealCity').value=baCity;h.refreshMealPicker(t,date);assert.equal(h.elem('mealPlace').value,'');assert.equal(h.elem('mealAddButton').disabled,true);
 h.elem('mealPref').value='vegan';h.refreshMealPicker(t,date);assert.equal(t.foodPreference,undefined);assert.deepEqual(h.counts(),{saved:0,remembered:0});
 h.showJournalMeal(t,date);assert.equal(h.elem('mealPref').value,'kosher');assert.equal(h.elem('mealMode').value,'own');h.elem('mealName').value='Picnic';h.elem('mealAddress').value='Our hotel';h.elem('mealTime').value='08:00';h.addJournalMeal(t,date);
 assert.equal(t.days[date][0].name,'Picnic');assert.equal(t.days[date][0].address,'Our hotel');assert.equal(t.days[date][0].catalogRef,undefined);assert.equal(t.foodPreference,undefined);
});

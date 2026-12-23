// Local review state only. No auth, remote account, mail or network writes.
import {countryFor} from './profile-options.js?v=20261223-profile';
// Match explicitly declared destinations, not the trip title or previously added stops.
const countryToken=value=>countryFor(value)?.code||String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
function tripCountryTokens(value){if(Array.isArray(value))return value.flatMap(tripCountryTokens);const name=String(value||'').trim();if(!name)return [];if(countryFor(name))return [countryToken(name)];const parts=name.split(/\s*(?:[,;/&]|\band\b)\s*/i).filter(Boolean);return parts.length>1&&parts.every(p=>countryFor(p))?parts.map(countryToken):[countryToken(name)];}
export function tripAllowsCountry(trip,country,date=''){const token=countryToken(country);if(!token||!trip)return false;const declared=[...tripCountryTokens(trip.country),...tripCountryTokens(trip.countries)];if(!declared.includes(token))return false;const dayCountry=date?trip.dayMeta?.[date]?.country:'';return !dayCountry||tripCountryTokens(dayCountry).includes(token);}
export const KEY='hn-portable-shell-review-v1';
export const routes=['home','explore','discover','community','trips','retreats','quest','profile','inbox','pesach','read','edit','event','pages','destinations','destination','programs','program','pesachplace','circle'];
export const aliases={events:'retreats',guides:'explore',library:'trips'};
export function route(hash=''){
 const [raw,id='']=hash.replace(/^#/,'').split('/');
 const page=aliases[raw]||raw||'home';
 if(page==='explore'&&['activities','map'].includes(id))return {page:'discover',id:id==='map'?'map':''};
 return {page:routes.includes(page)?page:'home',id};
}
export function blank(){return {member:false,likes:[],saved:[],trips:[],pending:null,catalogFilters:{guideQuery:'',region:'',guideArea:'',guideLimit:12,programQuery:'',programCountry:'',programLimit:12,circleQuery:'',questQuery:'',questCountry:''},pesachFilters:{},programCompare:[],savedGuides:[],savedPlaces:[],questProgress:{},filters:{country:'',query:''},programs:[],applications:[],profile:{name:'',bio:'',home:'',languages:'',interests:'',countries:'',travelStyle:'',showOnStories:false,review:'pending'},circles:[],circlePosts:[],circleMessages:{},circleIntents:{},messages:[],inboxPrefs:{radar:false,mute:false},quests:[],following:[],drafts:[],stories:[]};}
export function load(raw){try{const x=JSON.parse(raw);return x&&Array.isArray(x.trips)&&Array.isArray(x.saved)&&x.filters?{...blank(),...x,profile:{...blank().profile,...x.profile},catalogFilters:{...blank().catalogFilters,...x.catalogFilters},pending:null}:blank();}catch{return blank()}}
export function featuredEvent(events,today){return events.filter(e=>e.public!==false&&e.sortDate&&(e.endDate||e.sortDate)>=today).sort((a,b)=>a.sortDate.localeCompare(b.sortDate))[0]||null;}
export function filterTrips(trips,{country='',query=''}){const q=query.trim().toLowerCase();return trips.filter(t=>(!country||t.country===country)&&(!q||[t.title,t.country,...Object.values(t.days).flat().map(s=>s.name)].join(' ').toLowerCase().includes(q)));}
export function request(s,action,id,selection=null,startDate=''){if(!['save','like','copy','program','apply','join','follow','quest','story','guide','place','plan'].includes(action))throw Error('Unknown action');return {...s,pending:{action,id,...(action==='copy'&&selection?{selection:structuredClone(selection)}:{}),...(action==='copy'&&dates(startDate,startDate).length?{startDate}:{})}};}
export function cancel(s){return {...s,pending:null};}
// Normalize source-day/stop selections in source order; identical selections reopen the same independent draft.
export function importSelection(t,selection=null){const all=Object.entries(t.days||{}),spec=Array.isArray(selection)?selection:null;const days=[];for(const [d,stops] of all){const entry=spec?.find(x=>x?.date===d);if(spec&&!entry)continue;const ids=Array.isArray(entry?.ids)?new Set(entry.ids):null;const rows=!spec||entry.all===true?stops:stops.filter(r=>ids?.has(r.id));if(spec&&!entry.all&&!rows.length)continue;days.push([d,rows]);}const full=days.length===all.length&&days.every(([d,r],i)=>d===all[i][0]&&r.length===all[i][1].length);return {days,key:full?'all':JSON.stringify(days.map(([d,r])=>[d,r.map(x=>x.id)])),full};}
export function findImportedTrip(s,t,selection=null,startDate=''){if(!t)return null;const key=importSelection(t,selection).key;return s.trips.find(x=>x.source===t.id&&(x.sourceSelection||'all')===key&&(x.sourceImportStart||'')===(startDate||''))||null;}
export function finish(s,fixtures,makeId){const p=s.pending;if(!p)return {...s,member:true};let n={...s,member:true,pending:null};if(p.action==='save'){if(fixtures.some(t=>t.id===p.id)&&!n.saved.includes(p.id))n.saved=[...n.saved,p.id];}else if(p.action==='like'){if(fixtures.some(t=>t.id===p.id))n.likes=n.likes.includes(p.id)?n.likes.filter(x=>x!==p.id):[...n.likes,p.id];}else if(p.action==='copy'){const t=fixtures.find(t=>t.id===p.id);if(t&&!findImportedTrip(n,t,p.selection,p.startDate)){const set=importSelection(t,p.selection);if(set.days.length){const mappedDate=(d,i)=>p.startDate?advance(p.startDate,i):d;const copied=Object.fromEntries(set.days.map(([d,rows],i)=>[mappedDate(d,i),rows.map(r=>{const {storyPhotos,storyText,...rest}=structuredClone(r);return {...rest,catalogRef:t.id+'|'+r.id,note:''}})]));const meta=Object.fromEntries(set.days.flatMap(([d],i)=>{if(!t.dayMeta?.[d])return [];const {storyPhotos,storyText,...rest}=structuredClone(t.dayMeta[d]);return [[mappedDate(d,i),rest]]}));n.trips=[...n.trips,{id:makeId(),source:t.id,sourceSelection:set.key,...(p.startDate?{sourceImportStart:p.startDate}:{}),title:t.title+(set.full?'':' · selected activities'),country:t.country||'',days:copied,dayMeta:meta,selectedDay:mappedDate(set.days[0][0],0),visibility:'private'}];}}}else if(p.action==='follow'){if(fixtures.some(t=>t.id===p.id)&&!n.following.includes(p.id))n.following=[...n.following,p.id];}else if(p.action==='program'){if(!n.programs.includes(p.id))n.programs=[...n.programs,p.id];}else if(p.action==='place'){if(!n.savedPlaces.includes(p.id))n.savedPlaces=[...n.savedPlaces,p.id];}else if(p.action==='guide'){if(!n.savedGuides.includes(p.id))n.savedGuides=[...n.savedGuides,p.id];}else if(p.action==='quest'){if(!n.quests.includes(p.id))n.quests=[...n.quests,p.id];}return n;}
export function signOut(s){return {...s,member:false,pending:null};}

const iso = date => date.toISOString().slice(0,10);
export const advance = (date, count) => {
  const day = new Date(date + 'T12:00:00Z');
  day.setUTCDate(day.getUTCDate() + count);
  return iso(day);
};
export const format = (date, options) => new Date(date + 'T12:00:00Z')
  .toLocaleDateString('en-US', {...options,timeZone:'UTC'});
export function dates(start,end) {
  if (!/^\d{4}-\d\d-\d\d$/.test(start) || !/^\d{4}-\d\d-\d\d$/.test(end)
      || !Number.isFinite(Date.parse(start)) || !Number.isFinite(Date.parse(end))
      || advance(start,0)!==start || advance(end,0)!==end
      || start > end || end > advance(start,364)) return [];
  const result = [];
  for (let day = start; day <= end; day = advance(day,1)) result.push(day);
  return result;
}

export function changeTripDates(trip,start,end){const next=dates(start,end);if(!next.length||next.length>30)throw Error('Choose a valid trip of up to 30 days.');if((trip.stays||[]).some(s=>s.checkin<start||s.checkout>end))throw Error('Update accommodation dates before shortening this trip.');const old=Object.keys(trip.days).sort();if(old.length>next.length&&old.slice(next.length).some(k=>trip.days[k].length))throw Error('Move activities out of days you would remove first.');const selectedIndex=Math.max(0,old.indexOf(trip.selectedDay));return {...trip,selectedDay:next[Math.min(selectedIndex,next.length-1)],dayMeta:Object.fromEntries(next.flatMap((d,i)=>trip.dayMeta?.[old[i]]?[[d,structuredClone(trip.dayMeta[old[i]])]]:[])),dayNotes:Object.fromEntries(next.flatMap((d,i)=>trip.dayNotes?.[old[i]]?[[d,trip.dayNotes[old[i]]]]:[])),journal:{...(trip.journal||{}),expanded:[next[Math.min(selectedIndex,next.length-1)]]},days:Object.fromEntries(next.map((d,i)=>[d,structuredClone(trip.days[old[i]]||[])]))};}
function sharedStoryPhotos(photos){return Array.isArray(photos)?photos.filter(x=>typeof x==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x)&&x.length<600000).slice(0,4):[];}
export function sharePreview(trip,audience){if(!['friend','circle','public'].includes(audience))return {audience:'private',title:trip.title,days:[]};const entries=Object.entries(trip.days);return {audience,title:trip.title,days:entries.map(([d,rows])=>rows.map(({name,time,tip,fee,currency,rating,storyText,storyPhotos})=>({name,time,...(tip?{tip}:{}),...(fee?{fee,currency}:{}),...(rating?{rating}:{}),...(storyText?{storyText:String(storyText).slice(0,1200)}:{}),...(sharedStoryPhotos(storyPhotos).length?{storyPhotos:sharedStoryPhotos(storyPhotos)}:{})}))),dayStories:entries.map(([d])=>{const m=trip.dayMeta?.[d]||{};return {base:m.base||'',title:m.title||'',storyText:String(m.storyText||'').slice(0,1200),storyPhotos:sharedStoryPhotos(m.storyPhotos)}})};}
export function createTrip(state,{title,country,start,end},makeId){if(!state.member)throw Error('Join the demo before creating a private trip.');title=String(title||'').trim().slice(0,100);country=String(country||'').trim().slice(0,80);const tripDates=dates(start,end);if(!title||!country||!tripDates.length||tripDates.length>30)throw Error('Choose a trip name, destination and up to 30 valid days.');const t={id:makeId(),title,country,days:Object.fromEntries(tripDates.map(d=>[d,[]])),visibility:'private'};return {...state,trips:[...state.trips,t]};}
// Public traveler profile snapshots are opt-in and exclude all private/account fields.
export function publicTravelerProfile(profile){if(profile?.showOnStories!==true)return null;const out={};for(const k of ['name','bio','languages','interests','countries','travelStyle']){const v=String(profile[k]||'').trim().slice(0,k==='bio'?500:k==='countries'?4000:['interests','travelStyle'].includes(k)?500:120);if(v)out[k]=v;}const photo=sharedStoryPhotos([profile.photo])[0];if(photo)out.photo=photo;return Object.keys(out).length?out:null;}
export const profileTagLimit=key=>key==='travelStyle'?3:key==='interests'?5:0;
const profileTagCount=value=>new Set(String(value||'').split(',').map(v=>v.trim()).filter(Boolean)).size;
export function updateTravelerProfile(s,key,value){if(!s.member)return s;const allowed=['name','bio','home','languages','interests','countries','travelStyle','showOnStories'];if(!allowed.includes(key))return s;const limit=profileTagLimit(key);if(limit&&profileTagCount(value)>limit&&profileTagCount(value)>=profileTagCount(s.profile[key]))return s;const next={...s,profile:{...s.profile,[key]:key==='showOnStories'?value===true:String(value||'').slice(0,key==='bio'?500:key==='countries'?4000:['interests','travelStyle'].includes(key)?500:120)}};if(key==='showOnStories'&&value!==true)next.stories=s.stories.map(({author,...story})=>story);return next;}
export function publishStory(state,tripId,makeId,publicTitle){if(!state.member)throw Error('Join the demo before sharing.');const trip=state.trips.find(t=>t.id===tripId);if(!trip)throw Error('Trip not found.');const p=sharePreview(trip,'public'),old=state.stories.find(s=>s.sourceTrip===tripId);if(!p.days.flat().length)throw Error('Add at least one activity before sharing.');return {...state,stories:[...state.stories.filter(s=>s.sourceTrip!==tripId),{id:old?.id||makeId(),sourceTrip:tripId,title:publicTitle===undefined?p.title:(String(publicTitle||'').trim().slice(0,100)||p.days.length+' days'+(trip.country?' in '+trip.country:'')),country:trip.country||'Shared journey',kind:'local-story',intro:'',...(p.dayStories.some(d=>d.storyPhotos.length)?{photo:p.dayStories.find(d=>d.storyPhotos.length).storyPhotos[0]}:p.days.flat().some(r=>r.storyPhotos?.length)?{photo:p.days.flat().find(r=>r.storyPhotos?.length).storyPhotos[0]}:{}),dayMeta:Object.fromEntries(p.dayStories.map((m,i)=>[advance('2000-01-01',i),m])),...(publicTravelerProfile(state.profile)?{author:publicTravelerProfile(state.profile)}:{}),days:Object.fromEntries(p.days.map((rows,i)=>[advance('2000-01-01',i),rows.map((r,j)=>({...r,id:'story-'+i+'-'+j,note:''}))]))}]};}
export function unpublishStory(state,tripId){if(!state.member)return state;const ids=state.stories.filter(s=>s.sourceTrip===tripId).map(s=>s.id);return {...state,stories:state.stories.filter(s=>s.sourceTrip!==tripId),saved:state.saved.filter(id=>!ids.includes(id)),following:state.following.filter(id=>!ids.includes(id))};}

// Adapt the existing private accommodation validation and chronological stay ordering to the review shell.
export function addLocalStay(trip,data,id){const keys=Object.keys(trip.days).sort(),name=String(data.name||'').trim().slice(0,160);if(!name)throw Error('Enter the accommodation name.');if(!dates(data.checkin,data.checkout).length||data.checkin>=data.checkout||data.checkin<keys[0]||data.checkout>keys.at(-1))throw Error('Choose a check-in and check-out within the trip.');if(!['considering','staying'].includes(data.status))throw Error('Choose an accommodation status.');if((trip.stays||[]).length>=50)throw Error('This trip already has 50 stays.');return {...trip,stays:[...(trip.stays||[]),{id,name,checkin:data.checkin,checkout:data.checkout,status:data.status}].sort((a,b)=>a.checkin.localeCompare(b.checkin))};}

// Add one public catalog activity to a user-selected date. Never import an itinerary's original dates.
export function addCatalogActivity(s,{tripId,date,activity,sourceStop,newTrip},makeId){
 if(!s.member)throw Error('Join the demo to add an activity.');
 if(!activity?.routeId||!activity.stopId||!activity.title)throw Error('Activity unavailable.');
 let next=s;
 if(newTrip){
  if(!dates(date,date).length)throw Error('Choose the activity date.');
  next=createTrip(s,{title:newTrip.title,country:activity.country,start:date,end:date},makeId);
  tripId=next.trips.at(-1).id;
 }
 const trip=next.trips.find(t=>t.id===tripId);
 if(!trip||!Object.hasOwn(trip.days,date))throw Error('Choose a day in your trip.');
 if(!tripAllowsCountry(trip,activity.country,date))throw Error('Choose a trip or day in '+(activity.country||'the activity destination')+'.');
 const ref=activity.canonicalRef||activity.routeId+'|'+activity.stopId;
 if(trip.days[date].some(r=>r.catalogRef===ref))return {state:next,tripId,date,duplicate:true};
 const stop={id:makeId(),catalogRef:ref,name:activity.title,country:activity.country,description:activity.description||'',category:activity.category||'sights',lat:activity.lat,lng:activity.lng,minutes:activity.minutes,fee:sourceStop?.fee||'',currency:sourceStop?.currency||'',photo:activity.photo||'',photoAlt:activity.photoAlt||'',credit:activity.credit||null,guidePlaceId:sourceStop?.guidePlaceId,note:'',time:'',...(sourceStop?.activityFacts?{activityFacts:structuredClone(sourceStop.activityFacts)}:{})};
 const updated={...trip,days:{...trip.days,[date]:[...trip.days[date],stop]},selectedDay:date,journal:{...(trip.journal||{}),expanded:[...new Set([...(trip.journal?.expanded||[]),date])]}};
 return {state:{...next,trips:next.trips.map(t=>t.id===tripId?updated:t)},tripId,date,duplicate:false};
}

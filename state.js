import {normalizeTravelMode} from './transport-modes.js?v=20261231-journey';
import {insertTimedMeal} from './food-catalog.js?v=20261230-overnight-catalogDepth';
// Local review state only. No auth, remote account, mail or network writes.
import {manualTravelWindows,normalizeHiddenTravelWindows} from './travel-windows.js?v=20261228-routeEditorial';
import {countryFor} from './profile-options.js?v=20261223-profile';
// Match explicitly declared destinations, not the trip title or previously added stops.
const countryToken=value=>countryFor(value)?.code||String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
function tripCountryTokens(value){if(Array.isArray(value))return value.flatMap(tripCountryTokens);const name=String(value||'').trim();if(!name)return [];if(countryFor(name))return [countryToken(name)];const parts=name.split(/\s*(?:[,;/&]|\band\b)\s*/i).filter(Boolean);return parts.length>1&&parts.every(p=>countryFor(p))?parts.map(countryToken):[countryToken(name)];}
export function tripAllowsCountry(trip,country,date=''){const token=countryToken(country);if(!token||!trip)return false;const declared=[...tripCountryTokens(trip.country),...tripCountryTokens(trip.countries)];if(!declared.includes(token))return false;const dayCountry=date?trip.dayMeta?.[date]?.country:'';return !dayCountry||tripCountryTokens(dayCountry).includes(token);}

// Suggest only a single day with a reliable city match; never carry over the last edited day.
const cityKey=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
export function activityDayChoice(trip,activity){const days=Object.keys(trip?.days||{}).sort().map((d,i)=>({d,i})).filter(({d})=>tripAllowsCountry(trip,activity?.country,d));const city=cityKey(activity?.city||'');const matches=city?days.filter(({d})=>cityKey(String(trip.dayMeta?.[d]?.base||'').split(',')[0])===city):[];const matching=new Set(matches.map(x=>x.d));return {days:[...matches,...days.filter(x=>!matching.has(x.d))],selected:matches.length===1?matches[0].d:'',matching};}
export const KEY='hn-portable-shell-review-v1';
export const routes=['home','start','explore','discover','community','trips','retreats','quest','profile','inbox','pesach','read','edit','event','pages','destinations','destination','stays','programs','program','pesachplace','circle'];
export const aliases={events:'retreats',guides:'explore',library:'trips'};
export function route(hash=''){
 const [raw,id='']=hash.replace(/^#/,'').split('/');
 const page=aliases[raw]||raw||'home';
 if(page==='explore'&&['activities','map'].includes(id))return {page:'discover',id:id==='map'?'map':''};
 return {page:routes.includes(page)?page:'home',id};
}
export function blank(){return {member:false,likes:[],saved:[],trips:[],travelWindows:[],hiddenTravelWindows:[],pending:null,catalogFilters:{guideQuery:'',region:'',guideArea:'',guideLimit:12,programQuery:'',programCountry:'',programLimit:12,circleQuery:'',questQuery:'',questCountry:''},pesachFilters:{},programCompare:[],savedGuides:[],savedPlaces:[],questProgress:{},filters:{country:'',query:'',sort:'recommended'},programs:[],applications:[],profile:{name:'',matchGender:'',matchGenderChosen:false,nameFormat:'full',bio:'',home:'',languages:'',interests:'',countries:'',travelStyle:'',showOnStories:false,showPhoto:false,galleryPhotos:[],galleryCaptions:[],showGallery:false,showSocials:false,showTravelPreferences:false,showPlannedTrips:false,showHostedUpcoming:false,showHostedPast:false,showAttendedPast:false,attendanceVisibility:'everyone',budgetLevel:'',shabbosLevel:'',kosherLevel:'',instagram:'',facebook:'',review:'pending'},circles:[],circleSubscriptions:{},circleDateFilters:{},circlePosts:[],circleMessages:{},circleIntents:{},messages:[],inboxPrefs:{radar:false,mute:false},quests:[],following:[],drafts:[],stories:[]};}
export function load(raw){try{const x=JSON.parse(raw);return x&&Array.isArray(x.trips)&&Array.isArray(x.saved)&&x.filters?{...blank(),...x,travelWindows:manualTravelWindows(x.travelWindows),hiddenTravelWindows:normalizeHiddenTravelWindows(x.hiddenTravelWindows),profile:{...blank().profile,...x.profile,matchGender:['woman','man','other'].includes(x.profile?.matchGender)?x.profile.matchGender:'',matchGenderChosen:typeof x.profile?.matchGenderChosen==='boolean'?x.profile.matchGenderChosen:Object.hasOwn(x.profile||{},'matchGender')},catalogFilters:{...blank().catalogFilters,...x.catalogFilters},pending:null}:blank();}catch{return blank()}}
export function featuredEvent(events,today){return events.filter(e=>e.public!==false&&e.sortDate&&(e.endDate||e.sortDate)>=today).sort((a,b)=>a.sortDate.localeCompare(b.sortDate))[0]||null;}
export function filterTrips(trips,{country='',query=''}){const q=query.trim().toLowerCase();return trips.filter(t=>(!country||t.country===country)&&(!q||[t.title,t.country,...Object.values(t.days).flat().map(s=>s.name)].join(' ').toLowerCase().includes(q)));}
export function request(s,action,id,selection=null,startDate=''){if(!['save','like','copy','program','apply','join','follow','quest','story','guide','place','plan'].includes(action))throw Error('Unknown action');return {...s,pending:{action,id,...(action==='copy'&&selection?{selection:structuredClone(selection)}:{}),...(action==='copy'&&dates(startDate,startDate).length?{startDate}:{})}};}
export function cancel(s){return {...s,pending:null};}
// Normalize source-day/stop selections in source order; identical selections reopen the same independent draft.
export function importSelection(t,selection=null){const all=Object.entries(t.days||{}),spec=Array.isArray(selection)?selection:null;const days=[];for(const [d,stops] of all){const entry=spec?.find(x=>x?.date===d);if(spec&&!entry)continue;const ids=Array.isArray(entry?.ids)?new Set(entry.ids):null;const rows=!spec||entry.all===true?stops:stops.filter(r=>ids?.has(r.id));if(spec&&!entry.all&&!rows.length)continue;days.push([d,rows]);}const full=days.length===all.length&&days.every(([d,r],i)=>d===all[i][0]&&r.length===all[i][1].length);return {days,key:full?'all':JSON.stringify(days.map(([d,r])=>[d,r.map(x=>x.id)])),full};}
export function findImportedTrip(s,t,selection=null,startDate=''){if(!t)return null;const key=importSelection(t,selection).key;return s.trips.find(x=>x.source===t.id&&(x.sourceSelection||'all')===key&&(x.sourceImportStart||'')===(startDate||''))||null;}
export function suggestedStaysForTrip(source,trip){if(!source||!trip||!Array.isArray(source.stays)||source.kind==='local-story'||source.kind==='living-plan')return [];const original=Object.keys(source.days||{}).sort(),target=Object.keys(trip.days||{}).sort();if(original.length!==target.length||trip.sourceSelection&&trip.sourceSelection!=='all')return [];return source.stays.filter(s=>s.suggested===true&&original.includes(s.checkin)&&original.includes(s.checkout)).map(s=>({...s,id:'suggested-'+s.id,checkin:target[original.indexOf(s.checkin)],checkout:target[original.indexOf(s.checkout)],status:'considering'}));}
export function finish(s,fixtures,makeId){const p=s.pending;if(!p)return {...s,member:true};let n={...s,member:true,pending:null};if(p.action==='save'){if(fixtures.some(t=>t.id===p.id)&&!n.saved.includes(p.id))n.saved=[...n.saved,p.id];}else if(p.action==='like'){if(fixtures.some(t=>t.id===p.id))n.likes=n.likes.includes(p.id)?n.likes.filter(x=>x!==p.id):[...n.likes,p.id];}else if(p.action==='copy'){const t=fixtures.find(t=>t.id===p.id);if(t&&!findImportedTrip(n,t,p.selection,p.startDate)){const set=importSelection(t,p.selection);if(set.days.length){const mappedDate=(d,i)=>p.startDate?advance(p.startDate,i):d;const copied=Object.fromEntries(set.days.map(([d,rows],i)=>[mappedDate(d,i),rows.map(r=>{const {storyPhotos,demoStoryPhotos,storyText,tip,rating,sourceTip,publishedNote,...rest}=structuredClone(r);return {...rest,catalogRef:r.catalogRef||t.id+'|'+r.id,country:r.country||t.country,note:'',tip:'',...(tip?{sourceTip:tip}:{}),rating:''}})]));const meta=Object.fromEntries(set.days.flatMap(([d],i)=>{if(!t.dayMeta?.[d])return [];const {storyPhotos,demoStoryPhotos,storyText,publishedNote,...rest}=structuredClone(t.dayMeta[d]);return [[mappedDate(d,i),rest]]}));n.trips=[...n.trips,{id:makeId(),source:t.id,sourceSelection:set.key,...(p.startDate?{sourceImportStart:p.startDate}:{}),title:t.title+(set.full?'':' · selected activities'),country:t.country||'',days:copied,dayMeta:meta,selectedDay:mappedDate(set.days[0][0],0),visibility:'private',...(set.full&&t.stays?.length?{stays:suggestedStaysForTrip(t,{days:copied,sourceSelection:set.key})}:{})}];}}}else if(p.action==='follow'){if(fixtures.some(t=>t.id===p.id)&&!n.following.includes(p.id))n.following=[...n.following,p.id];}else if(p.action==='program'){if(!n.programs.includes(p.id))n.programs=[...n.programs,p.id];}else if(p.action==='place'){if(!n.savedPlaces.includes(p.id))n.savedPlaces=[...n.savedPlaces,p.id];}else if(p.action==='guide'){if(!n.savedGuides.includes(p.id))n.savedGuides=[...n.savedGuides,p.id];}else if(p.action==='quest'){if(!n.quests.includes(p.id))n.quests=[...n.quests,p.id];}return n;}
export function signOut(s){return {...s,member:false,pending:null,...(s.social?{social:{...s.social,pending:null,detail:'',goingActivity:'',actor:'local'}}:{}),...(s.circleDemo?{circleDemo:{...s.circleDemo,actor:'local'}}:{}),...(s.reviewSharedActor?{reviewSharedActor:'local'}:{})};}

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

export function changeTripDates(trip,start,end){const next=dates(start,end);if(!next.length||next.length>30)throw Error('Choose a valid trip of up to 30 days.');if((trip.stays||[]).some(s=>s.checkin<start||s.checkout>end))throw Error('Update accommodation dates before shortening this trip.');const old=Object.keys(trip.days).sort();if(old.length>next.length&&old.slice(next.length).some(k=>trip.days[k].length))throw Error('Move activities out of days you would remove first.');const selectedIndex=Math.max(0,old.indexOf(trip.selectedDay));const privateDayNotes=trip.reviewPrivateNotes&&Object.fromEntries(Object.entries(trip.reviewPrivateNotes).map(([actor,notes])=>{const remapped={...notes};for(const d of old)delete remapped[d];old.forEach((d,i)=>{if(Object.hasOwn(notes,d))remapped[next[i]||d]=notes[d]});return [actor,remapped]}));const privateStops=trip.reviewPrivateStopNotes&&Object.fromEntries(Object.entries(trip.reviewPrivateStopNotes).map(([actor,notes])=>{const migrated={...notes};for(const [d,rows] of Object.entries(trip.days||{}))for(const r of rows)if(!Object.hasOwn(migrated,r.id)){const value=collabPrivateStopNote(trip,actor,d,r.id);if(value||Object.hasOwn(notes,d+'|'+r.id))migrated[r.id]=value;}return [actor,migrated]}));return {...trip,...(privateDayNotes?{reviewPrivateNotes:privateDayNotes}:{}),...(privateStops?{reviewPrivateStopNotes:privateStops}:{}),selectedDay:next[Math.min(selectedIndex,next.length-1)],dayMeta:Object.fromEntries(next.flatMap((d,i)=>trip.dayMeta?.[old[i]]?[[d,structuredClone(trip.dayMeta[old[i]])]]:[])),dayNotes:Object.fromEntries(next.flatMap((d,i)=>trip.dayNotes?.[old[i]]?[[d,trip.dayNotes[old[i]]]]:[])),journal:{...(trip.journal||{}),expanded:[next[Math.min(selectedIndex,next.length-1)]]},days:Object.fromEntries(next.map((d,i)=>[d,structuredClone(trip.days[old[i]]||[])]))};}
function sharedStoryPhotos(photos){return Array.isArray(photos)?photos.filter(x=>typeof x==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x)&&x.length<600000).slice(0,4):[];}
export function sharePreview(trip,audience){if(!['friend','circle','public'].includes(audience))return {audience:'private',title:trip.title,days:[]};const entries=Object.entries(trip.days);return {audience,title:trip.title,days:entries.map(([d,rows])=>rows.map(({name,time,tip,fee,currency,rating,storyText,storyPhotos,publishedNote,arriveBy,transport})=>({name,time,...(normalizeTravelMode(arriveBy||transport)!=='unknown'?{arriveBy:normalizeTravelMode(arriveBy||transport)}:{}),...(publishedNote?{publishedNote:String(publishedNote).slice(0,1200)}:{}),...(tip?{tip}:{}),...(fee?{fee,currency}:{}),...(rating?{rating}:{}),...(storyText?{storyText:String(storyText).slice(0,1200)}:{}),...(sharedStoryPhotos(storyPhotos).length?{storyPhotos:sharedStoryPhotos(storyPhotos)}:{})}))),dayStories:entries.map(([d])=>{const m=trip.dayMeta?.[d]||{};return {...(trip.jewish!==false&&new Date(d+'T12:00:00Z').getUTCDay()===6?{shabbos:true}:{}),base:m.base||'',title:m.title||'',storyText:String(m.storyText||'').slice(0,1200),...(m.publishedNote?{publishedNote:String(m.publishedNote).slice(0,1200)}:{}),storyPhotos:sharedStoryPhotos(m.storyPhotos)}}),publicTripNotes:(trip.publicTripNotes||[]).map(n=>String(n).slice(0,1200))};}
export function createTrip(state,{title,country,start,end},makeId){if(!state.member)throw Error('Join the demo before creating a private trip.');title=String(title||'').trim().slice(0,100);country=String(country||'').trim().slice(0,80);const tripDates=dates(start,end);if(!title||!country||!tripDates.length||tripDates.length>30)throw Error('Choose a trip name, destination and up to 30 valid days.');const t={id:makeId(),title,country,days:Object.fromEntries(tripDates.map(d=>[d,[]])),visibility:'private'};return {...state,trips:[...state.trips,t]};}
// Public traveler profile snapshots are opt-in and exclude all private/account fields.
export function travelerSocialUrl(value,network){
 const raw=String(value||'').trim();if(!raw)return '';
 const host=network==='instagram'?'instagram.com':network==='facebook'?'facebook.com':'';
 if(!host)return '';
 const handle=raw.replace(/^@/,'');
 try{const url=new URL(raw.includes('://')?raw:'https://www.'+host+'/'+handle);if(url.protocol!=='https:'||!['www.'+host,host].includes(url.hostname)||url.username||url.password||url.port)return '';
 const segment=url.pathname.split('/').filter(Boolean);if(segment.length!==1||!/^[A-Za-z0-9._-]{1,100}$/.test(segment[0])||['p','reel','reels','stories','explore','accounts','login','share','watch','groups','events'].includes(segment[0].toLowerCase()))return '';
 if(network==='facebook'&&segment[0]==='profile.php')return /^\d+$/.test(url.searchParams.get('id')||'')?'https://www.facebook.com/profile.php?id='+url.searchParams.get('id'):'';return 'https://www.'+host+'/'+segment[0]+'/';
 }catch{return ''}
}
export function travelerDisplayName(profile){const name=String(profile?.name||'').trim().replace(/\s+/g,' ').slice(0,120),parts=name.split(' ');return profile?.nameFormat==='initial'&&parts.length>1?parts[0]+' '+Array.from(parts.at(-1))[0].toUpperCase()+'.':name;}
export const profileTravelOptions={budgetLevel:['Budget-conscious','Mid-range','Comfort-focused','Flexible'],shabbosLevel:['Shabbos observant','Some Shabbos restrictions','No Shabbos restrictions'],kosherLevel:['Strictly kosher','Kosher where available','No kosher requirement']};
export function publicTravelerProfile(profile){if(profile?.showOnStories!==true)return null;const out={};for(const k of ['name','bio','languages','interests','countries','travelStyle']){const v=String(k==='name'?travelerDisplayName(profile):profile[k]||'').trim().slice(0,k==='bio'?500:k==='countries'?4000:['interests','travelStyle'].includes(k)?500:120);if(v)out[k]=v;}if(profile.showTravelPreferences===true)for(const [key,values] of Object.entries(profileTravelOptions)){if(values.includes(profile[key]))out[key]=profile[key];}const photo=profile.showPhoto===true?sharedStoryPhotos([profile.photo])[0]:null;if(photo)out.photo=photo;const gallery=profile.showGallery===true?sharedStoryPhotos(profile.galleryPhotos).slice(0,3):[];if(gallery.length){out.galleryPhotos=gallery;const captions=gallery.map((_,i)=>String(profile.galleryCaptions?.[i]||'').trim().slice(0,180));if(captions.some(Boolean))out.galleryCaptions=captions;}if(profile.showSocials===true)for(const k of ['instagram','facebook']){const url=travelerSocialUrl(profile[k],k);if(url)out[k]=url;}return Object.keys(out).length?out:null;}
export const profileTagLimit=key=>key==='travelStyle'?3:key==='interests'?5:0;
const profileTagCount=value=>new Set(String(value||'').split(',').map(v=>v.trim()).filter(Boolean)).size;
export function updateTravelerProfile(s,key,value){if(!s.member)return s;if(key==='matchGender'){if(!['','woman','man','other'].includes(value))return s;const next={...s,profile:{...s.profile,matchGender:value,matchGenderChosen:true}};if(Array.isArray(s.social?.upcoming))next.social={...s.social,upcoming:s.social.upcoming.map(p=>p.owner===(s.social.actor||'local')?{...p,matchIdentity:value}:p)};return next;}const toggles=['showOnStories','showPhoto','showGallery','showSocials','showTravelPreferences','showPlannedTrips','showHostedUpcoming','showHostedPast','showAttendedPast'],allowed=[...Object.keys(profileTravelOptions),'name','nameFormat','bio','home','languages','interests','countries','travelStyle','instagram','facebook','attendanceVisibility',...toggles];if(!allowed.includes(key)||key==='nameFormat'&&!['full','initial'].includes(value)||key==='attendanceVisibility'&&!['everyone','participants'].includes(value)||Object.hasOwn(profileTravelOptions,key)&&value!==''&&!profileTravelOptions[key].includes(value))return s;const limit=profileTagLimit(key);if(limit&&profileTagCount(value)>limit&&profileTagCount(value)>=profileTagCount(s.profile[key]))return s;const next={...s,profile:{...s.profile,[key]:toggles.includes(key)?value===true:String(value||'').slice(0,key==='bio'?500:key==='countries'?4000:['interests','travelStyle'].includes(key)?500:['instagram','facebook'].includes(key)?200:120)}};if(key==='showOnStories'&&value!==true)next.stories=s.stories.map(({author,...story})=>story);else if(key==='nameFormat'){const previous=travelerDisplayName(s.profile),name=travelerDisplayName(next.profile);next.stories=s.stories.map(story=>{if(!story.author)return story;const publicName=story.author.name===previous||story.author.name===s.profile.name?name:travelerDisplayName({name:story.author.name,nameFormat:value});return {...story,author:{...story.author,name:publicName}}});if(s.social?.upcoming)next.social={...s.social,upcoming:s.social.upcoming.map(p=>{if(p.owner!==(s.social.actor||'local'))return p;const updateName=n=>n===previous||n===s.profile.name?name:n;return {...p,matchName:updateName(p.matchName),...(p.publicPlan?{publicPlan:{...p.publicPlan,author:updateName(p.publicPlan.author)}}:{})}})}}else if(key==='showTravelPreferences'||Object.hasOwn(profileTravelOptions,key))next.stories=s.stories.map(story=>{if(!story.author)return story;const {budgetLevel,shabbosLevel,kosherLevel,...author}=story.author,visible=publicTravelerProfile(next.profile)||{};for(const k of Object.keys(profileTravelOptions))if(visible[k])author[k]=visible[k];return {...story,author}});else if(key==='showGallery')next.stories=syncTravelerGallery(next);else if(['showPhoto','showSocials','instagram','facebook'].includes(key))next.stories=s.stories.map(story=>{if(!story.author)return story;const {photo,instagram,facebook,...author}=story.author,visible=publicTravelerProfile(next.profile)||{};return {...story,author:{...author,...(visible.photo?{photo:visible.photo}:{}),...(visible.instagram?{instagram:visible.instagram}:{}),...(visible.facebook?{facebook:visible.facebook}:{})}}});return next;}
function syncTravelerGallery(state){const visible=publicTravelerProfile(state.profile)||{};return state.stories.map(story=>{if(!story.author)return story;const {galleryPhotos,galleryCaptions,...author}=story.author;return {...story,author:{...author,...(visible.galleryPhotos?.length?{galleryPhotos:visible.galleryPhotos,...(visible.galleryCaptions?{galleryCaptions:visible.galleryCaptions}:{})}:{})}}});}
export function setTravelerGallery(state,photos,captions=state.profile.galleryCaptions||[]){if(!state.member)return state;const galleryPhotos=sharedStoryPhotos(photos).slice(0,3),galleryCaptions=galleryPhotos.map((_,i)=>String(captions[i]||'').trim().slice(0,180));const next={...state,profile:{...state.profile,galleryPhotos,galleryCaptions}};return {...next,stories:syncTravelerGallery(next)};}
// A shared story has actual activities and at least one author contribution. Private drafts stay private.
export function storyContributions(trip,intro=trip?.intro||''){const rows=Object.values(trip?.days||{}).flat(),meta=Object.values(trip?.dayMeta||{}),text=v=>typeof v==='string'&&v.trim().length>0;return {activities:rows.filter(r=>text(r.name)).length,notes:rows.filter(r=>text(r.storyText)||text(r.tip)||text(r.publishedNote)).length+meta.filter(m=>text(m.storyText)||text(m.publishedNote)).length+(trip.publicTripNotes||[]).filter(text).length+(text(intro)?1:0),photos:rows.reduce((n,r)=>n+sharedStoryPhotos(r.storyPhotos).length,0)+meta.reduce((n,m)=>n+sharedStoryPhotos(m.storyPhotos).length,0)};}
export function storyReadiness(trip,intro=''){const c=storyContributions(trip,intro);return !c.activities?'Add at least one activity before sharing.':!c.notes&&!c.photos?'Add your own experience, tip or photo before publishing a travel story.':'';}
export function rankSharedTrips(rows,helpful=[],sort='recommended'){const likes=new Set(helpful||[]),count=t=>Math.max(likes.has(t.id)?1:0,Number.isFinite(t.helpfulCount)&&t.helpfulCount>=0?Math.floor(t.helpfulCount):0),rich=t=>{const c=storyContributions(t);return Math.min(6,c.notes+c.photos)/6},score=t=>count(t)*2+(t.editorialPick===true?.65:0)+rich(t);return rows.map((t,i)=>({t,i})).sort((a,b)=>sort==='newest'?Number(b.t.publishedAt||0)-Number(a.t.publishedAt||0)||a.i-b.i:sort==='popular'?count(b.t)-count(a.t)||score(b.t)-score(a.t)||a.i-b.i:score(b.t)-score(a.t)||a.i-b.i).map(x=>x.t);}
// Public itinerary content is selected independently from the private working trip.
// Stable visit IDs are not exposed in published records.
export function storySelectionItems(trip){
 const items=[];for(const [i,[date,rows]] of Object.entries(trip?.days||{}).entries()){const day=trip.dayMeta?.[date]||{},label='Day '+(i+1);const add=(r,prefix,name)=>{for(const [field,title] of [['storyText','Reflection'],['tip','Travel tip'],['fee','Cost'],['rating','Rating']])if(r?.[field]!==undefined&&r[field]!==null&&String(r[field]).trim())items.push({key:prefix+'|'+field,label:name+' · '+title,text:String(r[field]),field});for(const [j,photo] of sharedStoryPhotos(r?.storyPhotos).entries())items.push({key:prefix+'|photo|'+j,label:name+' · Photo '+(j+1),photo,field:'storyPhotos'});};add(day,'day:'+date,label);for(const [j,r] of rows.entries())add(r,'visit:'+(r.id||date+'-'+j),r.name||label);};
 // Own planning notes may be shared only through an explicit eye selection.
 // Never expose the shared-trip notebook, even as a publisher selection list.
 if(!trip?.reviewShared)for(const n of tripNotebookRows(trip,'local'))items.push({key:'note:'+n.key,label:n.kind==='day'?'Day '+(Object.keys(trip.days).sort().indexOf(n.date)+1)+' · Note':n.kind==='stop'?n.label+' · Note':'Trip note',text:n.text,field:'publishedNote'});
 return items;
}
export function selectedStoryTrip(trip,selection,hiddenStops=[],headlines=null){
 if(!Array.isArray(selection))return trip;
 const allowed=new Set(selection),hidden=new Set(hiddenStops),copy=structuredClone(trip);
 const pick=(r,prefix)=>{for(const field of ['storyText','tip','fee','rating'])if(!allowed.has(prefix+'|'+field)){delete r[field];if(field==='fee')delete r.currency;}r.storyPhotos=sharedStoryPhotos(r.storyPhotos).filter((_,j)=>allowed.has(prefix+'|photo|'+j));delete r.publishedNote;};
 copy.publicTripNotes=[];
 for(const [date,rows] of Object.entries(copy.days||{})){const m=copy.dayMeta?.[date];if(m){pick(m,'day:'+date);if(allowed.has('note:day|'+date)&&!trip.reviewShared&&trip.dayNotes?.[date])m.publishedNote=String(trip.dayNotes[date]).slice(0,1200);if(headlines&&Object.hasOwn(headlines,date))m.title=String(headlines[date]||'').trim().slice(0,100);}else if(headlines?.[date]||!trip.reviewShared&&allowed.has('note:day|'+date)&&trip.dayNotes?.[date]){copy.dayMeta={...copy.dayMeta,[date]:{...(headlines?.[date]?{title:String(headlines[date]).trim().slice(0,100)}:{}),...(!trip.reviewShared&&allowed.has('note:day|'+date)&&trip.dayNotes?.[date]?{publishedNote:String(trip.dayNotes[date]).slice(0,1200)}:{})}};}
 for(const [j,r] of rows.entries()){pick(r,'visit:'+(r.id||date+'-'+j));if(!trip.reviewShared&&allowed.has('note:stop|'+date+'|'+r.id)&&r.note)r.publishedNote=String(r.note).slice(0,1200);}copy.days[date]=rows.filter(r=>!hidden.has(date+'|'+r.id));}
 if(!trip.reviewShared)copy.publicTripNotes=tripNotebookRows(trip,'local').filter(n=>n.kind==='trip'&&allowed.has('note:'+n.key)).map(n=>String(n.text).slice(0,1200));return copy;
}
export function initialStorySelection(trip,old){
 if(!old)return [];const publicRows=Object.values(old.days||{}).flat(),meta=Object.values(old.dayMeta||{}),values=[...publicRows,...meta],items=storySelectionItems(trip),matched=x=>values.some(r=>x.photo?(r.storyPhotos||[]).includes(x.photo):String(r[x.field]??'')===x.text)||(x.key.startsWith('note:trip|')&&(old.publicTripNotes||[]).includes(x.text));
 if(Array.isArray(trip.storySelection))return items.filter(x=>trip.storySelection.includes(x.key)&&(!x.key.startsWith('note:')||matched(x))).map(x=>x.key);
 return items.filter(x=>!x.key.startsWith('note:')&&matched(x)).map(x=>x.key);
}
export function publishStory(state,tripId,makeId,publicTitle,options={}){if(!state.member)throw Error('Join the demo before sharing.');const trip=state.trips.find(t=>t.id===tripId);if(!trip)throw Error('Trip not found.');if(trip.reviewShared)throw Error('Each collaborator must first approve their own contribution. Shared-trip publication is not connected in this review.');const selectedTrip=selectedStoryTrip(trip,options.selection,options.hiddenStops||[],options.headlines),p=sharePreview(selectedTrip,'public'),old=state.stories.find(s=>s.sourceTrip===tripId),intro=String(options.intro??old?.intro??'').trim().slice(0,1600),reason=storyReadiness(selectedTrip,intro);if(reason)throw Error(reason);
 const catalog=new Map((options.catalog||[]).flatMap(t=>Object.values(t.days||{}).flat().map(r=>[t.id+'|'+r.id,{...r,country:t.country}]))),original=Object.values(selectedTrip.days||{});
 const publicDays=p.days.map((rows,i)=>rows.map((r,j)=>{const local=original[i]?.[j]||{},ref=local.catalogRef||(trip.source?trip.source+'|'+local.id:''),known=catalog.get(ref),ok=known&&String(known.name).trim().toLowerCase()===String(r.name).trim().toLowerCase()&&tripAllowsCountry(trip,known.country);return {...r,id:'story-'+i+'-'+j,note:'',...(ok?{catalogRef:ref,country:known.country,...(Number.isFinite(known.lat)&&Number.isFinite(known.lng)?{lat:known.lat,lng:known.lng}:{}),...(known.photo?{photo:known.photo,photoAlt:known.photoAlt||known.name,credit:known.credit||null}:{}),...(known.category?{category:known.category}:{}),...(known.minutes?{minutes:known.minutes}:{}),...(known.area?{area:known.area}:{}),...(known.description?{description:known.description}:{}),...(known.activityFacts?{activityFacts:structuredClone(known.activityFacts)}:{})}:{})};}));
 const primary=p.dayStories.find(d=>d.storyPhotos.length)?.storyPhotos[0]||p.days.flat().find(r=>r.storyPhotos?.length)?.storyPhotos[0];return {...state,...(Array.isArray(options.selection)?{trips:state.trips.map(t=>t.id===tripId?{...t,storySelection:options.selection.filter(k=>storySelectionItems(t).some(x=>x.key===k)),storyHiddenStops:(options.hiddenStops||[]).filter(k=>Object.entries(t.days).some(([d,rows])=>rows.some(r=>k===d+'|'+r.id)))}:t)}:{}),stories:[...state.stories.filter(s=>s.sourceTrip!==tripId),{id:old?.id||makeId(),sourceTrip:tripId,title:publicTitle===undefined?p.title:(String(publicTitle||'').trim().slice(0,100)||p.days.length+' days'+(trip.country?' in '+trip.country:'')),country:trip.country||'Shared journey',kind:'local-story',intro,...(p.publicTripNotes.length?{publicTripNotes:p.publicTripNotes}:{}),publishedAt:old?.publishedAt||Date.now(),...(primary?{photo:primary}:{}),dayMeta:Object.fromEntries(p.dayStories.map((m,i)=>[advance('2000-01-01',i),m])),...(publicTravelerProfile(state.profile)?{author:publicTravelerProfile(state.profile)}:{}),days:Object.fromEntries(publicDays.map((rows,i)=>[advance('2000-01-01',i),rows]))}]};}
export function unpublishStory(state,tripId){if(!state.member)return state;const ids=state.stories.filter(s=>s.sourceTrip===tripId).map(s=>s.id);return {...state,stories:state.stories.filter(s=>s.sourceTrip!==tripId),saved:state.saved.filter(id=>!ids.includes(id)),following:state.following.filter(id=>!ids.includes(id)),likes:state.likes.filter(id=>!ids.includes(id))};}

// Adapt the existing private accommodation validation and chronological stay ordering to the review shell.
export function addLocalStay(trip,data,id){const keys=Object.keys(trip.days).sort(),name=String(data.name||'').trim().slice(0,160);if(!name)throw Error('Enter the accommodation name.');if(!dates(data.checkin,data.checkout).length||data.checkin>=data.checkout||data.checkin<keys[0]||data.checkout>keys.at(-1))throw Error('Choose a check-in and check-out within the trip.');if(!['considering','staying'].includes(data.status))throw Error('Choose an accommodation status.');if((trip.stays||[]).length>=50)throw Error('This trip already has 50 stays.');return {...trip,stays:[...(trip.stays||[]),{id,name,checkin:data.checkin,checkout:data.checkout,status:data.status,...(data.location?pickPlan(data.location,['address','hotelId','googleMapsUrl','lat','lng','coordinateSource','locationStatus','city','country']):{})}].sort((a,b)=>a.checkin.localeCompare(b.checkin))};}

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
 if(trip.days[date].some(r=>r.catalogRef===ref&&(activity.category!=='food'||(r.mealType||'')===(activity.mealType||'')&&(r.time||'')===(activity.time||''))))return {state:next,tripId,date,duplicate:true};
 const stop={id:makeId(),catalogRef:ref,name:activity.title,country:activity.country,description:activity.description||'',category:activity.category||'sights',...(activity.address?{address:activity.address}:{}),...(activity.diet?{diet:activity.diet}:{}),...(activity.source?{source:activity.source}:{}),lat:activity.lat,lng:activity.lng,minutes:activity.minutes,fee:sourceStop?.fee||'',currency:sourceStop?.currency||'',photo:activity.photo||'',photoAlt:activity.photoAlt||'',credit:activity.credit||null,guidePlaceId:sourceStop?.guidePlaceId,note:'',time:activity.category==='food'&&/^\d{2}:\d{2}$/.test(activity.time||'')?activity.time:'',...(activity.mealType?{mealType:activity.mealType}:{}),...(sourceStop?.activityFacts?{activityFacts:structuredClone(sourceStop.activityFacts)}:{})};
 const updated={...trip,days:{...trip.days,[date]:activity.category==='food'?insertTimedMeal(trip.days[date],stop):[...trip.days[date],stop]},selectedDay:date,journal:{...(trip.journal||{}),expanded:[...new Set([...(trip.journal?.expanded||[]),date])]}};
 return {state:{...next,trips:next.trips.map(t=>t.id===tripId?updated:t)},tripId,date,duplicate:false};
}

/* Shared-trip review: per-author consent. No real accounts or publishing. */
export const sharedNotesDemoId='demo-shared-sri-lanka',sharedNotesStoryId='shared-story-sri-lanka';
const sharedNotePeople={local:'Leah',rachel:'Rochel Stein',eli:'Eli Rosen'};
export function seededSharedNotes(){
 return {local:{text:'Colombo was a lovely first stop. I would leave the morning flexible after the flight.',private:'My private arrival checklist.',share:true},rachel:{text:'The museum was my highlight. I would give it a little more time next time.',private:'My personal travel budget.',share:true},eli:{text:'I preferred the waterfront in the late afternoon. It was a nice way to slow down.',private:'Personal reminder for later.',share:true}};
}
export function updateSharedNote(trip,actor,input){
 if(trip?.id!==sharedNotesDemoId||!Object.hasOwn(sharedNotePeople,actor))throw Error('Unknown contribution.');
 const old=trip.sharedNotes||seededSharedNotes();
 const clean={text:String(input.text||'').trim().slice(0,1200),private:String(input.private||'').slice(0,1200),share:input.share===true,collab:input.collab===true};
 return {...trip,sharedNotes:{...old,[actor]:clean}};
}
export function sharedPublishedNotes(trip){
 const notes=trip?.sharedNotes||seededSharedNotes();
 return Object.entries(sharedNotePeople).flatMap(([id,author])=>{const n=notes[id];return n?.share===true&&String(n.text||'').trim()?[{author,text:String(n.text).trim().slice(0,1200)}]:[];});
}
export function sharedNotesStory(source,trip){
 const original=trip||source;if(!original)return null;
 const days=Object.entries(original.days||{}).slice(0,3),base=source?.dayMeta||{},meta=original.dayMeta||{},contributions=sharedPublishedNotes(trip);
 const publicDays=Object.fromEntries(days.map(([d,rows],i)=>[advance('2000-02-01',i),rows.map((r,j)=>({id:'shared-visit-'+i+'-'+j,name:r.name,...(i===0&&r.name==='Colombo'?{displayName:'Arriving in Colombo',time:'',minutes:null,category:'destination'}:{time:r.time||'',minutes:r.minutes||0,category:r.category}),lat:r.lat,lng:r.lng,area:r.area,photo:r.photo||'',photoAlt:r.photoAlt||r.name,credit:r.credit||null,catalogRef:r.catalogRef||(source?.id+'|'+r.id),...(i===0&&r.name==='Colombo'?{contributions}:{} )}))]));
 return {id:sharedNotesStoryId,title:'Sri Lanka with friends',country:'Sri Lanka',kind:'local-story',sharedReviewStory:true,author:{name:'Leah, Rochel Stein & Eli Rosen'},photo:source?.photo||'',intro:'Three friends, one itinerary, three perspectives. This fictional journey illustrates individual notes shared with the community.',days:publicDays,dayMeta:Object.fromEntries(days.map(([d],i)=>[advance('2000-02-01',i),{base:meta[d]?.base||base[d]?.base||'Sri Lanka',title:''}]))};
}

/* Collaborative plan history is intentionally separate from private or published notes. */
const sharedPlanKeys=['title','country','countries','days','dayMeta','stays','transport','preferences','jewish','cover'];
const planStopKeys=['id','name','time','minutes','address','lat','lng','country','category','area','catalogRef','source','description','photo','photoAlt','credit','fee','currency','locked','meal','mealType','communityPurpose','resourceOnly','diet','kind','suggested','guidePlaceId','activityFacts','sourceQuest','sourceTip','routeLocked','packageId','shabbosWalk','arriveBy','transport'];
const pickPlan=(obj,keys)=>Object.fromEntries(keys.filter(k=>obj&&Object.hasOwn(obj,k)).map(k=>[k,structuredClone(obj[k])]));
export function sharedCollabNotes(trip){const notes=trip?.sharedNotes||seededSharedNotes();return Object.entries(sharedNotePeople).flatMap(([id,author])=>{const n=notes[id];return n?.collab===true&&String(n.text||'').trim()?[{author,text:String(n.text).trim().slice(0,1200)}]:[];});}
export function collabPlanSnapshot(trip){
 const p=pickPlan(trip,sharedPlanKeys.filter(x=>!['days','dayMeta','stays','preferences','cover','transport'].includes(x)));
 p.days=Object.fromEntries(Object.entries(trip.days||{}).map(([d,rows])=>[d,rows.map(r=>pickPlan(r,planStopKeys))]));
 p.dayMeta=Object.fromEntries(Object.entries(trip.dayMeta||{}).map(([d,m])=>[d,pickPlan(m,['title','base','lat','lng','country','description'])]));
 p.stays=(trip.stays||[]).map(r=>pickPlan(r,['id','name','checkin','checkout','status','address','lat','lng','source']));
 return p;
}
// Durable local annotation archive is separate from the public/shared plan and version snapshots.
const privateStopFields=['note','tip','storyText','storyPhotos','rating'];
const privateDayFields=['storyText','storyPhotos'];
export function retainCollabAnnotations(trip,previous=null){
 if(!trip?.reviewShared)return trip;
 const prior=trip.collabAnnotationArchive||previous?.collabAnnotationArchive||{},stops={...(prior.stops||{})},dayMeta={...(prior.dayMeta||{})};
 for(const t of [previous,trip].filter(Boolean)){for(const r of Object.values(t.days||{}).flat()){if(!r.id)continue;const own=pickPlan(r,privateStopFields);if(Object.keys(own).length)stops[r.id]={...(stops[r.id]||{}),...own};}
 for(const [d,m] of Object.entries(t.dayMeta||{})){const own=pickPlan(m,privateDayFields);if(Object.keys(own).length)dayMeta[d]={...(dayMeta[d]||{}),...own};}}
 return {...trip,collabAnnotationArchive:{stops,dayMeta}};
}
export function collabPrivateStopNote(trip,actor,date,id){const notes=trip?.reviewPrivateStopNotes?.[actor]||{};if(Object.hasOwn(notes,id))return notes[id];if(Object.hasOwn(notes,date+'|'+id))return notes[date+'|'+id];return Object.entries(notes).filter(([k])=>k.endsWith('|'+id)).at(-1)?.[1]||'';}
export function setCollabPrivateStopNote(trip,actor,id,value){const notes=trip.reviewPrivateStopNotes||{};return {...trip,reviewPrivateStopNotes:{...notes,[actor]:{...notes[actor],[id]:String(value||'').slice(0,1200)}}};}
export function restoreCollabPlan(trip,snapshot){
 const source=retainCollabAnnotations(trip),archive=source.collabAnnotationArchive||{},existing=new Map(Object.values(trip.days||{}).flat().map(r=>[r.id,r]));
 const p=structuredClone(snapshot),days=Object.fromEntries(Object.entries(p.days||{}).map(([d,rows])=>[d,rows.map(r=>({...archive.stops?.[r.id],...pickPlan(existing.get(r.id),privateStopFields),...r}))]));
 const dayMeta=Object.fromEntries(Object.entries(p.dayMeta||{}).map(([d,m])=>[d,{...archive.dayMeta?.[d],...pickPlan(trip.dayMeta?.[d],privateDayFields),...m}]));
 return {...source,...p,days,dayMeta};
}
export function savePlanVersion(trip,{label='Saved version',author='',at=new Date().toISOString()}={}){
 const snapshot=trip.reviewShared?collabPlanSnapshot(trip):structuredClone(trip);delete snapshot.versions;
 return {...trip,versions:[...(trip.versions||[]),{label,snapshot,at,...(author?{author}:{})}]};
}
export function restorePlanVersion(trip,index,{author='',at=new Date().toISOString()}={}){
 const v=trip.versions?.[index];if(!v?.snapshot)return trip;
 const checkpoint=savePlanVersion(trip,{label:'Before restoring · '+v.label,author,at});
 return trip.reviewShared?restoreCollabPlan(checkpoint,collabPlanSnapshot(v.snapshot)):{...structuredClone(v.snapshot),versions:checkpoint.versions};
}
export function copyPlanVersion(trip,index,id){const version=trip.versions?.[index];if(!version?.snapshot||!id)throw Error('Version unavailable.');const p=collabPlanSnapshot(version.snapshot);return {...p,id,title:(p.title||trip.title||'Trip')+' · Copy',visibility:'private'};}
export function trackCollabChange(trip,previous,actor,at=new Date().toISOString()){
 if(!trip?.reviewShared||!Object.hasOwn(sharedNotePeople,actor))return trip;
 const next=collabPlanSnapshot(trip),old=previous&&collabPlanSnapshot(previous),entries=trip.changeLog||previous?.changeLog||[];
 let label='';
 if(!old)label='Created the shared itinerary';
 else if(JSON.stringify(old)!==JSON.stringify(next)){
 const before=new Map(Object.entries(old.days).flatMap(([d,rows])=>rows.map((r,i)=>[r.id,{r,d,i}]))),after=new Map(Object.entries(next.days).flatMap(([d,rows])=>rows.map((r,i)=>[r.id,{r,d,i}])));
 const added=[...after].find(([id])=>!before.has(id)),removed=[...before].find(([id])=>!after.has(id)),moved=[...after].find(([id,x])=>before.has(id)&&before.get(id).d!==x.d),changed=[...after].find(([id,x])=>before.has(id)&&JSON.stringify(before.get(id).r)!==JSON.stringify(x.r));
 label=added?'Added '+added[1].r.name:removed?'Removed '+removed[1].r.name:moved?'Moved '+moved[1].r.name:changed?'Updated '+changed[1].r.name:JSON.stringify(old.days)!==JSON.stringify(next.days)?'Reordered activities':JSON.stringify(old.stays)!==JSON.stringify(next.stays)?'Updated accommodation':'Updated trip details';
 }
 if(!label&&previous){const a=previous.sharedNotes?.[actor],b=trip.sharedNotes?.[actor];if(!!a?.collab!==!!b?.collab||(b?.collab&&a?.text!==b?.text))label=b?.collab?'Shared a collaboration note':'Removed a collaboration note';}
 if(!label)return trip;
 const last=entries.at(-1),author=sharedNotePeople[actor],coalesce=last?.author===author&&last?.label===label&&Date.parse(at)-Date.parse(last.at)<60000;return {...trip,changeLog:[...(coalesce?entries.slice(0,-1):entries),{id:at+'-'+entries.length,author,at,label}].slice(-40)};
}

// Private coordination stays on the shared-trip record; published itineraries do not contain polls.
export function tripPlanPolls(t){if(!t?.reviewShared)return [];if(Array.isArray(t.tripPlanPolls))return t.tripPlanPolls;const dates=Object.keys(t.days||{}).sort(),day=dates.find(d=>new Date(d+'T12:00:00Z').getUTCDay()===5)||dates[1]||dates[0];if(!day)return [];const friday=new Date(day+'T12:00:00Z').getUTCDay()===5;return [{id:'private-example-poll',owner:'rachel',day,title:friday?'Friday afternoon plans':'Afternoon plans',audience:['local','rachel','eli'],options:[{label:t.country==='Japan'?'Walk through Ueno Park':'Explore the old town on foot',time:'14:00'},{label:t.country==='Japan'?'Visit a museum together':'Relax by the beach',time:'15:00'}],votes:{rachel:0,eli:1},status:'open'}];}
export function visibleTripPlans(t,actor){return tripPlanPolls(t).filter(x=>x.audience?.includes(actor));}
export function createTripPlanPoll(t,actor,raw,id){if(!t?.reviewShared||!Object.hasOwn(sharedNotePeople,actor))throw Error('Only trip members can propose plans.');const title=String(raw.title||'').trim().slice(0,100),day=raw.day;if(!title||!Object.hasOwn(t.days,day))throw Error('Choose a day and give the plan a title.');const options=(raw.options||[]).filter(o=>String(o.label||'').trim()).map(o=>({label:String(o.label).trim().slice(0,100),time:String(o.time||'')}));if(!options.length||options.length>5||options.some(o=>o.time&&!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(o.time))||new Set(options.map(o=>o.label+'|'+o.time)).size!==options.length)throw Error('Choose one to five distinct activities and valid times.');const audience=[...new Set([actor,...(raw.audience||[]).filter(a=>Object.hasOwn(sharedNotePeople,a))])];if(audience.length<2)throw Error('Choose at least one friend.');return {...t,tripPlanPolls:[...tripPlanPolls(t),{id,owner:actor,day,title,options,audience,votes:{},status:'open'}]};}
export function voteTripPlanPoll(t,actor,id,index){const poll=visibleTripPlans(t,actor).find(x=>x.id===id&&x.status==='open');if(!poll||!Number.isInteger(index)||!poll.options[index])throw Error('This poll is unavailable.');const votes={...poll.votes};if(votes[actor]===index)delete votes[actor];else votes[actor]=index;return {...t,tripPlanPolls:tripPlanPolls(t).map(x=>x.id===id?{...x,votes}:x)};}
export function confirmTripPlanPoll(t,actor,id,index,stopId){const p=visibleTripPlans(t,actor).find(x=>x.id===id&&x.status==='open');if(!p||!(actor==='local'||actor===p.owner)||actor==='eli'&&t.id!==sharedNotesDemoId||!p.options[index]||!t.days[p.day])throw Error('The trip owner or an editor who proposed the plan can add it.');const option=p.options[index],rows=[...t.days[p.day]],stop={id:stopId,name:option.label,time:option.time,note:'',category:'activity',fromTripPlan:id};const before=option.time?rows.findIndex(x=>x.time&&x.time>option.time):-1;if(before<0)rows.push(stop);else rows.splice(before,0,stop);return {...t,days:{...t.days,[p.day]:rows},tripPlanPolls:tripPlanPolls(t).map(x=>x.id===id?{...x,status:'decided',chosen:index,addedStopId:stopId}:x)};}

/** Local private notebook: references existing day/visit notes instead of copying them. */
export function tripNotebookRows(trip,actor='local'){
 const scope=trip.reviewShared?actor:'local',rows=(trip.privateNotebook?.[scope]||[]).filter(n=>String(n.text||'').trim()).map(n=>({key:'trip|'+n.id,kind:'trip',label:'Trip note',text:n.text}));
 for(const date of Object.keys(trip.days||{}).sort()){
  const text=trip.reviewShared?trip.reviewPrivateNotes?.[scope]?.[date]:trip.dayNotes?.[date];
  if(String(text||'').trim())rows.push({key:'day|'+date,kind:'day',date,label:'Day notes',text});
  for(const r of trip.days[date]||[]){const text=trip.reviewShared?collabPrivateStopNote(trip,scope,date,r.id):r.note;if(String(text||'').trim())rows.push({key:'stop|'+date+'|'+r.id,kind:'stop',date,label:r.name,text});}
 }
 return rows;
}
export function saveTripNotebookNote(trip,actor,key,value,attachment='',makeId=()=>Date.now().toString()){
 const text=String(value||'').trim(),scope=trip.reviewShared?actor:'local';if(text.length>1200)throw Error('Keep notes under 1,200 characters.');
 const existing=key?tripNotebookRows(trip,scope).find(n=>n.key===key):null;if(key&&!existing)throw Error('This note is no longer available.');
 const dest=key||attachment||'trip|'+makeId(),[kind,date,id]=dest.split('|');
 if(kind==='trip'){const rows=trip.privateNotebook?.[scope]||[];return {...trip,privateNotebook:{...trip.privateNotebook,[scope]:[...rows.filter(n=>n.id!==date),...(text?[{id:date,text}]:[])]}};}
 if(!trip.days?.[date])throw Error('Choose an existing day.');
 if(kind==='day'){const prior=trip.reviewShared?trip.reviewPrivateNotes?.[scope]?.[date]:trip.dayNotes?.[date],next=!key&&prior&&text?prior+'\n'+text:text;if(next.length>1200)throw Error('This day note is full; edit it before adding more.');return trip.reviewShared?{...trip,reviewPrivateNotes:{...trip.reviewPrivateNotes,[scope]:{...trip.reviewPrivateNotes?.[scope],[date]:next}}}:{...trip,dayNotes:{...trip.dayNotes,[date]:next}};}
 if(kind==='stop'){const r=trip.days[date].find(r=>r.id===id);if(!r)throw Error('Choose an existing activity.');const prior=trip.reviewShared?collabPrivateStopNote(trip,scope,date,id):r.note,next=!key&&prior&&text?prior+'\n'+text:text;if(next.length>1200)throw Error('This activity note is full; edit it before adding more.');return trip.reviewShared?setCollabPrivateStopNote(trip,scope,id,next):{...trip,days:{...trip.days,[date]:trip.days[date].map(r=>r.id===id?{...r,note:next}:r)}};}
 throw Error('Invalid note attachment.');
}

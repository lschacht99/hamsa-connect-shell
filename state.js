// Local review state only. No auth, remote account, mail or network writes.
export const KEY='hn-portable-shell-review-v1';
export const routes=['home','explore','community','trips','retreats','quest','profile','inbox','pesach','read','edit','event','pages'];
export const aliases={events:'retreats',guides:'explore',library:'trips'};
export function route(hash=''){
 const [raw,id='']=hash.replace(/^#/,'').split('/');
 const page=aliases[raw]||raw||'home';
 return {page:routes.includes(page)?page:'home',id};
}
export function blank(){return {member:false,saved:[],trips:[],pending:null,filters:{country:'',query:''},programs:[],applications:[],profile:{name:'',bio:'',home:'',languages:'',interests:'',countries:'',travelStyle:'',review:'pending'},circles:[],messages:[],quests:[],following:[],drafts:[]};}
export function load(raw){try{const x=JSON.parse(raw);return x&&Array.isArray(x.trips)&&Array.isArray(x.saved)&&x.filters?{...blank(),...x,profile:{...blank().profile,...x.profile},pending:null}:blank();}catch{return blank()}}
export function featuredEvent(events,today){return events.filter(e=>e.public!==false&&e.sortDate&&(e.endDate||e.sortDate)>=today).sort((a,b)=>a.sortDate.localeCompare(b.sortDate))[0]||null;}
export function filterTrips(trips,{country='',query=''}){const q=query.trim().toLowerCase();return trips.filter(t=>(!country||t.country===country)&&(!q||[t.title,t.country,...Object.values(t.days).flat().map(s=>s.name)].join(' ').toLowerCase().includes(q)));}
export function request(s,action,id){if(!['save','copy','program','apply','join','follow'].includes(action))throw Error('Unknown action');return {...s,pending:{action,id}};}
export function cancel(s){return {...s,pending:null};}
export function finish(s,fixtures,makeId){const p=s.pending;if(!p)return {...s,member:true};let n={...s,member:true,pending:null};if(p.action==='save'){if(fixtures.some(t=>t.id===p.id)&&!n.saved.includes(p.id))n.saved=[...n.saved,p.id];}else if(p.action==='copy'){const t=fixtures.find(t=>t.id===p.id);if(t&&!n.trips.some(x=>x.source===t.id)){n.trips=[...n.trips,{id:makeId(),source:t.id,title:t.title,days:structuredClone(t.days),visibility:'private'}];}}else if(p.action==='follow'){if(fixtures.some(t=>t.id===p.id)&&!n.following.includes(p.id))n.following=[...n.following,p.id];}else if(p.action==='program'){if(!n.programs.includes(p.id))n.programs=[...n.programs,p.id];}else if(p.action==='apply'){if(!n.applications.includes(p.id))n.applications=[...n.applications,p.id];}return n;}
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

export function changeTripDates(trip,start,end){const next=dates(start,end);if(!next.length||next.length>30)throw Error('Choose a valid trip of up to 30 days.');const old=Object.keys(trip.days).sort();if(old.length>next.length&&old.slice(next.length).some(k=>trip.days[k].length))throw Error('Move activities out of days you would remove first.');return {...trip,days:Object.fromEntries(next.map((d,i)=>[d,structuredClone(trip.days[old[i]]||[])]))};}
export function sharePreview(trip,audience){if(!['friend','circle','public'].includes(audience))return {audience:'private',title:trip.title,days:[]};return {audience,title:trip.title,days:Object.values(trip.days).map(rows=>rows.map(({name,time,tip,fee,currency,rating})=>({name,time,...(tip?{tip}:{}),...(fee?{fee,currency}:{}),...(rating?{rating}:{})})))};}

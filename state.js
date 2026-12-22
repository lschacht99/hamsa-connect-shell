// Local review state only. No auth, remote account, mail or network writes.
export const KEY='hn-portable-shell-review-v1';
export const routes=['home','explore','community','trips','retreats','quest','profile','inbox','pesach','read','edit','event','pages'];
export const aliases={events:'retreats',guides:'explore',library:'trips'};
export function route(hash=''){
 const [raw,id='']=hash.replace(/^#/,'').split('/');
 const page=aliases[raw]||raw||'home';
 return {page:routes.includes(page)?page:'home',id};
}
export function blank(){return {member:false,saved:[],trips:[],pending:null,filters:{country:'',query:''},programs:[],applications:[]};}
export function load(raw){try{const x=JSON.parse(raw);return x&&Array.isArray(x.trips)&&Array.isArray(x.saved)&&x.filters?{...blank(),...x,pending:null}:blank();}catch{return blank()}}
export function featuredEvent(events,today){return events.filter(e=>e.public!==false&&e.sortDate&&(e.endDate||e.sortDate)>=today).sort((a,b)=>a.sortDate.localeCompare(b.sortDate))[0]||null;}
export function filterTrips(trips,{country='',query=''}){const q=query.trim().toLowerCase();return trips.filter(t=>(!country||t.country===country)&&(!q||[t.title,t.country,...Object.values(t.days).flat().map(s=>s.name)].join(' ').toLowerCase().includes(q)));}
export function request(s,action,id){if(!['save','copy','program','apply','join'].includes(action))throw Error('Unknown action');return {...s,pending:{action,id}};}
export function cancel(s){return {...s,pending:null};}
export function finish(s,fixtures,makeId){const p=s.pending;if(!p)return {...s,member:true};let n={...s,member:true,pending:null};if(p.action==='save'){if(fixtures.some(t=>t.id===p.id)&&!n.saved.includes(p.id))n.saved=[...n.saved,p.id];}else if(p.action==='copy'){const t=fixtures.find(t=>t.id===p.id);if(t&&!n.trips.some(x=>x.source===t.id)){n.trips=[...n.trips,{id:makeId(),source:t.id,title:t.title,days:structuredClone(t.days),visibility:'private'}];}}else if(p.action==='program'){if(!n.programs.includes(p.id))n.programs=[...n.programs,p.id];}else if(p.action==='apply'){if(!n.applications.includes(p.id))n.applications=[...n.applications,p.id];}return n;}
export function signOut(s){return {...s,member:false,pending:null};}

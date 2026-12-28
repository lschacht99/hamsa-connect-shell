import {contactBlocked} from './contact-safety.js?v=20261227-contactSafety';
import {demoPeople} from './demo-people.js?v=20261227-candidProfiles';
// Flexible travel intentions: deliberately separate from published itineraries and country circles.
export const flexRegions=['Anywhere','Africa','Asia','Europe','North America','South America','Oceania'];
export const flexShabbos=['Shabbos observant','Some Shabbos restrictions','No Shabbos restrictions'];
export const flexKosher=['Strictly kosher','Kosher where available','No kosher requirement'];
export const flexBudgets=['Any budget','Budget-conscious','Mid-range','Comfort-focused','Flexible'];
export const flexDefaults=()=>({region:'Anywhere',when:'anytime',month:'',start:'',end:'',budget:'Any budget',audience:'all',note:'',shareTravelPreferences:false,shabbosLevel:'',kosherLevel:''});
export const flexActors=Object.freeze(Object.fromEntries(Object.entries(demoPeople).map(([id,p])=>[id,{name:p.name,identity:p.identity}])));
export const exampleFlexIntentions=[
 {peer:'rachel',regions:['Asia','Europe'],when:'month',month:'2027-03',budget:'Budget-conscious',audience:'women',note:'I have a few weeks free in March and would love to find someone to plan an adventure with.',style:'Culture · Walking',shareTravelPreferences:true,shabbosLevel:'Shabbos observant',kosherLevel:'Strictly kosher'},
 {peer:'eli',regions:['North America'],when:'range',start:'2027-05-07',end:'2027-05-24',budget:'Budget-conscious',audience:'men',note:'Open to a road trip or hiking somewhere new.',style:'Hiking · Outdoors'},
 {peer:'noa',regions:['Anywhere'],when:'anytime',budget:'Mid-range',audience:'all',note:'Happy to pick a destination together, especially somewhere with Jewish history.',style:'Culture · City breaks'},
 {peer:'dan',regions:['Asia','Africa'],when:'anytime',budget:'Flexible',audience:'all',note:'Nature, markets and a couple of weeks somewhere adventurous.',style:'Nature · Adventure',shareTravelPreferences:true,shabbosLevel:'Some Shabbos restrictions',kosherLevel:'Kosher where available'},
 {peer:'maya',regions:['Europe','Asia'],when:'range',start:'2027-04-01',end:'2027-04-20',budget:'Flexible',audience:'all',note:'I’m open to a trip in April; destination is flexible.',style:'Photography · Slow travel'},
 {peer:'devorah',regions:['Europe','Asia'],when:'range',start:'2027-04-18',end:'2027-05-09',budget:'Comfort-focused',audience:'women',note:'A relaxed city break with other women; I love museums, gentle walks and a slower pace.',style:'Museums · Slow travel',shareTravelPreferences:true,shabbosLevel:'Shabbos observant',kosherLevel:'Strictly kosher'},
 {peer:'shimon',regions:['Asia','Europe','Africa'],when:'month',month:'2027-05',budget:'Budget-conscious',audience:'all',note:'Interested in nature and Jewish history. Happy to plan with others and split local transport.',style:'Hiking · Jewish heritage',shareTravelPreferences:true,shabbosLevel:'Shabbos observant',kosherLevel:'Strictly kosher'}
];
const dayOK=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+'T00:00:00Z'))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const monthOK=x=>/^\d{4}-(0[1-9]|1[0-2])$/.test(x||'');
export function flexWindow(v){if(v.when==='month'&&monthOK(v.month)){const [year,month]=v.month.split('-').map(Number);return {start:v.month+'-01',end:new Date(Date.UTC(year,month,0,12)).toISOString().slice(0,10)}}if(v.when==='range'&&dayOK(v.start)&&dayOK(v.end)&&v.start<=v.end)return {start:v.start,end:v.end};return {start:'',end:''};}
export function normalizeFlex(v){const f={...flexDefaults(),...v};if(!flexRegions.includes(f.region)||!['anytime','month','range'].includes(f.when)||!flexBudgets.includes(f.budget)||!['all','women','men'].includes(f.audience))throw Error('Select valid travel preferences.');if(f.when==='month'&&!monthOK(f.month)||f.when==='range'&&(!dayOK(f.start)||!dayOK(f.end)||f.start>f.end))throw Error('Choose valid dates.');return {region:f.region,when:f.when,month:f.when==='month'?f.month:'',start:f.when==='range'?f.start:'',end:f.when==='range'?f.end:'',budget:f.budget,audience:f.audience,note:String(f.note||'').trim().slice(0,280),shareTravelPreferences:f.shareTravelPreferences===true,shabbosLevel:f.shareTravelPreferences===true&&flexShabbos.includes(f.shabbosLevel)?f.shabbosLevel:'',kosherLevel:f.shareTravelPreferences===true&&flexKosher.includes(f.kosherLevel)?f.kosherLevel:''};}
const allowed=(audience,identity)=>audience==='all'||audience==='women'&&identity==='woman'||audience==='men'&&identity==='man';
export function flexCompatible(filter,person,actor,today=''){
 if(!person||person.peer===actor||!flexActors[person.peer]||!flexActors[actor])return false;
 if(!allowed(person.audience||'all',flexActors[actor].identity)||!allowed(filter.audience||'all',flexActors[person.peer].identity))return false;
 if(filter.region!=='Anywhere'&&!person.regions.includes('Anywhere')&&!person.regions.includes(filter.region))return false;
 if(filter.budget!=='Any budget'&&filter.budget!=='Flexible'&&person.budget!=='Flexible'&&person.budget!=='Any budget'&&person.budget!==filter.budget)return false;
 const a=flexWindow(filter),b=flexWindow(person);if(today&&b.end&&b.end<today)return false;
 return (!a.end||!b.start||a.end>=b.start)&&(!b.end||!a.start||b.end>=a.start);
}
export function flexCandidates(s,actor,filter=flexDefaults(),today=''){const custom=s.flexIntentions||{},seed=exampleFlexIntentions.filter(p=>!Object.hasOwn(custom,p.peer)),published=Object.entries(custom).flatMap(([peer,v])=>v?[{...v,peer,regions:[v.region]}]:[]);return [...seed,...published].filter(p=>flexCompatible(filter,p,actor,today)&&!contactBlocked(s.unifiedChatPrefs,'demo',actor,p.peer));}
const fmt=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
export function flexDateLabel(v){if(v.when==='month'&&monthOK(v.month))return new Date(v.month+'-01T12:00:00Z').toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'});const w=flexWindow(v);return w.start?fmt(w.start)+' – '+fmt(w.end):'Dates flexible';}
export function flexConnectionsFor(s,actor,peer){return (s.flexConnections||[]).find(x=>[x.from,x.to].includes(actor)&&[x.from,x.to].includes(peer))||null;}
export function flexRequest(s,actor,peer,filter,today=''){if(!flexCandidates(s,actor,filter,today).some(p=>p.peer===peer))throw Error('That traveler is unavailable for this plan.');if(flexConnectionsFor(s,actor,peer))return s;return {...s,flexConnections:[...(s.flexConnections||[]),{id:[actor,peer].sort().join('-'),from:actor,to:peer,status:'pending'}]};}
export function flexWithdraw(s,actor,id){const r=(s.flexConnections||[]).find(x=>x.id===id&&x.from===actor&&x.status==='pending');if(!r)return s;return {...s,flexConnections:(s.flexConnections||[]).filter(x=>x.id!==id)};}
export function flexRespond(s,actor,id,status){if(!['accepted','declined'].includes(status))return s;return {...s,flexConnections:(s.flexConnections||[]).map(r=>r.id===id&&r.to===actor&&r.status==='pending'&&(status==='declined'||!contactBlocked(s.unifiedChatPrefs,'demo',actor,r.from))?{...r,status}:r)};}
export const flexThreadId=(a,b)=>'flex-chat-'+[a,b].sort().join('-');

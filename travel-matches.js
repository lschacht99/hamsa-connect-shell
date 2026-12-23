// Local review of mutually opted-in travel overlap. The same social projection and request logic is used for real planner data.
import {socialState,mutualOverlap,travelMatchLink} from './social-discovery.js?v=20261223-travelmatches1';
export const matchDemoPeople={local:'You (example traveler)',rachel:'Rachel S.',noa:'Noa B.',maya:'Maya K.',eli:'Eli R.',dan:'Daniel L.'};
const dayRange=(start,end)=>{const fmt=v=>new Date(v+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});return fmt(start)+(end===start?'':' – '+fmt(end));};
export function demoMatchSession(state,actor='local'){
 const make=(owner,start,end,identity,audience='all',opt=true)=>({id:'example-window-'+owner,owner,country:'Japan',start,end,visible:false,matchOnly:true,matchDates:opt,matchAudience:audience,matchIdentity:identity,matchName:matchDemoPeople[owner],intentions:[],offers:[],legs:[]});
 return {member:true,profile:{review:'approved-demo'},social:{actor,upcoming:[make('local','2027-04-01','2027-04-13','woman','women'),make('rachel','2027-04-05','2027-04-09','woman','women'),make('noa','2027-04-10','2027-04-18','woman','all'),make('maya','2027-04-02','2027-04-06','woman','women',false),make('eli','2027-04-04','2027-04-10','man','men'),make('dan','2027-04-08','2027-04-14','man','men')],joinRequests:state.matchDemoRequests||[]}};
}
export function matchCards(s,actor,{esc,btn},demo=false,now=''){
 const matches=mutualOverlap(s,actor,now);
 if(!matches.length)return '<div class="match-empty"><p>No overlapping travel dates yet.</p><small>Only people who both allow the connection can appear here.</small></div>';
 return '<div class="match-results">'+matches.map(m=>{const r=travelMatchLink(s,m),name=esc(m.otherName),initials=esc(m.otherName.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()),action=r?.status==='accepted'?'<span class="match-status">Connected</span>':r?.status==='pending'?(r.owner===actor?'<div class="match-actions">'+btn('Accept',demo?'matchDemoRespond':'socialRespond',r.id+'~accepted',true)+btn('Decline',demo?'matchDemoRespond':'socialRespond',r.id+'~declined')+'</div>':'<span class="match-status">Request sent</span>'):btn('Request to connect',demo?'matchDemoRequest':'travelMatchRequest',m.id,true);
 return '<article class="match-row"><span class="match-avatar" aria-hidden="true">'+initials+'</span><div class="match-copy"><strong>'+name+'</strong><span>'+esc(m.country)+' · '+esc(dayRange(m.start,m.end))+'</span><small>Travel dates overlap</small>'+action+'</div></article>';}).join('')+'</div>';
}
export function matchDemoMarkup(state,actor,h){
 const s=demoMatchSession(state,actor);
 return '<section class="match-panel"><a class="cc-link" href="#community">← Connect</a><div class="match-heading"><h1>Overlapping travel dates</h1><small>Example · fictional travelers</small></div><label class="match-demo-role">Viewing as<select id="matchDemoActor">'+Object.entries(matchDemoPeople).map(([id,name])=>'<option value="'+h.esc(id)+'" '+(id===actor?'selected':'')+'>'+h.esc(name)+'</option>').join('')+'</select></label><p class="match-explainer">Mutual opt-in. Only compatible travelers appear, with destination and overlapping dates. No full itineraries or private details.</p>'+matchCards(s,actor,h,true)+'<button class="quiet match-reset" data-action="matchDemoReset">Reset example</button></section>';
}
export function matchEntryMarkup(state,{esc,btn}){
 const approved=state.member&&state.profile?.review==='approved-demo',actor=socialState(state).actor,m=approved?mutualOverlap(state,actor,new Date().toISOString().slice(0,10)):[];
 return '<div class="match-entry"><div><strong>Overlapping travel dates'+(m.length?' <span class="match-count">'+m.length+'</span>':'')+'</strong><small>Find travelers going to the same place at the same time.</small></div>'+btn('View', 'nav',approved?'inbox/updates':'inbox/travel-matches-demo')+'<a class="match-example-link" href="#inbox/travel-matches-demo">Try example</a></div>';
}

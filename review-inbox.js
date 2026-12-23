// Adapted from original Vercel planner inbox-view.js; local review only.
const msg=x=>typeof x==='string'?{body:x,at:'',attachment:null}:x||{body:'',at:''};
const svg=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const icons={
 message:svg('<path d="M20 11a8 8 0 0 1-8 8H5l1.5-4A8 8 0 1 1 20 11Z"/>'),
 request:svg('<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M19 10v6m-3-3h6"/>'),
 update:svg('<path d="M18 8a6 6 0 0 0-12 0v6l-2 3h16l-2-3V8Zm-8 12h4"/>'),
 settings:svg('<circle cx="12" cy="12" r="3"/><path d="m10 3-1 3-3 1-3 1v3l2 2v2l-1 3 3 2 3-1 2 2 3-1 1-3 3-1 2-1v-3l-2-2V8l1-3-3-2-3 1-2-1Z"/>'),
 chevron:svg('<path d="m9 6 6 6-6 6"/>'),
 back:svg('<path d="m15 6-6 6 6 6"/>'),
 search:svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>'),
 circle:svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18m0-18c5 5 5 13 0 18"/>'),
 share:svg('<path d="M13 4h7v7m0-7L10 14M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>')
};
export function inboxMessage(body,attachment,choices,now=new Date().toISOString()){
 const clean=String(body||'').trim().slice(0,1500),a=choices.find(c=>c.id===attachment);
 if(!clean&&!a)return null;
 return {body:clean,at:now,attachment:a?{id:a.id,title:a.title,href:a.href,kind:a.kind}:null};
}
export function inboxView(state,id,ctx){
 const {esc,link,btn,info,groups,choices,socialPanel}=ctx;
 const mode=id==='updates'?'updates':['requests','shared'].includes(id)?'requests':'messages',thread=id==='local'||!!info;
 const tabs=[['','Messages','message'],['requests','Requests','request'],['updates','Updates','update']];
 const rows=groups.map(g=>({...g,items:state.circleMessages?.[g.key]||[]})),personal={id:'local',title:'Local example conversation',items:state.messages||[],kind:'Private draft'};
 const stamp=v=>v?new Date(v).toLocaleDateString(undefined,{month:'short',day:'numeric'}):'';
 const bubble=x=>{const m=msg(x),a=m.attachment&&choices.find(c=>c.id===m.attachment.id);return '<div class="v29-bubble mine"><p>'+esc(m.body)+'</p>'+(a?'<a href="#'+esc(a.href)+'" class="v29-attachment"><small>'+esc(a.kind)+'</small><strong>'+esc(a.title)+'</strong><span>Open '+icons.share+'</span></a>':'')+(m.at?'<small>'+esc(stamp(m.at))+' · local draft</small>':'')+'</div>'};
 const row=(r,group=false)=>{const last=msg(r.items.at(-1)),subtitle=group?'Open circle discussions':last.body||last.attachment?.title||r.kind||'No messages yet';return '<a class="v29-person-row" href="#'+(group?'circle/':'inbox/')+esc(r.id)+'" data-inbox-search="'+esc((r.title+' '+subtitle).toLowerCase())+'"><span class="v29-avatar" aria-hidden="true">'+(group?icons.circle:esc(r.title[0]))+'</span><div class="v29-person-copy"><strong>'+esc(r.title)+'</strong><span>'+esc(subtitle)+'</span></div><span class="v29-conversation-meta">'+(group?'':esc(stamp(last.at)))+icons.chevron+'</span></a>'};
 const circleRows='<section class="v29-section" aria-label="Joined travel circles" id="inboxCircles"><div class="v29-section-heading"><h2>Travel circles</h2><a href="#community/circles">Browse '+icons.chevron+'</a></div>'+(rows.length?'<div class="v29-conversation-list">'+rows.map(r=>row(r,true)).join('')+'</div>':'<p class="v29-empty">Your joined circles will appear here.</p>')+'</section>';
 const privateRows='<section class="v29-section" aria-label="Private conversations"><div class="v29-section-heading"><h2>Private messages</h2></div><div class="v29-conversation-list">'+row(personal)+'</div><p class="v29-empty">No connected accounts yet. Try the private example above.</p></section>';
 const settings='<details class="v29-settings"><summary aria-label="Notification preferences" title="Notification preferences">'+icons.settings+'</summary><div class="v29-settings-panel"><h2>Notifications</h2><label><input type="checkbox" data-inbox-pref="radar" '+(state.inboxPrefs?.radar?'checked':'')+'><span>New proposals in joined circles</span></label><label><input type="checkbox" data-inbox-pref="mute" '+(state.inboxPrefs?.mute?'checked':'')+'><span>Pause circle reply updates</span></label><small>Preferences are stored on this device only.</small></div></details>';
 let content='';
 if(mode==='messages'&&thread){
  const selected=info?{...info,items:state.circleMessages?.[info.key]||[]}:personal;
  const groupNote=info?'<a class="v29-legacy-circle" href="#circle/'+esc(info.id)+'">'+icons.circle+' Open circle discussions '+icons.chevron+'</a>':'';
  content='<div class="v29-thread-head"><a class="v29-icon-button" href="#inbox" aria-label="Back to messages">'+icons.back+'</a><span class="v29-avatar">'+esc(selected.title[0])+'</span><div class="v29-thread-person"><strong>'+esc(selected.title)+'</strong><small>Local draft · no recipient receives it</small></div></div>'+groupNote+'<section class="v29-chat" aria-label="Local conversation">'+(selected.items.map(bubble).join('')||'<p class="v29-empty">No messages yet. Compose a private preview below.</p>')+'</section><div class="v29-compose"><label class="v29-field">Message<textarea id="message" rows="2" maxlength="1500" placeholder="Write a message…"></textarea></label><details class="v29-attach-details"><summary>'+icons.share+' Share a travel item</summary><label class="v29-field"><span class="v29-sr">Choose attachment</span><select id="inboxAttachment"><option value="">No attachment</option>'+choices.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.kind+' · '+c.title)+'</option>').join('')+'</select></label></details>'+btn('Save draft locally',info?'circleMessage':'message',info?.id||'',true)+'</div>';
 }else if(mode==='messages'){
  content='<label class="v29-search">'+icons.search+'<span class="v29-sr">Search messages</span><input id="inboxSearch" type="search" placeholder="Search conversations"></label><div class="v29-tools"><button data-action="inboxUnread" aria-pressed="false" type="button">Unread only</button></div>'+(id==='groups'?circleRows+privateRows:privateRows+circleRows);
 }else if(mode==='requests'){
  const requests='<section class="v29-section" aria-label="Join requests"><div class="v29-section-heading"><h2>Join requests</h2></div>'+socialPanel('requests')+'</section>';
  const shared='<details class="v29-shared" '+(id==='shared'?'open':'')+'><summary>'+icons.share+' <strong>Shared travel items</strong>'+icons.chevron+'</summary><div class="v29-shared-body">'+socialPanel('shared')+'</div></details>';
  content=id==='shared'?shared+requests:requests+shared;
 }else{
  content='<section class="v29-section" aria-label="Travel updates">'+socialPanel('updates')+'</section>';
 }
 return '<section class="v29-inbox">'+(thread?'':'<div class="v29-heading"><div><h1>Inbox</h1><small class="v29-preview-note">Local preview · nothing is sent</small></div>'+settings+'</div><nav class="v29-tabs" aria-label="Inbox sections">'+tabs.map(([k,label,glyph])=>'<a href="#inbox'+(k?'/'+k:'')+'" class="v29-tab" aria-pressed="'+(mode===(k||'messages'))+'" '+(mode===(k||'messages')?'aria-current="page"':'')+'>'+icons[glyph]+'<span>'+label+'</span></a>').join('')+'</nav>')+'<div class="v29-body">'+content+'</div></section>';
}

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
 const {esc,btn,info,groups,choices,socialPanel,requestCount=0,activityChats=[]}=ctx;
 const mode=id==='updates'?'updates':['requests','shared','activity'].includes(id)?'activity':'messages',thread=id==='local'||!!info;
 const tabs=[['','Messages','message'],['activity','Requests','request'],['updates','Notifications','update']];
 const rows=groups.map(g=>({...g,items:state.circleMessages?.[g.key]||[]})),personal={id:'local',title:'Message preview',items:state.messages||[],kind:'Try a conversation'};
 const stamp=v=>v?new Date(v).toLocaleDateString(undefined,{month:'short',day:'numeric'}):'';
 const bubble=x=>{const m=msg(x),a=m.attachment&&choices.find(c=>c.id===m.attachment.id),mine=m.direction!=='incoming';return '<div class="v29-bubble '+(mine?'mine':'theirs')+'">'+(m.body?'<p>'+esc(m.body)+'</p>':'')+(a?'<a href="#'+esc(a.href)+'" class="v29-attachment">'+(a.photo?'<img src="'+esc(a.photo)+'" alt="" loading="lazy">':'<span class="v29-attachment-icon">'+icons.share+'</span>')+'<span class="v29-attachment-copy"><small>'+esc(a.kind)+'</small><strong>'+esc(a.title)+'</strong></span>'+icons.chevron+'</a>':'')+(m.at?'<small class="v29-time">'+esc(new Date(m.at).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}))+'</small>':'')+'</div>'};
 const transcript=items=>{let prev='';return items.map(item=>{const m=msg(item),day=stamp(m.at),divider=day&&day!==prev?'<div class="v29-date-divider">'+esc(day)+'</div>':'';if(day)prev=day;return divider+bubble(m)}).join('')};
 const row=(r,group=false)=>{const last=msg(r.items.at(-1)),subtitle=group?'Circle discussions':last.body||last.attachment?.title||r.kind||'No messages yet';return '<a class="v29-person-row" href="#'+(group?'circle/':'inbox/')+esc(r.id)+'" data-inbox-search="'+esc((r.title+' '+subtitle).toLowerCase())+'"><span class="v29-avatar" aria-hidden="true">'+(group?icons.circle:icons.message)+'</span><div class="v29-person-copy"><strong>'+esc(r.title)+'</strong><span>'+esc(subtitle)+'</span></div><span class="v29-conversation-meta">'+(group?'':esc(stamp(last.at)))+'</span></a>'};
 const eventRow=r=>'<button type="button" class="v29-person-row v29-activity-chat" data-action="'+(r.kind==='requestDM'?'circleRequestChatOpen':r.kind==='privateActivity'?'circleChatOpen':'inboxCircleJump')+'" data-id="'+esc(r.id)+'" data-inbox-search="'+esc((r.title+' '+r.subtitle).toLowerCase())+'"><span class="v29-avatar" aria-hidden="true">'+(r.kind==='privateActivity'?icons.request:icons.message)+'</span><div class="v29-person-copy"><strong>'+esc(r.title)+'</strong>'+(r.meta?'<span>'+esc(r.meta)+'</span>':'')+'<span>'+esc(r.subtitle)+'</span></div><span class="v29-conversation-meta">'+icons.chevron+'</span></button>';
 const circleRows='<section class="v29-section" aria-label="Joined travel circles" id="inboxCircles"><div class="v29-section-heading"><h2>Travel circle discussions</h2><a href="#community/circles">Browse '+icons.chevron+'</a></div>'+(rows.length?'<div class="v29-conversation-list">'+rows.map(r=>row(r,true)).join('')+'</div>':'<p class="v29-empty">Join a circle to see its discussions here.</p>')+'</section>';
 const directs=activityChats.filter(x=>x.kind==='requestDM'),groupChats=activityChats.filter(x=>x.kind==='privateActivity'),discussions=activityChats.filter(x=>!x.kind||x.kind==='circlePost');
 const privateRows='<section class="v29-section" aria-label="Direct messages"><h2>Direct messages</h2><div class="v29-conversation-list">'+(personal.items.length?row(personal):'')+directs.map(eventRow).join('')+'</div>'+(!personal.items.length&&!directs.length?'<p class="v29-empty">Private conversations appear once you send or receive a message. Join requests stay in Requests.</p>':'')+'</section>';
 const groupRows='<section class="v29-section" aria-label="Group chats"><h2>Group chats</h2><div class="v29-conversation-list">'+groupChats.map(eventRow).join('')+'</div>'+(!groupChats.length?'<p class="v29-empty">Chats for activities you’ve joined appear here.</p><a class="v29-example-link" href="#inbox/community-demo-messages">Preview group chats '+icons.chevron+'</a>':'')+'</section>';
 const discussionRows=discussions.length?'<section class="v29-section"><h2>Discussions you follow</h2><div class="v29-conversation-list">'+discussions.map(eventRow).join('')+'</div></section>':'';

 const example='<a class="v29-example-link" href="#inbox/local">'+icons.message+' Try a private message example '+icons.chevron+'</a>';
 const settings='<details class="v29-settings"><summary aria-label="Notification preferences" title="Notification preferences">'+icons.settings+'</summary><div class="v29-settings-panel"><h2>Notifications</h2><label><input type="checkbox" data-inbox-pref="radar" '+(state.inboxPrefs?.radar?'checked':'')+'><span>New proposals in joined circles</span></label><label><input type="checkbox" data-inbox-pref="mute" '+(state.inboxPrefs?.mute?'checked':'')+'><span>Pause circle reply updates</span></label><small>Preferences stay on this device.</small></div></details>';
 let content='';
 if(mode==='messages'&&thread){
  const selected=info?{...info,items:state.circleMessages?.[info.key]||[]}:{...personal,title:'Maya K.',items:[{body:'Hi! I’m looking for ideas for my next trip. Have anything you’d recommend?',direction:'incoming'},...personal.items]};
  const groupNote=info?'<a class="v29-legacy-circle" href="#circle/'+esc(info.id)+'">'+icons.circle+' Open circle discussions '+icons.chevron+'</a>':'';
  content='<div class="v29-thread-head"><a class="v29-icon-button" href="#inbox" aria-label="Back to messages">'+icons.back+'</a><span class="v29-avatar">'+icons.message+'</span><div class="v29-thread-person"><strong>'+esc(selected.title)+'</strong><small>Example conversation · local only</small></div></div>'+groupNote+'<section class="v29-chat" aria-label="Local conversation">'+(transcript(selected.items)||'<p class="v29-empty">Try writing a message.</p>')+'</section><div class="v29-compose v29-chat-compose"><label class="v29-field"><span class="v29-sr">Message</span><textarea id="message" rows="1" maxlength="1500" placeholder="Message…"></textarea></label><details class="v29-attach-details"><summary aria-label="Share a travel item" title="Share a travel item">'+icons.share+'</summary><label class="v29-field"><span>Share a travel item</span><select id="inboxAttachment"><option value="">No attachment</option>'+choices.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.kind+' · '+c.title)+'</option>').join('')+'</select></label></details><button class="v29-send" type="button" data-action="'+(info?'circleMessage':'message')+'" data-id="'+esc(info?.id||'')+'" aria-label="Save draft locally" title="Save draft locally">'+svg('<path d="m3 11 18-8-8 18-3-7-7-3Zm7 3 11-11"/>')+'</button></div>';
 }else if(mode==='messages'){
  content='<label class="v29-search">'+icons.search+'<span class="v29-sr">Search messages</span><input id="inboxSearch" type="search" placeholder="Search conversations"></label>' +privateRows+groupRows+(!personal.items.length?example:'');
 }else{
  const req=socialPanel('requests'),shares=socialPanel('shared'),updates=socialPanel('updates');
  content=mode==='activity'?((id==='shared'?shares+req:req+shares)||'<div class="v29-caught-up"><strong>You’re all caught up</strong><p>Join requests and host questions appear here.</p></div>')+'<details class="v29-example-tools"><summary>Preview examples</summary><a href="#inbox/community-demo">Activity requests</a></details>':(updates||'<div class="v29-caught-up"><strong>You’re all caught up</strong><p>Replies, matches and itinerary updates appear here.</p></div>')+'<details class="v29-example-tools"><summary>Preview examples</summary><a href="#inbox/community-demo-notifications">Circle notifications</a><a href="#inbox/travel-matches-demo">Overlapping travel dates</a></details>';
 }
 return '<section class="v29-inbox'+(thread?' v29-thread-page':'')+'">'+(thread?'':'<div class="v29-heading"><div><h1>Inbox</h1></div>'+settings+'</div><nav class="v29-tabs" aria-label="Inbox sections">'+tabs.map(([k,label,glyph])=>'<a href="#inbox'+(k?'/'+k:'')+'" class="v29-tab" aria-pressed="'+(mode===(k||'messages'))+'" '+(mode===(k||'messages')?'aria-current="page"':'')+'><span>'+label+'</span>'+(k==='activity'&&requestCount?'<span class="v29-badge" aria-label="'+requestCount+' pending requests">'+requestCount+'</span>':'')+'</a>').join('')+'</nav>')+'<div class="v29-body">'+content+'</div><small class="v29-preview-note">Review only · no messages are sent</small></section>';
}

// Adapted from original Vercel planner inbox-view.js; local review only.
const msg=x=>typeof x==='string'?{body:x,at:'',attachment:null}:x||{body:'',at:''};
export function inboxMessage(body,attachment,choices,now=new Date().toISOString()){
 const clean=String(body||'').trim().slice(0,1500),a=choices.find(c=>c.id===attachment);
 if(!clean&&!a)return null;
 return {body:clean,at:now,attachment:a?{id:a.id,title:a.title,href:a.href,kind:a.kind}:null};
}
export function inboxView(state,id,ctx){
 const {esc,link,btn,info,groups,choices,socialPanel}=ctx;
 const mode=['requests','shared','updates','groups'].includes(id)?id:'messages',thread=id==='local'||!!info;
 const tabs=[['updates','Activity','◉'],['','Messages','✉'],['groups','Groups','◈'],['requests','Requests','＋'],['shared','Shared','↗']];
 const rows=groups.map(g=>({...g,items:state.circleMessages[g.key]||[]})),personal={id:'local',title:'Local example conversation',items:state.messages||[],kind:'Private draft'};
 const stamp=v=>v?new Date(v).toLocaleDateString(undefined,{month:'short',day:'numeric'}):'';
 const threadRows=[personal,...rows];
 const bubble=(x)=>{const m=msg(x),a=m.attachment&&choices.find(c=>c.id===m.attachment.id);return '<div class="v29-bubble mine"><p>'+esc(m.body)+'</p>'+(a?'<a href="#'+esc(a.href)+'" class="v29-attachment"><small>'+esc(a.kind)+'</small><strong>'+esc(a.title)+'</strong>Open →</a>':'')+(m.at?'<small>'+esc(stamp(m.at))+' · local draft</small>':'')+'</div>'};
 const row=r=>{const last=msg(r.items.at(-1));return '<a class="v29-person-row" href="#inbox/'+esc(r.id)+'" data-inbox-search="'+esc((r.title+' '+last.body).toLowerCase())+'"><span class="v29-avatar" aria-hidden="true">'+esc(r.title[0])+'</span><div class="v29-person-copy"><strong>'+esc(r.title)+'</strong><span>'+esc(last.body||last.attachment?.title||r.kind||'No messages yet')+'</span></div><span class="v29-conversation-meta">'+esc(stamp(last.at))+' ›</span></a>'};
 let content='';
 if(mode==='messages'&&thread){
  const selected=info?{...info,items:state.circleMessages[info.key]||[]}:personal;
  content='<div class="v29-thread-head"><a class="v29-icon-button" href="#inbox" aria-label="Back to messages">‹</a><span class="v29-avatar">'+esc(selected.title[0])+'</span><div class="v29-thread-person"><strong>'+esc(selected.title)+'</strong><small>Local draft · no recipient receives it</small></div></div><section class="v29-chat" aria-label="Local conversation">'+(selected.items.map(bubble).join('')||'<p class="v29-empty">No messages yet. Compose a private preview below.</p>')+'</section><div class="v29-compose"><label class="v29-field">Message<textarea id="message" rows="2" maxlength="1500" placeholder="Write a message…"></textarea></label><label class="v29-field">Share a travel item<select id="inboxAttachment"><option value="">No attachment</option>'+choices.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.kind+' · '+c.title)+'</option>').join('')+'</select></label>'+btn('Save draft locally',info?'circleMessage':'message',info?.id||'',true)+'</div>';
 }else if(mode==='messages'){
  content='<label>Search messages<input id="inboxSearch" type="search" placeholder="Search conversations"></label><div class="v29-tools"><button data-action="inboxUnread" aria-pressed="false" type="button">Unread only</button><small>No connected accounts or unread messages in this review.</small></div><div class="v29-conversation-list">'+threadRows.map(row).join('')+'</div><p class="v29-empty">Private messaging requires an accepted connection. The local draft is only for previewing the interface.</p>';
 }else if(mode==='groups'){
  content='<h2>Joined travel circles</h2><p class="v29-status">Member discussions are separate from private messages.</p>'+(rows.length?rows.map(row).join(''):'<p class="v29-empty">Join a circle to find its discussion here.</p>')+link('Browse travel circles','community');
 }else{
  content=socialPanel(id);
  if(mode==='updates')content+='<div class="v29-settings"><h2>Notification preferences</h2><label><input type="checkbox" data-inbox-pref="radar" '+(state.inboxPrefs?.radar?'checked':'')+'> New proposals in joined circles</label><label><input type="checkbox" data-inbox-pref="mute" '+(state.inboxPrefs?.mute?'checked':'')+'> Pause circle reply updates</label><small>Preferences are stored on this device only.</small></div>';
 }
 return '<section class="v29-inbox"><div class="v29-heading"><h1>Inbox</h1><p>Messages, requests and travel updates.</p></div><nav class="v29-tabs" aria-label="Inbox sections">'+tabs.map(([k,label,glyph])=>'<a href="#inbox'+(k?'/'+k:'')+'" class="v29-tab" aria-pressed="'+(mode===(k||'messages'))+'"><span aria-hidden="true">'+glyph+'</span><span>'+label+'</span></a>').join('')+'</nav><p class="v29-status">Private member inbox · local review</p><div class="v29-body">'+content+'</div></section>';
}

// Local review-shell records are scoped to an exact verified provider product, never a destination or external rating.
export function tourReviewKey(booking){
 if(!booking||booking.scope!=='exact'||!['viator','klook'].includes(booking.provider))return '';
 const key=String(booking.key||''),prefix='tour:'+booking.provider+':';
 if(!key.startsWith(prefix)||!(/^[A-Za-z0-9_-]{1,50}$/.test(key.slice(prefix.length))))return '';
 try{const u=new URL(booking.directUrl),code=key.slice(prefix.length);if(u.protocol!=='https:'||u.username||u.password||u.port)return '';
  if(booking.provider==='viator'&&(!(u.hostname==='viator.com'||u.hostname.endsWith('.viator.com'))||!u.pathname.endsWith('-'+code)))return '';
  if(booking.provider==='klook'&&(!(u.hostname==='klook.com'||u.hostname.endsWith('.klook.com'))||!u.pathname.includes('/activity/'+code+'-')))return '';
 }catch{return ''}return key;
}
const tourReviewApprovedMember=s=>s.member===true&&s.profile?.review==='approved-demo';
export function tourReviewRows(state,key){
 const rows=(Array.isArray(state.tourReviews)?state.tourReviews:[]).filter(r=>r&&r.key===key&&r.firsthand===true&&typeof r.text==='string'&&r.text.trim()&&typeof r.id==='string');
 return {approved:rows.filter(r=>r.status==='approved'),pending:tourReviewApprovedMember(state)?rows.filter(r=>r.status==='pending-review'&&r.owner==='local'):[],canSubmit:tourReviewApprovedMember(state)};
}
export function submitTourReview(state,booking,fields,{id,author='Community traveler',date}={}){
 const key=tourReviewKey(booking),text=String(fields?.text||'').trim(),guide=String(fields?.guide||'').trim();
 if(!key||!tourReviewApprovedMember(state))throw Error('Community approval is required to review this exact tour.');
 if(fields.firsthand!==true)throw Error('Please confirm you personally took this tour.');
 if(!text||text.length>600||guide.length>80||typeof id!=='string'||!id||!/^\d{4}-\d{2}-\d{2}$/.test(date||''))throw Error('Enter a firsthand review (up to 600 characters).');
 const old=Array.isArray(state.tourReviews)?state.tourReviews:[];
 if(old.some(r=>r.key===key&&r.owner==='local'&&r.status==='pending-review'))throw Error('Withdraw your pending review before submitting another.');
 if(old.length>=200)throw Error('This local preview has reached its review limit.');
 return {...state,tourReviews:[...old,{id,key,owner:'local',author:String(author||'Community traveler').slice(0,80),text,...(guide?{guide}:{}),date,status:'pending-review',firsthand:true}]};
}
export function withdrawTourReview(state,booking,id){
 const key=tourReviewKey(booking);if(!key||!tourReviewApprovedMember(state))return state;
 const rows=Array.isArray(state.tourReviews)?state.tourReviews:[],row=rows.find(r=>r.id===id&&r.key===key&&r.owner==='local'&&r.status==='pending-review');
 return row?{...state,tourReviews:rows.filter(r=>r!==row)}:state;
}
export function tourReviewMarkup(state,booking,esc){
 const key=tourReviewKey(booking);if(!key)return '';
 const {approved,pending,canSubmit}=tourReviewRows(state,key);
 return '<details class="tour-review-disclosure" data-tour-review="'+esc(key)+'"><summary><span class="tour-review-glyph" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5Zm4 4h8m-8 3h5"/></svg></span><span>Hamsa traveler reviews'+(approved.length?' · '+approved.length:'')+'</span><span aria-hidden="true" class="tour-review-arrow">›</span></summary><div class="tour-review-body">'+(approved.length?approved.map(r=>'<article class="guide-note-row tour-review-row"><div><div class="guide-note-meta"><strong>'+esc(r.author||'Community traveler')+'</strong>'+(r.date?'<small>'+esc(r.date)+'</small>':'')+'</div>'+(r.guide?'<small>Tour guide: '+esc(r.guide)+'</small>':'')+'<p>'+esc(r.text)+'</p></div></article>').join(''):'<p class="tour-review-empty">No Hamsa traveler reviews yet.</p>')+(pending.length?'<article class="tour-review-pending"><small>Your review · Pending moderation</small>'+pending.map(r=>'<p>'+esc(r.text)+'</p><button type="button" class="tour-review-withdraw" data-action="tourReviewWithdraw" data-id="'+esc(r.id)+'">Withdraw</button>').join('')+'</article>':canSubmit?'<details class="tour-review-compose"><summary>Share your experience</summary><label>Tour guide (optional)<input data-tour-guide maxlength="80" placeholder="Guide’s name"></label><label>Your review<textarea data-tour-review-text maxlength="600" rows="3" placeholder="What should another traveler know about this exact tour?" aria-label="Your firsthand tour review"></textarea></label><label class="tour-review-confirm"><input type="checkbox" data-tour-firsthand><span>I personally took this tour.</span></label><button type="button" data-action="tourReviewPost" data-id="'+esc(key)+'" class="tour-review-send">Submit for review</button><small>Reviewed before appearing. In this preview, your review stays on this device.</small><p role="alert" class="tour-review-error" hidden></p></details>':state.member?'<button type="button" class="tour-review-access" data-action="nav" data-id="profile">Review access to contribute</button>':'<button type="button" class="tour-review-access" data-action="join">Join to share your experience</button>')+'</div></details>';
}

// The city map shows actual public catalog points with coordinate provenance, not tour booking pickups.
const guideCityKey=v=>String(v||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const cityNames=name=>{const n=guideCityKey(name),alias={'koh samui':['samui','ko samui'],'chiang mai':['chiangmai'],'phuket':['phuket town','phuket old town'],'new york city':['new york','nyc']}[n]||[];return [n,...alias].filter(Boolean);};
export function guideCityMatches(row,city,base='',anchors=[]){
 const names=cityNames(city);if(!names.length)return false;
 if(row?.city)return names.includes(guideCityKey(row.city));
 const explicit=[row?.name,row?.address].map(guideCityKey);
 if(explicit.some(v=>names.some(n=>(' '+v+' ').includes(' '+n+' '))))return true;
 return !!base&&names.includes(guideCityKey(base))&&anchors.some(a=>Number.isFinite(a.lat)&&Number.isFinite(a.lng)&&Number.isFinite(row?.lat)&&Number.isFinite(row?.lng)&&Math.hypot(row.lat-a.lat,(row.lng-a.lng)*Math.cos(a.lat*Math.PI/180))<=.65);
}
export function verifiedGuidePin(row){
 return Number.isFinite(row?.lat)&&Number.isFinite(row?.lng)&&Math.abs(row.lat)<=90&&Math.abs(row.lng)<=180&&typeof row.coordinateSource==='string'&&/^https:\/\//i.test(row.coordinateSource)&&!!row.name;
}

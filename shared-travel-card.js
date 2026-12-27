// A single attachment presentation for both legacy inbox and unified conversations.
const glyph='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 6 9 3.5l6 2.5 5.5-2v14L15 20.5 9 18l-5.5 2zM9 3.5V18M15 6v14.5"/></svg>';
const chevron='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
export function shareItemMarkup(a,esc,{legacy=false}={}){
 if(!a)return '';
 const cls=(legacy?'v29-attachment':'cc-chat-shared')+' hn-share-card',activity=!!a.activityId,kind=a.kind||'Travel idea';
 const opening=activity?'<button type="button" class="'+cls+'" data-action="guidePlaceDetails" data-id="'+esc(a.activityId)+'" aria-label="View activity: '+esc(a.title)+'">':'<a class="'+cls+'" '+(legacy?'':'data-action="circleChatNavigate" data-id="'+esc(a.href)+'" ')+'href="#'+esc(a.href)+'">';
 return opening+'<span class="hn-share-thumb">'+(a.photo?'<img src="'+esc(a.photo)+'" alt="" loading="lazy">':glyph)+'</span><span class="hn-share-copy"><small>'+esc(kind+(a.meta?' · '+a.meta:''))+'</small><strong>'+esc(a.title)+'</strong><span class="hn-share-link">'+(activity?'View activity':kind==='Itinerary'?'Open itinerary':'View details')+'</span></span><span class="hn-share-arrow">'+chevron+'</span>'+(activity?'</button>':'</a>');
}
export function shareOptions(choices,esc,query='',selected=''){
 const q=String(query).trim().toLowerCase();const filtered=choices.filter(c=>!q||c.id===selected||[c.kind,c.title,c.meta].filter(Boolean).join(' ').toLowerCase().includes(q));let out='<option value="">Choose a travel item</option>';
 for(const kind of [...new Set(filtered.map(c=>c.kind))]){const rows=filtered.filter(c=>c.kind===kind);out+='<optgroup label="'+esc(kind)+'">'+rows.map(c=>'<option value="'+esc(c.id)+'"'+(c.id===selected?' selected':'')+'>'+esc(c.title+(c.meta?' · '+c.meta:''))+'</option>').join('')+'</optgroup>'}
 if(!filtered.length)out+='<option disabled>No matching items</option>';return out;
}
export function sharePickerMarkup(id,choices,esc){return '<label class="hn-share-picker"><span>Share a travel item</span><input type="search" data-share-filter="'+esc(id)+'" placeholder="Search activities, places or trips" aria-label="Search travel items"><select id="'+esc(id)+'" aria-label="Choose a travel item">'+shareOptions(choices,esc)+'</select></label>'}

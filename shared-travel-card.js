// A single attachment presentation for both legacy inbox and unified conversations.
const glyph='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 6 9 3.5l6 2.5 5.5-2v14L15 20.5 9 18l-5.5 2zM9 3.5V18M15 6v14.5"/></svg>';
const chevron='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
export function shareItemMarkup(a,esc,{legacy=false}={}){
 if(!a)return '';
 const cls=(legacy?'v29-attachment':'cc-chat-shared')+' hn-share-card',activity=!!a.activityId,kind=a.kind||'Travel idea';
 const opening=activity?'<button type="button" class="'+cls+'" data-action="guidePlaceDetails" data-id="'+esc(a.activityId)+'" aria-label="View activity: '+esc(a.title)+'">':'<a class="'+cls+'" '+(legacy?'':'data-action="circleChatNavigate" data-id="'+esc(a.href)+'" ')+'href="#'+esc(a.href)+'">';
 return opening+'<span class="hn-share-thumb">'+(a.photo?'<img src="'+esc(a.photo)+'" alt="" loading="lazy">':glyph)+'</span><span class="hn-share-copy"><small>'+esc(kind+(a.meta?' · '+a.meta:''))+'</small><strong>'+esc(a.title)+'</strong><span class="hn-share-link">'+(activity?'View activity':kind==='Itinerary'?'Open itinerary':'View details')+'</span></span><span class="hn-share-arrow">'+chevron+'</span>'+(activity?'</button>':'</a>');
}

const searchText=c=>[c.title,c.meta,c.kind].filter(Boolean).join(' ').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function shareResults(choices,esc,query='',scope='saved',selected=''){
 const q=searchText({title:String(query).trim()});
 const pool=scope==='saved'?choices.filter(c=>c.savedRank>0):choices;
 let candidates=pool;
 if(q){if(q.length<2)return '<p class="hn-share-empty">Type one more letter to search.</p>';candidates=pool.filter(c=>q.split(/\s+/).every(term=>searchText(c).includes(term))).sort((a,b)=>((searchText(b).startsWith(q)?1:0)-(searchText(a).startsWith(q)?1:0))||((b.savedRank||0)-(a.savedRank||0)))}
 else if(scope==='saved')candidates=[...pool].sort((a,b)=>b.savedRank-a.savedRank);
 else return '<p class="hn-share-empty">Search the catalog by activity, place or itinerary.</p>';
 if(!candidates.length)return '<p class="hn-share-empty">'+(q?'No matches here. '+(scope==='saved'?'Try All to search the catalog.':'Try another name or destination.'):'No saved travel items yet. Tap All to find something to share.')+'</p>';
 const limit=q?8:4;
 const group=k=>k==='Itinerary'?'Saved itineraries':k==='Activity'?'Saved activities':'Other saved items';let shown=candidates.slice(0,limit);if(!q&&scope==='saved'){const picked=[];for(const type of ['Itinerary','Activity'])picked.push(...candidates.filter(c=>c.kind===type).slice(0,2));shown=[...picked,...candidates.filter(c=>!picked.includes(c))].slice(0,limit)}
 const row=c=>'<button type="button" class="hn-share-result" data-action="chooseShareItem" data-id="'+esc(c.id)+'" aria-pressed="'+String(c.id===selected)+'"><span class="hn-share-result-photo">'+(c.photo?'<img src="'+esc(c.photo)+'" alt="" loading="lazy">':glyph)+'</span><span><strong>'+esc(c.title)+'</strong><small>'+esc(c.kind+(c.meta?' · '+c.meta:''))+'</small></span><span class="hn-share-pick-mark">'+(c.id===selected?'✓':'+')+'</span></button>';const display=!q&&scope==='saved'?[...new Set(shown.map(c=>group(c.kind)))].map(name=>'<div class="hn-share-group"><h4>'+esc(name)+'</h4>'+shown.filter(c=>group(c.kind)===name).map(row).join('')+'</div>').join(''):shown.map(row).join('');return display+(candidates.length>limit?'<p class="hn-share-result-hint">'+(q?'Refine your search to find more specific items.':'Search to find your other saved items.')+'</p>':'');
}
export function sharePickerMarkup(id,choices,esc){
return '<div class="hn-share-picker" data-share-picker="'+esc(id)+'" data-scope="saved"><div class="hn-share-picker-head"><strong>Share a travel item</strong><button type="button" data-action="closeSharePicker" aria-label="Close picker">×</button></div><div class="hn-share-scope" aria-label="Search scope"><button type="button" data-action="shareScope" data-id="saved" aria-pressed="true">Saved</button><button type="button" data-action="shareScope" data-id="all" aria-pressed="false">All</button></div><input type="search" data-share-filter="'+esc(id)+'" placeholder="Search saved items" aria-label="Search travel items" autocomplete="off"><input type="hidden" id="'+esc(id)+'" value=""><div class="hn-share-results" aria-live="polite">'+shareResults(choices,esc)+'</div></div>';
}

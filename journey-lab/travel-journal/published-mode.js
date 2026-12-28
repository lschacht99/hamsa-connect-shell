/* Same public itinerary, private same-tab preview handoff. No fallback to sample data. */
(function(){
 const requested=new URLSearchParams(location.search).get('published');if(!requested)return;
 const key='hamsa.publishedJourney.v1',copyKey='hamsa.publishedJourney.copy.v1';
 let data=null;try{data=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}
 const back=new URL('../../app/',location.href);back.hash='read/'+encodeURIComponent(requested);
 function fail(){window.JourneyPublished={invalid:true};document.title='Journey unavailable · Hamsa Nomads';const main=document.getElementById('journey');main.replaceChildren();main.setAttribute('aria-label','Published journey unavailable');const box=document.createElement('div');box.className='published-unavailable';const h=document.createElement('h1');h.textContent='Open this journey from its itinerary';const p=document.createElement('p');p.textContent='The immersive preview is available from the published itinerary in this tab.';const a=document.createElement('a');a.href=back.href;a.textContent='Return to itinerary';box.append(h,p,a);main.append(box)}
 const valid=st=>st&&typeof st.name==='string'&&Number.isFinite(st.lng)&&Number.isFinite(st.lat)&&Math.abs(st.lng)<=180&&Math.abs(st.lat)<=85;
 if(!data||data.version!==1||data.id!==requested||!Array.isArray(data.chapters)||!data.chapters.length||!data.chapters.every(c=>Array.isArray(c.stops)&&c.stops.length&&c.stops.every(valid))){fail();return}
 let returnURL=back;try{const u=new URL(data.returnURL);if(u.origin===location.origin&&u.pathname===back.pathname&&decodeURIComponent(u.hash.slice(1))==='read/'+requested)returnURL=u}catch{}
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const safeImage=u=>{if(typeof u!=='string'||!u)return '';if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(u||''))return u;try{const x=new URL(u,location.href);return x.protocol==='https:'||x.origin===location.origin?x.href:''}catch{return ''}};
 const safeLink=u=>{if(typeof u!=='string'||!u)return '';try{const x=new URL(u,location.href);return x.protocol==='https:'?x.href:''}catch{return ''}};
 const images=s=>(s.photos||[]).filter(p=>safeImage(p.url));
 const traveler=p=>/traveler/i.test(p.origin)&&!/example/i.test(p.origin);
 const gallery=(ps,label)=>ps.length?'<section class="published-gallery"><h3>'+esc(label)+(ps.length>1?' · '+ps.length:'')+'</h3><div class="published-gallery-rail" tabindex="0" role="region" aria-label="'+esc(label)+'">'+ps.map(p=>'<figure><img loading="lazy" src="'+esc(safeImage(p.url))+'" alt="'+esc(p.alt||'')+'">'+(p.alt||p.author?'<figcaption>'+esc([p.alt,p.author].filter(Boolean).join(' · '))+'</figcaption>':'')+'</figure>').join('')+'</div></section>':'';
 const ordered=s=>{const p=images(s);return [...p.filter(traveler),...p.filter(x=>!traveler(x)&&!/example/i.test(x.origin)),...p.filter(x=>/example/i.test(x.origin))]};
 document.addEventListener('keydown',e=>{const rail=e.target?.closest?.('.published-gallery-rail');if(!rail||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();rail.scrollBy({left:(e.key==='ArrowRight'?1:-1)*rail.clientWidth*.9,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
 function render(s){
   const photos=images(s),shared=photos.filter(traveler),examples=photos.filter(p=>/example/i.test(p.origin)),place=photos.filter(p=>!traveler(p)&&!/example/i.test(p.origin)),top=shared.length?gallery(shared,'Traveler photos'):gallery(place,'Place photos'),bottom=(shared.length?gallery(place,'Place photos'):'')+gallery(examples,'Example photos');
   const entries=(s.entries||[]).filter(e=>e.text),notes=entries.map(e=>'<section class="published-note"><small>'+esc(e.author||data.author)+(e.demo?' · example':'')+'</small><blockquote>'+esc(e.text)+'</blockquote></section>').join('');
   const credits=photos.filter(p=>p.credit).map(p=>{const c=p.credit,link=safeLink(c.source||c.url),line=[c.author||c.creator,c.licenseName||c.license].filter(Boolean).join(' · ');return '<li>'+(link?'<a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">'+esc(line||'Photo source')+'</a>':esc(line||'Photo credit'))+'</li>'}).join('');
   return '<div class="published-memory"><div class="published-meta">'+esc(s.time||s.category||'Itinerary stop')+'</div><h2>'+esc(s.displayName||s.name)+'</h2>'+top+(s.unmapped?'<p class="published-unmapped">Exact location not mapped. Shown in the day context, not as a place pin.</p>':'')+(s.dayNote&&s.dayNote!==s.about?'<p class="published-day-note">'+esc(s.dayNote)+'</p>':'')+notes+(s.tip?'<section class="published-note"><h3>Practical tip</h3><p>'+esc(s.tip)+'</p></section>':'')+(s.about?'<section class="published-note"><h3>About this place</h3><p>'+esc(s.about)+'</p></section>':'')+bottom+(s.website&&safeLink(s.website)?'<p><a href="'+esc(safeLink(s.website))+'" target="_blank" rel="noopener noreferrer">Official information ↗</a></p>':'')+(credits?'<details class="published-credits"><summary>Photo credits</summary><ul>'+credits+'</ul></details>':'')+'</div>';
 }
 window.JourneyMemoryJournal={count:s=>images(s).length,cover:s=>safeImage(ordered(s)[0]?.url),coverAlt:s=>ordered(s)[0]?.alt||s.name,render};
 window.JourneyPublished={data,returnURL:returnURL.href,copy(){try{sessionStorage.setItem(copyKey,data.id)}catch{}location.href=returnURL.href}};
 document.title=data.title+' · Hamsa Nomads';
 document.getElementById('journey').setAttribute('aria-label','Explore '+data.title+' one stop at a time. Swipe horizontally between stops and vertically between days.');
 document.querySelector('.identity .title').textContent=data.title;
 document.querySelector('.identity .byline').textContent=data.author;
 document.getElementById('coverKicker').textContent=data.author+' · '+data.country+(data.demoKind==='fictional'?' · Example journal':'');
 document.getElementById('coverTitle').textContent=data.title;
 document.getElementById('coverCopy').textContent=data.intro||data.chapters.length+' days · Follow the published itinerary.';
 const image=document.querySelector('#journeyCover img');if(safeImage(data.cover)){image.src=safeImage(data.cover);image.alt=data.title}else image.remove();
 const controls=document.querySelector('.journey-tools'),backLink=document.createElement('a');backLink.href=returnURL.href;backLink.className='published-list-link';backLink.textContent='List view';controls.prepend(backLink);
 const cover=document.querySelector('#journeyCover article'),footer=document.createElement('div');footer.className='published-cover-actions';
 const list=document.createElement('a');list.href=returnURL.href;list.textContent='List view';const copy=document.createElement('button');copy.type='button';copy.textContent='Use itinerary';copy.onclick=()=>window.JourneyPublished.copy();footer.append(list,copy);cover.append(footer);
 const over=document.querySelector('#overviewDialog .overview-content');if(over){const actions=footer.cloneNode(true);actions.querySelector('button').onclick=()=>window.JourneyPublished.copy();over.prepend(actions)}
 const about=document.querySelector('#overviewDialog details');if(about){about.replaceChildren();const summary=document.createElement('summary');summary.textContent='About this journey';const p=document.createElement('p');p.textContent=data.demoKind==='fictional'?'The same published demonstration itinerary, including its existing example notes and images.':data.demo?'This published route includes clearly attributed example notes.':'This is the same published itinerary. No additional personal notes or photos have been invented.';about.append(summary,p)}
 document.documentElement.classList.add('published-journey-mode');
})();

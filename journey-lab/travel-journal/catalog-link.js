// Use the existing public catalog. Journal memories are visits, not new place records.
import {details,guides} from '../../catalog-data.js?v=20261228-research';
import {foodPlaces,foodAsPlace,foodMapUrl} from '../../food-catalog.js?v=20261228-research';
import {communityTravelInfo} from '../../community-records.js?v=20261228-research';
import {hotelPlaces} from '../../hotel-catalog.js?v=20261224-hotelDetails';
import {example} from '../../public-content.js?v=20261228-research';
import {buildPlaceIndex,placeIdentity,guidePlaceRef} from '../../place-index.js?v=20261228-research';

const guidesById=new Map(guides.map(g=>[g.id,g.title]));
const raw=[
 ...hotelPlaces(example).map(p=>({...p,origin:'hotel'})),
 ...foodPlaces.map(p=>({...foodAsPlace(p),origin:'food'})),
 ...Object.entries(details).flatMap(([id,g])=>g.stops.map((r,i)=>({...r,id:guidePlaceRef(id,r,i),country:guidesById.get(id),description:r.note,factSource:r.source,origin:'guide'}))),
 ...example.flatMap(t=>Object.values(t.days).flat().map(r=>({...r,id:t.id+'|'+r.id,country:r.country||t.country,origin:'editorial'})))
];
const index=buildPlaceIndex(raw);
const knownRefs={
 'Ohr Menachem Chabad':'food:th-bkk-ohr',
 'Chabad Chiang Mai':'food:chabad-th-chiangmai',
 'Rambuttri Village Inn & Plaza':'hotel:thai-bangkok',
 'Dusit Princess Chiang Mai':'hotel:thai-chiangmai',
 'Yaowarat Chinatown':'Bangkok Chinatown',
 'Jim Thompson House':'th-bkk-jim-thompson',
 'Thai Hua Museum':'th-phuket-thai-hua'
};
const near=(a,b)=>!Number.isFinite(a.lat)||!Number.isFinite(a.lng)||!Number.isFinite(b.lat)||!Number.isFinite(b.lng)||Math.hypot(a.lat-b.lat,a.lng-b.lng)<.035;
export function resolvePlace(stop,country='Thailand'){
 if(!stop?.name)return null;
 const ref=stop.catalogRef||knownRefs[stop.name];
 const byId=ref&&index.rows.get(index.aliases.get(ref)||ref);
 if(byId)return byId.country===country&&near(stop,byId)?byId:null;
 const rows=[...index.rows.values()].filter(p=>p.country===country&&near(p,stop)&&(!stop.category||stop.category!=='food'&&stop.category!=='hotel'||p.category===stop.category));
 const matches=rows.filter(p=>p.catalogKey===ref&&!!ref||placeIdentity(country,p.name)===placeIdentity(country,ref||stop.name));
 return matches.length===1?matches[0]:null;
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=v=>/^https:\/\//i.test(v||'')?esc(v):'';
const link=(url,label)=>safe(url)?'<a href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>':'';
const row=(label,value)=>value?'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>':'';
export function renderPlace(stop,country='Thailand'){
 const p=resolvePlace(stop,country);
 if(!p)return '';
 const c=communityTravelInfo({...p,country});
 const maps=p.category==='food'?foodMapUrl(p):'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([p.name,p.address||p.city||p.base,country].filter(Boolean).join(', '));
 const price=p.fee!==undefined&&p.fee!==null?[p.currency,p.fee,p.priceType].filter(v=>v!==undefined&&v!==null&&v!=='').join(' · '):p.price;
 const info=[row('Address',c?.address||p.address),row('Kosher food',c?.food),row('Hours',c?.hours||p.hours||p.activityFacts?.hours),row('Services & minyan',c?.prayers),row('Shabbos',c?.shabbos),row('Phone',c?.phone),row('Admission',price),row('Hotel amenities',p.features?.join(' · ')),row('Check-in',p.checkinTime),row('Check-out',p.checkoutTime)].join('');
 const links=[link([c?.website,p.website,p.factSource,p.factsSource,p.source].find(v=>safe(v)),p.category==='hotel'?'Hotel website':'Official website'),link(p.category==='food'&&c?.website&&p.source!==c.website?p.source:'','Kosher menu / food details'),link(c?.book,'Reserve Shabbos meals'),link(c?.order,'Order food'),link(c?.whatsapp||p.whatsapp,'WhatsApp'),link(maps,'Google Maps')].filter(Boolean).join('');
 return '<section class="jm-catalog" data-catalog-ref="'+esc(p.id)+'"><div class="jm-catalog-heading"><span>Hamsa place guide</span><h3>About this place</h3></div><p class="jm-catalog-summary">'+esc(p.description||p.note||p.name)+'</p><dl>'+info+'</dl><div class="jm-catalog-links">'+links+'</div>'+((c?.checked||p.checked||p.priceChecked)?'<small>Catalog checked '+esc(c?.checked||p.checked||p.priceChecked)+' · confirm current details with the venue.</small>':'')+'</section>';
}
if(typeof window!=='undefined')window.JourneyCatalog={resolvePlace,renderPlace};

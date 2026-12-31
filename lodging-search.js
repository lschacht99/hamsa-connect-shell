// No live inventory or availability in the review. Keep the user's search local
// until they explicitly choose an external Booking.com link.
import {foodDistanceKm} from './food-catalog.js?v=20261231-visitorSearch';
import {pesachHotelKey} from './pesach-coordination.js';
const norm=s=>String(s||'').trim().toLowerCase();
const hasPin=p=>Number.isFinite(p?.lat)&&Number.isFinite(p?.lng)&&p.lat>=-90&&p.lat<=90&&p.lng>=-180&&p.lng<=180&&!!p.coordinateSource;
export const validStayDates=(a,b)=>/^\d{4}-\d{2}-\d{2}$/.test(a||'')&&/^\d{4}-\d{2}-\d{2}$/.test(b||'')&&Date.parse(a)<Date.parse(b)&&new Date(a).toISOString().slice(0,10)===a&&new Date(b).toISOString().slice(0,10)===b;
// Resolve exact city/country text against Hamsa's public destination catalog.
export function lodgingDestinationChoice(value,choices=[],fallbackCountry=''){
 const text=String(value||'').trim(),key=norm(text);
 const matches=choices.filter(c=>norm([c.name,c.country].filter(Boolean).join(', '))===key||norm(c.name)===key&&norm(c.country)===key);
 if(matches.length)return matches[0];
 const cities=choices.filter(c=>norm(c.name)===key);
 if(cities.length===1)return cities[0];
 if(cities.length>1){const local=cities.find(c=>norm(c.country)===norm(fallbackCountry));if(local)return local;}
 const [city,...countryParts]=text.split(',').map(x=>x.trim()),country=countryParts.join(', ');
 if(country&&choices.some(c=>norm(c.country)===norm(country)))return {id:'',name:city,country:choices.find(c=>norm(c.country)===norm(country)).country};
 return {id:'',name:text,country:fallbackCountry};
}
// Local typeahead uses only verified public hotel pins, never free text as a mapped result.
const searchNorm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\bu\.?s\.?a\.?\b|\bunited states of america\b|\bu\.s\./g,'united states').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function lodgingDestinationSuggestions(value,choices=[],hotels=[],country='',limit=7){
 const cities=new Map(),countryKey=searchNorm(country);
 const add=(name,cc,id='')=>{if(!name||!cc||searchNorm(name)===searchNorm(cc)||countryKey&&searchNorm(cc)!==countryKey)return;const key=searchNorm(name)+'|'+searchNorm(cc);if(!cities.has(key))cities.set(key,{name,country:cc,id,hotels:new Map()});else if(id)cities.get(key).id=id;return cities.get(key)};
 for(const c of choices)add(c.name,c.country,c.id);
 for(const h of hotels){if(!h.id||!h.address||!hasPin(h))continue;const city=add(h.city||h.base,h.country);if(city)city.hotels.set(h.id,h.name)}
 const q=searchNorm(value),words=q.split(' ').filter(Boolean),results=[];
 for(const row of cities.values()){
  if(!row.hotels.size)continue;
  const name=searchNorm(row.name),location=searchNorm(row.name+' '+row.country),names=[...row.hotels.values()].map(searchNorm);
  const match=words.every(w=>location.includes(w)),hotelMatch=words.length&&names.some(n=>words.every(w=>n.includes(w)));
  if(q&&!match&&!hotelMatch)continue;
  const rank=!q?0:q===name||q===location?4:name.startsWith(q)?3:match?2:1;
  results.push({name:row.name,country:row.country,id:row.id,count:row.hotels.size,rank});
 }
 return results.sort((a,b)=>b.rank-a.rank||b.count-a.count||a.name.localeCompare(b.name)||a.country.localeCompare(b.country)).slice(0,limit);
}
export function lodgingBookingSearch({destination,checkin='',checkout='',adults=2,rooms=1}={}){
 const ss=String(destination||'').trim().slice(0,160);
 if(!ss)return '';
 const u=new URL('https://www.booking.com/searchresults.html');
 u.searchParams.set('ss',ss);
 if(validStayDates(checkin,checkout)){u.searchParams.set('checkin',checkin);u.searchParams.set('checkout',checkout);}
 const n=Number(adults),r=Number(rooms);if(Number.isInteger(n)&&n>=1&&n<=16)u.searchParams.set('group_adults',n);
 if(Number.isInteger(r)&&r>=1&&r<=8)u.searchParams.set('no_rooms',r);
 return u.href;
}
export function lodgingDatedBooking(booking,criteria){
 if(!booking||booking.tracked||booking.provider!=='booking')return booking;
 const u=new URL(booking.url);
 if(u.protocol!=='https:'||u.hostname!=='www.booking.com')return booking;
 const q=new URL(lodgingBookingSearch({...criteria,destination:'Hotel'}));
 for(const key of ['checkin','checkout','group_adults','no_rooms'])if(q.searchParams.has(key))u.searchParams.set(key,q.searchParams.get(key));
 return {...booking,url:u.href};
}
const nearest=(hotel,places,predicate,maxKm=20)=>{
 if(!hasPin(hotel))return null;
 return places.filter(p=>hasPin(p)&&p.address&&norm(p.country)===norm(hotel.country)&&predicate(p)).map(p=>({...p,distanceKm:foodDistanceKm(hotel,p)})).filter(p=>p.distanceKm<=maxKm).sort((a,b)=>a.distanceKm-b.distanceKm)[0]||null;
};
export function lodgingPublicAnchors(city,places=[]){
 const country=norm(city?.country),local=norm(city?.name),whole=country===local;
 return places.filter(p=>p.id&&hasPin(p)&&p.address&&norm(p.country)===country&&(whole||norm(p.city||p.base)===local)&&(p.category==='jewish'||p.category==='food'&&p.diet==='kosher')).sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name));
}
export function lodgingAnchorDistance(hotel,anchor){return anchor&&hasPin(hotel)&&hasPin(anchor)&&norm(hotel.country)===norm(anchor.country)?foodDistanceKm(hotel,anchor):null}
export function lodgingNearby(hotel,places=[]){
 // Public visitor locations only; no private itinerary or accommodation is consulted.
 const community=nearest(hotel,places,p=>p.category==='jewish'&&/chabad|synagogue|beit habad|shul/i.test(p.name)&&!/museum|cemetery|memorial/i.test(p.name));
 const food=nearest(hotel,places,p=>p.category==='food'&&p.diet==='kosher');
 return {community,food};
}
export function lodgingDistanceLabel(km){
 return km<1?Math.round(km*1000/10)*10+' m straight line':km.toFixed(1)+' km straight line';
}
export function lodgingDirections(hotel,place){
 if(!hotel?.name||!place?.name||!place.address)return '';
 const u=new URL('https://www.google.com/maps/dir/');
 u.searchParams.set('api','1');u.searchParams.set('travelmode','walking');
 u.searchParams.set('origin',hotel.address||[hotel.name,hotel.city||hotel.base,hotel.country].filter(Boolean).join(', '));
 u.searchParams.set('destination',place.address);
 return u.href;
}
export function lodgingCatalog(city,research={},known=[]){
 const rows=new Map();
 for(const h of [...(city.hotels||[]),...(research.hotels||[]),...(research.shortlist||[])]){
  const key=pesachHotelKey(h.name);rows.set(key,{...rows.get(key),...h,key,country:city.country,city:city.name});
 }
 for(const h of known.filter(h=>norm(h.country)===norm(city.country)&&norm(h.city||h.base)===norm(city.name))){
  const key=pesachHotelKey(h.name);rows.set(key,{...rows.get(key),...h,key,city:city.name});
 }
 return [...rows.values()];
}
// Rankings have distinct evidence. Never compare estimated walking duration
// to straight-line distance, or a qualitative budget label to live price.
export function lodgingRank(rows,sort='recommended',anchor=null){
 if(anchor){const chosen=sort==='budget'?rows.filter(h=>h.budgetEvidence):rows;return [...chosen].sort((a,b)=>(lodgingAnchorDistance(a,anchor)??Infinity)-(lodgingAnchorDistance(b,anchor)??Infinity));}
 if(sort==='closest')return [...rows].sort((a,b)=>(a.walkVerified??Infinity)-(b.walkVerified??Infinity)||(a.nearby?.community?.distanceKm??Infinity)-(b.nearby?.community?.distanceKm??Infinity));
 if(sort==='budget')return rows.filter(h=>h.budgetEvidence);
 return rows;
}

// Candidate pins are limited to the visible curated results and their verified
// nearby public anchors. No route segments, traveler stays or unknown pins.
export function lodgingMapPoints(rows,limit=12,publicPlaces=[],city=null){
 const out=[],seen=new Set();
 const add=p=>{if(!hasPin(p))return;const key=[norm(p.name),p.lat,p.lng].join('|');if(!seen.has(key)){seen.add(key);out.push({...p,index:out.length,number:0})}else if(p.foodPin){const found=out.find(x=>[norm(x.name),x.lat,x.lng].join('|')===key);if(found)found.hasKosherFood=true;}};
 const hotels=rows.filter(hasPin).slice(0,limit);
 for(const h of hotels){
  add({...h,category:'hotel'});
  if(h.nearby?.community)add({...h.nearby.community,category:'jewish'});
  if(h.nearby?.food)add({...h.nearby.food,category:'food',foodPin:true});
 }
 const nearby=publicPlaces.filter(p=>p.address&&hasPin(p)&&(p.category==='food'&&p.diet==='kosher'||p.category==='jewish'&&/chabad|synagogue|beit habad|shul/i.test(p.name)&&!/museum|cemetery|memorial/i.test(p.name))).map(p=>({p,km:Math.min(...hotels.filter(h=>norm(h.country)===norm(p.country)).map(h=>foodDistanceKm(h,p)))})).filter(x=>x.km<=5||(!hotels.length&&city&&norm(x.p.country)===norm(city.country)&&norm(x.p.city||x.p.base)===norm(city.name))).sort((a,b)=>a.km-b.km).slice(0,24);
 for(const {p} of nearby)add({...p,...(p.category==='food'?{foodPin:true}:{})});
 return out;
}

// Only exact, mapped stays can be featured or saved. A community listing is not
// an endorsement unless its source explicitly says so. Neutral stay notes do
// not imply positive recommendations; repeated verified independent reports may.
export function lodgingRecommendation(h){
 if(!h?.id||!hasPin(h)||!h.address)return null;
 const local=h.researchSources?.find(s=>s.kind==='official'&&/^https:\/\//.test(s.url||'')&&/chabad (?:lists|hotel listing|visitor|recommended|in visitor)|listed by chabad|local chabad (?:lists|visitor|recommended)|community[- ]recommended hotels|community recommends|community lists/i.test(s.claim||''));
 if(local)return {label:/recommend/i.test(local.claim)?'Community recommended':/chabad/i.test(local.claim)?'Listed by Chabad':'Community-listed',url:local.url,rank:3};
 const source=h.source;
 if(typeof source==='string'&&/^https:\/\/(?:www\.)?(?:chabadthailand\.co\.il|chabadplaya\.org|chabadjapan\.org|jewishthailand\.com|chabadhousecapetown\.com)\//i.test(source))return {label:'Listed by Chabad',url:source,rank:3};
 const reports=(h.recommendations||[]).filter(r=>r.verified===true&&r.kind==='traveler'&&r.recommended===true&&r.sourceId&&/^https:\/\//.test(r.url||''));
 if(new Set(reports.map(r=>r.sourceId)).size>=2)return {label:'Recommended by travelers',url:reports[0].url,rank:2};
 return null;
}
export function lodgingCurated(rows,sort='recommended',anchor=null){
 const candidates=rows.filter(h=>h.id&&hasPin(h)&&h.address).map(h=>({...h,recommendation:lodgingRecommendation(h)}));
 const ranked=lodgingRank(candidates,sort,anchor);
 return sort==='recommended'&&!anchor?[...ranked].sort((a,b)=>(b.recommendation?.rank||0)-(a.recommendation?.rank||0)):ranked;
}

// The planner has a real day context. Don't mistake an entire country for a city,
// or assume an unassigned day is in the first city with a hotel in the catalog.
export function plannerStayDay(trip,date,cityForStop=()=>'',sourceCity=''){
 const meta=trip?.dayMeta?.[date]||{},stops=trip?.days?.[date]||[];
 const explicitCountries=[...new Set(stops.map(r=>r.country).filter(Boolean))];
 const country=typeof meta.country==='string'?meta.country:explicitCountries.length===1?explicitCountries[0]:trip?.country||'';
 const isCity=v=>v&&norm(v)!==norm(country)&&!/^unassigned destination$/i.test(v);
 const base=String(meta.base||'').trim();
 if(isCity(base))return {country,city:base};
 const cities=[...new Map(stops.filter(r=>!r.country||norm(r.country)===norm(country)).map(r=>String(r.city||cityForStop(r)||'').trim()).filter(isCity).map(v=>[norm(v),v])).values()];
 return {country,city:cities.length===1?cities[0]:cities.length===0&&isCity(sourceCity)?sourceCity:''};
}
export function plannerStayRange(trip,dayFor,requestedDay=''){
 const days=Object.keys(trip?.days||{}).sort();if(!days.length)return null;
 const uncovered=d=>!(trip.stays||[]).some(s=>s.checkin<=d&&s.checkout>d);
 const selected=requestedDay||trip.selectedDay;
 // A deliberate single-day action may browse but must not manufacture an
 // overnight outside the itinerary. Otherwise favor the active day.
 const date=days.includes(selected)&& (requestedDay||days.indexOf(selected)<days.length-1)?selected:days.find((d,i)=>i<days.length-1&&uncovered(d))||days[0];
 const index=days.indexOf(date),base=dayFor(date)||{},first=trip?.days?.[date];
 if(!first)return null;
 let i=index+1;
 if(!requestedDay&&base.city&&uncovered(date))while(i<days.length-1&&uncovered(days[i])){
   const next=dayFor(days[i]);if(norm(next?.country)!==norm(base.country)||norm(next?.city)!==norm(base.city))break;i++;
 }
 // An unassigned-city trip starts with its date range for searching only. The
 // traveler can choose the intended nights explicitly before saving.
 if(!requestedDay&&!base.city&&index===0&&uncovered(date))while(i<days.length-1&&uncovered(days[i])&&!dayFor(days[i])?.city&&norm(dayFor(days[i])?.country)===norm(base.country))i++;
 return {...base,date,end:days[i]||'',planner:true};
}
export function plannerLodgingDestination(value,choices,country){
 const v=String(value||'').trim();if(!v||norm(v)===norm(country))return null;
 const parts=v.split(',').map(x=>x.trim()),last=parts.at(-1);
 if(parts.length>1&&norm(last)!==norm(country)&&choices.some(c=>norm(c.country)===norm(last)))return null;
 const local=choices.filter(c=>norm(c.country)===norm(country)&&norm(c.name)!==norm(country));
 const full=local.find(c=>norm(c.name+', '+c.country)===norm(v)||norm(c.name)===norm(v));
 if(full)return full;
 const city=parts.length>1&&norm(last)===norm(country)?parts.slice(0,-1).join(', '):v;
 return city&&norm(city)!==norm(country)?{id:'',name:city,country}:null;
}
export function plannerStayDatesAllowed(criteria,days=[]){
 return validStayDates(criteria.checkin,criteria.checkout)&&days.includes(criteria.checkin)&&days.includes(criteria.checkout);
}

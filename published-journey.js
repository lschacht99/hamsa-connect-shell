import {shabbosForDay} from './shabbos-calendar.js?v=20261228-shabbosCalendar';
// Preview-only bridge from the published reader to the shared immersive renderer.
export const JOURNEY_KEY='hamsa.publishedJourney.v1';
export const JOURNEY_COPY_KEY='hamsa.publishedJourney.copy.v1';
export const JOURNEY_PLACE_KEY='hamsa.publishedJourney.place.v1';
const valid=r=>Number.isFinite(r?.lat)&&Number.isFinite(r?.lng)&&Math.abs(r.lat)<=85&&Math.abs(r.lng)<=180;
// Only a URL's explicit place/search coordinate pair is considered a pin.
// A map viewport (@lat,lng), directions URL, textual search or short link is not.
export function explicitMapCoordinates(raw){
 if(typeof raw!=='string')return null;let u;try{u=new URL(raw)}catch{return null}
 if(!['https:','http:'].includes(u.protocol)||!(/^(?:www\.|maps\.)?google\.(?:com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/i.test(u.hostname)))return null;
 if(!u.hostname.startsWith('maps.')&&!/^\/maps(?:\/|$)/i.test(u.pathname))return null;
 if(/\/dir(?:\/|$)/i.test(u.pathname)||u.searchParams.get('api')==='1'&&u.searchParams.has('destination'))return null;
 const pair=v=>{const m=String(v||'').trim().match(/^(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/);if(!m)return null;const p={lat:Number(m[1]),lng:Number(m[2])};return valid(p)?p:null};
 for(const key of ['query','q']){const p=pair(u.searchParams.get(key));if(p)return p}
 let path;try{path=decodeURIComponent(u.pathname)}catch{return null}const named=path.match(/\/maps\/search\/([^/]+)(?:\/|$)/i);if(named){const p=pair(named[1].replace(/\+/g,' '));if(p)return p}
 if(/\/maps\/place\//i.test(path)){let href;try{href=decodeURIComponent(u.href)}catch{return null}const matches=[...href.matchAll(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/g)];if(matches.length===1)return pair(matches[0][1]+','+matches[0][2]);}
 return null;
}
// A link must identify a place, not a map viewport, directions route, or unrelated URL.
export function explicitGoogleMapsLink(raw){
 if(typeof raw!=='string'||!raw.trim())return '';let u;try{u=new URL(raw)}catch{return ''}
 if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.port)return '';
 const host=u.hostname,path=u.pathname;
 if(host==='maps.app.goo.gl'&&/^\/[A-Za-z0-9_-]+\/?$/.test(path)||host==='goo.gl'&&/^\/maps\/[A-Za-z0-9_-]+\/?$/.test(path)){u.protocol='https:';return u.href}
 if(!/^(?:www\.|maps\.)?google\.(?:com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/i.test(host))return '';
 if(!host.startsWith('maps.')&&!/^\/maps(?:\/|$)/i.test(path)||/\/dir(?:\/|$)/i.test(path)||u.searchParams.has('destination')||u.searchParams.has('origin'))return '';
 if(!/\/maps\/place\/[^/]+/i.test(path)&&!((/\/maps\/search(?:\/|$)/i.test(path)||host.startsWith('maps.')||/^\/maps\/?$/i.test(path))&&[u.searchParams.get('q'),u.searchParams.get('query'),u.searchParams.get('query_place_id'),path.match(/\/maps\/search\/([^/]+)/i)?.[1]].some(v=>v?.trim())))return '';
 u.protocol='https:';return u.href;
}
function matchesMapLocation(link,r){
 const u=new URL(link),path=u.pathname;
 if(u.hostname==='maps.app.goo.gl'||u.hostname==='goo.gl'||/\/maps\/place\/[^/]+/i.test(path)||u.searchParams.has('query_place_id')||explicitMapCoordinates(link))return true;
 const normalize=v=>String(v||'').normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 let query=u.searchParams.get('query')||u.searchParams.get('q')||path.match(/\/maps\/search\/([^/]+)/i)?.[1]||'';
 try{query=decodeURIComponent(query.replace(/\+/g,' '))}catch{return false}
 const text=normalize(query);return [r.name,r.address].map(normalize).some(v=>v.length>=3&&text.includes(v));
}
export function journeyMapsLink(r,{localStory=false}={}){
 if(!r||r.private===true||r.visibility==='private'||['day','destination','private','home','personal'].includes(r.category)||localStory&&!r.catalogRef&&!r.journeyPublicLocation)return '';
 for(const raw of [r.mapUrl,r.mapsUrl,r.googleMapsUrl,r.website,r.source,r.address]){
  const href=explicitGoogleMapsLink(raw);if(href&&matchesMapLocation(href,r))return href;
 }
 const name=clean(r.name),address=/^https?:/i.test(clean(r.address))?'':clean(r.address);if(!name)return '';
 const mapped=valid(r)&&!r.unmapped;
 if(!mapped&&!address)return '';
 const query=mapped?r.lat+','+r.lng:[name,address].join(', ');
 const u=new URL('https://www.google.com/maps/search/');u.searchParams.set('api','1');u.searchParams.set('query',query);
 if(typeof r.googlePlaceId==='string'&&r.googlePlaceId.trim())u.searchParams.set('query_place_id',r.googlePlaceId.trim());
 return u.href;
}
export function mappedJourneyTrip(t,resolve=()=>null){
 if(!t?.days)return t;
 return {...t,days:Object.fromEntries(Object.entries(t.days).map(([d,rows])=>[d,rows.map(r=>{if(valid(r))return r;const known=resolve(r,t,d);if(valid(known)){const publicKnown=['editorial','guide','food','hotel'].includes(known.origin);return {...r,lat:known.lat,lng:known.lng,...(publicKnown?{journeyPublicLocation:true,address:clean(r.address)||clean(known.address),googleMapsUrl:explicitGoogleMapsLink(r.googleMapsUrl)||explicitGoogleMapsLink(known.googleMapsUrl)||explicitGoogleMapsLink(known.mapUrl)||explicitGoogleMapsLink(known.mapsUrl),googlePlaceId:clean(known.googlePlaceId)}:{})};}for(const raw of [r.mapUrl,r.mapsUrl,r.googleMapsUrl,r.website,r.source,r.address]){let p;try{p=explicitMapCoordinates(raw)}catch{}if(valid(p))return {...r,...p};}return r})]))};
}
const clean=v=>typeof v==='string'?v.trim():'';
const mode=v=>{const raw=clean(v).toLowerCase();if(!raw||raw==='unknown')return 'unknown';return ({walk:'walk',walking:'walk',car:'car',drive:'car',driving:'car',taxi:'car',boat:'boat',ferry:'boat',train:'train',rail:'train',metro:'train',subway:'train',plane:'plane',flight:'plane',bus:'bus',coach:'bus',shuttle:'bus',bike:'bike',cycling:'bike',bicycle:'bike',transit:'transit', 'public transport':'transit'}[raw]||'other');};
const palette=['#b76f51','#7a9270','#6d8e86','#829052','#4c8e9a','#b48b62','#567d89'];
function dayAnchor(t,date,rows,legs){const row=rows.find(valid),leg=legs.find(l=>l.dates?.includes(date)&&valid(l));return row||leg||null}
export function journeyCoverage(t,legs=[]){
 if(!t?.id||!t.days||t.kind==='living-plan')return {eligible:false,reason:''};
 const days=Object.entries(t.days),rows=days.flatMap(([,r])=>r),unmapped=rows.filter(r=>!valid(r)&&!['food','hotel'].includes(r.category)),missingDays=days.filter(([d,r])=>!dayAnchor(t,d,r,legs)).length;
 if(rows.filter(valid).length<2)return {eligible:false,reason:'Journey view needs at least two mapped activities.'};
 if(missingDays)return {eligible:false,reason:'Journey view needs map locations for '+missingDays+' '+(missingDays===1?'day':'days')+'.'};
 return {eligible:!!days.length,reason:'',unmapped:unmapped.length};
}
export function journeyEligible(t,legs=[]){return journeyCoverage(t,legs).eligible}
function imageRecord(im,origin,photoURL,author=''){if(!im?.photo)return null;const url=photoURL(im.photo);return url?{url,alt:clean(im.photoAlt),origin,author:clean(im.author)||author,credit:im.credit||null}:null}
function visitorUrl(v){try{const u=new URL(clean(v)),host=u.hostname.toLowerCase();return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!['bookasher.com','viator.com','getyourguide.com','booking.com','klook.com','tripadvisor.com','expedia.com','trip.com'].some(h=>host===h||host.endsWith('.'+h))?u.href:'';}catch{return '';}}
function knownPrice(v){const s=clean(v);return s&&(!/verify|not yet|unknown|varies|unconfirmed|contact|check current|ask for|to confirm/i.test(s)||/\bfree\b|(?:[$€£¥₹]|\b(?:USD|VND|THB|JPY|EUR|ARS|COP|MXN|PEN|ZAR|AED|CAD|NZD|AUD|INR|NIS|IDR|BRL|PLN|CZK|HUF)\s*)\d/i.test(s))?s:'';}
export function journeyPlaceDetails(r,extra={}){
 if(!r||['destination','day','city','country','region'].includes(r.category))return {};
 const f={...(r.activityFacts||{}),...(extra.activityFacts||{})},p={...(r.activityFacts?.practical||{}),...(extra.activityFacts?.practical||{})},c=extra.community||{},website=visitorUrl(extra.website)||visitorUrl(f.source)||visitorUrl(r.website)||visitorUrl(r.source)||visitorUrl(c.website);
 const hours=clean(c.hours)||clean(f.hours),duration=clean(f.duration),price=knownPrice(f.price),isFood=r.category==='food';
 const facts=[['Shabbos meals',c.shabbos],['Booking',p.booking],['Kosher food',c.food],['Food type',p.foodType],['Supervision',p.supervision],['Prayer services',c.prayers],['Good to know',p.logistics],['Accessibility',p.accessibility],['Getting there',p.transport],['Season & closures',p.season],['Tickets',p.ticket]].map(([label,value])=>({label,value:clean(value)})).filter(x=>x.value);
 const seen=new Set([hours.toLowerCase(),price.toLowerCase(),duration.toLowerCase()].filter(Boolean)),visitNotes=facts.filter(x=>{const v=x.value.toLowerCase();if(seen.has(v)||x.label==='Season & closures'&&hours&&(/clos(ed|ure)|holiday/i.test(hours)&&/clos(ed|ure)|holiday/i.test(v)))return false;seen.add(v);return true;});
 const links=[{label:'Reserve Shabbos meals',url:visitorUrl(c.book)},{label:'Food reservations / orders',url:visitorUrl(c.foodReservation)||visitorUrl(c.order)||visitorUrl(p.foodReservationUrl)},{label:isFood?'Reserve / order':'Tickets / reservations',url:visitorUrl(p.reservationUrl)||visitorUrl(p.reservation)||visitorUrl(p.ticket)}].filter(x=>x.url&&x.url!==website);
 const seenLinks=new Set(),visitLinks=links.filter(x=>{if(seenLinks.has(x.url))return false;seenLinks.add(x.url);return true;});
 const checked=clean(f.checked)||clean(extra.checked)||clean(c.checked);
 const sources=[...(extra.researchSources||r.researchSources||[])].filter(s=>s&&typeof s==='object'&&!/coordinates|geocoder|map pin/i.test(String(s.kind)+' '+String(s.claim))).map(s=>({url:visitorUrl(s.url),claim:clean(s.claim)})).filter(s=>s.url&&s.url!==website&&!seenLinks.has(s.url)).filter(s=>{seenLinks.add(s.url);return true;}).slice(0,5);
 return {hours,duration:duration&&!/unknown|not yet|verify/i.test(duration)?duration:'',price,visitNotes,visitLinks,checked:/^\d{4}-\d{2}-\d{2}$/.test(checked)?checked:'',sources,website};
}
export function buildPublishedJourney(t,{legs=[],author='Traveler',photoURL=()=>'',placeImage=()=>null,sharedImages=()=>[],dayImages=()=>[],stayPlace=()=>null,savePlace=()=>null,placeDetails=()=>null,cover='',returnURL='' }={}){
 if(!journeyEligible(t,legs))return null;
 const dates=Object.keys(t.days).sort(),chapters=dates.map((date,i)=>{
  const meta=t.dayMeta?.[date]||{},rows=t.days[date],calendarInfo=shabbosForDay(t,date),isShabbos=meta.shabbos===true||(!t.suggestedRoute&&t.kind!=='local-story'&&t.jewish===true&&!date.startsWith('2000-')&&new Date(date+'T12:00:00Z').getUTCDay()===6),base=clean(meta.base)||t.country,anchor=dayAnchor(t,date,rows,legs);
  const toStop=(r,context=anchor)=>{const primary=placeImage(r),shared=sharedImages(r)||[],photos=[...shared.map(im=>imageRecord(im,im.demo?'Example photo · stock':im.personal?'Traveler photo':'Published traveler photo',photoURL,im.personal?author:'')),imageRecord(primary,'Place photo',photoURL)].filter(Boolean),images=photos.filter((p,i)=>photos.findIndex(x=>x.url===p.url)===i);
   const extra=placeDetails(r)||{},visit=journeyPlaceDetails(r,extra);const entries=[...(r.storyText?[{author,text:r.storyText}]:[]),...(r.publishedNote?[{author,text:r.publishedNote}]:[]),...(Array.isArray(r.contributions)?r.contributions.filter(c=>clean(c.text)).map(c=>({author:clean(c.author)||'Contributor',text:c.text,demo:!!c.demo})):[])];
   return {id:String(r.id),name:clean(r.name),displayName:clean(r.displayName)||clean(r.name),category:clean(r.category),communityPurpose:clean(r.communityPurpose),resourceOnly:r.resourceOnly===true,coordinateCredit:clean(r.coordinateCredit),lat:valid(r)?r.lat:context.lat,lng:valid(r)?r.lng:context.lng,unmapped:!valid(r),mapLocationUrl:journeyMapsLink(r,{localStory:t.kind==='local-story'}),catalogRef:clean(r.catalogRef),savePlace:savePlace(r),...visit,time:clean(r.time)||clean(r.communityPurpose)||[clean(r.suggestedPeriod),clean(r.mealType)].filter(Boolean).join(' · '),note:clean(entries[0]?.text),entries,tip:clean(r.tip),travelerTips:t.suggestedRoute?(r.travelerTips||[]).filter(t=>clean(t.text)&&/^https:\/\//.test(t.url||'')).map(t=>({text:clean(t.text),url:clean(t.url),by:clean(t.by),date:clean(t.date)})):[],about:[...new Set([clean(extra.activityFacts?.description)||clean(r.description),clean(r.editorialNote),clean(r.interlude)].filter(Boolean))].join(' '),arriveBy:mode(r.arriveBy||r.transport),photos:images};
  };
  const stays=(t.stays||[]).filter(s=>s.suggested===true&&(s.checkin===date||s.checkout===date)).map(s=>{const place=stayPlace(s)||s,context=s.checkout===date?anchor:(rows.filter(valid).at(-1)||anchor),p=valid(s)?s:valid(place)?place:null;return {...toStop({id:s.id,name:s.name,category:'hotel',time:s.checkout===date?'Suggested check-out':'Suggested check-in',description:s.address||'',website:s.source,address:s.address||place.address,googleMapsUrl:s.googleMapsUrl||place.googleMapsUrl||place.mapUrl,googlePlaceId:place.googlePlaceId,...(p?{lat:p.lat,lng:p.lng}:{})},context),stay:true,when:s.checkout===date?'out':'in'}});
  const stops=[...stays.filter(s=>s.when==='out'),...rows.map((r,j)=>toStop(r,rows.slice(0,j).filter(valid).at(-1)||rows.slice(j+1).find(valid)||anchor)),...stays.filter(s=>s.when==='in')];
  if(!stops.length)stops.push({id:'day-'+i,name:clean(meta.title)||'Free day',category:'day',time:'Day plan',lat:anchor.lat,lng:anchor.lng,unmapped:true,entries:[],photos:[],note:'',about:clean(meta.description)||'No specific activity is scheduled for this day.',arriveBy:'unknown'});
  // Day reflections and day uploads belong to the day, not the first activity.
  const dayEntries=[...(meta.storyText?[{author,text:clean(meta.storyText),demo:!!(t.demoPeer||meta.demo)}]:[]),...(meta.publishedNote?[{author,text:clean(meta.publishedNote),demo:!!(t.demoPeer||meta.demo)}]:[]),...(Array.isArray(meta.contributions)?meta.contributions.filter(c=>clean(c.text)).map(c=>({author:clean(c.author)||'Contributor',text:clean(c.text),demo:!!c.demo})):[])].filter(e=>e.text);
  const uniqueEntries=[...new Map(dayEntries.map(e=>[e.author+'|'+e.text,e])).values()];
  const dayPhotos=(dayImages(date,rows)||[]).map(im=>imageRecord(im,im.demo?'Day photo · example stock':im.personal?'Day photo · traveler':'Day photo · place',photoURL,im.personal?author:'')).filter(Boolean);
  const context=clean(meta.description),practical=clean(meta.foodPlanNote);
  if(calendarInfo)stops[0].shabbosCalendar=calendarInfo;
  if(uniqueEntries.length||dayPhotos.length||context||practical)stops[0].dayJournal={day:i+1,city:base,title:clean(meta.title),entries:uniqueEntries,photos:[...new Map(dayPhotos.map(p=>[p.url,p])).values()],context:uniqueEntries.some(e=>e.text===context)?'':context,practical};
  return {day:i+1,date:(t.kind==='local-story'||t.suggestedRoute)&&date.startsWith('2000-')?'':date,city:base,title:clean(meta.title)||'A day in '+base,subtitle:context,color:palette[i%palette.length],shabbos:isShabbos,...(calendarInfo?{shabbosCalendar:calendarInfo}:{}),night:(t.stays||[]).find(s=>s.checkin<=date&&s.checkout>date)?.name||'',mode:'',kind:'generic',stops};
 });
 return {version:1,id:String(t.id),title:clean(t.title),country:clean(t.country),author:clean(author),intro:clean(t.intro)||clean(t.subtitle),cover:photoURL(cover),returnURL,chapters,tripNotes:[...(t.publicTripNotes||[]),...(t.tips||[])].filter(v=>typeof v==='string'),demo:!!(t.demoPeer||t.sharedReviewStory||t.editorialDemoNotes),demoKind:t.demoPeer||t.sharedReviewStory?'fictional':t.editorialDemoNotes?'example-notes':''};
}

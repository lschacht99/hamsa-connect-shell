import {withReviewedPlacePhoto} from './place-photo-depth-20261231.js?v=20261231-photos';
import {withVisitorInfoReview} from './visitor-info-review.js?v=20261231-placeGuide';
import {guidePlaceRef} from './place-index.js?v=20261228-research';
/* Import reviewed source-backed records into the existing catalog, not a parallel directory. */
import {researchPlaces as baseResearchPlaces,researchRoutes as baseResearchRoutes,researchOrientation as baseResearchOrientation} from './research-catalog-data.js?v=20261230-overnight';
import {vietnamDepthPlaces,vietnamWomenPatch,vietnamOrientation} from './vietnam-visitor-depth.js?v=20261231-trangAn';
import {usaIsraelPlaces,usaIsraelRoutes,usaIsraelOrientation} from './usa-israel-depth.js?v=20261229-journeyPhotos';
import {brooklynDepthPlaces,brooklynDepthRoutes,brooklynOrientationCities} from './brooklyn-visitor-depth.js?v=20261229-journeyPhotos';
import {queensDepthPlaces,queensDepthRoutes,queensOrientationCities} from "./queens-visitor-depth.js?v=20261229-journeyPhotos";
import {longIslandDepthPlaces,longIslandDepthRoutes,longIslandOrientationCities} from "./long-island-visitor-depth.js?v=20261229-journeyPhotos";
import {capitalDepthPlaces,capitalDepthRoutes,capitalOrientationCities} from "./capital-region-visitor-depth.js?v=20261229-journeyPhotos";
import {hudsonDepthPlaces,hudsonDepthRoutes,hudsonOrientationCities} from "./hudson-valley-visitor-depth.js?v=20261229-journeyPhotos";
import {njDepthPlaces,njDepthRoutes,njOrientationCities} from "./nj-shore-visitor-depth.js?v=20261229-journeyPhotos";
import {baltimoreDepthPlaces,baltimoreDepthRoutes,baltimoreOrientationCities} from "./baltimore-visitor-depth.js?v=20261229-journeyPhotos";
import {dcDepthPlaces,dcDepthRoutes,dcOrientationCities} from "./dc-visitor-depth.js?v=20261229-journeyPhotos";
import {usaOvernightPlaces,usaOvernightRoutes,usaOvernightOrientationCities} from './usa-overnight-depth.js?v=20261230-overnight';
import {israelOvernightPlaces,israelOvernightRoutes,israelOvernightOrientationCities} from './israel-overnight-depth.js?v=20261230-overnight';
import {israelNorthNegevPlaces} from './israel-north-negev-depth.js?v=20261231-research';
import {usaAtlantaOrlandoPlaces,usaAtlantaOrlandoOrientationCities} from './usa-atlanta-orlando-depth.js?v=20261231-research';
import {franceOvernightPlaces,franceOvernightOrientationCities} from './france-overnight-depth.js?v=20261231-france';
import {overnightPhotos} from "./overnight-photo-metadata.js?v=20261230-overnight";
// Assemble the reviewed city batch into the same canonical source projection; keep legacy IDs and licensed photographs.
const vietnamPatches=new Map([...vietnamDepthPlaces,vietnamWomenPatch,{"id": "fr-paris-synagogue-de-la-rue-pavee", "photos": [{"localUrl": "./photos/research/paris-rue-pavee.webp", "source": "https://commons.wikimedia.org/wiki/File:P1280148_Paris_IV_rue_Pavee_synagogue_rwk.jpg", "license": "https://creativecommons.org/licenses/by/3.0/", "photoAlt": "Art Nouveau facade of the Synagogue de la rue Pavée in Paris", "credit": {"author": "Mbzt", "source": "https://commons.wikimedia.org/wiki/File:P1280148_Paris_IV_rue_Pavee_synagogue_rwk.jpg", "license": "https://creativecommons.org/licenses/by/3.0/", "licenseName": "CC BY 3.0", "changes": "Resized and converted to WebP; thumbnail cropped by display"}}]},{"id": "fr-paris-musee-dart-et-dhistoire-du-judaisme", "photos": [{"localUrl": "./photos/research/paris-mahj.webp", "source": "https://commons.wikimedia.org/wiki/File:P1020669_Paris_III_H%C3%B4tel_de_Saint-Aignan_Mus%C3%A9e_d%27art_et_d%27histoire_du_judaisme_rwk.JPG", "license": "https://creativecommons.org/licenses/by/3.0/", "photoAlt": "Courtyard of the Hôtel de Saint-Aignan, Museum of Jewish Art and History", "credit": {"author": "Mbzt", "source": "https://commons.wikimedia.org/wiki/File:P1020669_Paris_III_H%C3%B4tel_de_Saint-Aignan_Mus%C3%A9e_d%27art_et_d%27histoire_du_judaisme_rwk.JPG", "license": "https://creativecommons.org/licenses/by/3.0/", "licenseName": "CC BY 3.0", "changes": "Resized and converted to WebP; thumbnail cropped by display"}}]},{"id": "fr-paris-memorial-de-la-shoah", "photos": [{"localUrl": "./photos/research/paris-shoah.webp", "source": "https://commons.wikimedia.org/wiki/File:Wall_of_names%2C_Memorial_of_the_Shoah%2C_Paris.jpg", "license": "https://creativecommons.org/licenses/by/4.0/", "photoAlt": "Wall of Names at the Mémorial de la Shoah in Paris", "credit": {"author": "Ninaraas", "source": "https://commons.wikimedia.org/wiki/File:Wall_of_names%2C_Memorial_of_the_Shoah%2C_Paris.jpg", "license": "https://creativecommons.org/licenses/by/4.0/", "licenseName": "CC BY 4.0", "changes": "Resized and converted to WebP; thumbnail cropped by display"}}]}].map(p=>[p.id,p]));
const previousResearchPlaces=[...baseResearchPlaces.map(p=>vietnamPatches.has(p.id)?{...p,...vietnamPatches.get(p.id),photos:p.photos||vietnamPatches.get(p.id).photos}:p),...vietnamDepthPlaces.filter(p=>!baseResearchPlaces.some(q=>q.id===p.id)),...usaIsraelPlaces.filter(p=>!baseResearchPlaces.some(q=>q.id===p.id)),...brooklynDepthPlaces.filter(p=>!baseResearchPlaces.some(q=>q.id===p.id)&&!usaIsraelPlaces.some(q=>q.id===p.id)),...queensDepthPlaces.filter(p=>![...baseResearchPlaces,...usaIsraelPlaces,...brooklynDepthPlaces].some(q=>q.id===p.id)),...longIslandDepthPlaces.filter(p=>![...baseResearchPlaces,...usaIsraelPlaces,...brooklynDepthPlaces,...queensDepthPlaces].some(q=>q.id===p.id)),...capitalDepthPlaces.filter(p=>![...baseResearchPlaces,...usaIsraelPlaces,...brooklynDepthPlaces,...queensDepthPlaces,...longIslandDepthPlaces].some(q=>q.id===p.id)),...hudsonDepthPlaces.filter(p=>![...baseResearchPlaces,...usaIsraelPlaces,...brooklynDepthPlaces,...queensDepthPlaces,...longIslandDepthPlaces,...capitalDepthPlaces].some(q=>q.id===p.id)),...njDepthPlaces.filter(p=>![...baseResearchPlaces,...usaIsraelPlaces,...brooklynDepthPlaces,...queensDepthPlaces,...longIslandDepthPlaces,...capitalDepthPlaces,...hudsonDepthPlaces].some(q=>q.id===p.id)),...baltimoreDepthPlaces.filter(p=>![...baseResearchPlaces,...usaIsraelPlaces,...brooklynDepthPlaces,...queensDepthPlaces,...longIslandDepthPlaces,...capitalDepthPlaces,...hudsonDepthPlaces,...njDepthPlaces].some(q=>q.id===p.id)),...dcDepthPlaces.filter(p=>![...baseResearchPlaces,...usaIsraelPlaces,...brooklynDepthPlaces,...queensDepthPlaces,...longIslandDepthPlaces,...capitalDepthPlaces,...hudsonDepthPlaces,...njDepthPlaces,...baltimoreDepthPlaces].some(q=>q.id===p.id))];
const previousResearchRoutes=[...baseResearchRoutes,...usaIsraelRoutes.filter(r=>!baseResearchRoutes.some(q=>q.id===r.id)),...brooklynDepthRoutes.filter(r=>!baseResearchRoutes.some(q=>q.id===r.id)&&!usaIsraelRoutes.some(q=>q.id===r.id)),...queensDepthRoutes.filter(r=>![...baseResearchRoutes,...usaIsraelRoutes,...brooklynDepthRoutes].some(q=>q.id===r.id)),...longIslandDepthRoutes.filter(r=>![...baseResearchRoutes,...usaIsraelRoutes,...brooklynDepthRoutes,...queensDepthRoutes].some(q=>q.id===r.id)),...capitalDepthRoutes.filter(r=>![...baseResearchRoutes,...usaIsraelRoutes,...brooklynDepthRoutes,...queensDepthRoutes,...longIslandDepthRoutes].some(q=>q.id===r.id)),...hudsonDepthRoutes.filter(r=>![...baseResearchRoutes,...usaIsraelRoutes,...brooklynDepthRoutes,...queensDepthRoutes,...longIslandDepthRoutes,...capitalDepthRoutes].some(q=>q.id===r.id)),...njDepthRoutes.filter(r=>![...baseResearchRoutes,...usaIsraelRoutes,...brooklynDepthRoutes,...queensDepthRoutes,...longIslandDepthRoutes,...capitalDepthRoutes,...hudsonDepthRoutes].some(q=>q.id===r.id)),...baltimoreDepthRoutes.filter(r=>![...baseResearchRoutes,...usaIsraelRoutes,...brooklynDepthRoutes,...queensDepthRoutes,...longIslandDepthRoutes,...capitalDepthRoutes,...hudsonDepthRoutes,...njDepthRoutes].some(q=>q.id===r.id)),...dcDepthRoutes.filter(r=>![...baseResearchRoutes,...usaIsraelRoutes,...brooklynDepthRoutes,...queensDepthRoutes,...longIslandDepthRoutes,...capitalDepthRoutes,...hudsonDepthRoutes,...njDepthRoutes,...baltimoreDepthRoutes].some(q=>q.id===r.id))];
export const researchPlaces=[...previousResearchPlaces,...[...usaOvernightPlaces,...israelOvernightPlaces,...franceOvernightPlaces,...israelNorthNegevPlaces,...usaAtlantaOrlandoPlaces].filter(p=>!previousResearchPlaces.some(q=>q.id===p.id)).map(p=>overnightPhotos[p.id]?{...p,photos:[overnightPhotos[p.id]]}:p)].map(withVisitorInfoReview).map(withReviewedPlacePhoto);
export const researchRoutes=[...previousResearchRoutes,...[...usaOvernightRoutes,...israelOvernightRoutes].filter(p=>!previousResearchRoutes.some(q=>q.id===p.id))];
const researchOrientation={...baseResearchOrientation,France:{...baseResearchOrientation.France,cities:[...baseResearchOrientation.France.cities,...franceOvernightOrientationCities]},Vietnam:vietnamOrientation,...usaIsraelOrientation,'United States':{...usaIsraelOrientation['United States'],cities:[...usaIsraelOrientation['United States'].cities,...brooklynOrientationCities,...queensOrientationCities,...longIslandOrientationCities,...capitalOrientationCities,...hudsonOrientationCities,...njOrientationCities,...baltimoreOrientationCities,...dcOrientationCities,...usaOvernightOrientationCities,...usaAtlantaOrlandoOrientationCities]},Israel:{...usaIsraelOrientation.Israel,cities:[...usaIsraelOrientation.Israel.cities,...israelOvernightOrientationCities]}};

const key=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const countryKey=s=>({uk:'england','united kingdom':'england',london:'england','czech republic':'czechia',uae:'united arab emirates'}[key(s)]||key(s));
const inactiveRecord=r=>(r.tags||[]).some(t=>/temporarily-closed|permanently-closed|merged-service/.test(t));
const valid=p=>Number.isFinite(p?.lat)&&Number.isFinite(p?.lng)&&p.coordinateSource&&p.address;
const url=u=>{try{const p=new URL(u);return p.protocol==='https:'&&!p.username&&!p.password}catch{return false}};
function similar(a,b){
 if(key(a.name)!==key(b.name))return false;
 if(a.city&&b.city&&key(a.city)!==key(b.city))return false;
 if(valid(a)&&valid(b)&&Math.hypot(a.lat-b.lat,a.lng-b.lng)>.02)return false;
 return true;
}
function category(r){
 if(r.type==='jewish')return 'jewish';if(r.type==='food')return 'food';if(r.type==='hotel')return 'hotel';
 const s=key(r.subtype);
 if(/hike|trail|park|garden|wildlife|waterfall|beach|nature|lake|mountain|outdoor|safari/.test(s))return 'nature';
 if(/museum|heritage|history|historic|religious|synagogue|architecture|castle|palace/.test(s))return 'heritage';
 if(/kayak|diving|surf|adventure|climb|boat/.test(s))return 'adventure';
 if(/craft|art|gallery|workshop/.test(s))return 'culture';
 return 'sights';
}
// Only project fields that the reviewed catalog actually supplies; never invent missing visitor facts.
export function researchPracticalFacts(r){
 const p=r.practical||{},k=r.kosher||{},out={};
 if(r.visitorInfoReview)out.visitorInfo={hoursUrl:r.visitorInfoReview.hoursUrl,admissionUrl:r.visitorInfoReview.admissionUrl,hoursChecked:r.visitorInfoReview.hoursChecked||'',admissionChecked:r.visitorInfoReview.admissionChecked||''};
 for(const key of ['booking','reservation','reservationUrl','ticket','accessibility','logistics','transport','season','walkToChabadMinutes','walkToChabadMeters','menuUrl']){
  const value=p[key];if(typeof value==='string'&&value.trim()||typeof value==='number'&&Number.isFinite(value)&&value>=0)out[key]=value;
 }
 for(const [key,v] of Object.entries({foodType:k.type,foodService:k.service,supervision:k.supervision,foodReservationUrl:k.reservationUrl}))if(typeof v==='string'&&v.trim())out[key]=v;
 return out;
}
function factSet(r){
 const p=r.practical||{},price=p.price;
 return {description:r.description,category:category(r),place:r.address||r.city,duration:typeof p.duration==='string'?p.duration:'',price:typeof price==='string'?price:'',priceType:typeof price==='string'&&price?(p.priceType||'Published or source-attributed; confirm current rate'):'',hours:typeof p.hours==='string'?p.hours:'',source:r.officialUrl,checked:r.checked||'',...((Object.keys(researchPracticalFacts(r)).length)?{practical:researchPracticalFacts(r)}:{})};
}
function mergeReviewedFacts(existing,r){
 const incoming=factSet(r),prior=existing||{};
 return {...incoming,...Object.fromEntries(Object.entries(prior).filter(([k,v])=>k!=='practical'&&v!==null&&v!==undefined&&v!=='')),practical:{...(incoming.practical||{}),...(prior.practical||{})}};
}
function actualPhoto(r){const p=r.photos?.find(p=>p.localUrl&&p.credit);return p?{photo:p.localUrl,photoAlt:p.photoAlt||r.name,credit:p.credit}:{};}
function common(r){
 return {name:r.name,city:r.city,address:r.address||'',note:r.description,source:r.officialUrl,website:r.officialUrl,checked:r.checked,
 ...(valid(r)?{lat:r.lat,lng:r.lng,coordinateSource:r.coordinateSource}:{}),researchId:r.id,...actualPhoto(r),researchSources:r.sources,travelerTips:r.travelerTips||[],tags:r.tags||[],mapsUrl:r.mapsUrl||'',activityFacts:factSet(r),...(r.type==='jewish'?{communityId:r.id}:{})};
}
const replaceObsoletePublicSource=(target,r)=>{
 const stale=u=>!u||/bookasher|hamsanomads\.com\/guides\/|koshertravelinfo\.com|viator\.com\/[^/]+-tours\//i.test(u);
 if(url(r.officialUrl)&&(stale(target.source)||target.source===target.website)){target.source=r.officialUrl;if('website' in target)target.website=r.officialUrl;}
 if(stale(target.website)&&'website' in target)target.website=r.officialUrl;
 if(valid(r)&&(!valid(target)||!target.coordinateSource)){target.lat=r.lat;target.lng=r.lng;target.address=r.address;target.coordinateSource=r.coordinateSource;if(r.mapsUrl)target.mapsUrl=r.mapsUrl;}
};
const addIfMissing=(target,patch)=>{for(const [k,v] of Object.entries(patch))if(v!==''&&v!==null&&v!==undefined&&(target[k]==null||target[k]===''||(Array.isArray(target[k])&&!target[k].length)))target[k]=v;return target};
const canonicalCountry=s=>countryKey(s)==='england'?'England':countryKey(s)==='czechia'?'Czech Republic':s;
function foodDiet(r){const t=key(r.kosher?.type||'');return t==='vegan'?'vegan':t==='vegetarian'?'vegetarian':'kosher';}
export function projectResearchGuides(guides,details){
 const refs={};
 const england=guides.find(g=>g.id==='england');if(england)england.title='England';

 const newGuides=[
  ['bahamas','Bahamas','Nassau · New Providence','https://www.bahamas.com/'],
  ['barbados','Barbados','Bridgetown · west coast','https://www.visitbarbados.org/'],
  ['jamaica','Jamaica','Kingston · Montego Bay','https://www.visitjamaica.com/'],
  ['dominican-republic','Dominican Republic','Santo Domingo · Punta Cana · north coast','https://www.godominicanrepublic.com/'],
  ['puerto-rico','Puerto Rico','San Juan · Isla Verde · rain forest','https://www.discoverpuertorico.com/'],
  ['new-zealand','New Zealand','Auckland · Rotorua · Queenstown','https://www.newzealand.com/int/','Oceania','Explore Auckland’s Jewish community, geothermal landscapes and South Island adventures. Arrange food and Shabbos in advance.'],
  ['scotland','Scotland','Edinburgh · Glasgow · Highlands','https://www.visitscotland.com/','Europe','Jewish communities in Edinburgh and Glasgow offer city anchors before touring historic castles and the Highlands.'],
  ['united-states','United States','New York City · Philadelphia · Boston · New Jersey','https://www.visittheusa.com/','Americas','Explore Jewish heritage, living communities, culture and verified kosher travel resources across the United States.'],
  ['israel','Israel','Jerusalem · Tel Aviv · Jaffa','https://israel.travel/','Asia','Explore Jewish history, living Jewish heritage and cultural experiences, with practical kosher and Shabbos travel planning.']
 ];
 for(const [id,title,topics,url,region='Americas',summary='Explore the public places and Jewish-travel options in this guide.'] of newGuides)if(researchPlaces.some(r=>r.country===title)&&!guides.some(g=>countryKey(g.title)===countryKey(title)))guides.push({id,title,region,topics,summary,url,photo:['new-zealand','scotland','united-states','israel'].includes(id)?researchPlaces.find(r=>r.country===title&&r.photos?.some(p=>p.localUrl&&p.credit))?.photos.find(p=>p.localUrl&&p.credit)?.localUrl||'':''});
 for(const g of guides.filter(g=>['united-states','israel'].includes(g.id))){
  const cover=researchPlaces.find(p=>p.country===g.title&&p.photos?.some(ph=>ph.localUrl===g.photo&&ph.credit))?.photos.find(ph=>ph.localUrl===g.photo);
  if(cover)g.photoCredit=cover.credit;
 }
 for(const r of researchPlaces.filter(r=>(r.type==='activity'||r.type==='jewish')&&!inactiveRecord(r))){
  const g=guides.find(g=>countryKey(g.title)===countryKey(r.country));if(!g)continue;
  const d=details[g.id]??={photos:[],stops:[],practical:[]};d.stops??=[];
  const patch={...common(r),catalogKey:r.id,category:category(r)};
  let index=d.stops.findIndex(p=>p.catalogKey===r.id||p.communityId===r.id||similar(p,r));
  if(index<0){index=d.stops.length;d.stops.push({...patch,researchAdded:true});}
  else {
    let row=d.stops[index];replaceObsoletePublicSource(row,r);addIfMissing(row,patch);
    row.researchId=r.id;row.researchSources=r.sources;row.travelerTips=r.travelerTips||[];row.activityFacts=mergeReviewedFacts(row.activityFacts,r);
  }
  refs[r.id]=guidePlaceRef(g.id,d.stops[index],index);
 }
 for(const [country,info] of Object.entries(researchOrientation||{})){
  const g=guides.find(g=>countryKey(g.title)===countryKey(country));if(!g||!info||typeof info!=='object')continue;
  const d=details[g.id]??={photos:[],stops:[],practical:[]};d.practical??=[];
  if(info.overview&&!d.practical.some(x=>x.title==='Jewish travel orientation'))d.practical.push({title:'Jewish travel orientation',note:info.overview,source:(info.directories||[]).find(url)||''});
  for(const c of (info.cities||[])){if(c.city&&c.note&&!d.practical.some(x=>x.title===c.city+' · Jewish travel'))d.practical.push({title:c.city+' · Jewish travel',note:c.note,source:(c.sources||[]).find(url)||(info.directories||[]).find(url)||''});}
 }
 return refs;
}
export function projectResearchFood(foodPlaces){
 const refs={};
 for(const sourceRecord of researchPlaces.filter(r=>(r.type==='food'||r.type==='jewish'&&r.includeFoodService===true&&r.kosher)&&!inactiveRecord(r))){
  const r=sourceRecord.type==='jewish'?{...sourceRecord,type:'food',description:sourceRecord.foodDescription||sourceRecord.description,officialUrl:sourceRecord.foodOfficialUrl||sourceRecord.officialUrl}:sourceRecord;
  const k=r.kosher||{},diet=foodDiet(r);
  const patch={id:'food:'+r.id,country:canonicalCountry(r.country),city:r.city,name:r.name,diet,service:k.service||r.subtype||'Food',address:r.address||'',note:[r.description,k.supervision&&'Supervision: '+k.supervision].filter(Boolean).join(' '),source:r.officialUrl,checked:r.checked,certificationSource:r.sources.find(s=>/certif|supervision/.test(s.kind+' '+s.claim.toLowerCase()))?.url||r.officialUrl,...(valid(r)?{lat:r.lat,lng:r.lng,coordinateSource:r.coordinateSource}:{}),...actualPhoto(r),researchId:r.id,researchSources:r.sources,travelerTips:r.travelerTips||[],tags:r.tags||[],mapsUrl:r.mapsUrl||'',activityFacts:factSet(r)};
  const found=foodPlaces.find(p=>p.id===patch.id||countryKey(p.country)===countryKey(r.country)&&similar(p,r));
  if(found){replaceObsoletePublicSource(found,r);addIfMissing(found,patch);found.researchId=r.id;found.travelerTips=r.travelerTips||[];found.activityFacts=mergeReviewedFacts(found.activityFacts,r);refs[r.id]=found.id;}
  else{foodPlaces.push({...patch,researchAdded:true});refs[r.id]=patch.id;}
 }
 for(const r of researchPlaces.filter(r=>r.type==='food'&&r.canonicalId&&(r.tags||[]).includes('merged-service')))if(refs[r.canonicalId])refs[r.id]=refs[r.canonicalId];
 return refs;
}
export function projectResearchCommunities(rows){
 for(const r of researchPlaces.filter(r=>!inactiveRecord(r)&&(r.type==='jewish'&&r.shabbos||r.type==='food'&&r.kosher&&foodDiet(r)==='kosher'))){
  const c=r.shabbos||{},k=r.kosher||{};
  const existing=rows.find(p=>p.id===r.id||countryKey(p.country)===countryKey(r.country)&&[p.name,...(p.aliases||[])].some(n=>key(n)===key(r.name)));
  const patch={id:r.id,name:r.name,country:canonicalCountry(r.country),aliases:[r.name],address:r.address||'',website:r.officialUrl,food:k.service||'',shabbos:c.details||'',book:c.reservationUrl||'',foodReservation:k.reservationUrl||'',checked:r.checked,researchId:r.id};
  if(existing){addIfMissing(existing,patch);if(!existing.aliases?.includes(r.name))existing.aliases=[...(existing.aliases||[]),r.name];}else rows.push(patch);
 }
}
const routeWeekdays=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export function preferredRouteWeekday(days=[]){
 const starts=new Set();
 for(const [i,d] of days.entries()){
  const explicit=routeWeekdays.findIndex(w=>String(d.weekday||'').toLowerCase()===w.toLowerCase()||String(d.weekday||'').toLowerCase()===w.slice(0,3).toLowerCase());
  const beginning=String(d.note||d.title||'').match(/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Shabbos|Shabbat)\b/i)?.[1];
  const noteDay=beginning?(/^shabb/i.test(beginning)?6:routeWeekdays.findIndex(w=>w.toLowerCase()===beginning.toLowerCase())):-1;
  const actual=explicit>=0?explicit:d.shabbosRest===true?6:noteDay;
  if(actual>=0)starts.add((actual-i%7+7)%7);
 }
 return starts.size===1?routeWeekdays[[...starts][0]]:'';
}
function dateAt(i){const d=new Date(Date.UTC(2000,0,3+i));return d.toISOString().slice(0,10)}
// Suggested rhythm is editorial planning, not a claim about reservation times or opening hours.
// Jewish visitor facilities are resources: no generic Chabad sightseeing or assumed weekday minyan.
export function chabadStopPurpose(stop,day={}){
 if(stop.category!=='jewish'||!/\b(?:chabad|jabad|lubavitch)\b/i.test([stop.name,stop.researchSubtype].join(' '))||/museum|heritage|historic|exhibition|guided visit/i.test(stop.researchSubtype||''))return null;
 const context=[day.weekday,day.title,day.note,day.notes].filter(Boolean).join(' '),shabbos=/^(sat|saturday|shabbos|shabbat)$/i.test(day.weekday||'')||day.shabbosRest===true||/^\s*(?:sat(?:urday)?|shabbos|shabbat)\b/i.test(day.note||day.title||'');
 const explicitMeals=/\b(?:collect|pickup|pick up|stock up|stock-up|takeout|takeaway|buy|purchase|eat|dine)\b/i.test(context)&&/food|meal|kosher|provision|lunch|dinner|breakfast|takeout|takeaway/i.test(context)&&/food|meal|restaurant|catering|kiddush|takeaway/i.test(stop.description||'');
 if(shabbos)return {communityPurpose:'Shabbos davening / meals by arrangement',resourceOnly:false};
 if(explicitMeals)return {communityPurpose:'Kosher food pickup / meal arrangements',resourceOnly:false};
 if(/\b(?:minyan|davening|prayers?|services)\b/i.test(context)&&!/(?:confirm|arrange|reserve|check|inquire)/i.test(context))return {communityPurpose:'Davening / minyan',resourceOnly:false};
 return {communityPurpose:/\b(?:fri|friday|shabbos|shabbat)\b/i.test(context)?'Shabbos arrangements · contact ahead':'Jewish travel arrangements · contact ahead',resourceOnly:true};
}
function routeDayRhythm(day,rows){
 const note=key(day.note||day.notes),isShabbos=/^(sat|saturday|shabbos|shabbat)$/.test(key(day.weekday))||day.shabbosRest===true;
 const arrival=/\b(arrival|arrive|settle)\b/.test(note),departure=/\bdeparture\b/.test(note),fullDay=/\bfull day\b|\bday trip\b/.test(note);
 const hasMorning=/\bmorning\b|\bgo early\b/.test(note),hasEvening=/\bevening\b|\bnight\b/.test(note),hasAfternoon=/\bafternoon\b/.test(note);
 const stores=/grocery|groceries|butcher|bakery|food shop|delivery|cater/;
 const dine=/restaurant|cafe|dining/;
 return rows.map((r,i)=>{
  const subtype=key(r.researchSubtype),isFood=r.category==='food',grocery=isFood&&stores.test(subtype),restaurant=isFood&&dine.test(subtype)&&!grocery;
  const chabad=chabadStopPurpose(r,day);if(chabad){const {researchSubtype,...stop}=r;return {...stop,...chabad};}
  let suggestedPeriod='',mealType='';
  if(isShabbos){if(/shabbos meals|shabbat meals|shabbos lunch|shabbat lunch/.test(note)&&r.category==='jewish')mealType='Shabbos meals';}
  else if(grocery){mealType='Kosher food stop';suggestedPeriod=arrival?'After arrival':i===0?'Morning':i===rows.length-1?'Afternoon':'';}
  else if(restaurant){
   mealType=arrival&&i===rows.length-1?'Dinner':rows.length>1&&i===rows.length-1?'Dinner':i>0?'Lunch':'Meal stop';
   suggestedPeriod=mealType==='Dinner'?'Evening':mealType==='Lunch'?'Midday':'';
  }else if(departure&&rows.length===1){suggestedPeriod=hasMorning?'Morning':'';}
  else if(fullDay&&rows.length===1){suggestedPeriod='Full day';}
  else if(arrival&&rows.length===1){suggestedPeriod='After arrival';}
  else if(hasMorning&&i===0){suggestedPeriod='Morning';}
  else if(hasAfternoon&&rows.length===1){suggestedPeriod='Afternoon';}
  else if(hasEvening&&rows.length===1&&!/before evening|return before evening/.test(note)){suggestedPeriod='Evening';}
  else if(rows.length>1){suggestedPeriod=i===0?'Morning':i===rows.length-1?'Afternoon':'Midday';}
  else if(!arrival&&!departure){suggestedPeriod='Daytime';}
  // A Shabbos meal is never added as an invented booking; actual route notes still show arrangements.
  const {researchSubtype,...stop}=r;return {...stop,...(suggestedPeriod?{suggestedPeriod}:{}),...(mealType?{mealType}:{})};
 });
}
export function projectResearchRoutes(guideRefs,foodRefs,guides,details={},foodPlaces=[]){
 const placeById=new Map(researchPlaces.map(r=>[r.id,r])),existing=new Map(),out=[];
 for(const g of guides)for(const [i,row] of (details[g.id]?.stops||[]).entries()){
  if(row.researchAdded)continue;const ref='guide:'+g.id+':'+i,p={...row,id:ref,type:row.category==='jewish'?'jewish':'activity',subtype:row.category,description:row.note,officialUrl:row.website||row.source,country:g.title,source:row.source};
  existing.set(ref,{p,ref});if(row.catalogKey)existing.set(row.catalogKey,{p,ref});
 }
 for(const row of foodPlaces.filter(r=>!r.researchAdded)){const p={...row,type:'food',subtype:row.service,description:row.note,officialUrl:row.source,kosher:{type:row.diet}};existing.set(row.id,{p,ref:row.id});}
 for(const r of researchRoutes){
  const dates={},dayMeta={};let good=true;
  for(const [i,d] of (r.days||[]).entries()){
   const date=dateAt(i);dates[date]=[];
   for(const [j,id] of (d.placeIds||[]).entries()){
    const prior=existing.get(id),p=placeById.get(id)||prior?.p,catalogRef=guideRefs[id]||foodRefs[id]||prior?.ref;if(!p||!catalogRef){good=false;continue}
    const tripStop={id:r.id+'-'+i+'-'+j,catalogRef,name:p.name,country:canonicalCountry(p.country),city:p.city,category:category(p),researchSubtype:p.subtype||p.service||"",description:p.description,address:p.address||'',source:p.officialUrl,website:p.officialUrl,mapsUrl:p.mapsUrl||'',activityFacts:mergeReviewedFacts(p.activityFacts,p),checked:p.checked||'',researchSources:p.sources||p.researchSources||[],travelerTips:p.travelerTips||[],...(p.photo?{photo:p.photo,photoAlt:p.photoAlt||p.name,credit:p.credit}:actualPhoto(p)),...(valid(p)?{lat:p.lat,lng:p.lng,coordinateSource:p.coordinateSource,...(p.coordinateCredit?{coordinateCredit:p.coordinateCredit}:{})}:{}),...((p.type==='food')?{diet:foodDiet(p)}:{})};
    dates[date].push(tripStop);
   }
   const rhythm=routeDayRhythm(d,dates[date]),visitStops=rhythm.filter(s=>!s.resourceOnly),canMoveToNotes=visitStops.some(valid);
   const contactOnly=canMoveToNotes?rhythm.filter(s=>s.resourceOnly):[];
   dates[date]=canMoveToNotes?visitStops:rhythm;
   const chabadNote=contactOnly.length?'Contact ahead (not a scheduled visit): '+contactOnly.map(s=>s.name+' — '+s.communityPurpose.replace(' · contact ahead','')).join('; ')+'.':'';
   dayMeta[date]={...((d.shabbosRest===true||/^(sat|saturday|shabbos|shabbat)$/i.test(String(d.weekday||'')))?{shabbos:true}:{}),base:d.city||r.country,title:d.title||d.city||'Day plan',description:[d.note,chabadNote,d.transport&&d.transport!=='None'?'Getting around: '+d.transport:'',d.overnight&&d.overnight!=='Departure'?'Overnight: '+d.overnight:''].filter(Boolean).join(' · '),foodPlanNote:i===0?[r.foodPlan,r.shabbosPlan].filter(Boolean).join(' '):''};
  }
  if(!good||!Object.keys(dates).length)continue;
  const g=guides.find(x=>countryKey(x.title)===countryKey(r.country));if(!g)continue;
  const cover=Object.values(dates).flat().find(s=>s.photo&&s.credit);
  out.push({...(cover?{photo:cover.photo,photoCredit:cover.credit}:{}),id:'hamsa-route-'+r.id,title:r.title,country:canonicalCountry(r.country),kind:'suggested-route',suggestedRoute:true,preferredStartWeekday:preferredRouteWeekday(r.days),author:{name:'Hamsa Nomads'},subtitle:r.cardBlurb||r.audience,cardBlurb:r.cardBlurb||r.overview||r.description||'',intro:r.overview||r.description||'',days:dates,dayMeta,source:g.url,tips:[r.foodPlan,r.shabbosPlan].filter(Boolean),routeSourceIds:r.sources||[]});
 }
 return out;
}

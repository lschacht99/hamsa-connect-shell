import {guidePlaceRef} from './place-index.js?v=20261228-research';
// Adapted from existing planner day-map/trip-map: known coordinates only, same-day adjacent segments.
export function mappedStops(stops){
  return stops.map((stop,index)=>({...stop,index})).filter(stop=>
    typeof stop.lat==='number'&&Number.isFinite(stop.lat)&&Math.abs(stop.lat)<=90&&
    typeof stop.lng==='number'&&Number.isFinite(stop.lng)&&Math.abs(stop.lng)<=180);
}

// Existing guide records are canonical for exact-name, same-country matches.
const validCoord=r=>mappedStops([r]).length===1;
const normalizePlace=name=>String(name||'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
export function matchGuideStop(stops,name){
 const matching=stops.map((stop,index)=>({stop,index})).filter(({stop})=>normalizePlace(stop.name)===normalizePlace(name)&&validCoord(stop));
 return matching.length===1?matching[0]:null;
}
export function enrichGuideStops(trip,guideId,stops=[]){
 for(const rows of Object.values(trip.days||{})) for(const row of rows){
  if(String(row.catalogRef||'').startsWith('food:'))continue;
  const match=matchGuideStop(stops,row.name);
  if(!match)continue;
  // Preserve itinerary-specific content and pre-existing coordinates that disagree.
  if(validCoord(row)&&(row.lat!==match.stop.lat||row.lng!==match.stop.lng))continue;
  Object.assign(row,{lat:match.stop.lat,lng:match.stop.lng,guidePlaceId:guidePlaceRef(guideId,match.stop,match.index)});
 }
 return trip;
}
export function routeLegs(t,stops=[]){
 const legs=[];
 for(const [i,date] of Object.keys(t.days||{}).sort().entries()){
  const base=t.dayMeta?.[date]?.base||(t.mapMode==='planner'?t.country||'Unassigned destination':'Day '+(i+1)),prev=legs.at(-1);
  if(prev&&normalizePlace(prev.base)===normalizePlace(base)){prev.dates.push(date);prev.lastDay=i+1;continue}
  legs.push({base,dates:[date],firstDay:i+1,lastDay:i+1,index:legs.length});
 }
 for(const l of legs){
  const match=matchGuideStop(stops,l.base);
  const all=l.dates.flatMap(d=>t.days[d]||[]);
  const exact=all.find(r=>normalizePlace(r.name)===normalizePlace(l.base)&&validCoord(r));
  // No asserted city centroid: use the earliest recorded stop as a labeled proxy if no base pin exists.
  const explicit=t.mapMode==='planner'?l.dates.map(d=>t.dayMeta?.[d]).find(validCoord):null;
  const point=explicit||match?.stop||exact||all.find(validCoord);
  if(point){l.lat=point.lat;l.lng=point.lng;l.anchorName=point.name||l.base;l.anchorKind=explicit||match||exact?'base':'recorded stop';}
 }
 // A later visit to the same normalized base can reuse an already recorded anchor from this very trip.
 // Do not transfer coordinates from another country or use a nearby but different destination.
 const anchors=new Map();for(const l of legs){if(validCoord(l)&&!anchors.has(normalizePlace(l.base)))anchors.set(normalizePlace(l.base),l);}
 for(const l of legs){if(validCoord(l))continue;const a=anchors.get(normalizePlace(l.base));if(a)Object.assign(l,{lat:a.lat,lng:a.lng,anchorName:a.anchorName,anchorKind:a.anchorKind,anchorReused:true});}
 return legs;
}
export function readerMapTrip(t,stops=[],overview=null){
 return {...t,mapMode:'reader',overview,routeLegs:routeLegs(t,stops)};
}
const dayPalette=['#315f85','#9a4b3c','#3b785c','#82569b','#9b721d','#257d83','#a04970','#566c36','#5a61a2','#a36035','#31739a','#7f4f64','#44604f','#885a26'];
export const mapDayColor=day=>dayPalette[(Math.max(1,Number(day)||1)-1)%dayPalette.length];
const plannerStayPins=(t,selected,offset)=>t.mapMode==='planner'?(t.stays||[]).filter(s=>validCoord(s)&&(s.suggested!==true||s.locationStatus==='mapped')&&(selected==='all'||s.checkin<=selected&&s.checkout>=selected)).map((s,i)=>({...s,stayPin:true,category:'hotel',index:offset+i,number:0,date:selected==='all'?s.checkin:selected})):[]; 
export function mapModel(t,selected='all'){
 if((t.mapMode==='reader'||t.mapMode==='planner')&&selected==='all'){
  const destinationOverview=t.mapMode==='planner',legs=t.routeLegs||routeLegs(t),points=mappedStops(legs.map(l=>({...l,name:l.base,number:l.index+1,dayNumber:l.firstDay,date:l.dates[0],legKey:'leg-'+l.index})));
  const segments=[];let last=null;for(const leg of legs){const p=points.find(x=>x.index===leg.index);if(last&&p)segments.push([last,p]);last=p||null;}
  const rows=Object.values(t.days||{}).flat();
  const missingLegs=legs.length-points.length;points.push(...plannerStayPins(t,selected,legs.length));return {points,segments,missing:rows.filter(r=>!validCoord(r)).length,missingLegs,overview:t.overview||null,routeOverview:true,destinationOverview,legs};
 }
 const dates=Object.keys(t.days||{}).sort(),all=dates.flatMap((date,i)=>(t.days[date]||[]).map((stop,stopIndex)=>({...stop,date,dayNumber:i+1,stopIndex})));
 const leg=t.mapMode==='reader'&&selected.startsWith('leg-')?t.routeLegs[Number(selected.slice(4))]:null,dayLeg=t.mapMode==='reader'&&selected!=='all'?t.routeLegs.find(l=>l.dates.includes(selected)):null;
 const rows=selected==='all'?all:leg?all.filter(x=>leg.dates.includes(x.date)):all.filter(x=>x.date===selected),offset=selected==='all'?0:all.filter(x=>x.date<(leg?.dates[0]||selected)).length;
 const planner=t.mapMode==='planner',mappedAll=planner?mappedStops(all):[];const points=mappedStops(rows).map(p=>({...p,number:planner?mappedAll.findIndex(x=>x.date===p.date&&x.stopIndex===p.stopIndex)+1:offset+p.index+1,...(planner?{color:mapDayColor(p.dayNumber)}:{})})),segments=[],byIndex=new Map(points.map(p=>[p.index,p]));let previous=null;
 rows.forEach((r,i)=>{const point=byIndex.get(i);if(t.mapMode!=='discovery'&&point&&previous&&previous.date===r.date)segments.push([previous,point]);previous=point||null});
 const missing=rows.length-points.length;points.push(...plannerStayPins(t,selected,rows.length));return {points,segments,activityAtlas:!!t.activityAtlas,unsequenced:t.mapMode==='discovery',countryClusters:!!t.countryClusters,missing,unmapped:rows.filter(r=>!validCoord(r)),overview:(leg||dayLeg)&&validCoord(leg||dayLeg)?{center:[(leg||dayLeg).lat,(leg||dayLeg).lng],zoom:10}:t.overview||null};
}
let libraryPromise;
function leafletLibrary(){if(window.L)return Promise.resolve(window.L);if(!libraryPromise)libraryPromise=new Promise((resolve,reject)=>{
 const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';css.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';css.crossOrigin='anonymous';document.head.append(css);
 const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';script.crossOrigin='anonymous';let timer=setTimeout(()=>reject(Error('Map service unavailable')),5000);script.onload=()=>{clearTimeout(timer);window.L?resolve(window.L):reject(Error('Map unavailable'))};script.onerror=()=>{clearTimeout(timer);reject(Error('Map library unavailable'))};document.head.append(script);
 }).catch(error=>{libraryPromise=null;throw error});return libraryPromise;}

// Symbols supplement color so the same markers are distinguishable without color vision.
const markerIcons={
 hotel:{color:'#466c78',path:'<path d="M3 18V7m18 11V9M3 15h18M3 10h6v5m0-3h9a3 3 0 0 1 3 3"/>'},
 food:{color:'#b26b35',path:'<path d="M5 3v7m3-7v7m3-7v7M5 10c0 4 6 4 6 0M8 13v8M18 11v10 M18 3c-5 0-5 8 0 8s5-8 0-8Z"/>'},
 nature:{color:'#47835b',path:'<path d="M12 3 5 12h3l-4 5h16l-4-5h3Zm0 14v4"/>'},
 water:{color:'#397fa6',path:'<path d="M3 9c3-3 5 3 8 0s5 3 10 0M3 15c3-3 5 3 8 0s5 3 10 0"/>'},
 heritage:{color:'#846c9c',path:'<path d="m3 8 9-5 9 5H3Zm2 3h14M7 11v7m5-7v7m5-7v7M3 21h18"/>'},
 jewish:{color:'#386b9a',path:'<path d="m12 3 9 15H3Zm0 18L3 6h18Z"/>'},
 anchor:{color:'#344b61',path:'<circle cx="12" cy="12" r="7"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>'},
 activity:{color:'#526e83',path:'<circle cx="12" cy="12" r="8"/><path d="m15 9-2 4-4 2 2-4Z"/>'}
};
export function mapPinCategory(p,model){if(p.stayPin)return 'hotel';if(model.countryClusters)return '';if(p.foodPin)return 'food';if(!model.unsequenced&&!model.activityAtlas)return '';if(p.anchor)return 'anchor';const raw=String(p.category||'').toLowerCase(),name=String(p.name||'').toLowerCase();if(raw==='hotel')return 'hotel';if(/jewish|chabad|synagogue/.test(raw+' '+name))return 'jewish';if(/beach|snorkel|dive|river|lake|boat|island|waterfall|water sport|marine/.test(name))return 'water';if(/nature|outdoor|wildlife|park|hik(?:e|ing)|mountain|forest|garden|trail|\btrack\b|cave|geothermal|sanctuary/.test(raw+' '+name))return 'nature';if(/heritage|history|museum|culture|temple|palace|monument|fort|cathedral|ruin/.test(raw+' '+name))return 'heritage';return 'activity';}
function applyMapPinVisual(pin,p,model){const kind=mapPinCategory(p,model),icon=markerIcons[kind];if(icon){pin.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon.path+'</svg>';pin.style.background=model.foodMap&&p.foodPin&&p.color?p.color:icon.color;pin.classList.add('category-map-glyph');}else if(p.color)pin.style.background=p.color;return kind;}
export function displayMapPoints(model){
 if(!model.routeOverview)return model.points;
 const groups=new Map();for(const p of model.points){const key=p.lat+'|'+p.lng+(p.stayPin?'|stay|'+p.id:'');const group=groups.get(key)||[];group.push(p);groups.set(key,group);}
 return [...groups.values()].map(group=>group.length===1?group[0]:{...group[0],number:group.map(p=>p.number).join('/'),name:group.map(p=>p.name+' (leg '+p.number+')').join(' · '),groupedLegs:group});
}
async function mountRasterMap(host,model,onStop,current,onTileError,viewport=null,onTileLoad=()=>{}){
 let map;
 try{
  const L=await leafletLibrary();if(!current()||!host.isConnected)return null;
  map=L.map(host,{scrollWheelZoom:false,zoomControl:true,attributionControl:host.dataset.attributionExternal!=='true'});map.attributionControl?.setPrefix(false);
  const roads=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'});
  const terrain=model.atlas?L.tileLayer('https://tiles.openfreemap.org/natural_earth/ne2sr/{z}/{x}/{y}.png',{maxZoom:19,maxNativeZoom:6,attribution:'<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://www.naturalearthdata.com/">Natural Earth</a>'}):null;
  let loaded=false,errors=0,terrainFailed=false;const listen=tiles=>{tiles.on('tileload',()=>{if(!loaded&&current())onTileLoad();loaded=true});tiles.on('tileerror',()=>{if(!loaded&&++errors>=4&&current()){if(tiles===terrain&&!terrainFailed){terrainFailed=true;errors=0;chooseBase()}else onTileError()}});};listen(roads);if(terrain)listen(terrain);
  let activeBase=null;
  function chooseBase(){const next=terrain&&!terrainFailed&&map.getZoom()<8?terrain:roads;if(activeBase===next)return;if(activeBase)map.removeLayer(activeBase);next.addTo(map);activeBase=next;host.dataset.basemap=next===terrain?'terrain':'streets';}
  if(model.atlas)map.on('zoomend',chooseBase);else{roads.addTo(map);activeBase=roads;host.dataset.basemap='streets'}
  for(const s of model.overviewSegments||[]){const line=s.map(p=>[p.lat,p.lng]);L.polyline(line,{color:'#fff',weight:6,opacity:.85,interactive:false}).addTo(map);L.polyline(line,{color:'#244b65',weight:3,dashArray:'8 6',opacity:.92,interactive:false}).addTo(map);}
  for(const s of model.segments){const line=s.map(p=>[p.lat,p.lng]);if(model.routeOverview)L.polyline(line,{color:'#fff',weight:7,opacity:.93,interactive:false}).addTo(map);L.polyline(line,{color:model.destinationOverview?'#245d86':s[0]?.color||'#1d3d55',weight:model.routeOverview?4:3,dashArray:model.destinationOverview?null:model.routeOverview?'9 6':'5 7',opacity:model.routeOverview ? .96 : .75,interactive:false}).addTo(map);}
  for(const p of displayMapPoints(model)){const pin=document.createElement('span');pin.textContent=(model.activityAtlas||model.unsequenced)?(model.countryClusters?String(p.count):'•'):String(p.number);const kind=applyMapPinVisual(pin,p,model);const marker=L.marker([p.lat,p.lng],{title:p.name,alt:p.name,icon:L.divIcon({className:'hn-map-marker'+((model.activityAtlas||model.unsequenced)?(model.countryClusters?' discovery-country-pin':' discovery-activity-pin'):'')+(p.groupedLegs?' hn-map-marker-group':'')+(kind?' category-map-marker map-category-'+kind:''),html:pin,iconSize:[p.groupedLegs?44:28,28],iconAnchor:[p.groupedLegs?22:14,14]})}).addTo(map);const label=document.createElement('span');label.textContent=(model.activityAtlas||model.unsequenced)?p.name+(model.countryClusters?' · '+p.count+' activities':''):model.destinationOverview?p.groupedLegs?p.groupedLegs[0].name:p.name:p.number+'. '+p.name;marker.bindTooltip(label,model.destinationOverview?{direction:'right',offset:[11,0],permanent:true,className:'atlas-city-label'}:{direction:'top'});marker.on('click',()=>onStop(p));}
  const fit=()=>{const ll=model.points.map(p=>[p.lat,p.lng]);if(model.countryClusters&&ll.length>1)map.fitBounds(ll,{padding:[30,30],maxZoom:3});else if(model.countryClusters&&ll.length)map.setView(ll[0],3);else if(model.atlas&&ll.length>1)map.fitBounds(ll,{padding:[46,46],maxZoom:6});else if(model.atlas&&model.overview?.bounds)map.fitBounds([...model.overview.bounds,...ll],{padding:[18,18],maxZoom:6});else if(model.atlas&&ll.length)map.setView(ll[0],5);else if(model.routeOverview&&ll.length)map.fitBounds(ll,{paddingTopLeft:[38,38],paddingBottomRight:[90,38],maxZoom:model.destinationOverview?6:7});else if(ll.length===1)map.setView(ll[0],14);else if(ll.length)map.fitBounds(ll,{padding:[24,24],maxZoom:15});else if(model.overview?.bounds)map.fitBounds(model.overview.bounds,{padding:[24,24],maxZoom:12});else if(model.overview?.center)map.setView(model.overview.center,model.overview.zoom||5);};if(viewport&&Array.isArray(viewport.center)&&Number.isFinite(viewport.zoom))map.setView(viewport.center,viewport.zoom);else fit();if(model.atlas)chooseBase();return {remove(){map.remove()},fit,focus(p){map.setView([p.lat,p.lng],14)},resize(){const c=map.getCenter(),z=map.getZoom();map.invalidateSize({pan:false,animate:false});map.setView(c,z,{animate:false})},view(){const c=map.getCenter();return {center:[c.lat,c.lng],zoom:map.getZoom()}}};
 }catch(e){if(map)try{map.remove()}catch{}return null;}
}

// A localized open vector basemap keeps the review shell independent of paid APIs.
// Select the device language where the tile data contains translated names.
export function localizeMapStyle(style,language='en'){
 const lang=String(language).toLowerCase().split(/[-_]/)[0].replace(/[^a-z]/g,'')||'en';
 const label=['coalesce',['get','name:'+lang],['get','name_'+lang],['get','name_en'],['get','name:latin'],['get','name']];
 for(const l of style.layers||[]){const field=l.layout?.['text-field'];if(l.type==='symbol'&&field&&JSON.stringify(field).includes('"name'))l.layout['text-field']=label;}
 return style;
}
export function softenOverviewStyle(style){
 for(const l of style.layers||[]){
  if(l.id==='natural_earth')l.layout={...l.layout,visibility:'none'};
  if(l.id==='background')l.paint={...l.paint,'background-color':'#f5f3ea'};
  if(l.id==='water')l.paint={...l.paint,'fill-color':'#d9e9f0'};
  if(l.id==='boundary_2')l.paint={...l.paint,'line-color':'#9da9a9','line-width':1};
  if(['transportation','transportation_name','poi','aerodrome_label'].includes(l['source-layer'])||/^(waterway|label_state|label_town|label_other|label_village)/.test(l.id))l.minzoom=Math.max(l.minzoom||0,9);
  if(l['source-layer']==='place'&&l.type==='symbol')l.paint={...l.paint,'text-color':'#72848a','text-halo-color':'#f8faf7','text-halo-width':1};
 }
 return style;
}
let vectorLibrary;
function loadVectorLibrary(){
 if(window.maplibregl)return Promise.resolve(window.maplibregl);
 if(!vectorLibrary)vectorLibrary=new Promise((resolve,reject)=>{
  const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';document.head.append(css);
  const tag=document.createElement('script');tag.src='https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';const timer=setTimeout(()=>reject(Error('Vector maps not available')),7000);tag.onload=()=>{clearTimeout(timer);window.maplibregl?resolve(window.maplibregl):reject(Error('Vector maps unavailable'))};tag.onerror=()=>{clearTimeout(timer);reject(Error('Vector library failed'))};document.head.append(tag);
 }).catch(e=>{vectorLibrary=null;throw e});return vectorLibrary;
}
async function mountLocalizedMap(host,model,onStop,current,onTileError,viewport,onTileLoad){
 let map;
 try{
  const ml=await loadVectorLibrary();if(!current()||!host.isConnected||(typeof ml.supported==='function'&&!ml.supported()))return null;
  const response=await fetch('https://tiles.openfreemap.org/styles/liberty',{signal:AbortSignal.timeout(7000)});
  if(!response.ok)throw Error('Vector style unavailable');
  const style=localizeMapStyle(await response.json(),navigator.language||'en');if(model.destinationOverview)softenOverviewStyle(style);if(!current()||!host.isConnected)return null;
  map=new ml.Map({container:host,style,center:[0,0],zoom:1,scrollZoom:false,attributionControl:false});
  map.addControl(new ml.NavigationControl({showCompass:false}),'top-left');
  if(host.dataset.attributionExternal!=='true')map.addControl(new ml.AttributionControl({compact:false}),'bottom-right');
  const fit=()=>{const ll=model.points.map(p=>[p.lng,p.lat]);if(ll.length===1)map.jumpTo({center:ll[0],zoom:model.countryClusters?3:model.destinationOverview?7:14});else if(ll.length){const b=new ml.LngLatBounds();ll.forEach(p=>b.extend(p));map.fitBounds(b,{padding:model.destinationOverview?{top:38,bottom:38,left:38,right:91}:32,maxZoom:model.countryClusters?3:model.destinationOverview?6:model.routeOverview?7:15,duration:0})}else if(model.overview?.bounds){const b=model.overview.bounds;map.fitBounds([[b[0][1],b[0][0]],[b[1][1],b[1][0]]],{padding:24,maxZoom:12,duration:0})}else if(model.overview?.center)map.jumpTo({center:[model.overview.center[1],model.overview.center[0]],zoom:model.overview.zoom||5});};
  if(viewport?.center&&Number.isFinite(viewport.zoom))map.jumpTo({center:[viewport.center[1],viewport.center[0]],zoom:viewport.zoom});else fit();
  for(const p of displayMapPoints(model)){const pin=document.createElement('button');pin.className='hn-map-marker vector-map-marker';pin.type='button';pin.textContent=(model.activityAtlas||model.unsequenced)?(model.countryClusters?String(p.count):'•'):p.number;const kind=applyMapPinVisual(pin,p,model);if(kind)pin.classList.add('category-map-marker','map-category-'+kind);if(model.activityAtlas||model.unsequenced)pin.classList.add(model.countryClusters?'discovery-country-pin':'discovery-activity-pin');pin.title=p.name+(model.countryClusters?' · '+p.count+' activities':'');pin.setAttribute('aria-label',pin.title);if(model.destinationOverview){pin.classList.add('destination-map-marker');const label=document.createElement('em');label.className='destination-map-label';label.textContent=p.groupedLegs?p.groupedLegs[0].name:p.name;pin.append(label);}pin.addEventListener('click',e=>{e.stopPropagation();onStop(p)});new ml.Marker({element:pin,anchor:'center'}).setLngLat([p.lng,p.lat]).addTo(map);}
  map.once('load',()=>{if(!current())return;if(model.segments.length){map.addSource('hamsa-route',{type:'geojson',data:{type:'FeatureCollection',features:model.segments.map(s=>({type:'Feature',geometry:{type:'LineString',coordinates:s.map(p=>[p.lng,p.lat])},properties:{color:model.destinationOverview?'#245d86':s[0]?.color||'#1d3d55'}}))}});map.addLayer({id:'hamsa-route-line',type:'line',source:'hamsa-route',paint:{'line-color':['get','color'],'line-width':model.routeOverview?4:3,...(model.destinationOverview?{}:{'line-dasharray':[2,2]})}})}});
  let loaded=false;map.on('sourcedata',e=>{if(e.sourceId==='openmaptiles'&&e.isSourceLoaded&&!loaded&&current()){loaded=true;host.dataset.mapLanguage=(navigator.language||'en');onTileLoad();}});
  map.on('error',()=>{if(!loaded&&current())onTileError()});
  return {remove(){map.remove()},fit,focus(p){map.jumpTo({center:[p.lng,p.lat],zoom:14})},resize(){const c=map.getCenter(),z=map.getZoom();map.resize();map.jumpTo({center:c,zoom:z})},view(){const c=map.getCenter();return {center:[c.lat,c.lng],zoom:map.getZoom()}}};
 }catch(e){if(map)try{map.remove()}catch{}return null;}
}

export async function mountRealMap(host,model,onStop,current,onTileError,viewport=null,onTileLoad=()=>{}){if(model.destinationOverview)host.classList.add('destination-overview-map');const result=await mountLocalizedMap(host,model,onStop,current,onTileError,viewport,onTileLoad);if(result)return result;if(!current()||!host.isConnected)return null;return mountRasterMap(host,model,onStop,current,onTileError,viewport,onTileLoad);}

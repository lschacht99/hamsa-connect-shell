// Adapted from existing planner day-map/trip-map: known coordinates only, same-day adjacent segments.
export function mappedStops(stops){
  return stops.map((stop,index)=>({...stop,index})).filter(stop=>
    typeof stop.lat==='number'&&Number.isFinite(stop.lat)&&Math.abs(stop.lat)<=90&&
    typeof stop.lng==='number'&&Number.isFinite(stop.lng)&&Math.abs(stop.lng)<=180);
}

export function mapModel(t,selected='all'){
 const dates=Object.keys(t.days||{}).sort(),all=dates.flatMap((date,i)=>(t.days[date]||[]).map((stop,stopIndex)=>({...stop,date,dayNumber:i+1,stopIndex})));
 const rows=selected==='all'?all:all.filter(x=>x.date===selected),offset=selected==='all'?0:all.filter(x=>x.date<selected).length;
 const points=mappedStops(rows).map(p=>({...p,number:offset+p.index+1})),segments=[],byIndex=new Map(points.map(p=>[p.index,p]));let previous=null;
 rows.forEach((r,i)=>{const point=byIndex.get(i);if(t.mapMode!=='discovery'&&point&&previous&&previous.date===r.date)segments.push([previous,point]);previous=point||null});
 return {points,segments,missing:rows.length-points.length,overview:t.overview||null};
}
let libraryPromise;
function leafletLibrary(){if(window.L)return Promise.resolve(window.L);if(!libraryPromise)libraryPromise=new Promise((resolve,reject)=>{
 const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';css.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';css.crossOrigin='anonymous';document.head.append(css);
 const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';script.crossOrigin='anonymous';let timer=setTimeout(()=>reject(Error('Map service unavailable')),5000);script.onload=()=>{clearTimeout(timer);window.L?resolve(window.L):reject(Error('Map unavailable'))};script.onerror=()=>{clearTimeout(timer);reject(Error('Map library unavailable'))};document.head.append(script);
 }).catch(error=>{libraryPromise=null;throw error});return libraryPromise;}
export async function mountRealMap(host,model,onStop,current,onTileError,viewport=null,onTileLoad=()=>{}){
 let map;
 try{
  const L=await leafletLibrary();if(!current()||!host.isConnected)return null;
  map=L.map(host,{scrollWheelZoom:false,zoomControl:true,attributionControl:true});
  const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'});let loaded=false,errors=0;tiles.on('tileload',()=>{if(!loaded&&current())onTileLoad();loaded=true});tiles.on('tileerror',()=>{if(!loaded&&++errors>=4&&current())onTileError();});tiles.addTo(map);
  for(const s of model.segments)L.polyline(s.map(p=>[p.lat,p.lng]),{color:'#1d3d55',weight:3,dashArray:'5 7',opacity:.75,interactive:false}).addTo(map);
  for(const p of model.points){const pin=document.createElement('span');pin.textContent=String(p.number);const marker=L.marker([p.lat,p.lng],{title:p.name,alt:p.name,icon:L.divIcon({className:'hn-map-marker',html:pin,iconSize:[28,28],iconAnchor:[14,14]})}).addTo(map);const label=document.createElement('span');label.textContent=p.number+'. '+p.name;marker.bindTooltip(label,{direction:'top'});marker.on('click',()=>onStop(p));}
  const fit=()=>{const ll=model.points.map(p=>[p.lat,p.lng]);if(ll.length===1)map.setView(ll[0],14);else if(ll.length)map.fitBounds(ll,{padding:[24,24],maxZoom:15});else if(model.overview?.bounds)map.fitBounds(model.overview.bounds,{padding:[24,24],maxZoom:12});else if(model.overview?.center)map.setView(model.overview.center,model.overview.zoom||5);};if(viewport&&Array.isArray(viewport.center)&&Number.isFinite(viewport.zoom))map.setView(viewport.center,viewport.zoom);else fit();return {remove(){map.remove()},fit,view(){const c=map.getCenter();return {center:[c.lat,c.lng],zoom:map.getZoom()}}};
 }catch(e){if(map)try{map.remove()}catch{}return null;}
}

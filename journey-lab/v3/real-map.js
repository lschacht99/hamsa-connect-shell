/* OpenFreeMap vector backdrop for the editorial journey. Unavailable maps leave
   the local illustrated fallback visible. MapLibre is the open-source renderer;
   map data and attribution are from OpenFreeMap/OpenMapTiles/OpenStreetMap. */
(function(){
'use strict';
const ML_VERSION='4.7.1';
const LIB='https://unpkg.com/maplibre-gl@'+ML_VERSION+'/dist/maplibre-gl.js';
const CSS='https://unpkg.com/maplibre-gl@'+ML_VERSION+'/dist/maplibre-gl.css';
const STYLE='https://tiles.openfreemap.org/styles/liberty';
let map=null,host=null,ready=false,loading=null,generation=0,latestCamera=null,latestCurrent=0,activeMemories=[],lastDay=-1,lastKind='',lastCamera=null,libPromise=null,observer=null,attribution=null,renderer='',rasterRoutes=[],leafletPromise=null;
const noop=()=>{};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const toLL=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)?[96+p.x/100,22-p.y/100]:null;
const valid=ll=>Array.isArray(ll)&&Number.isFinite(ll[0])&&Number.isFinite(ll[1])&&Math.abs(ll[0])<=180&&Math.abs(ll[1])<=85;
const toPoint=ll=>({x:(ll[0]-96)*100,y:(22-ll[1])*100});
function library(){
 if(window.maplibregl)return Promise.resolve(window.maplibregl);
 if(libPromise)return libPromise;
 libPromise=new Promise((resolve,reject)=>{
  if(!document.querySelector('link[data-journey-maplibre]')){let css=document.createElement('link');css.rel='stylesheet';css.href=CSS;css.dataset.journeyMaplibre='';document.head.append(css)}
  const script=document.createElement('script');script.src=LIB;script.async=true;let timer=setTimeout(()=>{script.remove();reject(Error('MapLibre unavailable'))},8000);
  script.onload=()=>{clearTimeout(timer);window.maplibregl?resolve(window.maplibregl):reject(Error('MapLibre not loaded'))};script.onerror=()=>{clearTimeout(timer);script.remove();reject(Error('MapLibre failed to load'))};document.head.append(script)
 }).catch(e=>{libPromise=null;throw e});return libPromise;
}
function leafletLibrary(){
 if(window.L)return Promise.resolve(window.L);if(leafletPromise)return leafletPromise;
 leafletPromise=new Promise((resolve,reject)=>{
  if(!document.querySelector('link[data-journey-leaflet]')){let css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';css.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';css.crossOrigin='anonymous';css.dataset.journeyLeaflet='';document.head.append(css)}
  let script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';script.crossOrigin='anonymous';script.async=true;
  let timer=setTimeout(()=>{script.remove();reject(Error('Leaflet unavailable'))},7500);
  script.onload=()=>{clearTimeout(timer);window.L?resolve(window.L):reject(Error('Leaflet not loaded'))};script.onerror=()=>{clearTimeout(timer);script.remove();reject(Error('Leaflet failed to load'))};document.head.append(script)
 }).catch(e=>{leafletPromise=null;throw e});return leafletPromise;
}
function quietStyle(style){
 const lang='en',field=['coalesce',['get','name:'+lang],['get','name_'+lang],['get','name_en'],['get','name:latin'],['get','name']];
 for(const layer of style.layers||[]){
  const id=layer.id||'',src=layer['source-layer']||'',type=layer.type;
  let paint=layer.paint||(layer.paint={}),layout=layer.layout||(layer.layout={});
  if(id==='background')paint['background-color']='#edf0e6';
  if(id==='natural_earth')paint['raster-opacity']=['interpolate',['linear'],['zoom'],0,.42,5,.21,8,0];
  if(id==='water')paint['fill-color']='#c6dfe1';
  if(src==='waterway'&&type==='line')paint['line-color']='#a5cdd0';
  if(id==='park')Object.assign(paint,{'fill-color':'#cddfca','fill-opacity':.62,'fill-outline-color':'#bfd5bd'});
  if(id==='park_outline')paint['line-color']='#cfddc8';
  if(id==='landcover_wood')Object.assign(paint,{'fill-color':'#c4d9c1','fill-opacity':.58});
  if(id==='landcover_grass')Object.assign(paint,{'fill-color':'#d1e2cb','fill-opacity':.48});
  if(id==='landcover_sand')paint['fill-color']='#e8e3ce';
  if(id==='landuse_residential')paint['fill-color']=['interpolate',['linear'],['zoom'],9,'#e6e9e2',12,'#e9ece4'];
  if(/landuse_(hospital|school|cemetery|pitch|track)/.test(id))paint['fill-color']='#e2e7da';
  if(src==='transportation'&&type==='line'){
   if(id.includes('casing'))paint['line-color']='#d0d6cb';
   else if(/rail/.test(id))paint['line-color']='#b3bcb1';
   else if(/motorway|trunk_primary/.test(id))paint['line-color']='#faf6e5';
   else paint['line-color']='#fafbf3';
  }
  if(id==='building')Object.assign(paint,{'fill-color':'#dde2d8','fill-outline-color':'#d5ddd2'});
  if(id==='building-3d')layout.visibility='none';
  if(src==='boundary'&&type==='line')paint['line-color']=id==='boundary_2'?'#9bad9e':'#b2c0b3';
  if(type==='symbol'){
   if(layout['text-field']&&JSON.stringify(layout['text-field']).includes('"name'))layout['text-field']=field;
   if(['poi','transportation_name','aerodrome_label'].includes(src))layout.visibility='none';
   if(src==='place'){
    Object.assign(paint,{'text-color':'#4c6c66','text-halo-color':'rgba(248,251,242,.94)','text-halo-width':1.15});
    if(/label_(other|village|town|state)/.test(id))layer.minzoom=Math.max(layer.minzoom||0,/label_state/.test(id)?7:10);
    if(/label_(country|city)/.test(id))paint['text-color']='#3d605b';
   }
   if(src==='water_name'||src==='waterway')Object.assign(paint,{'text-color':'#638e8d','text-halo-color':'rgba(244,249,244,.92)','text-halo-width':1});
  }
 }
 // The style uses absolute HTTPS URLs. Keep source, sprites and glyphs untouched.
 return style;
}
function routeData(chapters,memories,coordinates){
 const daily=[],transfers=[];
 const points=Array.isArray(memories)?memories:[];
 for(const c of chapters||[]){
  const list=Array.isArray(c.stops)?c.stops:(c.arrival?[c.arrival]:[]);
  // The caller may define any number of catalog stops. Skip missing coordinates
  // without drawing a fabricated point or a line through an unknown stop.
  let prev=null;for(const s of list){
   let p=coordinates&&coordinates[s.name];if(!valid(p)){let m=points.find(x=>x.kind==='stop'&&x.day===c.day&&x.name===s.name);p=toLL(m&&m.p)}
   if(!valid(p)){prev=null;continue}
   if(prev){daily.push({type:'Feature',geometry:{type:'LineString',coordinates:[prev,p]},properties:{day:+c.day,color:c.color||'#6b9387'}})}
   prev=p;
  }
 }
 // Connect the same geographic start/end points as the editorial vehicle animation.
 // Match the V3 cubic arc in geographic scene coordinates so the vehicle sits on it.
 for(const m of points.filter(x=>x.kind==='transfer')){
  const a=m.from,b=m.to;if(!valid(toLL(a))||!valid(toLL(b)))continue;
  const dx=b.x-a.x,dy=b.y-a.y,bend=m.c?.transport==='plane'?.28:.07;
  const q={x:a.x+dx*.33-dy*bend,y:a.y+dy*.33+dx*bend},r={x:a.x+dx*.67-dy*bend,y:a.y+dy*.67+dx*bend};
  const arc=Array.from({length:91},(_,i)=>{const t=i/90,u=1-t;return toLL({x:u*u*u*a.x+3*u*u*t*q.x+3*u*t*t*r.x+t*t*t*b.x,y:u*u*u*a.y+3*u*u*t*q.y+3*u*t*t*r.y+t*t*t*b.y})});
  transfers.push({type:'Feature',geometry:{type:'LineString',coordinates:arc},properties:{day:+m.day,color:m.c?.color||'#6b9387',mode:m.c?.transport||'travel'}});
 }
 return {daily:{type:'FeatureCollection',features:daily},transfers:{type:'FeatureCollection',features:transfers}};
}
function insertRoutes(data){
 map.addSource('journey-daily',{type:'geojson',data:data.daily});
 map.addSource('journey-transfer',{type:'geojson',data:data.transfers});
 const rounded={'line-cap':'round','line-join':'round'};
 map.addLayer({id:'journey-transfer-halo',type:'line',source:'journey-transfer',maxzoom:10.1,layout:rounded,paint:{'line-color':'#fcfff6','line-width':7.2,'line-opacity':.86}});
 map.addLayer({id:'journey-transfer-line',type:'line',source:'journey-transfer',maxzoom:10.1,layout:rounded,paint:{'line-color':['get','color'],'line-width':3.6,'line-opacity':.9,'line-dasharray':[1.2,2.2]}});
 map.addLayer({id:'journey-daily-halo',type:'line',source:'journey-daily',minzoom:9,layout:rounded,paint:{'line-color':'#fffff8','line-width':6.5,'line-opacity':.9}});
 map.addLayer({id:'journey-daily-line',type:'line',source:'journey-daily',minzoom:9,layout:rounded,paint:{'line-color':['get','color'],'line-width':3.2,'line-opacity':.9,'line-dasharray':[1.15,2.1]}});
}
function activeStyle(current){
 if(!map||!ready)return;
 const m=typeof current==='number'?activeMemories[current]:current;
 const day=Number(m?.day??0),kind=m?.kind||'',detail=(latestCamera?.h||100)<125;
 const key=kind+(renderer==='raster'?'|'+detail:'');
 if(day===lastDay&&key===lastKind)return;lastDay=day;lastKind=key;
 if(renderer==='raster'){
  for(const r of rasterRoutes){let show=r.transfer?!detail:detail,active=day===r.day;
   r.line.setStyle({opacity:show?(active?.96:.24):0,weight:active?(r.transfer?3.6:3.5):2.1});
   r.halo.setStyle({opacity:show?(active?.93:.19):0,weight:active?6.7:5});
  }
  return;
 }
 const selected=['==',['get','day'],day];
 try{
  map.setPaintProperty('journey-daily-line','line-opacity',['case',selected,.96,.24]);
  map.setPaintProperty('journey-daily-line','line-width',['case',selected,3.5,2.1]);
  map.setPaintProperty('journey-daily-halo','line-opacity',['case',selected,.93,.19]);
  map.setPaintProperty('journey-transfer-line','line-opacity',['case',selected,.96,.35]);
  map.setPaintProperty('journey-transfer-line','line-width',['case',selected,3.6,2.2]);
  map.setPaintProperty('journey-transfer-halo','line-opacity',['case',selected,.94,.25]);
 }catch(_){}
}
function mercY(lat){let r=clamp(lat,-85.0511,85.0511)*Math.PI/180;return (1-Math.log(Math.tan(Math.PI/4+r/2))/Math.PI)/2}
function viewFor(camera,hPx){
 if(!camera||!Number.isFinite(camera.x)||!Number.isFinite(camera.y)||!(camera.h>0))return {center:[100.51,13.746],zoom:13};
 const center=toLL(camera);center[0]=clamp(center[0],-180,180);center[1]=clamp(center[1],-78,78);
 const half=camera.h/200,top=clamp(center[1]+half,-85,85),bottom=clamp(center[1]-half,-85,85);
 const dy=Math.max(1e-10,Math.abs(mercY(bottom)-mercY(top)));
 const zoom=clamp(Math.log2(Math.max(1,hPx)/(512*dy)),0,19);
 return {center,zoom,pitch:0,bearing:0};
}
function applyCamera(camera,force=false){
 if(!map||!camera||!host||!host.clientHeight)return;
 const next=viewFor(camera,host.clientHeight);
 if(!force&&lastCamera&&Math.abs(next.zoom-lastCamera.zoom)<.00005&&Math.abs(next.center[0]-lastCamera.center[0])<.0000007&&Math.abs(next.center[1]-lastCamera.center[1])<.0000007)return;
 lastCamera=next;try{if(renderer==='raster')map.setView([next.center[1],next.center[0]],clamp(next.zoom+1,0,19),{animate:false});else map.jumpTo(next)}catch(_){}
}
function sync(camera,current){latestCamera=camera;latestCurrent=current;if(map){applyCamera(camera);activeStyle(current)}}
function project(p){
 if(!ready||!map)return null;
 const ll=toLL(p);if(!valid(ll))return null;
 try{const r=renderer==='raster'?map.latLngToContainerPoint([ll[1],ll[0]]):map.project(ll);return {x:r.x,y:r.y}}catch(_){return null}
}
function attachAttribution(){
 attribution=document.createElement('div');attribution.className='journey-map-attribution';
 attribution.style.cssText='position:absolute;bottom:3px;right:5px;z-index:4;padding:2px 4px;background:rgba(249,252,244,.90);border-radius:2px;font:9px/1.25 system-ui,sans-serif;color:#526a63;white-space:normal;max-width:calc(100% - 10px);pointer-events:auto;text-align:right;';
 const entries=renderer==='raster'?[['© OpenStreetMap contributors','https://www.openstreetmap.org/copyright']]:[['OpenFreeMap','https://openfreemap.org/'],['OpenMapTiles','https://openmaptiles.org/'],['OpenStreetMap contributors','https://www.openstreetmap.org/copyright']];
 entries.forEach(([text,url],i)=>{if(i)attribution.append(document.createTextNode(' · © '));let a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='color:inherit;text-decoration:none;';a.textContent=text;attribution.append(a)});
 host.append(attribution);
}
function cleanup(){
 ready=false;lastCamera=null;lastDay=-1;lastKind='';if(observer){observer.disconnect();observer=null}if(attribution){attribution.remove();attribution=null}if(map){try{map.remove()}catch(_){}map=null}renderer='';rasterRoutes=[];if(host){host.style.opacity='0';host.dataset.realMapReady='false';delete host.dataset.realMapProvider}
}
function completeMap(camera,onReady){
 ready=true;host.style.opacity='1';host.dataset.realMapReady='true';host.dataset.realMapProvider=renderer;if(host.dataset.attributionExternal!=='true')attachAttribution();
 applyCamera(latestCamera||camera,true);activeStyle(latestCurrent);
 if('ResizeObserver'in window){observer=new ResizeObserver(()=>{if(!map)return;try{if(renderer==='raster')map.invalidateSize({pan:false,animate:false});else map.resize();applyCamera(latestCamera||camera,true)}catch(_){}});observer.observe(host)}
 try{onReady(true)}catch(_){}return true;
}
async function rasterFallback({gen,chapters,memories,coordinates,onReady}){
 const L=await leafletLibrary();if(gen!==generation||!host.isConnected)return false;
 const camera=latestCamera||{x:450.8,y:825.7,h:12.7},initial=viewFor(camera,host.clientHeight||innerHeight);
 renderer='raster';map=L.map(host,{zoomControl:false,attributionControl:false,dragging:false,scrollWheelZoom:false,doubleClickZoom:false,boxZoom:false,touchZoom:false,keyboard:false,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false,zoomSnap:0,zoomDelta:.25,maxZoom:19,worldCopyJump:false});
 map.setView([initial.center[1],initial.center[0]],clamp(initial.zoom+1,0,19),{animate:false});
 const tile=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,updateWhenIdle:true,updateWhenZooming:false,updateInterval:250,keepBuffer:2});
 const data=routeData(chapters,memories,coordinates);
 for(const [fc,transfer] of [[data.daily,false],[data.transfers,true]])for(const f of fc.features){
  const points=f.geometry.coordinates.map(ll=>[ll[1],ll[0]]),halo=L.polyline(points,{interactive:false,stroke:true,color:'#fffef6',weight:6.7,opacity:0,lineCap:'round',lineJoin:'round'}).addTo(map),line=L.polyline(points,{interactive:false,stroke:true,color:f.properties.color,weight:3.5,opacity:0,dashArray:transfer?'6 9':'3 7',lineCap:'round',lineJoin:'round'}).addTo(map);
  rasterRoutes.push({halo,line,day:f.properties.day,transfer});
 }
 await new Promise((resolve,reject)=>{let loaded=0,finished=false,timer=setTimeout(()=>finish(Error('OpenStreetMap tiles unavailable')),9500);
  function finish(e){if(finished)return;finished=true;clearTimeout(timer);e?reject(e):resolve()}
  tile.on('tileload',()=>loaded++);tile.once('load',()=>loaded?finish():finish(Error('Raster tiles failed')));
  tile.addTo(map)
 });
 if(gen!==generation)return false;
 const pane=host.querySelector('.leaflet-tile-pane');if(pane)pane.style.filter='saturate(.68) contrast(.94) brightness(1.04)';
 return completeMap(camera,onReady);
}
async function mount({host:target,chapters=[],memories=[],coordinates={},onReady=noop}={}){
 if(!target||!target.isConnected){onReady(false);return false}
 if(loading&&host===target)return loading;
 const gen=++generation;cleanup();host=target;activeMemories=memories;host.style.opacity='0';host.dataset.realMapReady='false';
 host.style.pointerEvents='none';host.style.transition='opacity 300ms ease';
 loading=(async()=>{
  try{
   const ml=await library();if(gen!==generation)return false;
   if(typeof ml.supported==='function'&&!ml.supported())throw Error('WebGL unavailable');
   const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),8500);
   let resp;try{resp=await fetch(STYLE,{signal:abort.signal,cache:'default'})}finally{clearTimeout(timer)}
   if(!resp.ok)throw Error('OpenFreeMap style unavailable');const style=quietStyle(await resp.json());
   if(gen!==generation||!host.isConnected)return false;
   const camera=latestCamera||{x:450.8,y:825.7,h:12.7},initial=viewFor(camera,host.clientHeight||innerHeight);
   renderer='vector';map=new ml.Map({container:host,style,center:initial.center,zoom:initial.zoom,interactive:false,attributionControl:false,pitch:0,bearing:0,renderWorldCopies:false,fadeDuration:120,preserveDrawingBuffer:false});
   const data=routeData(chapters,memories,coordinates);
   await new Promise((resolve,reject)=>{
    let done=false;let timer=setTimeout(()=>finish(Error('OpenFreeMap tiles not ready')),14000);
    function finish(err){if(done)return;done=true;clearTimeout(timer);err?reject(err):resolve()}
    map.once('load',()=>{if(done)return;try{if(gen!==generation){finish(Error('Map superseded'));return}insertRoutes(data);finish()}catch(e){finish(e)}})
   });
   if(gen!==generation)return false;
   return completeMap(camera,onReady);
  }catch(e){
   if(gen!==generation)return false;
   cleanup();try{return await rasterFallback({gen,chapters,memories,coordinates,onReady})}
   catch(rasterError){if(gen===generation){cleanup();try{onReady(false,rasterError)}catch(_){}}return false}
  }finally{if(gen===generation)loading=null}
 })();return loading;
}
window.JourneyRealMap={mount,sync,project,get ready(){return ready},get provider(){return ready?renderer:''},destroy(){++generation;cleanup();loading=null}};
})();

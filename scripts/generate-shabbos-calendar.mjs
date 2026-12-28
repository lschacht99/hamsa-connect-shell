// Generated calendar output only. No itinerary input, no private user data, no API requests.
// Run with TZ=UTC using build-time @hebcal/core and tz-lookup packages; see SHABBOS-CALENDAR.md.
import {calendar,Location,flags} from '@hebcal/core';
import tzlookup from 'tz-lookup';
import fs from 'node:fs';
import {researchPlaces} from '../research-catalog-data.js';
import {details,guides} from '../catalog-data.js';
import {foodPlaces} from '../food-catalog.js';
const from='2026-01-02', through='2030-12-27', week=7*864e5,startMs=Date.parse(from+'T00:00:00Z'),endMs=Date.parse(through+'T00:00:00Z'),weeks=1+Math.floor((endMs-startMs)/week);
const iso=d=>d.toISOString().slice(0,10);
const start=new Date(from+'T00:00:00Z'),end=new Date(endMs+864e5);
const groups=new Map();
const publicRecords=[...researchPlaces,...Object.entries(details).flatMap(([id,d])=>(d.stops||[]).map((r,i)=>({...r,country:guides.find(g=>g.id===id)?.title,id:r.researchId||'guide:'+id+':'+i}))),...foodPlaces];
for(const r of publicRecords){if(!Number.isFinite(r.lat)||!Number.isFinite(r.lng)||!r.coordinateSource||!r.country||!r.city||Math.abs(r.lat)>85||Math.abs(r.lng)>180)continue;const key=r.country+'|'+r.city;groups.set(key,[...(groups.get(key)||[]),r]);}
const builtins={'United States':['New York','Baltimore','Washington DC','Brooklyn','Philadelphia','Boston','Los Angeles','Miami','Chicago','Atlanta','Buffalo','San Diego','San Francisco','Dallas','Houston','Seattle','Denver','Portland','Las Vegas','Pittsburgh','Providence','Worcester','White Plains','Austin','Detroit','Cleveland','Columbus','Cincinnati','Livingston','Omaha','Saint Louis','Phoenix','Honolulu'],'Israel':['Jerusalem','Tel Aviv','Haifa','Ashdod','Beer Sheva','Eilat','Petach Tikvah','Tiberias'],'Canada':['Montreal','Toronto','Ottawa','Vancouver'],'England':['London'],'France':['Paris','Marseilles'],'Mexico':['Mexico City'],'Argentina':['Buenos Aires'],'Australia':['Sydney','Melbourne'],'Germany':['Berlin'],'South Africa':['Johannesburg'],'Panama':['Panama City'],'Colombia':['Bogota'],'Brazil':['Sao Paulo'],'Russia':['Moscow','Saint Petersburg'],'Hungary':['Budapest'],'Finland':['Helsinki'],'Bolivia':['La Paz'],'Ukraine':['Kiev']};
for(const [country,list] of Object.entries(builtins))for(const city of list)if(Location.lookup(city))groups.set(country+'|'+city,groups.get(country+'|'+city)||[]);
const median=xs=>xs.sort((a,b)=>a-b)[Math.floor(xs.length/2)];
const code='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';const enc=n=>Number.isInteger(n)&&n>=0&&n<1440?code[n>>6]+code[n&63]:'__';
const clock=s=>/^\d\d:\d\d$/.test(s||'')?Number(s.slice(0,2))*60+Number(s.slice(3)):null;
const ceremony=(city,il)=>il?(/jerusalem/i.test(city)?40:/^(haifa|zikhron ya'akov)$/i.test(city)?30:20):18;
const parsha=il=>{const out=Array(weeks).fill('');for(const e of calendar({start,end,il,sedrot:true,noHolidays:false,candlelighting:false})){
const d=e.getDate().greg(),i=Math.floor((d.getTime()-startMs)/week);if(i<0||i>=weeks||d.getUTCDay()!==6)continue;if(e.getFlags()&flags.PARSHA_HASHAVUA)out[i]=e.getDesc().replace(/^Parashat /,'');}return out;};
const cities=[];let index=0;
for(const [key,rows] of [...groups].sort(([a],[b])=>a.localeCompare(b))){const [country,city]=key.split('|'),il=country==='Israel',builtin=Location.lookup(city),builtinMatches=builtin&&(builtins[country]||[]).includes(city);
 let lat,lng,tz,source;
 if(builtinMatches){lat=builtin.latitude;lng=builtin.longitude;tz=builtin.getTzid();source='Hebcal public city lookup';}
 else if(rows.length){const ml=median(rows.map(r=>r.lat)),mg=median(rows.map(r=>r.lng)),r=rows.sort((a,b)=>Math.hypot(a.lat-ml,a.lng-mg)-Math.hypot(b.lat-ml,b.lng-mg))[0];lat=r.lat;lng=r.lng;source=r.id;try{tz=tzlookup(lat,lng)}catch{continue}}else continue;
 if(!tz)continue;
 const candleMinutes=ceremony(city,il),loc=new Location(lat,lng,il,tz,city,undefined,undefined,0),times=Array(weeks).fill('____');
 const events=calendar({start,end,location:loc,candlelighting:true,sedrot:false,noHolidays:false,il,candleLightingMins:candleMinutes,havdalahDeg:8.5,ashkenazi:false});
 // Only ordinary Shabbos Friday and Saturday events. On a consecutive Yom Tov, Hebcal may
 // omit ordinary Havdalah / label a different ceremony; do not make up a Saturday end.
 const rec=Array.from({length:weeks},()=>[null,null]);
 for(const e of events){const d=e.getDate().greg(),dow=d.getUTCDay(),i=Math.floor((d.getTime()-startMs)/week);if(i<0||i>=weeks)continue;const desc=e.getDesc(),v=clock(e.eventTimeStr);if(dow===5&&desc==='Candle lighting')rec[i][0]=v;if(dow===6&&desc==='Havdalah')rec[i][1]=v;}
 for(let i=0;i<weeks;i++)times[i]=enc(rec[i][0])+enc(rec[i][1]);
 cities.push([country,city,tz,+lat.toFixed(5),+lng.toFixed(5),source,candleMinutes,times.join('')]);
 if(!(++index%50))console.log('Generated',index,'of',groups.size);
}
const data={start:from,end:through,weeks,version:'@hebcal/core 6.17.2, tz-lookup 6.1.25',havdalahDeg:8.5,parsha:[parsha(false),parsha(true)],cities};
fs.writeFileSync(new URL('../shabbos-calendar-data.js',import.meta.url),'// Generated public city calendar facts; source and generation details in SHABBOS-CALENDAR.md.\nexport const shabbosCalendarData='+JSON.stringify(data)+';\n');
console.log('Generated',cities.length,'cities',weeks,'weeks');

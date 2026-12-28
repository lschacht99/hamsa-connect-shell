import {shabbosCalendarData} from './shabbos-calendar-data.js?v=20261228-shabbosCalendar';
const data=shabbosCalendarData;
// Public city and date lookup; no browser network requests, private coordinates, or device timezone.
const key=v=>String(v||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const countryKey=v=>({'us':'united states','usa':'united states','united states of america':'united states','uk':'england','united kingdom':'england','great britain':'england','czechia':'czech republic','uae':'united arab emirates'}[key(v)]||key(v));
const cityAliases={'new york city':'new york',nyc:'new york',manhattan:'new york',brooklyn:'new york',queens:'new york','staten island':'new york','the bronx':'new york','washington dc':'washington dc','washington d c':'washington dc','tel aviv yafo':'tel aviv','tel aviv jaffa':'tel aviv','saint petersburg':'saint petersburg','st petersburg':'saint petersburg',marseille:'marseilles','sao paulo':'sao paulo'};
const cityKey=v=>cityAliases[key(v)]||key(v);
const rows=data.cities.map(([country,city,tzid,lat,lng,source,candleMinutes,times])=>({country,city,tzid,lat,lng,source,candleMinutes,times}));
const byCity=new Map();
for(const r of rows){const k=cityKey(r.city);byCity.set(k,[...(byCity.get(k)||[]),r]);}
export const shabbosCalendarRange=Object.freeze({start:data.start,end:data.end,weeks:data.weeks});
export const SHABBOS_SOURCE='https://www.hebcal.com/home/94/how-accurate-are-candle-lighting-times';
export const SHABBOS_METHOD='https://www.hebcal.com/home/195/jewish-calendar-rest-api';
const startMs=Date.parse(data.start+'T00:00:00Z'),DAY=86400000;
const dateMs=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&new Date(d+'T00:00:00Z').toString()!=='Invalid Date'&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d?Date.parse(d+'T00:00:00Z'):NaN;
const iso=ms=>new Date(ms).toISOString().slice(0,10);
const validCountryList=(...v)=>[...new Set(v.flat(Infinity).filter(x=>typeof x==='string').flatMap(x=>x.split(/[,;]+/)).map(countryKey).filter(Boolean))];
export function publicShabbosCity(city,countries=[]){
 const names=byCity.get(cityKey(city))||[],wanted=validCountryList(countries),matches=wanted.length?names.filter(r=>wanted.includes(countryKey(r.country))):names;
 // A city must resolve to an actual named public city, not a country or a fuzzy guess.
 if(matches.length===1)return matches[0];
 // Duplicate spellings within a single country (e.g. São Paulo/Sao Paulo) have equivalent public locations.
 if(matches.length>1&&matches.every(r=>countryKey(r.country)===countryKey(matches[0].country)&&r.tzid===matches[0].tzid&&Math.hypot(r.lat-matches[0].lat,r.lng-matches[0].lng)<.2))return matches.find(r=>r.source==='Hebcal public city lookup')||matches[0];
 return null;
}
function actualCity(t,date){
 const meta=t.dayMeta?.[date]||{},dayCountries=validCountryList(meta.country,meta.destinationCountry,(t.days?.[date]||[]).map(r=>r.country));
 const countries=dayCountries.length===1?dayCountries:validCountryList(t.countries,t.country,dayCountries);
 const dayBase=publicShabbosCity(meta.base||meta.city,countries);
 const stays=(t.stays||[]).filter(s=>s.status==='staying'&&s.checkin<=date&&s.checkout>date&&s.city);
 const confirmed=stays.map(s=>publicShabbosCity(s.city,s.country?[s.country]:countries)).filter(Boolean);
 if(confirmed.length&&confirmed.some(r=>r.city!==confirmed[0].city||countryKey(r.country)!==countryKey(confirmed[0].country)))return null;
 // A confirmed overnight city is more relevant on Friday evening than a daytime outing.
 if(new Date(date+'T00:00:00Z').getUTCDay()===5&&confirmed.length)return confirmed[0];
 if(confirmed.length&&dayBase&&(confirmed[0].city!==dayBase.city||countryKey(confirmed[0].country)!==countryKey(dayBase.country)))return null;
 return dayBase||confirmed[0]||null;
}
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const minute=s=>{if(!s||s==='__'||s.length!==2)return null;const a=alphabet.indexOf(s[0]),b=alphabet.indexOf(s[1]),n=a*64+b;return a>=0&&b>=0&&n>=0&&n<1440?n:null;};
const clock=n=>{if(n===null)return '';const h=Math.floor(n/60);return (h%12||12)+':'+String(n%60).padStart(2,'0')+' '+(h>=12?'PM':'AM');};
export function shabbosForDay(t,date){
 const ms=dateMs(date);if(!t||t.suggestedRoute||t.jewish===false||!t.days||!Object.hasOwn(t.days,date)||!Number.isFinite(ms)||ms<startMs||ms>Date.parse(data.end+'T00:00:00Z')+DAY)return null;
 const day=new Date(ms).getUTCDay();if(day!==5&&day!==6)return null;
 // Existing observance setting is opt-in for published stories; private dated planners default on.
 if(['local-story','living-plan'].includes(t.kind)&&t.jewish!==true&&t.dayMeta?.[date]?.shabbos!==true)return null;
 const location=actualCity(t,date);if(!location)return null;
 const index=Math.floor((ms-startMs)/(7*DAY)),v=location.times.slice(index*4,index*4+4),friday=day===5,time=clock(minute(friday?v.slice(0,2):v.slice(2,4)));
 const parsha=friday?'':data.parsha[countryKey(location.country)==='israel'?1:0][index]||'';
 if(!time&&!parsha)return null;
 const title=friday?'Candle lighting':'Havdalah';
 const assumptions=location.candleMinutes+' min before sunset · Havdalah at 8.5° nightfall. Public city reference point; local customs may differ.';
 return {date,kind:friday?'candle':'havdalah',title,time,parsha,city:location.city,country:location.country,tzid:location.tzid,source:SHABBOS_SOURCE,assumptions,label:[time?title+' '+time:'',parsha?'Parashat '+parsha:''].filter(Boolean).join(' · ')};
}
export function shabbosDayMarkup(t,date,esc){
 const v=shabbosForDay(t,date);if(!v)return '';
 return '<details class="shabbos-calendar-note"><summary><span class="shabbos-calendar-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M7 20V11m10 9v-9M3 20h18M7 3s-3 4 0 6c3-2 0-6 0-6Zm10 0s-3 4 0 6c3-2 0-6 0-6Z"/></svg></span><span><b>'+esc(v.label)+'</b><small>'+esc(v.city+' · local time')+'</small></span></summary><p>'+esc(v.assumptions)+'<br>'+esc(v.tzid)+' · <a href="'+SHABBOS_SOURCE+'" target="_blank" rel="noopener noreferrer">Hebcal methodology ↗</a></p></details>';
}

import {verifiedCommunityLocations} from './verified-map-locations.js?v=20261228-research';
import {projectResearchFood} from './research-catalog.js?v=20261230-overnight-catalogDepth';
// Curated food catalog. Only exclusively vegan/vegetarian establishments or published kosher food services.
 // Provenance accompanies every listing; plant-based never implies kosher. Community records are reused.
import {communityRecords} from './community-records.js?v=20261230-overnight-catalogDepth';
import {foodSeed,foodCommunity} from './food-records.js?v=20261228-thailandFood';
import {foodCoordinates} from './food-coordinates.js?v=20261224-catalog2';
import {foodGoogleIds} from './food-google-ids.js?v=20261224-foodmap2';
export const foodKinds=['kosher','vegan','vegetarian'];
export const foodLabels={kosher:'Kosher',vegan:'Vegan',vegetarian:'Vegetarian'};
export const foodPlaces=[...foodSeed.filter(row=>!['la-luangprabang-chabad','th-bkk-broccoli','th-bkk-broccoli-river'].includes(row[0])).map(([id,country,city,name,diet,service,address,note,source,meta={}])=>({id:'food:'+id,country,city,name,diet,service,address,note,source,checked:meta.checked||'2026-12-24',...(meta.whatsapp?{whatsapp:meta.whatsapp}:{}),...(meta.certificationSource?{certificationSource:meta.certificationSource}:{}),...(Number.isFinite(meta.lat)&&Number.isFinite(meta.lng)&&meta.coordinateSource?{lat:meta.lat,lng:meta.lng,coordinateSource:meta.coordinateSource}:{})})),...communityRecords.filter(r=>foodCommunity[r.id]&&r.address).map(r=>({id:'food:'+r.id,communityId:r.id,country:r.country,city:foodCommunity[r.id][0],name:foodCommunity[r.id][2]||r.name,diet:'kosher',service:foodCommunity[r.id][1],address:r.address+', '+r.country,note:r.general.filter(x=>/meal|restaurant|food|market|grocery/i.test(x)).join(' · '),source:r.website,checked:r.checked,whatsapp:r.whatsapp||''}))].map(r=>{const c=foodCoordinates[r.id.slice(5)],g=foodGoogleIds[r.id];return {...r,...(c?{lat:c[0],lng:c[1],coordinateSource:'https://www.openstreetmap.org/'+(c[3]||'node')+'/'+c[2]}:{}),...(verifiedCommunityLocations[r.id.slice(5)]||{}),...(g?{googlePlaceId:g.placeId,googleIdSource:g.source}:{})};});
export function foodRows(country,city='',diet='all'){return foodPlaces.filter(r=>r.country.toLowerCase()===String(country||'').toLowerCase()&&(!city||r.city===city)&&(diet==='all'||r.diet===diet)).sort((a,b)=>a.city.localeCompare(b.city)||foodKinds.indexOf(a.diet)-foodKinds.indexOf(b.diet)||a.name.localeCompare(b.name));}
export function foodMapUrl(r){return r.mapsUrl||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r.name+', '+r.address)+(r.googlePlaceId?'&query_place_id='+encodeURIComponent(r.googlePlaceId):'');}
export function foodMapCsv(rows){const quote=x=>{let v=String(x??'');if(/^[=+@-]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"';};return [['Name','Address','City','Country','Category','Service','Kashrut','Notes','Source','Checked'],...rows.filter(r=>r.address&&foodKinds.includes(r.diet)).map(r=>[r.name,r.address,r.city,r.country,foodLabels[r.diet],r.service,r.diet==='kosher'?'Kosher service reported by community; confirm current supervision':'No kosher certification verified',r.note,r.source,r.checked])].map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';}
export function foodAsPlace(r){return {...r,category:'food',description:r.service+' · '+r.note,area:r.city};}
export function foodAsActivity(r){return {id:r.id,routeId:'food',stopId:r.id,title:r.name,country:r.country,city:r.city,place:r.city+', '+r.country,address:r.address,description:r.activityFacts?.description||foodAsPlace(r).description,category:'food',diet:r.diet,source:r.source,website:r.source,factSource:r.certificationSource||r.source,canonicalRef:r.id,lat:r.lat,lng:r.lng,photo:r.photo,photoAlt:r.photoAlt,credit:r.credit,travelerTips:r.travelerTips||[],researchSources:r.researchSources||[],practical:r.activityFacts?.practical||{},checked:r.checked||r.activityFacts?.checked||'',mapsUrl:r.mapsUrl||''};}

export function foodPreferenceKinds(value){return value==='all'?foodKinds:value==='kosher-vegan'?['kosher','vegan']:value==='vegan'?['vegan']:value==='vegetarian'?['vegan','vegetarian']:['kosher'];}
export function filterDayFood(rows,base,pref){const allowed=foodPreferenceKinds(pref),key=String(base||'').toLowerCase().trim();return rows.filter(r=>allowed.includes(r.diet)).sort((a,b)=>Number(!!key&&key.includes(b.city.toLowerCase()))-Number(!!key&&key.includes(a.city.toLowerCase()))||a.city.localeCompare(b.city)||foodKinds.indexOf(a.diet)-foodKinds.indexOf(b.diet));}
export function localDayFood(rows,base,pref){const key=String(base||'').toLowerCase().trim();return key?filterDayFood(rows,base,pref).filter(r=>key.includes(r.city.toLowerCase())):[];}
export function insertTimedMeal(rows,stop){const next=[...rows];const index=stop.time?next.findIndex(r=>/^\d\d:\d\d$/.test(r.time||'')&&r.time>stop.time):-1;next.splice(index>=0?index:next.length,0,stop);return next;}

export function foodDistanceKm(a,b){if(![a?.lat,a?.lng,b?.lat,b?.lng].every(Number.isFinite))return null;const d=Math.PI/180,x=(b.lat-a.lat)*d,y=(b.lng-a.lng)*d;return 6371*2*Math.asin(Math.min(1,Math.sqrt(Math.sin(x/2)**2+Math.cos(a.lat*d)*Math.cos(b.lat*d)*Math.sin(y/2)**2)));}
export function nearbyFood(rows,anchor){return rows.map(r=>({...r,distanceKm:foodDistanceKm(r,anchor)})).sort((a,b)=>(a.distanceKm??Infinity)-(b.distanceKm??Infinity)||Number(b.id===anchor?.id)-Number(a.id===anchor?.id)||a.city.localeCompare(b.city));}
export function foodShortlists(rows){if(!rows.length||rows.some(r=>!r.googlePlaceId))return [];const ids=[...new Set(rows.map(r=>r.googlePlaceId))],out=[];for(let i=0;i<ids.length;i+=20)out.push({count:Math.min(20,ids.length-i),url:'https://www.google.com/maps/@?api=1&map_action=shortlist&place_ids='+ids.slice(i,i+20).map(encodeURIComponent).join(',')});return out;}
export function foodProposal(fields,makeId,date){const name=String(fields.name||'').trim().slice(0,160),country=String(fields.country||'').trim(),city=String(fields.city||'').trim().slice(0,80),address=String(fields.address||'').trim().slice(0,220),source=String(fields.source||'').trim().slice(0,500),diet=fields.diet,note=String(fields.note||'').trim().slice(0,600);if(!name||!country||!city||!address||!source||!/^https:\/\//i.test(source)||!foodKinds.includes(diet))throw Error('Please enter a name, city, address, category and a public HTTPS source.');return {id:makeId(),name,country,city,address,source,diet,note,status:'pending-review',submittedAt:date};}

// Editorial meal stops are recommendations, not a claim that the authors ate there. Only named kosher sources become navigable stops.
const editorialMeals={
  "thailand-bangkok-north": [
    [
      "th-bkk-ohr",
      "Dinner",
      99,
      ""
    ],
    [
      "th-bkk-ohr",
      "Lunch",
      1,
      ""
    ],
    [
      "th-bkk-ohr",
      "Dinner",
      99,
      "Pick up a packed meal for tomorrow’s Ayutthaya trip when you dine."
    ],
    [
      "th-bkk-ohr",
      "Dinner",
      99,
      "Packed lunch from Bangkok for Ayutthaya; dinner after returning to Bangkok."
    ],
    [
      "",
      "Packed lunch",
      0,
      "Take food from Bangkok for Kanchanaburi; arrange the pickup before departure."
    ],
    [
      "chabad-th-chiangmai",
      "Dinner",
      99,
      "Carry food for the northbound journey; dine after settling in Chiang Mai."
    ],
    [
      "chabad-th-chiangmai",
      "Lunch",
      1,
      ""
    ],
    [
      "chabad-th-chiangmai",
      "Dinner",
      99,
      "Order packed food in advance for Doi Suthep; have dinner back in Chiang Mai."
    ],
    [
      "chabad-th-chiangmai",
      "Dinner",
      99,
      "Arrange food for tomorrow’s flight before leaving Chiang Mai."
    ],
    [
      "chabad-th-samui",
      "Dinner",
      99,
      ""
    ],
    [
      "chabad-th-samui",
      "Dinner",
      99,
      "Arrange tomorrow’s marine park picnic while in Chaweng."
    ],
    [
      "chabad-th-samui",
      "Dinner",
      99,
      "Bring the packed meal to the boat excursion; eat on return."
    ],
    [
      "chabad-th-samui",
      "Dinner",
      99,
      "Bring your own lunch for the southern coastline."
    ],
    [
      "",
      "Packed meal",
      0,
      "Arrange a packed meal for the island excursion or departure before leaving Chaweng."
    ]
  ],
  "japan-tokyo-kansai": [
    [
      "jp-tokyo-davids-deli",
      "Dinner",
      99,
      ""
    ],
    [
      "jp-tokyo-davids-deli",
      "Dinner",
      99,
      "Bring lunch to Asakusa and Ueno; return to the Minato area for dinner."
    ],
    [
      "jp-tokyo-davids-deli",
      "Dinner",
      99,
      "Order takeaway for the Fuji day trip before departure."
    ],
    [
      "",
      "Packed lunch",
      0,
      "Carry your pre-ordered Tokyo meal to Kawaguchiko; do not rely on finding a kosher meal at Fuji."
    ],
    [
      "jp-kyoto-chabad",
      "Dinner",
      99,
      "Arrange Kyoto dinner in advance, before boarding your train."
    ],
    [
      "jp-kyoto-chabad",
      "Lunch",
      1,
      "Pre-order a meal or arrange pickup around the Kyoto sightseeing schedule."
    ],
    [
      "jp-kyoto-chabad",
      "Dinner",
      99,
      "Take a packed lunch to Arashiyama; pre-order your evening meal in Kyoto."
    ],
    [
      "",
      "Packed lunch",
      0,
      "Arrange food with Chabad Kyoto the day before; bring it to Nara."
    ],
    [
      "",
      "Packed meals",
      0,
      "Organize food before leaving Kyoto for Osaka; Kyoto’s provider also accepts advance delivery orders."
    ]
  ],
  "vietnam-north-central": [
    [
      "vn-hanoi-chabad",
      "Dinner",
      99,
      ""
    ],
    [
      "vn-hanoi-chabad",
      "Dinner",
      99,
      "Arrange pickup or delivery of food for the Ninh Binh excursion."
    ],
    [
      "",
      "Packed lunch",
      0,
      "Bring food arranged in Hanoi before heading to Trang An."
    ],
    [
      "",
      "Food for Ninh Binh",
      0,
      "Use shelf-stable supplies or arrange fresh kosher food delivery in advance; keep perishables refrigerated."
    ],
    [
      "",
      "Packed lunch",
      0,
      "Arrange a packed meal ahead of the Ha Long Bay cruise; ask whether outside food is permitted."
    ],
    [
      "vn-hanoi-chabad",
      "Dinner",
      99,
      "Confirm opening times before returning for dinner; arrange food for central Vietnam."
    ],
    [
      "",
      "Food for the transfer",
      0,
      "Pack food from Hanoi before traveling to Hue."
    ],
    [
      "",
      "Packed meals",
      0,
      "Arrange kosher delivery ahead or take shelf-stable supplies for the Hue sightseeing day."
    ],
    [
      "vn-hoian-chabad",
      "Dinner",
      99,
      "Chabad has moved to 507 Hai Bà Trưng. Confirm restaurant availability in advance and bring backup food."
    ],
    [
      "vn-hoian-chabad",
      "Dinner",
      99,
      "Take food to My Son; confirm an evening meal with the Hoi An community ahead of time."
    ],
    [
      "vn-hoian-chabad",
      "Dinner",
      99,
      "Confirm availability and arrange food to take to Da Nang the following day."
    ],
    [
      "",
      "Packed lunch",
      0,
      "Bring food arranged in Hoi An to Marble Mountains and Da Nang."
    ],
    [
      "vn-hcm-kosher-saigon",
      "Dinner",
      99,
      "Restock kosher food after arriving in Ho Chi Minh City."
    ],
    [
      "vn-hcm-kosher-saigon",
      "Lunch",
      1,
      "Lunch at Kosher Saigon; order food for the Cu Chi excursion."
    ],
    [
      "",
      "Packed lunch",
      0,
      "Take a pre-ordered meal from Kosher Saigon for the Cu Chi day trip."
    ]
  ],
  "sri-lanka-coast-highlands": [
    [
      "",
      "Food for Colombo",
      0,
      "The community lists Shabbos meals; confirm weekday food ahead or bring a sealed meal for your arrival."
    ],
    [
      "lk-weligama-chabad",
      "Dinner",
      99,
      "Bring food for the train; eat in Weligama after arrival."
    ],
    [
      "lk-weligama-chabad",
      "Dinner",
      99,
      "Take a packed lunch to Mirissa and return to Weligama for dinner."
    ],
    [
      "lk-weligama-chabad",
      "Dinner",
      99,
      "Bring food for the Galle Fort walk. If your dates include Shabbos here, order packages by Thursday at 8 PM."
    ],
    [
      "",
      "Local meals",
      0,
      "If this is your Erev Shabbos, reserve and collect Shabbos food at Chabad Weligama; hot plates and urns can be rented."
    ],
    [
      "",
      "Shabbos or flexible meals",
      0,
      "If this is Shabbos, use your reserved meals or prepared food in Weligama."
    ],
    [
      "",
      "Packed meals",
      0,
      "Arrange food before leaving Weligama for Udawalawe; take it to the safari accommodation."
    ],
    [
      "lk-ella-chabad",
      "Dinner",
      99,
      ""
    ],
    [
      "lk-ella-chabad",
      "Dinner",
      99,
      "Carry lunch for the morning hike; arrange tomorrow’s packed meals before leaving Ella."
    ],
    [
      "",
      "Packed lunch",
      0,
      "Bring pre-arranged kosher food for the scenic train journey and tea country."
    ],
    [
      "",
      "Packed meals",
      0,
      "Arrange meals in advance or bring shelf-stable supplies for Kandy."
    ],
    [
      "",
      "Food for Colombo",
      0,
      "Confirm meals with Chabad Colombo in advance rather than assuming weekday restaurant service."
    ]
  ]
};
export function withEditorialMeals(t){const plan=editorialMeals[t?.id];if(!plan)return t;const days={},dayMeta={...t.dayMeta};Object.entries(t.days||{}).forEach(([date,rows],i)=>{const entry=plan[i],filtered=rows.filter(r=>!(t.id==='thailand-bangkok-north'&&['Chabad Chiang Mai','Beth Elisheva Synagogue — Bangkok'].includes(r.name)));days[date]=[...filtered];if(!entry)return;const [id,meal,position,note]=entry,place=id?foodPlaces.find(r=>r.id==='food:'+id&&r.diet==='kosher'&&r.country===t.country):null;dayMeta[date]={...dayMeta[date],foodPlanNote:note};if(!place)return;const stop={id:'editorial-meal-'+(i+1)+'-'+id,catalogRef:place.id,name:place.name,displayName:place.name.replace(/ · (food|kosher restaurant|kosher meals)$/,''),category:'food',mealType:meal,country:place.country,city:place.city,address:place.address,source:place.source,diet:place.diet,description:place.service,editorialMeal:true,...(Number.isFinite(place.lat)&&Number.isFinite(place.lng)?{lat:place.lat,lng:place.lng,coordinateSource:place.coordinateSource}:{})};days[date].splice(Math.min(position,days[date].length),0,stop);});return {...t,days,dayMeta};}

export const researchFoodRefs=projectResearchFood(foodPlaces);

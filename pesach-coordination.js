// Pesach 2027: editorial meetup bases and local review-only hotel coordination.
// A private hotel stay never becomes a community listing automatically.
export const pesachYear=2027;
export const pesachPicks={
 samui:{name:'Samui Green Hotel',reason:'Budget-friendly starting point near Chaweng and Chabad.'},
 phuket:{name:'ibis Phuket Patong',reason:'A straightforward base within walking distance of Chabad.'},
 playa:{name:'BFH Attraction Hotel',reason:'A central value option close to Chabad.'},
 cusco:{name:'Cusco Oblitas Casa Hotel',reason:'A small historic-center property near Chabad.'},
 cascais:{name:'Pestana Cascais Ocean & Conference Aparthotel',reason:'Apartment-style accommodation and a pool near the community.'},
 goa:{name:'Sobit Sarovar Portico',reason:'A Palolem-area hotel with a pool; confirm the walking route to Chabad.'},
 capetown:{name:'Eighty2 on M',reason:'Serviced apartments in Sea Point near the Jewish community.'},
 chiangmai:{name:'The Empress Chiang Mai',reason:'A larger hotel a short walk from Chabad, useful for independent groups.',walk:5,page:'https://empresshotels.com/theEmpressChiangMaiHotel',source:'https://www.jewishthailand.com/templates/articlecco_cdo/aid/5778937/jewish/Chiang-Mai.htm'},
 tokyo:{name:'JR-EAST HOTEL METS OMORI',reason:'Practical station-side base; Chabad lists a nine-minute walk.',walk:9,page:'https://www.hotelmets.jp/en/omori/',source:'https://chabadjapan.org/hotels-nearby/'}
};
export const pesachHotelExtras={
 cascais:[{name:'Village Cascais Guest House',fit:'Value guesthouse',reason:'Simple private rooms and family rooms near the historic center.',source:'https://www.booking.com/hotel/pt/f3-hostels.html',address:'Avenida 25 de Abril, Lote 18 Nº 244, Cascais'}],
 chiangmai:[{name:'Shangri-La Chiang Mai',walk:3,page:'https://www.shangri-la.com/chiangmai/shangrila/',source:pesachPicks.chiangmai.source}],
 tokyo:[{name:'ENT TERRACE OMORI SANNO',walk:2,page:'https://ent-terrace.com/en/guest-house/omori_sanno/',source:pesachPicks.tokyo.source}]
};
const token=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const alias={
 'bfh attraction deluxe hotel':'bfh attraction hotel',
 'the lunar patong':'the lunar patong hotel',
 'movenpick myth hotel patong':'movenpick myth hotel patong phuket'
};
export const pesachHotelKey=name=>alias[token(name)]||token(name);
export function pesachHotelCatalog(city,research={}){
 const rows=new Map();
 for(const h of [...(city.hotels||[]),...(research.hotels||[]),...(research.shortlist||[]),...(pesachHotelExtras[city.id]||[])]){const key=pesachHotelKey(h.name);rows.set(key,{...rows.get(key),...h,key});}
 const pick=pesachPicks[city.id];if(pick){const key=pesachHotelKey(pick.name);rows.set(key,{...rows.get(key),...pick,key,pick:true});}
 return [...rows.values()].sort((a,b)=>Number(!!b.pick)-Number(!!a.pick)||(a.walk??999)-(b.walk??999));
}
// Value is an editorial comparison, not a claim that Pesach rates are the lowest.
const pesachValueCandidates={
 samui:{name:'Samui Green Hotel',evidence:'Existing value shortlist'},
 phuket:{name:'ibis Phuket Patong',evidence:'Accor economy-brand accommodation',source:'https://all.accor.com/hotel/6538/index.en.shtml'},
 playa:{name:'BFH Attraction Hotel',evidence:'Existing value shortlist'},
 cusco:{name:'Cusco Oblitas Casa Hotel',evidence:'Existing central value shortlist'},
 cascais:{name:'Village Cascais Guest House',evidence:'Three-star guesthouse, lower sampled published rates; Pesach price unverified',source:'https://www.booking.com/hotel/pt/f3-hostels.html'},
 goa:{name:'Hotel My Soulmate',evidence:'Basic fan-cooled as well as air-conditioned room options',source:'https://www.booking.com/hotel/in/my-soulmate.html'},
 capetown:{name:'Eighty2 on M',evidence:'Existing value-focused apartment shortlist'},
 chiangmai:{name:'The Empress Chiang Mai',evidence:'Lower-priced comparison with Shangri-La; not a Pesach quote',source:'https://empresshotels.com/theEmpressChiangMaiHotel'},
 tokyo:{name:'JR-EAST HOTEL METS OMORI',evidence:'Functional business hotel with multi-night discount plan',source:'https://www.hotelmets.jp/en/omori/'}
};
export function pesachHotelRecommendations(city,hotels){
 const known=hotels.filter(h=>Number.isFinite(h.walk)&&h.walk>=0).sort((a,b)=>a.walk-b.walk);
 const closest=known[0],value=pesachValueCandidates[city.id],budget=value&&hotels.find(h=>h.key===pesachHotelKey(value.name)),first=closest||hotels.find(h=>h.pick)||hotels[0];
 if(!first)return {featured:[],rest:[]};
 const selected=[first,...(budget&&budget.key!==first.key?[budget]:[])];
 return {featured:selected.map(h=>({...h,recommendation:[...(h.key===closest?.key?['Closest to Chabad']:[]),...(h.key===budget?.key?['Budget option']:[]),...(h.key!==closest?.key&&h.key!==budget?.key?['Hamsa pick']:[])]})),rest:hotels.filter(h=>!selected.some(x=>x.key===h.key))};
}
const sample=[
 {city:'samui',hotel:'Samui Green Hotel',peer:'maya',status:'booked'},
 {city:'samui',hotel:'Samui Green Hotel',peer:'dan',status:'booked'},
 {city:'samui',hotel:'Samui Green Hotel',peer:'rachel',status:'considering'},
 {city:'samui',hotel:'Samui Green Hotel',peer:'noa',status:'considering'},
 {city:'samui',hotel:'Buri Rasa Village Samui',peer:'eli',status:'considering'}
].map(x=>({...x,hotelKey:pesachHotelKey(x.hotel),example:true}));
export function hotelShareRecord(state,city){const v=state.pesachHotelShares?.[city];return v?.public===true&&v.year===pesachYear&&['booked','considering'].includes(v.status)?v:null;}
export function hotelSharing(state,{city,hotelKey,status,consent,allowedKeys}){
 if(!state.member||state.profile?.review!=='approved-demo')throw Error('Community approval is required.');
 if(!allowedKeys.includes(hotelKey)||!['considering','booked'].includes(status)||consent!==true)throw Error('Choose a status and confirm who can see it.');
 return {...state,pesachHotelShares:{...state.pesachHotelShares,[city]:{year:pesachYear,hotelKey,status,public:true}}};
}
export function removeHotelSharing(state,city){const shares={...state.pesachHotelShares};delete shares[city];return {...state,pesachHotelShares:shares};}
export function hotelPeople(state,city,hotelKey){const own=hotelShareRecord(state,city);return [...sample.filter(x=>x.city===city&&x.hotelKey===hotelKey),...(own?.hotelKey===hotelKey?[{...own,peer:'local',example:false}]:[])];}
export const hotelCounts=rows=>({booked:rows.filter(x=>x.status==='booked').length,considering:rows.filter(x=>x.status==='considering').length});
const routeTitles={
 samui:['Ang Thong Marine Park boat day','Pig Island & snorkeling','Samui jungle and island highlights'],
 phuket:['Phi Phi islands','Phang Nga Bay kayaking','Phuket Old Town walk'],
 playa:['Tulum ruins & cenotes','Cozumel reef snorkeling','Río Secreto adventure'],
 cusco:['Sacred Valley','Maras salt ponds & Moray','Cusco archaeology & city walk'],
 cascais:['Sintra palaces','Cascais coast & sailing','Guincho beach & surf'],
 goa:['South Goa heritage','Palolem boat outing','Spice plantation visit'],
 capetown:['Cape Peninsula & penguins','Table Mountain hike','Robben Island & heritage'],
 chiangmai:['Doi Inthanon national park','Ethical elephant sanctuary','Doi Suthep & old town'],
 tokyo:['Mount Fuji & Hakone','Nikko heritage & nature','Tokyo neighborhood walk']
};
const alternateTitles={
 samui:['Chaweng beach & coastal walk','A relaxing beach afternoon','Fisherman’s Village stroll'],
 phuket:['Patong beach & sunset','Beach day around Kata','Café-free old town photo walk'],
 playa:['Playa beach & Quinta Avenida walk','Quiet beach day near town','Explore local streets & parks'],
 cusco:['Cusco historic center walk','Slow morning around San Blas','Plaza de Armas & markets'],
 cascais:['Cascais waterfront walk','Beach and seaside promenade','Old town & marina stroll'],
 goa:['Palolem beach & village walk','Relaxing beach day','South Goa scenic stroll'],
 capetown:['Sea Point promenade','V&A Waterfront stroll','Kirstenbosch garden visit'],
 chiangmai:['Old city walking route','Night Bazaar neighborhood walk','Riverside and old city stroll'],
 tokyo:['Omori & neighborhood walk','Ueno Park & museums','Asakusa & riverside stroll']
};
// Distinct itinerary ideas, not bookable inventory or verified departure schedules.
const primaryDescriptions={
 tokyo:['Spend the day exploring Hakone, the Lake Ashi area and viewpoints toward Mount Fuji.','Visit Nikko’s historic shrines and enjoy the forested mountain scenery.','Walk through Yanaka and Nezu, exploring the old Tokyo streets, neighborhood shops and preserved architecture.'],
 cusco:['Explore the Inca sites and valley towns of Pisac and Ollantaytambo. Allow most of the day for the journey and ruins.','Visit the salt terraces outside Maras and the circular agricultural terraces at Moray.','Combine the Sacsayhuamán ruins above Cusco with the historic center and Qorikancha.'],
};
const alternateDescriptions={
 samui:['Walk along the sand and coastal streets near Chaweng.','Spend a quieter afternoon swimming or relaxing by the sea.','Browse the waterfront lanes and shops in Fisherman’s Village.'],
 phuket:['A relaxed afternoon on Patong Beach.','Choose a beach close to Kata and spend time by the water.','Walk past the colorful historical shophouses in Phuket Old Town.'],
 playa:['Follow the pedestrian Quinta Avenida through central Playa del Carmen, then spend time at the beach.','A low-key beach day within reach of central Playa del Carmen.','Explore the local streets and plazas on foot.'],
 cusco:['Walk the historic streets around Plaza de Armas and the cathedral square.','Explore the steep lanes, artisan shops and viewpoints of San Blas.','Browse the central square and nearby markets at an unhurried pace.'],
 cascais:['Explore the seafront around Cascais and the marina.','Walk the seaside promenade and spend time on the beach.','Explore the old town streets and marina on foot.'],
 goa:['Walk Palolem’s crescent beach and surrounding village.','Spend the day at one of the south Goa beaches.','Walk the village lanes and coastal paths of South Goa.'],
 capetown:['Walk along the Atlantic promenade in Sea Point.','Explore the harborfront and shops at the V&A Waterfront.','Explore the landscaped native-plant gardens at the foot of Table Mountain.'],
 chiangmai:['Walk the historic streets within Chiang Mai’s old city walls.','Explore the streets around the Night Bazaar area.','Walk near the Ping River and through the historic old city.'],
 tokyo:['Explore the quieter residential streets around Omori.','Stroll through Ueno Park and choose a museum visit.','Walk the Asakusa streets and the Sumida River waterfront.']
};
// Explicit activity-level visitor references. A city marketplace collection is
// never a visitor source. Booking inventory is a separate, exact-product field.
const routeVisitorSources={
 'tokyo-0':'https://www.japan.travel/en/destinations/kanto/kanagawa/hakone-and-around/',
 'tokyo-1':'https://www.japan.travel/en/destinations/kanto/tochigi/nikko-area/',
 'tokyo-1-alt':'https://www.gotokyo.org/en/story/walks-and-tours/ueno/index.html',
 'tokyo-2':'https://www.gotokyo.org/en/story/walks-and-tours/yanaka-and-nezu/index.html',
 'tokyo-2-alt':'https://www.gotokyo.org/en/story/walks-and-tours/asakusa/index.html'
};
const routeTourKeys={
 samui:['ang-thong','koh-madsum','samui-island-safari'],
 phuket:['phi-phi-tour','phang-nga-kayak','phuket-heritage-tour'],
 playa:['tulum-cenote-tour','cozumel-snorkel','rio-secreto'],
 cusco:['sacred-valley-tour','maras-moray-tour','cusco-heritage-guide'],
 cascais:['sintra-guided','cascais-cruise','guincho-surf'],
 goa:['south-goa-guided','palolem-boat','goa-spice-tour'],
 capetown:['cape-peninsula-tour','table-mountain-guided','robben-island-tour'],
 chiangmai:['doi-inthanon-tour','elephant-sanctuary-tour','doi-suthep-guide'],
 tokyo:['fuji-hakone-tour','nikko-tour','tokyo-city-guide']
};
export function pesachRoute(city,ideas=[]){return (routeTitles[city.id]||[]).flatMap((name,i)=>{
 const key=city.id+'-'+i,idea=ideas.find(t=>t.key===routeTourKeys[city.id]?.[i]);
 return [
 {key,date:'2027-04-'+(25+i),name,description:primaryDescriptions[city.id]?.[i]||idea?.why||'',source:routeVisitorSources[key]||'',featured:idea?.featured||null,primary:true},
 {key:key+'-alt',date:'2027-04-'+(25+i),name:alternateTitles[city.id][i],description:alternateDescriptions[city.id]?.[i]||'',source:routeVisitorSources[key+'-alt']||'',primary:false}];
});}
export function addPesachRoute(trip,city,route,makeId){
 if(!trip||trip.pesachIndependent!==city.id||trip.country!==city.country)throw Error('Choose a private Pesach trip for this destination.');
 const days={...trip.days};let added=0,missing=0;
 for(const stop of route){if(!Object.hasOwn(days,stop.date)){missing++;continue;}if(days[stop.date].some(x=>x.pesachRouteKey===stop.key))continue;
 days[stop.date]=[...days[stop.date],{id:makeId(),pesachRouteKey:stop.key,name:stop.name,country:city.country,description:stop.description,source:stop.source,category:stop.category||'sights',...(stop.catalogRef?{catalogRef:stop.catalogRef}:{}),...(Number.isFinite(stop.lat)&&Number.isFinite(stop.lng)?{lat:stop.lat,lng:stop.lng}:{}),...(stop.minutes?{minutes:stop.minutes}:{}),note:'',time:''}];added++;}
 return {trip:{...trip,days},added,missing};
}

export function destinationInterestRecord(state,city){const r=state.pesachDestinationInterests?.[city];return r?.year===pesachYear&&r.public===true&&['going','considering'].includes(r.status)?r:null;}
export function destinationInterest(state,{city,status,consent}){if(!state.member||state.profile?.review!=='approved-demo')throw Error('Community approval is required.');if(!Object.hasOwn(pesachPicks,city)||!['going','considering'].includes(status)||consent!==true)throw Error('Choose your status and confirm visibility.');return {...state,pesachDestinationInterests:{...state.pesachDestinationInterests,[city]:{year:pesachYear,public:true,status}}};}
export function removeDestinationInterest(state,city){const shares={...state.pesachDestinationInterests};delete shares[city];return {...state,pesachDestinationInterests:shares};}
export function destinationPeople(state,city){const rows=new Map();for(const p of sample.filter(p=>p.city===city))rows.set(p.peer,{peer:p.peer,example:true,status:p.status==='booked'?'going':'considering'});const own=destinationInterestRecord(state,city),hotel=hotelShareRecord(state,city);if(own||hotel)rows.set('local',{peer:'local',example:false,status:hotel?.status==='booked'?'going':own?.status||'considering'});return [...rows.values()].sort((a,b)=>Number(b.status==='going')-Number(a.status==='going'));}

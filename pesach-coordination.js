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
 phuket:['Patong beach & sunset','Beach day around Kata','Old town architecture & photo walk'],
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
 samui:['Take a boat to the limestone islands of Ang Thong, with time for kayaking, the Emerald Lake and island viewpoints.','Visit the sandy beach of Koh Madsum and snorkel around neighboring Koh Tan on a shorter boat outing.','Explore Samui’s interior and south coast: jungle trails, Na Muang Waterfall and island viewpoints.'],
 phuket:['Spend the day among the Phi Phi limestone islands, with a boat ride, turquoise coves and snorkeling where allowed.','Explore Phang Nga Bay by boat and paddle through sea caves and limestone lagoons with a guide.','Walk through the old Sino-Portuguese shophouses, colorful streets and small galleries of Phuket Old Town.'],
 playa:['Visit the coastal Maya ruins at Tulum, then swim in a freshwater cenote on the return toward Playa del Carmen.','Take the ferry to Cozumel and join a reef-snorkeling or glass-bottom-boat excursion from the island itself.','Explore the underground river and limestone caves of Río Secreto; choose an adventure package if you want the additional activities.'],
 cascais:['Spend the day in Sintra, choosing two of its hillside palaces and gardens, with time to explore the town.','Walk the Cascais seafront and marina, with an optional sailing trip along the Atlantic coast.','Spend time on wide, windswept Guincho Beach; try a surf lesson if conditions suit your group.'],
 goa:['Explore South Goa’s villages, heritage architecture and local markets on a route organized around one area rather than a long checklist.','Join a boat outing from the Palolem coast to enjoy the shoreline and look for marine wildlife from a respectful distance.','Visit a spice plantation on its own merits, with time to see how different spices grow rather than bundling in unrelated stops.'],
 capetown:['Drive around the Cape Peninsula, taking time at Cape Point and the Boulders Beach penguin colony near Simon’s Town.','Explore Table Mountain’s views and trails; choose a route suited to the group or use the cableway when running.','Take the ferry to Robben Island and learn about its history through the museum’s guided visit.'],
 chiangmai:['Explore Doi Inthanon’s waterfalls, twin pagodas and forest walkways up in the mountains outside Chiang Mai.','Visit a sanctuary focused on hands-off observation of elephants in their environment, rather than riding or performance.','Visit Doi Suthep and nearby hillside sites, then spend some time walking through the Old City.'],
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
 'playa-0':'https://www.inah.gob.mx/zonas/99-zona-arqueologica-de-tulum',
 'playa-1':'https://descubreanp.conanp.gob.mx/es/conanp/ANP?suri=4',
 'playa-2':'https://www.riosecreto.com/tours.asp',
 'playa-0-alt':'https://visitmexico.com/en/recomendacion/destino/118/2534/playa-del-carmen',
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
// Relevant excerpts of our November research, checked against the linked reports
// on Dec 26. Keep the source in the canonical research collection, not duplicated
// URLs or unverified blanket advice. The one-sentence summaries are editorial
// paraphrases, not claimed firsthand experiences of Hamsa Nomads.
const outingResearch={
 'samui-0':{guide:'ang-thong',sourceLabel:'Marine park trip guide',text:'The Emerald Lake and island viewpoints involve climbs; a larger boat can be a more sheltered alternative to a speedboat.'},
 'samui-1':{guide:'koh-madsum',sourceLabel:'Koh Madsum visitor guide',text:'Most boats leave from Thong Krut on the south coast, not Chaweng. Koh Tan snorkeling is often combined with Pig Island.'},
 'samui-2-alt':{guide:'fishermans-village',sourceLabel:'Market days explained',text:'The big Walking Street market is on Fridays, so a Tuesday visit is mainly about the village and waterfront.'},
 'phuket-0':{report:'1r3i6je',text:'A traveler liked a smaller sunrise tour’s quieter stops and service, but found the overall island itinerary less rewarding than expected.'},
 'playa-0':{report:'1wfy2x4',text:'A traveler recommended doing the ruins independently if that is the only stop, or using a small-group tour if combining them with a cenote and transport.'},
 'playa-1':{report:'1wfy2x4',text:'Take the passenger ferry independently and reserve your actual snorkeling trip on Cozumel, giving you more flexibility than a packaged island tour.'},
 'cusco-0':{report:'1twugg0',text:'One couple hired a driver for the Sacred Valley and stayed in Ollantaytambo; their trip report separates this from the later Cusco city day.'},
 'cusco-1':{report:'1twugg0',text:'The same couple visited Maras and Moray together on their Sacred Valley drive; keeping the nearby sites together avoids extra travel.'},
 'cusco-2':{report:'1twugg0',text:'The couple reserved a separate Cusco day for Qorikancha, Sacsayhuamán and San Pedro Market.'},
 'cascais-0':{report:'1uq9g7g',text:'A traveler covered three major Sintra sites and walked around 25 km, much of it uphill. Two sights make a gentler day.'},
 'goa-0':{report:'1q5mf6g',text:'One visitor spent much of a bundled sightseeing day in the car. Pick a compact route near your base instead.'},
 'goa-2':{report:'1q5mf6g',text:'A visitor regretted a brief spice tour added by their driver; choose a plantation and visit on your own terms rather than agreeing to a pressured extra stop.'},
 'capetown-0':{report:'1vgxzj3',label:'Local planning advice',text:'A local planning post recommends allowing time for both Cape Point and the penguin boardwalks, rather than adding lots of quick coastal stops.'},
 'chiangmai-0':{report:'1wjjlih',text:'A returning traveler preferred a private driver to a previous group tour for the flexibility to explore waterfalls and forest walks without unwanted shopping stops.'},
 'chiangmai-1':{report:'1xgucz1',label:'Traveler planning discussion',text:'Some sanctuaries are in the same mountain area as Doi Inthanon; compare locations before planning two long drives.'},
 'tokyo-0':{report:'1setlkp',text:'A spring traveler waited for a clearer forecast before committing to a changeable ticket and had a successful Fuji-viewing day.'},
 'tokyo-1':{report:'1tk3e3z',text:'A traveler took an early train from Tokyo and found a Nikko day trip worthwhile. Compare Asakusa and Tokyo Station departures rather than only the direct Shinjuku train.'}
};
export function pesachOutingResearch(cityId,key,cityTours={},cityGuide={}){
 const tip=outingResearch[key];if(!tip||!key.startsWith(cityId+'-'))return null;
 if(tip.guide){
  const source=cityGuide.activities?.[tip.guide]?.sources?.find(([label])=>label===tip.sourceLabel)?.[1];
  return source?{text:tip.text,source,label:'Travel guide'}:null;
 }
 const source=cityTours.travelerNotes?.find(n=>n.source?.includes('/comments/'+tip.report+'/'))?.source;
 return source?{text:tip.text,source,label:tip.label||'Traveler report'}:null;
}
export function addPesachRoute(trip,city,route,makeId){
 if(!trip||trip.pesachIndependent!==city.id||trip.country!==city.country)throw Error('Choose a private Pesach trip for this destination.');
 const days={...trip.days};let added=0,missing=0;
 for(const stop of route){if(!Object.hasOwn(days,stop.date)){missing++;continue;}if(days[stop.date].some(x=>x.pesachRouteKey===stop.key))continue;
 days[stop.date]=[...days[stop.date],{id:makeId(),pesachRouteKey:stop.key,name:stop.name,country:city.country,description:stop.description,source:stop.source,category:stop.category||'sights',...(stop.catalogRef?{catalogRef:stop.catalogRef}:{}),...(Number.isFinite(stop.lat)&&Number.isFinite(stop.lng)?{lat:stop.lat,lng:stop.lng}:{}),...(stop.minutes?{minutes:stop.minutes}:{}),...(stop.photo&&stop.credit?.source&&stop.credit?.license?{photo:stop.photo,photoAlt:stop.photoAlt,credit:stop.credit}:{}),note:'',time:''}];added++;}
 return {trip:{...trip,days},added,missing};
}

export function destinationInterestRecord(state,city){const r=state.pesachDestinationInterests?.[city];return r?.year===pesachYear&&r.public===true&&['going','considering'].includes(r.status)?r:null;}
export function destinationInterest(state,{city,status,consent}){if(!state.member||state.profile?.review!=='approved-demo')throw Error('Community approval is required.');if(!Object.hasOwn(pesachPicks,city)||!['going','considering'].includes(status)||consent!==true)throw Error('Choose your status and confirm visibility.');return {...state,pesachDestinationInterests:{...state.pesachDestinationInterests,[city]:{year:pesachYear,public:true,status}}};}
export function removeDestinationInterest(state,city){const shares={...state.pesachDestinationInterests};delete shares[city];return {...state,pesachDestinationInterests:shares};}
export function destinationPeople(state,city){const rows=new Map();for(const p of sample.filter(p=>p.city===city))rows.set(p.peer,{peer:p.peer,example:true,status:p.status==='booked'?'going':'considering'});const own=destinationInterestRecord(state,city),hotel=hotelShareRecord(state,city);if(own||hotel)rows.set('local',{peer:'local',example:false,status:hotel?.status==='booked'?'going':own?.status||'considering'});return [...rows.values()].sort((a,b)=>Number(b.status==='going')-Number(a.status==='going'));}

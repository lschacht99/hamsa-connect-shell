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
export function pesachRoute(city,ideas=[]){return (routeTitles[city.id]||[]).flatMap((name,i)=>[
 {key:city.id+'-'+i,date:'2027-04-'+(25+i),name,description:ideas[i]?.why||'',source:ideas[i]?.featured?.sourceUrl||ideas[i]?.source||'',primary:true},
 {key:city.id+'-'+i+'-alt',date:'2027-04-'+(25+i),name:alternateTitles[city.id][i],description:'A flexible alternative for travelers who prefer a lighter day.',source:'',primary:false}
]);}
export function addPesachRoute(trip,city,route,makeId){
 if(!trip||trip.pesachIndependent!==city.id||trip.country!==city.country)throw Error('Choose a private Pesach trip for this destination.');
 const days={...trip.days};let added=0,missing=0;
 for(const stop of route){if(!Object.hasOwn(days,stop.date)){missing++;continue;}if(days[stop.date].some(x=>x.pesachRouteKey===stop.key))continue;
 days[stop.date]=[...days[stop.date],{id:makeId(),pesachRouteKey:stop.key,name:stop.name,country:city.country,description:stop.description,source:stop.source,category:'sights',note:'',time:''}];added++;}
 return {trip:{...trip,days},added,missing};
}

export function destinationInterestRecord(state,city){const r=state.pesachDestinationInterests?.[city];return r?.year===pesachYear&&r.public===true&&['going','considering'].includes(r.status)?r:null;}
export function destinationInterest(state,{city,status,consent}){if(!state.member||state.profile?.review!=='approved-demo')throw Error('Community approval is required.');if(!Object.hasOwn(pesachPicks,city)||!['going','considering'].includes(status)||consent!==true)throw Error('Choose your status and confirm visibility.');return {...state,pesachDestinationInterests:{...state.pesachDestinationInterests,[city]:{year:pesachYear,public:true,status}}};}
export function removeDestinationInterest(state,city){const shares={...state.pesachDestinationInterests};delete shares[city];return {...state,pesachDestinationInterests:shares};}
export function destinationPeople(state,city){const rows=new Map();for(const p of sample.filter(p=>p.city===city))rows.set(p.peer,{peer:p.peer,example:true,status:p.status==='booked'?'going':'considering'});const own=destinationInterestRecord(state,city),hotel=hotelShareRecord(state,city);if(own||hotel)rows.set('local',{peer:'local',example:false,status:hotel?.status==='booked'?'going':own?.status||'considering'});return [...rows.values()].sort((a,b)=>Number(b.status==='going')-Number(a.status==='going'));}

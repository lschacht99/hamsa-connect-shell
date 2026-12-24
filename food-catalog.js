// Curated food catalog. Only exclusively vegan/vegetarian establishments or published kosher food services.
 // Provenance accompanies every listing; plant-based never implies kosher. Community records are reused.
import {communityRecords} from './community-records.js?v=20261224-chabcontacts1';
export const foodKinds=['kosher','vegan','vegetarian'];
export const foodLabels={kosher:'Kosher',vegan:'Vegan',vegetarian:'Vegetarian'};
const foodSeed=[
  [
    "th-bkk-ohr",
    "Thailand",
    "Bangkok",
    "Ohr Menachem Chabad · food",
    "kosher",
    "Restaurant & grocery",
    "18 Phra Athit Road, Chana Songkhram, Phra Nakhon, Bangkok 10200, Thailand",
    "Meat restaurant, dairy café and mini-market; takeaway/delivery available. Supervision: Rabbi Yosef C. Kantor.",
    "https://www.jewishthailand.com/templates/articlecco_cdo/aid/4376348/jewish/Kosher-Food-in-Bangkok.htm"
  ],
  [
    "th-bkk-jcafe",
    "Thailand",
    "Bangkok",
    "J Café & Kosher Shoppe",
    "kosher",
    "Dairy café & grocery",
    "Mille Malle Mall, 3rd floor, 66/4 Sukhumvit Soi 20, Bangkok 10100, Thailand",
    "Dairy café and kosher grocery; see the menu and opening hours on the source.",
    "https://www.jewishthailand.com/templates/articlecco_cdo/aid/4376348/jewish/Kosher-Food-in-Bangkok.htm"
  ],
  [
    "th-bkk-broccoli",
    "Thailand",
    "Bangkok",
    "Broccoli Revolution · Sukhumvit 49",
    "vegan",
    "Restaurant",
    "899 Sukhumvit Rd, Khlong Tan Nuea, Watthana, Bangkok 10110, Thailand",
    "Plant-based menu, dine-in and delivery.",
    "https://broccolirevolution.com/"
  ],
  [
    "th-bkk-broccoli-river",
    "Thailand",
    "Bangkok",
    "Broccoli Revolution · Charoen Krung",
    "vegan",
    "Restaurant",
    "55/6 Charoen Krung 42/1, Bang Rak, Bangkok 10500, Thailand",
    "Plant-based menu, dine-in and delivery.",
    "https://broccolirevolution.com/"
  ],
  [
    "th-bkk-veganerie-silom",
    "Thailand",
    "Bangkok",
    "Veganerie · Silom",
    "vegan",
    "Restaurant & bakery",
    "Baan Silom, A26 Floor 1, 663 Si Lom Road, Bang Rak, Bangkok 10500, Thailand",
    "Fully vegan chain; brunch, meals and desserts.",
    "https://www.veganerie.co.th/locations/"
  ],
  [
    "th-bkk-veganerie-nana",
    "Thailand",
    "Bangkok",
    "Veganerie · Nana",
    "vegan",
    "Restaurant & bakery",
    "Ambassador Hotel, ground floor, Sukhumvit Soi 11, Bangkok, Thailand",
    "Fully vegan chain; meals and desserts.",
    "https://www.veganerie.co.th/locations/"
  ],
  [
    "th-bkk-govinda",
    "Thailand",
    "Bangkok",
    "Govinda Italian Restaurant",
    "vegetarian",
    "Restaurant",
    "6/5-6 Sukhumvit Soi 22, Khlong Toei, Bangkok 10110, Thailand",
    "Vegetarian Italian restaurant with dairy and vegan choices.",
    "https://www.govindarestaurantbkk.com/"
  ],
  [
    "th-cm-anchan",
    "Thailand",
    "Chiang Mai",
    "Anchan Vegetarian Restaurant",
    "vegetarian",
    "Restaurant",
    "Nimmanhaeminda Road, Soi Hillside 2, Suthep, Mueang Chiang Mai 50200, Thailand",
    "Thai vegetarian cuisine, including vegan dishes.",
    "https://anchanvegetarian.com/"
  ],
  [
    "jp-kyoto-chabad",
    "Japan",
    "Kyoto",
    "Chabad Kyoto · kosher meals",
    "kosher",
    "Order ahead",
    "30-3 Okazaki Tennocho, Sakyo Ward, Kyoto 606-8335, Japan",
    "Meals for pickup, dine-in or delivery by advance order; WhatsApp +81 90 3684 7707.",
    "https://www.chabadkyoto.com/kosher"
  ],
  [
    "jp-tokyo-ain-ginza",
    "Japan",
    "Tokyo",
    "AIN SOPH. Ginza",
    "vegan",
    "Restaurant & patisserie",
    "4-12-1 Ginza, Chuo-ku, Tokyo 104-0061, Japan",
    "All-vegan fusion food and desserts; near Higashi-Ginza Station.",
    "https://en.ain-soph.jp/ginza"
  ],
  [
    "jp-tokyo-ts",
    "Japan",
    "Tokyo",
    "T’s Tantan · Tokyo Station",
    "vegan",
    "Restaurant",
    "Gransta Tokyo 1F, JR Tokyo Station, 1-9-1 Marunouchi, Chiyoda-ku, Tokyo, Japan",
    "Vegan ramen inside the station ticket gates.",
    "https://visit-chiyoda.tokyo/app/en/spot/preview/910"
  ],
  [
    "jp-kyoto-ain",
    "Japan",
    "Kyoto",
    "AIN SOPH. Journey Kyoto",
    "vegan",
    "Restaurant",
    "538-6 Nakanocho, Shijo-dori Shinkyogoku-dori, Nakagyo-ku, Kyoto 604-8042, Japan",
    "Vegan café and burgers; check dinner opening days.",
    "https://en.ain-soph.jp/journey-kyoto"
  ],
  [
    "vn-hanoi-chabad",
    "Vietnam",
    "Hanoi",
    "Chabad Hanoi · kosher restaurant",
    "kosher",
    "Restaurant & takeaway",
    "98 Tô Ngọc Vân, 3rd floor, Quảng An, Tây Hồ, Hanoi, Vietnam",
    "Walk-ins, pickup and delivery; order delivery at least an hour ahead. Friday delivery should be ordered Thursday.",
    "https://www.jewishhanoi.com/templates/articlecco_cdo/aid/2587320/jewish/About-Us.htm"
  ],
  [
    "vn-hcm-kosher-saigon",
    "Vietnam",
    "Ho Chi Minh City",
    "Kosher Saigon · Chabad",
    "kosher",
    "Restaurant & grocery",
    "5A Nguyen Dinh Chieu, Da Kao, District 1, Ho Chi Minh City, Vietnam",
    "Dine-in, takeaway, delivery and groceries; supervised by Rabbi Menachem Hartman.",
    "https://www.jewishvietnam.com/templates/articlecco_cdo/aid/5718785/jewish/Chabad-HCMC.htm"
  ],
  [
    "vn-hoian-chabad",
    "Vietnam",
    "Hoi An",
    "Chabad Hoi An · kosher restaurant",
    "kosher",
    "Restaurant",
    "570A Cửa Đại, Cẩm Châu, Hoi An, Quảng Nam, Vietnam",
    "Restaurant and Shabbos meals; confirm hours and reserve Shabbos meals.",
    "https://www.jewishhanoi.com/templates/articlecco_cdo/aid/2587320/jewish/About-Us.htm"
  ],
  [
    "vn-hoian-kurumi",
    "Vietnam",
    "Hoi An",
    "KURUMI · Hoi An",
    "vegan",
    "Restaurant & café",
    "187 Ly Thuong Kiet, Hoi An, Vietnam",
    "Fully plant-based meals and desserts.",
    "https://kurumi.vn/en"
  ],
  [
    "vn-hoian-rau",
    "Vietnam",
    "Hoi An",
    "Rau Ơi Eatery",
    "vegetarian",
    "Restaurant",
    "110 Tran Nhan Tong, Hoi An Dong Ward, Da Nang City, Vietnam",
    "Vegetarian Vietnamese food with vegan choices.",
    "https://rauoieatery.com/"
  ],
  [
    "vn-hanoi-achi",
    "Vietnam",
    "Hanoi",
    "Achi Vegan House",
    "vegan",
    "Restaurant",
    "50 Thuy Khue Street, Tay Ho, Hanoi 100000, Vietnam",
    "Vietnamese plant-based dishes.",
    "https://www.achiveganhouse.com/en"
  ],
  [
    "lk-weligama-chabad",
    "Sri Lanka",
    "Weligama",
    "Chabad Weligama · kosher restaurant",
    "kosher",
    "Restaurant & Shabbos meals",
    "17 Buhari Masjid Rd, Weligama, Sri Lanka",
    "Restaurant, Shabbos packages and meals; order packages by Thursday evening; confirm seasonal hours.",
    "https://chabadweligama.com/"
  ],
  [
    "lk-colombo-chabad",
    "Sri Lanka",
    "Colombo",
    "Chabad Colombo · Shabbos meals",
    "kosher",
    "Shabbos meals",
    "70 Green Path, Colombo 00700, Sri Lanka",
    "Confirm meal reservations and weekday food availability before arriving.",
    "https://chabadsrilanka.org/en/"
  ],
  [
    "lk-ella-chabad",
    "Sri Lanka",
    "Ella",
    "Chabad Ella · Shabbos meals",
    "kosher",
    "Shabbos meals",
    "Club Villa, Ella, Sri Lanka",
    "Shabbos meals listed by the Sri Lanka Chabad network; confirm dates and arrangements.",
    "https://chabadsrilanka.org/en/"
  ]
];
const foodCommunity={
  "chabad-th-samui": [
    "Koh Samui",
    "Restaurant & Shabbos meals"
  ],
  "chabad-th-phuket": [
    "Phuket",
    "Restaurant & grocery"
  ],
  "chabad-th-chiangmai": [
    "Chiang Mai",
    "Restaurant & takeaway"
  ],
  "chabad-mx-playa-brod": [
    "Playa del Carmen",
    "Kosher market & Shabbos meals"
  ],
  "chabad-pe-cusco": [
    "Cusco",
    "Restaurant"
  ],
  "chabad-pt-cascais": [
    "Cascais",
    "Shabbos meals by reservation"
  ],
  "chabad-in-goa": [
    "Palolem",
    "Seasonal kosher restaurant"
  ],
  "chabad-jp-tokyo-takanawa": [
    "Tokyo",
    "Shabbos meals by reservation"
  ]
};
export const foodPlaces=[...foodSeed.map(([id,country,city,name,diet,service,address,note,source])=>({id:'food:'+id,country,city,name,diet,service,address,note,source,checked:'2026-12-24'})),...communityRecords.filter(r=>foodCommunity[r.id]&&r.address).map(r=>({id:'food:'+r.id,communityId:r.id,country:r.country,city:foodCommunity[r.id][0],name:r.name,diet:'kosher',service:foodCommunity[r.id][1],address:r.address+', '+r.country,note:r.general.filter(x=>/meal|restaurant|food|market|grocery/i.test(x)).join(' · '),source:r.website,checked:r.checked,whatsapp:r.whatsapp||''}))];
export function foodRows(country,city='',diet='all'){return foodPlaces.filter(r=>r.country.toLowerCase()===String(country||'').toLowerCase()&&(!city||r.city===city)&&(diet==='all'||r.diet===diet)).sort((a,b)=>a.city.localeCompare(b.city)||foodKinds.indexOf(a.diet)-foodKinds.indexOf(b.diet)||a.name.localeCompare(b.name));}
export function foodMapUrl(r){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r.name+', '+r.address);}
export function foodMapCsv(rows){const quote=x=>{let v=String(x??'');if(/^[=+@-]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"';};return [['Name','Address','City','Country','Category','Service','Kashrut','Notes','Source','Checked'],...rows.filter(r=>r.address&&foodKinds.includes(r.diet)).map(r=>[r.name,r.address,r.city,r.country,foodLabels[r.diet],r.service,r.diet==='kosher'?'Kosher service reported by community; confirm current supervision':'No kosher certification verified',r.note,r.source,r.checked])].map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';}
export function foodAsPlace(r){return {...r,category:'food',description:r.service+' · '+r.note+(r.diet==='kosher'?'':' · No kosher certification verified'),area:r.city};}
export function foodAsActivity(r){return {id:r.id,routeId:'food',stopId:r.id,title:r.name,country:r.country,place:r.city+', '+r.country,address:r.address,description:foodAsPlace(r).description,category:'food',diet:r.diet,source:r.source,canonicalRef:r.id};}

export function foodPreferenceKinds(value){return value==='all'?foodKinds:value==='kosher-vegan'?['kosher','vegan']:value==='vegan'?['vegan']:value==='vegetarian'?['vegan','vegetarian']:['kosher'];}
export function filterDayFood(rows,base,pref){const allowed=foodPreferenceKinds(pref),key=String(base||'').toLowerCase().trim();return rows.filter(r=>allowed.includes(r.diet)).sort((a,b)=>Number(!!key&&key.includes(b.city.toLowerCase()))-Number(!!key&&key.includes(a.city.toLowerCase()))||a.city.localeCompare(b.city)||foodKinds.indexOf(a.diet)-foodKinds.indexOf(b.diet));}
export function localDayFood(rows,base,pref){const key=String(base||'').toLowerCase().trim();return key?filterDayFood(rows,base,pref).filter(r=>key.includes(r.city.toLowerCase())):[];}
export function insertTimedMeal(rows,stop){const next=[...rows];const index=stop.time?next.findIndex(r=>/^\d\d:\d\d$/.test(r.time||'')&&r.time>stop.time):-1;next.splice(index>=0?index:next.length,0,stop);return next;}

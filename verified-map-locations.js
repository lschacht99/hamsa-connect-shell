// Audited public venue pin evidence, checked 2026-12-28. No city center or nonpublic address used.
const p=(lat,lng,coordinateSource)=>({lat,lng,coordinateSource,coordinateChecked:'2026-12-28'});
export const verifiedCommunityLocations={
 'jp-kyoto-chabad':p(35.0161782,135.7885451,'https://www.chabadkyoto.com/visitors/contact'),
 'vn-hanoi-chabad':p(21.0676578,105.8213703,'https://chabadvietnam.co.il/en/BranchHanoi'),
 'vn-hoian-chabad':p(15.8836316,108.3254171,'https://www.openstreetmap.org/node/14524795691'),
 'lk-weligama-chabad':p(5.9742452,80.4323009,'https://chabadweligama.com/'),
 'lk-ella-chabad':p(6.87435,81.049304,'https://www.totallyjewishtravel.com/synagogue-chabad-ella-sri-lanka-ella-sri-lanka-Reviews.html'),
 'cz-prague-grill':p(50.091646,14.4211174,'https://www.openstreetmap.org/node/296511211'),
 'th-phangan-chabad':p(9.73188,100.014,'https://www.lubavitch.com/centers/7108089'),
 'th-pai-chabad':p(19.3568,98.44,'https://www.lubavitch.com/centers/4923271'),
 'pe-lima-chabad':p(-12.0978214,-77.0552691,'https://www.openstreetmap.org/way/1528635143'),
 'chabad-th-samui':p(9.52249,100.0571343,'https://www.totallyjewishtravel.com/Kosher_Restaurant-TE63239-koh_samui_meat_restaurant-Reviews-ko_samui_thailand.html'),
 'chabad-th-phuket':p(7.9019199,98.3005045,'https://www.openstreetmap.org/node/4535488691'),
 'chabad-mx-playa-brod':p(20.6245788,-87.0777149,'https://www.openstreetmap.org/node/14165016551'),
 'chabad-pe-cusco':p(-13.5189797,-71.9846811,'https://www.openstreetmap.org/node/4504342690'),
 'chabad-pt-cascais':p(38.6995637,-9.4431212,'https://www.openstreetmap.org/way/1262548825'),
 'chabad-in-goa':p(15.0127904,74.0244974,'https://goanearby.in/map/?place=beit-chabad'),
 'chabad-mx-cozumel':p(20.5097682,-86.9496198,'https://www.totallyjewishtravel.com/Synagogues-TE62803-chabad_of_cozumel_mexico-shul-cozumel_riviera_maya-Minyan.html'),
 'chabad-mx-cancun':p(21.1031613,-86.7653435,'https://www.jewishcancun.com/'),
 'th-bkk-ohr':p(13.7617471,100.4932958,'https://www.openstreetmap.org/node/10170970517'),
 'chabad-th-chiangmai':p(18.7767996,98.9993219,'https://www.openstreetmap.org/node/4822428622'),
 'chabad-jp-tokyo-takanawa':p(35.6408747,139.7375026,'https://www.openstreetmap.org/node/7097742679'),
 'vn-hcm-kosher-saigon':p(10.7892923,106.7014657,'https://www.openstreetmap.org/node/3902968379'),
 'lk-colombo-chabad':p(6.9116611,79.8554115,'https://www.openstreetmap.org/node/4707998217'),
 'kh-phnompenh-chabad':p(11.56058,104.93418,'https://www.openstreetmap.org/way/1042082469')
};
export const verifiedHotelLocations={
 'sl-weligama':p(5.97459,80.43208,'https://www.trip.com/hotels/weligama-hotel-detail-14457663/shan-s-homestay/'),
 'sl-colombo':p(6.9121234,79.8552933,'https://www.openstreetmap.org/way/530743804'),
 'sl-ella':p(6.8709425,81.0566174,'https://www.openstreetmap.org/node/11584501669'),
 'thai-bangkok':p(13.7615088,100.4964649,'https://www.openstreetmap.org/way/169953613'),
 'thai-chiangmai':p(18.7834893,98.9998738,'https://www.openstreetmap.org/way/301472018'),
 'thai-samui':p(9.56473,100.01858,'https://all.accor.com/hotel/6688/index.en.shtml')
};
const alias={
 'thailand|Chabad Bangkok':'th-bkk-ohr','thailand|Chabad Chiang Mai':'chabad-th-chiangmai','thailand|Chabad Phuket':'chabad-th-phuket','thailand|Chabad Koh Samui':'chabad-th-samui','japan|Chabad Tokyo':'chabad-jp-tokyo-takanawa','japan|Chabad Kyoto':'jp-kyoto-chabad','vietnam|Chabad Hanoi':'vn-hanoi-chabad','vietnam|Hoi An Jewish / Chabad contact':'vn-hoian-chabad','vietnam|Chabad Ho Chi Minh City':'vn-hcm-kosher-saigon','portugal|Casa Chabad Portugal':'chabad-pt-cascais','peru|Chabad Cusco':'chabad-pe-cusco','peru|Chabad Lima':'pe-lima-chabad','india|Chabad Goa · Palolem':'chabad-in-goa','sri-lanka|Chabad Weligama':'lk-weligama-chabad','sri-lanka|Chabad Ella':'lk-ella-chabad','sri-lanka|Chabad Colombo':'lk-colombo-chabad'
};
export function guideCommunityPin(country,place){return verifiedCommunityLocations[alias[country+'|'+place.name]||place.communityId]||null;}

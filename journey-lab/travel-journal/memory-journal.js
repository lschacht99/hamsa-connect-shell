/* Rich stop memories for the continuous journey prototype.
   All first-person writing is fictional demonstration content. Photographs are
   licensed place images or clearly disclosed generated demo uploads, never evidence of an actual visit. */
(function(){
'use strict';
const records={
 'Rambuttri Village Inn & Plaza':{
  title:'Getting settled in the old town',
  paragraphs:[
   'The first few hours of a trip are always a blur. After getting through the airport and into Bangkok, I wanted to get rid of the luggage before doing anything else. Having a base in the old town made that first morning feel much less overwhelming. We took a minute to get organized, checked what we needed for the day, and went out with just a small bag.',
   'I’ve learned that I enjoy a new city much more when I don’t try to fit a whole itinerary into the arrival day. Rambuttri was a useful starting point for a wander toward the river and a kosher dinner later. No big expectations, just enough time to get our bearings.'
  ],
  tips:['Ask the hotel about early bag storage if your room won’t be ready when you land.','Pin the hotel and kosher food location in your offline map before heading out.','If you are staying over Shabbos, ask in advance about mechanical room access, lighting and walking routes.'],
  website:'https://www.khaosan-hotels.com/location.html',websiteLabel:'Hotel information',venue:true
 },
 'Wat Arun':{
  title:'First light on the river',
  paragraphs:[
   'Wat Arun was the first place I really felt that we were in Bangkok. I loved the view across the river, but what struck me most was how many little details you could notice once you stopped rushing. The tall spire looks completely different from nearby: tiny patterns, colors and bits of ceramic that you cannot see in a wide photograph.',
   'I gave myself time to just look at the architecture and the water. It made a wonderful first stop before the heat and traffic built up. I could have happily taken another loop along the river instead of rushing to a new attraction.'
  ],
  tips:['Go early or choose a quieter time for the river and lower heat.','Wear clothing appropriate for a religious site; admire the architecture from public areas and follow local visitor rules.','If visiting on Shabbos is not appropriate for your plans, schedule it before or after and keep the day focused on walking nearby.'],
  context:'Historic riverfront temple complex on Bangkok’s west bank. Visitor access and etiquette can change.'
 },
 'Chao Phraya River':{
  title:'The city from the water',
  paragraphs:[
   'After a lot of walking, the boat ride felt like an activity in its own right. I loved seeing the buildings slide past and catching glimpses of small houses tucked between the larger ones. The water was busy but the pace felt surprisingly relaxed compared with the road.',
   'My favorite part was just taking in the breeze without needing to plan the next five minutes. I would absolutely build in some extra river time on a return trip, including a riverfront pause before heading to Chinatown.'
  ],
  tips:['Check the boat’s route and the actual pier name, not just the nearest river marker.','Carry small bills and keep valuables secure near busy boarding points.','Allow a little extra time for queues and the return crossing rather than chaining stops too tightly.'],
  context:'Chao Phraya is a river corridor through Bangkok; the map pin is a representative observation point, not a confirmed boat departure pier.'
 },
 'Yaowarat Chinatown':{
  title:'A little neon at the end of the day',
  paragraphs:[
   'Chinatown changed as the day turned into evening. I found myself stopping for the signs, old shop fronts and tiny side streets, especially when the neon started to come on. There was a wonderful feeling that the street was putting on a show all by itself.',
   'I treated this as a photography and wandering stop rather than a dinner stop, since we wanted to keep our own kosher food plans. It was nice not to feel rushed to eat somewhere. We took our time, enjoyed the atmosphere, and headed back toward the community meal when we were ready.'
  ],
  tips:['The streets get busy, so pick a meeting point and keep bags close.','Many food stalls are not kosher. Eat beforehand, carry kosher snacks, or arrange dinner separately.','Explore the main road and smaller lanes while staying aware of traffic; choose a simple return route.'],
  context:'Yaowarat Road and nearby streets form the lively center of Bangkok’s historic Chinatown.'
 },
 'Ohr Menachem Chabad':{
  title:'A familiar dinner far from home',
  paragraphs:[
   'After such a colorful, noisy day, sitting down for a proper meal in a Jewish setting was a different kind of relief. It felt good to stop balancing maps, bags and decisions for a while and simply enjoy being together over dinner.',
   'I would plan this more intentionally next time. When traveling kosher in a new city, knowing where the actual meals are and whether I need to order in advance makes the rest of the itinerary so much easier. I’d treat this as a fixed anchor in the evening rather than a last-minute detour.'
  ],
  tips:['Confirm the current kosher restaurant, meal hours and ordering requirements directly with Chabad.','If traveling around Shabbos or Yom Tov, check whether meals require registration and confirm your kosher standards.','Ask about food to take away for the next day’s itinerary, and confirm the exact location before you go.'],
  website:'https://www.jewishthailand.com/templates/articlecco_cdo/aid/4376348/jewish/Kosher-Food-in-Bangkok.htm',websiteLabel:'Chabad kosher food details',venue:true
 },
 'Bangkok National Museum':{
  title:'A morning to look more closely',
  paragraphs:[
   'I was ready for a slower start after our first day. The museum gave me a chance to understand something of the city beyond the streets and landmarks. What I enjoyed most were the buildings and the intricate workmanship; I kept discovering things I would have completely missed if I’d rushed through.',
   'I didn’t attempt to read every display. Instead, I chose a few sections and took my time. It made the afternoon feel more restful too, because we’d already enjoyed one meaningful experience instead of checking off a long list.'
  ],
  tips:['Confirm opening days and last entry on the official listing before going.','Pick a few galleries rather than trying to cover every collection.','Follow the museum’s posted photography and religious-art etiquette; plan a water and lunch break afterwards.'],
  website:'https://www.tourismthailand.org/Attraction/national-museum'
 },
 'Jim Thompson House':{
  title:'A hidden garden house',
  paragraphs:['The change from the city streets to the shaded garden and teak buildings felt immediate. I loved looking at the courtyards and details of the architecture, and imagining how the various spaces fit together.','It was a pleasant place to take a breath in the middle of the city. I would give it an unhurried afternoon and enjoy the surrounding neighborhood on foot.'],
  tips:['Check current guided tour slots and access requirements before arriving.','Allow time around the house and garden rather than booking back-to-back stops.','Keep food plans separate and ask about photography rules inside the house.'],
  website:'https://jimthompsonhouse.org/visitor-information/'
 },
 'Benjakitti Park':{
  title:'An evening above the wetlands',
  paragraphs:[
   'This park was one of my favorite surprises. After a day in Bangkok I expected another crowded city spot, but the walking paths, pools and greenery made it feel like a little break from the streets outside. The skyline is still right there, which is what makes the contrast so beautiful.',
   'I stayed until the late light softened the buildings reflected in the water. This is the kind of stop I would happily leave open-ended: take a short walk if you’re tired, or keep wandering if the weather is good. It made the city feel much more balanced.'
  ],
  tips:['Aim for a late afternoon walk in cooler weather and softer light.','Bring water and shoes comfortable for elevated walkways and paths.','Choose a simple return meeting point and keep an eye on park closing notices.'],
  website:'https://www.tourismthailand.org/attraction/benchakiti-park'
 },
 'Dusit Princess Chiang Mai':{
  title:'Getting our energy back after the train',
  paragraphs:[
   'Reaching Chiang Mai felt like entering a new part of the trip. After the journey north I was not in the mood for a complicated sightseeing day. We wanted somewhere to leave the bags and refresh before finding dinner.',
   'The most useful thing was giving ourselves permission not to do too much. A hotel base near the city made it easy to make a simple plan, arrange the next morning’s food and look forward to getting out into the mountains.'
  ],
  tips:['Confirm check-in or bag storage around your train’s actual arrival time.','Ask about room refrigeration if storing your own kosher provisions.','Check the route to Chabad and the logistics for an early departure before finalizing transport.'],
  website:'https://www.dusit.com/dusitprincess-chiangmai/',websiteLabel:'Hotel information',venue:true
 },
 'Chabad Chiang Mai':{
  title:'Kosher food makes the rest of the trip possible',
  paragraphs:[
   'Having a dependable meal stop gave me room to focus on the Thailand experience rather than thinking about food for every hour of the day. We kept our plans simple: enjoy dinner, confirm what we would need for the mountains, and get organized for an early start.',
   'I would make this the planning anchor in Chiang Mai. Arrange the food that suits your particular kosher requirements, including a packed lunch for the day trip, rather than assuming you’ll find something suitable near the waterfall or gardens.'
  ],
  morning:[
   'We were heading into the mountains for a full day so this morning was all about getting organized before the drive. Knowing we had food sorted meant we could enjoy the gardens and forest paths without needing to work out where to eat later.',
   'Next time I would confirm the packed order the previous evening, bring enough water and a way to keep the food at the appropriate temperature. It is such a small bit of preparation that changes the whole day.'
  ],
  tips:['Confirm the restaurant schedule and takeaway or packed-meal options in advance.','If arranging packed food, check what is suitable for your kosher standards and appropriate food storage.','Register for Shabbos or holiday meals ahead of time when required.'],
  website:'https://chabadthailand.co.il/houses/chiang-mai/',websiteLabel:'Chabad meal and contact information',venue:true
 },
 'Doi Suthep':{
  title:'Climbing out of the city',
  paragraphs:[
   'The drive up into the mountains felt like part of the experience. The air was cooler than it had been in the city and everything around us became greener. I loved the quiet of looking out over Chiang Mai from above.',
   'There are beautiful architectural details around the hilltop site, but I also enjoyed the surrounding mountain setting. I would leave enough time for the road up and back; a view is much more enjoyable when you don’t have one eye on the clock.'
  ],
  tips:['Start early to avoid the hottest part of the day, and check visibility before setting out.','Wear comfortable shoes and bring a light layer for the higher elevation.','Treat religious spaces respectfully, follow posted access rules, and choose the exterior or public viewpoint areas that fit your visit.'],
  context:'Mountain west of Chiang Mai. The nearby Wat Phra That Doi Suthep is a historic temple site; the view and architecture are the focus here.'
 },
 'Queen Sirikit Botanic Garden':{
  title:'Lost in the greenhouses',
  paragraphs:[
   'I spent an unexpectedly long time in the gardens. It felt completely different from the mountain viewpoint: here, instead of looking out at the whole city, I was looking closely at plants, flowers and the changing shapes of the leaves. The planted areas gave us a reason to slow down.',
   'I could have happily made this a longer visit on its own. My favorite way to approach it would be to decide which garden sections matter most, leave space for the canopy or forest paths if they’re open, and make sure we still have enough time for the waterfall afterwards.'
  ],
  tips:['Review the garden layout and access to the canopy walk or greenhouse sections before your visit.','Allow for distances between garden areas instead of assuming everything is a short walk.','Pack kosher food and water for the whole day, and wear shoes suitable for outdoor paths.'],
  website:'https://botanic.qsbg.org/about-us/contact-us'
 },
 'Mae Sa Waterfall':{
  title:'Listening to the water',
  paragraphs:[
   'This was a wonderful way to finish our northern day trip. By that point we had already seen mountain views and carefully planted gardens, and I appreciated a place that was just forest, rocks and the sound of water. I found myself putting away my phone and enjoying the quiet instead of trying to get another perfect photograph.',
   'I would give a waterfall stop enough flexibility to suit the day: walk to a few viewpoints if the paths are open, or take a shorter walk if it has rained. It was less about seeing every cascade and more about having a little space before returning to Chiang Mai.'
  ],
  tips:['Paths and rocks can be slippery, especially after rain; stay on marked routes.','Check local access, water conditions and park rules, and don’t assume swimming is safe.','Keep your return timing flexible so you don’t feel forced to rush a forest walk.'],
  website:'https://www.tourismthailand.org/Attraction/mae-sa-waterfall'
 },
 'ibis Phuket Patong':{
  title:'A new base, a completely new pace',
  paragraphs:[
   'Coming from Chiang Mai to Phuket felt like a change of seasons in the middle of the trip. After landing, I didn’t want to push straight into sightseeing. We needed a place to drop the bags, get oriented and decide what would make a relaxing first afternoon.',
   'I would take the same approach next time: choose the hotel based on what we actually plan to do, not just on how good it looks in a photograph. A base near the area where we want to spend time, with sensible transportation and kosher logistics, makes a big difference.'
  ],
  tips:['Confirm airport transfer options and check-in or luggage storage before arrival.','Ask about the room’s refrigerator, accessibility and any needs you have for Shabbos.','Verify walking distances and actual kosher food arrangements separately from the hotel listing.'],
  website:'https://all.accor.com/hotel/6538/index.en.shtml',websiteLabel:'Official hotel details',venue:true
 },
 'Thai Hua Museum':{
  title:'Discovering another side of Phuket',
  paragraphs:[
   'The old town was a lovely way to begin the Phuket part of the trip. It reminded me that there’s much more to the island than a beach. The museum building and the streets nearby made me curious about the people who had made Phuket their home.',
   'I would give this visit a little extra time to walk around Old Town afterwards. The painted shophouses and details in the architecture were just as interesting to notice at a slower pace. It felt like a gentle arrival day, before heading toward the coast for the final day.'
  ],
  tips:['Check museum hours and ticket requirements before coming from Patong or elsewhere on the island.','Combine the museum with a short Old Town walk rather than a packed sightseeing schedule.','Keep dinner plans separate and confirm any kosher food arrangements in advance.'],
  website:'https://www.tourismthailand.org/attraction/phuket-thai-hua-museum'
 },
 'Karon Viewpoint':{
  title:'Three bays in one glance',
  paragraphs:['I loved the moment the coastline came into view from higher up. The hills, beach shapes and different colors of the sea made me stop for longer than I had expected.','This is the kind of visit I would combine with a coastal drive, giving myself time for a short photo stop without rushing the rest of the day.'],
  tips:['Check weather and visibility before making the drive.','Allow a safe place to stop; leave a little transport time between beaches.','Bring water, and avoid climbing outside marked viewpoint areas.'],
  website:'https://www.tourismthailand.org/Attraction/karon-viewpoint'
 },
 'Nai Harn Beach':{
  title:'A whole afternoon with the ocean',
  paragraphs:[
   'By our last day, I really wanted a stretch of time without a schedule. Nai Harn was the perfect kind of pause: a pretty bay, the sound of waves and all the little things you notice when you’re not rushing to the next place.',
   'I would leave several hours for this stop rather than planning it as a quick photo opportunity. We could sit in the shade, have our own lunch, go for a gentle walk and decide in the moment whether to do anything else. It was exactly the slower ending I wanted.'
  ],
  tips:['Check beach flags, weather and current conditions; don’t swim if unsafe or restricted.','Bring drinking water, shade and your own kosher food if needed.','Leave the afternoon open enough to enjoy the beach, then give yourself time to reach the cape for sunset.'],
  website:'https://www.tourismthailand.org/attraction/hat-nai-han'
 },
 'Phuket International Airport':{
  title:'One more goodbye before the flight',
  paragraphs:[
   'Leaving the island felt a little bittersweet. We had packed up everything from the hotel and had time to think about the small moments that made this trip memorable. Rather than squeezing in one more excursion, I wanted a calm departure and enough time to get to the airport without stress.',
   'I always feel better when the last leg of a journey is straightforward: confirm the transfer, check the flight information, keep the documents and kosher food where I can reach them, and give myself a little time to simply wait.'
  ],
  tips:['Check your flight’s terminal, airline check-in requirements and current airport information.','Allow extra time for road traffic from Patong or other parts of Phuket.','Keep travel documents, medicines and suitable kosher snacks in your carry-on, and follow current security rules.'],
  websiteLabel:'Airport information',venue:true
 },
 'Promthep Cape':{
  title:'One last sunset',
  paragraphs:[
   'I saved this moment for the end of the trip. Looking out over the sea as the light changed, I thought about how different our first day in Bangkok had felt from this last afternoon in Phuket. We had followed a river, traveled through mountains and then reached the coast; now there was nothing left to rush toward.',
   'I would arrive before sunset so there is time to find a comfortable spot and just watch the scenery. The best part of this last stop was not the photograph but the feeling of finishing the journey together.'
  ],
  tips:['Look up the local sunset time and plan to arrive before it.','Stay on marked, safe paths near cliffs and avoid exposed areas in poor weather.','Arrange your return transportation early enough so the evening ends comfortably.'],
  website:'https://www.tourismthailand.org/attraction/laem-phromthep'
 }
};
// Additional images are exact place matches or specifically captioned nearby context.
const extras={"Wat Arun":[{"url":"journal-photos/wat-arun-1.webp","caption":"Entrance to Wat Arun’s ordination hall","source":"https://commons.wikimedia.org/wiki/File:Wat_Arun_or_the_Temple_of_Dawn_Photo_Don_Ramey_Logan.jpg","author":"Don Ramey Logan","licenseName":"CC BY-SA 3.0","license":"https://creativecommons.org/licenses/by-sa/3.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Wat Arun or the Temple of Dawn Photo Don Ramey Logan.jpg"},{"url":"journal-photos/wat-arun-2.webp","caption":"Detail of the temple’s illustrated guardians","source":"https://commons.wikimedia.org/wiki/File:20171201_Wat_Arun_Bangkok_6443_DxO.jpg","author":"Jakub Hałun","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:20171201 Wat Arun Bangkok 6443 DxO.jpg"}],"Chao Phraya River":[{"url":"journal-photos/bangkok-river-1.webp","caption":"Long motorboat on the Chao Phraya","source":"https://commons.wikimedia.org/wiki/File:Long_motorboat_on_the_Chao_Phraya_River_in_Bangkok.jpg","author":"Grendelkhan","licenseName":"CC BY-SA 3.0","license":"https://creativecommons.org/licenses/by-sa/3.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Long motorboat on the Chao Phraya River in Bangkok.jpg"},{"url":"journal-photos/bangkok-river-2.webp","caption":"Riverfront skyline from a boat","source":"https://commons.wikimedia.org/wiki/File:Approaching_Iconsiam_from_Chao_Phraya_River,_Bangkok.jpg","author":"Slyronit","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Approaching Iconsiam from Chao Phraya River, Bangkok.jpg"}],"Yaowarat Chinatown":[{"url":"journal-photos/chinatown-1.webp","caption":"Souvenir stalls on Yaowarat Road","source":"https://commons.wikimedia.org/wiki/File:2016_Bangkok,_Dystrykt_Samphanthawong,_Ulica_Yaowarat,_Chi%C5%84skie_pami%C4%85tki_(06).jpg","author":"Marcin Konsek","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:2016 Bangkok, Dystrykt Samphanthawong, Ulica Yaowarat, Chińskie pamiątki (06).jpg"},{"url":"journal-photos/chinatown-2.webp","caption":"Street life on Yaowarat Road","source":"https://commons.wikimedia.org/wiki/File:2016_Bangkok,_Dystrykt_Samphanthawong,_Ulica_Yaowarat_(14).jpg","author":"Marcin Konsek","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:2016 Bangkok, Dystrykt Samphanthawong, Ulica Yaowarat (14).jpg"}],"Bangkok National Museum":[{"url":"journal-photos/national-museum-1.webp","caption":"The museum’s Red Mansion","source":"https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum_-_2017-06-11_(012).jpg","author":"Iudexvivorum","licenseName":"CC0","license":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Bangkok National Museum - 2017-06-11 (012).jpg"},{"url":"journal-photos/national-museum-2.webp","caption":"Display at Itsara Winitchai Hall","source":"https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum_-_2017-06-11_(042).jpg","author":"Iudexvivorum","licenseName":"CC0","license":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Bangkok National Museum - 2017-06-11 (042).jpg"}],"Benjakitti Park":[{"url":"journal-photos/benjakitti-1.webp","caption":"Benjakitti Forest Park","source":"https://commons.wikimedia.org/wiki/File:Benjakitti_Forest_Park_(I).jpg","author":"This Photo was taken by    Supanut Arunoprayote   .\n \n Feel free to use any of my images, but please mention me as the author and may send me a  message.    (สามารถใช้ภาพได้อิสระ แต่กรุณาใส่เครดิตผู้ถ่ายและอาจส่ง ข้อความบอกกล่าวด้วย )      \n    \n \n  ","licenseName":"CC BY 4.0","license":"https://creativecommons.org/licenses/by/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Benjakitti Forest Park (I).jpg"},{"url":"journal-photos/benjakitti-2.webp","caption":"Elevated paths through tropical planting","source":"https://commons.wikimedia.org/wiki/File:Parc_Benjakitti_7.jpg","author":"Welcome to Thailand","licenseName":"CC0","license":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Parc Benjakitti 7.jpg"}],"Doi Suthep":[{"url":"journal-photos/doi-suthep-1.webp","caption":"Bells at Wat Phra That Doi Suthep","source":"https://commons.wikimedia.org/wiki/File:Bell_rack_at_Wat_Doi_Suthep.jpg","author":"Rlevse","licenseName":"Public domain","license":"","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Bell rack at Wat Doi Suthep.jpg"},{"url":"../../photos/catalog/pesach-chiangmai-2.webp","caption":"Wat Phra That Doi Suthep on the mountain","author":"JJ Harrison (https://www.jjharrison.com.au/)","source":"https://commons.wikimedia.org/wiki/File:Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg","license":"https://creativecommons.org/licenses/by-sa/3.0","licenseName":"CC BY-SA 3.0","changes":"Resized and converted to WebP; displayed cropped to fit."}],"Queen Sirikit Botanic Garden":[{"url":"journal-photos/botanic-garden-1.webp","caption":"Ficus racemosa in the garden","source":"https://commons.wikimedia.org/wiki/File:Ficus_racemosa_at_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2704.jpg","author":"User:Amada44","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Ficus racemosa at Queen Sirikit Botanic Garden - Chiang Mai 2013 2704.jpg"},{"url":"journal-photos/botanic-garden-2.webp","caption":"Medinilla blooms in the garden","source":"https://commons.wikimedia.org/wiki/File:Plants_at_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2558.jpg","author":"User:Amada44","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Plants at Queen Sirikit Botanic Garden - Chiang Mai 2013 2558.jpg"}],"Mae Sa Waterfall":[{"url":"journal-photos/mae-sa-1.webp","caption":"Forest bridge at Mae Sa Waterfall","source":"https://commons.wikimedia.org/wiki/File:A_wooden_bridge_at_Mae_Sa_Waterfall_in_Doi_Sutheup-Doi_Pui_National_Park.jpg","author":"Salai Rungtoi","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:A wooden bridge at Mae Sa Waterfall in Doi Sutheup-Doi Pui National Park.jpg"},{"url":"journal-photos/mae-sa-2.webp","caption":"Water cascading at Mae Sa","source":"https://commons.wikimedia.org/wiki/File:Mae_Sa_Waterfall_2025.jpg","author":"Wanchai.chet","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Mae Sa Waterfall 2025.jpg"}],"Thai Hua Museum":[{"url":"journal-photos/thai-hua-1.webp","caption":"Thai Hua Museum at night","source":"https://commons.wikimedia.org/wiki/File:Phuket_Thai_Hua_Museum_at_night.jpg","author":"Deepak-nsk","licenseName":"CC0","license":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Phuket Thai Hua Museum at night.jpg"},{"url":"../../photos/catalog/pesach-phuket-2.webp","caption":"Nearby Soi Rommanee, Old Phuket Town","author":"Christophe95","source":"https://commons.wikimedia.org/wiki/File:Soi_Rommanee,_Phuket_Town.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."}],"Nai Harn Beach":[{"url":"journal-photos/nai-harn-1.webp","caption":"Panorama over Nai Harn Bay","source":"https://commons.wikimedia.org/wiki/File:Naiharn_Bay_Panorama.jpg","author":"Masksaver","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Naiharn Bay Panorama.jpg"},{"url":"journal-photos/nai-harn-2.webp","caption":"Golden evening at Nai Harn Beach","source":"https://commons.wikimedia.org/wiki/File:Phuket_-_Nai_Harn_Beach_022.jpg","author":"ADwarf","licenseName":"Public domain","license":"","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Phuket - Nai Harn Beach 022.jpg"}],"Promthep Cape":[{"url":"journal-photos/promthep-1.webp","caption":"Promthep Cape, Phuket","source":"https://commons.wikimedia.org/wiki/File:Laem_Phromthep,_Phuket_03102016.jpg","author":"Jeanvenotella","licenseName":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:Laem Phromthep, Phuket 03102016.jpg"},{"url":"journal-photos/promthep-2.webp","caption":"Another view of Promthep’s coastline","source":"https://commons.wikimedia.org/wiki/File:PhromThep_Rawai_2015_december_-_panoramio.jpg","author":"Roma Neus","licenseName":"CC BY 3.0","license":"https://creativecommons.org/licenses/by/3.0","changes":"Resized and converted to WebP; displayed cropped to fit.","title":"File:PhromThep Rawai 2015 december - panoramio.jpg"}]};
const sourceDefaults={"discovery/bangkok-chinatown":{"author":"Deepak-nsk","source":"https://commons.wikimedia.org/wiki/File:Chinatown_in_Bangkok_%28Yaowarat%29_at_night.jpg","license":"https://creativecommons.org/publicdomain/zero/1.0/","licenseName":"CC0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/bangkok-river":{"author":"Vyacheslav Argenberg","source":"https://commons.wikimedia.org/wiki/File:Chao_Phraya_River%2C_Boats%2C_Bangkok%2C_Thailand.jpg","license":"https://creativecommons.org/licenses/by/4.0/","licenseName":"CC BY 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/wat-arun":{"author":"Medelam","source":"https://commons.wikimedia.org/wiki/File:Wat_Arun_from_Chao_Phraya_River_%282026%29.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0/","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/ang-thong":{"author":"Badin Limapornvanich","source":"https://commons.wikimedia.org/wiki/File:Layers_of_limestone_islands%2C_Ang_Thong_National_Marine_Park.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0/","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/arashiyama":{"author":"Christophe95","source":"https://commons.wikimedia.org/wiki/File:Katsura_River_and_Togetsukyo.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0/","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/shibuya":{"author":"Zairon","source":"https://commons.wikimedia.org/wiki/File:Tokyo_Shibuya_Crossing_15.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0/","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/fushimi":{"author":"Balon Greyjoy","source":"https://commons.wikimedia.org/wiki/File:20181110_Fushimi_Inari_Torii_1.jpg","license":"https://creativecommons.org/publicdomain/zero/1.0/","licenseName":"CC0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/hanoi":{"author":"Vyacheslav Argenberg","source":"https://commons.wikimedia.org/wiki/File:Vietnam%2C_Hanoi%2C_Life_on_the_streets_of_Hanoi.jpg","license":"https://creativecommons.org/licenses/by/4.0/","licenseName":"CC BY 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/ninh-binh":{"author":"Vyacheslav Argenberg","source":"https://commons.wikimedia.org/wiki/File:Vietnam%2C_Ninh_Binh%2C_Trang_An_River.jpg","license":"https://creativecommons.org/licenses/by/4.0/","licenseName":"CC BY 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/halong":{"author":"David Stanley","source":"https://commons.wikimedia.org/wiki/File:Limestone_Cliffs_of_Ha_Long_Bay.jpg","license":"https://creativecommons.org/licenses/by/4.0/","licenseName":"CC BY 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/hoi-an":{"author":"katiebordner","source":"https://commons.wikimedia.org/wiki/File:Lanterns_in_Hoi_An%2C_Vietnam_%2825708206924%29.jpg","license":"https://creativecommons.org/licenses/by/2.0/","licenseName":"CC BY 2.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/colombo":{"author":"Thilina Alagiyawanna","source":"https://commons.wikimedia.org/wiki/File:A_view_of_Colombo%27s_skyline_from_the_Lotus_Tower.jpg","license":"https://creativecommons.org/publicdomain/zero/1.0/","licenseName":"CC0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/galle":{"author":"Saweetha","source":"https://commons.wikimedia.org/wiki/File:Galle_fort.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0/","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"discovery/doi-suthep":{"author":"Tanawat buatsunthia","source":"https://commons.wikimedia.org/wiki/File:Doi_sutep.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0/","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-bkk-jim-thompson":{"author":"Don Ramey Logan","source":"https://commons.wikimedia.org/wiki/File:Main_House_of_Jim_Thompson_photo_Don_Ramey_Logan.jpg","license":"https://creativecommons.org/licenses/by-sa/3.0/","licenseName":"CC BY-SA 3.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-bkk-benjakitti":{"author":"Poowang","source":"https://commons.wikimedia.org/wiki/File:Benjakitti_Park.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0/","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-bkk-national-museum":{"author":"Supanut Arunoprayote","source":"https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum.jpg","license":"https://creativecommons.org/licenses/by/4.0/","licenseName":"CC BY 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-cm-queen-sirikit-garden":{"author":"Amada44","source":"https://commons.wikimedia.org/wiki/File:The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2651.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0/","licenseName":"CC BY-SA 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-cm-sticky-falls":{"author":"chootrong","source":"https://commons.wikimedia.org/wiki/File:%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_(6).jpg","license":"https://creativecommons.org/licenses/by/3.0/","licenseName":"CC BY 3.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-cm-doi-inthanon":{"author":"Vyacheslav Argenberg","source":"https://commons.wikimedia.org/wiki/File:Doi_Inthanon%2C_View_of_the_mountains%2C_Thailand.jpg","license":"https://creativecommons.org/licenses/by/4.0/","licenseName":"CC BY 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-cm-mae-sa":{"author":"Iscreams","source":"https://commons.wikimedia.org/wiki/File:MAE_SA_WATERFALL.jpg","license":"https://creativecommons.org/licenses/by-sa/3.0/","licenseName":"CC BY-SA 3.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-phuket-promthep":{"author":"edwin.11","source":"https://commons.wikimedia.org/wiki/File:Laem_Phromthep_in_Phuket_(5733622568).jpg","license":"https://creativecommons.org/licenses/by/2.0/","licenseName":"CC BY 2.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-phuket-karon-viewpoint":{"author":"ADwarf","source":"https://commons.wikimedia.org/wiki/File:Karon_View_Point_02.jpg","license":"https://creativecommons.org/publicdomain/mark/1.0/","licenseName":"Public domain","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-phuket-nai-harn":{"author":"Phuket@photographer.net","source":"https://commons.wikimedia.org/wiki/File:Nai_Harn_beach%2C_Phuket_island%2C_Thailand.jpg","license":"https://creativecommons.org/licenses/by/2.0/","licenseName":"CC BY 2.0","changes":"Resized and converted to WebP; displayed cropped to fit."},"catalog/th-phuket-thai-hua":{"author":"Supanut Arunoprayote","source":"https://commons.wikimedia.org/wiki/File:Phuket_Thai_Hua_School_(I).jpg","license":"https://creativecommons.org/licenses/by/4.0/","licenseName":"CC BY 4.0","changes":"Resized and converted to WebP; displayed cropped to fit."}};
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL=value=>{try{let raw=String(value||'').trim();if(!raw)return '';let u=new URL(raw,document.baseURI);return u.protocol==='https:'||u.protocol==='http:'?u.href:''}catch{return ''}};
function licenseLink(name){let m=String(name||'').match(/^CC (BY-SA|BY) ([\d.]+)/i);if(m)return 'https://creativecommons.org/licenses/'+m[1].toLowerCase()+'/'+m[2]+'/';if(/^CC0/i.test(name||''))return 'https://creativecommons.org/publicdomain/zero/1.0/';if(/^Public domain/i.test(name||''))return 'https://creativecommons.org/publicdomain/mark/1.0/';return ''}
function normalizeCredit(c,stop){let o=c&&typeof c==='object'&&c.source&&c.author&&c.licenseName?c:sourceDefaults[stop?.photo];return o&&o.source&&o.author&&o.licenseName?{...o,license:o.license||licenseLink(o.licenseName)}:null}
// Fictional personal uploads: generated from the existing demo traveler reference.
// The journey overview discloses this; catalog destination photos retain separate credits.
const personalPhotos={
 'Wat Arun':[{url:'../travel-journal/personal-photos/wat-arun.webp',caption:'First look across the river'}],
 'Chao Phraya River':[{url:'../travel-journal/personal-photos/chao-phraya.webp',caption:'Windy boat selfie'}],
 'Yaowarat Chinatown':[{url:'../travel-journal/personal-photos/yaowarat.webp',caption:'In the middle of Yaowarat after dark'}],
 'Benjakitti Park':[{url:'../travel-journal/personal-photos/benjakitti.webp',caption:'Our little walk through the park'}],
 'Doi Suthep':[{url:'../travel-journal/personal-photos/doi-suthep.webp',caption:'Up in the mountain air'}],
 'Queen Sirikit Botanic Garden':[{url:'../travel-journal/personal-photos/botanic-garden.webp',caption:'Taking our time in the gardens'}],
 'Mae Sa Waterfall':[{url:'../travel-journal/personal-photos/mae-sa.webp',caption:'Along the forest path'}],
 'Nai Harn Beach':[{url:'../travel-journal/personal-photos/nai-harn.webp',caption:'A very unhurried afternoon'}]
};
// Published demo contributions are attached to a particular visit, not a place.
const people={miri:{name:'Miri Kaplan',short:'Miri',avatar:'../../assets/demo-avatar-maya.webp'},tamar:{name:'Tamar Ben-Ami',short:'Tamar',avatar:'../../assets/demo-avatar-noa.webp',initial:'T'}};
const samplePerspectives={
 'day-1-visit-2':{intro:'Our first morning was all about finding our bearings by the water. We came away with different favorite details.',entry:{title:'The view I nearly missed',paragraphs:['Miri wanted to get closer to the temple, but I kept hanging back to watch the boats. From the edge of the river the whole skyline made more sense. I was glad we gave ourselves time to do both instead of hurrying through.'],tips:['Save a little time just for the crossing; the river is half the experience.']}},
 'day-1-visit-3':{entry:{title:'A welcome break',paragraphs:['My feet were already tired and I was very happy to sit down on a boat. I loved how ordinary life looked from the water: laundry, small houses and people getting on with their day.'],tips:['Check your return pier together before boarding.']}},
 'day-4-visit-2':{entry:{title:'Worth the early start',paragraphs:['I was the one who wanted to sleep in, and then I was the one telling Miri we should stay longer. The quiet mountain air was such a change from the rest of the trip.'],tips:['Bring a light layer if you are heading into the mountains early.']}},
 'day-6-visit-1':{intro:'By the last full day, neither of us wanted a packed schedule. We stayed close to the water and had time for our own small adventures.',entry:{title:'My favorite kind of afternoon',paragraphs:['I usually want to see everything, but here it was nice to stop checking the time. We took a long walk, found a shady spot, and talked about what we would do differently next trip.'],tips:['Check the sea conditions locally and stay near a safe, designated swimming area.']}}
};
const photoAuthorByVisit={'day-4-visit-2':'tamar','day-6-visit-1':'tamar'};
const visitContributions=new Map(),sharedIntros=new Map();
function seedVisits(stops){
 for(const stop of stops){
  const id=stop.visitId;if(!id||visitContributions.has(id))continue;
  const base=baseEntry(stop),p=samplePerspectives[id],author=photoAuthorByVisit[id]||'miri';
  const photos=(personalPhotos[stop.name]||[]).map(x=>({...x,generated:true}));
  const rows={miri:{id:id+':miri',visitId:id,contributorId:'miri',visibility:'published',approved:true,...base,photos:author==='miri'?photos:[]}};
  if(p?.entry||author==='tamar')rows.tamar={id:id+':tamar',visitId:id,contributorId:'tamar',visibility:'published',approved:true,title:p?.entry?.title||'',paragraphs:p?.entry?.paragraphs||[],tips:p?.entry?.tips||[],photos:author==='tamar'?photos:[]};
  // A second sample photo is available specifically for this visit.
  if(id==='day-1-visit-2'&&rows.tamar)rows.tamar.photos.push({url:'../travel-journal/personal-photos/wat-arun-tamar.png',caption:'A quieter moment by the river',generated:true});
  visitContributions.set(id,rows);if(p?.intro)sharedIntros.set(id,p.intro)
 }
}
function contributions(stop){
 if(stop&&!stop.visitId){stop.visitId='legacy-'+String(stop.name)+'-'+String(stop.time||'');seedVisits([stop])}
 const rows=visitContributions.get(stop?.visitId);
 // Standalone review only: real author authentication/publication is not connected.
 return rows?Object.values(rows).filter(x=>x.visibility==='published'&&x.approved===true):[];
}
function travelerPhotos(stop){return contributions(stop).flatMap(x=>(x.photos||[]).filter(p=>safeURL(p.url)).map(p=>({...p,personal:true,author:people[x.contributorId]?.name||'Traveler'})))}
function cover(stop){return travelerPhotos(stop)[0]?.url||''}
function coverAlt(stop){return travelerPhotos(stop)[0]?.caption||''}
function buildGallery(stop,originalImageUrl,originalCredit){
 let record=records[stop?.name],items=[];
 if(!stop)return items;
 items.push(...travelerPhotos(stop));
 if(record?.venue||(!stop.photo&&['food','hotel'].includes(stop.category)))return items;
 let primary=String(originalImageUrl||'')||('photo'in stop&&stop.photo?'../../photos/'+stop.photo+'.webp':'');
 let c=normalizeCredit(originalCredit,stop);
 if(primary&&c&&!primary.startsWith('data:')&&safeURL(primary))items.push({url:primary,caption:stop.name,credit:c});
 for(const e of (extras[stop.name]||[])){const credit=normalizeCredit(e,stop);if(!credit||!safeURL(e.url)||items.some(x=>x.credit?.source===credit.source||x.url===e.url))continue;items.push({url:e.url,caption:e.caption||stop.name,credit})}
 return items;
}
function creditsList(items){
 const places=items.filter(x=>x.credit);if(!places.length)return '';
 return '<details class="jm-credits"><summary>Place photo credits</summary><ol>'+places.map(x=>'<li>'+escape(x.caption)+'<br><a href="'+escape(safeURL(x.credit.source))+'" target="_blank" rel="noopener noreferrer">'+escape(x.credit.author)+'</a> · '+(safeURL(x.credit.license)?'<a href="'+escape(safeURL(x.credit.license))+'" target="_blank" rel="noopener noreferrer">'+escape(x.credit.licenseName)+'</a>':escape(x.credit.licenseName))+(x.credit.changes?' · '+escape(x.credit.changes):'')+'</li>').join('')+'</ol></details>';
}
function galleryMarkup(items,stop,heading){
 if(!items.length)return '';
 return '<div class="jm-gallery-wrap"><div class="jm-gallery-caption"><span>'+ escape(heading) +'</span><span class="jm-count" aria-live="polite">1 / '+items.length+'</span></div><div class="jm-gallery" tabindex="0" role="region" aria-label="Swipe gallery of '+escape(stop.name)+' photographs">'+items.map((x,i)=>'<figure class="jm-slide'+(x.personal?' jm-personal-slide':'')+'"><img decoding="async" '+(i?'loading="lazy"':'')+' src="'+escape(x.url)+'" alt="'+escape(x.caption)+'" draggable="false"><figcaption>'+escape(x.caption)+(x.personal&&x.author?'<span class="jm-photo-author"> · '+escape(x.author)+'</span>':'')+'</figcaption></figure>').join('')+'</div>'+(items.length>1?'<div class="jm-dots" aria-hidden="true">'+items.map((_,i)=>'<i class="'+(i===0?'current':'')+'"></i>').join('')+'</div>':'')+'</div>';
}
function leadGalleryMarkup(items,stop,heading){if(!items.length)return '';const x=items[0];return '<section class="jm-photo-story"><div class="jm-lead-label">'+escape(heading)+'</div><figure class="jm-lead-photo"><img src="'+escape(x.url)+'" alt="'+escape(x.caption)+'" decoding="async" draggable="false"><figcaption>'+escape(x.caption)+(x.personal&&x.author?'<span class="jm-photo-author"> · '+escape(x.author)+'</span>':'')+'</figcaption></figure>'+(items.length>1?galleryMarkup(items.slice(1),stop,'More '+heading.toLowerCase()):'')+'</section>';}
function baseEntry(stop){
 let r=records[stop.name]||{title:'A moment on the journey',paragraphs:[stop.note||'A little pause to enjoy the surroundings.'],tips:['Confirm current access and timings before visiting.','Plan enough time to enjoy the place at your own pace.']};
 let morning=r.morning&&/early morning|collect/i.test(stop.time||''),paragraphs=morning?r.morning:r.paragraphs,title=r.title;
 if(stop.category==='hotel'&&/check.?out|depart|leave/i.test(stop.time||'')){
  title='The morning we head onward';
  paragraphs=['I like to make departure mornings as simple as possible. We packed the bags the evening before and gave ourselves enough time for the small things that can delay a trip: checking the room, organizing documents and making sure everything we needed was easy to reach.','Having our hotel as a familiar base made it easy to leave without feeling rushed. I would confirm the luggage and transportation details up front, then plan the first moment of the next part of the journey around a realistic arrival.'];
 }else if(stop.category==='hotel'&&/return|back|night|overnight|evening/i.test(stop.time||'')){
  title='Back to a familiar base';
  paragraphs=['Coming back after the day felt as lovely as heading out that morning. We had a chance to set down our bags, look back through the photographs and think about what had been our favorite part of the day. It is the little quiet moments like these that make the trip feel less exhausting.','I like having an uncomplicated evening plan on a trip. A place to settle down, prepare what we need for the next morning and make sure our food and transport are sorted lets us enjoy the next day more.'];
 }

 return {title,paragraphs,tips:r.tips||[]};
}
function noteMarkup(entry){
 const p=people[entry.contributorId]||{name:'Traveler',short:'Traveler',initial:'T'};
 if(!entry.paragraphs?.length&&!entry.title)return '';
 return '<section class="jm-note"><div class="jm-author-line"><span class="jm-author-dot">'+(p.avatar?'<img src="'+escape(p.avatar)+'" alt="">':escape(p.initial||p.short[0]))+'</span><span>'+escape(p.name)+'</span></div>'+(entry.title?'<h3>'+escape(entry.title)+'</h3>':'')+(entry.paragraphs||[]).map(t=>'<p>'+escape(t)+'</p>').join('')+'</section>';
}
function render(stop,originalImageUrl,originalCredit){
 if(!stop||!stop.name)return '';
 const r=records[stop.name]||{},entries=contributions(stop),multi=entries.length>1,intro=sharedIntros.get(stop.visitId)||'';
 const tips=entries.flatMap(entry=>(entry.tips||[]).map(t=>({text:t,author:people[entry.contributorId]?.short||'Traveler'})));
 const items=buildGallery(stop,originalImageUrl,originalCredit),personal=items.filter(x=>x.personal),place=items.filter(x=>!x.personal),catalog=window.JourneyCatalog?.renderPlace(stop)||'',site=safeURL(stop.website||r.website),context=r.context||stop.about;
 return '<article class="jm-memory"><div class="jm-head"><span class="jm-kicker">'+escape(stop.time||'Travel memory')+'</span><h2>'+escape(stop.name)+'</h2></div>'+(personal.length?leadGalleryMarkup(personal,stop,'Traveler photos'):leadGalleryMarkup(place,stop,'Place photos'))+(intro?'<p class="jm-shared-intro">'+escape(intro)+'</p>':'')+(entries.length?'<div class="jm-editorial-narrative">'+entries.map(noteMarkup).join('')+'</div>':'')+(tips.length?'<section class="jm-tips"><h3>'+ (multi?'What we’d tell a friend':'What I’d tell a friend') +'</h3><ul>'+tips.map(t=>'<li>'+escape(t.text)+(multi?'<small class="jm-tip-author">'+escape(t.author)+'</small>':'')+'</li>').join('')+'</ul></section>':'')+(personal.length?galleryMarkup(place,stop,'Place photos'):'')+catalog+(!catalog&&context?'<p class="jm-context">'+escape(context)+'</p>':'')+(!catalog&&site?'<a class="jm-official" href="'+escape(site)+'" target="_blank" rel="noopener noreferrer">'+escape(r.websiteLabel||'Official visitor information')+' <span aria-hidden="true">↗</span></a>':'')+creditsList(items)+'</article>';
}
function count(stop,originalImageUrl,originalCredit){return buildGallery(stop,originalImageUrl,originalCredit).length}
const css=`
#storyDialog:has(.jm-memory){touch-action:auto;width:min(600px,calc(100vw - 22px));max-height:92svh;border-radius:12px;}
#storyDialog .jm-memory{background:#fafbf5;color:#24434b;padding-bottom:26px;overflow:hidden;line-height:1.5;font-family:system-ui,-apple-system,BlinkMacSystemFont,sans-serif}
.jm-head{padding:22px 22px 12px}.jm-head .jm-kicker{font-size:11px;line-height:1.2;letter-spacing:.12em;text-transform:uppercase;color:#678579;font-weight:700}.jm-head h2{font:400 clamp(30px,5.4vw,43px)/1.03 Georgia,serif;letter-spacing:-.042em;margin:6px 28px 0 0;color:#284851}
.jm-gallery-caption{display:flex;align-items:center;justify-content:space-between;padding:0 22px 9px;font-size:11px;color:#647f73;letter-spacing:.025em}.jm-gallery-caption .jm-count{background:#e9eee1;font-size:11px;font-weight:650;border-radius:4px;padding:3px 8px}
.jm-gallery{display:flex;gap:9px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-inline:contain;-webkit-overflow-scrolling:touch;touch-action:auto;padding:0 22px 7px;scroll-padding-inline:22px}
.jm-gallery::-webkit-scrollbar{display:none}.jm-slide{margin:0;flex:0 0 90%;scroll-snap-align:start;min-width:0;background:#eef0e9;border-radius:7px;overflow:hidden;position:relative}.jm-slide:only-child{flex-basis:100%}.jm-slide img{display:block;width:100%;height:clamp(180px,34svh,330px);object-fit:cover;pointer-events:none}.jm-personal-slide img{height:auto;max-height:clamp(180px,34svh,330px);object-fit:contain;background:#e8eee4}.jm-slide figcaption{font:italic 13px/1.3 Georgia,serif;color:#526d64;padding:9px 12px 10px;min-height:33px}
.jm-dots{display:flex;align-items:center;justify-content:center;gap:5px;margin:6px 0 4px}.jm-dots i{height:5px;width:5px;border-radius:50%;background:#b9cbbd}.jm-dots i.current{width:14px;border-radius:3px;background:#688f7d;transition:width .2s}
.jm-gallery-wrap:not(:first-child){margin-top:6px}.jm-tips+.jm-gallery-wrap{margin-top:23px}.jm-gallery-caption>span:first-child{font-size:12px;font-weight:650;color:#365b58}.jm-credits{margin-top:24px;font-size:11px;color:#648072;padding:4px 22px 6px;line-height:1.4}.jm-credits summary{cursor:pointer}.jm-credits ol{padding-left:20px}.jm-credits li{margin:7px 0}.jm-credits a{color:#416d66;text-decoration:none;font-weight:600}
.jm-note,.jm-tips{padding:13px 22px 0}.jm-author-line{display:flex;gap:9px;align-items:center;margin:0 0 13px;font-size:12px;color:#365b58;font-weight:650}.jm-author-line span:last-child{display:block;line-height:1.25}.jm-author-line small{font-size:10px;color:#7a8f82;font-weight:400;display:block;margin-top:3px}.jm-author-dot{width:33px;height:33px;border-radius:50%;overflow:hidden;display:block;background:#d4ded0;border:1px solid #c1d2c3;flex:none}.jm-author-dot{display:grid;place-items:center;font:650 14px system-ui;color:#365b58}.jm-photo-author{font:500 11px/1.2 system-ui;color:#6a8075}.jm-shared-intro{font:italic 17px/1.5 Georgia,serif;color:#466b69;margin:18px 22px 8px}.jm-section-label{font:700 10px/1 system-ui,sans-serif;color:#678579;text-transform:uppercase;letter-spacing:.1em;padding:18px 22px 0}.jm-note+.jm-note{margin:10px 22px 0;padding:17px 0 0;border-top:1px solid #c7d4c6}.jm-tip-author{display:inline;color:#678579;font:550 10px/1 system-ui;margin-left:7px;white-space:nowrap}.jm-author-dot img{height:100%;width:100%;object-fit:cover}.jm-memory h3{font:400 25px/1.12 Georgia,serif;color:#31535a;letter-spacing:-.025em;margin:4px 0 11px}.jm-note p{font:16px/1.62 Georgia,serif;color:#3c5d58;margin:0 0 13px}.jm-tips{margin:5px 15px 0;padding:15px 15px 8px;border-radius:8px;background:#edf2e6;border:1px solid #dce7d7}.jm-tips h3{font-size:22px;margin:0 0 10px}.jm-tips ul{padding-left:18px;margin:0}.jm-tips li{font-size:13px;line-height:1.48;color:#45645f;margin:0 0 10px}.jm-tips li::marker{color:#779a81}.jm-context{font-size:11px;line-height:1.45;color:#73867b;margin:16px 22px 5px}.jm-official{font-size:13px;color:#3b6664;display:inline-flex;align-items:center;gap:6px;font-weight:650;text-decoration:none;padding:10px 0;margin:2px 22px;border-bottom:1px solid #9cb6a2}
.jm-catalog{margin:22px 22px 0;padding-top:17px;border-top:1px solid #c7d4c6;color:#365b58}.jm-catalog-heading span{font-size:10px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#678579}.jm-catalog-heading h3{margin:5px 0 9px}.jm-catalog-summary{font-size:14px;line-height:1.55;margin:0 0 12px}.jm-catalog dl{margin:0}.jm-catalog dl div{padding:8px 0;border-top:1px solid #e4eae0;display:grid;grid-template-columns:minmax(88px,.85fr) 2fr;gap:12px}.jm-catalog dt{font-size:12px;font-weight:650}.jm-catalog dd{font-size:13px;line-height:1.45;margin:0}.jm-catalog-links{display:flex;flex-wrap:wrap;gap:8px 17px;margin:13px 0}.jm-catalog-links a{font-size:13px;text-decoration:none;color:#325f5a;font-weight:650;border-bottom:1px solid #9cb6a2}.jm-catalog small{font-size:10px;color:#6d8376}.jm-no-photo{margin:0 22px 4px;padding:16px 15px;background:#ecf0e3;border:1px solid #d8e5d7;border-radius:8px;display:flex;gap:11px;align-items:center;color:#47695d}.jm-venue-icon{width:42px;height:42px;flex:0 0 42px;border-radius:50%;display:grid;place-items:center;background:#dce9d9;font-size:22px}.jm-no-photo strong{font:400 18px Georgia,serif;display:block}.jm-no-photo span:last-child{font-size:11px;line-height:1.35;display:block;margin-top:3px;color:#779084}
@media(max-width:430px){.jm-head{padding:20px 17px 11px}.jm-gallery-caption{padding-left:17px;padding-right:17px}.jm-gallery{padding-left:17px;padding-right:17px;scroll-padding-inline:17px}.jm-slide{flex-basis:91%}.jm-slide img{height:clamp(190px,32svh,290px)}.jm-personal-slide img{height:auto;max-height:clamp(190px,32svh,290px)}.jm-credits,.jm-note{padding-left:17px;padding-right:17px}.jm-note p{font-size:15.5px}.jm-memory h3{font-size:24px}.jm-tips{margin-left:10px;margin-right:10px}.jm-context{margin-left:17px;margin-right:17px}.jm-official{margin-left:17px;margin-right:17px}.jm-no-photo{margin-left:17px;margin-right:17px}}
.jm-photo-story{margin:0 0 12px}.jm-lead-label{font:650 12px/1.3 system-ui;color:#41635a;margin:0 22px 9px}.jm-lead-photo{margin:0 22px 13px}.jm-lead-photo img{display:block;width:100%;height:auto;max-height:57svh;object-fit:contain;border-radius:5px;background:#e8eee4}.jm-lead-photo figcaption{font:400 11px/1.45 system-ui;color:#5a7269;padding:7px 1px}.jm-photo-story .jm-gallery .jm-slide{flex-basis:64%;background:transparent}.jm-photo-story .jm-gallery .jm-slide:only-child{flex-basis:70%}.jm-photo-story .jm-gallery .jm-slide img{height:auto;max-height:31svh;object-fit:contain;border-radius:4px}.jm-photo-story .jm-slide figcaption{font-size:11px;padding:6px 1px;min-height:0}.jm-photo-story .jm-count{background:none;padding:0;font-weight:500}.jm-photo-story .jm-dots{margin:3px 0 10px}.jm-editorial-narrative{margin:16px 0 18px}.jm-editorial-narrative .jm-note{padding-top:10px}.jm-editorial-narrative .jm-note+.jm-note{margin-top:10px;border-top:0;padding-top:10px}.jm-editorial-narrative .jm-author-line{margin-bottom:8px;font-size:11px}.jm-editorial-narrative .jm-author-dot{width:25px;height:25px;font-size:11px}.jm-editorial-narrative h3{font-size:22px}.jm-editorial-narrative .jm-note p{font:400 17px/1.63 Georgia,serif;color:#365650}.jm-tips{margin:15px 22px 0;padding:14px 0 0;background:none;border:0;border-top:1px solid #cddbd0;border-radius:0}.jm-tips h3{font:650 13px/1.3 system-ui}.jm-tips li{font-size:14px;line-height:1.5}.jm-gallery-wrap .jm-slide img{height:auto;max-height:34svh;object-fit:contain}
@media(max-width:430px){.jm-lead-label,.jm-lead-photo{margin-left:17px;margin-right:17px}.jm-editorial-narrative .jm-note+.jm-note{margin-left:17px;margin-right:17px}.jm-editorial-narrative .jm-note p{font-size:16px}.jm-tips{margin-left:17px;margin-right:17px}}
`;
if(!document.querySelector('#journey-memory-journal-style')){let style=document.createElement('style');style.id='journey-memory-journal-style';style.textContent=css;document.head.append(style)}
function updateGallery(g){
 let slides=[...g.querySelectorAll('.jm-slide')],wrap=g.closest('.jm-gallery-wrap');if(!slides.length||!wrap)return;
 const r=g.getBoundingClientRect();let active=0,dist=Infinity;
 slides.forEach((s,i)=>{let d=Math.abs(s.getBoundingClientRect().left-r.left-parseFloat(getComputedStyle(g).paddingLeft||'0'));if(d<dist){dist=d;active=i}});
 wrap.querySelector('.jm-count').textContent=(active+1)+' / '+slides.length;wrap.querySelectorAll('.jm-dots i').forEach((d,i)=>d.classList.toggle('current',i===active));
}
document.addEventListener('scroll',e=>{let g=e.target;if(g?.matches?.('.jm-gallery'))updateGallery(g)},true);
document.addEventListener('keydown',e=>{let g=e.target?.closest?.('.jm-gallery');if(!g||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();g.scrollBy({left:(e.key==='ArrowRight'?1:-1)*g.clientWidth*.88,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
window.JourneyMemoryJournal={render,count,cover,coverAlt,seedVisits,previewAuthor:()=>people.miri?.name||'Miri'};
})();

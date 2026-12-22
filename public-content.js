// Small, deliberately illustrative fixtures from publicly accessible guides.
// No historic private data, member records, availability claims or personal stories.
const base='https://www.hamsanomads.com';
const stop=(id,name,time,minutes,lat,lng)=>({id,name,time,minutes,lat,lng,note:'',tip:'',fee:'',currency:'USD',rating:''});
export const example=[
{id:'japan',title:'Tokyo, Kyoto & the Kansai region',country:'Japan',source:base+'/guides/japan/',photo:base+'/Image/japan-card.webp',intro:'An illustrative route using highlights from the published Hamsa guide. Confirm transport, opening hours and meals independently.',days:{
'2027-06-07':[stop('jp1','Asakusa / Sensō-ji','09:00',90,35.7148,139.7967),stop('jp2','Ueno Park','11:15',90,35.7156,139.7745),stop('jp3','Lunch and rest','13:00',60,null,null),stop('jp4','Shibuya','15:00',90,35.6595,139.7005)],
'2027-06-08':[stop('jp5','Meiji Shrine','09:30',90,35.6764,139.6993),stop('jp6','Harajuku','11:30',90,35.6702,139.7027),stop('jp7','Prepare for onward travel','15:00',90,null,null)],
'2027-06-09':[stop('jp8','Kyoto station / transfer','09:00',180,34.9858,135.7588),stop('jp9','Fushimi Inari','14:00',120,34.9671,135.7727),stop('jp10','Higashiyama district','17:00',90,34.9949,135.785)]}},
{id:'vietnam',title:'Hanoi to Hoi An',country:'Vietnam',source:base+'/guides/vietnam/',photo:base+'/Image/Vietnam_2.webp',intro:'A focused illustrative itinerary; travel timing and opening hours should be verified.',days:{
'2027-06-07':[stop('vn1','Hanoi Old Quarter','09:00',90,21.034,105.85),stop('vn2','Temple of Literature','11:00',90,21.028,105.8355),stop('vn3','Lunch and rest','13:00',60,null,null),stop('vn4','Hoan Kiem Lake','15:00',90,21.0287,105.8523)],
'2027-06-08':[stop('vn5','Ninh Binh / Trang An','09:00',360,20.2506,105.9745),stop('vn6','Return to Hanoi','17:00',120,null,null)],
'2027-06-09':[stop('vn7','Da Nang transfer','09:00',180,16.0544,108.2022),stop('vn8','Hoi An Ancient Town','14:00',180,15.8801,108.338)]}}
];
export const events=[{id:'winter',public:true,sortDate:'2027-01-24',title:'Winter Adventures',date:'Late January 2027 · dates tentative',location:'Pennsylvania',desc:'A winter Shabbos weekend with Hamsa Nomads. Join the interest group to hear more.',photo:'https://images.unsplash.com/photo-1660830026772-f8eff2fcb610?auto=format&fit=crop&fm=webp&q=72&w=960',credit:'Illustrative photo: Andri Kummer / Unsplash',source:base+'/ski-weekend-near-nyc/',interest:true},{id:'sample-event',public:false,sortDate:'2099-01-01',title:'Sample retreat application',date:'Example only',location:'Not a real event',desc:'Explore guest and member application pathways.',interest:false}];
export const links={guides:base+'/guides/',quest:base+'/app/#quest',pesach:base+'/pesach-programs/',independent:base+'/pesach-2027/',retreats:base+'/',toolkit:base+'/trips-page/Kosher-Resource-travel.html'};
export const topics=['Japan','Vietnam','Sri Lanka','Thailand'];

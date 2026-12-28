import test from 'node:test';import assert from 'node:assert/strict';
import {lodgingBookingSearch,lodgingDatedBooking,lodgingNearby,lodgingDistanceLabel,lodgingRank,validStayDates,lodgingCatalog,lodgingMapPoints} from './lodging-search.js';
test('explicit destination, dates, guests and rooms form a safe untracked booking search',()=>{const u=new URL(lodgingBookingSearch({destination:'Koh Samui, Thailand',checkin:'2027-04-21',checkout:'2027-04-29',adults:2,rooms:1}));assert.equal(u.hostname,'www.booking.com');assert.equal(u.searchParams.get('checkin'),'2027-04-21');assert.equal(u.searchParams.get('group_adults'),'2');assert.equal(u.searchParams.get('aid'),null);assert(!validStayDates('2027-02-30','2027-03-02'));assert.equal(new URL(lodgingBookingSearch({destination:'Tokyo',checkin:'2027-06-01',checkout:'2027-05-31'})).searchParams.get('checkin'),null);});
test('tracked link not modified; direct exact property gets date options',()=>{let b={provider:'booking',url:'https://www.booking.com/hotel/th/samui-green.html',tracked:false};assert.equal(new URL(lodgingDatedBooking(b,{checkin:'2027-04-21',checkout:'2027-04-29'}).url).pathname,'/hotel/th/samui-green.html');assert.equal(lodgingDatedBooking({...b,tracked:true},{checkin:'2027-04-21',checkout:'2027-04-29'}).url,b.url)});
test('only verified nearby public venue pins, kosher food and exact country',()=>{const h={country:'Thailand',lat:10,lng:100,coordinateSource:'verified'},p={country:'Thailand',address:'public location',lat:10.001,lng:100,coordinateSource:'verified'},rows=[{...p,name:'Chabad',category:'jewish'},{...p,name:'Kosher cafe',category:'food',diet:'kosher'},{...p,lat:10,lng:100,name:'Vegan cafe',category:'food',diet:'vegan'},{...p,name:'Synagogue museum',category:'jewish',lat:10,lng:100},{...p,name:'Private Chabad',address:'',lat:10,lng:100,category:'jewish'}];const n=lodgingNearby(h,rows);assert.equal(n.community.name,'Chabad');assert.equal(n.food.name,'Kosher cafe');assert.match(lodgingDistanceLabel(n.food.distanceKm),/straight line/);assert.deepEqual(lodgingNearby({...h,coordinateSource:''},rows),{community:null,food:null})});
test('budget only includes evidence and distance ranks independently; merge aliases',()=>{const rows=[{name:'unknown'},{name:'budget',budgetEvidence:'official economy brand'},{name:'nearest',walkVerified:3}];assert.deepEqual(lodgingRank(rows,'budget').map(x=>x.name),['budget']);assert.equal(lodgingRank(rows,'closest')[0].name,'nearest');assert.equal(lodgingCatalog({name:'Samui',country:'Thailand',hotels:[{name:'Samui Green Hotel',walk:2}]},{shortlist:[{name:'Samui Green Hotel',page:'https://samuigreenhotel.com'}]}).length,1);});

test('optional map only includes verified visible hotel candidates and public related anchors; no route numbering',()=>{const p={name:'Hotel',lat:1,lng:2,coordinateSource:'public'},rows=[{...p,nearby:{community:{...p,name:'Chabad',address:'Public address',category:'jewish'}}},{name:'Unverified',lat:0,lng:0}];const pins=lodgingMapPoints(rows);assert.deepEqual(pins.map(p=>p.category),['hotel','jewish']);assert(pins.every(p=>p.number===0));assert.equal(lodgingMapPoints(rows,0).length,0)});

test('source checked Samui and Paris pins share canonical records and exact booking targets',async()=>{
 const {hotelPlaces,researchHotels}=await import('./hotel-catalog.js');
 const {cityResearch}=await import('./travel-research-data.js');
 const {hotelBookingLink,cityHotelBookingLink,officialHotelWebsite}=await import('./booking-links.js');
 const hotels=hotelPlaces([]),samui=lodgingCatalog({id:'samui',name:'Koh Samui',country:'Thailand'},cityResearch.samui,hotels),paris=researchHotels('France');
 assert.equal(samui.length,6);assert.equal(lodgingMapPoints(samui).length,5);
 for(const h of [...samui.filter(h=>h.id),...paris]){
  assert(h.coordinateSource&&Number.isFinite(h.lat)&&Number.isFinite(h.lng));
  assert(h.id?.startsWith('hotel:')&&officialHotelWebsite(h.website));
  const booking=hotelBookingLink(h.id);assert(booking?.scope==='exact'&&!booking.tracked);
  if(h.country==='Thailand')assert.equal(booking.url,cityHotelBookingLink('samui',h.name).url);
 }
 assert.equal(paris.length,3);assert.equal(lodgingRank(paris,'budget').length,3);
 assert(samui.find(h=>h.name==='Samui Green Hotel').budgetSource);
});

test('full stays map shows multiple nearby public Jewish and kosher points only',()=>{
 const h={name:'Hotel',country:'Thailand',lat:10,lng:100,coordinateSource:'public'},p={country:'Thailand',address:'Public visitor address',lat:10.01,lng:100,coordinateSource:'public'};
 const points=lodgingMapPoints([h],12,[{...p,name:'Chabad',category:'jewish'},{...p,name:'Synagogue',category:'jewish',lat:10.02},{...p,name:'Kosher cafe',category:'food',diet:'kosher',lat:10.03},{...p,name:'Kosher market',category:'food',diet:'kosher',lat:10.04},{...p,name:'Vegan bar',category:'food',diet:'vegan'},{...p,name:'Far Chabad',category:'jewish',lat:11},{...p,name:'Private synagogue',category:'jewish',address:''}]);
 assert.deepEqual(points.map(p=>p.name),['Hotel','Chabad','Synagogue','Kosher cafe','Kosher market']);
 assert(points.every(p=>p.number===0));
});

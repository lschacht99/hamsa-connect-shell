import assert from 'node:assert/strict';
import {bookingProviders,verifiedReferralLinks,resolveBookingLink,tourBookingLink,cityTourBookingLink,hotelBookingLink,cityHotelBookingLink} from './booking-links.js';
import {cityTourResearch} from './travel-research-data.js';
import {example} from './public-content.js';
import {independent} from './catalog-data.js';
import {pesachHotelCatalog} from './pesach-coordination.js';
import {cityResearch} from './travel-research-data.js';

assert.ok(verifiedReferralLinks&&typeof verifiedReferralLinks==='object');
assert.ok(bookingProviders.klook);
const tours=Object.values(cityTourResearch).flatMap(c=>c.tourIdeas).filter(t=>t.featured);
assert.equal(tours.length,6);
for(const t of tours){
  const link=tourBookingLink(t.featured,{});
  assert.ok(link);
  assert.ok(link.url.endsWith('-'+t.featured.productCode));
  assert.equal(link.tracked,false);
  assert.equal(link.rel,'noopener noreferrer');
  assert.equal(link.disclosure,'');
}
for(const [city,data] of Object.entries(cityTourResearch)){
  const link=cityTourBookingLink(city,data.tourIdeas,{});
  assert.ok(link.url.endsWith('-ttd'));
  assert.equal(link.scope,'browse');
}
const hotels=example.flatMap(t=>t.stays||[]).filter(s=>s.suggested);
assert.equal(hotels.filter(s=>hotelBookingLink('hotel:'+s.id,{})).length,5);
assert.equal(hotelBookingLink('hotel:sl-weligama',{}),null);
const cityHotels=independent.flatMap(c=>pesachHotelCatalog(c,cityResearch[c.id]||{}).map(h=>[c.id,h.name]));
assert.equal(cityHotels.filter(([city,name])=>cityHotelBookingLink(city,name,{})).length,30);
assert.equal(cityHotelBookingLink('samui','Buri Rasa Village Samui').providerName,'Booking.com');
assert.match(cityHotelBookingLink('samui','Buri Rasa Village Samui').notice,/Adults only/);
assert.equal(cityHotelBookingLink('playa','BFH Attraction Hotel'),null);
assert.equal(cityHotelBookingLink('wrong-city','Samui Green Hotel'),null);
// Synthetic partner record, never deployed or used as a real referral.
const checkedOn='2026-12-25',featured=tours[0].featured,source=featured.sourceUrl,key='tour:viator:'+featured.productCode;
const record={provider:'viator',targetUrl:source,url:source+'?pid=P00000000&mcid=11111&medium=link&campaign=fixture-only',checkedOn,verifiedBy:'partner-link-builder'};
const tagged=tourBookingLink(featured,{[key]:record});
assert.equal(tagged.url,record.url,'Generated link must be preserved exactly');
assert.equal(tagged.tracked,true);assert.match(tagged.rel,/sponsored/);assert.match(tagged.disclosure,/commission/);
for(const row of [
  {...record,verifiedBy:'guess'},{...record,checkedOn:''},{...record,targetUrl:'https://www.viator.com/Tokyo/d334-ttd'},
  {...record,url:record.url.replace('viator.com','viator.com.evil.test')},{...record,url:record.url+'&pid=P12345678'},
  {...record,url:record.url+'&email=test@example.com'},{...record,url:record.url.replace(featured.productCode,'WRONG')},
  {...record,url:record.url.replace('https:','http:')},{...record,url:source}
]){
  const link=tourBookingLink(featured,{[key]:row});
  assert.equal(link.url,source);assert.equal(link.tracked,false);
}
assert.equal(tourBookingLink({...featured,sourceUrl:'javascript:alert(1)'}),null);
assert.equal(tourBookingLink({...featured,sourceUrl:'https://www.viator.com.evil.test/'+featured.productCode}),null);
assert.equal(tourBookingLink({...featured,sourceUrl:'https://evil:secret@www.viator.com/'+featured.productCode}),null);
assert.equal(tourBookingLink({...featured,sourceUrl:'https://www.viator.com/tours/other/d123-1'}),null);
const klookOffer={key:'fixture-klook',provider:'klook',scope:'exact',productCode:123,directUrl:'https://www.klook.com/activity/123-fixture/?utm_source=other',checkedOn};
assert.equal(resolveBookingLink(klookOffer).url,'https://www.klook.com/activity/123-fixture/');
assert.equal(resolveBookingLink({...klookOffer,productCode:456}),null);
assert.equal(resolveBookingLink({key:'fixture',provider:'booking',scope:'exact',directUrl:'https://www.booking.com/searchresults.html?ss=other',checkedOn}),null);
console.log('Booking link allowlists, exact targets, attribution, and safe fallback passed.');

const {officialHotelWebsite,namedBookingSearch}=await import('./booking-links.js');
assert.equal(officialHotelWebsite('https://bookasher.com/en/place/cusco/'),'');
assert.equal(officialHotelWebsite('https://unknown-affiliate.example/hotel'),'');
assert.equal(officialHotelWebsite('https://www.booking.com/hotel/pe/example.html'),'');
assert.equal(officialHotelWebsite('https://www.hoteloblitasplazadearmascusco.com/?aid=123'),'https://www.hoteloblitasplazadearmascusco.com/');
const search=namedBookingSearch('Cusco Oblitas Casa Hotel','Cusco','Peru');assert.equal(search.scope,'search');assert.equal(search.tracked,false);assert.equal(new URL(search.url).searchParams.get('ss'),'Cusco Oblitas Casa Hotel, Cusco, Peru');


// A specific outing can never inherit a broad city tour catalog. Exact products
// are matched by stable key, independent of the order of research results.
const {pesachRoute}=await import('./pesach-coordination.js');
const {visitorInformationUrl,activityDetailsMarkup}=await import('./social-discovery.js');
const tokyo=independent.find(c=>c.id==='tokyo');
const tokyoWalk=pesachRoute(tokyo,cityTourResearch.tokyo.tourIdeas).find(r=>r.key==='tokyo-2');
assert.equal(tokyoWalk.source,'https://www.gotokyo.org/en/story/walks-and-tours/yanaka-and-nezu/index.html');
assert.match(tokyoWalk.description,/Yanaka and Nezu/);
assert.equal(tokyoWalk.featured,null);
for(const c of independent){
 const ideas=cityTourResearch[c.id]?.tourIdeas||[];
 for(const r of pesachRoute(c,[...ideas].reverse())){
  assert.equal(r.source?visitorInformationUrl(r.source):'',
    r.source,'Route visitor source must not be a marketplace');
  if(r.featured)assert.ok(tourBookingLink(r.featured)?.url.endsWith('-'+r.featured.productCode));
 }
}
const reordered=pesachRoute(independent.find(c=>c.id==='samui'),[...cityTourResearch.samui.tourIdeas].reverse());
assert.equal(reordered.find(r=>r.key==='samui-0').featured.productCode,'338950P1');
for(const url of ['https://www.viator.com/Tokyo/d334-ttd','https://www.viator.com/tours/Tokyo/example/d334-123P1','https://www.klook.com/activity/1234-example/','https://www.booking.com/searchresults.html?ss=Tokyo']){
 assert.equal(visitorInformationUrl(url),'');
 const output=activityDetailsMarkup({id:'fixture',title:'Tokyo walk',country:'Japan',factSource:url,website:url},{inline:true});
 assert.ok(!output.includes(url),'Legacy marketplace source must not leak into either visitor links or source footer');
}
const correct=activityDetailsMarkup({id:'fixture',title:tokyoWalk.name,country:'Japan',factSource:tokyoWalk.source},{inline:true});
assert.match(correct,/gotokyo\.org\/en\/story\/walks-and-tours\/yanaka-and-nezu/);
console.log('Pesach route visitor source separation and stable exact-product matches passed.');


const {pesachOutingResearch}=await import('./pesach-coordination.js');
const {cityGuideResearch}=await import('./travel-research-data.js');
let linkedTips=0;
for(const c of independent){
 const ideas=cityTourResearch[c.id]?.tourIdeas||[];
 for(const route of pesachRoute(c,ideas)){
  if(route.primary)assert.ok(route.description.length>60,'Specific outing description: '+route.key);
  const tip=pesachOutingResearch(c.id,route.key,cityTourResearch[c.id],cityGuideResearch[c.id]);
  if(tip){linkedTips++;assert.ok(tip.source.startsWith('https://'));assert.ok(tip.text.length<240);}
 }
}
assert.equal(linkedTips,17);
assert.match(pesachOutingResearch('tokyo','tokyo-1',cityTourResearch.tokyo).source,/1tk3e3z/);
assert.match(pesachOutingResearch('cascais','cascais-0',cityTourResearch.cascais).text,/25 km/);
assert.equal(pesachOutingResearch('tokyo','tokyo-2',cityTourResearch.tokyo),null,'Never attach generic Fuji/Nikko notes to a city stroll');
assert.equal(pesachOutingResearch('tokyo','samui-0',cityTourResearch.tokyo,cityGuideResearch.samui),null);
console.log('All primary routes have specific descriptions; 17 explicitly attributed outing tips verified.');

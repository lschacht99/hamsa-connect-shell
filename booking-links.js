// Curated outbound booking links. This public module intentionally contains no API
// credentials, user data, live availability, or made-up partner tracking IDs.
import {pesachHotelKey} from './pesach-coordination.js';

export const bookingProviders=Object.freeze({
  viator:{name:'Viator',host:'viator.com',kind:'tour'},
  booking:{name:'Booking.com',host:'booking.com',kind:'hotel'},
  klook:{name:'Klook',host:'klook.com',kind:'tour'}
});

const editorialHotelListings=Object.freeze({
  'hotel:il-jerusalem-ibis-city':'https://www.booking.com/hotel/il/ibis-jerusalem-city-center.html',
  'hotel:il-jerusalem-ibis-styles':'https://www.booking.com/hotel/il/ibis-styles-jerusalem-city-center.html',
  'hotel:il-jerusalem-prima-palace':'https://www.booking.com/hotel/il/prima-palace.html',
  'hotel:usa-dc-doubletree':'https://www.booking.com/hotel/us/washington-dc-silver-spring.html',
  'hotel:usa-dc-courtyard':'https://www.booking.com/hotel/us/courtyard-silver-spring-downtown.html',
  'hotel:usa-dc-hyatt':'https://www.booking.com/hotel/us/grand-hyatt-washington-washington.html',
  'hotel:usa-dc-parkhyatt':'https://www.booking.com/hotel/us/park-hyatt-washington.html',
  'hotel:usa-dc-churchill':'https://www.booking.com/hotel/us/the-churchill.html',
  'hotel:usa-dc-westin':'https://www.booking.com/hotel/us/westin-grand-washington-d-c.html',
  'hotel:usa-balt-tru':'https://www.booking.com/hotel/us/tru-by-hilton-baltimore-harbor-east.html',
  'hotel:usa-balt-courtyard':'https://www.booking.com/hotel/us/courtyard-baltimore-downtown-inner-harbor.html',
  'hotel:usa-balt-doubletree':'https://www.booking.com/hotel/us/hilton-pikesville.html',
  'hotel:usa-nj-wave':'https://www.booking.com/hotel/us/wave-resort.html',
  'hotel:usa-nj-residence-inn':'https://www.booking.com/hotel/us/residence-inn-by-marriott-ocean-township.html',
  'hotel:usa-nj-holiday-inn':'https://www.booking.com/hotel/us/holiday-inn-express-suites-west-long-branch.html',
  'hotel:usa-nj-beachliner':'https://www.booking.com/hotel/us/bellevue-stratford-inn.html',
  'hotel:usa-brooklyn-park-house':'https://www.booking.com/hotel/us/park-house-brooklyn.html',
 'hotel:usa-brooklyn-avenue-plaza':'https://www.booking.com/hotel/us/the-avenue-plaza.html',
 'hotel:usa-brooklyn-the-brooklyn':'https://www.booking.com/hotel/us/brooklyn-a.html',
 'hotel:usa-queens-fairfield':'https://www.booking.com/hotel/us/fairfield-inn-suites-by-marriott-new-york-queens-fresh-meadows.html',
 'hotel:usa-queens-hyatt':'https://www.booking.com/hotel/us/hyatt-place-flushing-lga-airport.html',
 'hotel:usa-li-inn':'https://www.booking.com/hotel/us/five-towns-inn.html',
 'hotel:usa-hudson-super8':'https://www.booking.com/hotel/us/super-8-kingston.html',
 'hotel:usa-capital-hilton':'https://www.booking.com/hotel/us/hilton-garden-inn-albany-medical-center.html',
 'hotel:usa-capital-towneplace':'https://www.booking.com/hotel/us/towneplace-suites-albany-downtown-medical-center.html',
 'hotel:usa-capital-holidayinn':'https://www.booking.com/hotel/us/holiday-inn-saratoga-springs.html',
 'hotel:usa-li-allegria':'https://www.booking.com/hotel/us/allegria-spa.html',
 'hotel:usa-li-longbeachhotel':'https://www.booking.com/hotel/us/long-beach.html',
 'hotel:usa-queens-hampton':'https://www.booking.com/hotel/us/hampton-inn-ny-jfk.html',
 'hotel:thai-bangkok':'https://www.booking.com/hotel/th/rambuttri-village-plaza.html',
  'hotel:thai-chiangmai':'https://www.booking.com/hotel/th/royal-princess-chiang-mai.html',
  'hotel:thai-samui':'https://www.booking.com/hotel/th/ibis-bophut-samui.html',
  'hotel:sl-colombo':'https://www.booking.com/hotel/lk/cinnamon-red-colombo.html',
  'hotel:sl-ella':'https://www.booking.com/hotel/lk/ella-flower-garden-resort.html',
  'hotel:fr-paris-ibis-styles-republique':'https://www.booking.com/hotel/fr/all-seasons-paris-republique.html',
  'hotel:fr-paris-ibis-avenue-republique':'https://www.booking.com/hotel/fr/grand-de-l-avenue-paris.html',
  'hotel:fr-paris-ibis-bastille-opera':'https://www.booking.com/hotel/fr/paris-bastille-opera.html'
});

// Exact property listings, checked against the displayed property name/location on
// 2026-12-25. Deliberately omit properties without a confirmed exact match.
// Year-round and Pesach links are separate public references, not private stays.
const cityHotelListings=Object.freeze({
  'cascais|village cascais guest house':'https://www.booking.com/hotel/pt/f3-hostels.html',
  'samui|samui green hotel':'https://www.booking.com/hotel/th/samui-green.en-gb.html',
  'samui|buri rasa village samui':'https://www.booking.com/hotel/th/buri-rasa-koh-samui.html',
  'phuket|ibis phuket patong':'https://www.booking.com/hotel/th/ibis-patong-phuket.html',
  'phuket|movenpick myth hotel patong phuket':'https://www.booking.com/hotel/th/movenpick-myth-phuket-patong-resort.html',
  'phuket|the lunar patong hotel':'https://www.booking.com/hotel/th/the-lunar-patong-tambon-patong.html',
  'cascais|pestana cascais ocean conference aparthotel':'https://www.booking.com/hotel/pt/pestanaatlanticgardenshotel.html',
  'goa|sobit sarovar portico':'https://www.booking.com/hotel/in/sobit-sarovar-portico.html',
  'capetown|eighty2 on m':'https://www.booking.com/hotel/za/eighty2-on-m-luxury-serviced-apartments.html',
  'chiangmai|the empress chiang mai':'https://www.booking.com/hotel/th/the-empress-chiangmai.html',
  'chiangmai|shangri la chiang mai':'https://www.booking.com/hotel/th/shangri-la-chiang-mai.html',
  'tokyo|jr east hotel mets omori':'https://www.booking.com/hotel/jp/jr-east-mets-omori.html',
  'playa|the fives downtown hotel residences':'https://www.booking.com/hotel/mx/the-fives-downtown-amp-residences-playa-del-carmen-curio-collection-by-hilton.html',
  'playa|antera hotel residences':'https://www.booking.com/hotel/mx/antera-suites-playa-del-carmen.html',
  'cusco|costa del sol wyndham cusco':'https://www.booking.com/hotel/pe/hotel-costa-del-sol-wyndham-cusco.html',
  'cusco|tierra viva cusco centro':'https://www.booking.com/hotel/pe/tierra-viva-cusco-centro.html',
  'cascais|vila bicuda resort':'https://www.booking.com/hotel/pt/vilabicudalisboa.html',
  'capetown|the winchester hotel':'https://www.booking.com/hotel/za/winchester-mansions.html',
  'capetown|the hyde hotel':'https://www.booking.com/hotel/za/the-hyde.html',
  'samui|banana fan sea resort':'https://www.booking.com/hotel/th/banana-fan-sea-resort.html',
  'samui|the library koh samui':'https://www.booking.com/hotel/th/the-library.html',
  'samui|samui resotel beach resort':'https://www.booking.com/hotel/th/samui-resotel-spa.html',
  'samui|nora lake view hotel':'https://www.booking.com/hotel/th/nora-lake-view.html',
  'phuket|byd lofts boutique hotel':'https://www.booking.com/hotel/th/byd-lofts-phuket.html',
  'phuket|novotel phuket vintage park resort':'https://www.booking.com/hotel/th/novotel-phuket-vintage-park.html',
  'playa|playacar palace':'https://www.booking.com/hotel/mx/playacar-palace.html',
  'goa|hotel my soulmate':'https://www.booking.com/hotel/in/my-soulmate.html',
  'goa|trishvam palolem beach resort':'https://www.booking.com/hotel/in/trishvam-palolem-beach-resort.html',
  'capetown|premier hotel cape town':'https://www.booking.com/hotel/za/premier-cape-manor.en-gb.html',
  'capetown|the glen boutique hotel spa':'https://www.booking.com/hotel/za/the-glen-boutique.html'
});
const checkedOn='2026-12-25';
const cityHotelNotices={'samui|buri rasa village samui':'Adults only (Booking.com listing).'};


// Populate ONLY with a public URL generated by Hamsa's verified partner account;
// never fabricate an aid/PID/MCID, copy another publisher's tracker, or use an API key.
// Shape: { [offerKey]: {provider, targetUrl, url, checkedOn, verifiedBy} }.
// Leave untracked until the account, attribution and destination were checked.
export const verifiedReferralLinks=Object.freeze({});

const isoDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s));
const providerUrl=(provider,value)=>{
  if(!Object.hasOwn(bookingProviders,provider)||typeof value!=='string')return null;
  try{
    const u=new URL(value),domain=bookingProviders[provider].host;
    if(u.protocol!=='https:'||u.port||u.username||u.password||
       !(u.hostname===domain||u.hostname.endsWith('.'+domain)))return null;
    return u;
  }catch{return null}
};
const directListing=(provider,url)=>{const u=providerUrl(provider,url);if(!u)return '';u.search='';u.hash='';return u.href;};
const listingIdentity=(provider,u)=>{
  if(provider==='booking')return u.pathname.replace(/\.[a-z]{2}(?:-[a-z]{2})?\.html$/i,'.html');
  if(provider==='viator')return u.pathname.match(/\/(?:d\d+-([a-z\d]+)|d\d+-ttd)\/?$/i)?.[0]?.toLowerCase()||u.pathname;
  if(provider==='klook')return u.pathname.match(/\/activity\/(\d+)(?:[-/]|$)/i)?.[1]||u.pathname;
  return u.pathname;
};
const trackedParameters=(provider,u)=>{
  if(provider==='viator')return /^P\d+$/i.test(u.searchParams.get('pid')||'')&&/^\d+$/.test(u.searchParams.get('mcid')||'')&&['link','api','widget','banner'].includes(u.searchParams.get('medium'));
  if(provider==='booking')return /^\d+$/.test(u.searchParams.get('aid')||'');
  if(provider==='klook')return /^\d+$/.test(u.searchParams.get('aid')||'');
  return false;
};
const allowedTrackingKeys={
  viator:new Set(['pid','mcid','medium','campaign','v']),
  booking:new Set(['aid','label']),
  klook:new Set(['aid','aff_adid','aff_pid','aff_sid','aff_klick_id','utm_source','utm_medium','utm_campaign'])
};

export function resolveBookingLink(offer,referrals=verifiedReferralLinks){
  if(!offer||typeof offer.key!=='string')return null;
  const p=bookingProviders[offer.provider];
  const direct=directListing(offer.provider,offer.directUrl);
  if(!p||!direct||!['exact','browse'].includes(offer.scope)||!isoDate(offer.checkedOn))return null;
  const d=providerUrl(offer.provider,direct);
  // Reject obvious wrong link types (exact hotels always point at a property).
  if(offer.provider==='booking'&&offer.scope==='exact'&&!/^\/hotel\/[a-z]{2}\/.+\.html$/i.test(d.pathname))return null;
  if(offer.provider==='viator'&&offer.scope==='exact'&&(!offer.productCode||!d.pathname.endsWith('-'+offer.productCode)))return null;
  if(offer.provider==='klook'&&offer.scope==='exact'&&(!offer.productCode||listingIdentity('klook',d)!==String(offer.productCode)))return null;
  const row=Object.hasOwn(referrals||{},offer.key)?referrals[offer.key]:null;
  const target=row&&providerUrl(row.provider,row.targetUrl),u=row&&providerUrl(row.provider,row.url);
  const tracked=!!(row?.provider===offer.provider&&target&&u&&isoDate(row.checkedOn)&&
    ['partner-link-builder','affiliate-api'].includes(row.verifiedBy)&&
    directListing(offer.provider,target.href)===direct&& !u.hash&&
    listingIdentity(offer.provider,u)===listingIdentity(offer.provider,d)&&
    trackedParameters(offer.provider,u)&&[...u.searchParams.keys()].every(k=>allowedTrackingKeys[offer.provider].has(k))&&
    [...new Set(u.searchParams.keys())].every(k=>u.searchParams.getAll(k).length===1));
  return {
    key:offer.key,provider:offer.provider,providerName:p.name,scope:offer.scope,
    directUrl:direct,url:tracked?row.url:direct,tracked,checkedOn:offer.checkedOn,
    rel:tracked?'noopener noreferrer sponsored':'noopener noreferrer',
    disclosure:tracked?'Hamsa Nomads may earn a commission.':''
  };
}

export function tourBookingLink(featured,referrals){
  if(!featured?.productCode)return null;
  return resolveBookingLink({key:'tour:viator:'+featured.productCode,provider:'viator',scope:'exact',
    productCode:featured.productCode,directUrl:featured.sourceUrl,checkedOn:'2026-12-24'},referrals);
}
export function cityTourBookingLink(cityId,ideas,referrals){
  // Prefer the actual destination collection over an unrelated attraction page.
  const direct=ideas.map(t=>t.source).find(url=>providerUrl('viator',url)?.pathname.endsWith('-ttd'));
  return resolveBookingLink({key:'city:viator:'+cityId,provider:'viator',scope:'browse',directUrl:direct,checkedOn:'2026-12-24'},referrals);
}
const cityHotelCanonicalIds=Object.freeze({
 'hotel:th-samui-green':['samui','Samui Green Hotel'],
 'hotel:th-samui-buri-rasa':['samui','Buri Rasa Village Samui'],
 'hotel:th-samui-banana-fan':['samui','Banana Fan Sea Resort'],
 'hotel:th-samui-library':['samui','The Library Koh Samui'],
 'hotel:th-samui-resotel':['samui','Samui Resotel Beach Resort']
});
export function hotelBookingLink(id,referrals){
  const city=cityHotelCanonicalIds[id];if(city)return cityHotelBookingLink(...city,referrals);
  return resolveBookingLink({key:id+':booking',provider:'booking',scope:'exact',directUrl:editorialHotelListings[id],checkedOn:id?.startsWith('hotel:il-jerusalem-')?'2026-12-30':checkedOn},referrals);
}
export function cityHotelBookingLink(cityId,name,referrals){
  const id=cityId+'|'+pesachHotelKey(name);
  const booking=resolveBookingLink({key:'city-hotel:'+id+':booking',provider:'booking',scope:'exact',directUrl:cityHotelListings[id],checkedOn},referrals);
  return booking&&{...booking,notice:cityHotelNotices[id]||''};
}

// Only verified property/brand website hosts are exposed as hotel information.
// Unknown hosts remain research-only until validated; never send traffic to other booking affiliates.
const hotelWebsiteHosts=new Set(['prima-hotels-israel.com','thechurchillhotel.com','sarrosahotel.com','castlepeakhotel.net','mezzohotel.com','villadelsolpr.com','hyatt.com','samuigreenhotel.com','reservation.burirasa.com','minorhotels.com','bananafansea.com','thelibrarysamui.com','samuiresotel.com','all.accor.com','movenpick.accor.com','lunarpatong.com','hilton.com','anterahotel.com','hoteloblitasplazadearmascusco.com','costadelsolperu.com','tierravivahoteles.com','pestana.com','vilabicuda.com','sarovarhotels.com','eighty2onm.com','newmarkhotels.com','thehydehotel.com','empresshotels.com','shangri-la.com','hotelmets.jp','ent-terrace.com','khaosan-hotels.com','dusit.com','cinnamonhotels.com','ellaflowergardenresort.com','hamilton.co.kr','keahotels.is','floracollection.is','parkhousehotelbrooklyn.com','theavenueplaza.com','brooklynhotel-nyc.com','marriott.com','fivetownsinn.com','allegriahotelny.com','longbeachhotelny.com','ihg.com','bestwestern.com','wyndhamhotels.com','alumnaehouse.com','waveresort.com','beachlinerhotel.com','grandbeachhotel.com','hotelbelfastparis.com','lyon-centre.brithotel.com','hoteld.fr','maisonlutetiar.fr','hotel-franciscain.net','astoria.co.il','eng.royalplaza.co.il','goldencrown-hotels.com','leonardo-hotels.com','jacobhotels.com','astralhotels.co.il','druryhotels.com','roseninn7600.com','westgateresorts.com','universalorlando.com','hotelclermont.com','emoryconferencecenter.com']);
export function officialHotelWebsite(value){try{const u=new URL(value);if(u.protocol!=='https:'||u.port||u.username||u.password||!hotelWebsiteHosts.has(u.hostname.toLowerCase().replace(/^www\./,'')))return '';u.search='';u.hash='';return u.href;}catch{return '';}}
export function namedBookingSearch(name,city,country){
 if(!name||!city||!country)return null;
 const u=new URL('https://www.booking.com/searchresults.html');u.searchParams.set('ss',[name,city,country].join(', '));
 return {provider:'booking',providerName:'Booking.com',scope:'search',url:u.href,tracked:false,rel:'noopener noreferrer',disclosure:''};
}

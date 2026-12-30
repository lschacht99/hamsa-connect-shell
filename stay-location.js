import {explicitMapCoordinates,explicitGoogleMapsLink} from './published-journey.js?v=20261228-shabbosCalendar';
const norm=s=>String(s||'').trim().toLowerCase();
const valid=r=>Number.isFinite(r?.lat)&&Number.isFinite(r?.lng)&&Math.abs(r.lat)<=85&&Math.abs(r.lng)<=180;
export function selectedStayLocation(hotels,name,address=''){
 const matches=hotels.filter(h=>norm(h.name)===norm(name)&&(!address||norm(h.address)===norm(address)));
 return matches.length===1?matches[0]:null;
}
export function stayLocationInput({address='',pin='',hotel=null,prior=null}={}){
 address=String(address).trim().slice(0,300);pin=String(pin).trim().slice(0,1600);
 const raw=pin.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/),pair=raw?{lat:Number(raw[1]),lng:Number(raw[2])}:explicitMapCoordinates(pin);
 const link=explicitGoogleMapsLink(pin);
 if(pin&&!valid(pair)&&!link)throw Error('Enter a Google Maps place link or latitude, longitude.');
 const known=hotel&&(!address||norm(address)===norm(hotel.address))?hotel:null;
 const location=valid(pair)?pair:!pin&&valid(known)&&known.coordinateSource?known:!pin&&prior&&norm(address)===norm(prior.address)&&valid(prior)?prior:null;
 const mapUrl=link||(location?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(location.lat+','+location.lng):'');
 return {address:address||known?.address||'',hotelId:known?.id||'',...(known?.city||known?.base?{city:known.city||known.base,country:known.country}:{}),googleMapsUrl:mapUrl,...(location?{lat:location.lat,lng:location.lng,coordinateSource:known&&valid(known)&&Math.abs(known.lat-location.lat)<.000001&&Math.abs(known.lng-location.lng)<.000001?known.coordinateSource:valid(pair)?'user-provided pin':location.coordinateSource||'user-provided pin'}:{}),locationStatus:location?'mapped':address||link||known?.address?'address-only':'unresolved'};
}

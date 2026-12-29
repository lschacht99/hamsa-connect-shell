// Optional, explicitly attributed dining-review snapshots for exact venues.
// Not Hamsa reviews or Google Maps ratings. Keep sources separate from official menu/certifier links.
// Empty or unverifiable signals are omitted; no default star scores or budget bands.
const restaurantSignalRows={
 'food:usa-nyc-lox-bergson':[4.1,34,'$$–$$$','https://www.tripadvisor.com/Restaurant_Review-g60763-d12310236-Reviews-LOX_Cafe_in_Museum_of_Jewish_Heritage-New_York_City_New_York.html'],
 'food:usa-nyc-mendys-jcm':[3.9,19,'$','https://www.tripadvisor.com/Restaurant_Review-g60827-d4561719-Reviews-Mendy_s_JCM-Brooklyn_New_York.html'],
 'food:usa-nyc-chocolatte-jcm':[4.4,15,'$$–$$$','https://www.tripadvisor.com/Restaurant_Review-g60827-d7287508-Reviews-Chocolatte_Espresso_Bar-Brooklyn_New_York.html'],
 'food:th-bkk-govinda':[4.5,286,'$$–$$$','https://www.tripadvisor.com/Restaurant_Review-g293916-d3709757-Reviews-Govinda_Restaurant-Bangkok.html'],
 'food:th-cm-anchan':[4.6,623,'$$–$$$','https://www.tripadvisor.com/Restaurant_Review-g293917-d3602277-Reviews-Anchan_Vegetarian_Restaurant-Chiang_Mai.html'],
 'food:th-phuket-vegan-table':[4.7,192,'$$–$$$','https://www.tripadvisor.com/Restaurant_Review-g2315818-d15527427-Reviews-The_Vegan_Table-Talat_Yai_Phuket_Town_Phuket.html'],
 'food:mx-cozumel-fuego':[4.8,572,'$$–$$$','https://www.tripadvisor.com/Restaurant_Review-g150809-d24853387-Reviews-Fuego_Restaurant_Cozumel-Cozumel_Yucatan_Peninsula.html']
};
export const restaurantSignals=Object.fromEntries(Object.entries(restaurantSignalRows).map(([id,[rating,count,price,source]])=>[id,{rating,count,price,source,provider:'Tripadvisor',checked:'2026-12-28'}]));
function restaurantSignalEscape(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
export function restaurantSignalFor(row){
 const id=[row?.canonicalRef,row?.catalogRef,row?.id].find(k=>typeof k==='string'&&Object.hasOwn(restaurantSignals,k));
 return id?restaurantSignals[id]:null;
}
export function restaurantSignalMarkup(row,{detail=false}={}){
 const signal=restaurantSignalFor(row);if(!signal)return '';
 const {rating,count,price,source,provider,checked}=signal;
 const score=Number.isFinite(rating)&&rating>=0&&rating<=5&&Number.isInteger(count)&&count>0;
 const band=/^[$]{1,4}(?:–[$]{1,4})?$/.test(price||'');
 if((!score&&!band)||!/^https:\/\/www\.tripadvisor\.com\/Restaurant_Review-/.test(source))return '';
 const e=restaurantSignalEscape;
 const label=[score?rating.toFixed(1)+' out of 5 from '+count+' Tripadvisor reviews':'',band?'Price range '+price:'', 'checked '+checked].filter(Boolean).join('; ');
 return '<div class="restaurant-signals'+(detail?' restaurant-signals-detail':'')+'"><a href="'+e(source)+'" target="_blank" rel="noopener noreferrer" aria-label="'+e(label)+'" title="'+e(label)+'">'+(score?'<span class="restaurant-score"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l2.5 5.1 5.6.8-4.1 4 .97 5.6L10 14.7 5.03 17.3 6 11.7 1.9 7.7l5.6-.8z"/></svg><strong>'+rating.toFixed(1)+'</strong><span class="restaurant-review-count">('+count.toLocaleString('en-US')+')</span></span>':'')+(score&&band?'<span class="restaurant-signal-sep" aria-hidden="true">·</span>':'')+(band?'<span class="restaurant-price">'+e(price)+'</span>':'')+'<span class="restaurant-source">'+e(provider)+(detail?' ↗':'')+'</span></a>'+(detail?'<small>External reviews and price range · checked '+e(checked)+'</small>':'')+'</div>';
}

// Original Pesach matching and room-package sort logic recovered from directory source.
// Adapted through a local filter adapter; no booking, quote, review or account network calls.
export const defaultPesachFilters={q:'',country:'',category:'all',budget:'',onlyPriced:false,includeUnpriced:false,sort:'detailed',nights:'',adults:'2',children:'0',room:'private',currency:'USD',gebrokts:'',kitniyot:'',cholov:'',minyanSephardi:false,minyanAshkenazi:false,kids:false,singles:false,amenities:[],savedOnly:false};
export function makePesachSearch(raw={},saved=[]){
 const f={...defaultPesachFilters,...raw,q:norm(String(raw.q||'').trim()),budget:Number(raw.budget)||null};
 const values={'adults-filter':f.adults,'children-filter':f.children,'solo-room':f.room,'currency-filter':f.currency};
 const get=id=>({value:values[id]});
 const dataState={savedOnly:f.savedOnly,saved:new Set(saved),reviewsOnly:false,reviewSnapshot:null};
 const EUROPE_COUNTRIES=new Set(['Albania','Bulgaria','Croatia','Cyprus','France','Greece','Italy','Malta','Montenegro','Portugal','Spain','Switzerland','United Kingdom']);
const currencySymbols = {USD:'$',EUR:'€',ILS:'₪',GBP:'£',CAD:'C$'};
function money(amount,currency){
  const n=Number(amount);
  if(!Number.isFinite(n))return 'Price on request';
  const c=currencySymbols[currency];
  return c?c+Math.round(n).toLocaleString('en-US'):String(currency||'')+' '+Math.round(n).toLocaleString('en-US');
}
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function currentParty(){return {adults:Number(get('adults-filter').value),children:Number(get('children-filter').value),room:get('solo-room').value}}
function isSinglePrivate(rate){
  const label=norm(rate.label),basis=norm(rate.basis);
  return /single occupancy|single adult|private room|sole occupancy/.test(label+' '+basis)||(/one adult per room/.test(basis));
}
function isFullStay(rate,program){
  if(rate.comparisonExcluded||rate.soldOut||/sold out|waitlist only|unavailable/i.test(rate.availabilityNote||'')||/sold out|waitlist only|not confirmed|cancelled/i.test(program.status||'')||(rate.kind&&!['full'].includes(rate.kind)))return false;
  const label=norm(rate.label),basis=norm(rate.basis);
  if(/pre-night|pre night|first (two|four|three)|last (two|three|four)|partial(?! ocean view)|weekend|supplement|extension|add-on|post-pesach|extra guest|additional adult/.test(label+' '+basis))return false;
  // A room quoted for two adults plus children is a full-room total, not a per-child add-on.
  if(/\b(?:per child|per infant|extra child|additional child|child supplement|child surcharge|per toddler|per teen)\b/.test(label+' '+basis))return false;
  if(/whole.property|per room per night|additional room night/.test(basis))return false;
  const rateNights=Number(rate.stayNights)||Number(basis.match(/(\d+)\s*nights?/)?.[1]);
  if(rateNights&&program.nights&&rateNights!==program.nights)return false;
  if(rateNights)return rateNights>=7;
  const fullDays=basis.match(/^total room,\s*full\s*(\d+)-day program/);
  if(fullDays&&!program.nights)return Number(fullDays[1])>=7; // day count stated; nights unknown
  return /full stay|full holiday|total room|room total|per adult/.test(basis)&&Number(program.nights)>=7;
}
function declaredOccupancy(rate){
  if(Number.isInteger(rate.adults))return {adults:rate.adults,children:Number(rate.children)||0};
  const occupancy=norm(rate.occupancy).trim();
  let m=occupancy.match(/^(\d+) adults?(?:,\s*(\d+) child(?:ren)?)?$/);
  if(m)return {adults:Number(m[1]),children:Number(m[2])||0};
  if(/^single\s*\(1 guest\)/.test(occupancy))return {adults:1,children:0};
  if(/^double\s*\(2 guests\)/.test(occupancy))return {adults:2,children:0};
  // Explicit family-room totals also appear in these operator rate-sheet formats.
  m=occupancy.match(/^double\s*\+\s*(\d+)\s+child(?:ren)?(?:\s|\(|$)/);
  if(m)return {adults:2,children:Number(m[1])};
  m=occupancy.match(/^2 adults?\s*\+\s*(?:(\d+)\s*)?child(?:ren)?\b/);
  if(m)return {adults:2,children:Number(m[1]||1)};
  return null;
}
function matchingRoomRate(program,checkCurrency=false,partyOverride=null){
  const party=partyOverride||currentParty(),currency=get('currency-filter').value;
  const rates=program.prices.filter(rate=>['string','number'].includes(typeof rate.amount)&&Number(rate.amount)>0&&Number.isFinite(Number(rate.amount))&&isFullStay(rate,program)&&(!checkCurrency||rate.currency===currency));
  const candidates=[];
  for(const rate of rates){
    const occ=declaredOccupancy(rate),basis=norm(rate.basis),label=norm(rate.label);
    const perAdult=/^per adult(?:,|;|$)|^per person(?:;|,|$)/.test(basis);
    const perCouple=/^per couple(?:;|,|$)/.test(basis);
    const roomTotal=/^(?:total room|room total|per room 2 people|total per room|tourist room total for 2 adults|tourist total for 2 adults|two-adult total|full suite for 2 adults)/.test(basis)||rate.kind==='full'&&!!occ&&!perAdult&&/room total|per room|room subtotal|total for two adults|two adult total|family suite.*total|two adults in a double room|two times per.person double rate|single guest room total|per couple room/.test(basis);
    const singleExplicit=isSinglePrivate(rate);
    if(party.children>0){
      if(occ&&occ.adults===party.adults&&occ.children===party.children&&roomTotal){
        const ageNote=norm([rate.occupancy,rate.basis].join(' ')).match(/(?:under\s+\d+|aged?\s+\d+\s*[–-]\s*\d+|ages?\s+\d+\s*[–-]\s*\d+)/)?.[0]||'';
        candidates.push({...rate,estimated:false,childAgeNote:ageNote});
      }
      continue;
    }
    if(party.adults===1){
      if(party.room==='private'&&occ?.adults===1&&occ.children===0&&(singleExplicit||roomTotal)){
        candidates.push({...rate,estimated:false});
      }
      if(party.room==='shared'&&occ?.adults===1&&occ.children===0&&perAdult&&!singleExplicit&&!/4-6 twin beds|family style/.test(label+' '+basis)){
        candidates.push({...rate,estimated:false,shared:true});
      }
      continue;
    }
    if(occ?.adults===party.adults&&occ.children===0&&(roomTotal||perCouple)&&!perAdult){
      candidates.push({...rate,estimated:false});
    }else if(party.adults===2&&occ?.adults===1&&occ.children===0&&perAdult&&!singleExplicit&&!/4-6 twin beds|family style|multiple occupancy/.test(label+' '+basis)){
      candidates.push({...rate,amount:Number(rate.amount)*2,estimated:true,perAdultAmount:Number(rate.amount)});
    }else if(party.adults===2&&!occ&&perAdult&&!singleExplicit&&Number(rate.amount)>0&&!/starting rate/.test(label+' '+basis)){
      candidates.push({...rate,amount:Number(rate.amount)*2,estimated:true,perAdultAmount:Number(rate.amount)});
    }
  }
  candidates.sort((a,b)=>String(a.currency).localeCompare(String(b.currency))||Number(a.estimated)-Number(b.estimated)||Number(a.amount)-Number(b.amount));
  return candidates[0]||null;
}
function comparePrice(p){return matchingRoomRate(p,true)}
function publishedRate(p){
 const candidates=p.prices.filter(r=>Number.isFinite(Number(r.amount))&&Number(r.amount)>0&&isFullStay(r,p));
 const unitRank=r=>{const basis=norm(r.basis),occ=declaredOccupancy(r);return /^(?:per adult|per person)(?:[;,]|$)/.test(basis)&&!isSinglePrivate(r)?0:occ?.adults===2&&occ.children===0||/^per couple/.test(basis)?1:2;};
 return candidates.sort((a,b)=>unitRank(a)-unitRank(b)||Number(!!a.approximate)-Number(!!b.approximate)||String(a.currency).localeCompare(String(b.currency))||Number(a.amount)-Number(b.amount))[0]||null;
}
function featuredRate(p){return raw.publishedOnly?publishedRate(p):comparePrice(p)||matchingRoomRate(p,false)}
function priceOrder(programs,descending){
  // Rank the displayed room package only within its own currency.
  const rank=p=>{
    const rate=featuredRate(p);
    if(rate&&/^[A-Z]{3}$/.test(rate.currency))return {group:rate.currency===get('currency-filter').value?0:1,currency:rate.currency,total:Number(rate.amount)};
    return {group:p.referencePrice&&Number(p.referencePrice.amount)>0?2:3,currency:'',total:0};
  };
  return programs.map(p=>({p,...rank(p)})).sort((a,b)=>
    a.group-b.group||a.currency.localeCompare(b.currency)||(descending?-1:1)*(a.total-b.total)||a.p.name.localeCompare(b.p.name)
  ).map(row=>row.p);
}
function partyCaption(){
  const party=currentParty();
  if(party.adults===1&&party.children===0)return party.room==='private'?'1 adult · own room':'1 adult · shared room';
  return party.adults+' adult'+(party.adults===1?'':'s')+(party.children?' + '+party.children+' child'+(party.children===1?'':'ren'):'');
}
function packageCaption(rate){const nights=rate?.stayNights||Number(String(rate?.basis||'').match(/(\d+)\s*nights?/i)?.[1]);return partyCaption()+(nights?' · '+nights+' nights':'')}
function priceText(rate){if(!rate)return 'Price on request';return ((rate.estimated||rate.approximate)?'≈ ':'')+money(rate.amount,rate.currency)}
function rateContext(rate,p){
  if(!rate)return 'Ask for a 2027 package quote';
  if(raw.publishedOnly){const occupancy=rate.occupancy&&rate.occupancy!=='Check operator'?rate.occupancy:'',basis=String(rate.basis||'Full Pesach stay');return [occupancy,basis,rate.fees].filter(Boolean).join(' · ');}
  if(rate.estimated)return 'Approximate total · '+money(rate.perAdultAmount,rate.currency)+' per adult × 2';
  const occupancy=rate.occupancy&&rate.occupancy!=='Check operator'?rate.occupancy+' · ':'';
  const basis=String(rate.basis||'').replace(/^Total room,\s*/i,'per room · ');
  return occupancy+(basis||'Full Pesach stay');
}

 function hasKidsProgram(p){return p.features?.kidsProgram || (p.highlights||[]).some(h=>/kids|child|teen|day camp|babysit|cr[eè]che/i.test(h))}
function hasAmenity(p,v){
  const styles=p.styles||[],hi=(p.highlights||[]).join(' ');
  if(v==='beach')return styles.includes('beach')||/beach|waterfront|lakefront|lake access/i.test(hi);
  if(v==='spa')return styles.includes('relax')||/spa|wellness/i.test(hi);
  if(v==='learning')return styles.includes('learning')||/shiur|learning|lectures|scholar|speaker/i.test(hi);
  if(v==='excursions')return /excursion|guided outing|guided tour|day trip/i.test(hi);
  return false;
}

function matches(p,f){
  if(f.category!=='all'&&p.category!==f.category)return false;
  if(f.country&&(f.country==='Europe'?!EUROPE_COUNTRIES.has(p.country):p.country!==f.country))return false;
  if(f.q&&!norm([p.name,p.operator,p.country,p.location,p.hotel,p.summary,p.features?.hashgacha,(p.highlights||[]).join(' ')].join(' ')).includes(f.q))return false;
  if(f.nights==='7'&&p.nights!==7)return false;
  if(f.nights==='8-9'&&!(p.nights>=8&&p.nights<=9))return false;
  if(f.nights==='10'&&!(p.nights>=10))return false;
  if(f.gebrokts&&p.features?.gebrokts!==f.gebrokts)return false;
  if(f.kitniyot&&p.features?.kitniyot!==f.kitniyot)return false;
  if(f.cholov&&p.features?.cholovYisroel!==f.cholov)return false;
  if(f.minyanSephardi&&!(p.features?.minyanim||[]).includes('sephardi'))return false;
  if(f.minyanAshkenazi&&!(p.features?.minyanim||[]).includes('ashkenazi'))return false;
  if(f.kids&&!hasKidsProgram(p))return false;
  if(f.singles&&!(p.features?.singlesProgramming||p.features?.singlesWelcome))return false;
  if(f.amenities.some(v=>!hasAmenity(p,v)))return false;
  if(dataState.savedOnly&&!dataState.saved.has(p.id))return false;
  if(dataState.reviewsOnly&&!(dataState.reviewSnapshot?.programs?.[p.id]||[]).length)return false;
  if(f.onlyPriced&&!featuredRate(p))return false;
  if(f.budget){
    const comparable=comparePrice(p);
    if(comparable&&comparable.amount>f.budget)return false;
    if(!comparable&&!f.includeUnpriced)return false;
  }
  return true;
}

function sortPrograms(arr,f){
  const a=[...arr];
  const completeness=p=>(p.visual?.type==='venue'?5:0)+(p.features?.hashgacha?5:0)+(p.summary?2:0)+(hasKidsProgram(p)?1:0)+((p.highlights||[]).length?1:0)+(p.prices.length?1:0)+((dataState.reviewSnapshot?.programs?.[p.id]||[]).length?3:0);
  if(f.sort==='detailed')a.sort((x,y)=>completeness(y)-completeness(x)||x.name.localeCompare(y.name));
  if(f.sort==='name')a.sort((x,y)=>x.name.localeCompare(y.name));
  if(f.sort==='reviews')a.sort((x,y)=>(dataState.reviewSnapshot?.programs?.[y.id]?.[0]?.firsthandReviewers||0)-(dataState.reviewSnapshot?.programs?.[x.id]?.[0]?.firsthandReviewers||0)||completeness(y)-completeness(x));
  if(f.sort==='priced')a.sort((x,y)=>(raw.publishedOnly?Number(!!featuredRate(y))-Number(!!featuredRate(x)):Number(y.prices.length>0)-Number(x.prices.length>0))||completeness(y)-completeness(x)||x.name.localeCompare(y.name));
  if(['price-low','price-high'].includes(f.sort))return priceOrder(a,f.sort==='price-high');
  return a;
}


 return {filter:programs=>sortPrograms(programs.filter(p=>matches(p,f)),f),rate:p=>featuredRate(p),comparePrice:p=>comparePrice(p),rateText:priceText,rateContext,partyCaption,packageCaption,money,hasKidsProgram,hasAmenity};
}

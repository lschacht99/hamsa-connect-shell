// Internal research queue: qualifying attractions with official visitor information.
// A general place verification date is never treated as a separate hours/price check.
const ISO='2026-12-31';
const reviewed={
 'us-il-artinstitute':{
  hours:'Wed–Mon 11 AM–5 PM; Tue closed. Select Thursdays until 8 PM; closed Jan 1. Check the calendar for holiday hours.',
  price:'USD 32',priceType:'General adult admission; seniors, students and teens 14–17 $26; under 14 free. Resident discounts and ticketed exhibitions may differ.',
  hoursUrl:'https://sales.artic.edu/admissiondate',admissionUrl:'https://www.artic.edu/visit'
 },
 'us-il-field':{
  hours:'Daily 9 AM–5 PM; last entry 4 PM. Select late-opening dates until 9 PM; Thanksgiving and Christmas closed.',
  price:'From USD 30',priceType:'Published starting general admission for guests; Chicago residents from $21; Illinois free Wednesdays; some exhibitions cost extra.',
  hoursUrl:'https://www.fieldmuseum.org/tickets-and-pricing',admissionUrl:'https://www.fieldmuseum.org/tickets-and-pricing'
 },
 'us-il-garfield':{
  hours:'Wed 10 AM–8 PM; Thu–Mon 10 AM–5 PM; Tue closed. Confirm holiday hours and last entry.',
  price:'USD 10',priceType:'Non-Chicago adults 18–64; seniors 65+, children 7–17, and students with ID $5; Chicago residents free. Ticketed entry required.',
  hoursUrl:'https://garfieldconservatory.org/visit/',admissionUrl:'https://garfieldconservatory.org/visit/'
 },
 'us-il-holocaust':{
  hours:'Wed–Mon 10 AM–5 PM; Tue closed. Last entry 4 PM. Confirm Jewish and public holiday schedule.',
  price:'USD 18',priceType:'Adult non-member; senior 65+ $12; students up to 22 with ID $8; children 5–11 $6; under 5 free. Premium experiences extra.',
  hoursUrl:'https://www.ilholocaustmuseum.org/visit/plan-your-visit-skokie/',admissionUrl:'https://www.ilholocaustmuseum.org/visit/plan-your-visit-skokie/'
 }
};
const category=/\b(museums?|aquariums?|zoos?|galleries|gallery|conservator(?:y|ies)|botanic(?:al)? garden|gardens?|observator(?:y|ies)|palace|castle|historic house|heritage centre|heritage center|national park|visitor cent(?:er|re)|memorial museum|archaeological site)\b/i;
const official=value=>typeof value==='string'&&/^https:\/\//.test(value)?value:'';
export function withVisitorInfoReview(r){
 const seed=reviewed[r.id],prior=r.visitorInfoReview||{},patch=seed&&!prior.hoursChecked&&!prior.admissionChecked?seed:null,eligible=!!seed||!!prior.category||(['activity','jewish'].includes(r.type)&&category.test([r.subtype,r.name].join(' '))&&official(r.officialUrl));
 if(!eligible)return r;
 const sources=patch?[{url:patch.hoursUrl,kind:'official',claim:'Published visitor hours, checked '+ISO},{url:patch.admissionUrl,kind:'official',claim:'Published general admission, checked '+ISO}]:[];
 const info={category:'scheduled-visitor-attraction',cadenceDays:30,hoursUrl:official(prior.hoursUrl)||official(r.officialUrl),admissionUrl:official(prior.admissionUrl)||official(r.officialUrl),...prior,...(patch?{hoursUrl:patch.hoursUrl,admissionUrl:patch.admissionUrl,hoursChecked:ISO,admissionChecked:ISO}:{})};
 return {...r,visitorInfoReview:info,...(patch?{practical:{...r.practical,hours:patch.hours,price:patch.price,priceType:patch.priceType},sources:[...(r.sources||[]),...sources]}:{})};
}
export function visitorInfoReviewQueue(rows,asOf=new Date().toISOString().slice(0,10)){
 const now=Date.parse(asOf+'T00:00:00Z');if(!Number.isFinite(now))throw new Error('Expected ISO date');
 return rows.map(withVisitorInfoReview).filter(r=>r.visitorInfoReview).map(r=>{
 const v=r.visitorInfoReview,p=r.practical||{},fields=[];
 for(const [field,dataKey,dateKey,urlKey] of [['hours','hours','hoursChecked','hoursUrl'],['admission','price','admissionChecked','admissionUrl']]){
  const checked=Date.parse((v[dateKey]||'')+'T00:00:00Z'),due=!p[dataKey]||!Number.isFinite(checked)||now-checked>=v.cadenceDays*86400000;
  if(due)fields.push({field,reason:!p[dataKey]?'missing':!Number.isFinite(checked)?'not separately verified':'stale',url:v[urlKey]||'',checked:v[dateKey]||null});
 }
 return {id:r.id,name:r.name,country:r.country,city:r.city,fields};
 }).filter(r=>r.fields.length).sort((a,b)=>Number(b.fields.some(f=>f.reason==='missing'))-Number(a.fields.some(f=>f.reason==='missing'))||a.country.localeCompare(b.country)||a.name.localeCompare(b.name));
}

// Internal research queue: qualifying attractions with official visitor information.
// A general place verification date is never treated as a separate hours/price check.
const ISO='2026-12-31';
const reviewed={
 'us-il-artinstitute':{
  hours:'Wed–Mon 11 AM–5 PM; Tue closed; selected Thursdays until 8 PM.',
  price:'USD 32',priceType:'General adult admission; seniors, students and teens 14–17 $26; under 14 free. Resident discounts and ticketed exhibitions may differ.',
  hoursUrl:'https://sales.artic.edu/admissiondate',admissionUrl:'https://www.artic.edu/visit'
 },
 'us-il-field':{
  hours:'Daily 9 AM–5 PM; last entry 4 PM.',
  price:'From USD 30',priceType:'Standard visitor starting price; Chicago residents from $21; Illinois residents free on Wednesdays. Special exhibitions may cost extra.',
  hoursUrl:'https://www.fieldmuseum.org/tickets-and-pricing',admissionUrl:'https://www.fieldmuseum.org/tickets-and-pricing'
 },
 'us-il-garfield':{
  hours:'Wed 10 AM–8 PM; Thu–Mon 10 AM–5 PM; Tue closed.',
  price:'USD 10',priceType:'Non-Chicago adults 18–64; seniors 65+, children 7–17, and students with ID $5; Chicago residents free. Ticketed entry required.',
  hoursUrl:'https://garfieldconservatory.org/visit/',admissionUrl:'https://garfieldconservatory.org/visit/'
 },
 'us-il-holocaust':{
  hours:'Wed–Mon 10 AM–5 PM; Tue closed; last entry 4 PM.',
  price:'USD 18',priceType:'Adult non-member; senior 65+ $12; students up to 22 with ID $8; children 5–11 $6; under 5 free. Premium experiences extra.',
  hoursUrl:'https://www.ilholocaustmuseum.org/visit/plan-your-visit-skokie/',admissionUrl:'https://www.ilholocaustmuseum.org/visit/plan-your-visit-skokie/'
 },
 'usa-philly-weitzman':{
  hours:'Wed–Sun 10 AM–5 PM; Mon–Tue closed.',
  price:'Free',priceType:'General admission; reserve a time for the family gallery and check exhibition tickets.',
  hoursUrl:'https://theweitzman.org/visit/',admissionUrl:'https://theweitzman.org/visit/'
 },
 'usa-nyc-jewish-museum':{
  hours:'Sun–Mon and Sat 11 AM–6 PM; Thu 11 AM–8 PM; Fri 11 AM–4 PM; Tue–Wed closed.',
  price:'USD 24',priceType:'Adults; seniors $14, students $10, ages 18 and under free. Free Saturdays and third Thursdays from 5 PM.',
  hoursUrl:'https://thejewishmuseum.org/visit/',admissionUrl:'https://thejewishmuseum.org/visit/'
 },
 'usa-nyc-eldridge':{
  hours:'Sun–Fri 10 AM–5 PM; Sat closed.',
  price:'USD 15',priceType:'Adults; seniors/students $10; ages 5–17 $8; under 5 free. Pay what you wish Mondays and Fridays.',
  hoursUrl:'https://www.eldridgestreet.org/visit',admissionUrl:'https://www.eldridgestreet.org/visit'
 },
 'il-tel-aviv-anu':{
  hours:'Sat–Thu 10 AM–5 PM; Fri 10 AM–2 PM.',
  price:'NIS 54',priceType:'Regular admission; students with ID NIS 44; under 5 free.',
  hoursUrl:'https://anumuseum.org.il/plan-your-visit/',admissionUrl:'https://anumuseum.org.il/plan-your-visit/'
 },
 'il-jerusalem-israel-museum':{
  hours:'Mon, Wed, Thu and Sat 10 AM–4 PM; Tue 4–8 PM; Fri 10 AM–2 PM; Sun closed.',
  price:'NIS 62',priceType:'Adults; students NIS 45; ages 5–18 NIS 31, free Tuesdays and Saturdays (individuals). Audio guide included.',
  hoursUrl:'https://www.imj.org.il/node/898866',admissionUrl:'https://www.imj.org.il/en/node/1249261'
 },
 'il-jerusalem-yad-vashem':{
  hours:'Sun, Tue, Wed 9 AM–4 PM; Mon and Thu 9 AM–7:30 PM; Fri 9 AM–1 PM; Sat closed.',
  price:'Free',priceType:'Advance booking required for every visit; Holocaust History Museum age 10+.',
  hoursUrl:'https://wwv.yadvashem.org/visiting.html',admissionUrl:'https://wwv.yadvashem.org/visiting.html'
 },
 'fr-paris-musee-dart-et-dhistoire-du-judaisme':{
  hours:'Tue–Fri 11 AM–6 PM; Sat–Sun 10 AM–6 PM; Mon closed. Some exhibition periods have longer hours.',
  price:'EUR 13',priceType:'Standard adult ticket; children under 18 free. Collection free first Saturday monthly from October to June.',
  hoursUrl:'https://www.mahj.org/fr/visiter/acces-et-horaires',admissionUrl:'https://www.mahj.org/fr/visiter/tarifs-et-reservations'
 },
 'fr-paris-louvre-museum':{
  hours:'Mon, Thu, Sat–Sun 9 AM–6 PM; Wed and Fri 9 AM–9 PM; Tue closed; last entry one hour before closing.',
  price:'EUR 22–32',priceType:'EUR 22 for EEA citizens or residents; EUR 32 for other adults. Under 18 free; EEA under 26 free with proof. Timed booking recommended.',
  hoursUrl:'https://www.louvre.fr/en/visit/hours-admission/',admissionUrl:'https://www.louvre.fr/en/visit/hours-admission/'
 },
 'fr-overnight-lyon-chrd':{
  hours:'Wed–Sun 10 AM–6 PM; first Wed monthly opens at 11 AM; ticket desk closes 5:15 PM.',
  price:'EUR 6',priceType:'Permanent collection; EUR 4 reduced; combined temporary exhibition EUR 8; under 18 free.',
  hoursUrl:'https://www.chrd.lyon.fr/musee/informations-pratiques',admissionUrl:'https://www.chrd.lyon.fr/musee/informations-pratiques'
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

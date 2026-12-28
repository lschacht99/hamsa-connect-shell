// Preview-only bridge from the published reader to the shared immersive renderer.
export const JOURNEY_KEY='hamsa.publishedJourney.v1';
export const JOURNEY_COPY_KEY='hamsa.publishedJourney.copy.v1';
const valid=r=>Number.isFinite(r?.lat)&&Number.isFinite(r?.lng)&&Math.abs(r.lat)<=85&&Math.abs(r.lng)<=180;
const clean=v=>typeof v==='string'?v.trim():'';
const mode=v=>({walk:'walk',walking:'walk',car:'car',drive:'car',taxi:'car',boat:'boat',ferry:'boat',train:'train',rail:'train',plane:'plane',flight:'plane'}[clean(v).toLowerCase()]||'unknown');
const palette=['#b76f51','#7a9270','#6d8e86','#829052','#4c8e9a','#b48b62','#567d89'];
function dayAnchor(t,date,rows,legs){const row=rows.find(valid),leg=legs.find(l=>l.dates?.includes(date)&&valid(l));return row||leg||null}
export function journeyCoverage(t,legs=[]){
 if(!t?.id||!t.days||t.kind==='living-plan')return {eligible:false,reason:''};
 const days=Object.entries(t.days),rows=days.flatMap(([,r])=>r),unmapped=rows.filter(r=>!valid(r)&&!['food','hotel'].includes(r.category)),missingDays=days.filter(([d,r])=>!dayAnchor(t,d,r,legs)).length;
 if(rows.filter(valid).length<2)return {eligible:false,reason:'Journey view needs at least two mapped activities.'};
 if(unmapped.length)return {eligible:false,reason:'Journey view needs '+unmapped.length+' more mapped '+(unmapped.length===1?'activity':'activities')+'.'};
 if(missingDays)return {eligible:false,reason:'Journey view needs map locations for '+missingDays+' '+(missingDays===1?'day':'days')+'.'};
 return {eligible:!!days.length,reason:''};
}
export function journeyEligible(t,legs=[]){return journeyCoverage(t,legs).eligible}
function imageRecord(im,origin,photoURL,author=''){if(!im?.photo)return null;const url=photoURL(im.photo);return url?{url,alt:clean(im.photoAlt),origin,author:clean(im.author)||author,credit:im.credit||null}:null}
export function buildPublishedJourney(t,{legs=[],author='Traveler',photoURL=()=>'',placeImage=()=>null,sharedImages=()=>[],dayImages=()=>[],stayPlace=()=>null,cover='',returnURL='' }={}){
 if(!journeyEligible(t,legs))return null;
 const dates=Object.keys(t.days).sort(),chapters=dates.map((date,i)=>{
  const meta=t.dayMeta?.[date]||{},rows=t.days[date],base=clean(meta.base)||t.country,anchor=dayAnchor(t,date,rows,legs);
  const toStop=(r,context=anchor)=>{const primary=placeImage(r),shared=sharedImages(r)||[],photos=[...shared.map(im=>imageRecord(im,im.demo?'Example photo · stock':im.personal?'Traveler photo':'Published traveler photo',photoURL,im.personal?author:'')),imageRecord(primary,'Place photo',photoURL)].filter(Boolean),images=[...new Map(photos.map(p=>[p.url,p])).values()];
   const entries=[...(r.storyText?[{author,text:r.storyText}]:[]),...(r.publishedNote?[{author,text:r.publishedNote}]:[]),...(Array.isArray(r.contributions)?r.contributions.filter(c=>clean(c.text)).map(c=>({author:clean(c.author)||'Contributor',text:c.text,demo:!!c.demo})):[])];
   return {id:String(r.id),name:clean(r.name),displayName:clean(r.displayName)||clean(r.name),category:clean(r.category),lat:valid(r)?r.lat:context.lat,lng:valid(r)?r.lng:context.lng,unmapped:!valid(r),catalogRef:clean(r.catalogRef),time:clean(r.time)||clean(r.mealType),note:clean(entries[0]?.text),entries,tip:clean(r.tip),about:[...new Set([clean(r.description),clean(r.editorialNote),clean(r.interlude)].filter(Boolean))].join(' '),website:clean(r.website)||clean(r.source),arriveBy:mode(r.arriveBy||r.transport),photos:images};
  };
  const stays=(t.stays||[]).filter(s=>s.suggested===true&&(s.checkin===date||s.checkout===date)).map(s=>{const place=stayPlace(s)||s,context=s.checkout===date?anchor:(rows.filter(valid).at(-1)||anchor),p=valid(s)?s:valid(place)?place:context;return {...toStop({id:s.id,name:s.name,category:'hotel',time:s.checkout===date?'Suggested check-out':'Suggested check-in',description:s.address||'',website:s.source,lat:p.lat,lng:p.lng}),unmapped:!valid(s)&&!valid(place),stay:true,when:s.checkout===date?'out':'in'}});
  const stops=[...stays.filter(s=>s.when==='out'),...rows.map((r,j)=>toStop(r,rows.slice(0,j).filter(valid).at(-1)||rows.slice(j+1).find(valid)||anchor)),...stays.filter(s=>s.when==='in')];
  if(!stops.length)stops.push({id:'day-'+i,name:clean(meta.title)||'Free day',category:'day',time:'Day plan',lat:anchor.lat,lng:anchor.lng,unmapped:true,entries:[],photos:[],note:'',about:clean(meta.storyText)||clean(meta.publishedNote)||clean(meta.description)||'No specific activity is scheduled for this day.',arriveBy:'unknown'});
  const dayNote=[...new Set([clean(meta.storyText),clean(meta.publishedNote),clean(meta.description),clean(meta.foodPlanNote)].filter(Boolean))].join(' ')
  if(dayNote)stops[0].dayNote=dayNote;const dayPhotos=(dayImages(date,rows)||[]).map(im=>imageRecord(im,im.demo?'Day photo · example stock':im.personal?'Day photo · traveler':'Day photo · place',photoURL,im.personal?author:'')).filter(Boolean);stops[0].photos=[...new Map([...stops[0].photos,...dayPhotos].map(p=>[p.url,p])).values()];
  return {day:i+1,date,city:base,title:clean(meta.title)||'A day in '+base,subtitle:dayNote,color:palette[i%palette.length],night:(t.stays||[]).find(s=>s.checkin<=date&&s.checkout>date)?.name||'',mode:'',kind:'generic',stops};
 });
 return {version:1,id:String(t.id),title:clean(t.title),country:clean(t.country),author:clean(author),intro:clean(t.intro)||clean(t.subtitle),cover:photoURL(cover),returnURL,chapters,tripNotes:[...(t.publicTripNotes||[]),...(t.tips||[])].filter(v=>typeof v==='string'),demo:!!(t.demoPeer||t.sharedReviewStory||t.editorialDemoNotes),demoKind:t.demoPeer||t.sharedReviewStory?'fictional':t.editorialDemoNotes?'example-notes':''};
}

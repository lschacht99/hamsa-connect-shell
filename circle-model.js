// Original circle post and poll input validators, no network service or sample user data.
export const circlePostTypes=Object.freeze({discussion:'Discussion',companions:'Find travel companions',activity:'Propose an activity',shabbos:'Shabbos or meal',trip:'Propose a trip',local_event:'Local event suggestion'});
const dateValid=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v;
export function proposalPayload(raw={}){
 const kind=raw.kind??'discussion';
 if(!Object.hasOwn(circlePostTypes,kind))throw Error('Choose a post type.');
 if(kind==='discussion')return {kind,place:'',start:null,end:null};
 const place=String(raw.place||'').trim(),start=raw.start||null,end=raw.end||null;
 if(Array.from(place).length>100||start&&!dateValid(start)||end&&!dateValid(end)||end&&!start||end&&end<start)throw Error('Enter a valid area and optional date range.');
 const capacity=raw.capacity==null||raw.capacity===''?null:Number(raw.capacity);
 if(capacity!==null&&(kind!=='activity'||!Number.isInteger(capacity)||capacity<1||capacity>100))throw Error('Enter an activity capacity from 1 to 100.');
 return {kind,place,start,end,...(capacity===null?{}:{capacity})};
}
const optionValid=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}(T([01]\d|2[0-3]):[0-5]\d)?$/.test(v)&&dateValid(v.slice(0,10));
export function pollPayload(options,zone=''){
 if(!Array.isArray(options)||options.length<2||options.length>5||!options.every(optionValid)||new Set(options).size!==options.length)throw Error('Choose 2–5 distinct valid date options.');
 zone=String(zone||'').trim();
 if(zone.length>100||options.some(v=>v.length>10)&&!zone)throw Error('Enter the destination time zone for timed options.');
 if(zone){try{new Intl.DateTimeFormat('en',{timeZone:zone});}catch{throw Error('Enter a valid time zone, e.g. Asia/Bangkok.');}}
 return {options:[...options],zone};
}

export const eligible=(state,key)=>state.member&&state.profile.review==='approved-demo'&&state.circles.includes(key);
export function createLocalPost(state,key,{body,kind,place,start,end,capacity,options},id){if(!eligible(state,key))throw Error('Join the approved demo circle first.');body=String(body||'').trim().slice(0,1500);if(!body)throw Error('Write a message.');const proposal=proposalPayload({kind,place,start,end,capacity});const poll=options?.length?pollPayload(options):null;return {...state,circlePosts:[...state.circlePosts,{id,key,body,proposal,poll,vote:null,replies:[],created:new Date().toISOString()}]};}
export function replyLocalPost(state,key,id,body){if(!eligible(state,key))throw Error('Join the approved demo circle first.');body=String(body||'').trim().slice(0,1000);if(!body)throw Error('Write a reply.');return {...state,circlePosts:state.circlePosts.map(p=>p.id===id&&p.key===key?{...p,replies:[...p.replies,body]}:p)};}
export function voteLocalPost(state,key,id,value){if(!eligible(state,key))throw Error('Join the approved demo circle first.');return {...state,circlePosts:state.circlePosts.map(p=>p.id===id&&p.key===key&&p.poll?.options.includes(value)?{...p,vote:p.vote===value?null:value}:p)};}

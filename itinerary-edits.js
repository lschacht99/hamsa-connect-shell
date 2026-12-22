// Storage-agnostic day edits shared by the schema-3 planner and legacy shared journeys.
// Caller-specific persistence, permission checks and scheduling policy stay outside this reducer.
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const dateKey=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x);
const idKey=x=>typeof x==='string'&&x.length>0?x.toLowerCase():'';
export function editItineraryDays(raw,action,{validDates,canPlace=()=>true,canChange=()=>true,pruneEmpty=false}={}){
 if(!record(raw)||!record(action)||!Array.isArray(validDates))throw Error('Invalid itinerary edit.');
 const allowed=new Set(validDates.filter(dateKey));
 const requireDay=d=>{if(!allowed.has(d))throw Error('Choose a day inside this trip.');};
 const checkId=s=>{if(!record(s)||!idKey(s.id)||typeof s.name!=='string'||!s.name.trim())throw Error('Invalid activity.');};
 const days=structuredClone(raw);
 requireDay(action.date);
 const day=action.date,rows=days[day]??=[];
 if(!Array.isArray(rows))throw Error('Invalid activity list.');
 const existingIds=new Set(Object.values(days).flat().map(s=>idKey(s?.id)).filter(Boolean));
 const fresh=s=>{checkId(s);const key=idKey(s.id);if(existingIds.has(key))throw Error('Activity already exists.');existingIds.add(key);return structuredClone(s);};
 const place=(stop,date,kind)=>{requireDay(date);if(!canPlace(stop,date,kind,days))throw Error('This activity cannot be placed on that day.');};
 const locate=()=>{const i=rows.findIndex(s=>s?.id===action.id);if(i<0)throw Error('Activity unavailable.');return i;};
 const change=(s,kind)=>{if(!canChange(s,kind))throw Error('This activity is locked or protected.');};
 switch(action.kind){
  case 'add':{const s=fresh(action.stop);place(s,day,'add');rows.push(s);break;}
  case 'remove':{const i=locate();change(rows[i],'remove');rows.splice(i,1);break;}
  case 'up':case 'down':case 'reorder':{
   const i=locate(),j=action.kind==='reorder'?action.index:i+(action.kind==='up'?-1:1);
   if(action.kind!=='reorder'&&(j<0||j>=rows.length))break;
   if(!Number.isInteger(j)||j<0||j>=rows.length)throw Error('Invalid activity position.');
   if(i!==j){change(rows[i],'reorder');const [s]=rows.splice(i,1);rows.splice(j,0,s);}break;
  }
  case 'move':case 'replace':{
   const i=locate(),current=rows[i],target=action.kind==='move'?action.target:(action.target??day);
   requireDay(target);change(current,action.kind==='move'||target!==day?'move':'replace');
   const s=action.kind==='replace'?structuredClone(action.stop):current;checkId(s);
   if(s.id!==current.id)throw Error('Activity identity cannot change.');
   if(target===day){rows[i]=s;break;}
   place(s,target,'move');rows.splice(i,1);(days[target]??=[]).push(s);break;
  }
  case 'duplicate':{
   const i=locate();change(rows[i],'duplicate');
   const s=fresh({...rows[i],id:action.newId});place(s,day,'duplicate');rows.splice(i+1,0,s);break;
  }
  case 'duplicate-day':{
   const target=action.target;requireDay(target);
   if(target===day||!rows.length||!Array.isArray(action.newIds)||action.newIds.length!==rows.length)throw Error('Choose a different day and valid activity identities.');
   const copies=rows.map((s,i)=>{change(s,'duplicate');const next=fresh({...s,id:action.newIds[i]});place(next,target,'duplicate');return next;});
   (days[target]??=[]).push(...copies);break;
  }
  default:throw Error('Unknown itinerary edit.');
 }
 if(pruneEmpty)for(const [d,items] of Object.entries(days))if(Array.isArray(items)&&!items.length)delete days[d];
 return days;
}

// Date-scoped catalog picker. City membership uses recorded place labels;
// distance is calculated only from a real point in the user's selected day.
const token=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const labels=x=>[x?.city,x?.area,x?.base,x?.zone].map(v=>String(v||'').trim()).filter(Boolean);
export const pickerPoint=x=>typeof x?.lat==='number'&&typeof x?.lng==='number'&&Number.isFinite(x.lat)&&Number.isFinite(x.lng)&&Math.abs(x.lat)<=90&&Math.abs(x.lng)<=180&&(x.lat!==0||x.lng!==0);
export function pickerMiles(a,b){
 if(!pickerPoint(a)||!pickerPoint(b))return null;
 const r=Math.PI/180,dlat=(b.lat-a.lat)*r,dlng=(b.lng-a.lng)*r;
 return 3958.8*2*Math.asin(Math.sqrt(Math.min(1,Math.sin(dlat/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dlng/2)**2)));
}
const includesCity=(raw,city)=>{const s=token(raw),c=token(city);return !!c&&(' '+s+' ').includes(' '+c+' ')};
const nyNames=['new york city','nyc','manhattan','brooklyn','queens','bronx','staten island'];
export function pickerCityMatch(p,city){
 if(!city)return false;
 const raw=String(city).toLowerCase();if(['new york city','nyc','new york, ny','new york'].includes(raw))return labels(p).some(x=>token(x)==='new york'||nyNames.some(c=>includesCity(x,c)))||nyNames.some(c=>includesCity(p.address,c));
 const records=[...labels(p),p.address].filter(Boolean);return records.some(raw=>includesCity(raw,city));
}
export function pickerCategory(p){
 const k=token(p.category),name=token(p.name),s=k+' '+name;
 if(/food|restaurant|cafe|meal|bakery|kosher dining|grocery|dining/.test(k))return 'food';
 if(/jewish|synagogue|chabad|mikvah|shul|kosher/.test(k)||/\b(chabad|synagogue|mikvah|shul)\b/.test(name))return 'jewish';
 if(/park|nature|outdoor|adventure|beach|hiking|garden|wildlife|trail/.test(s))return 'outdoors';
 if(/museum|art|culture|heritage|history|historic|architecture|gallery/.test(s))return 'culture';
 return 'other';
}
export const pickerCategories=[['all','All types'],['jewish','Jewish life'],['culture','Museums & culture'],['outdoors','Outdoors'],['food','Food & markets'],['other','Other']];
export function pickerContext(t,date,rows){
 const day=t?.days?.[date]||[],meta=t?.dayMeta?.[date]||{},country=token(meta.country||t?.country),countries=new Set([meta.country,t?.country,...(Array.isArray(t?.countries)?t.countries:[]),...rows.map(p=>p.country)].map(token).filter(Boolean));if(['usa','us','united states','united states of america'].some(c=>countries.has(c)))for(const c of ['usa','us','united states','united states of america'])countries.add(c);
 const candidateCity=[meta.base,meta.city,...(t?.stays||[]).filter(s=>s.status==='staying'&&s.checkin<=date&&s.checkout>=date).flatMap(labels),...day.flatMap(labels),t?.city,t?.base].find(v=>token(v)&&!countries.has(token(v))&&!['unassigned destination','multiple destinations'].includes(token(v)))||'';
 const stays=(t?.stays||[]).filter(s=>s.status==='staying'&&s.checkin<=date&&s.checkout>=date&&pickerPoint(s)&&(!candidateCity||pickerCityMatch(s,candidateCity)||labels(s).length===0));
 const points=day.filter(p=>pickerPoint(p)&&token(p.name)!==country&&(!candidateCity||pickerCityMatch(p,candidateCity)||!labels(p).length));
 // Use the actual chosen stay or an actual planned stop, never a country centroid or suggested hotel.
 const anchor=stays.length===1?stays[0]:(points.length?points[0]:null);
 const city=candidateCity||(anchor&&labels(anchor)[0])||'';
 const cities=[...new Map(rows.flatMap(r=>labels(r).slice(0,1)).filter(c=>!countries.has(token(c))&&!/^\d/.test(c)).map(c=>[token(c),c])).values()].sort((a,b)=>a.localeCompare(b));
 const defaultScope=city?'day':anchor?'near':'choose';
 return {city,anchor,cities,defaultScope};
}
export function pickerFilter(rows,context,{query='',scope=context.defaultScope,savedOnly=false,category='all',city=''}={},isSaved=()=>false){
 const q=token(query),words=q.split(' ').filter(Boolean);
 const distance=p=>context.anchor?pickerMiles(p,context.anchor):null;
 const scoped=p=>{
  if(scope==='all')return true;
  if(scope==='city')return pickerCityMatch(p,city);
  if(scope==='near')return distance(p)!==null&&distance(p)<=15;
  if(scope==='day')return pickerCityMatch(p,context.city)||(distance(p)!==null&&distance(p)<=15);
  return false;
 };
 return [...new Map(rows.filter(p=>p.id&&p.category!=='hotel'&&scoped(p)&&(!savedOnly||isSaved(p))&&(category==='all'||pickerCategory(p)===category)&&words.every(w=>token([p.name,...labels(p),p.country,p.category,p.description,p.address].join(' ')).includes(w))).map(p=>[p.id,p])).values()]
  .map(p=>({...p,pickerSaved:!!isSaved(p),pickerDistance:distance(p)}))
  .sort((a,b)=>Number(token(b.name).startsWith(q))-Number(token(a.name).startsWith(q))||Number(b.pickerSaved)-Number(a.pickerSaved)||(a.pickerDistance??1e6)-(b.pickerDistance??1e6)||a.name.localeCompare(b.name));
}

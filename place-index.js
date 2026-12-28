// Legacy guide IDs remain unchanged; newly researched records use immutable source IDs.
export function guidePlaceRef(guideId,row,index){return 'guide:'+guideId+':'+(row?.researchAdded&&row?.researchId?row.researchId:index);}
export const placeIdentity=(country,name)=>[country,name].map(v=>String(v||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ')).join('|');
const located=p=>Number.isFinite(p?.lat)&&Number.isFinite(p?.lng);
const near=(a,b)=>!located(a)||!located(b)||Math.hypot(a.lat-b.lat,a.lng-b.lng)<.035;
const role=p=>p.sourceQuest?'quest':p.id?.startsWith('food:')||p.category==='food'?'food':p.id?.startsWith('hotel:')||p.category==='hotel'?'hotel':'place';
const present=v=>v!==undefined&&v!==null&&v!=='';
const trusted=p=>!['visit','saved'].includes(p.origin);
const urls=p=>[p.factSource,p.source,p.website,p.activityFacts?.source,...(p.sources||[])].filter(x=>/^https:\/\//i.test(x||''));
export function buildPlaceIndex(records){
 const aliases=new Map(),rows=new Map(),names=new Map(),byRef=id=>rows.get(aliases.get(id)||id);
 const compatible=(p,c)=>c&&role(p)===role(c)&&placeIdentity(p.country,p.name)===placeIdentity(c.country,c.name)&&near(p,c);
 for(const p of records){if(!p?.id||!p.name)continue;
 const key=placeIdentity(p.country,p.name),candidates=[...(names.get(key)||[])].map(id=>rows.get(id)).filter(c=>compatible(p,c)),explicit=byRef(p.catalogRef)||byRef(p.guidePlaceId),validExplicit=explicit&&placeIdentity(explicit.country,'')===placeIdentity(p.country,'')&&role(explicit)===role(p)&&near(p,explicit)&&(!trusted(p)||compatible(p,explicit));
 const existing=byRef(p.id)||(validExplicit?explicit:null)||(role(p)!=='quest'&&candidates.length===1?candidates[0]:null),id=existing?.id||p.id;
 if(!existing){const copy={...p,id,sources:[...new Set(urls(p))]};rows.set(id,copy);const keys=names.get(key)||new Set();keys.add(id);names.set(key,keys);}
 else if(trusted(p)&&trusted(existing)){const copy={...existing};for(const [k,v] of Object.entries(p)){if(!['id','name','country','origin','catalogRef','guidePlaceId','sources','lat','lng','activityFacts'].includes(k)&&!present(copy[k])&&present(v))copy[k]=v;}if(!located(existing)&&located(p)){copy.lat=p.lat;copy.lng=p.lng;}if(p.activityFacts&&typeof p.activityFacts==='object'){copy.activityFacts={...p.activityFacts,...Object.fromEntries(Object.entries(copy.activityFacts||{}).filter(([,v])=>present(v)))};if(copy.activityFacts.description)copy.description=copy.activityFacts.description;}copy.sources=[...new Set([...urls(existing),...urls(p)])];rows.set(id,copy);}
 aliases.set(p.id,id);aliases.set(id,id);
 }
 return {aliases,rows};
}

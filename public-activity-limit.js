// Local review-only public post guard. Server enforcement must use authenticated actor IDs and transactional checks.
const textKey=v=>String(v||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
const date=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v.slice(0,10))?v.slice(0,10):'';
export const PUBLIC_ACTIVITY_LIMIT=5;
export const PUBLIC_UNDATED_LIMIT=2;
export function publicActivityEntries(posts,plans,{actor='local',planActor=actor,canonical=x=>x,activityRef=x=>x,isGenericPlace=(place,country)=>place===country,today=new Date().toISOString().slice(0,10)}={}){
 const rows=[];
 for(const p of posts||[]){if((p.owner||'local')!==actor||!['activity','shabbos','local_event','trip'].includes(p.proposal?.kind)||p.closed||p.cancelled||p.private||p.reviewShared||p.visibility==='private')continue;
 const start=date(p.scheduled)||date(p.proposal.start),end=date(p.proposal.end)||start,ranges=start?[{start,end}]:[...(p.poll?.options||[])].map(date).filter(Boolean).map(d=>({start:d,end:d}));if(ranges.length&&!ranges.some(r=>r.end>=today))continue;
 const country=textKey(p.key),place=textKey(p.proposal.place),title=textKey(p.proposal.title||p.body),ref=p.catalogRef?canonical(p.catalogRef):'';
 rows.push({id:'circle:'+p.id,ref,country,place,title,genericPlace:!!isGenericPlace(place,country),ranges:ranges.filter(r=>r.end>=today)});}
 for(const p of plans||[]){if(p.owner!==planActor||p.visible!==true||p.cancelled||p.closed||p.end<today)continue;for(const o of p.offers||[]){const d=date(o.date);if(!d||d<today||o.closed||o.cancelled)continue;rows.push({id:'offer:'+o.id,ref:canonical(activityRef(o.activityId)||''),country:textKey(p.country),place:'',title:textKey(o.title),ranges:[{start:d,end:d}]});}}
 return rows;
}
const samePlace=(a,b)=>a.country===b.country&&(a.ref&&b.ref?a.ref===b.ref:(!!a.place&&a.place===b.place&&!a.genericPlace&&!b.genericPlace||!!a.title&&a.title===b.title&&(!a.place||!b.place||a.place===b.place)));
const overlaps=(a,b)=>a.ranges.some(x=>b.ranges.some(y=>x.start<=y.end&&x.end>=y.start));
const duplicatePairs=rows=>{const set=new Set();for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)if(samePlace(rows[i],rows[j])&&overlaps(rows[i],rows[j]))set.add([rows[i].id,rows[j].id].sort().join('|'));return set;};
export function validatePublicActivityChange(before,after){
 const undated=r=>r.filter(x=>!x.ranges.length).length;
 if(after.length>PUBLIC_ACTIVITY_LIMIT&&after.length>before.length)throw Error('You can have up to 5 open public activities. Close one before posting another.');
 if(undated(after)>PUBLIC_UNDATED_LIMIT&&undated(after)>undated(before))throw Error('You can have up to 2 undated activities. Choose a date or poll for this one.');
 const old=duplicatePairs(before),next=duplicatePairs(after);if([...next].some(key=>!old.has(key)))throw Error('You already have an activity at this place on that date. Open or edit that activity instead.');
 return after;
}

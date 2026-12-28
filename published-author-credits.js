/* Public credit presentation only. Never infer authors from private collaborators or membership. */
export function publishedAuthorCredits(t,primary){
 const explicit=Array.isArray(t?.publishedAuthors)?t.publishedAuthors:[];
 const baseline=primary&&typeof primary.name==='string'?primary:{name:'Anonymous traveler'};
 const entries=explicit.length?explicit:[baseline];
 const clean=entries.filter(a=>a&&typeof a.name==='string'&&a.name.trim()).map(a=>({name:a.name.trim(),...(typeof a.id==='string'?{id:a.id}:{}),...(typeof a.photo==='string'?{photo:a.photo}:{}),...(typeof a.demoPeer==='string'?{demoPeer:a.demoPeer}:{})}));
 const creator=clean.findIndex(a=>baseline.id&&a.id===baseline.id||a.name===baseline.name);if(creator>0)clean.unshift(...clean.splice(creator,1));
 const seen=new Set(),authors=clean.filter(a=>{const key=a.id||a.name.toLocaleLowerCase();if(seen.has(key))return false;seen.add(key);return true;});
 if(!authors.length)authors.push({name:baseline.name||'Anonymous traveler'});
 return authors;
}
export function compactAuthorCredit(authors){
 const first=a=>a.name.trim().split(/\s+/)[0];
 return authors.length===1?authors[0].name:authors.length===2?first(authors[0])+' & '+first(authors[1]):first(authors[0])+' + '+(authors.length-1)+' others';
}
export function authorInitials(name){return name.trim().split(/\s+/).slice(0,2).map(n=>Array.from(n)[0]||'').join('').toUpperCase();}

// Synthetic review fixtures only: generated people, not verified live accounts.
export const demoPeople=Object.freeze({
 local:{name:'Leah',identity:'woman'},
 maya:{name:'Miri Kaplan',identity:'woman',snapshot:'A windy train-platform snapshot'},
 noa:{name:'Tamar Ben-Ami',identity:'woman',snapshot:'Laughing with a friend at the market'},
 eli:{name:'Eli Rosen',identity:'man',snapshot:'A break on the trail with a friend'},
 rachel:{name:'Rochel Stein',identity:'woman'},
 dan:{name:'Dovid Levin',identity:'man'},
 devorah:{name:'Devorah Weiss',identity:'woman',snapshot:'Two friends figuring out the next stop'},
 shimon:{name:'Shimon Abecassis',identity:'man',snapshot:'A trail break with a friend'}
});
export const demoPersonNames=Object.freeze(Object.fromEntries(Object.entries(demoPeople).map(([id,p])=>[id,p.name])));
export const demoPortraitIds=Object.freeze(Object.keys(demoPeople).filter(id=>id!=='local'));
export const demoProfileSnapshot=id=>demoPeople[id]?.snapshot?{photo:'./photos/demo/'+id+'-snapshot.webp',photoAlt:demoPeople[id].snapshot+' · fictional example',demo:true,illustrative:true}:null;

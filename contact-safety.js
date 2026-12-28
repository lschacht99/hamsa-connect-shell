// Review-only: one bidirectional contact decision for all private-contact entry points.
// The actor and mode must come from the current trusted UI context, not from user input.
export function contactBlocked(prefs,mode,actor,peer){
 if(!actor||!peer||actor===peer)return false;
 return !!(prefs?.[[mode,actor,peer].join('|')]?.blockedAt||prefs?.[[mode,peer,actor].join('|')]?.blockedAt);
}
export function requireContact(prefs,mode,actor,peer){
 if(contactBlocked(prefs,mode,actor,peer))throw Error('Cannot contact this traveler.');
}

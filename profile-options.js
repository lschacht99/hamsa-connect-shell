// Current assigned ISO 3166-1 alpha-2 codes: avoid deprecated FX, SU, etc.
const codes='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
const names=new Intl.DisplayNames(['en'],{type:'region'});
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const aliases={'usa':'US','us':'US','united states of america':'US','uk':'GB','britain':'GB','great britain':'GB','england':'GB','scotland':'GB','wales':'GB','holland':'NL','czech republic':'CZ','burma':'MM','ivory coast':'CI','turkey':'TR','viet nam':'VN','south korea':'KR','north korea':'KP','russia':'RU'};
export const countries=codes.map(code=>({code,name:names.of(code),flag:String.fromCodePoint(...[...code].map(c=>127397+c.charCodeAt(0)))})).sort((a,b)=>a.name.localeCompare(b.name,'en'));
const byCode=new Map(countries.map(c=>[c.code,c])),byName=new Map(countries.map(c=>[normalize(c.name),c]));
export const countryFor=x=>byCode.get(String(x||'').trim().toUpperCase())||byCode.get(aliases[normalize(x)])||byName.get(normalize(x))||null;
export const countryLabel=x=>{const c=countryFor(x);return c?c.flag+' '+c.name:String(x||'').trim()};
export const splitTags=v=>[...new Set(String(v||'').split(',').map(x=>x.trim()).filter(Boolean))];
export function selectedCountries(v){const seen=new Set();return splitTags(v).map(x=>countryFor(x)?.name||x).filter(x=>{const k=normalize(x);if(seen.has(k))return false;seen.add(k);return true})}
export const activityTags=['Hiking','Camping','Cycling','Nature & wildlife','Museums & history','Food & markets','Beach & swimming','Photography','Skiing','Water sports','Volunteering','Jewish heritage','Arts & crafts','Road trips','City exploring'];
export const travelStyleTags=['Laid back','Adventurous','Budget-friendly','Comfortable','Slow travel','Off the beaten path','City breaks','Nature escapes','Road trips','Group trips','Solo travel','Kosher travel'];
export function tagOptions(values,value){return [...new Set([...values,...splitTags(value)])];}

/** Only explicitly selected visited places; unknown entries remain honest textual fallbacks. */
export function visitedFlagsMarkup(value,esc){
 const selected=selectedCountries(value);if(!selected.length)return '';
 return '<div class="profile-visited profile-visited-flags"><h3>Places I’ve been</h3><div class="profile-flag-rail" role="group" aria-label="Visited countries" tabindex="0">'+selected.map(name=>{const c=countryFor(name),label=c?.name||name;return '<button type="button" class="profile-flag-button'+(c?'':' profile-flag-unknown')+'" data-action="profileFlagReveal" data-id="'+esc(label)+'" title="'+esc(label)+'" aria-label="'+esc(label)+'" aria-pressed="false"><span class="profile-country-flag" aria-hidden="true">'+esc(c?.flag||'🌐')+'</span>'+(c?'':'<span class="profile-flag-fallback">'+esc(label)+'</span>')+'</button>'}).join('')+'</div><div class="profile-flag-reveal" role="status" aria-live="polite" hidden></div></div>';
}

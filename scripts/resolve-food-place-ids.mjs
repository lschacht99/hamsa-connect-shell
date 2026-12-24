// Read-only resolver candidate audit; never writes IDs automatically.
// Run with a restricted GOOGLE_MAPS_API_KEY environment variable; do not commit keys.
// Output is an audit JSON. Validate high-confidence place IDs against branch/address before updating food-google-ids.js.
import {foodPlaces} from '../food-catalog.js';
const key=process.env.GOOGLE_MAPS_API_KEY;if(!key)throw Error('Set GOOGLE_MAPS_API_KEY in your environment. Do not paste it into the source.');
const country=process.argv[2],city=process.argv[3];const rows=foodPlaces.filter(r=>(!country||r.country===country)&&(!city||r.city===city));const audit=[];
for(let i=0;i<rows.length;i+=20){const batch=rows.slice(i,i+20),res=await fetch('https://mapstools.googleapis.com/v1:resolveNames',{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':key},body:JSON.stringify({queries:batch.map(r=>({text:r.name+', '+r.address}))})});if(!res.ok)throw Error('Resolution request failed with HTTP '+res.status);const body=await res.json();audit.push(...batch.map((r,j)=>({id:r.id,name:r.name,address:r.address,placeId:body.results?.[j]?.entity?.place?.replace(/^places\//,'')||null,confidence:body.results?.[j]?.confidence||null,error:body.failedRequests?.[j]?.message||null,requiresBranchVerification:true})));}console.log(JSON.stringify(audit,null,2));

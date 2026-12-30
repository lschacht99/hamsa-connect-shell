// Read-only audit of the current suggested-route catalog.
import {auditLegacyRoutes} from './itinerary-quality.mjs';
import {researchPlaces,researchRoutes} from './research-catalog.js';
const all=auditLegacyRoutes(researchRoutes,researchPlaces);
const sum=rows=>({
 routes:rows.length,
 routeDays:rows.reduce((a,r)=>a+r.dayCount,0),
 overnightRoutes:rows.filter(r=>r.overnightBases.length).length,
 noHotelDossier:rows.filter(r=>r.overnightBases.length&&!r.dossier).length,
 explicitHotelStops:rows.reduce((a,r)=>a+r.explicitHotelStops,0),
 routesWithFoodPlan:rows.filter(r=>r.hasFoodPlan).length,
 routesWithShabbosPlan:rows.filter(r=>r.hasShabbosPlan).length,
 mappedStopOccurrences:rows.reduce((a,r)=>a+r.mappedStopOccurrences,0),
 stopOccurrences:rows.reduce((a,r)=>a+r.stopOccurrences,0),
 withNewDossier:rows.filter(r=>r.dossier).length
});
console.log(JSON.stringify({all:sum(all),usa:sum(all.filter(r=>r.country==='United States')),israel:sum(all.filter(r=>r.country==='Israel')),byCountry:[...new Set(all.map(r=>r.country))].map(country=>({country,...sum(all.filter(r=>r.country===country))}))},null,2));

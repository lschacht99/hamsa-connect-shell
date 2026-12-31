import {researchPlaces} from '../research-catalog.js';
import {visitorInfoReviewQueue} from '../visitor-info-review.js';
const asOf=process.argv[2]||new Date().toISOString().slice(0,10);
const queue=visitorInfoReviewQueue(researchPlaces,asOf);
const country=process.argv[3];
const filtered=country?queue.filter(p=>p.country.toLowerCase()===country.toLowerCase()):queue;
console.log(JSON.stringify({asOf,eligible:researchPlaces.filter(p=>p.visitorInfoReview&&(!country||p.country.toLowerCase()===country.toLowerCase())).length,due:filtered.length,queue:filtered},null,2));

# France destination depth — review-only (2026-12-31)

## Deliverables and QA
- 31 mapped additions, all official civic-address (Base Adresse Nationale/IGN) house-number results. Pin is an address, not independently confirmed hotel or museum entrance.
- 8 Jewish sites/community resources; 14 kosher-food options; 2 general activities; 7 hotel candidates. 4 city/area planning notes.
- Paris/Cadet/Opéra/Marais/Bastille: 7 records. Lyon/Villeurbanne: 13 records. Strasbourg: 4 records. Marseille: 7 records.
- Main research source catalog increased 1,655→1,686 on branch; 205 source routes unchanged. No new itinerary (route-quality system pending; this is location-level enrichment). Ten France hotel results when 3 older Paris economy hotels are counted.
- The exact main research-catalog.js blob 2d1413e77368bf78d0b7f179529ae91a69276f93 was used for the in-memory canonical integration test. ID uniqueness, place/address bounds, source HTTPS, guide and food projections, practical facts, hotel pins and route preservation passed. No production or shared preview deployment.

## Hotel shortlist

All routes are IGN pedestrian-network distance/time estimates between geocoded civic addresses (checked UTC 2026-12-31). Not a physical entrance check, Shabbos-access certification or current availability confirmation. Compare total dated price including local taxes, room occupancy, cancellation, and Friday arrival/checkout. Never imply a hotel serves kosher meals unless confirmed.

| Hotel | Evidence/recommendation | Estimated walking to anchor | Rate evidence |
|---|---|---|---|
| Hôtel Belfast | Local Chabad names property (Lutetia uses former property name) | 678 m / 10 min to Chabad Champs-Élysées ([walking route](https://www.google.com/maps/dir/?api=1&origin=10%20avenue%20Carnot%2C%2075017%20Paris&destination=122%20Avenue%20des%20Champs-%C3%89lys%C3%A9es%2C%2075008%20Paris&travelmode=walking)) | Chabad publishes 10% code CHABAD (not tested); no dated price quote. |
| Brit Hotel Confort Lyon Centre – Hôtel de Paris | Local Chabad names property (Lutetia uses former property name) | 293 m / 4 min to Beth Habad Lyon Centre-Ville ([walking route](https://www.google.com/maps/dir/?api=1&origin=16%20rue%20de%20la%20Plati%C3%A8re%2C%2069001%20Lyon&destination=10%20rue%20Mulet%2C%2069001%20Lyon&travelmode=walking)) | Direct operator search; price unknown. |
| Hôtel D | Local Chabad names property (Lutetia uses former property name) | 324 m / 5 min to Beth Chabad Strasbourg ([walking route](https://www.google.com/maps/dir/?api=1&origin=15%20rue%20du%20Foss%C3%A9%20des%20Treize%2C%2067000%20Strasbourg&destination=59%20rue%20du%20Faubourg-de-Pierre%2C%2067000%20Strasbourg&travelmode=walking)) | Compare dated direct room rate; tourist office lists broad €120–700 single/double indicative range, not a current quote. |
| Maison Lutetia R | Local Chabad names property (Lutetia uses former property name) | 605 m / 9 min to Beth Chabad Strasbourg ([walking route](https://www.google.com/maps/dir/?api=1&origin=2%20bis%20rue%20du%20G%C3%A9n%C3%A9ral%20Rapp%2C%2067000%20Strasbourg&destination=59%20rue%20du%20Faubourg-de-Pierre%2C%2067000%20Strasbourg&travelmode=walking)) | Tourist office lists €99–250 range for single or double room; dates/taxes unknown, not a live quote. |
| Hôtel Couvent du Franciscain | Local Chabad names property (Lutetia uses former property name) | 206 m / 3 min to Beth Chabad Strasbourg ([walking route](https://www.google.com/maps/dir/?api=1&origin=18%20rue%20du%20Faubourg%20de%20Pierre%2C%2067000%20Strasbourg&destination=59%20rue%20du%20Faubourg-de-Pierre%2C%2067000%20Strasbourg&travelmode=walking)) | Tourist office indicative single €80–250 and double €85–300; not a live date quote. |
| ibis budget Strasbourg Centre République | Independent economy-brand candidate | 843 m / 13 min to Beth Chabad Strasbourg ([walking route](https://www.google.com/maps/dir/?api=1&origin=23A%20rue%20Oberlin%2C%2067000%20Strasbourg&destination=59%20rue%20du%20Faubourg-de-Pierre%2C%2067000%20Strasbourg&travelmode=walking)) | Direct date quote not obtained. Economy brand; not a guaranteed low price. |
| ibis budget Marseille Vieux-Port | Independent economy-brand candidate | 733 m / 11 min to Grande Synagogue Breteuil – Beth Yossef ([walking route](https://www.google.com/maps/dir/?api=1&origin=46%20rue%20Sainte%2C%2013001%20Marseille&destination=119%20rue%20Breteuil%2C%2013006%20Marseille&travelmode=walking)) | Direct date search; price unknown. |

**No dated sample rate was verifiable**: the published municipal-office ranges are indicative, not a specific night or live room quote. Belfast's published community code is not tested. The Strasbourg ibis budget is not attributed to Chabad because Chabad's directory gives a different address. Le Rhul is not part of catalog due to conflicting civic number; shaded budget alternative not implied.

## Certification and practical source notes
- [Beth Din de Lyon certified establishments](https://www.bethdin-lyon.fr/produits-etablissements-certifies/) is the authority for the eight Lyon/Villeurbanne food records. Neshama Kitchen spelling of rue Mulet is confirmed by the [Chabad branch](https://www.habadlyon.com/templates/articlecco_cdo/aid/1506418/jewish/Beth-Habad-Lyon-1er-Centre-Ville.htm) and the linked ordering listing. French addresses geocoded as civic pins. Confirm current teuda, holiday hours, Friday pickup and country-specific observance standards.
- [Consistoire de Marseille restaurant directory](https://consistoiredemarseille.com/restaurants/) names restaurants supervised by Beth Din de Marseille (Rav Shmouel Melloul), supplemented by official [kosher shops directory](https://consistoiredemarseille.com/directory/categories/boucherie). Super K is categorized rather than asserted as a dated certificate. Individually verify certification.
- [Chabad visitor guide in Paris](https://www.loubavitch.fr/welcome-to-paris/english) gives meal reservation contacts and Chez Guy's supervision. [Marais](https://habad3est.fr/shabbat) and [Bastille](https://bethloubavitchb.kehila.io/en/shabbat) have local reservation paths. Synagogue worship/visitor entry details must be checked. Don't assume every date or community service includes meals.
- [Champs-Élysées Chabad's recommended accommodation](https://chabadchampselysees.com/en/accommodation/6165/) and [Strasbourg Chabad's food/hotel list](https://www.loubavitchstrasbourg.com/templates/articlecco_cdo/aid/3327951/jewish/Restaurants-Kosher-food-Hotels.htm) are genuinely community-sourced lodging context. Hotel mechanisms, accessibility, Jewish meals and minyan remain to be confirmed.
- [Grande Synagogue Breteuil](https://consistoiredemarseille.com/breteuil/) public worship schedule [here](https://consistoiredemarseille.com/horaires-grande-syna/). Historic tourist visits currently suspended; do not schedule a sightseeing interior visit.

## Held / not mapped
- ibis Lyon Centre Perrache: operator address 28 cours de Verdun Perrache, IGN returned street-only, not house number. Hold until a named property pin is verified.
- Shalva Café: operator directory 365 avenue de Mazargues, IGN returned street-only. Hold until an exact location is corroborated.
- Le Rhul Marseille: operator address 269 bis Corniche Kennedy; IGN returned 269 (without bis). Hold because the address-specific pin isn't proven. Chabad lists 269, and the city tourism site quotes indicative €250–320 doubles in summer, not necessarily budget.
- Lyon Bozen: possible renamed commercial operation; Lyon directory verification requires follow-up. Marseille Au Falafel Prado and Shawarma City: address conflicts. Kaïts Kitchen: explicitly no teuda in the source, excluded.

## Itinerary implications (not final routes)
- Paris: differentiated central bases and reservation paths; match solo/community meals, couples' central walks, and family room/holiday closure constraints.
- Lyon: Presqu’île public museum and certified meat/dairy food cluster, separate park-and-food day on east bank; avoid scheduling the CHRD for younger children without age suitability check. Need route chain, opening schedules and meals mapped per route before publication.
- Strasbourg: compact Chabad and lodging cluster; do not assume Colmar has equivalent Shabbos amenities. Plan day excursions with confirmed meals and returning Friday timing.
- Marseille: Vieux-Port and Breteuil in one walkable cluster, Prado waterfront and meals as a separate weekday zone. Build a separate Shabbos-ready base around confirmed services and meal plans.

Next evidence priorities: verified entrances/physical walking, dated room prices, Friday/Sunday reservation specifics, and actual itinerary timing/traveler-type QA. These records intentionally avoid invented details and unsupported photos.

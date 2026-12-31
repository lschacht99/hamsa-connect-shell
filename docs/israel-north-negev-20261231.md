# Israel north and Negev research, 2026-12-31

27 mapped records (8 hotels, 6 food, 4 Jewish sites, 9 other activities) in a separate review branch. Current base catalog test: 1,655 to 1,682 rows; no duplicate IDs or normalized place names. All were projected through the existing guide, hotel and food entry points. Prior Netanya, Herzliya, Ashdod and Mizpe Ramon staging is deliberately untouched. No new itinerary is published.

## Hotel shortlist: comparison candidates, not certified recommendations

| City | Stay | Why shortlist | Price and Shabbos constraints |
|---|---|---|---|
| Tiberias | Prima Galil | Operator reports Tiberias Rabbinate dining, family rooms and synagogue; close to Chabad | Actual quote, minyan, keys, meal reservations, checkout unresolved |
| Tiberias | Astoria Galilee | Operator reports Tiberias Rabbinate, Shabbos elevator, free parking and nearby shuls | Compare quote with Prima; key/minyan and specific meals unresolved |
| Tiberias | Royal Plaza | Onsite kosher dining and synagogue, quieter southern shore | Different cluster; no walk-to-city-center assumption; quote and current services unresolved |
| Haifa | Golden Crown | Onsite rabbinically supervised dining, German Colony base | Saturday 16:00 checkout is not necessarily after Shabbos; ask about later checkout and nearby shul |
| Beersheba | Leonardo Negev | Official restaurant lists local Rabbinate and Friday dinner | Hebrew and English operator descriptions conflict on synagogue; ask directly. No room quote |
| Eilat | Prima Music | Official onsite kosher dining and Shabbos synagogue listing, Coral Beach | Separate from downtown; confirm eruv, minyan, keys and meal package |
| Eilat | Jacob Eilat | Central city, official Eilat Rabbinate | No Shabbos elevator/no onsite parking; ask low-floor room and keys |
| Eilat | Astral Village | Ground-level rooms and onsite synagogue, Eilat Rabbinate; family facilities | Official winter promotion from ₪482 for couple incl breakfast, selected dates only, not a date-specific available price; Saturday 14:00 standard checkout, request later checkout |

No claim of a current certificate inspected or community recommendation that we did not obtain, no unknown minyan is shown as confirmed. The hotels are editor-curated based on practical operator evidence; no traveler endorsement badges. A true relative budget price requires dated quotes for same occupancy and meal inclusions. Astral promotion: https://new.astralhotels.co.il/Deal?lang=heb&ro=10137_1&s=31993.

## Pedestrian routing

Retrieved OpenStreetMap/FOSSGIS walking network estimates on 2026-12-31. Distances/durations exclude the building-to-sidewalk snaps (nearby, 3–38m); they are not entrance survey, eruv, incline, sidewalk safety or Shabbos permission checks. Duration is routing engine time not a guaranteed walking time. Only the two actual Chabad routes are stored in walkToChabad fields.

| Route | Distance | Router time | Endpoint snap distances |
|---|---:|---:|---:|
| Prima Galil → Chabad 7 Rashi St | 249.3m | 3.4 min | 16.1m / 17.1m |
| Astoria → Chabad 7 Rashi St | 542m | 7.2 min | 26.3m / 17.1m |
| Royal Plaza → Rabbi Meir Baal Haness tomb | 557.5m | 7.4 min | 37.7m / 13.2m |
| Golden Crown → Haifa City Museum | 241.3m | 3.2 min | 21.4m / 19.8m |
| Astral Village → Ranch House | 721.2m | 9.6 min | 38.4m / 26.2m |
| Jacob Eilat → BBA | 874.5m | 11.7 min | 2.6m / 9.0m |

## Held for follow-up

Ascent hostel (Safed): potentially cheaper and Shabbos hospitality, but reliable named pin and contemporaneous operator rates needed; exclude stale advertised hostel prices. Adraba Eilat: operator publishes Mehadrin claim and Friday closure/menu, but exact restaurant map coordinate not yet established; do not guess. Other available Haifa council registry entries (Cafe Lumiere, Monk PureKeto, etc.) still need reliable pins and venue details. Israel travel warnings and closures should be checked for the actual itinerary dates. For broad park anchors route from the park's official entrance before delivery, not a centroid.

## Itinerary quality gate

Use the existing 13-point quality standard (research/itinerary-quality-20261230). This is a researched place batch, not generic itinerary output. Before publishing Tiberias, Eilat, Haifa or Negev routes, add actual sample room totals for matched dates and occupancy, entrance-based walking routes, explicit family/solo/couple pacing, realistic weekday transfer distances, attraction ticket/access details, up-to-date food verification, Friday buffer, meal and minyan arrangements and Shabbos access confirmation. For Eilat compare central cluster vs southern beach; for Tiberias north-city Chabad vs southern heritage cluster. No production or shared review-preview deployment made.

## Test

Node virtual module import against local base used real research catalog, guide/meal and hotel projection. All 27 had unique IDs, coordinates in regional bounds, source links, descriptions, map links and practical logistics. All 6 food records projected as food and all 13 guide records as guide stops. All 8 hotels surfaced in hotel catalog; Israel research hotel count 11 including previous supplemental hotels.

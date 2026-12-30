# Initial itinerary quality audit — December 30, 2026

Read-only source audit against the guest review catalog at 7ca057d. All numbers refer to research route drafts, not website visitor counts or bookings.

| Region | Existing route drafts | Overnight routes (excluding final-day overnight labels) | Mapped stop occurrences | All stop occurrences | Structured lodging dossiers |
| --- | ---: | ---: | ---: | ---: | ---: |
| Worldwide | 205 | 162 | 1,407 | 1,664 | 0 |
| USA | 36 | 35 | 233 | 233 | 0 |
| Israel | 8 | 8 | 45 | 45 | 0 |

All existing routes have general food and Shabbos plan text, but **none contains a structured hotel recommendation/quote dossier**, and none includes an explicit hotel as a stop. A general food plan or a mapped itinerary is not enough to establish realistic routing, opening-hour compatibility or a feasible Shabbos stay. Existing routes should remain labeled suggestions, not presented as fully bookable packages. Prioritize upgrades for the 43 overnight USA/Israel routes; require the new gate for new itineraries going forward. No existing draft is automatically deleted or downgraded.

Run `node itinerary-quality-audit.mjs` against updated catalog data for refreshed counts. Synthetic fixtures are only tests of the authoring gate; never expose them as real destinations.

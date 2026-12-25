# Canonical place registry (review shell)

The place index is a single lookup projection of existing public source records. It does not introduce a new content database or delete raw source data.

- Stable priority: lodging, food, City Quest, country guides, original editorial route records, then public visits and saved public records. Editorial meal occurrences are aliases of existing food IDs.
- Same-country, exact normalized place names within approximately 0.035° of recorded coordinates (when both coordinates exist) may resolve to one known place when unambiguous. Explicit source IDs can identify the same place; incompatible roles or locations are not merged. Food, lodging and quests remain distinct service roles.
- The original occurrence IDs remain aliases, and each itinerary retains its own visit dates, start time, notes and photos. Only curated source records contribute to curated canonical facts. Public visits cannot overwrite those facts.
- Details and bookmarked places use the canonical ID. Older saved IDs resolve through aliases. The country map avoids repeat pins for one canonical place.
- Existing food/community/hotel source files remain authoritative for specialized facts; no new source data is invented.

For a production database migration, use a canonical places table and place_aliases table, with the existing food/community/lodging service records linked by place ID and itinerary visits linked separately. Preserve source URLs, fact history, user access rules and old aliases. The current shell is a local review simulation; it has not modified production data.

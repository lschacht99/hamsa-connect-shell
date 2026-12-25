# Public activity limits (review shell)

One shared guard applies before a public activity is posted via a circle, an itinerary invitation or a catalog place invitation; it also validates newly published upcoming-plan activity offers and schedule edits.

- Up to five active public activities for a local or synthetic account, with no more than two undated activities. A valid date poll counts as dated. Closed, cancelled and past activities release slots; discussion, buddy searches, private trip coordination and private plans are excluded.
- Same canonical venue and overlapping dates by one actor are rejected. For custom venues, exact location or title is checked conservatively; generic city names alone are not treated as the same venue. Distinct dates/places remain possible.
- Existing records are not deleted or forcibly hidden. Existing over-limit accounts may edit or reduce their records without worsening a violation. A rejected change leaves the earlier state intact.

This is local review behavior, not production abuse prevention. The backend must apply the same constraints transactionally using authenticated account IDs and stable canonical place IDs, across all creation paths, with server-side authorization and rate limiting.

# Hamsa Connect — frontend review

A portable, static Hamsa Nomads traveler interface. This is a review prototype, not an operational booking or community service. The official site remains independent.

## Run

Serve this directory with any static web server (for example `python -m http.server 8000`), then open `http://localhost:8000/`. No package installs, framework, hosted backend or CI is required. GitHub Pages may serve the same root files.

## Working local demonstration

- Guest event-first home, public example itinerary feed, filters, full day-by-day reader, real OpenStreetMap view on request, links to public guides and official events.
- Join/save/cancel retains context, bookmark and follow are distinct, use an itinerary creates a private local copy.
- Member Travel Home, create a named trip with destination and dates, day activities, personal notes, optional shareable tips, costs and ratings, private share preview, explicit local-only shared-story feed publication and revocation, saved and followed trips. Shared stories exclude original itinerary dates and private notes.
- Optional traveler profile, country interests, simulated pending/approved community views, local circle joins, private inbox example, city quest bookmarks, Pesach shortlist and guest/member example application.
- Real public Winter Adventures event stays interest-only, with an explicit link to the official source. Demo applications never submit, charge or send email.

The two itinerary examples use published guide highlights and approximate geographic pins. They do not represent members' actual trips. Photos are loaded only from public Hamsa guide/event URLs; maps use a public OpenStreetMap embed. Offline core planning remains available; maps and photos need internet. No user data is sent to an application server. Store only demonstration data in browser local storage. Community approval is explicitly simulated.

## Tests and next phase

Run `node state.test.mjs` for state, privacy and route contracts; `node render.test.mjs` for 14 markup smoke checks. A lightweight public GitHub Actions workflow runs these checks and Chrome desktop/mobile-sized render smoke tests; also runs a dependency-free Chrome interaction test for guest/member save, private editing, share preview, simulated profile/circle, inbox, sign-out and application demo. No test artifacts are retained. Existing actual account authentication, approved membership, live messages, cross-device sync, bookings, event emails, real tour schedules and full destination catalog are separate integrations; nothing here claims that they work through this prototype. Public links to existing functionality remain labeled.

Do not add backend credentials, private records, internal links or production data to this public repository.


### Editorial convergence
Explore and the itinerary reader reuse the previous editorial card/day reader selectors and four original public-facing routes (Sri Lanka, Japan, Vietnam, Thailand). Published-guide place and day descriptions, available credited photos and source links are retained; map coordinates are approximate. The review shell does not claim exact parity with the protected historical preview, and no live private accounts, records, bookings or emails are connected.

### Shared Hamsa blue and /app entry
The rendered editorial stylesheet uses the current Hamsa Flow navy, light blue and white palette. `/app/` loads the same scripts and CSS as the root (no second application). The recovered original desktop/mobile stylesheet and its companion are retained unmounted in `design-reference/` as the design reference for future desktop refinement.

### Original public catalog restored
92 guide cards and country links; 9 independent Pesach destination leads; 135 original public-facing program directory listings (historical snapshot, not inventory or current pricing). Local save handoffs and shortlist share one demo account; no private research, contact details, correspondence, or quote records moved. Catalog sections reuse the same Hamsa visual system. No synthetic public posts.

### Planner and map convergence
Reused the original known-coordinate projection and day reducer. Open Maps uses integrity-pinned Leaflet 1.9.4 with on-demand real OpenStreetMap tiles and attribution; no schematic substitute, prefetch, or paid API. If unavailable, fall back to the public OSM embed and local stop details. The in-map detail drawer does not remount the map. Saved places, date-bound private accommodation, chronological check-in/out, move/duplicate and timing fields are local review features; nothing is booked or shared remotely.

### City Quest convergence
Restored the original ten city fieldbook overview cards and 80 route checkpoints from existing source. Original research/field-test caveats remain visible. Guest can open full overviews and original quest links; demo members can bookmark, mark a checkpoint visited locally, and add a bookmarked walk to an itinerary day by reference. Local visit progress is not puzzle completion or attendance verification. The original interactive puzzle/audio runtime remains a separate source integration.

### Community pathways restored
Country and program circles share the original proposal types and date-poll input validation. Guest read, separate local approval, membership before composing, user-created local discussion/proposal/reply/vote, intent and group-message preview, private inbox/requests. No sample public posts, fake profiles, real recipients or counters. Server access rules and synchronization still require integration and authenticated staging tests.

### Restored Pesach search and distinct layouts
Reuses actual original Pesach filters, party-specific room matching, currency-grouped price ordering, and the original program card/drawer CSS in Hamsa blue. 228 source-linked snapshot prices across the existing directory; private operator correspondence and current availability are not copied. `/app/` is phone-sized at every viewport; the root has a wider desktop navigation and grid. Five original Sri Lanka blog photographs are preserved locally; uncertain exact attraction pins are removed.

Release assets are versioned in both entry HTML files and shell imports to prevent previously cached JS/CSS from serving the earlier UI after a Pages deployment. Bump the asset revision when changing runtime modules.

### Original desktop website chrome
The website root restores the original Hamsa Nomads brand block, header/priority row, More menu, footer groups and public design credit, adapted to shared local Explore/Guides, My Trips/Account, Community, Pesach, City Quest and Retreats. Existing external information, sponsor, helper and community paths remain on the official site. Footer WhatsApp CTA opens the official community request page rather than collecting or pretending to submit personal data in this review. `/app/` continues independently with its compact phone header and bottom navigation. Original stylesheet retained under design-reference.

### Reader route overview
The initial reader map shows sequential destination legs on real OpenStreetMap tiles, using existing country guide records (original source `hamsa-nomads/Hamsa-nomads@2a7d9191fca9284b217d3d4b726643aab2a8c1b0`, `data/guide-v2/{country}.json`, `data/editorial-itineraries.json`). Consecutive days with the same base form one leg. Exact same-country guide names link to the guide record by stable existing guide ID/index; itinerary descriptions and IDs are retained. Where a city/base record is absent, a recorded stop in that leg is explicitly used as a proxy, never guessed. Route lines represent sequence, only connect consecutive confirmed anchors, and are not road routing. Select a destination or day to reveal recorded attraction pins and unmapped activities; unknown coordinates are never fabricated. Guests keep browsing and the save/follow/share icons still enter the existing local account pathways. Chosen days and full itinerary import remain independent of map scope. No real backend access or production change.

### Pesach program search and general city guides (December 22)
Reused the actual Pesach Discover photographic visual rules and hero image from the live source (`b6e3518ebc9d79fc8749f8e9b86f7d7e930a8580`, `pesach-2027/discover.css`, `refresh.css`, `discover.js`) for the separate organized-package search. Canonical 135 program IDs and all primary metadata exactly match `pesach-programs/data/programs.json`; the existing 849 filtered source-linked snapshot rate rows and comparison logic are unchanged. Export to My Trips prefills recorded dates and stores a program reference locally, never books. `travel-research-data.js` projects only publicly listed business contact fields from `pesach-programs/data/contact-options.json` (133 records, 73 with phone sets, public-operator brochures only) and source-linked city supplements from `pesach-2027/discover-data.js`, `hotel-research.js`, `tour-guide.js`. The nine city research sets now live in the general country guide with selectable exact city links; old `#pesachplace/samui` route opens the same general Thailand hub with Koh Samui selected. No separate Pesach independent destination product is recreated. Original guide/experience links remain for full existing research; no live inventory, external submissions or private quotes copied.

### Source recovery: My Trips, activity discovery and preferred Pesach package search
Exact private Vercel preview `dpl_9sPVMSk3goC9cx8SmT7dafiW5C3K`: deployed planner.js SHA-1 `3c81cb8e00c3ea05ea39814a9647947212685c2f`, planner.css `e64716d697bbbf9635089f3a4ce06ad48929cb0c`, itinerary-edits.js `c855e24b89addc3c4b04429f6dafafccbd74463f`, journal-tools.js `0da0d7c33233a95e0d493362c75db70fd25265df`. The adapted exact journalView markup, icons and original compact/photographic planner CSS use the current blue visual tokens. Existing local state is retained (no account/session/RPC configuration copied). Day selection/expansion, route links, notes, timed activity drawer, keyboard and drag moves, undo, stay shortlist, private versions and calendar export work on local drafts. Account collaboration remains a local preview and is not a live invitation.
The original V7 Nomad Edit deck (inherited by V9) is restored as Explore/Activities from actual existing editorial stops, with pass/save/undo/details, guest join/resume, selected stop copy, and distinct explicit upcoming opt-in and date-match opt-in. Local requests/accepted activity projections remain separate from messages; user-owned plans never simulate a different person. No fictitious users, bookings, population counters or actual messages. Source data IDs and day selection persist.
Preferred exact Pesach preview `dpl_9Zb6NCNewR165ZJXDngFhnSPskTW`: index SHA-1 `0e8a0653aff0e9e3f646f900defbd4fa7d44b55a`, CSS `c9a22d208ff4a8b93299157ec86d9a482477b642`, app.js `773fbf6eb2757a1de6d010b121cc8178278b662f`. Recovered compact white program-search intro, immediate price search/results, and same program detail/export/compare/contact behavior. Preserve current catalog 135 IDs and 849 public-safe rate-detail rows instead of regressing to archived 180 base price rows. Nine city research sets remain general destination hub views, not a second Pesach product.

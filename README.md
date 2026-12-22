# hamsa-connect-shell

## Portable Connect shell — founder review

This isolated directory is a frontend-only milestone, NOT a deployment or a replacement for the public site. It preserves the existing /app route model and icon set (app/app.js) and directly reuses the storage-agnostic itinerary edit reducer at source revision 2a7d919. The new visual shell is intentionally separated from existing app, guides, booking and backend code. Hamsa Nomads is the website; Hamsa Connect names the traveler interface.

## Open
From this directory run `python -m http.server 8000`, then open http://localhost:8000/. No npm install, Supabase, Vercel, credentials, CI or backend. Use any ordinary local static server. Test data is fictional and local-only. No maps are mocked, and no event applications, email, permissions, paid services or public links are activated.

## Review
Guest: Home shows an official-event card before discovery; Explore → filter → full itinerary → Save trip → cancel or Join & save. The same reader and filter context remains. Member: My Trips, local saves, use an itinerary as a separate private copy, rename, add/reorder stops, notes, reload, preview audience; profile, inbox and community clearly gate real approval. Retreats direct entry and a local application preview, Pesach shortlist and City Quest entry are represented. Event data, guide catalog, verified-account sync, real-map component, itinerary sharing permissions, real inbox, and registration are adapters to existing systems, not rebuilt or claimed functional. No unverified activity or photos.

## Evidence
Source: PR #359 head 2a7d9191fca9284b217d3d4b726643aab2a8c1b0; /app routes and icon set verified on Development-page. Original approved design lab remains at https://hamsa-connect-design-anaipicdy-lschacht99s-projects.vercel.app/. Master record: https://chatgpt.com/space/page_92fbfc068a248191a7f0c63ed62736d9. Hamsa Flow palette #1D3D55 #E9F3FF #FFFFFF. No production or staging changes. Browser validation and recovery of the later Vercel source remain required before implementation integration.

State checks: `node state.test.mjs` (no dependencies). Browser rendering has not yet been verified.

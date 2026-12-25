# Review shell community flow QA

Scope: static review shell only. All interactions use synthetic fixtures and the browser's local state; this does not test the independent Supabase staging project or production. No real invitations, emails, account creation, chat delivery or bookings are performed. The shell's authentication is a labeled simulation, not a secure identity or session boundary. The local storage belongs to the browser, not an authenticated account. Sign-out returns to guest mode and cancels transient handoffs while retaining drafts; anyone able to use the same browser and join demo mode can continue those local drafts. Do not store private information in this preview.

## Repeatable checks
- `node state.test.mjs`: guest join/cancel/resume, local persistence, sign-out, profile privacy projection, publication selection/revocation, private route copies.
- `node circle.test.mjs`: activity creation, request state, host-only decisions, date changes, chat membership, archive/mute, community scopes.
- `node social-discovery.test.mjs`: explicit opt-in, audience/data projection, mutual travel matches, request ownership/dedup, closed/private/cancelled offer rejection, approved member requirement.
- `node review-inbox.test.mjs`, `node unified-pending.test.mjs`: direct/private vs group conversation, request consolidation and individual decisions.
- `node render.test.mjs`, `node layout.test.mjs`, `node browser.test.mjs`: actual Chrome guest and local member flows on desktop/mobile, profile edit/visibility, connection request/withdraw, meetup create/request/approve, group and private messages, sign-out/private route gate, closed living itinerary offer.

## Remaining non-local checks (not built by this work)
Real credential verification, token/session refresh and revocation, server-enforced per-user and approved-member permissions, row-level participant/host/message access, cross-device synchronization/concurrent updates, actual email/push delivery, blocked-account enforcement and abuse/rate limiting must be validated separately against an explicitly authorized test backend before launch. No credentials or private records belong in this public repository.

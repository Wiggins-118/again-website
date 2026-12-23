# Existing project audit

## What was preserved
- Warm ivory, cobalt, lime and coral visual language.
- Editorial typography and strong whitespace.
- Small-circle, four-week concept and the recurring-ritual framing.
- Activity discovery, a simple circle builder and responsive behavior.

## Problems in the starting prototype
- It was only a marketing page; no durable profile or user journey existed.
- It used a modal builder as a booking experience while clearly disclosing that it was only a demo.
- The dashboard and research claims were visual mockups rather than functioning product surfaces.
- It did not expose local data controls or privacy choices.
- There was no host or administration boundary.
- It had no routes, data model or integration preparation.

## Implementation decisions
- The public site remains an editorial, static-first experience.
- Discovery, personal dashboard, host workspace and administration sample are one responsive local MVP.
- Browser local storage is used only to demonstrate profile, join-request and attendance state.
- Real users, events and names are never presented as live inventory.
- Matching is transparent and rules-based: city (30), schedule (25), activity (25) and circle language (20), totaling 100; match reasons are displayed, and capacity is checked separately.
- Local request, host accept/decline, created circle draft and attendance states persist in browser storage.
- Authentication, authorization, database access and payments are not simulated as complete production features.

## Remaining front-end risks
- Local storage is not secure authentication or durable account storage.
- Hash navigation and in-page sections need browser testing.
- The host and participant experiences are only local demos. Do not use the sample admin page to moderate real reports.
- German translation currently covers navigation controls only.
- GDPR/privacy copy requires legal review.
- Age confirmation is UI-only and must not be presented as verification.

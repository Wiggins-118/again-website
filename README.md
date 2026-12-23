# AGAIN local MVP

AGAIN is a focused prototype for small, recurring four-week groups. It preserves the original editorial visual identity while adding a local participant, discovery, host and administration experience.

## Run

Open `index.html` directly, or serve the folder:

```powershell
cd C:\Users\donad\Documents\Personale\Programmi\again_website
python -m http.server 4173
```

Open `http://localhost:4173`.

## What works locally
- Responsive public landing page.
- Navigation labels can switch English/German; the rest of the interface is currently English.
- Mobile navigation.
- Local profile creation.
- Circle filters and explainable match scores for city, schedule, activity and language.
- Local join requests with remaining-place checks and host accept/decline flow.
- Participant dashboard, saved attendance confirmation and local data export/delete.
- Host-created circle drafts, saved locally and visible in discovery.
- Administration sample views.

## What is still simulated or incomplete
- Authentication is a browser-only local profile, not secure account authentication.
- Host and administrator roles are not server-authorized.
- Circle data is fictional and must not be presented as live inventory.
- Matching is rules-based, not friendship prediction.
- Payments, email, push notifications and real in-person booking are not enabled.
- Production legal, privacy, moderation and backup systems are not present.
- Administration and moderation are non-functional samples, not secured tools.

## Documentation
- [AUDIT.md](AUDIT.md)
- [STRATEGY.md](STRATEGY.md)
- [ARCHITECTURE.md](ARCHITECTURE.md)
- [DATABASE.md](DATABASE.md)
- [DEPLOYMENT.md](DEPLOYMENT.md)
- [.env.example](.env.example)

## GitHub Pages

The project includes a Pages deployment workflow in `.github/workflows/pages.yml`. After pushing the `main` branch to a GitHub repository, enable **Settings → Pages → Build and deployment → GitHub Actions**. The first successful workflow publishes the static site. The data is not secret-free production infrastructure; browser local storage is the only persistence.

## Proposed six-month roadmap
1. Conduct one manually coordinated Innsbruck pilot with 4–6 circles.
2. Add Supabase/PostgreSQL authentication and row-level security.
3. Add host onboarding, meeting lifecycle and attendance.
4. Add privacy, export, deletion, reporting and blocking.
5. Add German/English localization across operational flows.
6. Test EU legal requirements and add a validated pilot payment model only if the evidence supports it.

## Operating cost estimate
The static MVP can be hosted free or on a low-cost static tier. A future Supabase production environment has published plans starting at approximately US$25/month for Pro, with usage and backup considerations. Email and payment providers should be added only after pilot needs and consent flows are approved.

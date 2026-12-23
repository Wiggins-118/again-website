# Architecture

## Current implementation
The current release is a static HTML/CSS/JavaScript MVP suitable for local preview and pilot prototyping. It has no backend and makes no network submission.

## User experience
- `/` public editorial landing page.
- `#/discover` circle discovery with explainable score.
- `#/dashboard` participant dashboard.
- `#/host` host workflow demo.
- `#/admin` administrative workflow demo.

## State
Only a profile and join-request list are stored in browser `localStorage`. Values are visible to the browser user and must not be treated as secret or authoritative.

## Production migration
Use Supabase or an equivalent PostgreSQL system for:
- email/password or magic-link authentication;
- profile, circle, meeting, request and attendance records;
- server-side role tables and database row-level security;
- report, block and audit tables;
- object storage for user-controlled uploads only.

Keep matching server-side or in a pure rules module shared between application and tests. An HTTP API or Next.js server actions should not trust browser role claims.

## Minimum security model
- Verified session and `role`/circle membership checks.
- Row-level security for participant, host and administrator tables.
- CSRF protection where applicable.
- Input validation and output encoding.
- Rate limiting for authentication and reports.
- Secure secret storage outside source control.
- Audit logs for account actions and moderation decisions.

# Database plan

The MVP has no database. The following PostgreSQL-shaped entities are the minimum production model.

## Tables
- `profiles`: id, display_name, city, preferred_language, availability, interests, accessibility_flags, created_at, deleted_at.
- `circles`: id, host_id, title, activity, description, city, general_location, start_at, language, capacity, status, created_at.
- `circle_members`: circle_id, profile_id, role, status, joined_at.
- `circle_requests`: id, circle_id, profile_id, status, requested_at.
- `meetings`: id, circle_id, sequence_week, starts_at, general_location, status.
- `attendance`: meeting_id, profile_id, status, updated_at.
- `messages`: id, circle_id, author_id, body, created_at.
- `reports`: id, reporter_id, subject_profile_id, subject_circle_id, reason, status, created_at.
- `blocks`: blocker_id, blocked_id, created_at.
- `admin_audit`: actor_id, action, subject_type, subject_id, metadata, created_at.

## Authorization rules
Profiles can read their own private fields and circle fields they are authorized to see.
Hosts can manage their own circles and member status but cannot read unrelated private profiles.
Administrators require server-side role checks and auditable actions.

## Retention
Define deletion, cancellation and incident-retention periods after legal review. Do not retain precise location, identity or accessibility data longer than justified.

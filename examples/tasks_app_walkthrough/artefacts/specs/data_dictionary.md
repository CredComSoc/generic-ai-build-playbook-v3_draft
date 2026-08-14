# Data Dictionary — MB-001

**Maintained by:** Requirements Coaching Agent (under the Integrity Mandate)
**Last updated:** 14 May 2026 (after Day 2 Completeness and Integrity Check)

---

## `users` table

| Column | Type | Constraints | Notes / ADRs |
|---|---|---|---|
| `id` | `TEXT` (cuid) | `PRIMARY KEY` | Auth.js v5 expects cuid IDs |
| `email` | `TEXT` | `NOT NULL`, `UNIQUE`, `CHECK (email = LOWER(email))` | ADR-005 — lowercase enforced at application AND database level |
| `password_hash` | `TEXT` | `NOT NULL` | ADR-002 — bcrypt cost 12 prefix `$2b$12$` |
| `status` | `TEXT` | `NOT NULL`, `DEFAULT 'pending_verification'` | Values: `pending_verification`, `verified`, `disabled` |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()` | Maintained by the database |
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()` | Updated by the application's `updateUser` function — see ADR-005 revision note about defining maintenance responsibility for derived fields |

## `accounts` table (Auth.js v5)

Per `@auth/prisma-adapter` schema. Standard columns. Cited by ADR-PROG-001.

## `sessions` table (Auth.js v5)

Per `@auth/prisma-adapter` schema. Standard columns. The `expires` column is the Tier 1 NFR mechanism for the 30-minute idle-timeout (Day 2 Gap Analysis finding).

## `verification_tokens` table (Auth.js v5)

Per `@auth/prisma-adapter` schema. Token expiry is 24 hours (MH-04).

## `failed_emails` table (added by ADR-010)

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `TEXT` (cuid) | `PRIMARY KEY` | |
| `user_id` | `TEXT` | `NOT NULL`, FK to `users.id` | |
| `kind` | `TEXT` | `NOT NULL` | E.g., `verification_email`, `password_reset_email` |
| `error` | `TEXT` | `NOT NULL` | The error message from the third (final) Resend attempt |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()` | |

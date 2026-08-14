# ADR-PROG-001: Authentication Library — Auth.js v5

**Date:** 13 May 2026
**Status:** Accepted (Programme-binding — produced by the Programme Coach in response to a Tier 1 escalation from Module Build MB-001 RG-NFR session)
**Author:** Programme Coach (Tasks Programme), in response to escalation from Module Build Coach (MB-001)
**Scope:** Programme-wide. Binds every Module Build in the Tasks Programme.

---

> **NOTE:** The canonical, Programme-owned copy of this ADR lives in the Programme Working Repo at `programme/adrs/ADR-PROG-001_authentication_authjs_v5.md`. This file is the Module-Build-scope mirror, committed to MB-001's `specs/` directory so the Coding Agent can read it alongside the Module-Build ADRs without needing access to the Programme repo.

---

## Context

Module Build MB-001 (User Registration and Account Management) is the first Module Build in the Tasks Programme. Its NFR session on 13 May 2026 surfaced a decision the Module Build Coach correctly identified as **programme-binding**: which authentication library should the Programme use?

The choice has cross-Module-Build implications:
- Every subsequent Module Build that handles user identity (task ownership, sharing, project membership) will operate against this library's session model.
- Migration from one auth library to another mid-Programme is high-cost (every Module Build's auth-touching code rewrites).
- The library choice constrains hosting (some libraries assume specific runtimes) and database schema (session storage shape).

Per `playbook/04_boundaries.md` MB-Q8 and `playbook/10_programme_layer.md` Section 3, the Module Build Coach correctly escalated rather than deciding. The Programme Coach was instantiated against the Programme Working Repo and produced this ADR.

## Options Considered

1. **Auth.js v5** (open source; formerly NextAuth.js). Tight Next.js integration, supports email + OAuth providers, session-token storage in PostgreSQL.
2. **Clerk** (managed). Per-user pricing; complete UI components included; less code to write but Programme-level vendor lock-in.
3. **Roll-your-own** using Lucia or Iron Session. Maximum flexibility, maximum maintenance burden.

## Decision

**Auth.js v5.**

The Programme will use Auth.js v5 (the v5 branch, NOT v4) for all authentication and session management. The library MUST be configured with:

- **Session strategy:** database-stored (not JWT-only) — sessions live in the `sessions` table.
- **Database adapter:** the official `@auth/prisma-adapter` against the Programme's PostgreSQL instance.
- **Provider for MB-001:** `Credentials` provider only (email + password). OAuth providers (Google, Apple) are out of scope for MB-001 and will be added in MB-008.

## Rationale

- **Open source, no per-user pricing.** The Tasks Programme's economics do not support Clerk's per-user pricing once user counts grow.
- **Tight Next.js integration.** Reduces glue code.
- **Active maintenance.** v5 is the actively maintained branch as of May 2026.
- **Database-stored sessions.** Allows server-side session invalidation on logout (MH-06) — JWT-only sessions cannot be revoked before expiry.
- **Roll-your-own rejected** because the Programme operator (Sam) is one technical person; a known-good library reduces the surface area he has to maintain.

The v5 branch is mandatory because:
- The v5 API is the supported one.
- v4 will not receive new features and the v4-to-v5 migration is non-trivial — adopting v4 now would generate a forced migration mid-Programme.

## Consequences

- All Module Builds in the Tasks Programme MUST use Auth.js v5 for authentication. A Module Build cannot introduce a parallel auth system.
- The PostgreSQL schema MUST include the Auth.js-required tables (`accounts`, `sessions`, `users`, `verification_tokens`). The MB-001 schema migration MUST create these.
- The session strategy is database-stored. Logout (MH-06) deletes the session row.
- Session-store rotation is supported (relevant for future security NFRs).
- Auth.js v5 requires `next-auth@5.x` as the package — pin in `package.json`.

## Review Trigger

Revisit if any of:
- A Programme-level decision changes the runtime away from Vercel/Next.js.
- Auth.js v6 is released and contains breaking changes that affect the Programme.
- The Programme adopts a paid-managed-auth model for compliance reasons.

---

## How to Cite This ADR

In MB-001 code, cite as:

```typescript
// ADR-PROG-001: session lookup via Auth.js v5 database adapter
const session = await auth()
```

The Coding Agent MUST cite this ADR above any code that reads or writes the Auth.js session, configures the adapter, or constructs a session object.

---

## Source Material

- Module Build MB-001 NFR session, 13 May 2026 (recorded in `log/session_1_handoff_note.md`)
- Programme Coach session, 13 May 2026 18:30 BST (transcript in Programme Working Repo)
- Programme Foundation Pack Section 4 (Initial Module Decomposition)

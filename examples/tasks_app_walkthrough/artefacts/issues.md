# Issues — MB-001 (consolidated post-build issue list)

**Maintained by:** Module Build Coach
**Last updated:** 18 May 2026 (after UAT)
**Status:** Open issues being worked through; closed issues retained for traceability

---

## Severity Definitions

- **Critical (Security)** — must be fixed before the Module Build can be accepted as complete or deployed beyond the staging feature flag.
- **Critical (Spec)** — a passing test does not actually verify what the spec requires; downstream consumers will hit it as a regression.
- **High** — directly violates an ADR or NFR; will surface as a defect under known conditions.
- **Medium** — a real defect that does not block acceptance but should be fixed soon.
- **Low** — small improvements; can be deferred or batched.

---

## Open Issues

| # | Source | Severity | File / Location | Summary | Status | Fix Ticket |
|---|---|---|---|---|---|---|
| ISS-001 | Governor G-1 | Critical (Spec) | `src/auth/register.test.js:62` | Duplicate-email test asserts only on status code (409); does not assert on `error_code === "EMAIL_TAKEN"` or the message body field. Test passes but does not cover the full Gherkin Then-clause for `Duplicate email returns 409 with structured error`. | Open | TASKS-06 |
| ISS-002 | Governor G-2 | High | `prisma/migrations/__tests__/email_constraint.test.ts` | Test file named in handoff brief Section 10 does not exist. Database-level `CHECK (email = LOWER(email))` constraint is in the migration but no test verifies the constraint rejects mixed-case insert. ADR-005's database-level enforcement claim is not regression-protected. | Open | TASKS-07 |
| ISS-003 | Engineer E-1 | High | `src/auth/password.js:31` | `verifyPassword` uses `bcrypt.compareSync` instead of `bcrypt.compare`. Directly violates ADR-002. Will degrade login p95 from ~250 ms to ~500 ms under load. | Open | TASKS-08 |
| ISS-004 | Engineer E-2 | **Critical (Security)** | `src/db/users.js:33` | `findByEmail` builds SQL via template-literal interpolation (`SELECT * FROM users WHERE email = '${email}'`). SQL-injection vector. Bypasses Prisma despite ORM use elsewhere. **BLOCKING** for MB-001 acceptance. | Open | TASKS-09 |
| ISS-005 | Governor G-4 | Medium | CI configuration | k6 load test for the registration p95 latency NFR is not in CI; script exists at `loadtest/registration.js` but only runs manually. Regression in p95 would not be caught until production. | Open — escalated to Programme Coach | (Programme-scope, not a Module Build ticket) |
| ISS-006 | Engineer E-4 | Low | `src/api/auth/error_handler.js:15` | Stack traces returned in error responses when `NODE_ENV !== "production"` — includes staging. Should be limited to `development`. | Open | TASKS-10 |
| ISS-007 | UAT (Maria) | Low (UX) | `src/components/RegistrationForm.jsx` | Email field is not auto-focused on registration page load. User has to click into the field after the page loads. | Open | **TASKS-05 (post-build bolt-on)** |

---

## Triage Notes (18 May 2026, end of UAT)

### Blocking findings (must fix before acceptance)

- **ISS-004 (SQL injection in `findByEmail`)** — fix immediately. Cursor produced TASKS-09 ticket (committed before implementation) and the fix; commit `fix(TASKS-09): Replace findByEmail raw SQL with Prisma findUnique`.

### Non-blocking but high-priority (fix this week)

- **ISS-001 (under-asserting test for duplicate-email)** — TASKS-06.
- **ISS-002 (missing migration test)** — TASKS-07.
- **ISS-003 (`compareSync` in `verifyPassword`)** — TASKS-08.

### Lower priority (fix this Module Build if time permits, otherwise next Module Build)

- **ISS-006 (stack traces in staging)** — TASKS-10. Decided to fix this Module Build since it is one-line.

### Programme-scope (not a Module Build fix)

- **ISS-005 (k6 in CI)** — escalated to Programme Coach. Logged in `programme_parking_lot.md`.

### Post-build bolt-on (Maria's UAT request)

- **ISS-007 (auto-focus email field)** — handled per the post-build bolt-on protocol (`coding_agent_rules.md` Section 7). See `tickets/TASKS-05.md` and the commit reference. Per the protocol:
  1. Sam created `tickets/TASKS-05.md` BEFORE implementation.
  2. Sam committed the ticket file: `chore(TASKS-05): Add ticket for auto-focus on registration email field`.
  3. Cursor implemented the change against the ticket: `feat(TASKS-05): Auto-focus email field on registration page (post-build bolt-on)`.
  4. The implementation commit body contains the marker `[post-build bolt-on]` and the UAT reference `Surfaced during UAT 2026-05-18 with Maria.`.
  5. This issues.md entry now records the resolution.

---

## Closed Issues

| # | Closed Date | Resolution |
|---|---|---|
| ISS-004 | 18 May 2026 | TASKS-09 merged. `findByEmail` rewritten to use `prisma.users.findUnique({ where: { email } })`. Regression test added at `src/db/__tests__/users_findByEmail.test.js` covering the SQL-injection-attempt input. |
| ISS-007 | 18 May 2026 | TASKS-05 (post-build bolt-on) merged. Email field has `autoFocus` attribute; Playwright e2e test asserts the field is focused on page load. |

(ISS-001, ISS-002, ISS-003, ISS-006 remain open at end of MB-001 — they are scheduled for the start of MB-002 with explicit hand-off in the Module Build retrospective.)

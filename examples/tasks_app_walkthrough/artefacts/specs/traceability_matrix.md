# Traceability Matrix — MB-001

**Maintained by:** Requirements Coaching Agent
**Last updated:** 15 May 2026 (after RB-NFR-b closure)

---

## Must Have ↔ Scenario ↔ ADR ↔ Test File

| Must Have | Gherkin scenario(s) | ADR(s) | Test file |
|---|---|---|---|
| MH-01 (register new account) | `New user account is created on registration` | ADR-002, ADR-005, ADR-PROG-001 | `src/api/auth/__tests__/register.test.js` |
| MH-02 (duplicate email rejection) | `Duplicate email returns 409 with structured error`; `Duplicate email comparison is case-insensitive`; `Duplicate email response time matches successful registration response time` | ADR-002, ADR-005 | `src/api/auth/__tests__/register.test.js` |
| MH-03 (verification email sent) | `New user receives verification email on registration`; `Email service failure does not block registration` | ADR-010 | `src/api/auth/__tests__/register.test.js`, `src/jobs/__tests__/email.test.ts` |
| MH-04 (verify email by link) | `User can verify email by clicking the verification link` | ADR-PROG-001 (verification_tokens table) | `src/api/auth/__tests__/verify.test.js` |
| MH-05 (login with session) | `User can log in with valid credentials`; `Session expires after 30 minutes of inactivity` | ADR-002 (verifyPassword), ADR-PROG-001 | `src/api/auth/__tests__/login.test.js` |
| MH-06 (logout) | `User can log out` | ADR-PROG-001 (database session) | `src/api/auth/__tests__/logout.test.js` |
| MH-07 (request password reset) | `User can request password reset`; `Password reset email service failure handled` | ADR-010 | `src/api/auth/__tests__/reset_request.test.js` |
| MH-08 (complete password reset) | `User completes password reset with valid link`; `Old password no longer accepted after reset` | ADR-002 | `src/api/auth/__tests__/reset_complete.test.js` |
| MH-09 (passwords hashed) | All registration and reset scenarios assert hash prefix | ADR-002 | All auth tests |
| MH-10 (email lowercase) | `Registration with mixed-case email is stored lowercase`; `Duplicate email comparison is case-insensitive` | ADR-005 | `src/api/auth/__tests__/register.test.js`, `prisma/migrations/__tests__/email_constraint.test.ts` (intended — see ISS-002) |

---

## NFR coverage

| NFR | Tier | Where covered |
|---|---|---|
| Registration p95 ≤ 200 ms under 100 concurrent users | Tier 1 (perf) | k6 script `loadtest/registration.js` (NOT in CI — ISS-005) |
| WCAG 2.1 AA on forms | Tier 2 | Manual review during UAT; no automated audit yet |
| Rate limit 10/min per IP | Tier 2 | `src/api/middleware/rate_limit.js` and unit test |
| Auth.js v5 with database adapter | Tier 1 (architectural) | TASKS-01 schema; ADR-PROG-001 |
| bcrypt cost 12 (async) | Tier 1 (architectural) | TASKS-02; ADR-002 |
| Email lowercase at app + DB | Tier 1 (architectural) | TASKS-01 migration; ADR-005 |
| Async email sending | Tier 1 (architectural) | TASKS-03; ADR-010 |

---

## Coverage gaps (acknowledged)

- **MH-10 database constraint test missing** — see ISS-002 (Governor G-2). The CHECK constraint exists in the migration; the test verifying it does not. Fix ticket TASKS-07.
- **Performance NFR not in CI** — see ISS-005 (Governor G-4). Escalated to Programme Coach.

---

## Gap noted for future Module Builds

The Traceability Matrix as it currently stands lists "Test file" but does not record assertion sufficiency. In MB-001 this gap allowed ISS-001 (the under-asserting duplicate-email test) to be invisible at matrix-review time. A future revision of this template should add an "Assertion sufficiency" column. Logged in `programme_parking_lot.md` as PROG-PL-05.

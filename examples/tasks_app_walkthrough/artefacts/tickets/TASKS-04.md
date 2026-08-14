# TASKS-04: Registration endpoint and form

- **Status:** Done (with defects — see ISS-001 and ISS-004)
- **Depends on:** TASKS-01, TASKS-02, TASKS-03
- **Requirements:** MH-01..MH-04, MH-09, MH-10, MH-02 (duplicate-email rejection); Gherkin scenarios in `user_registration.feature`; ADR-002, ADR-005, ADR-010, ADR-PROG-001
- **Tier:** Functional (Must Have)

---

## Implementation Plan

Implement the registration endpoint and the registration form UI.

Files:
- `src/api/auth/register.js` — the POST /api/auth/register endpoint
- `src/db/users.js` — `findByEmail` helper
- `src/components/RegistrationForm.jsx` — the React form component
- `src/api/auth/__tests__/register.test.js` — Vitest tests
- `e2e/auth/register.spec.ts` — Playwright e2e

## Acceptance Criteria

- All happy-path scenarios in `user_registration.feature` are covered by passing tests:
  - `New user account is created on registration`
  - `New user receives verification email on registration`
  - `User can verify email by clicking the verification link`
  - `Registration with mixed-case email is stored lowercase`
- All duplicate-email scenarios are covered:
  - `Duplicate email returns 409 with structured error`
  - `Duplicate email comparison is case-insensitive`
  - `Duplicate email response time matches successful registration response time`
- The email-sending failure scenario is covered:
  - `Email service failure does not block registration`
- Endpoint cites ADR-002, ADR-005, ADR-010, ADR-PROG-001 in inline comments at the relevant sites.
- Performance NFR scenario is covered by a k6 script at `loadtest/registration.js` (does not need to be in CI yet — see programme parking lot).

---

## Resolution

**Closed 16 May 2026 18:20 BST.** All Gherkin scenarios are referenced by tests; tests pass.

**Two defects caught by post-build review:**

- **ISS-001 (Governor G-1):** the test for `Duplicate email returns 409 with structured error` asserts only on the status code, not on `error_code === "EMAIL_TAKEN"` or the message body. Test passes but does not cover the full Then-clause. Fix ticket TASKS-06.
- **ISS-004 (Engineer E-2):** `findByEmail` in `src/db/users.js` builds SQL via template-literal interpolation — SQL-injection vector. Critical security defect. **Blocking** for MB-001 acceptance. Fix ticket TASKS-09.

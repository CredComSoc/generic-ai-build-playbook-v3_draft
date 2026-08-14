# Governor Review — MB-001 (Spec Compliance and Traceability)

**Date:** 17 May 2026 (Day 5)
**Reviewer:** Claude (separate session, "Governor" mode — focus on spec compliance and traceability)
**Codebase commit reviewed:** `mb-001-build-complete` tag at HEAD
**Method:** walked every Gherkin scenario in `specs/user_registration.feature` against the test files; walked every ADR against the implementing code; verified the Traceability Matrix is correct.

---

## Scope of Review

This review is the Governor-type review per `playbook/08_post_build_protocol.md` (canary retro CP-01). It is concerned with **spec compliance and traceability**. It does not assess code quality or security — that is the Engineer review's domain.

For each Gherkin scenario, verify:
1. A test file exists at the path named in the handoff brief Section 10.
2. A test in that file claims to cover the scenario.
3. The test's assertions actually match the scenario's `Then` clause.
4. The test passes.

For each ADR, verify:
1. The implementing code exists at the path the ADR names.
2. The code cites the ADR in a comment above the implementation.
3. The code's behaviour matches the ADR's Decision section.

---

## Findings

### FINDING G-1 — Duplicate-email scenario test under-asserts (CRITICAL)

**Severity:** Critical (spec-compliance failure)
**Source scenario:** `specs/user_registration.feature` — "Duplicate email returns 409 with structured error"
**Test file:** `src/auth/register.test.js`, line 62 (the assertion line in the `it("returns 409 when the email is already registered")` block)
**ADR reference:** the scenario derives from RB-001-b sufficiency test point 1: *"the duplicate-email scenario is covered by at least one Gherkin scenario asserting the HTTP status code AND the response body's `error_code` field."*

**Defect:** the test asserts `expect(dupRes.status).toBe(409)` only. The Gherkin Then-clause requires both:

```gherkin
Then the response status is 409
And the response body contains the field "error_code" with value "EMAIL_TAKEN"
And the response body contains the field "message" with value "An account with this email already exists."
```

The test would pass even if the response body were `{ foo: "bar" }`, which is a regression a downstream consumer (e.g., the Tasks frontend reading `error_code` to show a localised error message) would notice in production but not in CI.

**Fix:** add the missing assertions:

```javascript
expect(dupRes.body.error_code).toBe("EMAIL_TAKEN");
expect(dupRes.body.message).toBe("An account with this email already exists.");
```

**Why this matters:** the scenario is part of the contract. A passing test on an under-asserting test method gives false confidence. Per `playbook/01_principles.md`, "post-build issues found are the primary KPI" — this is exactly the failure mode the Governor review exists to catch.

---

### FINDING G-2 — ADR-005 enforcement at database level not verified by test (HIGH)

**Severity:** High
**Source ADR:** `specs/ADR-005.md` — Decision section requires *"a `CHECK (email = LOWER(email))` constraint at the database level"*
**Implementing code:** `prisma/migrations/20260516120000_init/migration.sql` (the migration file — adds the constraint)
**Test file:** `prisma/migrations/__tests__/email_constraint.test.ts` (named in handoff brief Section 10)

**Defect:** the migration file correctly adds the `CHECK` constraint. However, the test that should verify the constraint rejects a mixed-case insert (`prisma/migrations/__tests__/email_constraint.test.ts`) does not exist in the codebase. TASKS-01's acceptance criteria list this test file as a deliverable. The ticket was closed without the test.

The application-level enforcement works. A direct SQL bypass (e.g., a manual `psql` insert, a future code path that constructs INSERTs via raw SQL) would not be caught at the database layer because, although the `CHECK` constraint exists, no test verifies it does what it should. If the migration is later modified by accident (e.g., a `CHECK` constraint dropped during a refactor), nothing in CI catches it.

**Fix:** create `prisma/migrations/__tests__/email_constraint.test.ts` containing a test that:

1. Connects directly to the test database.
2. Attempts to insert a row with `email = 'Mixed@Case.com'` (raw SQL, bypassing the application).
3. Asserts the insert is rejected with a constraint-violation error.

**Cross-reference to coding rules:** `coding_agent_rules.md` Section 5 ("A feature is not considered complete until its corresponding Gherkin scenarios are covered by passing automated tests"). TASKS-01 was closed without satisfying this rule. Flagged for the Module Build retrospective as a process learning.

---

### FINDING G-3 — Email-failure scenario test exists and asserts correctly (PASS)

**Severity:** —
**Source scenario:** `specs/user_registration.feature` — "Email service failure does not block registration"
**Test file:** `src/jobs/__tests__/email.test.ts`

**Verified.** The test asserts `expect(res.status).toBe(201)` AND `expect(jobs.last.status).toBe("pending_retry")`. Both Then-clauses covered. The scenario is in the test suite and the test passes.

---

### FINDING G-4 — Performance NFR scenario not in CI (MEDIUM)

**Severity:** Medium
**Source scenario:** `specs/user_registration.feature` — "Registration response p95 latency is below the NFR target under concurrent load"
**Test file expected:** k6 load test (handoff brief Section 5 specified k6 as the load-testing library)

**Defect:** a k6 script exists at `loadtest/registration.js` and runs successfully when invoked manually. It is not part of CI. There is no CI step that runs the k6 test against the staging deployment. A regression in p95 latency would not be caught until production.

**Fix:** add a GitHub Action (or equivalent) that runs the k6 test against the staging deployment after each merge to `main`, and fails the build if p95 exceeds 200 ms.

**Note:** this may exceed MB-001's scope and is more naturally a programme-level CI concern. Sam to escalate to the Programme Coach for inclusion in the Programme's CI baseline. Logged to `programme_parking_lot.md`.

---

### Traceability Matrix Verification

The Traceability Matrix at `specs/traceability_matrix.md` is **correct as written** but **incomplete**: it lists every Must Have ↔ scenario ↔ ADR mapping but does not flag the under-asserting test cited in Finding G-1. The matrix says "MH-02 is covered by `Duplicate email returns 409 with structured error` and asserted by `src/auth/register.test.js`" — that statement is technically true (the test exists and is in the file) but misses that the assertions are insufficient. The matrix should be extended to include an "assertion sufficiency" column for future Module Builds. Logged for the playbook backlog.

---

## Summary

| Finding | Severity | Status |
|---|---|---|
| G-1 | Critical | Open — fix ticket TASKS-06 |
| G-2 | High | Open — fix ticket TASKS-07 |
| G-3 | Pass | — |
| G-4 | Medium | Open — escalated to Programme Coach |

The Governor review surfaces two open findings that must be fixed before the Module Build can be accepted as complete. See `issues.md` for the consolidated list.

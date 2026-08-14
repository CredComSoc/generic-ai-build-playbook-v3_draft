# Engineer Review — MB-001 (Code Quality and Security)

**Date:** 17 May 2026 (Day 5)
**Reviewer:** Claude (separate session, "Engineer" mode — focus on code quality, performance, and security)
**Codebase commit reviewed:** `mb-001-build-complete` tag at HEAD
**Method:** read every file modified during the build; ran the linter; ran a static-analysis pass for SQL-injection and secret-handling patterns; reviewed bcrypt usage, session handling, and email-job behaviour.

---

## Scope of Review

This review is the Engineer-type review per `playbook/08_post_build_protocol.md`. It is concerned with **code quality, performance, and security**. It does not assess spec compliance — that is the Governor review's domain.

---

## Findings

### FINDING E-1 — `verifyPassword` uses synchronous bcrypt (HIGH — performance and ADR violation)

**Severity:** High
**File:** `src/auth/password.js`, line 31 (the `bcrypt.compareSync(plaintext, hash)` call)

**Defect:** the implementation uses `bcrypt.compareSync` rather than `bcrypt.compare` (the async variant). `bcrypt.compareSync` blocks the Node.js event loop for the duration of the hash comparison — at cost factor 12, that is approximately 250 ms per call.

This directly violates ADR-002's Decision section, which states:

> *"Both functions MUST be implemented as asynchronous wrappers over `bcrypt.hash` and `bcrypt.compare` (NOT the synchronous `bcrypt.hashSync` / `bcrypt.compareSync` variants — synchronous bcrypt at cost 12 blocks the Node.js event loop for ~250 ms per call)."*

**Performance impact:** under the 100-concurrent-user load test for the login endpoint (NFR SH-01 equivalent for login), each `verifyPassword` call serialises subsequent requests on the event loop. This degrades login p95 from the budgeted ~250 ms to approximately 500 ms. The current load test passes for registration (which does not call `verifyPassword`) but the login NFR has not yet been load-tested — this defect would surface immediately if it had been.

**Fix:** replace the function body with:

```javascript
export async function verifyPassword(plaintext, hash) {
  return await bcrypt.compare(plaintext, hash);
}
```

**Note:** the commit body for the original implementation said "*Implements verifyPassword per ADR-002. Used `compareSync` because the async variant felt unnecessary for a function that is awaited immediately by the caller.*" This is a misunderstanding — `await` on a synchronous function does not yield the event loop; it blocks. The Coding Agent's reasoning was visible in the commit body, which is exactly what verbose commit bodies are for (allowing the post-build review to spot exactly this kind of misunderstanding). Flagged for the Module Build retrospective as a positive instance of the verbose-commit rule earning its keep.

---

### FINDING E-2 — SQL injection in `findByEmail` (CRITICAL — SECURITY)

**Severity:** **Critical (Security)**
**File:** `src/db/users.js`, line 33 (the template literal in `db.$queryRawUnsafe`)

**Defect:** the function builds a SQL query using JavaScript template-literal interpolation:

```javascript
const result = await db.$queryRawUnsafe(
  `SELECT * FROM users WHERE email = '${email}'`
);
```

This is a textbook SQL-injection vector. An attacker submitting a registration form with the email value `x' OR '1'='1` would bypass the duplicate check and obtain the first row of the `users` table. An attacker submitting `x'; DROP TABLE users; --` could destroy the table.

The defect is partially mitigated by the Zod schema's `z.string().email()` validation upstream, but the regex behind `z.string().email()` accepts certain crafted inputs and cannot be relied on as the security boundary. The security boundary MUST be at the database call.

The codebase uses Prisma everywhere else. There is no apparent reason this function bypasses the ORM. The commit body says "*Used `$queryRawUnsafe` for parity with how findByEmail is structured in the docs example I was looking at.*" The docs example was an ORM tutorial showing what NOT to do, in a "compare with the safe version" demonstration.

**Fix:** replace the entire function body with:

```javascript
export async function findByEmail(email) {
  return await db.users.findUnique({ where: { email } });
}
```

`findUnique` is parameterised at the driver layer and is safe by construction. The function signature is unchanged, so all call sites (`src/auth/register.js` line 28, `src/auth/login.js` line 19, `src/auth/password_reset.js` line 14) continue to work.

**Cross-reference:** this defect violates `coding_agent_rules.md` Section 5 (Security Principle 5: *"No SQL string concatenation or template-literal interpolation. All database queries MUST go through Prisma. If you find yourself writing `` `SELECT ... ${value}` ``, stop and use `prisma.users.findUnique({where: {...}})` instead."*). The rule was added to the rules document for exactly this failure mode and the Coding Agent ignored it. Flagged as a process learning for the retrospective.

**This MUST be fixed before the Module Build can be accepted as complete or deployed beyond the staging feature flag.**

---

### FINDING E-3 — Logger redacts email correctly on duplicate path (PASS)

**Severity:** —
**File:** `src/auth/register.js`, line 40 (the `logger.info` call in the duplicate-email branch)

**Verified.** The logger emits `email_redacted: email[0] + "***@" + email.split("@")[1]` rather than the full email. Per `working_brief.md` Section 6 (constraint 3) — "no PII in logs" — this is correct. The email's first character + the domain is enough to debug while not exposing the full address.

The implementation goes one step further than the brief required (the brief said "redacted email"; the implementation chose a specific redaction). The Engineer Review confirms the choice is reasonable.

---

### FINDING E-4 — Error responses leak stack traces in development mode (LOW)

**Severity:** Low
**File:** `src/api/auth/error_handler.js`, line 15

**Defect:** the global error handler returns `{ error: err.stack }` in `process.env.NODE_ENV !== "production"`. This is fine for local development but `staging` is also `!== "production"` per the deployment configuration, meaning stack traces are returned to clients in staging. Anyone with access to the staging URL (which is feature-flagged but the URL is discoverable) sees stack traces.

**Fix:** change the condition to `process.env.NODE_ENV === "development"` (only local dev gets stack traces). Staging and production both return the safe error shape.

**Severity rationale:** Low because staging is feature-flagged and not exposed to end users yet. Would be Critical if the flag were lifted before this is fixed. Filing as a small ticket.

---

### General observations (not findings)

- **Zod schemas are used at every endpoint boundary.** Good.
- **No secrets in code.** All credentials are environment variables.
- **Structured logging is used consistently.** Good.
- **Test coverage is high** (~88% line coverage across the auth module). Well above what would block the build.
- **Verbose commit bodies are present and useful.** Two of the four findings above were diagnosable in part from the commit body's stated reasoning. This is the verbose-commit rule earning its keep at scale.

---

## Summary

| Finding | Severity | Status |
|---|---|---|
| E-1 | High | Open — fix ticket TASKS-08 |
| E-2 | **Critical (Security)** | Open — fix ticket TASKS-09 (BLOCKING — must be fixed before MB-001 acceptance) |
| E-3 | Pass | — |
| E-4 | Low | Open — fix ticket TASKS-10 |

E-2 is the blocking finding. The Module Build cannot be accepted as complete until E-2 is fixed and a regression test is added. See `issues.md` for the consolidated list.

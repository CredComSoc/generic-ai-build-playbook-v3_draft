# Requirements Brief: Duplicate Email Rejection (Sub-brief)

**Brief reference:** RB-001-b
**Date:** 14 May 2026
**Issued to:** Requirements Coaching Agent
**Parent brief:** RB-001
**Status:** Closed

---

## Abstract

This sub-brief is the corrective follow-up to RB-001, which failed the sufficiency assessment because it did not cover the duplicate-email rejection path. RB-001 covered the happy path of user registration but treated the case "user attempts to register with an email already in the database" as silently undefined. This brief addresses that gap and only that gap. All other artefacts produced under RB-001 (ADR-002, ADR-005, data dictionary entries, happy-path scenarios) are accepted in place and are not within the scope of this sub-brief.

This brief should result in additional Gherkin scenarios for `user_registration.feature` covering the duplicate-email case, and the corresponding data dictionary updates if any new fields are required (none expected).

---

## RACI Matrix

| Role | Party |
| :--- | :--- |
| **Responsible** | Requirements Coaching Agent |
| **Accountable** | Maria, Sam |
| **Consulted** | Module Build Coach |
| **Informed** | Programme Coach |

---

## Scope of This Group

This sub-brief covers exactly:

- The behaviour when a user submits the registration form with an email that is already in the `users` table
- The error response shape (HTTP status code, response body structure, machine-readable error code)
- Whether and how the existing user is informed (timing-safe response — see Question 1 below)
- The treatment of the case-insensitive comparison (per ADR-005, emails are stored lowercase; the comparison must be case-insensitive against the stored normalised form)

**Explicitly out of scope for this sub-brief:**
- Anything covered by RB-001 (happy path)
- Anything covered by RB-NFR (rate limiting on duplicate-attempt enumeration is a Tier 2 NFR concern, addressed in RB-NFR)
- Other registration error paths (malformed email, weak password, etc.) — covered by RB-001 happy-path scenarios' negative variants

---

## Dependency Context

The following documents must be read before the requirements session begins:

- `working_brief.md`
- `scope_document.md` v1.0 — note that MH-02 has been added to address this rejection path
- `specs/user_registration.feature` (as returned by RB-001) — the happy-path scenarios this brief extends
- `specs/ADR-002_v2.md` (password hashing) — the duplicate-email response must not leak information about the password
- `specs/ADR-005.md` (email lowercase) — informs the comparison rule

---

## Questions to Answer

1. **Timing-safe response:** When a duplicate email is detected, should the response time be the same as a successful registration (to avoid leaking the existence of the email through timing analysis)? Maria and Sam discussed this on the morning of 14 May — recommended approach is to perform the password hash anyway (so the response time matches a successful registration), then return the duplicate-email error. Confirm and capture in a Gherkin scenario.

2. **Response body structure:** What is the structured error response? Recommended shape:
   ```json
   { "error_code": "EMAIL_TAKEN", "message": "An account with this email already exists." }
   ```
   Confirm the exact `error_code` value and message text. The `error_code` value is what tests will assert against; the message is for users.

3. **HTTP status code:** Recommended `409 Conflict`. Confirm.

4. **Logging:** Should a duplicate-email registration attempt be logged? If so, what fields are recorded? Recommended: log the timestamp, IP, and a redacted email (first character + domain) — never the full email. Confirm.

---

## Expected Outputs

- **Additional Gherkin scenarios** in `user_registration.feature`:
  - `Duplicate email returns 409 with structured error`
  - `Duplicate email response time matches successful registration response time` (or a Background note that captures this as a property)
  - `Duplicate email comparison is case-insensitive`
- **Data dictionary** updates if any new fields required (none expected; the existing `email` field's lowercase constraint suffices)

No new ADR is expected from this brief — the behaviour is a derivation of ADR-005 (lowercase storage) and a small protocol decision rather than an architectural one. If the Requirements Coaching Agent judges that an ADR is warranted (e.g., to record the timing-safe-response decision), it should produce one and cite it from the relevant scenarios.

---

## Sufficiency Test

This sub-brief will be assessed as complete when:

1. The duplicate-email scenario is covered by at least one Gherkin scenario asserting the HTTP status code AND the response body's `error_code` field
2. The case-insensitive comparison is covered explicitly (a scenario showing that `Alice@Example.com` and `alice@example.com` are treated as duplicates)
3. The timing-safe response decision is recorded (either in a Gherkin Background, a scenario, or a new ADR)
4. The data dictionary remains internally consistent with `user_registration.feature`

---

## Files to Upload to the Requirements Coaching Session

1. `working_brief.md`
2. `scope_document.md` v1.1
3. `specs/user_registration.feature` (as returned by RB-001)
4. `specs/ADR-002_v2.md`
5. `specs/ADR-005.md`
6. This brief

---

## Sufficiency Assessment (post-return, 14 May 2026 14:30 BST, by the Module Build Coach)

Status: **Passed.**

The Requirements Coaching Agent returned three new scenarios for `user_registration.feature` covering the duplicate-email path. All sufficiency-test items pass:

1. The scenario `Duplicate email returns 409 with structured error` asserts both `response.status == 409` and `response.body.error_code == "EMAIL_TAKEN"`.
2. The scenario `Duplicate email comparison is case-insensitive` covers the case using `Alice@Example.com` and `alice@example.com`.
3. The timing-safe-response decision is recorded in the Gherkin Background and cross-referenced in the response-time scenario.
4. The data dictionary is unchanged; the `email` field's existing lowercase normalisation rule covers the comparison correctly.

**Action:** RG-001 (parent group) is now Closed. Update the requirements map.

*— Module Build Coach, 14 May 2026 14:42 BST.*

# Requirements Brief: User Registration (Happy Path and Core Behaviours)

**Brief reference:** RB-001
**Date:** 13 May 2026
**Issued to:** Requirements Coaching Agent
**Status:** Closed (sufficiency failed on first return; superseded by RB-001-b for the duplicate-email error path)

---

## Abstract

This brief commissions the requirements specification for the core user-registration behaviours of the Tasks Module Build MB-001. It covers the structural rules that govern how a new user account is created: the registration form fields, validation rules, password handling, email verification flow, and the data model for a new account. Login and password reset are explicitly out of scope for this brief and are covered in RB-002 and RB-003 respectively. This brief should result in a set of Gherkin feature scenarios for `user_registration.feature`, at least one ADR (covering the password hashing approach), and the relevant data dictionary entries. All decisions referenced in this brief have been confirmed by Maria (founder) and Sam (operator) on 13 May 2026.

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

This brief covers the behaviours governing user-account creation, specifically:

- The registration form structure (email + password fields)
- Email validation (RFC 5322 syntactic check + DNS MX-record check, async)
- Password validation (minimum length, character classes; specific values to be agreed in session)
- Password storage rules (hashing — see Question 2 below)
- Email-verification token issuance on successful registration
- One-time verification link redemption
- Data dictionary entries for the `users` table

**Explicitly out of scope for this brief:**

- Login flow — covered in RB-002
- Password reset — covered in RB-003
- NFRs (performance, accessibility, rate limiting) — covered in RB-NFR (Closed)
- Social login (Google, Apple) — Won't Have for this Module Build
- Account deletion — Won't Have for this Module Build (parked)

---

## Dependency Context

The following documents must be read before the requirements session begins:

- `working_brief.md` — Module Build scope and confirmed technical decisions
- `scope_document.md` v1.0 — the MoSCoW classification for this Module Build
- `specs/programme_ADR-001.md` — the Programme-level decision on Auth.js v5 as the authentication library (this binds the implementation choice for the password-hashing function — see Question 2)
- `log/session_1_handoff_note.md` — decisions made in Session 1 (NFR session)

---

## Questions to Answer

1. **Email validation:** What is the precise email validation rule? The Gherkin must specify both the syntactic check (RFC 5322 vs lighter regex) and the DNS MX-record check (which is async — Tier 1 NFR). Specify exact rejection messages for syntactic vs DNS failures.

2. **Password hashing:** The handoff brief will instruct the Coding Agent on which library to use. The hashing must use a memory-hard or compute-hard algorithm with a defined cost parameter. The ADR must be specific enough that the Coding Agent can cite it against the hashing function (per the ADR citability gate in `playbook/06_requirements_method.md` Section 3). Specify the algorithm, the cost parameter, the function name, the function signature, and the file path.

3. **Password validation:** What is the minimum password length and character-class policy? Maria's preference is a minimum of 12 characters with at least one digit and one symbol, but she is open to a single length-only rule if the security NFR session agreed otherwise.

4. **Email verification token format:** What is the verification token format (UUID v4? Signed JWT? Opaque random bytes?) and lifespan? Maria's preference is 24 hours.

5. **Storage of email address:** ADR-005 (from RB-NFR session) requires emails to be stored lowercase. Specify whether the lowercase normalisation happens at form submission, at the application boundary, or at the database level. (See sufficiency test below for the integrity-check requirement on this.)

---

## Expected Outputs

- **Gherkin feature file:** `user_registration.feature` — happy-path scenarios covering successful registration, email verification, and the post-verification state of the account
- **ADR-002:** Password hashing approach — algorithm, cost factor, function name, function signature, file path
- **ADR-005:** Email storage lowercase (already drafted in RB-NFR session; this brief may refine its enforcement language)
- **Data dictionary entries:** Precise type, format, and constraint definitions for the `users` table fields

---

## Sufficiency Test

This group will be assessed as complete when:

1. Every Must Have item in scope (MH-01, MH-03, MH-04, MH-09, MH-10) is covered by at least one Gherkin scenario
2. Every scenario is internally consistent with the data dictionary
3. ADR-002 is present, passes the citability gate (function name, file path, algorithm and cost specified), and is cited from at least one Gherkin scenario
4. ADR-005's lowercase enforcement is specified at both application and database level (per integrity-check requirement)
5. The Gherkin scenarios cover both successful registration **and the rejection path for invalid input** — explicit coverage of error cases is required, not just the happy path

---

## Files to Upload to the Requirements Coaching Session

1. `working_brief.md`
2. `scope_document.md` v1.0
3. `specs/programme_ADR-001.md`
4. `log/session_1_handoff_note.md`
5. This brief

---

## Sufficiency Assessment (post-return, 14 May 2026, by the Module Build Coach)

Status: **Failed.**

The Requirements Coaching Agent returned a complete and internally consistent set of artefacts for the happy path. ADR-002 passes the citability gate (function `hashPassword` in `src/auth/password.ts`, bcrypt cost 12 — see ADR-002 v2). ADR-005's enforcement was correctly specified at both application and database level. The data dictionary is clean.

However, the returned Gherkin file `user_registration.feature` does not cover the duplicate-email error path. Sufficiency test point 5 explicitly requires "the rejection path for invalid input." A registration attempt with an already-registered email is a registration that must be rejected. The returned artefacts treat this as silently undefined behaviour.

**Action:** A sub-brief, RB-001-b, has been issued targeting only the duplicate-email rejection scenario. RB-001's other artefacts (ADR-002, ADR-005, data dictionary, happy-path scenarios) are accepted in place. RB-001 will be re-closed when RB-001-b returns successfully.

*— Module Build Coach, 14 May 2026 10:42 BST.*

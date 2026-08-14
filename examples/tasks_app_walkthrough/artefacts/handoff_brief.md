# Coding Agent Handoff Brief — MB-001 User Registration and Account Management

**Module Build:** MB-001
**Programme:** Tasks v1 build-out
**Author:** Module Build Coach (Sam, operator)
**Date issued:** 15 May 2026 (revised 15 May 2026 14:10 BST after RB-NFR-b sub-brief closure)
**Coding Agent:** Cursor Pro

---

> **Three-Document Handoff Package — note for Cursor.** This is **one of three** distinct documents you must read in full before writing any code. The full set is:
>
> 1. `handoff_brief.md` (this file) — *what* to build.
> 2. `coding_agent_rules.md` — *how* to work.
> 3. `specs/` directory — *the contract* (Gherkin features, ADRs, data dictionary, traceability matrix).
>
> Per the Hierarchy of Authority in `coding_agent_rules.md`, the `specs/` directory is **supreme**. This brief interprets the requirements; where it summarises a spec, the spec governs.
>
> Do NOT begin implementation until the pre-handoff Q&A in plan mode is complete (see Section 11 below).

---

## 1. Abstract

Build the user-registration, login, logout, and password-reset behaviours for the Tasks application. This Module Build delivers a feature-flagged module to staging. The build is governed by ten Must Have requirements (MH-01..MH-10), three Should Have NFRs (SH-01..SH-03), the eight ADRs in `specs/`, and the Gherkin feature files. Tier 1 NFRs MUST be implemented before any feature work. The build's success depends on the Coding Agent treating the spec as supreme and the rules as binding.

---

## 2. RACI Matrix

| Role | Party |
| :--- | :--- |
| **Responsible** | Cursor Pro (Coding Agent) |
| **Accountable** | Maria, Sam |
| **Consulted** | Module Build Coach |
| **Informed** | Programme Coach |

---

## 3. Module Build Context

**What is being built:** the user-registration / login / password-reset module for Tasks, deployable behind a LaunchDarkly feature flag (`mb-001-registration`). Endpoints scoped to `/api/auth/*`. UI scoped to `/auth/*` routes.

**Success criteria (from `working_brief.md` Section 1):** a user can register, verify their email, log in, log out, and reset their password. All happy-path Gherkin scenarios in `specs/user_registration.feature`, `specs/login.feature`, `specs/password_reset.feature` pass. All Tier 1 NFRs implemented.

**Deployment target:** staging environment, behind a feature flag. NOT exposed to end users.

**Out of scope (MUST NOT implement):** social login, account deletion, two-factor authentication, magic-link login, server-rendered email preview before submission. The full Won't Have list is in `scope_document.md` Section "Won't Have". See Section 6 below for the MUST NOT language for each.

---

## 4. Programme Context

This is **the first** Module Build in the Tasks Programme. There are no upstream Module Builds. The downstream Module Build (MB-002, Task CRUD) depends on the user-identity model produced by this build. **Programme-level concerns out of scope for this Module Build:** task CRUD, weekly review, project structure, calendar integration. Do not implement any speculative scaffolding for those Module Builds.

---

## 5. Testing libraries (read this first — placement is deliberate)

Per `playbook/07_handoff_package.md` Section 5 (test-suite authoring protocol), testing libraries are stated **before** feature descriptions in this brief.

| Layer | Library | Purpose |
|---|---|---|
| Unit and integration | **Vitest** | Business logic, hashing, validation, the registration endpoint |
| End-to-end | **Playwright** | Form behaviour, redirects, session lifecycle |
| Load testing | **k6** | The performance NFR (SH-01: registration p95 ≤200 ms under 100 concurrent users) |

Test files are **named deliverables** for each ticket. Each ticket's acceptance criteria specify the expected test file path. A ticket is not done until the named test files exist and pass.

The Gherkin feature files in `specs/` are **attached to this brief**, not referenced by name only. You must read all three feature files in full before producing your ticket decomposition.

---

## 6. NFR tiering

Per `playbook/07_handoff_package.md` Section 6, NFRs are classified into Tier 1 (architectural; MUST be in place before any feature work) and Tier 2 (quality improvements; deferrable).

### Tier 1 — Architectural prerequisites

These MUST be implemented FIRST. Any feature ticket attempted before Tier 1 is complete will be rejected.

| Tier 1 NFR | ADR | Why it is Tier 1 |
|---|---|---|
| Auth.js v5 session model with database adapter | ADR-PROG-001 | Migrating away mid-Programme is high-cost. The schema must include the Auth.js tables from day one. |
| Password hashing function (`hashPassword`, `verifyPassword`) at `src/auth/password.ts` with bcrypt cost 12 | ADR-002 | Plaintext passwords in any code path is a security incident. The function must exist before any code path can call it. |
| Email lowercase enforcement at application AND database level | ADR-005 | Without the database `CHECK` constraint, future code paths can violate the invariant that MH-02 (duplicate detection) depends on. |
| Asynchronous email sending via `enqueueVerificationEmail` at `src/jobs/email.ts` | ADR-010 | The job-queue infrastructure is architectural. Synchronous email sending couples registration latency to Resend's response time and would require a Programme-level rewrite to fix later. |

### Tier 2 — Quality improvements

| Tier 2 NFR | Notes |
|---|---|
| Rate-limit registration attempts per IP (10/min) | Implement after MH-01 is delivered. |
| WCAG 2.1 AA on form accessibility | Implement during the feature ticket for the registration form. |
| Structured logging on registration and login endpoints | Implement after MH-01 and MH-05. |

---

## 7. Security-critical ADR list

Per `playbook/07_handoff_package.md` Section 4. The build is NOT done until each of these is implemented and verified by the Module Build Coach:

- **ADR-002** — Password hashing (bcrypt cost 12). Function `hashPassword` MUST exist at `src/auth/password.ts`. Function MUST be async (NOT `bcrypt.hashSync`).
- **ADR-005** — Email lowercase storage at both application AND database level. The migration MUST include the `CHECK (email = LOWER(email))` constraint.
- **ADR-PROG-001** — Auth.js v5 sessions with database adapter. JWT-only sessions are NOT acceptable; logout (MH-06) requires server-side invalidation.
- **ADR-010** — Email sending is asynchronous; registration MUST succeed even if Resend is unreachable.

---

## 8. Scope-constraint statements (per `playbook/07_handoff_package.md` Section 7)

The following items are out of scope for MB-001. Mandatory language is used because permissive language ("out of scope", "implement as a stub") has been observed to be interpreted as a suggestion (canary retro F28).

- The Coding Agent **MUST NOT implement** social login (Google, Apple). If any Auth.js OAuth provider configuration is included in any commit, the commit will be rejected.
- The Coding Agent **MUST NOT implement** account deletion. There MUST NOT be a `DELETE /api/users/:id` route, a `deleteUser` function, or any UI button labelled "delete account."
- The Coding Agent **MUST NOT implement** two-factor authentication. If `@auth/core/providers/credentials` is configured with TOTP, MFA, or any second-factor flow, the configuration will be rejected.
- The Coding Agent **MUST NOT implement** magic-link login. If `@auth/core/providers/email` is configured for passwordless sign-in, the configuration will be rejected.
- The Coding Agent **MUST NOT implement** server-rendered email preview before form submission. If a `/auth/preview-email` route exists in any commit, the commit will be rejected.

For each Won't Have item, the corresponding Auth.js configuration MUST be explicitly absent. If the Coding Agent perceives that a Won't Have item is required to deliver a Must Have, it stops and surfaces the apparent conflict per `playbook/07_handoff_package.md` Section 1 (Hierarchy of Authority).

---

## 9. Ticket decomposition expectations

Before writing any feature code, the Coding Agent MUST externalise its plan as implementation tickets in `/planning/tickets/` (per `coding_agent_rules.md` Section 6). The Module Build Coach reviews the decomposition with Sam and Maria BEFORE implementation begins.

**Recommended decomposition (the Module Build Coach's view — Cursor may propose a different one):**

1. `TASKS-01` — Database schema migration: Auth.js v5 tables (`users`, `accounts`, `sessions`, `verification_tokens`) PLUS `failed_emails` table PLUS the `CHECK (email = LOWER(email))` constraint.
2. `TASKS-02` — `hashPassword` / `verifyPassword` functions at `src/auth/password.ts` (Tier 1 NFR).
3. `TASKS-03` — `enqueueVerificationEmail` at `src/jobs/email.ts` plus the worker handler (Tier 1 NFR).
4. `TASKS-04` — Registration endpoint and form, including duplicate-email rejection (MH-01..MH-04, MH-09, MH-10).
5. *Login and password-reset tickets to follow once the registration foundation is verified.*

**Tier 1 NFR tickets (TASKS-01, TASKS-02, TASKS-03) MUST be merged before any feature ticket begins.** This is non-negotiable.

---

## 10. Test suite authoring protocol

Per `playbook/07_handoff_package.md` Section 5. For each ticket, the expected test file is named below.

| Ticket | Expected test files |
|---|---|
| TASKS-01 (schema) | `prisma/migrations/__tests__/email_constraint.test.ts` (Vitest, asserts the `CHECK` constraint rejects mixed-case insert) |
| TASKS-02 (hashing) | `src/auth/__tests__/password.test.ts` (Vitest, asserts bcrypt cost 12 prefix, async behaviour, and round-trip) |
| TASKS-03 (email queue) | `src/jobs/__tests__/email.test.ts` (Vitest, asserts enqueue + retry behaviour) |
| TASKS-04 (registration endpoint) | `src/api/auth/__tests__/register.test.ts` (Vitest, asserts every Gherkin scenario in `user_registration.feature`) and `e2e/auth/register.spec.ts` (Playwright) |

The Gherkin feature file `specs/user_registration.feature` is attached to this brief.

---

## 11. Pre-handoff Q&A

You (Cursor) are about to enter **plan mode**. In plan mode you MUST NOT write any feature code or scaffold any files. Read the three documents in this package (this brief, `coding_agent_rules.md`, the entire `specs/` directory) and respond with:

- Any clarifying questions about ambiguous, missing, or contradictory requirements.
- A proposed ticket decomposition (which may agree with or differ from the recommended decomposition in Section 9).
- Any concerns about feasibility, dependencies, or sequencing.

Sam will review your response with Maria. **Any clarifying question you raise that exposes a real ambiguity in the spec will be resolved through a follow-up Requirements brief**, not by Sam silently editing the spec or by you assuming a resolution. Implementation begins only after the Q&A is complete and the ticket decomposition is reviewed.

The Q&A record will be committed to `log/pre_handoff_qa.md`.

---

## 12. References

- `coding_agent_rules.md` — your working protocols
- `specs/` — the contract (read every file)
- `working_brief.md` — Module Build context
- `scope_document.md` — MoSCoW classification
- `playbook/07_handoff_package.md` — the doctrine that governs this package

# Requirements Brief: Non-Functional Requirements (NFR)

**Brief reference:** RB-NFR
**Date:** 13 May 2026
**Issued to:** Requirements Coaching Agent
**Status:** Closed (re-closed on 15 May 2026 after RB-NFR-b)

---

## Abstract

This brief commissions the non-functional requirements for the User Registration Module Build. Per `playbook/06_requirements_method.md` Section 5, NFRs are elicited and specified before any functional requirements group. This brief covers performance, security, accessibility, and rate-limiting NFRs. It will produce Gherkin-shaped NFR scenarios (where appropriate) and at minimum two ADRs: one covering the authentication library choice (Tier 1 architectural — likely escalates to programme level), and one covering the password hashing approach (Tier 1 architectural). Email-sending architecture is added by the sub-brief RB-NFR-b after the Coding Agent's pre-handoff Q&A on Day 3.

---

## RACI Matrix

| Role | Party |
| :--- | :--- |
| **Responsible** | Requirements Coaching Agent |
| **Accountable** | Maria, Sam |
| **Consulted** | Module Build Coach, Programme Coach (for Tier 1 architectural decisions) |
| **Informed** | — |

---

## Scope of This Group

This brief covers:

- **Performance:** target response times for registration, login, password reset; concurrency targets
- **Security:** authentication library decision, password hashing approach, session-token format and storage, PII handling in logs
- **Accessibility:** WCAG conformance target for forms
- **Rate limiting:** per-IP limits on registration and password-reset attempts
- **Tier classification:** every NFR identified must be classified as Tier 1 (architectural — must be in place before feature work) or Tier 2 (quality improvement — deferrable). See `playbook/07_handoff_package.md` Section 6.

**Explicitly out of scope for this brief:**
- Functional behaviours of registration / login / reset (covered by RB-001, RB-002, RB-003)
- Email-sending architecture (initially out of scope; subsequently added by RB-NFR-b)

---

## Dependency Context

- `working_brief.md`
- `scope_document.md` v1.0
- The Programme Foundation Pack in the Programme Working Repo — for Programme-level NFRs already agreed
- `programme/adrs/ADR-PROG-001_database_postgres.md` (Programme repo)

---

## Questions to Answer

1. **Performance targets:** What are the response-time targets for each endpoint? Recommended floor: registration POST p95 ≤ 200 ms under 100 concurrent users; login POST p95 ≤ 150 ms; password reset request p95 ≤ 200 ms. Confirm or adjust.

2. **Authentication library:** Should authentication be handled by Auth.js v5, by Clerk (managed), or by a roll-your-own solution? **This is a Tier 1 architectural decision and binds the entire Programme.** It must escalate to the Programme Coach for a programme-level ADR. Recommendation: Auth.js v5 (open source, no per-user pricing, active maintenance).

3. **Password hashing:** Which algorithm and cost factor? Recommendation: bcrypt with cost factor 12. The ADR must pass the citability gate (function name, signature, file path).

4. **Accessibility target:** WCAG 2.1 AA. Confirm.

5. **Rate limits:** What are the per-IP rate limits for registration, login, and password-reset endpoints? Recommendation: 10 registration attempts per minute per IP; 30 login attempts per minute per IP; 5 password-reset requests per hour per email.

6. **PII handling:** Confirm that plaintext passwords, raw email addresses (other than for verification flows), and session tokens MUST NOT be written to logs.

---

## Expected Outputs

- **NFR Gherkin scenarios** for performance, accessibility, and rate-limiting (where Gherkin is the appropriate format)
- **ADR-001 (provisional):** Password hashing approach. *This will become the example ADR for the citability gate exercise — see Day 1 narrative.*
- **ADR for authentication library:** likely escalated to programme level as ADR-PROG-001 (Module-Build-scope record at `specs/programme_ADR-001.md`)
- **ADR-005:** Email storage lowercase rule (touches both NFR territory — security/privacy — and functional territory — RB-001's email validation)
- **NFR tier classification table** for the handoff brief

---

## Sufficiency Test

This group will be assessed as complete when:

1. Every NFR identified is classified as Tier 1 or Tier 2
2. Every Tier 1 NFR is covered by at least one ADR that passes the citability gate
3. Performance targets have measurable thresholds (no "as fast as possible" or "responsive")
4. Tier 1 architectural decisions that bind the Programme are escalated to the Programme Coach before this group is closed

---

## Files to Upload to the Requirements Coaching Session

1. `working_brief.md`
2. `scope_document.md` v1.0
3. Programme Foundation Pack (relevant excerpts)
4. `programme/adrs/ADR-PROG-001_database_postgres.md` (existing programme ADR)
5. This brief

---

## Sufficiency Assessment (post-return, 13 May 2026 17:50 BST)

Status: **Passed (with a Tier 1 escalation).**

The Requirements Coaching Agent returned a complete NFR set with tier classification. Performance targets are specified with measurable thresholds. Accessibility set to WCAG 2.1 AA per Maria's confirmation. Rate limits specified per Sam's recommendation, accepted by Maria.

**Tier 1 escalation:** The authentication library decision (Auth.js v5 vs Clerk vs roll-your-own) was correctly identified as a programme-binding decision. Sam escalated to the Programme Coach (separate Claude session against the Programme Working Repo). The Programme Coach reviewed and produced **ADR-PROG-001** in the Programme repo, recording the decision: Auth.js v5. A Module-Build-scope mirror of the decision is committed at `specs/programme_ADR-001.md`.

**ADR-002 (password hashing) — citability gate:** The first version returned by the Requirements Coaching Agent failed the citability gate. The agent rewrote it on Sam's prompt. Both versions have been preserved at `specs/ADR-001_v1.md` (failed) and `specs/ADR-001_v2.md` (passed) for traceability. *(File naming note: `ADR-001` in those filenames is the ADR's first-issued number; it was renumbered to ADR-002 in `specs/ADR-002.md` after the email-lowercase ADR was assigned ADR-001 — see Day 2 EOD batch.)*

**Action:** RG-NFR is Closed. Proceed to RG-001 (User Registration).

*— Module Build Coach, 13 May 2026 18:10 BST.*

---

## Reopening (15 May 2026, after Cursor pre-handoff Q&A)

Cursor's plan-mode read of the handoff package on 15 May surfaced an ambiguity: `user_registration.feature` references "a confirmation email is sent" but no ADR specifies the email service, the synchronous-vs-asynchronous behaviour, or the failure handling. The Module Build Coach did not silently patch this. RG-NFR was reopened. Sub-brief **RB-NFR-b** issued.

RB-NFR-b returned ADR-010 (Email Sending uses Resend, async, with retry-on-failure). RG-NFR re-closed at 15 May 13:55 BST. See `requirements_brief_v1c.md` (the file holding RB-NFR-b in this artefacts folder is `requirements_brief_NFR_b.md`) and `log/pre_handoff_qa.md`.

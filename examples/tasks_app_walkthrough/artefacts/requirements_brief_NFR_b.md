# Requirements Brief: Email Sending Architecture (Sub-brief)

**Brief reference:** RB-NFR-b
**Date:** 15 May 2026
**Issued to:** Requirements Coaching Agent
**Parent brief:** RB-NFR
**Status:** Closed

---

## Abstract

This sub-brief is a corrective follow-up to RB-NFR. It was triggered by the Coding Agent's pre-handoff Q&A on 15 May 2026, which (in Cursor's plan-mode read of the handoff package) surfaced that no ADR specifies the email service, the synchronous-vs-asynchronous sending behaviour, or the failure-handling protocol. The Module Build Coach did not silently patch the Gherkin scenario. Instead, this sub-brief is issued to the Requirements Coaching Agent. The brief should produce one new ADR (ADR-010, Email Sending) and one new Gherkin scenario covering the failure case.

---

## RACI Matrix

| Role | Party |
| :--- | :--- |
| **Responsible** | Requirements Coaching Agent |
| **Accountable** | Maria, Sam |
| **Consulted** | Module Build Coach |
| **Informed** | Programme Coach (the Resend decision may bind the Programme; flag if so) |

---

## Scope of This Sub-brief

This sub-brief covers exactly:

- The choice of email-sending service (Resend, Postmark, or SES — recommendation: Resend)
- The synchronous-vs-asynchronous sending decision (recommendation: asynchronous via a job queue)
- The failure-handling protocol (recommendation: retry with exponential backoff, max 3 attempts; on final failure log and surface to operator dashboard)
- One Gherkin scenario covering the failure case (Resend returns a 5xx; the user's registration MUST still succeed and the verification email MUST be queued for retry)

**Explicitly out of scope:**
- The verification-link redemption flow (covered by RB-001)
- Email templating and copy (a Tier 2 NFR, parked)
- Domain verification setup (an infrastructure step, not a runtime requirement)

---

## Dependency Context

- `working_brief.md`
- `requirements_brief_NFR.md` — the parent brief
- `log/pre_handoff_qa.md` — the question Cursor raised that triggered this sub-brief
- `specs/user_registration.feature` (current state) — the scenario whose ambiguity is being resolved

---

## Questions to Answer

1. **Email service:** Resend is the recommendation. Confirm. (Maria has signed up for a Resend account; sandbox key is in `.env.staging.example`.) If the Programme Coach has not yet bound a programme-level ADR for email service, this should escalate.

2. **Synchronous vs asynchronous:** Recommendation: asynchronous via a job queue. The user's registration response MUST NOT block on email-sending success. Confirm.

3. **Failure handling:** Recommendation: retry with exponential backoff, max 3 attempts; on final failure write to a `failed_emails` table and surface to the operator dashboard. Confirm and specify any additional fields the table needs.

4. **Gherkin coverage:** A scenario for "Resend returns 5xx, user's registration still succeeds, email queued for retry." Specify the assertions.

---

## Expected Outputs

- **ADR-010:** Email Sending — service, sync/async, failure handling, and the function name and file path of the queueing function (citability gate)
- **Additional Gherkin scenario** in `user_registration.feature` covering the email-failure case

---

## Sufficiency Test

This sub-brief will be assessed as complete when:

1. ADR-010 is present and passes the citability gate
2. The Gherkin scenario covers the failure case with explicit assertions on (a) the registration response status (200) and (b) the queue state
3. The handoff brief is updated to add ADR-010 to the Tier 1 NFR list (the email service is architectural; a wrong choice is costly to retrofit)

---

## Files to Upload to the Requirements Coaching Session

1. `working_brief.md`
2. `requirements_brief_NFR.md`
3. `log/pre_handoff_qa.md`
4. `specs/user_registration.feature` (current state)
5. This brief

---

## Sufficiency Assessment (post-return, 15 May 2026 13:55 BST)

Status: **Passed.**

The Requirements Coaching Agent returned **ADR-010** (Email Sending) — Resend, asynchronous via the existing background queue (`src/jobs/queue.ts`), with `enqueueVerificationEmail(userId: string)` as the named function and `src/jobs/email.ts` as the file. The ADR passes the citability gate. One new Gherkin scenario added: `Email service failure does not block registration`. RG-NFR re-closed.

The handoff brief has been updated to include ADR-010 in the Tier 1 NFR list. Cursor has been re-presented with the updated handoff package and (in a second pre-handoff Q&A round) confirmed no further ambiguities.

*— Module Build Coach, 15 May 2026 14:05 BST.*

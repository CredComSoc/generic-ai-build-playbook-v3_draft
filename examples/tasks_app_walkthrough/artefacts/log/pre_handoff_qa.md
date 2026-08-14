# Pre-Handoff Q&A Record — MB-001

**Date:** 15 May 2026
**Coding Agent:** Cursor Pro (in plan mode)
**Module Build Coach:** Claude (with Sam, operator)
**Session duration:** 45 min total (two rounds)

---

## Round 1 — 15 May 2026 11:20 BST

### Setup

Sam shared the three documents of the handoff package with Cursor in plan mode:

1. `handoff_brief.md`
2. `coding_agent_rules.md`
3. The full contents of the `specs/` directory (5 ADRs at this point — ADR-002, ADR-005, ADR-PROG-001, plus ADR-003 (login session) and ADR-004 (password-reset token format) — and three feature files).

Sam asked Cursor: *"Having read the handoff brief, the coding rules, and the specification artefacts, what questions do you have? What is unclear, ambiguous, or missing?"*

### Cursor's response (verbatim, lightly trimmed for length)

> I have read the three documents in the handoff package. Before producing a ticket decomposition I have **three clarifying questions** and **one observation**.
>
> **Question 1 — email-sending architecture is unspecified.**
>
> In `specs/user_registration.feature`, the scenario **"New user receives verification email on registration"** has the Then-clause "exactly one verification job is enqueued for the new user" and "the verification token expires 24 hours after creation." This implies an asynchronous email-sending architecture with a job queue, but I cannot find:
>
> - Which email service is used (Resend, Postmark, SES, something else?). The handoff brief mentions "Resend" in passing in the Tier 1 NFR table at Section 6, but no ADR specifies it.
> - Whether the email send is synchronous or asynchronous. The Then-clause "a verification job is enqueued" implies async, but ADR-PROG-001 (Auth.js) does not specify the email-sending model and there is no ADR-010 in the package I have been given.
> - Failure handling: what happens if Resend (or the email service) returns a 5xx? Does the user's registration still succeed? Is the email retried? Where is the failure logged?
>
> I cannot start TASKS-04 (the registration endpoint) without knowing this. Specifically, the test file `src/api/auth/__tests__/register.test.ts` named in Section 10 of the brief needs to assert against a specific email-sending behaviour.
>
> **Question 2 — duplicate-email scenario assertion granularity.**
>
> The scenario "Duplicate email returns 409 with structured error" specifies that the response body contains `error_code: "EMAIL_TAKEN"`. I want to confirm: must the test assert on **both** the status code (409) AND the body field (`error_code`), or is asserting on the status code sufficient? I would default to asserting on both. Please confirm so I do not under-cover the scenario.
>
> **Question 3 — bcrypt cost factor calibration.**
>
> ADR-002 specifies bcrypt cost 12, with a target hash time of ~250 ms on Vercel hardware. On my local hardware (M2 Pro), cost 12 produces ~280 ms hash time. Should I:
>   (a) implement at cost 12 as specified and let the deployed hash time be ~250 ms;
>   (b) tune the cost factor to whatever produces 250 ms on the deployment hardware (which would require a deployment-time calibration step);
>   (c) treat the 250 ms as guidance and accept whatever cost 12 produces?
>
> I would default to (a) — implement at cost 12 as specified, document the actual deployed time in the commit body. The NFR target (registration p95 ≤200 ms under 100 concurrent users) appears to already account for this hashing budget.
>
> **Observation — the handoff brief does not appear to be conflated with the rules or specs.**
>
> The three documents are clearly separate filesystem objects. Each has its own scope. The Hierarchy of Authority is stated in `coding_agent_rules.md` Section 1 and again in Section 8. I appreciate this — I have seen handoff packages where the brief, rules, and specs are concatenated into a single document and the resulting hierarchy is unclear. The three-document structure here lets me cross-reference cleanly.

### Sam and the Module Build Coach's response

Sam read Cursor's response with the Module Build Coach. The Coach's analysis:

> Cursor has surfaced a real issue (Question 1) and two minor confirmations (Questions 2 and 3). Question 1 is a genuine gap in the spec. The Module Build Coach MUST NOT silently patch the Gherkin scenario. Per `playbook/04_boundaries.md` MB-N1 ("Module Build Coach never writes requirements artefacts") and MB-Q6 (the pre-handoff Q&A is a quality gate, not an opportunity to backfill), the resolution is a follow-up Requirements brief.
>
> **Recommended action:**
>
> - **Question 1:** issue sub-brief RB-NFR-b to the Requirements Coaching Agent. Reopen RG-NFR. Produce ADR-010 (Email Sending) and at least one new Gherkin scenario covering the failure case. Do not start the build until RG-NFR is re-closed.
> - **Question 2:** confirm to Cursor that both assertions are required. The test MUST assert `response.status === 409` AND `response.body.error_code === "EMAIL_TAKEN"`. (This is implicit in the Gherkin Then-clause; making it explicit avoids the under-coverage failure mode.)
> - **Question 3:** confirm option (a) — implement at cost 12, document deployed hash time in the commit body. The NFR already accounts for the hashing budget.

Sam confirmed with Maria. Both agreed.

### Actions taken between rounds

- Sub-brief **RB-NFR-b** issued to the Requirements Coaching Agent (see `requirements_brief_NFR_b.md`).
- Requirements Coaching Agent returned **ADR-010** and one new Gherkin scenario (`Email service failure does not block registration`).
- The Module Build Coach updated the handoff brief to add ADR-010 to the Tier 1 NFR list and updated the file list in `specs/` to include ADR-010.

The full updated handoff package was re-shared with Cursor at 13:50 BST.

---

## Round 2 — 15 May 2026 13:55 BST

### Cursor's response (verbatim, condensed)

> I have re-read the updated handoff package. ADR-010 resolves Question 1 cleanly. The new scenario "Email service failure does not block registration" gives me the assertion shape for the test (`response.status === 201` AND `verification_jobs.last.status === "pending_retry"`).
>
> Confirming the resolutions to Questions 2 and 3 from Round 1: I will assert on both the status code AND the `error_code` body field for the duplicate-email scenario; I will implement bcrypt at cost 12 and document the deployed hash time in the commit body.
>
> No further questions. I am ready to produce the ticket decomposition.

### Resolution

Sam authorised Cursor to produce its ticket decomposition. The decomposition was committed at 14:25 BST and reviewed against the recommended decomposition in handoff brief Section 9. Cursor proposed the same five tickets in the same order, with one addition: a TASKS-00 chore ticket to scaffold the Vitest and Playwright configurations. The Module Build Coach accepted the addition.

Implementation began at 15:30 BST with TASKS-00.

---

## Notes

- The pre-handoff Q&A surfaced a real ambiguity that would have produced silent implementation choices if Cursor had begun the build directly. Specifically, Cursor would have had to decide synchronously vs asynchronously for email sending, would have had to invent a failure-handling protocol, and would have had to choose Resend vs an alternative — none of which are decisions the Coding Agent should make.
- The Module Build Coach successfully resisted the temptation to patch the spec directly. Sam mentioned afterwards that this was an active effort: *"My instinct was to just add a sentence to the Gherkin saying 'and the email is sent asynchronously'. The Coach pointed out that 'asynchronously' is not testable, that 'the email service' is not specified, and that the failure path is not specified — none of which I would have noticed in a 30-second silent edit. The sub-brief took 25 minutes and produced a complete ADR. That is the rule earning its keep."*
- Round 2 was 15 minutes, all administrative.
- Total Q&A time: 45 minutes including the sub-brief turnaround.

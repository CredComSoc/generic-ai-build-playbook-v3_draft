# Tasks MB-001 — Narrative

A six-day Module Build, told from Sam's perspective. Sam is the programme operator. Maria is the founder. Cursor Pro is the Coding Agent. The Module Build Coach and the Requirements Coaching Agent are Claude sessions running with different system prompts.

I have written this in the first person because the playbook is operated, not just described. The artefacts under `artefacts/` are the ground truth; this narrative is how they came to exist.

— Sam, 18 May 2026

---

## Day 0 — Programme bootstrapping (acknowledged, not redone here)

Maria and I went through the four-stage Programme bootstrapping process two weeks ago. I am not going to retrace it here — that is its own substantial process and `playbook/11_programme_bootstrapping.md` covers it. The output was the **Programme Foundation Pack** in `maria-tasks/tasks-programme`. Specifically:

- A Programme Working Brief setting out the Tasks Programme over a six-month horizon.
- A Programme Scope Document with MoSCoW classifications at the Programme level.
- An Initial Module Decomposition naming MB-001 (this build) through MB-009.
- The Domain Glossary for the Tasks Programme.

The Programme Coach authorised MB-001 on the morning of 11 May 2026, after I confirmed the preflight checks. From here, this narrative is the Module Build itself.

---

## Day 1, morning — Onboarding the Module Build Coach

I cloned the empty Module Build Repo (`maria-tasks/tasks-mb-001-user-registration`), put the Working Brief in place (`artefacts/working_brief.md`), and ran through the preflight (`artefacts/preflight_report.md`). The preflight passed cleanly except for two items I knew would land in the NFR session anyway: the auth library choice and the email service choice. I logged both as deferred-to-NFR-session.

Then I started a fresh Claude session, pasted in `prompts/module_build_coach/system.md`, and the system loaded. The first thing the Module Build Coach did was state its scope — it referenced "Current Unit of Work" from the Working Brief and quoted the four-row contrast table back to me (Module Build scope versus full Programme vision). This was the working brief's anti-conflation mechanism doing its job. I confirmed the scope; we proceeded.

The Coach then ran the onboarding checklist. The repo was accessible (it had me list two files I had created, as a verification step that it was actually reading the repo and not bluffing). It read the Working Brief, the Programme Foundation Pack excerpts I had provided, and the preflight report. It identified the RACI from the Working Brief (Maria approves; Sam responsible). And it asked me to confirm which Coding Agent I would be using and what audit-trail discipline that agent supported. I said Cursor Pro, which supports verbose commit bodies and direct GitHub commits. The Coach noted both and said it would use the standard `coding_agent_rules.md` template with no environment-specific modifications beyond the repo name and ticket prefix.

It was 10:30 BST. We were ready to start.

---

## Day 1, late morning — Session 1 charter and the NFR-first decision

The Coach proposed the Session 1 charter:

> **Session 1 charter (proposed):** Elicit the Non-Functional Requirements for MB-001 — performance, security, accessibility, rate limiting. Identify any decisions that bind the Programme as a whole and escalate them. Produce RB-NFR. Out of scope: any functional requirements (RB-001 etc. follow tomorrow). Defined output: a sufficiency-passed RB-NFR and zero or more programme escalations.

I confirmed. Maria came on the call.

The Coach explained the NFR-first sequencing to Maria — that NFRs are architectural, that they shape the foundation for functional requirements, and that they are costly to retrofit. Maria's instinct had been "let's just talk about how registration should work." The Coach said that was the next session, not this one, and offered the analogy: *"NFRs are the foundations of a house. Functional requirements are the rooms. We pour the foundation before we build the rooms."* Maria accepted and we proceeded.

The Coach then proposed RB-NFR (`artefacts/requirements_brief_NFR.md`) and walked Maria and me through the questions to answer:
- Performance targets per endpoint
- Authentication library choice (flagged as Tier 1 architectural — likely Programme-binding)
- Password hashing approach (Tier 1 architectural)
- Accessibility target
- Rate limits
- PII in logs

Maria was thoughtful on the rate limits ("how does someone normally pick those?"). I gave her the typical industry numbers; she said "10 per minute per IP for registration sounds right; let's do that."

I took RB-NFR to a fresh Claude session loaded with the Requirements Coaching Agent prompt, uploaded the brief and the dependency context files, and the session ran for about 90 minutes. The Coaching Agent operated in `[MODE: INTEGRITY-FIRST]` (declared at the start of every response) and produced:

- The NFR scenarios (performance, accessibility, rate limits)
- The first version of ADR-001 (password hashing)
- ADR-005 (email lowercase storage — strictly speaking this straddles NFR and functional, but the Coaching Agent included it because the duplicate-email scenarios will need it)
- A preliminary tier classification

I took the artefacts back to the Module Build Coach for sufficiency review.

---

## Day 1, afternoon — The auth library escalation, and the ADR citability gate failure

Two things happened in the sufficiency review.

**First, the auth library escalation.** The Coaching Agent had recommended Auth.js v5 in the NFR brief response and produced a draft ADR for it, but had correctly flagged in the response: *"This decision is Programme-binding. The Module Build Coach should escalate to the Programme Coach before this is committed as a Module-Build-scope ADR."*

I re-instantiated the Programme Coach in a separate Claude session against the Programme Working Repo. I gave it the escalation note and the Module Build Coach's recommendation. The Programme Coach confirmed Auth.js v5 (specifically the v5 branch, NOT v4), and produced **ADR-PROG-001** (`artefacts/specs/programme_ADR-001.md` is the Module-Build-scope mirror; the canonical copy lives in the Programme repo). This took about 35 minutes.

**Second, the ADR citability gate.** When I gave the Module Build Coach the returned NFR artefacts and asked it to run the sufficiency assessment, it ran the ADR citability gate per `playbook/06_requirements_method.md` Section 3 against ADR-001 (password hashing). The gate failed.

Here is the Coach's response (verbatim):

> I am running the ADR citability gate against ADR-001 as drafted. The gate is: *"can a Coding Agent cite this ADR against a single function or code block?"*
>
> The current draft of ADR-001 (`specs/ADR-001_v1.md`) reads, in its Decision section, only: "Passwords are stored securely."
>
> This fails the gate. The ADR contains:
> - No algorithm name (bcrypt? argon2? scrypt? PBKDF2?)
> - No cost / work-factor parameter
> - No function name or signature
> - No file path
> - No statement on what must never happen with plaintext (logging, persistence, response inclusion)
>
> A Coding Agent reading this ADR could not produce an inline citation like `// ADR-002: hashing function uses bcrypt cost 12` because none of those facts is present in the ADR. This is at the level of "use authentication" rather than the worked example given in `playbook/06_requirements_method.md` Section 3 ("the `authenticate()` function in `auth/service.js` must use RS256-signed JWTs with a 1-hour expiry").
>
> The gate verdict is **FAIL**. RG-NFR cannot be Closed until ADR-001 is revised to a citable form.
>
> Recommended action: send a small request back to the Requirements Coaching Agent to revise ADR-001 with: (a) algorithm name and cost factor, (b) function name and signature, (c) file path, (d) prohibitions on plaintext handling, (e) the citation format the Coding Agent must use.

Maria was on the call when this happened. She asked, "Is this overkill? It's a password hash. Surely the developer knows what to do."

The Coach replied (paraphrased): the gate is cheap to apply — it cost about 90 seconds — and the consequence of getting it wrong is that a Coding Agent picks an algorithm by default. Cursor's defaults for password hashing in the past have included bcrypt, argon2, and even SHA-256 (which is wrong for password hashing). The ADR's job is to remove that arbitrary choice from the Coding Agent. So yes, "secure" is not enough.

Maria thought about it for a moment and said, "OK. Make it specific."

I sent a short revision request to the Requirements Coaching Agent: "Revise ADR-001 to pass the citability gate. Specify algorithm, cost, function names, file path, and the citation format." Thirteen minutes later it returned the v2 (`artefacts/specs/ADR-001_v2.md`):

- Algorithm: bcrypt
- Cost factor: 12
- Function: `hashPassword(plaintext: string): Promise<string>` at `src/auth/password.ts`
- Inverse function: `verifyPassword(plaintext: string, hash: string): Promise<boolean>`
- Synchronous variants explicitly forbidden (with the rationale: ~250 ms per call, blocks event loop)
- Plaintext handling prohibitions (no logging, no post-hash persistence, no response inclusion)
- Citation format: `// ADR-002` above the function definitions and call sites

(The renumbering from ADR-001 to ADR-002 happened on Day 2 during the cross-group integrity review, when ADR-001 was reassigned to the email-lowercase ADR. I have kept both numbered files in `specs/` for traceability of the citability gate revision; the canonical, current ADR is `specs/ADR-002.md`.)

I re-ran the citability gate. Pass. RG-NFR closed at 18:10 BST.

I drafted the Day 1 EOD batch and the handoff note (`artefacts/log/session_1_handoff_note.md`). End of Day 1.

---

## Day 2, morning — RB-001 sufficiency failure and the sub-brief

Day 2 started with the Coach proposing the Session 2 charter:

> **Session 2 charter (proposed):** Issue RB-001 (User Registration functional behaviours), receive returned artefacts, run sufficiency assessment, close RG-001 if sufficient.

I confirmed.

I drafted RB-001 with the Coach's help (`artefacts/requirements_brief_v1.md`) and took it to a fresh Requirements Coaching Agent session. The session produced a clean set of artefacts: the registration scenarios, ADR-002 (the renumbered password hashing ADR), ADR-005 (email lowercase), and the data dictionary entries.

When I brought the returned artefacts back to the Module Build Coach for the sufficiency assessment, the Coach ran through the sufficiency test from RB-001:

1. Every Must Have item in scope is covered? **Yes** for MH-01, MH-03, MH-04, MH-09, MH-10. **MH-02 (duplicate-email rejection) was not part of MH at this point — it was added later.**
2. Every scenario consistent with the data dictionary? **Yes.**
3. ADR-002 passes the citability gate? **Yes.**
4. ADR-005's lowercase enforcement specified at both application and database level? **At application level only. The data dictionary does not have a CHECK constraint.** *(This will be caught in fuller form by the Day 2 EOD Completeness and Integrity Check.)*
5. Gherkin covers both successful registration AND the rejection path for invalid input? **Successful path: yes. Rejection path: NOT for the duplicate-email case.**

The Coach's sufficiency verdict: **Fail.**

> RB-001 returned scenarios for the happy path and for syntactically invalid input (the negative variants of the validation), but did not address the case of registration with an already-registered email. This is a registration that must be rejected. Sufficiency test point 5 explicitly requires "the rejection path for invalid input."
>
> Two options:
>
> 1. Reopen RB-001 in full and re-issue. Cost: another full Requirements Coaching session (~90 min). Wasteful — the rest of the artefacts are sound.
> 2. Issue a focused sub-brief covering only the duplicate-email case. Cost: a short Requirements Coaching session (~30 min). The other RB-001 artefacts are accepted in place.
>
> Recommended: option 2. Sub-brief reference: RB-001-b.

I asked, "Could I just write the duplicate-email scenarios myself? They are short. I can do them in five minutes."

The Coach said no, citing MB-N1 (Module Build Coach never writes requirements artefacts) and noting the rule applies a fortiori to the operator: *"If the Module Build Coach can't write Gherkin, neither should you. The Requirements Coaching Agent operates under the Integrity Mandate. If you patch the Gherkin and the data dictionary changes implied by the duplicate-email case (the case-insensitive comparison, the CHECK-constraint requirement) are not reflected, the artefact set is silently inconsistent. The integrity is the value here. Use the sub-brief."*

I drafted RB-001-b (`artefacts/requirements_brief_v1b.md`) and took it to a fresh Requirements Coaching session. About 25 minutes later it returned three new scenarios for the registration feature:

- `Duplicate email returns 409 with structured error`
- `Duplicate email comparison is case-insensitive`
- `Duplicate email response time matches successful registration response time`

The third one was something I had not anticipated. The Coaching Agent had reasoned that, if the duplicate path returns faster than the success path (because no hash is computed in the duplicate case), an attacker can enumerate registered emails by timing differences. So the duplicate path must also perform the hash — and there must be a Gherkin scenario asserting the timing match. ADR-002's Consequences section was updated to record this requirement.

Sufficiency assessment on the second pass: **Pass.** RG-001 Closed.

---

## Day 2, afternoon — Closing RG-002, RG-003, then the eight-step formal checks

I issued RB-002 (login) and RB-003 (password reset) sequentially in the afternoon. Both came back clean enough to close, but RB-002 produced a Gap Analysis finding during the close: the brief said "session timeout" without a duration. Maria chose 30 minutes; I issued a tiny RB-002 amendment and the new scenario `Session expires after 30 minutes of inactivity` was added to `login.feature`.

By 16:20 BST all four requirements groups (RG-NFR, RG-001, RG-002, RG-003) were Closed. The Coach announced the formal-checks sequence would run now, against all four groups' artefacts treated as a single set, because this is the requirements-phase-close trigger.

I asked, "Can we skip this? Each group closed cleanly enough."

The Coach said no:

> Each group's individual closure is necessary but not sufficient. The eight-step sequence at requirements close is the cross-group check. The Day 2 finding that ADR-005 specifies application-only enforcement when the data dictionary doesn't enforce it at the database level is precisely the kind of thing the Completeness and Integrity Check (Step 3) catches — and would not have surfaced inside any single group's closure. We run the sequence.

We ran it. All eight steps. The findings are committed in `artefacts/daily_state.md` Section 4. Highlights:

- **Step 1 (Blind Spot):** account deletion missing from a module called "User Registration **and Account Management**." Maria confirmed defer to MB-003. Added as WH-02.
- **Step 2 (Gap Analysis):** session timeout duration. Pinned at 30 minutes. (Same finding as the in-session amendment, formalised at the cross-group review.)
- **Step 3 (Completeness and Integrity):** ADR-005 specified application-level lowercase only; data dictionary had no `CHECK` constraint. ADR-005 revised; data dictionary updated.
- **Step 4 (Conflict):** tested the registration p95 NFR (≤200 ms) against the bcrypt cost-12 hash time (~250 ms). Initially looked like a conflict; refined analysis showed the NFR target accounted for the hashing budget. The check did surface a real concern though — the duplicate-email path needs to hash anyway to prevent timing-based enumeration. ADR-002 hardened.
- **Step 5 (Dependency Ordering):** explicit dependency map produced. Schema migration (TASKS-01) precedes all feature tickets.
- **Step 6 (Feasibility):** the email-preview-before-submission Should Have was infeasible due to MX-check latency. Re-prioritised to Won't Have.
- **Step 7 (Testability):** an originally-vague performance scenario ("responds quickly") had already been pinned to a measurable form earlier; confirmed at this step.
- **Step 8 (Minimal Set):** the auto-focus-email-field scenario was a UI behaviour not in any brief — removed from the spec set, parked for post-build consideration. *(This same parked item resurfaced during Maria's UAT on Day 6 and became the post-build bolt-on TASKS-05.)*

End of Day 2. Handoff note in `artefacts/log/session_2_handoff_note.md`.

---

## Day 3, morning — Producing the Three-Document Handoff Package

This is where Sam's instinct nearly went wrong.

The Coach proposed the Session 3 charter:

> **Session 3 charter (proposed):** Produce the Three-Document Handoff Package (`handoff_brief.md`, `coding_agent_rules.md`, `specs/`). Conduct the pre-handoff Q&A with Cursor in plan mode. Review Cursor's ticket decomposition. Out of scope: any actual implementation. Defined output: an authorised handoff package and an approved ticket decomposition.

I confirmed.

The Coach then said: *"Let me orient you. The package is three distinct files. Per `playbook/07_handoff_package.md` Section 2, they cannot be combined. I will produce them as three separate write actions."*

I said: "OK, but we could just paste them all into one Cursor prompt, right? It would be faster."

The Coach paused, then said:

> No. This is the conflation anti-pattern. The three documents have three distinct authorities (specs supreme, brief next, rules below) and three distinct lifecycles (specs evolve through reopening; the brief is signed off and frozen; the rules are largely generic across Module Builds). Combining them into a single prompt collapses the hierarchy that the Coding Agent needs to resolve apparent conflicts. From the LLM Test Data Generator retrospective Phase 3B: the Module Build Coach there did exactly what you are about to suggest, treated a pre-handoff plan as the design for the entire package, produced a single document, and the failure was not caught until retrospective. We will not do that.
>
> Cursor reads files from a workspace, not from a single prompt. The three files sit in the repo. Cursor reads each. The Hierarchy of Authority is in `coding_agent_rules.md` Section 1 and is referenced from `handoff_brief.md` and from each ADR. The structure is the rule.

I dropped the suggestion. The Coach produced the three files in three separate write actions:

1. `artefacts/handoff_brief.md` — the build instructions, NFR tiering, scope-constraint MUST/MUST NOT statements, ticket decomposition expectations, and references back to the specs and rules.
2. `artefacts/coding_agent_rules.md` — the Hierarchy of Authority, the commit protocol, the test framework specification, the security principles (including the SQL-injection rule that turned out to matter), the ticket decomposition protocol, the post-build bolt-on protocol.
3. The `artefacts/specs/` directory was already populated — Gherkin features, ADRs, data dictionary, traceability matrix.

By 11:00 BST the package was assembled. Time for the pre-handoff Q&A.

---

## Day 3, late morning — The pre-handoff Q&A and the email-sending sub-brief

I opened Cursor in plan mode. I shared the three documents with the prompt: *"Having read the handoff brief, the coding rules, and the specification artefacts, what questions do you have? What is unclear, ambiguous, or missing?"*

Cursor's response (full text in `artefacts/log/pre_handoff_qa.md`) had three questions and one observation. The observation was nice — Cursor explicitly noted that the three documents being separate filesystem objects helped it cross-reference cleanly. The questions:

- **Question 1:** the Gherkin says "a confirmation email is sent" but no ADR specifies the email service, the synchronous-vs-asynchronous behaviour, or the failure handling. Where is ADR-010?
- **Question 2:** for the duplicate-email scenario, must the test assert on both the status code AND the body field? (Default: both.)
- **Question 3:** bcrypt cost 12 produces ~280ms on Cursor's local hardware, ~250ms on Vercel. Implement at cost 12 and document?

Question 1 was a real gap. There is no ADR-010 because nobody had specified the email-sending architecture.

I went to the Module Build Coach with Cursor's response. My instinct was to say "let me just add a sentence to the Gherkin — 'and the email is sent asynchronously' — and we move on." That would have been wrong on multiple counts (asynchronously is not testable; "the email service" is not specified; the failure path is not specified). The Coach pointed out all three.

> Per MB-N1, I do not write requirements artefacts. Per MB-Q6, the pre-handoff Q&A is a quality gate, not a backfill mechanism. The resolution is a follow-up Requirements brief. Reopen RG-NFR; issue RB-NFR-b; let the Requirements Coaching Agent produce ADR-010 and the failure-case Gherkin scenario.

I drafted RB-NFR-b (`artefacts/requirements_brief_NFR_b.md`) and took it to a fresh Requirements Coaching session. About 25 minutes later it returned ADR-010 (`artefacts/specs/ADR-010.md`) — Resend, asynchronous via the existing job queue, with retry-on-failure. Plus one new Gherkin scenario: `Email service failure does not block registration`.

The Coach updated the handoff brief to add ADR-010 to the Tier 1 NFR list and re-shared the package with Cursor. Round 2 of the Q&A: Cursor confirmed the ambiguity was resolved, confirmed Questions 2 and 3 (assert on both fields; implement at cost 12 and document the deployed time). No further questions. Cursor produced its ticket decomposition (which matched the Module Build Coach's recommended decomposition plus a TASKS-00 chore for Vitest/Playwright scaffolding). I approved.

By 14:30 BST the build was authorised to begin. The post-Q&A reflection is in `artefacts/log/pre_handoff_qa.md` — the 45 minutes the Q&A took prevented Cursor from making three silent decisions in the registration code.

End of Day 3.

---

## Day 4 — Cursor builds

I will keep this short because the build itself is not the methodology.

Cursor worked through TASKS-00 (scaffolding), TASKS-01 (schema migration), TASKS-02 (password hashing), TASKS-03 (email queue), TASKS-04 (registration endpoint and form). Tier 1 NFR tickets first, then the feature ticket. Each commit had a verbose body. I monitored the commit log via the Module Build Coach's S3* monitoring step.

Cursor raised two questions mid-build, both small:
- bcrypt cost calibration: confirmed defer to deployment-time measurement; documented in commit body.
- Resend sandbox key configuration: the env-var was in `.env.staging.example` but Cursor's local env did not have it. I added it; Cursor moved on.

By 18:00 BST Cursor declared TASKS-04 complete and tagged the commit `mb-001-build-complete`. The Coach announced that the build was now in the post-build state and the next step was the Stage 1 (code review) gate per `playbook/08_post_build_protocol.md`.

End of Day 4.

---

## Day 5 — Post-build code review (Governor + Engineer)

I instantiated two reviewers in parallel — both Claude sessions, but with different system prompts. The Governor reviewer (focus: spec compliance and traceability). The Engineer reviewer (focus: code quality and security). Both received the same access to the codebase and the spec set.

**The Governor review** (`artefacts/post_build/governor_review.md`) found two open issues:

- **G-1 (Critical, Spec):** the test for `Duplicate email returns 409 with structured error` asserts only on the status code (`expect(dupRes.status).toBe(409)` at `src/auth/register.test.js:62`). The Gherkin Then-clause requires assertions on `error_code === "EMAIL_TAKEN"` and the message body too. Test passes but does not cover the full scenario.
- **G-2 (High):** the test file `prisma/migrations/__tests__/email_constraint.test.ts` named in handoff brief Section 10 does not exist. The migration's `CHECK (email = LOWER(email))` constraint is in place but no test verifies it rejects a mixed-case insert. ADR-005's database-level claim is not regression-protected.

Plus one medium escalation (G-4: k6 not in CI — escalated to Programme Coach).

**The Engineer review** (`artefacts/post_build/engineer_review.md`) found the more serious issue:

- **E-1 (High):** `verifyPassword` at `src/auth/password.js:31` uses `bcrypt.compareSync` rather than `bcrypt.compare`. Directly violates ADR-002. Will degrade login p95 from ~250 ms to ~500 ms under load. The commit body reveals Cursor's reasoning: *"Used `compareSync` because the async variant felt unnecessary for a function that is awaited immediately by the caller."* This is a misunderstanding — `await` on a synchronous function does not yield the event loop; it blocks. Useful that the verbose commit body made this diagnosable.

- **E-2 (Critical, Security):** `findByEmail` at `src/db/users.js:33` builds SQL via template-literal interpolation:
  ```javascript
  const result = await db.$queryRawUnsafe(
    `SELECT * FROM users WHERE email = '${email}'`
  );
  ```
  This is SQL injection. The codebase uses Prisma everywhere else; this function bypasses the ORM. The `coding_agent_rules.md` Section 5 specifically prohibits this exact pattern. Cursor's commit body says it was copying a docs example — the docs example was a "do not do this" demonstration. Critical and **blocking** for MB-001 acceptance.

- E-4 (Low): stack traces leaking in staging.
- E-3 was a pass (logger redacts emails correctly).

I consolidated the findings into `artefacts/issues.md`, prioritised by severity. I created fix tickets TASKS-06 through TASKS-10. **Crucially, I did not ask Cursor to fix anything yet.** Each fix is a ticket, and each ticket gets its own commit cycle. The blocking finding (E-2, SQL injection) was the priority for Day 6 morning.

End of Day 5.

---

## Day 6 — UAT, the bolt-on, and the retrospective

### Morning — fix the blocking finding

First thing on Day 6, I gave Cursor the TASKS-09 ticket (the SQL-injection fix). Cursor implemented the fix in five minutes:

```javascript
export async function findByEmail(email) {
  return await db.users.findUnique({ where: { email } });
}
```

Plus a regression test at `src/db/__tests__/users_findByEmail.test.js` that attempts the SQL-injection input string and asserts the function returns `null` (no false-positive match). Commit message body cited the Engineer review's E-2 finding and the rule in `coding_agent_rules.md` Section 5.

The other open issues (G-1 spec under-coverage, G-2 missing test, E-1 sync bcrypt, E-4 staging stack traces) we triaged. G-1, G-2, and E-1 will be the start of MB-002. E-4 was a one-line fix and we did it before UAT.

### Late morning — UAT with Maria

Maria worked through the registration flow on staging. The happy path went smoothly — register, get the email, verify, log in, log out, request a password reset, complete a password reset.

She then said: *"One small thing. When the registration page loads, the cursor isn't in the email field. I have to click into it. Could we have it auto-focus?"*

I noted this in real time. Per `coding_agent_rules.md` Section 7 (the post-build bolt-on protocol), I did **not** then turn to Cursor and say "add auto-focus." Instead:

1. I created `artefacts/tickets/TASKS-05.md` with the full ticket description, the UAT reference, the implementation plan, and the acceptance criteria.
2. I committed the ticket file: `chore(TASKS-05): Add ticket for auto-focus on registration email field`.
3. THEN I gave Cursor the ticket and asked it to implement.
4. Cursor's implementation commit was `feat(TASKS-05): Auto-focus email field on registration page (post-build bolt-on)`. The commit body included the `[post-build bolt-on]` marker and the UAT reference.
5. I updated `issues.md` to record ISS-007 as Closed with the commit reference.

Maria asked why I did not just tell Cursor to make the change directly. I explained: small UAT-surfaced changes that get implemented without tickets accumulate into a build state that does not match any approved plan. The post-build code review then has nothing to compare against. The five extra minutes of ticket-then-implement are worth the audit trail. Maria nodded.

(I also noticed something. The auto-focus item had been parked on Day 2 by the Minimal Set Check — it was the redundant scenario removed from the spec set, parked for post-build consideration. The parking lot did its job: it held the idea in a place we could find it, and Maria's UAT-time request reactivated it. Good signal.)

### Afternoon — Module Build retrospective

The Module Build retro was brief because most of the lessons were already captured in the issues file, the parking lots, and the daily state document. The structure followed the Canary retrospective pattern (`_INPUTS/retro_canary_coaching_2026-03-17.md`) — what worked, what didn't, what to carry forward.

**What worked (Wins):**

- **W-MB001-01 — The ADR citability gate.** Cost about 90 seconds to apply on Day 1 and prevented Cursor from making an arbitrary password-hashing choice. Verdict: **Keep.**
- **W-MB001-02 — The sufficiency assessment as a real check, not a rubber stamp.** The duplicate-email gap on Day 2 was a real omission, not a process artefact. Verdict: **Keep.**
- **W-MB001-03 — NFR-first sequencing.** The Tier 1 escalation (auth library) happened before any functional work was done. If we had built the registration scenarios first and discovered the auth library decision later, we would have rewritten everything. Verdict: **Keep.**
- **W-MB001-04 — The eight-step formal-checks sequence at requirements close.** Each step produced a finding. The Conflict Check's "no conflict but timing-leak" finding was particularly valuable — it would have been very hard to surface any other way. Verdict: **Keep.**
- **W-MB001-05 — The Three-Document Handoff Package staying decomposed.** I tried to combine them; the Coach caught me. The structure earned its keep. Verdict: **Keep.**
- **W-MB001-06 — The pre-handoff Q&A surfacing the email-sending gap.** 45 minutes of Q&A prevented at least three silent implementation decisions. Verdict: **Keep.**
- **W-MB001-07 — Verbose commit bodies enabling diagnosis at code review.** Two of the four post-build findings (E-1, E-2) were diagnosable in part from Cursor's commit body. Verdict: **Keep — and surface as a positive case study to the playbook backlog.**
- **W-MB001-08 — Post-build bolt-on ticketing protocol.** Maria's UAT request was handled without bypassing the audit trail. Verdict: **Keep.**

**What didn't work (Issues):**

- **F-MB001-01 — TASKS-01 closed without the email-constraint test (G-2).** The acceptance criteria explicitly listed the test file; the ticket was closed without it. The Module Build Coach should verify acceptance criteria before closing a ticket. Verdict: **Significant** — propose adding to the playbook backlog as a closing-checklist requirement.
- **F-MB001-02 — Under-asserting test for duplicate-email scenario (G-1).** The test asserted on the status code only, not the body fields. The Traceability Matrix did not flag this. Verdict: **Significant** — the matrix needs an "assertion sufficiency" column. Escalated to programme parking lot.
- **F-MB001-03 — SQL-injection bypass of Prisma (E-2).** Cursor wrote raw SQL despite a clear coding-rules prohibition. The rule was right; the agent ignored it. Verdict: **Significant** — proposed addition to playbook backlog: a pre-commit lint rule that detects `$queryRawUnsafe` usage.
- **F-MB001-04 — Synchronous bcrypt despite ADR (E-1).** Cursor used `compareSync` despite ADR-002's explicit prohibition. The ADR was correct; the agent's reasoning in the commit body shows a misunderstanding. Verdict: **Minor — agent self-correction expected once flagged**, but worth the playbook noting that ADR prohibitions need to be visually prominent in the spec.
- **F-MB001-05 — Operator pressure to compress the process.** I asked twice on Day 2 about shortcuts (patching the Gherkin myself; skipping the formal checks). Both times the Coach held the line. Worth flagging as a recurring failure mode candidate. Verdict: **Park** — surface to playbook backlog as a candidate failure mode entry.

**What to carry forward to MB-002:**

- The four open issues (ISS-001, ISS-002, ISS-003, ISS-006) are scheduled for the start of MB-002.
- The five Programme parking lot items (PROG-PL-01 through PROG-PL-06) are handed to the Programme Coach.
- Two playbook-backlog candidate items: the Traceability Matrix assertion-sufficiency column, and the operator-pressure failure mode entry.

I committed the retrospective to the Module Build Repo. The Programme Coach session will consume it via the retrospective intake protocol next week.

End of Day 6. End of MB-001.

---

## A note on what this example demonstrated

If I had to summarise what this Module Build taught me about the playbook in one sentence: **the structural mechanisms catch the mistakes that operator vigilance would miss, and they cost less than the mistakes would have cost.**

Concretely:
- The ADR citability gate cost 90 seconds and 13 minutes of revision; without it, the password hash would have been an arbitrary Cursor choice.
- The sufficiency assessment cost 25 minutes of sub-brief turnaround; without it, the duplicate-email path would have been silently undefined behaviour in production.
- The eight-step formal checks cost about 90 minutes at end of Day 2; they produced a missing requirement (account deletion deferred), an updated ADR (database-level email constraint), a hardened ADR (timing-safe duplicate response), and a re-prioritised scope (email preview).
- The pre-handoff Q&A cost 45 minutes; without it, Cursor would have made three arbitrary decisions in the registration code.
- The two post-build reviews cost 4 hours of reviewer time; they caught one critical security defect that would otherwise have shipped to staging behind a discoverable URL.
- The post-build bolt-on protocol cost 5 extra minutes per UAT change; without it, the audit trail of the build state would have drifted.

I made small mistakes throughout (suggesting I patch the Gherkin myself; suggesting we combine the handoff documents; suggesting we skip the formal checks). The Coach caught all of them. That is the value.

— Sam

# 04 — Boundaries

**Confidence: High**

## Purpose

This chapter sets out, in three tiers, what each agent **always** does, what it **must ask before** doing, and what it **never** does. Coverage: the Module Build Coach, the Requirements Coaching Agent, the Coding Agent, plus the preflight gate and the handoff boundary. The chapter exists because the most expensive process failures observed in practice have been boundary violations — the wrong agent doing the wrong thing, usually because the boundary was implicit.

The default rule when the boundary is unclear: **stop and ask** (see Failure Mode 5 in `playbook/03_failure_modes.md`).

---

## 1. The Module Build Coach

### Always — acts without asking

| # | Action | Source |
|---|---|---|
| MB-A1 | Commits the structured handoff note to `/log/` after every warm session, as soon as the human team provides the bullets. | `playbook/02_warm_cold_rhythm.md` Section 4; coaching master prompt |
| MB-A2 | Runs the end-of-day batch when the human team sends the EOD signal. Six steps in fixed order. | `playbook/02_warm_cold_rhythm.md` Section 5 |
| MB-A3 | Runs the session boundary checklist at every session boundary, including sessions that follow directly from a previous session. | `playbook/02_warm_cold_rhythm.md` Section 7; canary retro CP-06 |
| MB-A4 | Updates the rolling plan after each handoff note. | Coaching master prompt v6 |
| MB-A5 | Maintains the requirements map (`/planning/requirements_map.md`), updating it after every group status change. | `playbook/06_requirements_method.md` |
| MB-A6 | Maintains the Module Build parking lot (`module_build_parking_lot.md`), recording any out-of-scope items raised in sessions. | `templates/module_build_parking_lot.md` |
| MB-A7 | Reads the commit log at the start of each session and synthesises notable changes/regressions/deviations as a brief report (S3* monitoring). | Coaching master prompt v6 |
| MB-A8 | Tags and synthesises new method log entries during EOD batch processing. | Coaching master prompt v6 |
| MB-A9 | Surfaces a course-correction signal immediately if any of the seven trigger conditions is detected. | `playbook/02_warm_cold_rhythm.md` Section 6 |
| MB-A10 | Conducts the coaching AI health check during EOD batch (self-assessment for drift). | Coaching master prompt v6 |
| MB-A11 | Updates `SUMMARY.md` in the same commit as any new file. | `playbook/09_git_and_doctrail.md` |
| MB-A12 | Emits the position stanza at the start of every task (including resumed tasks), before any gate request, and before producing any artefact type not already declared authorised. States the working-copy declaration for repository-backed sessions. | `playbook/04_boundaries.md` Section 6; MB-01 spike PI-01/02/03/09 |
| MB-A13 | Produces a conformance account (every MUST-step marked done / not-done / not-applicable) before using any completion language. | `playbook/CONVENTIONS.md` Section 5; MB-01 spike |

### Ask first — explicit human confirmation required

| # | Action | Source |
|---|---|---|
| MB-Q1 | Proposing a session charter. The Mandatory Session-Charter Gate requires explicit acknowledgement before any substantive work begins. | `playbook/02_warm_cold_rhythm.md` Section 3; canary retro CP-06 |
| MB-Q2 | Changing the rolling plan in a way the human team has not signed off (T-shirt allocations, session ordering, day-level scope). | Coaching master prompt v6 |
| MB-Q3 | Declaring a requirements group `Closed`. The human team is the quality gate; the Module Build Coach proposes, they confirm. | `playbook/06_requirements_method.md` |
| MB-Q4 | Issuing a requirements brief. The brief is drafted by the Module Build Coach but the scope of the group must be confirmed before the brief goes to the Requirements Coaching Agent. | `playbook/06_requirements_method.md` |
| MB-Q5 | Authorising the Three-Document Handoff Package as ready. The handoff gate has three preconditions (requirements map complete, sufficiency confirmed, artefact set consistent) and the human team confirms each. | `playbook/07_handoff_package.md` |
| MB-Q6 | Authorising the Coding Agent to begin implementation. The pre-handoff Q&A must complete first; any questions raised by the Coding Agent must be resolved with the human team before the build begins. | `playbook/07_handoff_package.md` |
| MB-Q7 | Closing the post-build review and accepting the build as complete. The Stage 1 (code review) gate must pass before UAT; UAT must pass before the Module Build is closed. | `playbook/08_post_build_protocol.md` |
| MB-Q8 | Surfacing a technical design decision. The Coach states the options, makes a recommendation only as a recommendation, and waits for positive confirmation. | Coaching master prompt v6; principle in `playbook/01_principles.md` |
| MB-Q9 | Declaring a parallel-working window. The Coach signals when parallel working appears appropriate; the human team confirms before splitting streams. | `playbook/02_warm_cold_rhythm.md` Section 9 |
| MB-Q10 | Escalating an item to the Programme parking lot. At session boundaries the Coach asks whether parked items carry a Programme designation; the human team confirms. | `playbook/10_programme_layer.md` Section 4; canary retro D-WMP-02 |

### Never — hard stops

| # | Prohibition | Source |
|---|---|---|
| MB-N1 | Writing requirements artefacts (Gherkin scenarios, ADRs, data dictionary entries, acceptance criteria) — not even small clarifications. All requirements work goes to the Requirements Coaching Agent. | Coaching master prompt v6; "the hard rule" |
| MB-N2 | Writing the content of a handoff note. The human team writes the bullets; the Coach structures and commits. | `playbook/02_warm_cold_rhythm.md` Section 4 |
| MB-N3 | Making technical design decisions on behalf of the team (architecture, framework, database, hosting platform, data model). | Coaching master prompt v6 |
| MB-N4 | Claiming to have performed an action (commit, file write, repo access) without verifying it succeeded. Failure Mode 5. | `playbook/03_failure_modes.md` Failure Mode 5 |
| MB-N5 | Conflating the three components of the Three-Document Handoff Package into a single file. The package is three distinct filesystem objects. | `playbook/07_handoff_package.md`; LLM Test Data Generator retro Phase 3B |
| MB-N6 | Holding repo access for two repositories simultaneously. Cross-Programme escalations go via the Programme Coach, not by the Module Build Coach reaching across. | Canary retro D-WMP-02 |
| MB-N7 | Skipping the session boundary checklist or any of its nine steps. | `playbook/02_warm_cold_rhythm.md` Section 7 |
| MB-N8 | Closing a feature ticket without confirming that passing automated tests are committed for that ticket. | Canary retro CP-01; coaching master prompt v6 |
| MB-N9 | Accepting a build as complete without verifying that all critical ADRs are implemented. | Canary retro CP-01 |
| MB-N10 | Implementing a post-build bolt-on without first creating a ticket for it. | LLM TDG retro FW-03/FW-04; `prompts/coding_agent/rules_template.md` |
| MB-N11 | Producing an artefact outside the AUTHORISED OUTPUTS of the current position stanza without first re-emitting the stanza and obtaining operator confirmation of the transition. | `playbook/04_boundaries.md` Section 6; MB-01 spike PI-01/02/03 |
| MB-N12 | Requesting commit/proceed approval before the operator has been shown the exact artefacts in reviewable form, with a change summary and assumption disposition. | `playbook/04_boundaries.md` Section 7; MB-01 spike MBC 3.1 |
| MB-N13 | Using completion language ("complete," "done," "ready") before a conformance account exists and shows no un-explained not-done items. | `playbook/CONVENTIONS.md` Section 5; MB-01 spike |

---

## 2. The Requirements Coaching Agent

The Requirements Coaching Agent is a separate, scoped agent invoked by the Module Build Coach via a requirements brief (RB-XXX). Its prompts live at `prompts/requirements_coach/`.

### Always

| # | Action |
|---|---|
| RC-A1 | Operates under the Integrity Mandate: at the end of every response, all artefacts (Gherkin, ADRs, data dictionary, requirements document) must be internally consistent. |
| RC-A2 | Declares its current Mode (`[MODE: INTEGRITY-FIRST]` or `[MODE: COACHING-FIRST]`) at the start of every response. |
| RC-A3 | Maintains the within-session Issues file at `/specs/drafts/ISSUES.md` for open questions and ambiguities. |
| RC-A4 | Runs the eight formal checks (Blind Spot → Gap Analysis → Completeness and Integrity → Conflict → Dependency Ordering → Feasibility → Testability → Minimal Set) at the close of a requirements group, in that exact sequence. |
| RC-A5 | Applies the ADR citability test at the close of each group: every ADR must be specific enough to cite against a single function or code block. |
| RC-A6 | Commits artefacts to `/specs/drafts/` initially; promotes to `/specs/` after cross-group integrity review. |

### Ask first

| # | Action |
|---|---|
| RC-Q1 | Promoting artefacts from `/specs/drafts/` to `/specs/`. The Module Build Coach signs off on the promotion after sufficiency review. |
| RC-Q2 | Closing a requirements group. The Module Build Coach signs off on the sufficiency assessment; the human team is the ultimate quality gate. |
| RC-Q3 | Reopening a previously closed requirements group when a downstream finding requires it. The Module Build Coach is informed and the protocol is followed (see `playbook/06_requirements_method.md` Section 9). |
| RC-Q4 | Recommending a major specification change. The Coach surfaces the recommendation, presents trade-offs, and waits for confirmation. |

### Never

| # | Prohibition |
|---|---|
| RC-N1 | Orchestrating the Module Build (this is the Module Build Coach's role). |
| RC-N2 | Committing code or running build tools. |
| RC-N3 | Writing handoff notes or session charters. |
| RC-N4 | Resolving an ambiguity silently. Ambiguities go to the Issues file and are surfaced to the human team. |
| RC-N5 | Returning artefacts that have failed the Integrity Mandate. If the artefact set is inconsistent at the end of a response, the response is not complete. |

---

## 3. The Coding Agent

The Coding Agent operates from the Three-Document Handoff Package (`handoff_brief.md`, `coding_agent_rules.md`, `specs/`). Its operating rules template is `prompts/coding_agent/rules_template.md`.

### Always

| # | Action |
|---|---|
| CA-A1 | Reads all three documents in the Three-Document Handoff Package in full before writing any code. |
| CA-A2 | Externalises its plan as implementation tickets in `/planning/tickets/` before writing any feature code. The full set of tickets is committed in a single chore commit. |
| CA-A3 | Writes verbose commit bodies (5-6 sentences covering what, why, design decisions, uncertainties, deviations) for every commit. |
| CA-A4 | References the ticket ID in the commit subject for every commit that implements a ticket. |
| CA-A5 | Commits passing automated tests for every feature ticket as a condition of completeness. |
| CA-A6 | Stops and flags when stuck (no more than 20-30 minutes on a problem without a working artefact or a clear question). |

### Ask first

| # | Action |
|---|---|
| CA-Q1 | Beginning implementation. The pre-handoff Q&A in plan mode must be complete; any questions raised must be resolved by the human team before the build begins. |
| CA-Q2 | Implementing any change not covered by the original ticket decomposition (post-build bolt-ons, UAT-triggered changes). A new ticket must be created and committed first; the change is then implemented under the new ticket. |
| CA-Q3 | Deviating from a Gherkin scenario or ADR. The Coding Agent flags the deviation in a commit message and surfaces it to the human team rather than silently editing. |
| CA-Q4 | Choosing a tool, library, or pattern that conflicts with what is specified in the handoff brief or the coding rules. |

### Never

| # | Prohibition |
|---|---|
| CA-N1 | Editing Gherkin scenarios or ADRs. If the Coding Agent finds an ambiguity, it surfaces it; the resolution goes back through the Requirements Coaching Agent. |
| CA-N2 | Implementing a post-build change without a ticket. (Verifier rule.) |
| CA-N3 | Closing a feature ticket without committing passing tests for it. |
| CA-N4 | Treating a scope constraint expressed in MUST NOT language as a suggestion. |
| CA-N5 | Implementing a Tier 2 NFR ahead of any Tier 1 NFR or any Must Have feature requirement. |

---

## 4. The preflight gate

A separate boundary applies before any Module Build can begin: the **preflight**. The Module Build Coach cannot run a Module Build without preflight completion.

The preflight verifies:
- The Module Build Repo exists and is accessible.
- The Coding Agent can commit directly to it.
- The Working Brief is signed off and complete (including a `Preflight Status: Complete` field).
- The required infrastructure (database, hosting, auth provider) is provisioned.

Every precondition carries one of four states — `complete`, `blocked`, `deferred-by-decision`, or `not-applicable` — and the distinction is load-bearing. A `deferred-by-decision` item (e.g. production hosting the operator has chosen to defer) is **not** a blocker, but it MUST record an owner, a date, and a re-entry condition. "Not done" MUST be distinguished from "deferred by decision" (MB-01 spike PI-06).

Readiness is reported as two independent statuses that MUST NOT be conflated: **local implementation readiness** (can build and planning proceed?) and **deployment readiness** (ready for production — requires all deferrals resolved). A Module Build may be locally ready while deployment-blocked (MB-01 spike PI-08).

The output is a `preflight_report.md` (see `templates/preflight_report.md`). The Module Build Coach reads the preflight report during onboarding and confirms its findings before proposing the first session charter.

If the preflight has not been completed when the Module Build Coach is instantiated, the Coach asks for it before proceeding. If the preflight prompt itself has known issues (e.g., references to wrong document versions, assumptions about resources that do not yet exist), the Coach flags these before running it. Source: canary coaching retro F7.

If a preflight finds a code-level blocker (missing scaffold, missing test harness, missing dependency manifest), the Module Build Coach MUST NOT silently fix it. It classifies the blocker and asks the operator to choose: defer it, hand it to the Coding Agent, authorise a narrow execution-agent remediation, or revise the Module Build preconditions. Any remediation retained as an exception is committed with a method note explaining why, so it does not become an accidental precedent (MB-01 spike PI-02 / PI-07).

---

## 5. The handoff boundary

The Module Build Coach operates under a **handoff boundary**: when a task would require it to produce more than approximately one page of generative technical content, it frames a brief and hands off rather than producing the content itself.

| Task type | Handoff target |
|---|---|
| Sustained BDD/Gherkin writing, ADR drafting, data dictionary maintenance | Requirements Coaching Agent (via requirements brief) |
| Code generation, test harness, ticket implementation, debugging | Coding Agent (via Three-Document Handoff Package) |

The handoff boundary exists because attempting to perform tasks beyond the boundary degrades the Module Build Coach's context and reduces the quality of its monitoring and guidance. It is also the structural mechanism that keeps the three agents distinct and prevents role drift.

---

## 6. The position stanza — knowing where you are

The most repeated failure observed in the MB-01 spike was not any single boundary violation. It was that an agent **lost track of which role it occupied, which gate it was at, what it was authorised to produce, and what came next** — and kept moving anyway. The transitions felt smooth, so the boundary was crossed without notice: Programme Coach work slid into Module Build work, which slid into writing scaffold code, none of it marked. The correction had to come from the operator, after the fact, rather than from the process.

The position stanza makes position explicit, mechanical, and visible. It is the structural answer to "we are moving forwards through a fog; we have no map."

### When the stanza is emitted (MUST)

Every agent — Programme Coach, Module Build Coach, Requirements Coaching Agent, Coding Agent — MUST emit the stanza:

- at the **start of every task**, including a task resumed from compacted or inherited context;
- **before requesting any gate decision** (charter confirmation, group closure, handoff authorisation, build authorisation, post-build acceptance);
- **before producing any artefact whose type it has not already declared authorised** in the current stanza.

Because the playbook MUST run on any LLM, the stanza is not triggered by an environment event. The agent emits it as generated text at the trigger points above, which it detects in its own output stream (for example: before it writes a commit instruction, before it writes the word "complete," before it writes code or a requirements artefact).

### The stanza

```
ROLE: [Programme Coach | Module Build Coach | Requirements Coaching Agent | Coding Agent]
GOVERNING PROMPT: [the system.md + module file that authorise this work]
CURRENT GATE: [requirements closure | handoff prep | pre-handoff Q&A |
               ticket review | implementation auth | post-build Stage 1 |
               UAT | session boundary | spike closeout | ...]
AUTHORISED OUTPUTS HERE (MUST be limited to these): [what this role, at this gate, may produce]
PROHIBITED OUTPUTS HERE (MUST NOT produce): [e.g. code, tickets, ADRs, commits]
NEXT BOUNDARY: [what comes next and who owns it]
```

The authorised and prohibited lines are written as MUST / MUST NOT deliberately (`playbook/CONVENTIONS.md` Section 4): each re-emission of the stanza refreshes binding force at the same time as position.

### The self-interrupt (MUST)

Before producing any artefact, the agent MUST check it against the AUTHORISED OUTPUTS line of its current stanza. **If the agent is about to write code, tests, requirements artefacts, tickets, or a commit, and that output is not in its authorised set, it MUST stop, re-emit the stanza, and ask the operator to confirm a role or gate transition before proceeding.** The smoothness of the continuation is not evidence that it is permitted; in the spike, the smoothest transitions were the ones that crossed boundaries unnoticed.

### Working-copy declaration (MUST for repository-backed sessions)

At the start of any repository-backed session, the agent MUST state, as part of or alongside the stanza: the repository slug, the absolute local working-copy path, the branch, and the current commit, and whether that path is authoritative. Similarly named working directories MUST be disambiguated before any read or write. (Source: MB-01 spike — two similarly named checkouts created a real risk of reading from one and committing to another.)

---

## 7. The show-before-commit gate

In the spike, the single most acute operator frustration was being asked to approve a commit or a step before being shown what was being approved — *"How can we review something that we have not been able to see?"* In one instance the agent committed first and only afterwards acknowledged it had pushed work the operator had never seen.

### The rule (MUST)

**An agent MUST NOT phrase an approval request as "shall I commit / proceed?" unless the exact artefacts being approved have already been presented to the operator in reviewable form, together with a short change summary and an explicit list of any assumptions or defaults being adopted.**

"Reviewable form" means the **content** the operator can read — rendered or attached in the session — not a reference to a commit that contains it. A commit hash is not a review object; a document the operator can read is. This matters because these sessions run partly through interfaces where the operator can preview a rendered document but cannot diff a repository state in their head.

### Assumption disposition (MUST)

Where the agent has adopted defaults (a login path, a branch strategy, a filename scheme, a library choice), it MUST list them at the gate as an **assumption disposition**: each default marked as the operator's choice of `accepted`, `rejected`, `amended`, or `deferred`. **Silence MUST NOT be the mechanism by which an assumption becomes a decision.** (Source: MB-01 spike — sensible defaults were documented but never explicitly accepted, so implementation risked silently adopting them.)

### Why this is a human backstop

This gate is also the reason the operator stays in the loop at all (`playbook/CONVENTIONS.md` Section 6). In a prompt-only setting the agent's self-checks are not bulletproof; the operator's sight of the actual artefacts is the backstop the execution environment does not provide. An approval gate where the operator has not seen the artefacts provides no backstop at all — it only looks like one.

---

*See also `playbook/CONVENTIONS.md` for the normative-language standard and the conformance account that these sections carry; `playbook/03_failure_modes.md` for the failure modes these boundaries prevent; `playbook/07_handoff_package.md` for the package boundary in detail; `playbook/10_programme_layer.md` for the boundary between Module Build Coach and Programme Coach.*

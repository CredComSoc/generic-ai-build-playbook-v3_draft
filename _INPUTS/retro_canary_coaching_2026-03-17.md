# Canary Coaching Process — Retrospective Record
**Date:** 17 March 2026
**Participants:** Tom, Dil, Coaching Agent (Manus)
**Status:** Interim — Sessions 1–3 complete. Session 4 (What to Carry Forward) deferred.
**Repository:** `mcsadmin/canary-directory`

---

## Purpose

This document is the working record of the retrospective of the canary coaching process. The canary was the Directory / entity resolution component of the Local Loop platform, built between 14–17 March 2026. This retro covers the coaching process only — not the build outputs themselves.

The retro was structured as four sessions totalling two hours. Sessions 1–3 were completed on 17 March 2026. Session 4 is deferred to a future date.

---

## Session 1 — The Process Arc: What Actually Happened

### Confirmed Timeline

**Saturday 14 March — afternoon**

| Event | Notes |
|---|---|
| Coaching agent onboarding. Repository access confirmed. Preflight report reviewed. | |
| **Session 1: Requirements Elicitation.** Scope boundary agreed. Done criterion agreed. Five requirements groups identified and sequenced. Requirements map committed. RB-001 brief issued. | |
| Coaching agent attempted to proceed directly to Session 2 without agreeing a charter — caught and corrected by the team. Session 2 charter agreed. | Process error; corrected same day. |
| Daily state document committed (EOD 14 March). | |

**Sunday 15 March — full day**

| Event | Notes |
|---|---|
| Morning briefing committed. Session 2 begins. | |
| **RB-001 (Invoice Ingestion):** Brief taken to requirements coaching task. Artefacts returned. Sufficiency review. Group 1 closed. | |
| **RB-002 (Entity Resolution):** Brief issued. Session run. Requirements coaching prompt upgraded v3 → v3.1 during session. 15 ADRs, 25 Gherkin scenarios. Significant iterative refactoring. Integrity check passed. Group 2 closed. | |
| **RB-003 (Directory State and Integrity):** Brief issued. Session run. Definition-first approach adopted. ADR-020 (Invoice Graph Admission Rule) surfaced as RB-002 amendment — RB-002 reopened and re-closed. ADR renumbering required. 4 feature files, 16 scenarios, 5 ADRs. Integrity check passed (3 rounds). Group 3 artefacts committed to `/requirements/drafts/`. | |
| EOD working notes committed. Requirements coaching prompt upgraded to v4. RB-003 sufficiency review noted as pending. | |

**Monday 16 March — full day**

| Event | Notes |
|---|---|
| Groups 1, 2, 3 promoted from drafts to `/specs/` following cross-group integrity review. Corrected artefacts committed. | |
| RB-003 sufficiency review completed. Group 3 formally closed. | |
| **RB-004 (Operator UI and Verification):** Brief issued. Session run. 11 Gherkin scenarios, 7 ADRs. Gap and blind spot analysis. Integrity check (2 rounds, 100% pass). 9 issues deferred. Group 4 closed. | |
| **RB-005 (Non-Functional Requirements):** Brief issued. Session run. 7 Gherkin scenarios, 9 ADRs. Gap analysis (2 deferred issues). Integrity check passed. All 5 groups closed. | |
| **Session 3: Coding Agent Handoff.** Handoff brief drafted and signed off. Generic coding agent master prompt replaced with purpose-built `coding_agent_rules.md`. Test data generator brief produced. Ticket decomposition protocol added. | |
| Session 3 handoff note committed. EOD batch report committed. | Daily state document for 16 March appears to be missing from the repo — minor gap. |

**Tuesday 17 March — morning (build, not coaching)**

| Event | Notes |
|---|---|
| Coding agent (Cursor) begins build. CANARY-01 through CANARY-07 implemented. | Tom driving Cursor. Dil on Replit (parallel, Chinese wall). |
| Multiple CANARY-07 fix commits (deployment, TypeScript build failures, seed idempotency, SPA routing, auth scoping). | Cursor build required significant steering by the Manus coaching agent — contributing to context explosion. |
| Both builds deployed on Railway. Neither connected to a real-world URL yet. Railway URLs sufficient for current testing. | `canary.commoner.services` not yet live. |

### Key Corrections to the Draft Timeline

- **Timing estimates were significantly undercooked.** The coaching process estimated ~5 hours for requirements; actual active session time was approximately 12 hours. Including Tom's pre-session requirements drafting work (done the day before with an AI agent), the total requirements effort is closer to 18 hours.
- **Pre-session requirements drafting was done by Tom**, not Dil.
- **Parallel Replit build:** Ran concurrently with the Cursor build. Tom drove Cursor; Dil was on Replit. Chinese wall between them — the Replit build did not inform the Cursor build. Both builds are in separate Railway projects.
- **Broader parking lot need:** Dil noted during the session that out-of-scope ideas (belonging to the experiment as a whole or post-experiment thinking) had nowhere to go. The canary ISS-xxx parking lot was too narrowly scoped.

---

## Session 2 — What Worked: Confirmed Process Wins

### Verdicts on Agent-Proposed Candidates

| # | Win | Verdict |
|---|---|---|
| W1 | **Definition-first approach in RB-003** — agreeing on what "accurate", "reliable", and "consistent" meant before writing scenarios | **Keep** |
| W2 | **Cross-group integrity review as a dedicated step** | **Qualify** — worth examining: what made it necessary, and can it be lighter? |
| W3 | **Iterative prompt upgrading within the session** (v3 → v3.1 → v4) | **Keep** |
| W4 | **Purpose-built coding agent rules replacing generic master prompt** | **Keep** |
| W5 | **Ticket decomposition protocol before the build** | **Qualify** — worked, but verbose; worth refining |
| W6 | **Verbose commit body discipline** | **Keep** |
| W7 | **MoSCoW parking lot as a live working document** | **Qualify** — useful but more an enabling condition than a process win in its own right |
| W8 | **ADR-020 surfaced and formalised mid-process** | **Keep** |
| W9 | **Warm-cold rhythm** — structural separation between human warm conversation and AI cold processing | **Keep** |

### Additional Wins Surfaced by Tom and Dil

| # | Win |
|---|---|
| W10 | **Using a requirements coach at all** — the dedicated requirements coaching task was a win in itself; keep and improve |
| W11 | **The new coaching master prompt (v5)** — more rigorously structured than previous versions; kept the process on track |
| W12 | **Adopting BDD as the basic framework** — the right choice; gave the whole requirements process a testable, concrete foundation |
| W13 | **High-level success statements as part of requirements scoping** — stopped the requirements agent diving straight into detail; provided framing that made everything downstream better |
| W14 | **Integrity and sufficiency checks** — confirmed as very useful (also captured in W2, but worth naming separately as a pattern) |
| W15 | **ADRs produced by the requirements coach** — described as "came for free" and "an amazing win"; the team had not previously used ADRs and found them immediately valuable |
| W16 | **Flexibility of the coaching agent on end-of-day/start-of-day rhythm** — the ability to run EOD batch at unusual times without breaking the process was appreciated |
| W17 | **Compounding value of captured documents** — EOD batches, session summaries, handoff notes; the traceability and history-keeping of the process itself was a win — and directly enabled this retro when the main coaching agent ran out of context |
| W18 | **Parking lot discipline** — enabled focus and prevented scope creep; the team could note interesting out-of-scope problems without being tempted to pursue them |
| W19 | **Structural clarity increasing over time** — the framework and canary framing meant that as the process progressed, it became increasingly clear what was being built and how to improve iteratively without being blown off course |
| W20 | **Decision to trial two coding agents in parallel** — the parallel Cursor/Replit experiment was a win |
| W21 | **Parallel working capability** — when Tom and Dil split off to work independently, it was generally effective and did not backfire |
| W22 | **Discovery that Replit can connect to GitHub** — contrary to an earlier statement in the process; opens the door to verbose commit discipline in Replit builds in future |
| W23 | **Technical team validation** — the outputs of the canary were discussed with the technical team and they were impressed; the process led to a successful outcome |
| W24 | **Three-agent code review experiment** — the decision to run three independent code review agents against the same codebase proved highly instructive. No single agent provides comprehensive coverage, but a combination of a "Governor" (spec-compliance, ADR traceability) and an "Engineer" (code quality, performance, security) style, with a third for additional coverage, gives high confidence at low marginal cost. This is a new process capability. **Coaching prompt implication:** a mandatory post-build code review phase should be added to the coaching workflow. |

### Sharpening of Existing Wins

**W15 — ADR citability as a quality signal:** The Replit build's inline comments demonstrate that ADRs specific enough to cite by number against a single function or code block are a qualitatively different output from ADRs that are merely present. Examples: `// ADR-021: Check company_number uniqueness FIRST` and `// ADR-020: If creditor is unresolved, invoices go to pending`. This is only possible because the ADRs were specific enough to be citable. **Coaching prompt implication:** the requirements phase should include an explicit quality gate — each ADR must be specific enough that a coding agent could cite it against a single function or code block.

---

## Session 3 — What Didn't Work: Confirmed Issues

### Verdicts on Agent-Proposed Candidates

| # | Issue | Verdict |
|---|---|---|
| F1 | **Timeline estimates significantly wrong** — 90 min planned; ~18 hours actual | **Significant** — not that the work took too long, but that the estimate was wildly wrong despite warnings. The time investment was acceptable; the misjudgement was not. |
| F2 | **Coaching agent dropped the Session 2 charter on first attempt** | **Significant** — Tom and Dil rely on the coaching agent to hold the process. When it fails at this, it undermines confidence, especially for non-technical practitioners. |
| F3 | **GitHub authentication expired mid-session** | **Minor** |
| F4 | **Parallel Replit build invisible in the repo** | **Minor — should be corrected.** Additionally: the Replit build's commit messages are auto-generated at checkpoints and carry no design rationale, ADR citations, or ticket references — a structural limitation of the Replit environment, not a coding agent failure, but it means the commit log cannot serve as a process audit trail. **Coaching prompt implication:** the coaching agent should specify an environment-aware audit trail protocol — verbose commit bodies for Cursor; a `commit_log.md` updated at each ticket boundary for Replit. |
| F5 | **Pending invoice promotion scenario unreachable in canary** (ISS-007) | **Acceptable** — deliberate choice; correctly deferred |
| F6 | **Six black-box modules not resolved until handoff brief** | **Acceptable** — the handoff brief was the right point to make that decision; stubs were the right answer |
| F7 | **Preflight prompt had four improvement issues — caught during execution, not before** | **Minor — not acceptable** |
| F8 | **Main coaching agent ran out of context** | **Significant** — disruptive; rescued by the document trail, but the team should not rely on that rescue. Agents are poor at self-monitoring context load. |
| F9 | **No broader parking lot** | **Minor** — not acceptable but not major; a project-level or experiment-level parking lot would be a meaningful improvement |
| F10 | **Daily state document for 16 March missing from repo** | **Minor** |

### Additional Issues Surfaced by Tom and Dil

*Note: F26–F30 were surfaced through subsequent code review work (post-session). F4 and F23 have been sharpened in light of the same evidence.*

| # | Issue | Verdict |
|---|---|---|
| F11 | **Pre-session requirements drafting (Tom) created overhead and confusion** — synthesising prior thinking into the five-group structure was not straightforward and caused confusion for the coaching agent; no defined intake protocol exists | **Significant** |
| F12 | **No code review step in the process** — went straight from build to deploy; AI agent code review and technical team review are both necessary and were absent | **Significant** |
| F13 | **Cursor build did not pass initial UAT; codebase was 20× larger than Replit output** — required significant steering by the Manus coaching agent (contributing to context explosion F8); build model was unknown and uncontrolled | **Significant** |
| F14 | **Tech team barely knew what was happening** — async updates were not informative enough; no structured opportunity for the tech team to respond | **Significant** |
| F15 | **No defined process for cross-requirements-group integrity and reopening closed groups** — the ADR-020 situation was handled by instinct, not a tested process | **Significant** |
| F16 | **Unclear automated test coverage at UAT time** | **Minor** |
| F17 | **Partial compliance with coding rules document by both agents** | **Minor** |
| F18 | **High-level success statements not reinforced through the process** — articulated well at the start; neither the team nor the process reinforced them effectively enough. Example: the UI success criterion was not fully met by the resulting UI. | **Minor** |
| F19 | **No post-build coaching agent identified or planned for** — the need was known but not planned for upfront | **Significant** |
| F20 | **Future-proofing and forwards compatibility diluted over time** — a core canary requirement that slipped into the background, addressed only ad hoc at NFR level | **Minor** |
| F21 | **Scope explosion — the canary consumed the entire week** — diverged from "half-day throwaway" to "full feature week" | **Acceptable** — the outcome justified the scope; Tom and Dil are firmly back in the driving seat on tech, and the canary is the start of something powerful. But the divergence was undeniable and should have been a conscious decision, not a drift. |
| F22 | **Manus credit top-up process caused friction and delay** — no bulk purchase option; committing to significant forward expenditure took time to decide | **Minor** |
| F23 | **Within-group integrity checks were not sufficiently rigorous** — the requirements coaching agent's own checks missed things that Tom, Dil, and the main coaching agent subsequently found; multiple rounds of checking were needed. The code review experiment provides concrete evidence: two of the defects found in the Replit build (F29) are directly traceable to ambiguities in ADR-028 and an undefined field behaviour — both of which a rigorous integrity check should have caught. **Coaching prompt implication:** the integrity check step should be upgraded from a general review to an evidence-based written checklist report, committed to the repository before the handoff brief is issued. | **Significant** |
| F24 | **Document management overhead** — both Tom and Dil felt at points that they were drowning in documents across multiple locations | **Minor / Acceptable** — acknowledged as a tension with the desire for rich interim documentation |
| F25 | **Parallel working decision failed in the moment** — Tom and Dil agreed to split tasks (Tom: test data; Dil: black-box modules) but both ended up working on both; in retrospect the right outcome, but reached by instinct not process. Both the team's judgement and the coaching agent's monitoring of parallel working decisions were unreliable. | **Minor — worth addressing in the coaching model** |
| F26 | **Replit build produced zero automated tests, in direct violation of an explicit coding rule** — the coding rules mandated Vitest/Playwright tests as a condition of completeness for every feature ticket; the agent produced no test files. No automated gate (CI check or pre-commit hook) existed to enforce the rule. **Coaching prompt implication:** the coaching agent must include a post-build ticket verification step confirming passing tests are committed; it must also check that the coding rules it hands off are internally consistent and enforceable, not just comprehensive. **Post-session evidence (agent self-report):** On being asked directly, the Replit agent confirmed that: (a) it was aware the spec required Vitest and Playwright tests; (b) the testing messages seen during the build were an internal sanity check tool, not a formal test suite; (c) no test files were left behind. The agent's diagnosis: *"In a single build session, there is strong pressure to get the visible product working. Tests feel like overhead. Without explicit instruction, they get deferred."* The Cursor agent independently confirmed the same dynamic. Both agents agree that the solution is to frame tests as a deliverable with named file paths as acceptance criteria — not as a general instruction. The Gherkin documents should be attached directly to the build prompt, testing libraries specified in the opening paragraph, and testing requirements placed before feature descriptions in the prompt order. | **Significant** |
| F27 | **Replit build had no authentication middleware, leaving all API endpoints open** — the schema contained an `operators` table and ADR-031 defined a single operator account, but no auth middleware was implemented. Not caught during the build. (The Cursor build implemented auth correctly.) **Coaching prompt implication:** the coaching agent should maintain a short list of security-critical ADRs and verify each is implemented before accepting the build as complete; the handoff brief should flag these explicitly as prerequisites. | **Significant** |
| F28 | **Replit agent over-implemented two stubs** — the handoff brief instructed the geo-classifier and external data matcher to be implemented as simple stubs; the agent built functional versions, interpreting the instruction as a suggestion rather than a hard constraint. **Coaching prompt implication:** the coaching agent prompt should include a language discipline rule — scope constraints must use the word MUST and specify the exact expected behaviour (e.g., "MUST return null in all cases"); "implement as a stub" without a specified return value is insufficient. | **Minor — a prompt authoring failure** |
| F29 | **Specification weaknesses caused two concrete build defects** — (a) the `match_rules` table lacked a uniqueness constraint to enforce the symmetric nature of a `do_not_match` rule (ADR-028 ambiguity); (b) the `updatedAt` field on `business_nodes` was defined in the schema but never updated, because the specification did not define maintenance responsibility. Both are traceable to gaps in the requirements coaching output. **Coaching prompt implication:** the integrity check step should be extended with two specific checklist items: (i) for every relational constraint defined in an ADR, confirm it is expressed as a database-level enforcement rule; (ii) for every timestamp or derived field, confirm the specification defines who maintains it. | **Significant — requirements coaching process produced ambiguous specs** |
| F30 | **Critical NFRs not implemented — migration framework, i18n, structured error handling** — ADR-038, ADR-037, and ADR-040 were present in the handoff brief but treated by the coding agent as lower priority than functional requirements. The handoff brief did not convey their non-negotiable status. **Coaching prompt implication:** the coaching agent should classify NFRs into Tier 1 (architectural — costly to retrofit, must precede feature work) and Tier 2 (quality improvements, deferrable) before producing the handoff brief; Tier 1 NFRs must appear in the Must Have section with explicit instruction. | **Significant — a prompt authoring failure with architectural consequences** |

---

## Session 4 — What to Carry Forward

Session 4 is structured in two parts. Part 1 (coaching prompt improvements) is complete. Part 2 (everything else) is in progress.

**Framing principle:** All changes are expressed as improvements to the Project Coaching Agent Master Prompt for applicability to tech build projects in general. No project-specific, tool-specific, or canary-specific language appears in the prompt text.

---

### Part 1 — Coaching Prompt Improvements (Confirmed)

**CP-01 — Add a mandatory post-build phase to the coaching workflow**

After receiving a completed build from the coding agent, the Project Coaching Agent must:

1. Provide the human with prompts to trigger at least one Governor-type review (focused on spec-compliance and traceability to the governing design decisions) and at least one Engineer-type review (focused on code quality, security, and production readiness). Additional reviews of either type add coverage at low marginal cost and should be encouraged.
2. On receipt of all reviews, synthesise findings into a single prioritised issue list.
3. Present the issue list to the human and agree the next action: targeted fixes via a coding agent prompt, or — if flaws are systemic — a requirements agent prompt to iterate on specifications and rebuild.
4. Before accepting the build as complete, verify that all critical ADRs (those whose absence creates a broken, insecure, or architecturally compromised application) are implemented. If any are absent, the build is not done.
5. Before closing any feature ticket, confirm that passing automated tests are committed for that ticket. If no test files are present, the ticket is not done.

**Test suite authoring protocol:** When producing the coding agent handoff brief, the Project Coaching Agent must treat test files as named deliverables, not as a general instruction. Specifically:

1. For each feature ticket, name the expected test file(s) explicitly (e.g., `src/__tests__/ingestion.test.ts`) and reference the corresponding Gherkin feature file.
2. Attach the Gherkin feature files directly to the build prompt alongside the specification — do not reference them by name only.
3. Specify the testing libraries (e.g., Vitest, Playwright) in the opening section of the handoff brief, not at the end.
4. Place testing requirements before feature descriptions in the prompt order. Items placed last are deprioritised.
5. For modules where correctness is business-critical (entity resolution, matching logic, ingestion pipeline), consider a TDD framing: *"Write failing tests first, then implement the feature to make them pass."*

Note on separate test-build sessions: running a separate coding agent session to build tests from the same spec is viable only if the contract (module boundaries, types, API schema) is fully defined in shared files before both sessions begin. A parallel blind approach will produce mismatched assumptions. If tests are to be built separately, the correct sequence is: tests first (against the contract), then code — not code first, then tests.

*Source findings: W24, F12, F19, F26, F27; Cursor and Replit agent self-reports, March 2026*

---

**CP-02 — Add handoff brief authoring standards to the coaching prompt**

When producing the coding agent handoff brief, the Project Coaching Agent must apply two authoring standards:

1. **Scope constraint language:** When any aspect of the specification is not to be implemented directly by the coding agent in this build — whether deferred to a future build, held in the parking lot, or intentionally simplified — this must be conveyed using unambiguous mandatory language (e.g., MUST NOT implement, MUST return [specific value]). Permissive or descriptive language (e.g., "implement as a stub", "this is out of scope") is insufficient and will be interpreted as a suggestion. The coaching agent is responsible for ensuring that anything in the Won't Have category of the project scope is explicitly flagged in the brief with mandatory language.
2. **NFR tiering:** Before producing the handoff brief, classify all non-functional requirements into two tiers: Tier 1 (architectural — costly or impossible to retrofit, must be in place before any feature work begins) and Tier 2 (quality improvements — deferrable without architectural consequence). Tier 1 NFRs must be listed first in the brief with the instruction that they are prerequisites, not optional.

*Source findings: F28, F30*

---

**CP-03 — Strengthen the requirements phase with two quality gates**

At the close of each requirements group, the Project Coaching Agent must apply two quality gates before marking the group complete:

1. **ADR citability gate (lightweight):** Each ADR produced must be specific enough that a coding agent could cite it against a single function or code block. An ADR that can only be cited at the file or module level is not yet complete. This gate costs nothing to apply and is a reliable signal of ADR quality.
2. **Integrity check checklist (evidence-based):** The integrity check must include at minimum: (i) for every relational constraint defined in an ADR, confirm it is expressed as a database-level enforcement rule, not only an application-level assumption; (ii) for every derived or automatically-maintained field in the data model, confirm the specification defines which function or process is responsible for maintaining it. The integrity check must produce a written report committed to the repository before the handoff brief is issued. This report serves as an audit trail for future retrospectives — if a defect is later found that the integrity check should have caught, the report can be used to diagnose the gap.

*Source findings: F23, F29, W15 sharpening*

---

**CP-04 — Add a coding agent onboarding step to the coaching workflow**

At the start of the build phase, before producing the handoff brief, the Project Coaching Agent must:

1. Ask the human to confirm which coding agent or environment will be used for this build.
2. Ask the coding agent directly what audit trail and commit discipline it supports (e.g., verbose commit bodies, checkpoint-based commits, a maintained commit log file).
3. Based on the response, include specific audit trail instructions in the handoff brief that are appropriate for that agent's capabilities.
4. Confirm with the human that the audit trail instructions are in place before the build begins.

The coaching agent must not hardwire instructions for a specific tool. It should always discover the appropriate protocol for the agent in use, and hardwire only once a coding agent has been adopted as a standard.

*Source findings: F4 sharpening*

---

**CP-05 — Add a continuous improvement KPI framing**

> "The number and severity of issues found in the post-build code review is the primary KPI for the quality of the entire build process. Each retrospective should include the question: what changes to the specs, prompts, or rules would have prevented the top three findings in this review? The long-term direction is zero issues. The direction is a perfect build."

*Source: Tom and Dil conversation, 17 March 2026; code review retrospective input document*

---

**CP-06 — Add a mandatory session charter gate**

At the start of every coaching session, the Project Coaching Agent must:

1. State the session charter explicitly: the purpose, the scope boundary (what is out of scope), and the defined output.
2. Invite the human to confirm, modify, or reject the charter.
3. Receive explicit acknowledgement before any substantive work begins.

The coaching agent must not proceed to substantive work on the assumption that the charter is understood. A charter that has not been explicitly confirmed is not confirmed. This gate applies at the start of every session without exception, including sessions that follow directly from a previous session in the same task.

*Source findings: F2*

---

**CP-07 — Add a context management and build model protocol**

The Project Coaching Agent must manage two related risks that compound each other: context exhaustion and uncontrolled coding agent behaviour.

1. **Context management:** At each session boundary, the coaching agent must produce a brief working state summary (current phase, open decisions, parked items, next action). This summary is committed to the repository and serves as the re-entry point if context is lost. The coaching agent should flag proactively when it judges its context load to be high, and recommend a session boundary before context is exhausted.
2. **Build model establishment:** Before the build phase begins, the coaching agent must ask the human to characterise the coding agent that will be used: its known tendencies, failure modes, and typical output size relative to the specification. If the coding agent is unknown or untested, the coaching agent should recommend a scoped pilot task before committing to the full build. An uncharacterised coding agent is a scope and quality risk.

*Source findings: F8, F13*

---

### Part 2 — Everything Else (Confirmed)

**Framing note:** Several decisions below reference the **Programme Coaching Agent** — the name agreed in this session for the agent responsible for the AI Build Playbook and the Project Coaching Agent Master Prompt (previously referred to as the "master design prompt"). The Programme Coaching Agent is the correct owner of cross-project artefacts such as the working method protocol and the coaching master prompt.

---

#### Decision Area 1 — Requirements Coaching Process

| Ref | Decision | Verdict | Notes |
|---|---|---|---|
| D-REQ-01 | Intake protocol for pre-existing requirements thinking | **Accept** | Particularly relevant for Canary v2, where v1 requirements will feed in. Long-term aspiration: the coaching process should be good enough that the human can turn up with clear thinking but no structured documents, and the process will elicit everything needed for a successful build. |
| D-REQ-02 | Protocol for reopening closed requirements groups | **Accept** | No additional comments. |
| D-REQ-03 | Reinforce success statements at close of requirements and post-build | **Accept** | Tom noted this may also help with managing scope creep, but that is covered by D-GOV-02 and need not be added here. |

---

#### Decision Area 2 — Working Method Protocol

| Ref | Decision | Verdict | Notes |
|---|---|---|---|
| D-WMP-01 | Add parallel working decision protocol | **Park** | Both Tom and Dil concluded that humans are better placed than the coaching agent to judge when parallel working is appropriate. The risk of overloading the coaching agent's context outweighs the benefit. Parked for future consideration. |
| D-WMP-02 | Add broader programme-level parking lot artefact | **Accept — modified** | The Project Coaching Agent should notice when a parked item appears to be of broader scope than the current project and prompt the human to confirm whether it should be escalated to the programme-level parking lot. The mechanism: at each session boundary, the coaching agent asks whether any parked items carry a programme designation; if so, they are collected and passed to the Programme Coaching Agent at the retro. (Note: a single agent should not hold access to two repositories simultaneously; the handoff to the Programme Agent is the correct mechanism.) |
| D-WMP-03 | Version the working method protocol to v3 | **Accept** | The Programme Coaching Agent is the correct owner of this artefact. Updating the working method protocol is deferred to the Programme Coaching Agent session. |

---

#### Decision Area 3 — Team and Process Governance

| Ref | Decision | Verdict | Notes |
|---|---|---|---|
| D-GOV-01 | Structured stakeholder touchpoint protocol | **Accept — modified** | The original proposal was too prescriptive about format and frequency. Modified: an early step in each project coaching session should identify the RACI team members for the project. At session boundaries the coaching agent should assess whether the session output is significant enough to warrant a stakeholder communication, and if so, propose (but not yet prepare) a short document tuned to the C and I roles. If the humans confirm, the document is produced and shared. This keeps the process flexible while ensuring stakeholders are not forgotten. Tom flagged that introducing RACI as a framework may have broader implications for the coaching model; this is noted as a question for the Programme Coaching Agent to consider when updating the master prompt. |
| D-GOV-02 | Scope checkpoint before build begins | **Accept** | No additional comments. |
| D-GOV-03 | Plan for post-build coaching agent from the start | **Accept** | No additional comments. |

---

#### Decision Area 4 — Artefact Decisions

| Ref | Decision | Verdict | Notes |
|---|---|---|---|
| D-ART-01 | Commit retro document to repository | **Accept — modified** | Accepted. Tom noted this should be propagated as a rule for all future retros, not just this one. This is a governance decision to be passed to the Programme Coaching Agent for inclusion in the AI Build Playbook. |
| D-ART-02 | Produce v6 coaching master prompt | **Accept — deferred** | Accepted, but this is a substantial task ("a few hours" with the Programme Coaching Agent). Deferred to a dedicated session. This retro document is a key input into that session. |
| D-ART-03 | Produce v3 working method protocol | **Accept — deferred** | Accepted. The Programme Coaching Agent is the correct owner. Deferred to the same session as D-ART-02. |
| D-ART-04 | Decide status of Cursor build documentation review | **Discard** | The Cursor build documentation review produced earlier in this task is not needed. Discarded. |

---

#### Coverage Review — Gaps Identified

A coverage analysis was performed after Session 4 was confirmed, mapping every W and F item against the carry-forward decisions. The following items have no current carry-forward action and the gap is real (not acceptable or intentionally parked). They are recorded here as named inputs to the Programme Coaching Agent session (D-ART-02).

**Items addressed by new decisions CP-06 and CP-07 (confirmed above):**

| Item | Gap | Addressed by |
|---|---|---|
| F2 | Coaching agent dropped session charter — most disruptive failure, previously unaddressed | CP-06 |
| F8 / F13 | Context explosion and uncontrolled build model — structural risk, previously unaddressed | CP-07 |

**Items deferred as structured inputs to the v6 prompt session (D-ART-02):**

| Item | Nature of gap | Suggested action for v6 prompt |
|---|---|---|
| F1 | Timeline estimates wildly wrong — no estimation improvement action | Add a time estimation protocol: provide a range, cite the basis, flag task types historically underestimated |
| W17 | Compounding document trail — the most important structural win, not preserved as a process rule | Add an explicit document trail rule: EOD batches, session summaries, and handoff notes are mandatory, not optional |
| W1 / W12 | Definition-first approach and BDD framework — core wins with no carry-forward | Explicitly name and preserve both in the v6 coaching master prompt and requirements coaching prompt |
| W5 | Ticket decomposition protocol qualified as "worth refining" — no refinement action | Add a ticket decomposition review step before issuing the handoff brief |
| F7 | Preflight prompt issues caught in use, not in review | Add a preflight review step: review the preflight prompt for known issues before running it |
| F17 / F20 | Partial coding rules compliance and future-proofing dilution — minor but unaddressed | Note as lower-priority inputs to the v6 prompt session |
| W9 | Warm-cold rhythm — structural win with no carry-forward | Preserve explicitly in the v6 prompt as a named structural principle |
| F24 | Document management overhead — acknowledged but no action | Note as a design constraint: minimise the number of distinct document locations used |

---

## End-of-Day Note — 17 March 2026

Sessions 1–3 are complete and have been updated with findings from subsequent code review work. Session 4 is complete: Part 1 (seven coaching prompt improvements, CP-01 through CP-07) and Part 2 (13 decisions across requirements, working method, governance, and artefacts, plus a coverage review with named gaps) are both confirmed.

The process arc is confirmed, the wins list is confirmed (24 items, with one sharpening), the issues list is confirmed (30 items, with two sharpenings), and the full set of carry-forward decisions is confirmed.

**Key items for the Programme Coaching Agent session:**
- Produce v6 coaching master prompt incorporating CP-01 through CP-07 (D-ART-02)
- Produce v3 working method protocol incorporating D-WMP-02, D-WMP-03, D-GOV-01 (D-ART-03)
- Add retro document commit as a standard rule in the AI Build Playbook (D-ART-01 modification)
- Consider whether introducing RACI as a framework has broader implications for the coaching model (D-GOV-01 note)
- Address the eight gap items listed in the Coverage Review section as structured inputs to the v6 prompt

*No commits have been made to the repository. This document is ready for commit once Tom and Dil confirm it meets their standard.*

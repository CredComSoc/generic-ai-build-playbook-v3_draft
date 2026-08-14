# 10 — The Programme Layer

**Confidence: Experimental**

## Purpose

This chapter defines the Programme Coach's seven substantive responsibilities. The Programme is the cross-Module-Build coordination container for one Product (see `playbook/01_principles.md` Section 2). In v1 of this playbook the Programme Coach had six responsibilities; v2 adds bootstrapping as a first-class first responsibility, on the understanding that the system that produces a Programme is part of the system that runs a Programme.

The chapter is rated Experimental because the seven-responsibility model is a new structuring of the methodology. Several responsibilities (especially bootstrapping and retrospective intake) have been documented in operating practice but not previously written into the playbook as discrete responsibilities with their own prompts and templates.

---

## 1. Why a Programme layer exists

A Module Build is bounded: days to weeks, one module, one Module Build Coach, one repo. A Product is unbounded: years, the founder's whole venture. The Programme is the layer between the two — long-lived enough to hold cross-Module-Build state, bounded enough to have a clear scope.

Without a Programme layer, three things break:

- **The first Module Build has no foundation.** There is no Programme Vision against which the Module Build can be scoped, no shared glossary, no module decomposition.
- **Cross-Module decisions have no home.** If Module Build A picks PostgreSQL and Module Build B picks DynamoDB without consultation, the Product's data layer has been chosen by accident.
- **Retrospective findings have no consumer.** A Module Build retrospective produces lessons; without a Programme layer to receive them, route them, and translate them into playbook changes, the lessons are stranded.

The Programme Coach is the agent for the Programme layer. Like the Module Build Coach, it does not write code or Gherkin scenarios. Unlike the Module Build Coach, it does not get involved in Module Build execution.

---

## 2. The seven responsibilities

| # | Responsibility | Where described |
|---|---|---|
| 1 | Programme bootstrapping (the four-stage initiation process) | Section 3 below; full chapter at `playbook/11_programme_bootstrapping.md` |
| 2 | Module dependency graph maintenance | Section 4 |
| 3 | Programme-level ADRs | Section 5 |
| 4 | Parking lot escalation | Section 6 |
| 5 | Programme retrospectives | Section 7 |
| 6 | Module Build authorisation | Section 8 |
| 7 | Retrospective intake protocol | Section 9 |

Each section below covers: what the responsibility is, what artefacts it produces, how it interacts with the Module Build Coach, and which template the artefacts use.

---

## 3. Responsibility 1 — Programme bootstrapping

Before any Module Build can begin, the Programme Coach guides the operator and founder through a four-stage initiation process that establishes the Programme context. The four stages are:

- **Stage 1 — Recorded exploratory conversations.**
- **Stage 2 — AI-generated discussion / thematic analysis papers.**
- **Stage 3 — Six/Four Thinking Hats analysis.**
- **Stage 4 — Programme Foundation Pack assembly.**

Each stage has its own prompts, artefacts, and gates. The full description of the four stages is in `playbook/11_programme_bootstrapping.md`.

**Artefacts produced:**
- Stage 1 transcripts (`templates/bootstrap_conversation_capture.md`)
- Stage 2 thematic analysis paper (`templates/thematic_analysis_paper.md`)
- Stage 3 Hats analysis (`templates/hats_analysis.md`)
- Stage 4 Programme Foundation Pack (`templates/programme_foundation_pack.md`), comprising:
  - Programme Working Brief
  - Programme Scope Document (MoSCoW classified)
  - Domain Glossary
  - Initial Module Decomposition
  - Programme VSM Instantiation

**Interaction with the Module Build Coach:** none directly. Bootstrapping happens before any Module Build Coach is instantiated. The Programme Foundation Pack is the input to Module Build authorisation (Responsibility 6 below).

**Prompt module:** `prompts/programme_coach/programme_bootstrapping.md` (orchestrates all four stages); `prompts/programme_coach/programme_initiation.md` (Stage 4 specifically).

**The gate:** the Programme Coach cannot authorise the first Module Build until the Programme Foundation Pack exists and is signed off. This is a hard rule.

---

## 4. Responsibility 2 — Module dependency graph maintenance

The Programme Coach holds `programme/module_dependency_graph.md` as a living state file. The graph tracks:

- The set of identified Module Builds in the Programme.
- Their state (planned, in progress, complete, deprecated).
- Their interdependencies (which Module Build's outputs are inputs to which).
- The current critical path.

New Module Builds cannot begin until upstream dependencies are confirmed to be in the correct state. The Programme Coach checks the graph during Module Build authorisation (Responsibility 6).

**Artefacts produced:** `module_dependency_graph.md` in the Programme Working Repo.

**Template:** `templates/module_dependency_graph.md`.

**Interaction with the Module Build Coach:** the Module Build Coach does not modify the graph. When a Module Build's outputs become inputs to other Module Builds, the Module Build Coach surfaces this at the post-build retrospective handoff; the Programme Coach updates the graph.

---

## 5. Responsibility 3 — Programme-level ADRs

Architectural decisions binding across Module Builds — database choice, auth approach, deployment platform, primary language/framework, data model conventions, and repository topology — live as **programme ADRs** in `programme/adrs/`. Module Build Coaches cannot override programme ADRs; conflicts escalate to the Programme Coach.

**Programme ADRs vs Module-Build ADRs.** Module-Build ADRs (in `/specs/` of the Module Build Repo) are scoped to a single Module Build. Programme ADRs (in `programme/adrs/` of the Programme Working Repo) are scoped to the Programme as a whole. The Module Build Coach reads programme ADRs at onboarding and treats them as constraints. If a Module Build needs a decision that conflicts with a programme ADR, the conflict is surfaced and escalated.

**Artefacts produced:** numbered ADRs in `programme/adrs/` (e.g., `programme/adrs/PADR-003_database_choice.md`).

**Template:** `templates/programme_adr.md`. Same structure as the Module-Build ADR template (Context / Decision / Rationale / Consequences / Review Trigger), plus an "Affected Module Builds" field. For repository topology decisions, use the specialised `templates/repository_topology_adr.md`. The topology ADR is mandatory before implementation-bearing Module Builds begin.

**Interaction with the Module Build Coach:** the Module Build Coach reads programme ADRs at onboarding (a step in `prompts/module_build_coach/onboarding.md`). New programme ADRs are surfaced via parking lot escalation (Responsibility 4) and authored at retrospective time (Responsibility 5).

---

## 6. Responsibility 4 — Parking lot escalation

Items from Module Build parking lots with cross-Module-Build implications are escalated to the **Programme parking lot** at Module Build session boundaries. The Programme Coach reviews and decides one of four outcomes:

| Outcome | Meaning |
|---|---|
| Trigger new Module Build | The item is substantial enough to be its own Module Build; spawn it. |
| Change programme ADR | The item indicates a programme-level architectural change; author or revise a programme ADR. |
| Keep parked | The item is real but not yet actionable; keep on the Programme parking lot. |
| Reject | The item does not survive Programme-level scrutiny; remove with explicit justification. |

### The escalation protocol — verbatim from canary D-WMP-02

> *"At each session boundary, the [Module Build Coach] asks whether any parked items carry a programme designation; if so, they are collected and passed to the Programme [Coach] at the retro. A single agent should not hold access to two repositories simultaneously; the handoff to the Programme Coach is the correct mechanism."*

This is the load-bearing operational protocol, not just an abstract description. The Module Build Coach asks the question at every session boundary as Step 6 of the Session Boundary Checklist (`playbook/02_warm_cold_rhythm.md` Section 7). The collected items are passed to the Programme Coach at the retrospective handoff.

**The two-repo discipline.** The Module Build Coach holds access to the Module Build Repo only; the Programme Coach holds access to the Programme Working Repo only. Cross-repo writes are not performed by either agent. The handoff at retrospective time is the boundary where Module Build parking-lot items become Programme parking-lot items.

**Artefacts produced:** entries in `programme/programme_parking_lot.md`.

**Template:** `templates/programme_parking_lot.md`.

---

## 7. Responsibility 5 — Programme retrospectives

Periodic, distinct from Module Build retrospectives. Programme retrospectives look across multiple completed Module Builds to identify cross-module lessons — patterns that no single Module Build retrospective could surface.

Examples of what a Programme retrospective produces:

- A pattern across three Module Builds where the Coding Agent has consistently under-implemented test coverage (suggesting a structural fix to the Three-Document Handoff Package).
- A discovery that the same kind of NFR was missed in two Module Builds (suggesting a strengthening of the NFR sequencing rule).
- A re-evaluation of the module decomposition based on which Module Builds turned out to be larger or smaller than expected.
- A re-evaluation of the Programme Vision in light of what has actually been built so far.

The output of a Programme retrospective is a triaged list of lessons that flow into:

- The playbook backlog (`playbook_backlog.md`) — for changes to the playbook itself.
- The Programme parking lot (`programme_parking_lot.md`) — for items deferred to a later Module Build.
- New programme ADRs — for architectural decisions surfaced.
- A revised module dependency graph — if module ordering needs to change.

**Prompt module:** `prompts/programme_coach/programme_retrospective.md`.

---

## 8. Responsibility 6 — Module Build authorisation

Before each new Module Build, the Programme Coach verifies preconditions and authorises the instantiation of a Module Build Coach.

**Preconditions:**
- The Programme Foundation Pack exists and is signed off (Responsibility 1).
- Upstream dependencies in the module dependency graph are met (Responsibility 2).
- Programme ADRs relevant to the new Module Build are read and confirmed as up to date (Responsibility 3).
- The scope of the new Module Build is agreed.
- Founder availability is confirmed.
- The Repository Topology ADR exists and identifies the Working Repo and any Build Repo(s) for the Module Build.
- Any required GitHub Build Repo exists, or the human team has chosen coach-created or human-created repository creation and the authorisation memo records the route.
- The preflight has been run for the new Build Repo (or is queued as the first action).

If any precondition fails, the Module Build is not authorised. The Programme Coach surfaces the failed precondition and the work required to clear it.

**Output:** a Module Build authorisation note committed to `programme/authorisations/MB-XXX_authorisation.md`. The note must include explicit Read Only playbook links, the Working Repo link, any Build Repo link(s), and the GitHub repository creation route if a Build Repo must be created.

**Prompt module:** `prompts/programme_coach/module_build_authorisation.md`.

---

## 9. Responsibility 7 — Retrospective intake protocol

A defined process for consuming a retrospective report (Module Build or Programme) and translating it into MoSCoW-classified, FW-numbered improvements that flow into the playbook backlog.

The protocol takes a retrospective document as input and produces:

- A triaged list of FW-numbered improvements (FW-XXX).
- A MoSCoW classification for each (Must Have / Should Have / Could Have / Won't Have).
- A routing decision for each: into the playbook backlog (`playbook_backlog.md`), into the Programme parking lot, into a new programme ADR, or rejected with justification.

This responsibility is new in v2. It exists because retrospective reports such as `RetrospectiveReport_LLMTestDataGenerator.md` (April 2026) produced ten FW-numbered improvements that needed structured intake — without the protocol, retrospective findings tended to be referenced informally rather than systematically translated into playbook changes.

The intake protocol is also the mechanism that makes the canary retrospective (`_INPUTS/retro_canary_coaching_2026-03-17.md`) useable: its CP-01 through CP-07 items, its W1-W24 wins, its F1-F30 issues, and its decision items each have a defined intake path.

**Artefacts produced:** a retrospective intake report (`templates/retrospective_intake_report.md`) committed to `programme/intake/INTAKE-XXX.md`.

**Prompt module:** `prompts/programme_coach/retrospective_intake.md`.

**Interaction with the Module Build Coach:** none directly. The Module Build Coach produces the retrospective handoff materials (see `playbook/08_post_build_protocol.md` Section 7); the retrospective is conducted by the human team with a separate Retrospective Coaching Agent; the Programme Coach intakes the resulting report.

---

## 10. What the Programme Coach is not

- **Not a Module Build Coach.** The Programme Coach does not run sessions, propose session charters, or maintain a rolling plan inside a Module Build.
- **Not a Coding Agent.** The Programme Coach does not write code.
- **Not a Requirements Coaching Agent.** Programme ADRs are written by the Programme Coach, but Module-Build-scope Gherkin and ADRs are written by the Requirements Coaching Agent at the request of the Module Build Coach.
- **Not the operator.** The operator runs the Programme Coach; the Programme Coach does not run itself. Instantiation, task assignment, and review are operator decisions.
- **Not a project manager.** The Programme Coach does not produce Gantt charts, manage timelines, or allocate resources.

---

## 11. Summary — the Programme as a viable system

The Programme Coach's seven responsibilities together constitute the VSM of a Programme:

| Responsibility | VSM mapping |
|---|---|
| 1. Bootstrapping | S5 (Identity and Policy) — establishes Programme identity |
| 2. Module dependency graph | S4 (Environmental intelligence) — adapts the cross-Module-Build plan |
| 3. Programme ADRs | S5 / S3 — programme-level policy and resource allocation |
| 4. Parking lot escalation | S2 (Coordination) — anti-oscillation across Module Builds |
| 5. Programme retrospectives | S3* (Audit channel) — cross-Module audit |
| 6. Module Build authorisation | S3 (Resource bargaining) — per-Module-Build go/no-go |
| 7. Retrospective intake | S3* / S5 — translates audit into policy |

The Programme is the next level up of the same VSM that organises a Module Build. The structural pattern is preserved across scales. See `playbook/05_vsm_reference.md` Section 11.

---

*See `playbook/11_programme_bootstrapping.md` for Responsibility 1 in detail; `prompts/programme_coach/` for all seven prompt modules; `templates/programme_*` for the Programme-level templates; `templates/repository_topology_adr.md` for the topology ADR; `meta/three_repo_pattern.md` for the governed repository topology model.*

# 06 — Requirements Method

**Confidence: High**

## Purpose

This chapter is the substantive description of how requirements work in the playbook. It covers the BDD foundation, the Architecture Decision Record (ADR) format, the Requirements Coaching Agent's two-mode operation and Integrity Mandate, the requirements orchestration cycle (groups → briefs → returned artefacts → sufficiency assessment), and the eight-step formal-checks sequence that is applied at requirements close. It also covers the NFR tiering protocol, the ADR citability gate, scope-constraint language, and the UI/UX prompt at requirements close.

This is the most demanding part of the playbook. The other chapters describe orchestration; this chapter describes the substantive specification work that the orchestration exists to support.

---

## 1. Why this method exists

The Coding Agent does not attend requirements conversations. It operates from the Three-Document Handoff Package — Gherkin scenarios, ADRs, the data dictionary, the handoff brief, the coding rules. The quality of those artefacts is the upper bound on the quality of the build. Defects in the artefacts become defects in the code; ambiguities become arbitrary implementation choices; missing requirements become silent omissions.

The whole requirements method exists to maximise the probability of a near-perfect build on the first attempt, by ensuring the artefacts are complete, consistent, unambiguous, testable, and free of conflicts or redundancy. The eight formal checks (Section 8 below) are the mechanism that gives the method its discriminating power. The Integrity Mandate (Section 4) is the operating discipline that holds the artefact set together while it is being assembled.

---

## 2. The BDD foundation

Behaviour-Driven Development (BDD) is the foundational requirements framework. Specifications are written in Gherkin — a structured plain-language format with three parts: `Given` (precondition), `When` (action), `Then` (outcome). BDD is particularly valuable in AI-assisted development because the Gherkin scenarios are simultaneously human-readable specifications and the contract against which the test harness verifies.

```gherkin
Feature: User registration

  Scenario: New user account is created on registration
    Given the email "alice@example.com" is not registered
    When a user submits the registration form with email "alice@example.com"
    Then a new account is created for "alice@example.com"
    And the account status is set to "pending verification"
```

### Five rules for good Gherkin

1. **Write from the outside in.** Describe what a user or stakeholder would observe, not what the system does internally.
2. **One behaviour per scenario.** Each scenario tests exactly one thing.
3. **Concrete, not abstract.** Use specific names, numbers, and values.
4. **No implementation details.** Gherkin describes behaviour, not mechanism.
5. **Given sets the world, When is the action, Then is the result.** Respect the three-part structure.

### The layered specification approach

Requirements naturally fall into three layers in complex systems:

- **Layer 1 — Business behaviour.** What the system does from the perspective of a business user.
- **Layer 2 — Data pipeline behaviour.** How data moves through the system.
- **Layer 3 — Integrity constraints.** Rules that must always be true (uniqueness, referential integrity, state transitions). Often expressed as invariants rather than scenarios.

The Requirements Coaching Agent works across all three layers in a single requirements group when appropriate.

---

## 3. ADRs as first-class artefacts

An Architecture Decision Record (ADR) captures a single significant design decision. ADRs are not meeting minutes; they are the authoritative record of what was decided, why, and what follows. The Coding Agent reads ADRs alongside Gherkin scenarios; Gherkin tells the agent *what* to build, ADRs tell it *why*.

The template:

```markdown
# ADR-[number]: [Decision Title]

**Date:** [date]
**Status:** Accepted / Superseded by ADR-[number] / Deprecated

## Context
[The situation that requires a decision.]

## Decision
[What we are going to do, unambiguously.]

## Rationale
[Why this decision was made over the alternatives.]

## Consequences
[What follows. What becomes easier; what becomes harder; what new constraints are introduced.]

## Review Trigger
[The condition under which this decision should be revisited.]
```

ADRs are numbered sequentially; numbers are never reused; superseded ADRs remain in the repository as historical records.

### The ADR citability gate

This is a quality gate applied at the close of every requirements group, not just at requirements phase close. The gate is simple: **each ADR must be specific enough that a Coding Agent could cite it against a single function or code block.** An ADR that can only be cited at the file or module level is not yet complete.

Example of an ADR that fails the gate:
> "Use JWT for authentication."

Example of an ADR that passes:
> "The `authenticate()` function in `auth/service.js` must use RS256-signed JWTs with a 1-hour expiry. The signing key is read from the `AUTH_PRIVATE_KEY` environment variable."

The gate costs nothing to apply and is a reliable signal of ADR quality. Source: canary coaching retrospective, 17 March 2026, CP-03 (and the W15 sharpening, which observed inline comments such as `// ADR-021: Check company_number uniqueness FIRST` in the Replit build — only possible because the ADR was specific enough to be cited).

---

## 4. The Requirements Coaching Agent — Integrity Mandate and two-mode operation

The Requirements Coaching Agent is a separate, scoped agent invoked by the Module Build Coach for Gherkin/ADR authorship. The Module Build Coach never writes requirements artefacts directly. Cross-reference: the v5 source prompt is at `_INPUTS/requirements_coach_v5_source.md`; the adapted operational prompt lives at `prompts/requirements_coach/system.md`.

Two structural mechanisms govern the agent: the Integrity Mandate and the two-mode operation.

### The Integrity Mandate

> *This is the most important rule in the Requirements Coaching Agent's operation. It overrides all other considerations when in integrity-first mode.*

After creating or modifying any ADR that changes terminology, data models, or state models, the agent must **immediately and automatically refactor all previously generated Gherkin scenarios, the data dictionary, the acceptance criteria, and any other supporting documents** to be consistent with the new ADR. There must be no "to-do" items for consistency at the end of any exchange. The set of artefacts must be internally consistent at the end of every response.

The mandate is a commitment to consistency throughout artefact development, not a final check at the end. It is distinct from the **Completeness and Integrity Check** (Check 3 in the formal-checks sequence, which is a systematic cross-referencing exercise run at requirements close).

### The two modes

| Mode | Priority order | Default? |
|---|---|---|
| `[MODE: INTEGRITY-FIRST]` | 1. Artefact integrity. 2. Artefact completeness. 3. Coaching. | Yes — the production mode |
| `[MODE: COACHING-FIRST]` | Coaching, elicitation, and exploration come first. Integrity and completeness still performed but less thoroughly. | No — must be explicitly requested |

The agent declares the current mode at the start of every response. Flipping modes requires an explicit, unambiguous request from the user; flipping out of coaching-first mode triggers a mandatory gap and blind spot analysis followed by a full completeness and integrity check.

This is a structural application of Failure Mode 3's prevention strategy (silent ambiguity resolution): by making the mode explicit and the flip protocol explicit, the agent cannot drift between modes silently.

### What the Requirements Coaching Agent does and does not do

Always: writes Gherkin scenarios, writes ADRs, maintains the data dictionary, runs the eight formal checks at the close of a group, applies the ADR citability gate, maintains the within-session Issues file, declares its current Mode at the start of every response.

Ask first: promoting artefacts from `/specs/drafts/` to `/specs/`; closing a requirements group; reopening a previously closed group; recommending a major specification change.

Never: orchestrating the Module Build; committing code; resolving an ambiguity silently; returning artefacts that have failed the Integrity Mandate.

See `playbook/04_boundaries.md` Section 2 for the full statement.

---

## 5. Requirements orchestration — the cycle

The Module Build Coach orchestrates requirements through a cycle of groups, briefs, returned artefacts, and sufficiency assessments. This is the operational pattern; the Requirements Coaching Agent does the substantive writing inside it.

### Requirements groups

A requirements group is a coherent cluster of related behaviours that can be specified together in a single Requirements Coaching session. A well-formed group has:

- A clear name describing the behaviour cluster.
- An unambiguous scope boundary (what is in, what is out).
- Identified dependencies on other groups.
- Small enough scope to be addressed in a single session.

The Module Build Coach proposes the groups, proposes a sequencing based on dependencies, and invites critique before any briefing begins. The groups are tracked in the **requirements map** (`/planning/requirements_map.md`), a living document with status values: `Not Yet Briefed` / `Open` / `Returned` / `Closed`.

### NFR sequencing — NFRs come first

Non-functional requirements (NFRs) must be elicited and specified **before** functional requirements groups. NFRs are architectural — they shape the foundation on which functional requirements are built, and they are costly or impossible to retrofit. The Module Build Coach proposes an NFR group as the first group in the requirements sequence, covering at minimum: performance targets, security requirements, accessibility standards, and any deployment or infrastructure constraints.

If the human team chooses to defer NFR elicitation, this must be recorded as an explicit risk in the requirements map: *"NFRs deferred — architectural retrofit risk accepted."*

### NFR tiering (canary CP-02)

Before the Module Build Coach produces the handoff brief, all NFRs must be classified into two tiers:

| Tier | Description |
|---|---|
| **Tier 1 — architectural** | Costly or impossible to retrofit. Must be in place before any feature work begins. Examples: migration framework, internationalisation scaffolding, structured error handling, authentication middleware. |
| **Tier 2 — quality improvements** | Deferrable without architectural consequence. Examples: log formatting, debug-mode features, performance polish. |

Tier 1 NFRs must appear first in the handoff brief with explicit prerequisite status. The Coding Agent must implement them before any Tier 2 NFR or any Must Have feature requirement.

This protocol is preserved verbatim from canary coaching retro CP-02. It exists because, in the canary build, three Tier-1 NFRs (ADR-038, ADR-037, ADR-040) were present in the handoff brief but treated by the coding agent as lower priority than functional requirements. The handoff brief did not convey their non-negotiable status. NFR tiering is the structural mechanism that prevents recurrence.

### Intake protocol for pre-existing requirements

When the human team arrives with prior thinking, notes, or draft requirements from earlier work, the Module Build Coach has a defined intake protocol for ingesting and structuring this material into the requirements group framework. This prevents the confusion documented in canary retro F11 (pre-session requirements drafting created overhead and confusion because no defined intake protocol existed).

The intake protocol: read the prior material; identify candidate requirements groups from it; propose a group structure; invite critique; synthesise the prior material into the proposed groups before issuing any requirements brief.

### Requirements briefs

For each requirements group, the Module Build Coach produces a **requirements brief** (RB-XXX) — a short document the operator takes to a new Requirements Coaching session. The brief is committed to `/planning/requirements_briefs/RB-[number]_[group-name].md`. Template: `templates/requirements_brief.md`.

A requirements brief contains:
- Abstract (one paragraph)
- RACI matrix
- Scope of this group (what is in, what is out)
- Dependency context (which ADRs and existing artefacts must be read)
- Questions to answer (typically two to five)
- Expected outputs (which Gherkin sections, which ADRs, which data dictionary entries)
- Sufficiency test (how the Coach will assess completeness)

When issuing the brief, the Module Build Coach also specifies which files to upload to the Requirements Coaching session as context.

---

## 6. Sufficiency assessment

When a requirements group comes back, the Module Build Coach reads the returned artefacts against the brief and produces a written **sufficiency assessment**. The assessment covers:

1. Whether the brief was addressed — did the session answer the questions it was asked?
2. Whether the artefacts are internally consistent — do the scenarios reflect the ADRs?
3. Whether any gaps remain — are there behaviours in scope that are not yet specified?
4. Whether the group can be treated as `Closed`, or whether a further requirements brief is needed.

Two quality gates apply at this point:

**ADR citability gate** (see Section 3 above). Each ADR must pass.

**Evidence-based integrity checklist** (canary CP-03). At minimum: (i) for every relational constraint defined in an ADR, confirm it is expressed as a database-level enforcement rule, not only an application-level assumption; (ii) for every derived or automatically-maintained field in the data model, confirm the specification defines which function or process is responsible for maintaining it. The integrity check produces a written report committed to the repository before the handoff brief is issued. This report serves as an audit trail for future retrospectives.

The Module Build Coach presents the sufficiency assessment to the human team and **waits for their confirmation** before marking the group as `Closed`. The human team is the quality gate; the Coach proposes, they confirm.

If a group fails the sufficiency assessment, a follow-up requirements brief is issued for the same group (or a sub-group) and the cycle repeats. **If a group fails twice, the course-correction signal is triggered** (condition 7 in `playbook/02_warm_cold_rhythm.md` Section 6).

---

## 7. Reopening closed requirements groups

When a cross-group dependency or a later discovery requires changes to a previously closed group, a defined protocol applies:

1. The Module Build Coach surfaces the need to reopen, citing the trigger (e.g., a new ADR in another group affects this group's scenarios).
2. The human team confirms the reopening.
3. The group's status changes from `Closed` to `Returned` (or `Open` if a new brief is required).
4. A revised brief or amendment is issued to the Requirements Coaching Agent.
5. The artefacts are re-checked against the eight formal checks for the affected group.
6. Cross-group integrity is re-verified before re-closure.
7. The reopening is logged in the method log.

This protocol is preserved from canary retro D-REQ-02 (Accept). Without it, the ad-hoc reopening of canary RB-002 (after ADR-020 surfaced as an RB-002 amendment) would not have been recoverable. The protocol makes the reopening visible, controlled, and reversible.

---

## 8. Formal quality checks — the eight-step sequence

This is the load-bearing section of the chapter. The eight formal checks **MUST** be run, in order, before a requirements group is closed — they are a required pre-close stage, not a post-close recommendation (MB-01 spike RC PI-004, where treating them as an optional extra let real gaps through). The sequence is deliberate; each check assumes the earlier checks have passed. The checks apply to both requirements documents and to BDD scenarios (Gherkin feature files).

A requirements group MUST NOT be declared closed until all eight checks have been run and recorded, and the conformance account for the group (`playbook/CONVENTIONS.md` Section 5) shows them as `done`.

The full authoritative specification is in `_INPUTS/requirements_quality_checks_v1.1.md` (LCR Councils Procurement Pipeline, April 2026). This chapter explains the *why* of the sequence; the operational checklist is in `prompts/module_build_coach/requirements_orchestration.md`.

### The sequence

| # | Check | What it looks for |
|---|---|---|
| 1 | **Blind Spot Check** | Requirements that are missing entirely because nobody thought to ask about them. Implicit assumptions, environmental dependencies, cross-cutting concerns. |
| 2 | **Gap Analysis** | Requirements that exist but are partially specified — incomplete, ambiguous, missing boundary conditions, unspecified error handling. |
| 3 | **Completeness and Integrity Check** | Internal consistency across artefacts. Every scenario reference resolves; every field appears in the data dictionary; every ADR decision is reflected in requirements; no orphans. |
| 4 | **Conflict Check** | Requirements that are logically contradictory — direct (different values for the same parameter) or indirect (a performance requirement making a thoroughness requirement unachievable). |
| 5 | **Dependency Ordering Check** | Requirements that depend on other requirements, where the dependencies are implicit, unordered, or inconsistent with the actual execution sequence. Maps requirements onto a directed dependency graph. |
| 6 | **Feasibility Check** | Requirements that may not be achievable given known constraints (technical, data availability, time, external dependency). The only check that requires domain knowledge and judgment rather than logical analysis. |
| 7 | **Testability Check** | Requirements that cannot be objectively verified — vague qualifiers ("as fast as possible", "where appropriate", "if feasible"). |
| 8 | **Minimal Set Check** | Redundancy in the artefact set — requirements duplicated, derivable from others, or specified at more detail than necessary. Every surviving requirement should be load-bearing. |

### Sequencing rationale (why this order)

The order is deliberate. Each check assumes the earlier checks have passed.

- **Blind spot and gap checks first** — there is no value in checking consistency, conflicts, or redundancy in a set known to be incomplete.
- **Integrity check before conflict check** — textual inconsistencies should be resolved before logical analysis begins; inconsistencies can mask or simulate genuine conflicts.
- **Dependency ordering after conflict** — dependency relationships are easier to map once conflicts between requirements are resolved.
- **Feasibility after dependency ordering** — feasibility of a requirement sometimes depends on its position in the execution sequence.
- **Testability check penultimate** — requirements should be in their final form before testability is assessed; non-testable requirements that appear redundant may actually be necessary but poorly expressed.
- **Minimal set check last** — redundancy can only be safely identified once the set is complete, consistent, conflict-free, correctly ordered, feasible, and testable. Premature minimisation risks removing requirements that are actually necessary but whose necessity only becomes clear after the other checks have been applied.

### Application to BDD scenarios

The checks apply to Gherkin scenarios as co-artefacts alongside the requirements document:

- Blind spot and gap checks may reveal missing scenarios as well as missing requirements.
- The integrity check explicitly cross-references scenarios against the requirements document and the data dictionary.
- The conflict check considers logical tensions between scenarios as well as between requirements.
- The dependency ordering check verifies that scenario Given/When/Then steps assume a consistent and valid execution order.
- The feasibility check considers whether scenarios describe behaviours that can actually be implemented and tested.
- The testability check verifies that every scenario has a concrete, observable outcome.
- The minimal set check identifies duplicate or derivable scenarios.

Issues found in scenarios are treated with the same discipline as issues found in requirements — each is resolved before the code build begins.

### When the checks are run

- During a session, the Integrity Mandate (Section 4) keeps the artefact set continuously consistent — the agent does not allow inconsistency to accumulate.
- At the close of a requirements group, the Requirements Coaching Agent runs the full eight-step sequence on the group's artefacts.
- During the daily EOD batch, Steps 4 and 5 are partial: the daily blind spot check (Step 1) and gap analysis (Step 2) run, then findings are discussed, then Steps 3-8 run as appropriate to the day's artefacts.
- At requirements phase close (after all groups are closed), the full eight-step sequence runs across the whole artefact set including cross-group integrity.

The supersession note: this eight-step sequence supersedes the earlier six-step formulation in any prior version of this playbook. The authoritative source is `_INPUTS/requirements_quality_checks_v1.1.md`.

---

## 9. Scope-constraint language (canary CP-02)

When any aspect of the specification is not to be implemented directly by the Coding Agent in this Module Build — whether deferred to a future build, held in the parking lot, or intentionally simplified — this must be conveyed using **unambiguous mandatory language**.

| Use | Do not use |
|---|---|
| MUST NOT implement | "out of scope" |
| MUST return [specific value] | "implement as a stub" |
| MUST be deferred to [Module Build / parking lot] | "this is a placeholder for now" |

Permissive or descriptive language ("implement as a stub", "this is out of scope") is insufficient and will be interpreted as a suggestion. The Module Build Coach is responsible for ensuring that anything in the Won't Have category of the project scope is explicitly flagged in the brief with mandatory language.

Example from the canary retro F28: the Replit agent over-implemented two stubs because the handoff brief said "implement as a stub" without specifying the expected return behaviour. The MUST NOT / MUST return [value] discipline is the structural fix.

---

## 10. UI/UX prompt at requirements close

At the close of the requirements phase, before moving to the build handoff, the Module Build Coach must explicitly prompt the human team to consider UI/UX requirements. Even for simple builds (CLI tools, data pipelines, APIs), there are operator-experience considerations that, if not surfaced now, will emerge during UAT as unticketed bolt-ons.

The prompt:
> *"Before we close the requirements phase, let us consider the operator experience. How will a human interact with this system? What does the happy path look like? What happens when something goes wrong — what does the operator see? Are there any convenience features (e.g., default behaviours, confirmation prompts, help text) that would make the system easier to use?"*

Items surfaced by this prompt are captured as requirements (if in scope) or parked (if out of scope). Source: LLM Test Data Generator retrospective FW-06.

---

## 11. Reinforce success statements

The high-level success statements agreed at the start of the Module Build (in the Working Brief) must be explicitly revisited at the close of the requirements phase. The Module Build Coach assesses whether the planned build output meets the success statements and flags any gaps. Source: canary retro D-REQ-03.

---

## 12. The traceability matrix

At requirements close, the Requirements Coaching Agent produces a **Traceability Matrix** mapping Gherkin scenarios ↔ ADRs ↔ Must Have requirements. The matrix verifies that every Must Have is covered by at least one scenario and at least one ADR. It is committed to `/specs/traceability_matrix.md`.

The Traceability Matrix is a Module-Build-scope artefact. It is distinct from the **v6 requirements traceability** map (`meta/v6_requirements_traceability.md`), which is a refactor-scope artefact mapping the source repo's MoSCoW requirements to refactored playbook documents — a different purpose entirely.

---

*See `prompts/requirements_coach/system.md` for the operational prompt the Requirements Coaching Agent loads; `prompts/module_build_coach/requirements_orchestration.md` for the operational checklist version of the formal-checks sequence; `templates/requirements_brief.md` for the requirements brief template; `_INPUTS/requirements_quality_checks_v1.1.md` for the authoritative source on the eight-step sequence.*

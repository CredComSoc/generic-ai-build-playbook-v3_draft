# 07 — The Three-Document Handoff Package

**Confidence: High**

## Purpose

This chapter defines the artefact set handed to the Coding Agent before any implementation begins: the **Three-Document Handoff Package**. It is the single most important contract in the whole playbook — the boundary between specification work (warm/cold cycle, requirements coaching) and implementation (Coding Agent execution). The chapter covers what the package contains, why it must remain three distinct artefacts (the **anti-conflation rule**), the test-suite authoring protocol, the scope-constraint language requirement, the NFR tiering rule, and the mandatory pre-handoff Q&A in plan mode.

The chapter is written defensively. The conflation failure (LLM Test Data Generator retrospective, Phase 3B, April 2026) is documented explicitly because the playbook expects this failure to recur unless the structural rule is enforced.

---

## 1. The three components

The Three-Document Handoff Package is exactly three things, sitting in three distinct filesystem objects in the Module Build Repo:

| # | Path | What it is | Authority |
|---|---|---|---|
| 1 | `handoff_brief.md` | The Module-Build-specific build instructions. *What* to build. | Primary build instruction — interprets the requirements |
| 2 | `coding_agent_rules.md` | The mandatory working protocols the Coding Agent must follow. *How* to work. | Governs the working process — cannot override the brief or the specs |
| 3 | `specs/` (directory containing `.feature` files, ADRs, data dictionary, traceability matrix) | The Gherkin scenarios and ADRs. *The contract.* | **Supreme** — the single source of truth |

These are three separate filesystem objects. Two of them are markdown files; the third is a directory containing multiple files. Together they constitute the package; separately they have distinct authorities, distinct lifecycles, and distinct authors.

### The Hierarchy of Authority

When the Coding Agent finds an apparent conflict, the order of precedence is:

1. **Specification artefacts are supreme.** The Gherkin feature files and ADRs in `specs/` are the single source of truth for what the system must do. No other document can override them.
2. **The handoff brief is the primary build instruction.** It interprets the requirements and provides a concrete plan for the build. Where it summarises a requirement, it is for convenience; the full requirement in the spec file always governs.
3. **The Coding Agent rules govern the working process.** They define standards and protocols. They cannot override the handoff brief or the specs.

If the Coding Agent perceives a conflict between any two of these, it stops and flags it. The hierarchy is stated explicitly in `coding_agent_rules.md` so that the Coding Agent has the resolution rule built in.

---

## 2. The anti-conflation rule

> **Under no circumstances are these three components combined into a single file. They are three distinct documents because they have three distinct authorities (specs = supreme, brief = build instructions, rules = working protocols) and three distinct lifecycles.**

The lifecycles:

- The **specs** are produced by the Requirements Coaching Agent across multiple sessions; they are committed to `/specs/drafts/` first and promoted to `/specs/` only after cross-group integrity review. They evolve through reopening and re-closure of requirements groups (see `playbook/06_requirements_method.md` Section 7).
- The **handoff brief** is produced by the Module Build Coach in a single session at requirements close. It is signed off by the human team and (typically) does not change after the build begins.
- The **coding agent rules** are largely generic; they are produced from the template (`prompts/coding_agent/rules_template.md`) and lightly customised for the Module Build (repo name, test framework, etc.). They evolve across Module Builds, not within one.

Conflating the three into a single document collapses these distinct authorities and lifecycles into one. The result is a document that no agent can confidently modify because every modification touches all three concerns simultaneously. The Coding Agent loses the hierarchy of authority because the supreme specs and the working rules are now textually adjacent and indistinguishable.

### Observed failure (LLM Test Data Generator project, April 2026)

The Module Build Coach conflated the three components into a single document after a pre-handoff conversation with the Coding Agent gave it a concrete plan for the handoff brief. The Coach treated this single plan as the design for the entire package. The result was a single-document package that lost the supremacy of the specs, lost the explicit working protocols, and made the Coding Agent's authority resolution rule (the hierarchy) unenforceable.

The failure was caught in retrospective (Phase 3B), not during the build. By then the package had been used.

### Observed failure mode: implementation-start packet substitution

A second failure mode occurs when the Module Build Coach correctly reaches the end of implementation planning, but then offers a **Build Start Packet**, **Implementation Start Packet**, **First Task Packet**, **Coding Agent Prompt**, or similar single-document artefact as the next approval object. This is not the Three-Document Handoff Package. It is a substitute artefact that compresses gate confirmation, repository initialisation, first-task guidance, and prompt text into one document.

This substitution is dangerous even when the content is useful, because it can make implementation appear authorised before the Coding Agent has received the three separate authority objects. It also risks bypassing pre-handoff Q&A and ticket decomposition review. If implementation planning has been accepted, the next artefact is always the Three-Document Handoff Package itself: `handoff_brief.md`, `coding_agent_rules.md`, and `specs/` as distinct filesystem objects.

### Prevention

Three structural mechanisms enforce the rule:

1. The `produce_handoff_package` prompt module (`prompts/module_build_coach/produce_handoff_package.md`) instructs the Module Build Coach to perform **three distinct write actions**, each producing a separate filesystem object. The prompt explicitly forbids combining them.
2. The handoff gate verifier (the Module Build Coach's own check before authorising the package as ready) checks for **three distinct filesystem objects**: the file `handoff_brief.md`, the file `coding_agent_rules.md`, and the directory `specs/`. If any one is missing or has been merged into another, the package is not ready.
3. The worked example (`examples/tasks_app_walkthrough/`) demonstrates the three components as three distinct files. The verifier subagent treats the conflation pattern as a Pattern 4 failure — automatic fail.
4. The Module Build Coach must not create or seek approval for a start packet, first-task prompt, or repository-initialisation note in place of the three filesystem objects. Such notes may be derived only after the package exists and must not authorise implementation.

---

## 3. The handoff gate — preconditions

The Module Build Coach is ready to assemble and hand off the package only when **all three** of the following conditions are met:

1. **Requirements map is complete.** All groups in the requirements map have status `Closed`. No group has status `Open`, `Not Yet Briefed`, or `Returned`.
2. **Sufficiency confirmed.** The human team has confirmed the sufficiency assessment for every group. No group has an unresolved gap.
3. **Artefact set is consistent.** The Module Build Coach has read the full artefact set (feature files, all ADRs, data dictionary, traceability matrix) and confirmed that there are no internal contradictions. If a contradiction is found, it goes back to the Requirements Coaching Agent before the handoff proceeds.

If any precondition fails, the handoff does not proceed.

---

## 4. The handoff brief (`handoff_brief.md`)

A Module-Build-specific document authored by the Module Build Coach. It is the primary build instruction and interprets the requirements. The brief contains:

- **Abstract** (one paragraph)
- **RACI matrix** (Responsible / Accountable / Consulted / Informed for this document)
- **Module Build context** (what is being built; the success criteria; the deployment target)
- **Programme context** (a single paragraph naming the Programme and the upstream/downstream Module Builds; explicit out-of-scope statement for the Programme as a whole)
- **NFR tiering** (Tier 1 architectural prerequisites listed first, with explicit prerequisite status; Tier 2 quality improvements listed after — see Section 6)
- **Security-critical ADR list** (a short list of ADRs whose absence would create a broken, insecure, or architecturally compromised application; flagged explicitly as prerequisites)
- **Test suite authoring protocol** (the named test-file deliverables and the testing libraries — see Section 5)
- **Scope constraint statements** (using MUST NOT / MUST return [specific value] language — see Section 7)
- **Repository workflow** (the named module-scoped working branch or equivalent PR-style review path; explicit prohibition on unreviewed implementation work reaching `main`; any accepted direct-to-main exception, if one exists)
- **Repository and playbook links** (explicit Read Only playbook links, Working Repo link, Build Repo link(s), and confirmation that no local sandbox paths are used)
- **Ticket decomposition expectations** (the Coding Agent must produce its ticket decomposition first, before any feature code; the Module Build Coach reviews it before implementation)
- **References to specs and rules** (the brief points to the `specs/` directory and the `coding_agent_rules.md` file; it does not duplicate their content)

The handoff brief is **not** a duplicate of the specs. Where the brief summarises a requirement, the full requirement in the spec file always governs.

The handoff brief is also not a duplicate of the playbook. It should link to governing playbook documents as **Read Only** sources and include only Module-Build-specific context de novo. Any context-specific document referenced by the Coding Agent must already be committed and pushed to the relevant repository; local sandbox paths must not appear in the brief.

---

## 5. Test suite authoring protocol (canary CP-01)

When producing the handoff brief, the Module Build Coach must treat **test files as named deliverables, not as a general instruction.** This protocol is preserved verbatim from canary coaching retro CP-01:

1. **For each feature ticket, name the expected test file(s) explicitly** (e.g., `src/__tests__/ingestion.test.ts`) and reference the corresponding Gherkin feature file.
2. **Attach the Gherkin feature files directly to the build prompt** alongside the specification — do not reference them by name only.
3. **Specify the testing libraries** (e.g., Vitest, Playwright) **in the opening section** of the handoff brief, not at the end.
4. **Place testing requirements before feature descriptions** in the prompt order. Items placed last are deprioritised.
5. **For modules where correctness is business-critical** (entity resolution, matching logic, ingestion pipeline), consider a TDD framing: *"Write failing tests first, then implement the feature to make them pass."*

The framing for why this matters is preserved verbatim from canary retro F26 (the post-session evidence from the Replit and Cursor agents):

> *"In a single build session, there is strong pressure to get the visible product working. Tests feel like overhead. Without explicit instruction, they get deferred."*

The structural fix is to remove all interpretive room. Test files are named deliverables with named paths; their absence from the commit means the ticket is not done.

### A note on separate test-build sessions

Running a separate Coding Agent session to build tests from the same spec is viable only if the contract (module boundaries, types, API schema) is fully defined in shared files before both sessions begin. A parallel blind approach will produce mismatched assumptions. If tests are to be built separately, the correct sequence is: tests first (against the contract), then code — not code first, then tests.

---

## 6. NFR tiering in the handoff brief (canary CP-02)

Before producing the handoff brief, classify all NFRs into two tiers (full description in `playbook/06_requirements_method.md` Section 5):

- **Tier 1** — architectural; costly or impossible to retrofit; must be in place before any feature work begins.
- **Tier 2** — quality improvements; deferrable without architectural consequence.

**Tier 1 NFRs must appear first in the brief**, with the instruction that they are prerequisites, not optional. The Coding Agent must implement Tier 1 NFRs before any Tier 2 NFR or any Must Have feature requirement.

Source: canary retro F30 — three Tier-1 NFRs (ADR-038 migration framework, ADR-037 i18n, ADR-040 structured error handling) were present in the canary handoff brief but treated by the coding agent as lower priority than functional requirements. The handoff brief did not convey their non-negotiable status. NFR tiering is the structural mechanism that prevents recurrence.

---

## 7. Scope constraint language (canary CP-02)

When any aspect of the specification is not to be implemented in the current Module Build (deferred to a future build, held in the parking lot, or intentionally simplified), the handoff brief must use **unambiguous mandatory language**:

| Use | Do not use |
|---|---|
| MUST NOT implement | "out of scope" |
| MUST return [specific value] | "implement as a stub" |
| MUST be deferred to [Module Build / parking lot] | "this is a placeholder for now" |

Permissive or descriptive language ("implement as a stub", "this is out of scope") is insufficient and will be interpreted as a suggestion. The Module Build Coach is responsible for ensuring that anything in the Won't Have category of the Module Build scope is explicitly flagged in the brief with mandatory language.

Source: canary retro F28 — the Replit agent over-implemented two stubs (the geo-classifier and external data matcher) because the handoff brief instructed them to be implemented "as simple stubs" without specifying the expected return behaviour. The agent built functional versions, interpreting the instruction as a suggestion.

---

## 8. The Coding Agent rules (`coding_agent_rules.md`)

A largely generic document that establishes mandatory process standards. Produced from the playbook's rules template (`prompts/coding_agent/rules_template.md`) and lightly customised for the specific Module Build (repo name, test framework, ticket ID prefix). Covers:

- **The Hierarchy of Authority** (specs → brief → rules; see Section 1 above).
- **The mandatory commit protocol** (verbose 5-6 sentence message bodies covering what, why, design decisions, uncertainties, deviations; direct commits to the repository).
- **What to do when stuck** (no more than 20-30 minutes on a problem without a working artefact or a clear question; commit a stop-and-flag message; do not resolve ambiguity silently).
- **Mandated technical standards** (test framework specification; security principles — validate at the boundary, no secrets in code, fail securely, auditability; documentation and logging requirements).
- **Mandatory ticket decomposition** (before any feature code, externalise the plan as implementation tickets in `/planning/tickets/`; one Markdown file per ticket; commit the full set in a single chore commit; wait for Module Build Coach review with the human team).
- **Post-build and UAT-triggered changes** (any change not covered by the original ticket decomposition requires a new ticket created and committed *before* the change is implemented; reference the ticket ID in commits; flag the change as a post-build bolt-on in the commit body).
- **Ticket-to-commit traceability** (every commit implementing a ticket must reference the ticket ID in the subject line).

The rules document is generic by design. The substantive content lives in the playbook's rules template; the per-Module-Build customisation is small (repo name, test framework, ticket ID prefix). This separation is part of why the document must remain distinct from the handoff brief — the brief is bespoke; the rules are largely generic.

---

## 9. The specs directory (`specs/`)

Contains the Gherkin feature files (`.feature`), the ADRs (numbered Markdown files), the data dictionary, and the traceability matrix. Authored by the Requirements Coaching Agent across the requirements groups; promoted to `specs/` after cross-group integrity review.

The specs are the supreme authority. The Module Build Coach does not rewrite them in the handoff brief; the Coding Agent does not edit them. If the Coding Agent finds an ambiguity, it surfaces it; the resolution goes back through the Requirements Coaching Agent (a follow-up brief if needed), not by the Coach silently editing the scenario.

This is the structural application of the Integrity Mandate (`playbook/06_requirements_method.md` Section 4) to the build phase.

---

## 10. The pre-handoff Q&A — mandatory step

Before the Coding Agent begins building, the Module Build Coach conducts a **pre-handoff Q&A** with the Coding Agent. This is mandatory; it occurs after the Three-Document Handoff Package is assembled but before the Coding Agent writes any feature code.

The protocol:

1. **Share the handoff package in "plan mode."** Give the Coding Agent the three components and ask it to read them without starting implementation.
2. **Invite questions.** Ask: *"Having read the handoff brief, the coding rules, and the specification artefacts, what questions do you have? What is unclear, ambiguous, or missing?"*
3. **Resolve questions with the human team.** Any questions raised by the Coding Agent must be discussed with the human team and resolved before the build begins. If a question reveals a gap in the specification, it goes back to the Requirements Coaching Agent — not silently edited by the Module Build Coach.
4. **Record the Q&A.** Commit a summary of the questions asked and answers given to `/log/` as a pre-handoff Q&A record.

This step exists because pre-handoff conversations with the Coding Agent have been shown to surface genuine issues and improve the quality of the handoff. It is not optional. It is the structural mechanism that prevents Failure Mode 3 (silent ambiguity resolution) from showing up at the handoff boundary.

### A note on the LLM TDG conflation failure

The conflation failure documented in Section 2 originated in this pre-handoff conversation. The Module Build Coach took the Coding Agent's plan-mode response as a complete design for the handoff package and produced a single-document package as a result. The pre-handoff Q&A is a valuable step; the failure was the leap from "the Coding Agent has questions about the package" to "the Coding Agent's plan-mode response *is* the package." Three structural mechanisms (Section 2) prevent recurrence.

---

## 11. Ticket decomposition review

After the Coding Agent receives the handoff package and returns its proposed ticket decomposition, the Module Build Coach reviews the decomposition with the human team for completeness, sequencing, and alignment with the traceability matrix **before** the Coding Agent begins implementation. The Module Build Coach confirms that the decomposition is sound and that the implementation sequence respects ADR dependencies.

This is the Coding-Agent-side equivalent of the Requirements-Coach-side sufficiency assessment: a quality gate before substantive work begins.

---

## 12. The handoff is complete when

- All three components exist as separate filesystem objects.
- The handoff gate preconditions (Section 3) are met and confirmed.
- The pre-handoff Q&A has been conducted and any questions resolved.
- The ticket decomposition has been reviewed and approved.
- The first ticket implementation begins under the agreed protocol.

Until all five conditions are met, the handoff is not complete and the Coding Agent MUST NOT be implementing feature code. If the protocol is followed and any one of these gates fails, the failure surfaces visibly rather than producing silent drift in the build.

---

*See `playbook/04_boundaries.md` Section 3 for the Coding Agent's boundaries; `prompts/module_build_coach/produce_handoff_package.md` for the operational prompt module; `prompts/coding_agent/rules_template.md` for the rules template; `playbook/06_requirements_method.md` Section 9 for the source of the scope-constraint language requirement; `playbook/08_post_build_protocol.md` for what happens after the Coding Agent declares the build complete.*

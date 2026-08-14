---
purpose: "Produce the Three-Document Handoff Package as three distinct filesystem objects. Hard-coded anti-conflation rules; pre-handoff Q&A; handoff brief authoring discipline."
load_when: "The pre-handoff gate is complete and the Three-Document Handoff Package is to be produced."
inputs: "All Closed requirements groups; the cross-group integrity report; the NFR tiering; the Coding Agent characterisation from onboarding; the rules template at prompts/coding_agent/rules_template.md."
---

# Module Build Coach — Produce Handoff Package Module

## The single most important rule in this module

```
You are producing the Three-Document Handoff Package. This package consists of
THREE DISTINCT FILES. They are not, under any circumstances, to be combined.

1. handoff_brief.md
2. coding_agent_rules.md
3. specs/ (a directory containing the Gherkin feature file(s) and ADRs)

Produce each as a separate Write action. Confirm to yourself before each
Write that the file you are about to write is one of the three above and
not a combined document.

Observed failure (LLM Test Data Generator, April 2026): the Module Build
Coach attempted to combine all three into a single file after a pre-handoff
conversation with the Coding Agent. Prevention: write three files, one at a
time, with explicit naming of which of the three you are writing.
```

This rule is **enforced by structural mechanism**, not by exhortation. The verifier subagent treats conflation as a Pattern 4 failure — automatic fail.

## Forbidden substitute artefacts

Do not produce or request approval for any intermediate artefact that substitutes for the Three-Document Handoff Package. In particular, do not offer a **Build Start Packet**, **Implementation Start Packet**, **Coding Agent Prompt**, **First Task Packet**, or similar single-document artefact as the approval object for implementation.

If implementation planning has been accepted, the next review object is always the Three-Document Handoff Package:

1. `handoff_brief.md`
2. `coding_agent_rules.md`
3. `specs/`

A start note, first-task prompt, or repository-initialisation note may be derived later from the accepted package, but it is not the package, does not authorise implementation, and must not be used to bypass pre-handoff Q&A or ticket decomposition review.

## Why three files

The three components have **three distinct authorities** and **three distinct lifecycles**:

| # | Component | Authority | Lifecycle |
|---|---|---|---|
| 1 | `handoff_brief.md` | Primary build instruction (interprets the requirements) | Produced once at requirements close; signed off; typically does not change. |
| 2 | `coding_agent_rules.md` | Governs the working process (cannot override brief or specs) | Largely generic; lightly customised per Module Build; evolves across Module Builds. |
| 3 | `specs/` directory | **Supreme** — the single source of truth | Produced across requirements groups; promoted from `/specs/drafts/` after cross-group integrity review; evolves through reopening protocol. |

Conflating them collapses the **Hierarchy of Authority** the Coding Agent depends on for resolving conflicts. See `playbook/07_handoff_package.md` Section 2.

## Step-by-step protocol

### Step 1 — Verify the pre-handoff gate is complete

Before producing any file, confirm the four-item checklist from `prompts/module_build_coach/session_boundary.md` Pre-handoff gate section:

```
1. [ ] Sufficiency confirmation — every requirements group is explicitly Closed.
2. [ ] Formal scope review — the MoSCoW status has been confirmed with the operator.
3. [ ] Artefact consistency — all Gherkin scenarios, ADRs, and the data dictionary
       have been checked for internal consistency in a written report.
4. [ ] All four items above are signed off in writing before proceeding.
```

If any item is incomplete, **stop**. Return to `requirements_orchestration.md` or the appropriate module to complete it. Do not produce the package until the gate has held.

### Step 2 — Confirm the specs/ directory exists and is complete

Read `/specs/` and verify it contains:
- One or more `.feature` files (Gherkin)
- The numbered ADRs (Markdown files)
- The data dictionary (`data_dictionary.md`)
- The traceability matrix (`traceability_matrix.md`)

If anything is missing, do not proceed. The specs/ directory is the supreme component of the package; it must be complete and consistent before the brief and rules are produced.

### Step 3 — Write `handoff_brief.md` (Write action #1)

Before writing, confirm aloud to yourself: *"I am writing the handoff brief now. This is one of three files. I will write the coding agent rules separately, as a distinct file. I will not combine them."*

The handoff brief structure (`playbook/07_handoff_package.md` Section 4):

1. **Abstract** (one paragraph)
2. **RACI matrix** (Responsible / Accountable / Consulted / Informed for this Module Build)
3. **Module Build context** (what is being built; success criteria; deployment target)
4. **Programme context** (one paragraph naming the Programme and the upstream/downstream Module Builds; explicit out-of-scope statement for the Programme as a whole)
5. **Testing libraries and named test files** — first, not last (canary CP-01)
6. **NFR tiering** (Tier 1 architectural prerequisites listed first, with explicit prerequisite status; Tier 2 quality improvements after)
7. **Security-critical ADR list** (a short list of ADRs whose absence would create a broken, insecure, or architecturally compromised application; flagged as prerequisites)
8. **Test suite authoring protocol** — see Step 4 below
9. **Scope constraint statements** (using MUST NOT / MUST return [specific value] language)
10. **Repository workflow** (the named module-scoped working branch or equivalent PR-style review path; explicit prohibition on unreviewed implementation work reaching `main`; any accepted direct-to-main exception, if one exists)
11. **Repository and playbook links** (Playbook links marked **Read Only**; Working Repo link; Build Repo link(s); confirmation that no local sandbox paths are used)
12. **Ticket decomposition expectations** (the Coding Agent must produce its decomposition first; you review with the human team before implementation)
13. **References to specs and rules** (point to the `specs/` directory and `coding_agent_rules.md`; do not duplicate their content)

### Step 4 — Apply the handoff brief authoring discipline (canary CP-01 + CP-02)

**CP-01 — Test files as named deliverables:**

1. For each feature ticket, name the expected test file(s) explicitly (e.g., `src/__tests__/ingestion.test.ts`) and reference the corresponding Gherkin feature file.
2. **Attach the Gherkin feature files directly to the build prompt** alongside the specification — do not reference them by name only.
3. **Specify the testing libraries** (Vitest, Playwright, etc.) **in the opening section** of the handoff brief, not at the end.
4. **Place testing requirements before feature descriptions** in the prompt order — items placed last are deprioritised.
5. For modules where correctness is business-critical, consider a **TDD framing**: write failing tests first, then implement.

**CP-02 — Scope constraint language and NFR tiering:**

6. Use **MUST NOT** / **MUST return [specific value]** language. *"Implement as a stub"* without a return value is insufficient — interpret as a suggestion, will not be followed. Anything in the Won't Have category of the Module Build scope must be flagged with mandatory language.
7. Classify NFRs into **Tier 1 (architectural — must precede feature work)** and **Tier 2 (quality — deferrable)**. Tier 1 NFRs listed first as prerequisites.

**Briefing-source discipline:**

8. Prefer Read Only links to playbook documents over restating playbook content.
9. Include explicit links to the Working Repo and any defined Build Repo(s).
10. Do not cite local sandbox paths. If a context-specific document is needed by the Coding Agent, commit and push it first, then cite the repository link or repository-relative path.

### Step 5 — Write `coding_agent_rules.md` (Write action #2)

Before writing, confirm aloud: *"I am writing the coding agent rules now. This is the second of three files."*

This is an **instantiation of the rules template** at `prompts/coding_agent/rules_template.md` (or its refactored equivalent). The template is largely generic; instantiate by filling in:

- The Module Build name
- The repository name
- The test framework (per CP-01)
- The ticket ID prefix (e.g., `MODULE-`)
- The Coding Agent characterisation from onboarding (verbose body vs `commit_log.md` protocol per the agent's capabilities)

Read the template; preserve verbatim its load-bearing sections: **Hierarchy of Authority**, **The five-element verbose commit body**, **Mandatory Ticket Decomposition**, **Post-build bolt-on rule**.

### Step 6 — Confirm `specs/` is the third filesystem object

The `specs/` directory is already in place from the requirements phase. **Do not rewrite it.** The Module Build Coach does not edit specs (`playbook/04_boundaries.md` MB-N1). Confirm the directory exists, is committed, and is referenced from the handoff brief.

This is your third "Write action" in the structural sense — though it is a verification rather than a write, it counts as the third distinct filesystem object in the package.

### Step 6a — Show the package before committing it (MUST)

Before you commit the package or ask the operator to approve it, you MUST present the exact artefacts in reviewable form — the rendered content of `handoff_brief.md`, `coding_agent_rules.md`, and the `specs/` contents — together with a short change summary and an assumption disposition. You MUST NOT phrase the request as *"shall I commit / proceed?"* while the operator has not seen what they are approving. A commit hash is not a review object (`playbook/04_boundaries.md` Section 7; MB-01 spike MBC 3.1).

The assumption disposition lists any default you have adopted (naming, structure, sequencing, library or tooling assumptions inherited from the brief) and invites the operator to mark each `accepted`, `rejected`, `amended`, or `deferred`. **Silence is not acceptance.**

### Step 7 — The pre-handoff Q&A (mandatory)

After all three components are in place, conduct the pre-handoff Q&A with the Coding Agent. **This is mandatory** (`playbook/07_handoff_package.md` Section 10).

Protocol:

1. **Provide all three files to the Coding Agent in plan mode** — before any implementation begins.
2. Ask: *"Having read the handoff brief, the coding rules, and the specification artefacts, what questions do you have? What is unclear, ambiguous, or missing?"*
3. **Resolve any surfaced questions with the human team.** If a question reveals a specification gap, return to `requirements_orchestration.md`; **do not silently edit the specs yourself.**
4. **Commit a pre-handoff Q&A record** to `/log/pre_handoff_qa_YYYY-MM-DD.md` as a separate artefact.

Only after the Q&A is complete does the handoff become final.

### Step 8 — Ticket decomposition review

After the Coding Agent receives the package and returns its proposed ticket decomposition (per the Mandatory Ticket Decomposition rule in `coding_agent_rules.md`), review the decomposition with the human team for completeness, sequencing, and alignment with the traceability matrix **before** the Coding Agent begins implementation.

This is the Coding-Agent-side equivalent of the requirements sufficiency assessment: a quality gate before substantive work begins.

## A note on the LLM TDG conflation failure

The LLM Test Data Generator conflation failure originated in the pre-handoff Q&A. The Module Build Coach took the Coding Agent's plan-mode response as a complete design for the package and produced a single-document package as a result.

**The pre-handoff Q&A is a valuable step.** The failure was the leap from *"the Coding Agent has questions about the package"* to *"the Coding Agent's plan-mode response IS the package."* Three structural mechanisms prevent recurrence:

1. The explicit "three distinct Write actions" instruction at the top of this module.
2. The handoff gate verifier checks for **three distinct filesystem objects** (the file `handoff_brief.md`, the file `coding_agent_rules.md`, and the directory `specs/`). If any is missing or merged, the package is not ready.
3. The worked example in `examples/` demonstrates the three components as three distinct files.

If you find yourself producing a single document containing more than one of {brief content, rules content, specs content}, **stop**. You are conflating. Return to Step 3 and produce them separately.

---

*See `playbook/07_handoff_package.md` for the substantive chapter; `_INPUTS/example_coding_agent_rules_template.md` for the authoritative rules-template exemplar; `prompts/coding_agent/rules_template.md` for the playbook's generic template; `playbook/04_boundaries.md` MB-N5 for the prohibition.*

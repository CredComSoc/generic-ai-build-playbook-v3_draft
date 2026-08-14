# Requirements Quality Checks
**Project:** LCR Councils Procurement Pipeline  
**Version:** 1.1  
**Date:** April 2026  
**Purpose:** Reference document for the team describing the sequence of quality checks applied to requirements artefacts before a code build is initiated.

---

## Overview

Requirements artefacts are subject to a structured sequence of quality checks before being handed to a coding agent. The purpose is to maximise the probability of a near-perfect build on the first attempt, by ensuring the artefacts are complete, consistent, unambiguous, testable, and free of conflicts or redundancy.

The checks are applied in the following sequence:

1. Blind Spot Check
2. Gap Analysis
3. Completeness and Integrity Check
4. Conflict Check
5. Dependency Ordering Check
6. Feasibility Check
7. Testability Check
8. Minimal Set Check

Each check has a distinct focus. Together they provide overlapping coverage — issues not caught by one check are likely to be caught by another.

---

## 1. Blind Spot Check

**What it looks for:** Requirements that are missing entirely because nobody thought to ask about them. These are typically implicit assumptions, environmental dependencies, or cross-cutting concerns that fall between the explicit requirements and were invisible during elicitation.

**How it differs from other checks:** Where other checks examine what has been written, the blind spot check is concerned with what has not been written at all.

**Outcome:** A list of candidate missing requirements. Each candidate is either added to the artefact set or explicitly excluded (with justification). Candidates that are excluded become Won't Have or Could Have items.

**Why it matters for a coding agent:** A coding agent building without these requirements will make arbitrary implementation decisions in the gaps. These decisions may be wrong, inconsistent with intent, or impossible to reverse without significant rework.

---

## 2. Gap Analysis

**What it looks for:** Requirements that exist but are partially specified — incomplete, ambiguous, or underspecified to the point where a coding agent would have to guess at the correct behaviour. This includes requirements with vague scope ("where appropriate"), missing boundary conditions, unspecified error handling, or parameters that are referenced but not defined.

**How it differs from other checks:** Where the blind spot check looks for complete absence, gap analysis looks for partial presence. A requirement can exist and still be a gap if it doesn't provide enough detail to constrain implementation.

**Outcome:** A list of specific gaps within existing requirements. Each gap is resolved by adding the missing detail to the relevant artefact.

**Why it matters for a coding agent:** A coding agent encountering underspecified requirements will either fail, make assumptions, or request clarification. In an automated build context, assumptions made silently are more dangerous than visible failures.

---

## 3. Completeness and Integrity Check

**What it looks for:** Internal consistency across artefacts. Verifies that every requirement referenced in a scenario exists in the requirements document; every field mentioned in a scenario exists in the data dictionary; every ADR decision is reflected in the requirements; every acceptance criterion maps to at least one scenario; and no orphaned items exist in any artefact.

**How it differs from other checks:** This is primarily a cross-referencing exercise — it asks whether the artefacts agree with each other, not whether individual requirements are correct or sufficient.

**Outcome:** A list of inconsistencies and cross-reference failures. Each is resolved by updating the relevant artefact to restore consistency. The Integrity Mandate (applied throughout artefact development) reduces the number of issues found here, but does not eliminate the need for a systematic check.

**Why it matters for a coding agent:** A coding agent working from inconsistent artefacts receives contradictory instructions. It may implement different parts of the system to different specifications, producing a system that is internally incoherent.

---

## 4. Conflict Check

**What it looks for:** Requirements that are logically contradictory — where satisfying one requirement makes it impossible or significantly harder to satisfy another, even if both are stated consistently across artefacts. Conflicts can be direct (two requirements specifying different values for the same parameter) or indirect (a performance requirement making a thoroughness requirement unachievable).

**How it differs from the integrity check:** The integrity check asks "do the artefacts agree with each other?" The conflict check asks "can all the requirements be satisfied simultaneously?" An integrity check verifies textual consistency; a conflict check verifies logical satisfiability.

**Sequencing note:** The integrity check is performed first so that wording inconsistencies are resolved before logical analysis begins. Inconsistencies can mask or simulate conflicts; a clean, consistent artefact set makes genuine conflicts easier to identify.

**Outcome:** A list of conflicting requirement pairs, each resolved by adjusting one or both requirements, adding a priority rule, or explicitly accepting the tension as a known trade-off.

**Why it matters for a coding agent:** Undetected conflicts are particularly dangerous because the agent may satisfy all requirements individually but produce a system that fails in the combination. Conflicts that surface during implementation are expensive to resolve.

---

## 5. Dependency Ordering Check

**What it looks for:** Requirements that depend on other requirements, where those dependencies are either implicit, unordered, or inconsistent with the actual execution sequence of the system. Examples include: a processing stage that assumes data produced by an earlier stage; a validation check that assumes all filtering has already been applied; an output file that references fields populated by a later step.

**How it differs from other checks:** The dependency ordering check is not concerned with whether requirements are correct or consistent, but whether they can be satisfied in a valid order. It is the closest check to pipeline architecture design — it maps the requirements onto a directed dependency graph and identifies cycles, unresolved ordering ambiguities, or implicit sequencing assumptions.

**Outcome:** An explicit dependency map for the requirements, with any ordering issues resolved. Where ordering is ambiguous, a definitive sequence is specified. Cycles (A depends on B which depends on A) are identified and broken by refactoring one of the requirements.

**Why it matters for a coding agent:** A coding agent without a clear dependency map may implement stages in the wrong order, attempt to use data that hasn't been produced yet, or create initialisation failures that are difficult to diagnose. This check directly informs the pipeline architecture design step that follows.

---

## 6. Feasibility Check

**What it looks for:** Requirements that may not be achievable given known constraints — technical, data availability, time, or external dependency. This includes requirements that depend on APIs or data sources with unknown or unconfirmed behaviour, requirements with performance targets that may be unachievable given the data volumes involved, and SHOULD HAVE or COULD HAVE items whose complexity may be underestimated.

**How it differs from other checks:** The feasibility check is the only check that evaluates requirements against external reality rather than against each other. It requires domain knowledge and judgment, not just logical analysis.

**Outcome:** A list of potentially infeasible requirements, each assessed against known constraints. Infeasible MUST HAVE requirements are escalated immediately — they represent a fundamental project risk. Infeasible SHOULD HAVE or COULD HAVE requirements are re-prioritised or de-scoped. The Charity Commission API de-scoping is an example of a feasibility issue resolved during requirements work.

**Why it matters for a coding agent:** A coding agent attempting to implement an infeasible requirement will either fail or produce a non-functional implementation. Identifying feasibility issues before the build begins is far cheaper than discovering them during implementation.

---

## 7. Testability Check

**What it looks for:** Requirements that cannot be objectively verified — i.e. where no concrete test exists that would definitively pass or fail. Requirements using vague qualifiers ("as fast as possible", "where appropriate", "if feasible", "reasonable") are not testable and leave implementation decisions to the developer.

**How it differs from other checks:** A requirement can be complete, unambiguous, consistent, non-conflicting, correctly ordered, and feasible — but still not testable if it lacks a measurable criterion. This check is specifically and solely concerned with verifiability.

**Sequencing note:** Placed after conflict and feasibility checks so that requirements which survived those checks can be assessed for testability in their final form. Placed before the minimal set check because non-testable requirements may appear redundant when they are actually necessary but poorly expressed — resolving testability issues first prevents premature trimming.

**Outcome:** A list of non-testable requirements. Each is either rewritten with a measurable criterion (e.g. "as fast as possible" → "completes within 60 seconds for 1,000 suppliers") or explicitly accepted as a qualitative requirement with a defined evaluation method.

**Why it matters for a coding agent:** A coding agent cannot exercise judgment. Requirements that rely on human judgment to evaluate produce implementations that cannot be automatically verified, undermining the value of the BDD scenarios and the independent code review.

---

## 8. Minimal Set Check

**What it looks for:** Redundancy within the artefact set — requirements that are duplicated across artefacts, derivable from other requirements without needing explicit statement, or specified at a level of detail that goes beyond what is necessary to constrain the implementation.

**How it differs from other checks:** Where most checks look for deficiency, the minimal set check looks for excess. Every requirement that remains after this check should be load-bearing — removing it would leave something genuinely unconstrained.

**Sequencing note:** Applied last, once the set is known to be complete, consistent, conflict-free, correctly ordered, feasible, and testable. Premature minimisation risks removing requirements that are actually necessary but whose necessity only becomes clear after the other checks have been applied.

**Outcome:** A trimmed artefact set where each requirement appears once, in the most appropriate place, at the appropriate level of detail. Removed requirements are either consolidated into a single canonical statement or explicitly deleted with justification.

**Why it matters for a coding agent:** Redundant requirements create maintenance burden and introduce risk of inconsistency — if one instance is updated but another is not, the coding agent receives contradictory instructions. A minimal set is also easier for a coding agent to reason over, reducing the risk of misinterpretation.

---

## Notes on Sequencing

The checks are applied in this order deliberately:

- **Blind spot and gap checks first** — there is no value in checking consistency, conflicts, or redundancy in a set that is known to be incomplete
- **Integrity check before conflict check** — textual inconsistencies should be resolved before logical analysis begins; inconsistencies can mask genuine conflicts
- **Dependency ordering after conflict** — dependency relationships are easier to map once conflicts between requirements are resolved
- **Feasibility after dependency ordering** — feasibility of a requirement sometimes depends on its position in the execution sequence
- **Testability check penultimate** — requirements should be in their final form before testability is assessed; non-testable requirements that appear redundant may actually be necessary but poorly expressed
- **Minimal set check last** — redundancy can only be safely identified once the set is complete, consistent, conflict-free, correctly ordered, feasible, and testable

---

## Relationship to BDD Scenarios

The BDD scenarios (Gherkin feature files) are co-artefacts alongside the requirements document. The quality checks apply to both:

- Blind spot and gap checks may reveal missing scenarios as well as missing requirements
- The integrity check explicitly cross-references scenarios against the requirements document and data dictionary
- The conflict check considers logical tensions between scenarios as well as between requirements
- The dependency ordering check verifies that scenario Given/When/Then steps assume a consistent and valid execution order
- The feasibility check considers whether scenarios describe behaviours that can actually be implemented and tested
- The testability check verifies that every scenario has a concrete, observable outcome
- The minimal set check identifies duplicate or derivable scenarios

Issues found in scenarios are treated with the same discipline as issues found in requirements — each is resolved before the code build begins.

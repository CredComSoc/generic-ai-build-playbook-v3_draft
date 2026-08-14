# 08 — Post-Build Protocol

**Confidence: High**

## Purpose

This chapter defines what happens after the Coding Agent declares a Module Build complete. It covers the two-stage post-build session (Stage 1: code review and verification; Stage 2: UAT), the dual code-review pattern (Governor + Engineer), the post-build bolt-on ticketing rule, the retrospective handoff, and the closing KPI framing. The chapter exists because skipping or compressing this protocol is one of the most consistent ways to ship defects.

The post-build session is **not a special phase outside the normal process.** It follows the same warm-cold rhythm, session charter, and handoff note discipline as every other session, but with a predefined checklist of activities.

---

## 1. Why the protocol is two-stage

The post-build phase has two distinct stages, and **their order is mandatory**:

**Stage 1 — Code Review and Verification (before UAT).** The Module Build Coach conducts the commit log analysis, code reviews, verification, and compliance checks. This establishes a "build is accepted" gate. The build must pass Stage 1 before any human UAT begins.

**Stage 2 — User Acceptance Testing (after code review).** Once the build is accepted at Stage 1, the human team conducts UAT. Any changes arising from UAT must follow the post-build bolt-on process (Section 6).

This sequencing exists because **code reviews are relatively cheap and UAT is time-costly.** Running code reviews first means the human team is testing a codebase that has already been verified for spec-compliance and quality. It also establishes a clear acceptance gate that reduces the risk of UAT-triggered changes bypassing the ticket process.

---

## 2. Stage 1 — Code review and verification

The Module Build Coach orchestrates Stage 1. The activities, in order:

### Commit log analysis

The Module Build Coach reads the GitHub repository commit log since the start of the build and synthesises a brief report of:
- Notable changes
- Regressions
- Deviations from the specification

This report is the evidence base for the human-team review. It is committed to `/method/post_build/commit_log_analysis.md`.

### The dual code review (Governor + Engineer)

At least two independent code reviews are conducted, by two different review agents (or the same agent in two distinct sessions with different prompts). The two review types have different focuses and find different classes of defects:

| Review type | Focus | Looks for |
|---|---|---|
| **Governor** | Spec-compliance and traceability | Whether each Gherkin scenario is actually covered by a passing test; whether ADRs are implemented as specified; whether the data dictionary is honoured in the code; missing security-critical ADR implementations |
| **Engineer** | Code quality, performance, security | Concrete code-level issues: queries built with string concatenation, hardcoded secrets, missing error handling, poor abstraction, performance pitfalls |

Additional reviews of either type add coverage at low marginal cost and are encouraged. The canary three-agent review experiment (W24) found that no single agent provides comprehensive coverage but a Governor + Engineer combination gives high confidence at low marginal cost.

The reviews produce findings with **file paths and line references** in the codebase. Findings without specific code references are not valid review outputs.

### Findings synthesis

The Module Build Coach synthesises the Governor and Engineer findings into a single prioritised issue list and presents it to the human team. The list is committed to `/planning/issues.md`.

For each finding, the human team agrees the next action:
- Targeted fix via a Coding Agent prompt (creates a new ticket)
- If flaws are systemic: a Requirements brief to iterate on the specifications and rebuild
- Accept and defer (with explicit justification, logged to the parking lot)

### Critical ADR verification

Before accepting the build as complete, the Module Build Coach verifies that all critical ADRs are implemented. Critical ADRs are those whose absence would create a broken, insecure, or architecturally compromised application — security-critical ADRs are typically critical, as are migration framework / i18n / structured-error-handling ADRs (the canary Tier-1 NFR examples).

If any critical ADR is absent, the build is not done. A new ticket is created and the implementation completed before the build is accepted.

### Test coverage verification

Before closing any feature ticket, the Module Build Coach confirms that **passing automated tests are committed** for that ticket. If no test files are present, the ticket is not done. (Source: canary CP-01.)

### Coding rules compliance verification

The Module Build Coach verifies that the Coding Agent's output complies with the coding rules document, and flags any systematic non-compliance for correction.

---

## 3. Post-build bolt-on tracking

During post-build review, if any changes were made to the codebase that were not covered by the original ticket decomposition (UAT-triggered improvements, operator-experience fixes, ad-hoc additions), the Module Build Coach must log each one to `/planning/issues.md` with:
- A unique ID
- A description of the change
- A note on whether it was ticketed first

This creates an auditable record of post-build bolt-ons and feeds directly into the retrospective.

The rule from `prompts/coding_agent/rules_template.md` Section 6 is the structural prevention: **post-build changes must be ticketed before implementation.** No exceptions. The post-build bolt-on tracking exists as a backstop in case the rule was not followed at the time of the change.

Source: LLM Test Data Generator retrospective FW-03 (post-build bolt-ons must be ticketed) and FW-04 (the issues.md log catches the failures the rule prevents).

---

## 4. Future-proofing checkpoint

If future-proofing or forwards compatibility was identified as a Module Build requirement (typically in the Working Brief or in the NFR group), the Module Build Coach verifies that the build output supports the stated future-proofing goals. This addresses the canary retro F20 issue: future-proofing slipped into the background and was addressed only ad hoc at NFR level.

---

## 5. Reinforce success statements

The high-level success statements agreed at the start of the Module Build (in the Working Brief) are revisited at the close of Stage 1. The Module Build Coach assesses whether the build output meets the success statements and flags any gaps. (Source: canary D-REQ-03 / F18.)

---

## 6. Stage 2 — UAT

UAT begins only after Stage 1 has passed. The human team (typically the founder) exercises the system against the success statements and the Gherkin scenarios.

Any changes arising from UAT must follow the post-build bolt-on process:
1. Create a new ticket in `/planning/tickets/` following the standard template; use the next available ticket number.
2. Commit the ticket before implementing the change.
3. Reference the ticket ID in all commits that implement the change.
4. Flag the change in the commit body with the line: `Post-build bolt-on: [brief reason for the change]`.

Do not implement post-build changes without a ticket. This rule exists because un-ticketed changes create gaps in traceability and make it harder for the Module Build Coach to monitor the build, and harder for the retrospective to identify systemic patterns.

---

## 7. The retrospective handoff

Once Stage 2 is complete, there must be a mandatory **retrospective session** covering the whole Module Build. The retrospective is conducted by the human team with a separate **Retrospective Coaching Agent** — not by the Module Build Coach.

The Module Build Coach's responsibilities are:

1. **Produce the retrospective prompt.** A thorough and appropriate prompt to instantiate the Retrospective Coaching Agent, drawing on the Module Build's specific history.
2. **Assemble handoff materials.** Including the synthesised commit log analysis report (mandatory input), the continuous improvement KPI (the number and severity of issues found in the post-build code review), key repository artefacts, and daily state documents.
3. **Produce the Programme Coach report.** After the human team completes the retrospective, they bring back the artefacts produced. The Module Build Coach works with the human team to synthesise these into a report for the Programme Coach. A key feature of the report is a MoSCoW chart capturing lessons learned and playbook improvement requirements.

The retrospective session cannot be closed until the Programme Coach report is complete.

The Programme Coach then runs the **retrospective intake protocol** (`prompts/programme_coach/retrospective_intake.md`) to translate the retrospective findings into MoSCoW-classified FW-numbered improvements that flow into the playbook backlog.

### Retro document commit as a standard rule

Every Module Build retrospective document and the final Programme Coach report must be committed to the Module Build repository. This is a governance decision that applies to all Module Builds. Source: canary D-ART-01.

---

## 8. What a good retrospective looks like

The canary coaching retrospective (`_INPUTS/retro_canary_coaching_2026-03-17.md`, 17 March 2026) is the worked exemplar of a good retrospective. It is the operational standard the playbook expects future retrospectives to meet.

Properties of the canary retrospective that make it good:

- **Concise enough to be read end-to-end.** ~370 lines covering four sessions; not so long that the reader skims; long enough to capture the substantive content.
- **Structured with explicit verdicts on each item.** Every item carries one of: Keep / Qualify / Discard / Accept / Park / Significant / Acceptable / Minor — not just "noted".
- **CP-numbered improvements that translate directly into prompt/playbook changes.** CP-01 through CP-07 are numbered, sourced (each cites the W and F items it addresses), and immediately actionable. They became the v6 master prompt iteration.
- **Decision items numbered separately by area** (D-REQ-XX requirements, D-WMP-XX working method protocol, D-GOV-XX governance, D-ART-XX artefacts). Each decision has a verdict and notes.
- **A Coverage Review step.** After the main retro is confirmed, a coverage analysis maps every win and failure item to a carry-forward decision. Items with no carry-forward are surfaced as gaps and routed to the next retrospective intake.
- **Both wins and losses are first-class.** The retro records 24 wins (W1-W24) as well as 30 issues (F1-F30). The wins inform what to preserve; the issues inform what to fix.
- **Sharpening of existing items.** Items that were initially recorded one way and later sharpened in light of new evidence (W15 sharpening on ADR citability; F4 / F23 sharpening from code-review evidence) are recorded as such, not silently revised.

The existence of this document directly enabled the v6 master prompt iteration. A retrospective that produces only abstract observations (rather than CP-numbered, sourced, actionable improvements) cannot drive prompt or playbook evolution.

---

## 9. The continuous improvement KPI — the orienting principle

The KPI framing from the canary retrospective (CP-05, 17 March 2026) governs the whole post-build protocol and the retrospective that follows. Reproduced verbatim:

> *"The number and severity of issues found in the post-build code review is the primary KPI for the quality of the entire build process. Each retrospective should include the question: what changes to the specs, prompts, or rules would have prevented the top three findings in this review? The long-term direction is zero issues. The direction is a perfect build."*

A perfect build is the direction, not the expectation. The point of stating it is to orient the post-build review and the retrospective consistently toward the upstream changes that move the system in that direction.

Every retrospective must ask, of the top three findings: *what change to a spec, prompt, or rule would have prevented this?* If the answer is no change is possible, the finding belongs to the long tail. If the answer is a concrete change, it belongs in the playbook backlog (`playbook_backlog.md`) via the retrospective intake protocol.

The Module Build Coach is responsible for ensuring the KPI is computed and surfaced in the retrospective handoff materials. The Programme Coach is responsible for ensuring the KPI question is asked of every retrospective.

---

*See `playbook/02_warm_cold_rhythm.md` for the warm-cold discipline that the post-build session inherits; `playbook/06_requirements_method.md` for the requirements method whose quality is being measured; `playbook/10_programme_layer.md` Section 7 for the retrospective intake protocol; `prompts/module_build_coach/post_build.md` for the operational prompt module; `_INPUTS/retro_canary_coaching_2026-03-17.md` for the worked exemplar of a good retrospective.*

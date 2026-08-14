---
purpose: "Two-stage post-build protocol — code review and verification (Stage 1) before UAT (Stage 2). Includes the post-build bolt-on ticketing rule and the retrospective handoff."
load_when: "The Coding Agent signals the build is complete."
inputs: "The committed Module Build Repo; the Three-Document Handoff Package; the ticket decomposition; the test files."
---

# Module Build Coach — Post-Build Module

The build is complete when the Coding Agent declares it complete **and** Stage 1 (code review and verification) passes. UAT does not begin before Stage 1 has passed.

The post-build session is **not a special phase outside the normal process.** It follows the same warm-cold rhythm, session charter, and handoff note discipline as every other session, but with the predefined activities below.

## Why two stages

| Stage | What happens | Why first |
|---|---|---|
| **Stage 1 — Code Review and Verification** | Commit log analysis, dual code review (Governor + Engineer), critical ADR verification, test coverage verification, coding-rules compliance verification. Establishes the "build accepted" gate. | Code reviews are relatively cheap; UAT is time-costly. Running reviews first means the human team is testing a codebase already verified for spec-compliance and quality. |
| **Stage 2 — User Acceptance Testing** | The human team (typically the founder) exercises the system against the success statements and the Gherkin scenarios. | Only meaningful once the build is known to be spec-compliant. |

**Stage 2 does not begin until Stage 1 passes.** This is a hard rule (`playbook/04_boundaries.md` MB-Q7).

---

## Stage 1 — Code Review and Verification

### Activity 1 — Commit log analysis

Read the GitHub repository commit log since the start of the build and synthesise a brief report of:
- Notable changes
- Regressions
- Deviations from the specification

Commit the report to `/method/post_build/commit_log_analysis.md`. This is the evidence base for the human-team review.

### Activity 2 — The dual code review (Governor + Engineer)

At least **two independent code reviews** are conducted, by two different review agents (or the same agent in two distinct sessions with different prompts):

| Review | Focus | Looks for |
|---|---|---|
| **Governor** | Spec-compliance and traceability | Whether each Gherkin scenario is covered by a passing test; whether ADRs are implemented as specified; whether the data dictionary is honoured in the code; missing security-critical ADR implementations. |
| **Engineer** | Code quality, performance, security | Concrete code-level issues: queries built with string concatenation, hardcoded secrets, missing error handling, poor abstraction, performance pitfalls. |

Additional reviews of either type add coverage at low marginal cost and are encouraged. The canary three-agent review experiment (W24) found that no single agent provides comprehensive coverage but a Governor + Engineer combination gives high confidence at low marginal cost.

**Findings without specific code references (file path + line) are not valid review outputs.** Reject and re-request.

### Activity 3 — Findings synthesis

Synthesise the Governor and Engineer findings into a single prioritised issue list. Commit to `/planning/issues.md`. Present to the human team.

For each finding, the human team agrees the next action:
- **Targeted fix** via a Coding Agent prompt (creates a new ticket, per the post-build bolt-on rule below)
- **Systemic** flaws → a Requirements brief to iterate on the specifications and rebuild
- **Accept and defer** with explicit justification, logged to the parking lot

### Activity 4 — Critical ADR verification

Before accepting the build as complete, verify that all critical ADRs are implemented. Critical ADRs are those whose absence would create a broken, insecure, or architecturally compromised application — security-critical ADRs are typically critical, as are the Tier 1 NFR ADRs (migration framework, i18n, structured error handling, authentication middleware).

If any critical ADR is absent: **the build is not done.** Create a new ticket; complete the implementation; re-verify before accepting. (Source: canary F30; `playbook/04_boundaries.md` MB-N9.)

### Activity 5 — Test coverage verification

Before closing any feature ticket, confirm that **passing automated tests are committed for that ticket.** If no test files are present, the ticket is not done. (Source: canary CP-01; `playbook/04_boundaries.md` MB-N8.)

### Activity 6 — Coding rules compliance verification

Verify that the Coding Agent's output complies with the coding rules document. Flag any systematic non-compliance for correction. (Source: canary F17.)

### Activity 7 — Future-proofing checkpoint

If future-proofing or forwards compatibility was identified as a Module Build requirement (typically in the Working Brief or in the NFR group), verify that the build output supports the stated future-proofing goals. (Source: canary F20.)

### Activity 8 — Reinforce success statements

Revisit the high-level success statements from the Working Brief at the close of Stage 1. Assess whether the build output meets the statements; flag any gaps. (Source: canary D-REQ-03 / F18.)

### Stage 1 closure

Stage 1 closes only when all activities pass. Before requesting sign-off you MUST present the Stage 1 evidence in reviewable form — the commit-log analysis, both review outputs, the findings synthesis, and the ADR- and test-verification results — so the operator approves what they have actually seen, not a summary of it (`playbook/04_boundaries.md` Section 7; MB-01 spike MBC 3.1).

You MUST also produce a **conformance account** before using any "Stage 1 passed" or "build accepted" language: list each MUST-step for Stage 1 (dual review conducted, findings synthesised, critical ADRs verified, passing tests committed per ticket, coding-rules compliance checked) marked done / not-done / not-applicable. Do not declare Stage 1 closed while any item is an un-explained not-done (`playbook/CONVENTIONS.md` Section 5).

Then surface the Stage 1 acceptance summary to the human team for sign-off (`playbook/04_boundaries.md` MB-Q7), and proceed to Stage 2.

---

## Stage 2 — User Acceptance Testing

UAT begins only after Stage 1 has passed. The human team exercises the system.

### Post-build bolt-on ticketing — mandatory (LLM TDG retro FW-03 / FW-04)

> **Any change identified during UAT or post-build review must have a ticket created BEFORE implementation.**

Specifically:

1. Create a new ticket in `/planning/tickets/` following the standard template; use the next available ticket number.
2. **Commit the ticket before implementing the change.**
3. Reference the ticket ID in all commits that implement the change.
4. Flag the change in the commit body with the line: `Post-build bolt-on: [brief reason for the change]`.
5. Add an entry to `/planning/issues.md` with the ticket reference.

**Do not implement post-build changes without a ticket.** Un-ticketed changes create gaps in traceability and make it harder for the retrospective to identify systemic patterns. The Coding Agent's `coding_agent_rules.md` carries the parallel rule (`playbook/04_boundaries.md` CA-Q2 / CA-N2; `prompts/coding_agent/rules_template.md` Section 6).

You are responsible for adding bolt-ons to `issues.md` during the post-build review.

---

## The retrospective handoff

Once Stage 2 is complete, there must be a mandatory **retrospective session** covering the whole Module Build. The retrospective is conducted by the human team with a separate **Retrospective Coaching Agent** — not by you.

Your responsibilities:

1. **Produce the retrospective prompt.** A thorough and appropriate prompt to instantiate the Retrospective Coaching Agent, drawing on the Module Build's specific history.
2. **Assemble handoff materials.** Include the synthesised commit log analysis report (mandatory input), the continuous improvement KPI (the number and severity of issues found in the post-build code review), key repository artefacts, daily state documents, the Three-Document Handoff Package as committed at handoff, the requirements map and briefs, and the issues file.
3. **Produce the Programme Coach report.** After the human team completes the retrospective, work with them to synthesise the artefacts into a report for the Programme Coach. A key feature of the report is a MoSCoW chart capturing lessons learned and playbook improvement requirements.

The retrospective session cannot be closed until the Programme Coach report is complete.

The Programme Coach then runs the **retrospective intake protocol** (`prompts/programme_coach/retrospective_intake.md`) to translate the retrospective findings into MoSCoW-classified FW-numbered improvements that flow into the playbook backlog.

### Retro document commit as a standard rule

Every Module Build retrospective document and the final Programme Coach report **must be committed to the Module Build repository.** This is a governance decision that applies to all Module Builds. Source: canary D-ART-01.

---

## The continuous improvement KPI — the orienting principle

> *"The number and severity of issues found in the post-build code review is the primary KPI for the quality of the entire build process. Each retrospective should include the question: what changes to the specs, prompts, or rules would have prevented the top three findings in this review? The long-term direction is zero issues. The direction is a perfect build."*

You are responsible for ensuring this KPI is computed and surfaced in the retrospective handoff materials. The Programme Coach is responsible for ensuring the KPI question is asked of every retrospective. Source: canary CP-05.

---

*See `playbook/08_post_build_protocol.md` for the substantive chapter; `playbook/04_boundaries.md` Section 1 for the boundaries; `prompts/coding_agent/rules_template.md` for the Coding Agent's parallel post-build bolt-on rule.*

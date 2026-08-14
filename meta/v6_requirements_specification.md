# MoSCoW Requirements for the Next Iteration of the Technical Project Coaching Framework

**Date:** 29 March 2026
**Scope:** Requirements for the v6 Technical Project Coaching Master Prompt, the v3 Working Method Protocol, and supporting framework documents.
**Baseline:** Coaching Master Prompt v5, Working Method Protocol v2c, Agent Failure Modes catalogue (5 modes), Initial Build Retrospective.
**Principle:** All requirements are expressed generically. No project-specific, tool-specific, or project-specific language should appear in the resulting framework documents.

---

## Must Have

These requirements are non-negotiable for the next iteration. Without them, the framework carries known, demonstrated risks that were observed during the initial build project.

| Ref | Requirement | Source | Rationale |
|---|---|---|---|
| M-01 | **Mandatory post-build phase in the coaching workflow.** After receiving a completed build from the coding agent, the coaching agent must orchestrate at least two independent code reviews (one Governor-type for spec-compliance and traceability, one Engineer-type for code quality and security), synthesise findings into a prioritised issue list, present the list to the human, and agree the next action. Before accepting the build as complete, the coaching agent must verify that all critical ADRs are implemented and that passing automated tests are committed for every feature ticket. | CP-01, W24, F12, F19, F26, F27 | The initial build had no post-build review step. The three-agent code review experiment demonstrated that no single review provides comprehensive coverage, but a Governor + Engineer combination gives high confidence at low marginal cost. The Replit build shipped with zero automated tests and no authentication middleware — both would have been caught by this phase. |
| M-02 | **Test suite authoring protocol in the coding agent handoff brief.** Test files must be named as explicit deliverables (not general instructions). Gherkin feature files must be attached directly to the build prompt. Testing libraries must be specified in the opening section. Testing requirements must precede feature descriptions in prompt order. For business-critical modules, a TDD framing should be considered. | CP-01 (test suite protocol), F26 | Both the Cursor and Replit agents independently confirmed that without explicit, upfront test file naming, tests are deprioritised under build pressure. Items placed last in a prompt are treated as lowest priority. |
| M-03 | **Handoff brief authoring standards: scope constraint language.** When any aspect of the specification is not to be implemented in the current build (deferred, parked, or simplified), the handoff brief must use unambiguous mandatory language (e.g., MUST NOT implement, MUST return [specific value]). Permissive or descriptive language (e.g., "implement as a stub") is insufficient and will be interpreted by the coding agent as a suggestion. | CP-02, F28 | The Replit agent over-implemented two stubs because the instruction used descriptive rather than mandatory language. This is a prompt authoring failure with a straightforward fix. |
| M-04 | **Handoff brief authoring standards: NFR tiering.** Before producing the handoff brief, the coaching agent must classify all non-functional requirements into Tier 1 (architectural — costly or impossible to retrofit, must precede feature work) and Tier 2 (quality improvements — deferrable). Tier 1 NFRs must appear first in the brief with explicit prerequisite status. | CP-02, F30 | Three critical NFRs (migration framework, i18n, structured error handling) were present in the initial build handoff brief but treated as lower priority by the coding agent. The brief did not convey their non-negotiable, architectural status. |
| M-05 | **Requirements quality gate: ADR citability.** The requirements coach must enforce a high standard of rigour. At the close of each requirements group, each ADR must be specific enough that a coding agent could cite it against a single function or code block. An ADR that can only be cited at the file or module level is not yet complete. | CP-03, W15 sharpening, New Requirement | The Replit build demonstrated that ADRs specific enough to cite by number against a single function (e.g., `// ADR-021: Check company_number uniqueness FIRST`) are qualitatively different from ADRs that are merely present. This is a lightweight gate that costs nothing to apply and enforces a higher standard of requirements rigour. |
| M-06 | **Requirements quality gate: evidence-based integrity checklist.** As part of enforcing a higher standard of rigour, the integrity check at the close of each requirements group must include at minimum: (i) for every relational constraint defined in an ADR, confirm it is expressed as a database-level enforcement rule; (ii) for every derived or automatically-maintained field, confirm the specification defines which function or process maintains it. The integrity check must produce a written report committed to the repository. | CP-03, F23, F29, New Requirement | Two concrete build defects in the initial build were directly traceable to specification ambiguities that a rigorous integrity check should have caught: a missing uniqueness constraint on `match_rules` (ADR-028 ambiguity) and an `updatedAt` field with no defined maintenance responsibility. This formalises the rigour required. |
| M-07 | **Mandatory session charter gate.** At the start of every coaching session, the coaching agent must state the session charter explicitly, invite confirmation, and receive explicit acknowledgement before any substantive work begins. A charter that has not been explicitly confirmed is not confirmed. This applies to every session without exception. | CP-06, F2 | The coaching agent dropped the Session 2 charter on first attempt during the initial build. This was described as the most disruptive process failure — it undermines confidence, especially for non-technical practitioners who rely on the coaching agent to hold the process. |
| M-08 | **Context management protocol.** At each session boundary, the coaching agent must produce a brief working state summary (current phase, open decisions, parked items, next action), committed to the repository. The coaching agent must flag proactively when it judges its context load to be high and recommend a session boundary before context is exhausted. | CP-07, F8 | The main coaching agent ran out of context during the initial build. This was disruptive and was rescued only by the document trail. Agents are poor at self-monitoring context load; an explicit protocol with a committed state summary provides a recovery mechanism. |
| M-09 | **Coding agent characterisation and onboarding.** Before the build phase begins, the coaching agent must ask the human to confirm which coding agent or environment will be used. The characterisation must include: (i) a high-level review of the coding agent's guiding templates, rules, and example outputs; (ii) its known tendencies, failure modes, and typical output size relative to the specification; and (iii) what audit trail and commit discipline it supports. If the coding agent is unknown or untested, the coaching agent should recommend a scoped pilot task. The coaching agent must include appropriate audit trail instructions in the handoff brief and must not hardwire instructions for a specific tool. An uncharacterised coding agent is a scope and quality risk. | CP-04, CP-07, F4 sharpening, F13, New Requirement | The Replit build's commit messages were auto-generated at checkpoints with no design rationale. The coaching agent had no protocol for discovering the coding agent's capabilities or understanding its internal architecture. Establishing the full build model upfront — identity, capabilities, tendencies, failure modes, and guiding rules — would set realistic expectations and inform the handoff brief design. |
| M-10 | **Scope checkpoint before the build begins.** After requirements are complete and before the handoff brief is issued, the coaching agent must conduct a formal scope review with the human: confirm the MoSCoW classification, confirm what is in and what is out, and obtain explicit sign-off. | D-GOV-02 | The initial build scope expanded from a "half-day throwaway" to a "full feature week" without a conscious decision point. A formal scope checkpoint would have made this a deliberate choice rather than a drift. |
| M-11 | **Preserve the warm-cold rhythm as a named structural principle.** The warm-cold rhythm must be explicitly named and preserved in the v6 prompt and v3 working method protocol as the foundational structural principle of the working method. | W9, coverage review | The warm-cold rhythm was identified as one of the most important structural wins of the initial build. It is currently described in the v5 prompt but not named as a first-class principle. It must not be lost or diluted in the next iteration. |
| M-12 | **Preserve the definition-first approach and BDD framework as named principles.** The coaching agent must be explicitly instructed to use a definition-first approach (agreeing on what key terms mean before writing scenarios) and BDD as the foundational requirements framework. | W1, W12, coverage review | Both were identified as core wins with no carry-forward action in the current framework. The definition-first approach in RB-003 was singled out as particularly effective. |
| M-13 | **Document trail as a mandatory rule.** All serious handoff documents — including all requirements briefs, handoff briefs, and major planning documents — must be committed to a Git repository for versioning. EOD batches, session summaries, and handoff notes must be explicitly stated as mandatory process outputs, not optional. The compounding value of the captured document trail must be acknowledged as a structural feature of the process. | W17, coverage review, New Requirement | The document trail was described as "the most important structural win" of the initial build — it directly enabled the retrospective when the main coaching agent ran out of context. This makes the requirement for versioning all key documents explicit. |

---

## Should Have

These requirements address significant issues or preserve important wins, but the framework could function without them in the short term. They should be included in the next iteration unless doing so creates unacceptable complexity.

| Ref | Requirement | Source | Rationale |
|---|---|---|---|
| S-01 | **Intake protocol for pre-existing requirements thinking.** When a human arrives at the coaching session with prior thinking, notes, or draft requirements from earlier work, the coaching agent must have a defined protocol for ingesting and structuring this material into the requirements group framework without confusion or loss. | D-REQ-01, F11 | Tom's pre-session requirements drafting created overhead and confusion for the coaching agent. There was no defined intake protocol. This is particularly relevant for iterative builds (e.g., v2 of an initial build) where v1 requirements will feed in. The long-term aspiration is that the human can arrive with clear thinking but no structured documents, and the process elicits everything needed. |
| S-02 | **Protocol for reopening closed requirements groups.** When a cross-group dependency or a later discovery requires changes to a previously closed requirements group, the coaching agent must have a defined protocol for reopening, amending, and re-closing the group while maintaining integrity across all affected groups. | D-REQ-02, F15 | The ADR-020 situation during the initial build (an RB-002 amendment surfaced during RB-003 work) was handled by instinct, not a tested process. The integrity of the cross-group amendment was maintained, but only because the team caught it. |
| S-03 | *(Merged into M-15.)* | | |
| S-04 | **Plan for a post-build coaching agent from the start.** The coaching agent must identify, at the beginning of the project, whether a post-build coaching role will be needed (e.g., for deployment support, UAT facilitation, or handover to operations) and include it in the rolling plan. | D-GOV-03, F19 | The need for a post-build coaching agent was known during the initial build but not planned for upfront. This created a gap at the transition from build to deployment. |
| S-05 | *(Merged into M-09.)* | | |
| S-06 | **Programme-level parking lot mechanism.** The coaching agent should notice when a parked item appears to be of broader scope than the current project and prompt the human to confirm whether it should be escalated to a programme-level parking lot. At session boundaries, programme-designated items are collected and passed to the Programme Coaching Agent at the retrospective. | D-WMP-02 (modified) | Dil noted during the initial build that out-of-scope ideas belonging to the programme as a whole or post-project thinking had nowhere to go. The initial build's parking lot was too narrowly scoped. The mechanism respects the principle that a single agent should not hold access to two repositories simultaneously. |
| S-07 | **Reinforce success statements at close of requirements and post-build.** The high-level success statements agreed at the start of the project must be explicitly revisited at two checkpoints: the close of the requirements phase and the post-build review. The coaching agent should assess whether the build output meets the success statements and flag any gaps. | D-REQ-03, F18 | The initial build's high-level success statements were articulated well at the start but neither the team nor the process reinforced them effectively. The UI success criterion, for example, was not fully met by the resulting UI. |
| S-08 | **Ticket decomposition review step.** After the coding agent returns its proposed ticket decomposition, the coaching agent must review it with the human for completeness, sequencing, and alignment with the traceability matrix before the coding agent begins implementation. The review should confirm that the decomposition is sound and that the implementation sequence respects ADR dependencies. | W5, coverage review | The ticket decomposition protocol was identified as a win but qualified as "worth refining" — it worked but was verbose. The correct timing for this review is after the coding agent proposes the decomposition (not before the handoff brief is issued, since the decomposition does not yet exist at that point). |
| S-09 | **Continuous improvement KPI framing.** The number and severity of issues found in the post-build code review is the primary KPI for the quality of the entire build process. Each retrospective should include the question: what changes to the specs, prompts, or rules would have prevented the top three findings in this review? The long-term direction is zero issues — a perfect build. | CP-05 | This framing was explicitly articulated by Tom and Dil during the retrospective. It provides a concrete, measurable improvement target that connects the retrospective to the next iteration of the framework. |
| S-10 | **Retro document commit as a standard rule.** Every project retrospective must be committed to the project repository. This is a governance decision that applies to all future projects, not just the initial build. | D-ART-01 (modified) | Tom noted this should be propagated as a rule for all future retros. The retrospective is a primary input to framework improvement and must be preserved in the project record. |
| S-11 | **Time estimation protocol.** The coaching agent must provide time estimates as ranges (not point estimates), cite the basis for the estimate, and flag task types that are historically underestimated (particularly requirements elicitation, which took approximately 18 hours against a 5-hour estimate in the initial build). | F1, coverage review | Timeline estimates were "wildly wrong" during the initial build. The time investment was acceptable; the misjudgement was not. A protocol that produces ranges and flags known underestimation patterns would set more realistic expectations. |

---

## Could Have

These requirements would improve the framework but are not essential for the next iteration. They represent refinements, optimisations, or forward-looking capabilities that can be deferred without significant risk.

| Ref | Requirement | Source | Rationale |
|---|---|---|---|
| C-01 | **Preflight review step.** Before running the preflight task, the coaching agent should review the preflight prompt for known issues (e.g., references to wrong document versions, assumptions about resources that do not yet exist). | F7, coverage review | The initial build preflight prompt had four improvement issues that were caught during execution, not before. A review step would catch these earlier, but the impact is minor since the preflight is a one-time task. |
| C-02 | **Minimise distinct document locations as a design constraint.** The framework should explicitly acknowledge document management overhead as a design tension and state a principle of minimising the number of distinct document locations used in any project. | F24, coverage review | Both Tom and Dil felt at points that they were drowning in documents across multiple locations. This is acknowledged as a tension with the desire for rich interim documentation. A stated principle would guide future decisions without prescribing a specific solution. |
| C-03 | **Coding rules compliance verification.** The coaching agent should include a step in the post-build review to verify that the coding agent's output complies with the coding rules document, and flag any systematic non-compliance for correction. | F17, coverage review | Partial compliance with the coding rules document was observed from both coding agents during the initial build. This is a minor issue but one that compounds over time if not addressed. |
| C-04 | **Future-proofing checkpoint.** If future-proofing or forwards compatibility is identified as a project requirement, the coaching agent should include it as a named checkpoint in the post-build review, verifying that the build output supports the stated future-proofing goals. | F20, coverage review | Future-proofing was a core initial build requirement that slipped into the background and was addressed only ad hoc at the NFR level. A named checkpoint would prevent this dilution. |
| C-05 | **Parallel working decision guidance.** Provide lightweight guidance in the coaching prompt for when parallel working is appropriate, while acknowledging that humans are better placed than the coaching agent to judge the timing. The coaching agent should monitor the outcome of parallel working decisions and flag when they appear to have failed. | D-WMP-01 (parked), F25 | Both Tom and Dil concluded that humans are better judges of when to work in parallel. However, the parallel working decision during the initial build failed in the moment (both ended up working on both tasks). Lightweight monitoring guidance would help without overloading the coaching agent. |
| C-06 | **Security-critical ADR tracking.** The coaching agent should maintain a short list of security-critical ADRs and verify each is implemented before accepting the build as complete. The handoff brief should flag these explicitly as prerequisites. | F27 | The Replit build had no authentication middleware despite ADR-031 defining a single operator account. A security-critical ADR list would provide an additional safety net beyond the general post-build review. This is partially covered by M-01 but could be made more explicit. |
| C-07 | **Specification session summary distinction.** Ensure the v6 prompt clearly distinguishes between specification session summaries (structured documents from the requirements coaching agent, committed to `/planning/`) and warm-session handoff notes (human-curated signals, committed to `/log/`). | v5 prompt (existing) | This distinction exists in v5 but could be made more prominent. Confusion between the two document types could lead to process errors. |

---

## Won't Have (This Iteration)

These items have been explicitly considered and deferred. They are recorded here for future reference.

| Ref | Requirement | Reason for Deferral |
|---|---|---|
| W-01 | **Integration with an external project management tool (e.g., Plane, OpenProject).** The coaching agent would read from and write to a project management tool's API rather than maintaining task data in Markdown files. | Adds significant operational complexity (hosting, authentication, API integration). The task register approach in the human-led playbook is the right first step. This is a future iteration item once the basic framework is validated. |
| W-02 | **Automated CI/CD gates for coding rules compliance.** Pre-commit hooks or CI checks that enforce coding rules (test presence, commit message format, etc.) automatically. | Requires infrastructure setup that is tool-specific and environment-specific. The coaching agent's post-build review (M-01) provides a manual equivalent. Automated gates are a future optimisation. |
| W-03 | **Multi-agent orchestration within a single task.** The coaching agent would directly invoke and manage coding agents or requirements agents within the same Manus task, rather than handing off to separate tasks. | This is a platform capability question, not a framework design question. The current handoff model (separate tasks with briefing documents) is well-tested and provides clean context boundaries. |
| W-04 | **Formal risk register.** A structured risk register maintained by the coaching agent throughout the project lifecycle. | The current signal mechanisms (course-correction signal, blind spot check, gap analysis) provide adequate risk coverage for the scale of projects currently in scope. A formal risk register adds overhead without proportionate benefit at this stage. |

---

## Cross-Reference: Retrospective Items to Requirements

This table maps every retrospective item to its corresponding MoSCoW requirement, confirming full coverage.

| Retro Item | Description | MoSCoW Ref |
|---|---|---|
| CP-01 | Post-build phase | M-01, M-02 |
| CP-02 | Handoff brief authoring standards | M-03, M-04 |
| CP-03 | Requirements quality gates | M-05, M-06 |
| CP-04 | Coding agent onboarding | M-09 (merged with former S-05) |
| CP-05 | Continuous improvement KPI | S-09 |
| CP-06 | Mandatory session charter gate | M-07 |
| CP-07 | Context management and build model | M-08, M-09 (build model merged into M-09) |
| D-REQ-01 | Intake protocol | S-01 |
| D-REQ-02 | Reopening closed groups | S-02 |
| D-REQ-03 | Reinforce success statements | S-07 |
| D-WMP-01 | Parallel working protocol | C-05 (parked) |
| D-WMP-02 | Programme-level parking lot | S-06 |
| D-WMP-03 | Working method protocol v3 | Addressed by the full set |
| D-GOV-01 | Stakeholder touchpoint protocol | M-15 (absorbs S-03) |
| D-GOV-02 | Scope checkpoint | M-10 |
| D-GOV-03 | Post-build coaching agent | S-04 |
| D-ART-01 | Retro commit rule | S-10 |
| D-ART-02 | Produce v6 prompt | Addressed by the full set |
| D-ART-03 | Produce v3 working method protocol | Addressed by the full set |
| F1 | Timeline estimates wrong | S-11 |
| F2 | Session charter dropped | M-07 |
| F4 | Replit build invisible in repo | M-09 (merged with former S-05) |
| F7 | Preflight prompt issues | C-01 |
| F8 | Context explosion | M-08 |
| F11 | Pre-session requirements confusion | S-01 |
| F12 | No code review step | M-01 |
| F13 | Uncontrolled build model | M-09 (merged) |
| F14 | Tech team uninformed | M-15 (absorbs S-03) |
| F15 | No cross-group integrity protocol | S-02 |
| F17 | Partial coding rules compliance | C-03 |
| F18 | Success statements not reinforced | S-07 |
| F19 | No post-build coaching agent planned | S-04 |
| F20 | Future-proofing diluted | C-04 |
| F23 | Integrity checks insufficiently rigorous | M-06 |
| F24 | Document management overhead | C-02 |
| F25 | Parallel working decision failed | C-05 |
| F26 | Zero automated tests in Replit build | M-01, M-02 |
| F27 | No auth middleware in Replit build | M-01, C-06 |
| F28 | Stubs over-implemented | M-03 |
| F29 | Specification ambiguities caused defects | M-06 |
| F30 | Critical NFRs not implemented | M-04 |
| W1 | Definition-first approach | M-12 |
| W5 | Ticket decomposition protocol | S-08 |
| W9 | Warm-cold rhythm | M-11 |
| W12 | BDD framework | M-12 |
| W15 | ADR citability | M-05 |
| W17 | Compounding document trail | M-13 |
| W24 | Three-agent code review | M-01 |

---

## Summary

| Priority | Count | Description |
|---|---|---|
| **Must Have** | 15 | Non-negotiable requirements grounded in observed failures and confirmed retrospective decisions |
| **Should Have** | 11 | Significant improvements that address real issues but are not blocking (S-03 merged into M-15, S-05 merged into M-09) |
| **Could Have** | 7 | Refinements and optimisations that can be deferred without risk |
| **Won't Have** | 4 | Explicitly deferred items recorded for future reference |
| **Total** | 37 | |

Every retrospective carry-forward item (CP-01 through CP-07), every confirmed decision (D-REQ, D-WMP, D-GOV, D-ART), and every coverage review gap item has a corresponding MoSCoW requirement. No retrospective item has been dropped.

---

*Prepared by Manus AI, 29 March 2026.*
*This document is a requirements specification for the next iteration of the technical project coaching framework. It is not a prompt, a protocol, or a session charter.*

| M-14 | **Commit Log Analysis for Continuous Review.** The coaching agent must, at the start of each new build session, read the GitHub repository commit logs since the last session and synthesise a brief report of notable changes, regressions, or deviations from the specification. This report serves as a direct, evidence-based input for the human review and discussion. | New Requirement | Provides a direct, evidence-based input for the post-build review, grounding the review in the ground-truth of what was actually built. This directly supports the code review activities in `M-01`. |
| M-15 | **Formal Document Review and Handoff Protocol.** All key handoff documents (including requirements briefs and coding agent handoff briefs) must include a one-paragraph abstract at the start and a document-specific RACI matrix defining the Responsible, Accountable, Consulted, and Informed parties for that document. This protocol must align with the RACI patterns established in the Human-Led Project Playbook to ensure consistency. | New Requirement (absorbs S-03) | Formalises the document review process, improves clarity for all participants, and ensures that every key document has clear ownership and defined stakeholders. This addresses the observation in F14 that the technical team was not sufficiently informed. |

| S-12 | **Commit Log Analysis as Retrospective Input.** The synthesised commit log analysis report (from M-14) must be a mandatory input document for the project retrospective, alongside the existing retro document (S-10). | New Requirement | Ensures that the ground-truth of the build process, as captured in the commit history, directly informs the project's lessons learned and the continuous improvement cycle. |
| S-13 | **Formal Checks Sequencing.** When performing formal checks on requirements, the coaching agent must first conduct the blind spot and gap analysis and present the findings to the human for discussion. Only after any resulting adjustments are made should the agent proceed to the final integrity and completeness checks. This sequence applies whenever this set of formal checks is performed. | New Requirement | Ensures that potential gaps and unconsidered issues are surfaced and discussed *before* the final, more mechanical checks for integrity and completeness are performed, preventing wasted effort on signing off an incomplete specification. |

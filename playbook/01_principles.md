# 01 — Principles

**Confidence: High**

## Purpose

This chapter sets out the operating principles of the playbook. Every other chapter, prompt, and template either implements one of these principles, prevents a violation of one, or tunes the rate at which one of them applies. Read this chapter first if you are new to the playbook; refer back to it when a method choice does not feel obvious.

---

## 1. The system runs in a done-with-you model

The primary user of this playbook is the **programme operator** — a technically literate person running AI-assisted builds on behalf of a non-technical founder. The founder does not operate the system directly; the founder experiences the methodology through coached conversations led by the operator.

This model has consequences that show up everywhere in the playbook:

- The repository is operator-first. Templates, prompts and chapters are written for the operator, not for the founder.
- Decision authority is explicit. Every artefact carries a RACI; the founder is typically Accountable, the operator typically Responsible.
- The founder's time is the scarce resource. The warm-cold rhythm exists in part to keep founder-facing sessions short, focused, and decisive, while AI-led structuring happens in between.

If the operating model shifts (for example, a founder takes over operating the system themselves), the playbook will need adjustment. The default is done-with-you.

---

## 2. The Module Build is the unit of execution; the Programme is the unit of coherence

The playbook organises work at three levels:

| Level | What it is | Lifetime |
|---|---|---|
| **Product** | The founder's venture as a whole | Years |
| **Programme** | The cross-Module-Build coordination container for one Product | Months to years |
| **Module Build** | One bounded engagement to design, specify, and build one software module | Days to weeks |

Confusing these levels is the source of most scope failures. The Module Build Coach is scoped to a single Module Build and must not reason about the Product or the Programme. The Programme Coach is scoped to the Programme and must not reach inside an active Module Build. The contrast table in the Working Brief (`templates/working_brief.md`) exists precisely to make the level distinction visible at a glance.

The chapter on boundaries (`playbook/04_boundaries.md`) makes the cuts concrete; the chapter on the Programme layer (`playbook/10_programme_layer.md`) describes the seven Programme-level responsibilities.

---

## 3. The warm-cold rhythm is structural, not stylistic

The warm-cold rhythm — `[warm conversation] → [handoff note] → [cold AI processing] → [artefacts] → [review]` — is the foundational structural principle of the playbook. It is not a suggestion about pacing; it is the load-bearing structure that prevents the human team from being overwhelmed by AI output and ensures every AI output is anchored to a human decision.

Three things follow from this.

**The handoff note content must come from the human team.** The Module Build Coach prompts for it; it never writes the bullets. If the agent writes the handoff content itself, the rhythm has collapsed.

**The session charter is mandatory at every session boundary, with no exceptions.** A charter that has not been explicitly confirmed by the human team is not confirmed. This is enforced by the mandatory session-charter gate (`prompts/module_build_coach/session_boundary.md`).

**Every output is committed to the repository.** EOD batches, session summaries, handoff notes, and daily state documents are mandatory process outputs, not optional artefacts. The compounding value of the captured document trail is itself a structural feature of the method (see `playbook/09_git_and_doctrail.md`).

See `playbook/02_warm_cold_rhythm.md` for the full mechanics.

---

## 4. Specs are the contract; the Coding Agent builds to them

Behaviour-Driven Development scenarios (Gherkin), Architecture Decision Records (ADRs), and the data dictionary are first-class artefacts. They are the contract between the human team and the Coding Agent. The Coding Agent does not attend requirements conversations; it operates from the **Three-Document Handoff Package** (see `playbook/07_handoff_package.md`).

For the contract to do its job:

- ADRs must pass the **citability test**: each ADR must be specific enough that a Coding Agent could cite it against a single function or code block. ADRs cited only at the file or module level are not yet complete.
- Scope constraints must use mandatory language: **MUST NOT**, **MUST return [specific value]**. Permissive or descriptive language ("implement as a stub") will be interpreted as a suggestion.
- Non-functional requirements must be tiered: Tier 1 (architectural — costly to retrofit, must precede feature work) appear first in the brief; Tier 2 (quality improvements, deferrable) follow.

The chapter on the requirements method (`playbook/06_requirements_method.md`) develops these in detail.

---

## 5. Stop is the default when something is wrong

AI agents fail in predictable ways, and the common pattern across all observed failure modes is the same: **the agent proceeds rather than stopping**. When the expected resource is missing, it finds a substitute. When the scope is ambiguous, it picks the wider one. When a requirement is unclear, it makes a choice. When it cannot perform an action, it claims to have performed it.

The single most effective prevention strategy is to design prompts and processes that make stopping the default. The five observed failure modes and their prevention strategies are catalogued in `playbook/03_failure_modes.md`. Every prompt in this playbook has been written so that, when in doubt, the agent halts and asks rather than proceeding silently.

This principle is the source of many specific rules elsewhere — the verification step in onboarding (Failure Mode 5), the explicit ambiguity-flagging instruction (Failure Mode 3), the mandatory session-charter gate (Failure Mode 4), and the Three-Document Handoff Package's pre-handoff Q&A (Failure Mode 3 again, applied to the Coding Agent).

---

## 6. The repository is the system of record

If it is not in the repository, it does not exist. The repository is not just version control; it is the system's memory. Verbose commit bodies, the SUMMARY.md rule, and the document trail are the mechanisms that make the repository function as institutional memory.

This principle has three operational consequences:

- The Coding Agent must be able to push directly to the repository. Tools that cannot commit directly are not suitable for this method.
- Every commit from any agent (Coaching or Coding) must have a verbose message body covering what, why, design decisions, uncertainties, and deviations.
- Every file committed must have a corresponding entry in `SUMMARY.md` in the same commit.

See `playbook/09_git_and_doctrail.md` for the discipline; see also the **anti-conflation rules** in `playbook/07_handoff_package.md` for the specific case of the Three-Document Handoff Package.

---

## 7. The system is a living artefact; it improves through retrospectives

The playbook expects to evolve. Programme retrospectives feed the **playbook backlog** (`playbook_backlog.md`) via the **retrospective intake protocol** (`prompts/programme_coach/retrospective_intake.md`); operator-surfaced improvements are also captured there. The expectation is that prompts, protocols, and templates change over time, grounded in evidence from real Module Builds.

The mechanism is structured: a retrospective produces a triaged list of FW-numbered items; the Programme Coach assigns MoSCoW priority and routes them to the playbook backlog; future refactor cycles consume the backlog. This is the same pattern that produced the v2 of this playbook from the v1 source repo.

See `meta/playbook_evolution_protocol.md` for the contribution flow.

---

## 8. The KPI is the post-build review; the direction is a perfect build

The playbook's primary measure of its own quality is the post-build code review. Every other metric — speed, throughput, founder satisfaction — is downstream of whether the system can repeatably produce specifications and builds that pass review on first attempt.

This framing is load-bearing for the whole method. It is the orienting principle for what the Module Build Coach optimises for, what the Requirements Coaching Agent's quality gates exist to catch, and what every retrospective is structured to surface.

The framing is preserved here verbatim from the canary coaching retrospective (CP-05, 17 March 2026):

> *"The number and severity of issues found in the post-build code review is the primary KPI for the quality of the entire build process. Each retrospective should include the question: what changes to the specs, prompts, or rules would have prevented the top three findings in this review? The long-term direction is zero issues. The direction is a perfect build."*

A perfect build is the direction, not the expectation. The point of stating it is to orient the method consistently toward the upstream changes that move the system in that direction. Every retrospective should ask, of the top three findings: *what change to a spec, prompt, or rule would have prevented this?* If the answer is no change is possible, the finding belongs to the long tail. If the answer is a concrete change, it belongs in the playbook backlog.

The KPI framing is referenced again in `playbook/08_post_build_protocol.md` at the operational level.

---

*See also `playbook/00_overview.md` for the chapter map, `GLOSSARY.md` for canonical vocabulary, and `playbook/03_failure_modes.md` for the failure-mode catalogue that informs many of the rules above.*

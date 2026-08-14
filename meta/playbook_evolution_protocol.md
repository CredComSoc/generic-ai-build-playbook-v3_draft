# Playbook Evolution Protocol

## Purpose

This document defines how the playbook evolves over time. The playbook is expected to change — prompts get sharpened, templates get extended, new failure modes get catalogued, the eight formal checks may expand or contract. The evolution protocol is the structured process by which improvements get into the playbook without losing track of where they came from or weakening the methodology in the process.

The mechanism centres on `playbook_backlog.md`, which lives in each Programme Working Repo and is consumed by periodic refactor cycles.

---

## 1. The two-channel evolution model

Improvements to the playbook reach the backlog via two channels:

| Channel | Source | Routing |
|---|---|---|
| **Retrospective intake** | Module Build retrospectives, Programme retrospectives | Triaged by the Programme Coach via the retrospective intake protocol; FW-XXX numbered; routed into `playbook_backlog.md` |
| **Operator-surfaced** | The operator notices something during normal operation (e.g., a template that is consistently misused, a prompt that is consistently misread) | Operator adds an entry directly to `playbook_backlog.md` with a PB-XXX number |

Both channels write to the same backlog. The MoSCoW classification governs prioritisation; the FW-XXX or PB-XXX prefix records the channel.

---

## 2. The retrospective intake channel — FW-XXX

The Programme Coach runs the **retrospective intake protocol** (`prompts/programme_coach/retrospective_intake.md`) on each retrospective document received. The protocol takes a retrospective report as input and produces:

1. A triaged list of improvements numbered FW-XXX.
2. A MoSCoW classification for each (Must Have / Should Have / Could Have / Won't Have).
3. A routing decision: into `playbook_backlog.md`, into the Programme parking lot, into a new programme ADR, or rejected with justification.

Examples from operating practice:
- The LLM Test Data Generator retrospective produced FW-01 through FW-10. Some (FW-01, FW-02, FW-03, FW-04, FW-06, FW-07) were folded into the v2 refactor as Must Haves. Others (FW-08, FW-09, FW-10) were deferred to `playbook_backlog.md` as Could Haves.
- The canary coaching retrospective produced CP-01 through CP-07 (as the retrospective itself called them). These were intaken into the v2 refactor; CP-05 in particular became the orienting KPI principle in `playbook/01_principles.md` and `playbook/08_post_build_protocol.md`.

The retrospective intake is the primary high-volume channel for playbook evolution.

---

## 3. The operator-surfaced channel — PB-XXX

The operator may notice an issue during normal operation that does not require a retrospective to surface. Examples:
- A template is consistently being misused in a particular way.
- A prompt section is consistently being skipped by a particular agent.
- A new failure mode has been observed.
- A new pattern has worked well across two or three Module Builds and deserves to be promoted from operator practice into the playbook.

The operator adds an entry directly to `playbook_backlog.md` with a PB-XXX number. The format follows the same template as FW-XXX entries (description, source, MoSCoW classification, proposed change).

---

## 4. The playbook backlog — what it looks like

The backlog is a single Markdown file (template at `templates/playbook_backlog.md`). Each entry has:

```markdown
## [FW-XXX | PB-XXX]: [Short description]

- **Source:** [Retrospective document path | Operator note date]
- **MoSCoW:** [Must / Should / Could / Won't]
- **Affects:** [Which playbook chapters, prompts, or templates]
- **Proposed change:** [Brief description of the change]
- **Status:** [Backlogged | In refactor | Done | Rejected]
- **Refactor cycle:** [v2 | v3 | ...]
```

The backlog is consumed by periodic refactor cycles. A refactor cycle reads the backlog, selects a coherent set of items, plans a refactor (with subagents, like the v1 → v2 refactor of this playbook), executes, and updates the backlog with status changes.

---

## 5. The refactor cycle

A refactor cycle is a bounded engagement of the playbook itself. The v1 → v2 refactor of this playbook is the worked example of what a cycle looks like:

1. **Bundle preparation.** A `REFACTOR_PLAN.md` is drafted, scoping the cycle and selecting backlog items. Quality criteria, brief, and operator runbook are assembled. Subagents are defined.
2. **Worktree setup.** A new git worktree is created from the source playbook; the refactor package is dropped in.
3. **Phase execution.** Subagents run in sequence: architect → playbook-author → prompt-author → template-author → example-author → traceability-mapper → verifier.
4. **Verification.** The verifier subagent checks the refactor against the quality criteria. A green report is required for the cycle to be considered complete.
5. **Operator review.** The operator reads the verification report and the refactor summary; signs off the cycle.
6. **Backlog update.** Items consumed in the cycle are marked Done; deferred items are recorded as such.

The refactor cycle is itself an application of the playbook to the playbook. It uses the same warm-cold rhythm (operator runs the cycle in their own warm sessions; subagents do the cold work), the same artefact discipline (every phase commits), the same verification gate (a `meta/verification_report.md` with a pass/fail verdict).

---

## 6. What does not change without a refactor cycle

The following are not modified outside a refactor cycle:

- The 12 playbook chapters
- The Module Build Coach system prompt
- The Programme Coach system prompt
- The Requirements Coaching Agent system prompt
- The Coding Agent rules template
- The Glossary

These are the load-bearing artefacts. Modifying them outside a refactor cycle risks creating drift that no review process catches. Operators may extend (e.g., add a new entry to a parking-lot template, add a new clause to a Coding Agent rules template for a specific Module Build), but the canonical source artefacts stay constant between cycles.

What may change between cycles, in operator practice:

- The contents of any specific Programme Working Repo.
- The contents of any specific Module Build Repo.
- Worked examples (new examples may be added; existing examples may be revised).
- Templates may receive backwards-compatible additions (a new optional field; a new section).

---

## 7. Naming and versioning

The playbook is versioned by major refactor cycle: v1, v2, etc. Within a cycle, sub-versions are not used (the playbook is monolithic enough that a partial release is more confusing than helpful).

Each cycle produces:
- A new `meta/CHANGELOG.md` entry summarising the cycle's changes.
- An updated `meta/v6_requirements_traceability.md` (or successor) mapping requirements to artefacts.
- A `REFACTOR_SUMMARY.md` at the repo root (deleted after the next cycle).

Backwards compatibility is preserved where possible: deprecated paths are kept for one cycle as redirects (or shim files) before removal in the following cycle.

---

## 8. Who can propose; who can decide

| Role | Can propose | Can decide |
|---|---|---|
| Programme operator | Anything (PB-XXX direct; FW-XXX via retrospective) | Backlog items; refactor cycle scope |
| Programme Coach | FW-XXX items via retrospective intake | Routing decision (backlog / parking lot / programme ADR / reject) |
| Module Build Coach | Surface candidate improvements via retrospective handoff | None — proposes only |
| Requirements Coaching Agent | Surface candidate improvements at requirements close | None — proposes only |
| Coding Agent | Surface candidate improvements at post-build | None — proposes only |

Decision authority on changes to the playbook itself rests with the operator. The Programme Coach holds the routing authority for retrospective findings.

---

## 9. The contribution flow in summary

```
[Module Build / Programme retrospective]
    ↓ (handoff materials)
[Programme Coach: retrospective intake protocol]
    ↓ (FW-XXX items, MoSCoW classified)
[playbook_backlog.md]
    ↑ (PB-XXX items added directly by operator)
    ↓ (selected by operator for refactor cycle)
[Refactor cycle: subagent-driven execution]
    ↓ (verifier passes)
[Updated Generic Playbook]
    ↓ (forks/syncs to Programme Working Repos)
[Improved methodology in operating use]
```

---

*See `playbook/10_programme_layer.md` Section 9 for the retrospective intake protocol; `templates/playbook_backlog.md` for the backlog template; `meta/CHANGELOG.md` for the history of changes; `meta/how_to_contribute.md` for the contributor-facing version of this protocol.*

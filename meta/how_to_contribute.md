# How to Contribute

## Purpose

This document is the contributor-facing guide for proposing improvements to the playbook. It covers what to contribute, how to write a good proposal, the formal channels (retrospective intake and operator-surfaced), and the lifecycle of a proposal from backlog entry to refactor cycle to published change. It complements `meta/playbook_evolution_protocol.md`, which is the operator-facing description of the evolution mechanism.

The audience for this document is anyone using the playbook in operating practice — programme operators, founders running their own Programmes, AI agents producing retrospective outputs, and (eventually) external contributors using the playbook on Programmes outside the originating context.

---

## 1. What to contribute

The most useful contributions are:

- **New failure modes.** A failure mode observed in practice that is not in the catalogue at `playbook/03_failure_modes.md`. Describe it, give an example from operating practice, and propose a prevention strategy.
- **Sharpenings of existing rules.** A rule in a prompt or chapter that has been observed to be misread or skipped in a specific way, with a proposed structural fix.
- **New patterns that have worked.** A practice you have used repeatedly across two or three Module Builds and want to promote into the playbook proper.
- **Template extensions.** A field or section that consistently needs to be added to a template, with the rationale and the proposed format.
- **Glossary additions.** A term that is being used in operating practice without a canonical definition.
- **Cross-reference fixes.** A broken link or a dangling reference to a section that no longer exists.

The least useful contributions:

- Stylistic preferences without a substantive observation.
- Proposed additions to playbook chapters that would make them substantially longer without adding load-bearing content.
- Proposed wholesale rewrites without a clear set of FW/PB items being addressed.

---

## 2. The two channels

### Retrospective intake (FW-XXX)

The primary high-volume channel. If you are conducting or producing a retrospective:

1. Use the structure exemplified by `_INPUTS/retro_canary_coaching_2026-03-17.md`: explicit verdicts on each item, CP-numbered improvements with sources, decision items in numbered areas, a Coverage Review at the end.
2. Hand the retrospective off to the Programme Coach via the retrospective handoff materials process described in `playbook/08_post_build_protocol.md` Section 7.
3. The Programme Coach runs the retrospective intake protocol (`prompts/programme_coach/retrospective_intake.md`); your retrospective items become FW-XXX entries in the playbook backlog.

You do not need to author the FW-XXX entries yourself — the protocol does that. You do need to write a good retrospective for the protocol to consume.

### Operator-surfaced (PB-XXX)

If you have noticed something during normal operation that does not need a retrospective to surface:

1. Open `playbook_backlog.md` in your Programme Working Repo.
2. Add a new entry following the template at `templates/playbook_backlog.md`. Use the next available PB-XXX number.
3. Specify the source (your operator note date), the MoSCoW classification (your honest assessment), the affected playbook chapters / prompts / templates, and the proposed change.
4. Commit the entry to your Programme Working Repo.

The entry will be picked up at the next refactor cycle.

---

## 3. How to write a good backlog entry

A good backlog entry — FW-XXX or PB-XXX — has the following properties:

- **Actionable.** A reviewer should be able to read the entry and know what change to make. "Fix the requirements method" is not actionable; "Add a paragraph to `playbook/06_requirements_method.md` Section 8 explaining why the dependency ordering check is placed after the conflict check" is.
- **Sourced.** Cites where the issue was observed, which retrospective or operator note surfaced it, and (where applicable) which Module Build provided the evidence.
- **MoSCoW classified.** An honest assessment, not a default to Should Have. If you do not know the classification, say so and propose a default.
- **Scoped.** Touches a bounded set of artefacts. An entry that touches every chapter and every prompt is too large; break it up.
- **Reversible.** The proposed change is one a future refactor cycle could undo if it turns out to be wrong, without major rework.

A poor entry: vague description, no source, default MoSCoW, scope unclear, irreversible. A poor entry will either be rejected or sent back for sharpening before intake.

---

## 4. The lifecycle of a proposal

```
[Proposal written]
    ↓ (intake or direct entry)
[playbook_backlog.md entry created, status: Backlogged]
    ↓ (selected for a refactor cycle)
[status: In refactor]
    ↓ (refactor cycle executes)
[status: Done | Rejected]
    ↓ (CHANGELOG.md updated)
[Change visible in next playbook version]
```

A proposal may sit in the backlog for several cycles before being selected. The MoSCoW classification governs prioritisation, but the operator may also weight by:
- Cost of leaving it (a Should Have that is causing recurring confusion may overtake a Must Have that has not yet caused harm).
- Cost of fixing it (a small change is cheap to include even at lower priority).
- Coherence with the cycle's theme (a refactor cycle focused on the requirements method will pick up entries about the requirements method even at Could Have priority).

---

## 5. Proposing a change to the failure-mode catalogue

The failure-mode catalogue (`playbook/03_failure_modes.md`) is preserved verbatim from the source repo with terminology updates only. Proposing a new failure mode (a sixth or seventh entry) requires:

- A clear description of the failure mode following the existing format (Description / Example / Prevention strategy).
- At least one example from operating practice (not a hypothetical).
- A confident prevention strategy that has been demonstrated to work.

The default for the catalogue is to keep it short and load-bearing. Five failure modes is the current count; six or more is justified only if the new entry meets the bar.

---

## 6. Proposing a change to the formal-checks sequence

The eight-step formal-checks sequence (`playbook/06_requirements_method.md` Section 8) is the most carefully sequenced part of the playbook. Each step assumes the earlier steps have passed; the sequencing rationale is explicit in the chapter and the source document (`_INPUTS/requirements_quality_checks_v1.1.md`).

Proposing a change to the sequence requires:

- A new step proposed in a specific position, with a rationale for why it must be at that position.
- An argument for why the existing steps' sequencing is unchanged (or a revised sequencing rationale for any displaced steps).
- An example from operating practice where the absence of the new step caused a defect that the existing sequence did not catch.

Removing an existing step requires:

- An argument that the step is redundant given the others.
- Evidence from operating practice that the step has not surfaced any issue across multiple Module Builds.

The default is to keep the sequence stable.

---

## 7. Proposing a new template

A new template should:

- Solve a problem that the existing templates do not solve.
- Follow the schema rules in `QUALITY_CRITERIA.md` Section 7 (H1 title, Purpose, When to update / create, Schema with YAML, Template body, Example, Notes for maintaining agent).
- Include a worked example that is not placeholder-filled.
- Cross-reference any related templates and prompts.

If the proposal is for a small extension to an existing template (a new field, a new section), prefer extending the existing template over creating a new one.

---

## 8. Proposing a change to a prompt

Prompt changes are the highest-impact and most carefully gated. A proposal should:

- Identify the specific prompt module (e.g., `prompts/module_build_coach/onboarding.md`).
- Specify the change as a diff (or a near-diff) — not a paraphrase.
- Cite the FW-XXX or PB-XXX entry that justifies the change.
- Stay within the line-count limits (≤100 lines for a system prompt, ≤200 for a module, ≤250 for `requirements_orchestration.md`).
- Maintain the YAML frontmatter convention (`purpose`, `load_when`, `inputs`).

Major prompt rewrites are refactor-cycle work, not direct contributions.

---

## 9. What happens after the cycle

A refactor cycle that consumes your backlog entry will:

1. Update the affected chapter / prompt / template / glossary entry.
2. Update `meta/CHANGELOG.md` with a description of the change and a reference to your entry.
3. Update the traceability map (`meta/v6_requirements_traceability.md` or successor) with the new mapping.
4. Update the backlog entry status to Done (or Rejected, with a brief justification).

You will see your contribution reflected in the next published version of the playbook.

---

## 10. Where to ask questions

Questions about this contribution process, or about whether a specific observation merits a backlog entry, should be raised with the programme operator running your Programme. The operator decides what enters the backlog from operator-surfaced channels and what is routed to retrospective intake.

For external contributors (operating outside the originating context of the playbook), the contribution channel is to fork the Generic Playbook, add the backlog entry to the fork, and open a pull request against the canonical Generic Playbook with the proposed change. The fork's backlog entry becomes part of the PR description.

---

*See `meta/playbook_evolution_protocol.md` for the operator-facing description of the evolution mechanism; `templates/playbook_backlog.md` for the backlog entry template; `playbook/10_programme_layer.md` Section 9 for the retrospective intake protocol; `meta/CHANGELOG.md` for the history of changes.*

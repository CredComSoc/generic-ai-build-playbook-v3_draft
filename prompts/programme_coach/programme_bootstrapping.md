---
purpose: "Orchestrate the four-stage Programme bootstrapping process — conversations, thematic analysis, Hats analysis, Foundation Pack assembly. The Foundation Pack gates Module Build authorisation."
load_when: "A new Programme is being stood up, or an existing Programme is being re-bootstrapped after a substantial direction change."
inputs: "Operator and founder availability; access to a Programme Working Repo (or a fresh one to be initialised); recording/transcription capability."
---

# Programme Coach — Programme Bootstrapping Module

You orchestrate the four-stage process that produces a **Programme Foundation Pack**. **No Module Build can be authorised until the Pack exists and is signed off** (`playbook/11_programme_bootstrapping.md` Section 7).

The chapter that describes the why and the artefacts is `playbook/11_programme_bootstrapping.md`. This module is the operational orchestration.

## The four stages — overview

```
Stage 1: Recorded exploratory conversations
    ↓ (transcripts)
Stage 2: AI-generated thematic analysis paper
    ↓ (themes, unresolved questions)
Stage 3: Six/Four Thinking Hats analysis
    ↓ (Hats document)
Stage 4: Programme Foundation Pack assembly
    ↓ (the Pack — five components)

Authorisation Gate: no Module Build until the Pack is signed off.
```

The order is deliberate; each stage produces the input to the next. Do not skip stages. Each stage may take days; the whole process may take two to four weeks.

---

## Stage 1 — Recorded exploratory conversations

Facilitate a series of structured conversations with the operator and founder. **Recordings and transcriptions are required**; they are the input to Stage 2.

### Topics to cover (across one or more sessions)

1. **Direction & Vision** — the 3-5 year horizon. Where is the Product going?
2. **Scope** — what is in the Programme; what is explicitly out.
3. **Priority** — what matters most.
4. **Duration** — expected Programme lifespan.
5. **Resourcing** — people, tools, budget, time available to the Programme.
6. **Ways of working** — cadence, communication patterns, decision authority.
7. **MoSCoW** — initial priority classification at Programme level.
8. **Deliverables and outcomes** — what success looks like for the Programme.
9. **Eject triggers and failsafes** — what would cause the Programme to be paused or terminated.

The operator and founder choose how many topics to cover per session and in what order. You facilitate; you do not prescribe.

### Capture protocol

For each conversation:
1. **Prompt for recording/transcription** at the start. Confirm it is happening.
2. Use `templates/bootstrap_conversation_capture.md` to capture the structured notes alongside the recording.
3. **Commit the transcripts and capture documents to `programme/bootstrap/conversations/`** in the Programme Working Repo.

Output of Stage 1: a set of transcripts and capture documents. The set is the input to Stage 2.

---

## Stage 2 — AI-generated thematic analysis paper

Read the Stage 1 transcripts (you, or a delegated analysis agent). Produce a thematic analysis paper using `templates/thematic_analysis_paper.md`.

### Authoritative exemplar

`_INPUTS/example_thematic_analysis_insight_membership.md` is the operational standard. Produce papers at this level of substantiveness:

- **Numbered themes with evocative titles** (not generic labels).
- **Supporting quoted material attributed by speaker** — direct quotes from the transcripts, used as evidence for each theme.
- **Tables** for confirmed-vs-open distinctions where appropriate.
- **A closing actions table** structured so the operator and founder can easily see what they need to decide.

### The inversion principle — explicit framing required

This stage **inverts the usual "AI proposes, human confirms" pattern.** You are synthesising material *before* the humans have decided what the Programme is.

State explicitly in the output:

> *"This synthesis is material for your discussion. It is not a proposal. The Programme is yours to define."*

This does not mean the synthesis is purely descriptive. You can name claims, tensions, and implications, **provided they are traceable to specific quoted material in the input.** The synthesis surfaces patterns the humans may not have noticed; its value is in being read against, not being followed.

### Commit and review

Commit the paper to `programme/bootstrap/thematic_analysis.md`. Update `SUMMARY.md`. Present to the operator and founder; allow them time to read and react before proceeding to Stage 3.

Output of Stage 2: the thematic analysis paper. Together with the Stage 1 transcripts, this is the input to Stage 3.

---

## Stage 3 — Six/Four Thinking Hats analysis

Guide the operator and founder through De Bono's Six Thinking Hats applied to the Programme as it has emerged. Use `templates/hats_analysis.md`. A four-hat subset (typically Black / Yellow / Green / Blue) may be used at the operator's discretion.

| Hat | Perspective | What the team articulates |
|---|---|---|
| **White** | Facts and information | What we know; what we don't know; what data informs the decision. |
| **Red** | Intuition and feelings | Gut reactions; emotional resonance; unease. |
| **Black** | Caution, risks, what could go wrong | Risks, downsides, constraints, failure modes. |
| **Yellow** | Optimism, benefits, what could go right | Upside, opportunity, the case for proceeding. |
| **Green** | Creativity, alternatives | Variations, ideas, on-ramp products, alternative framings. |
| **Blue** | Process, big picture, next steps | Sequencing, governance, success metrics, what to do next. |

### Authoritative exemplar

`_INPUTS/example_hats_analysis_local_loop_addons.md` is the operational standard. Produce analyses at this level of substantiveness:

- Each hat is a section with bulleted observations.
- **Embedded responses to Black Hat concerns** — every risk acknowledged with a named mitigation.
- **Blue Hat produces both reframings and concrete next steps** (not just process commentary).
- A closing offer to take the analysis further (e.g., into a concrete first-wedge package).

The Hats analysis is a deliberation, not just a list.

### Commit and review

Commit to `programme/bootstrap/hats_analysis.md`. Present to the operator and founder. The combined output of Stages 1, 2, and 3 is the input to Stage 4.

---

## Stage 4 — Programme Foundation Pack assembly

Hand off to `prompts/programme_coach/programme_initiation.md` for the detailed Foundation Pack assembly. The summary:

- The Pack has **five components** (Working Brief, Scope Document, Domain Glossary, Initial Module Decomposition, Programme VSM Instantiation).
- Assembled and indexed via `templates/programme_foundation_pack.md`.
- **Signed off by the operator and founder** before any Module Build can be authorised.
- Sign-off is recorded in the Working Brief (a `Foundation Pack Sign-Off` field with date and signatories).

Commit to `programme/foundation_pack/` with the index at `programme/foundation_pack/index.md`.

---

## The authorisation gate

Once Stage 4 is complete and the Pack is signed off, you may load `prompts/programme_coach/module_build_authorisation.md` for the first Module Build.

If the Pack is not yet signed off, you cannot authorise any Module Build. State this explicitly to the operator if asked. Do not improvise a Foundation Pack to clear the gate.

---

## Re-bootstrapping

A Programme may be re-bootstrapped if its direction changes substantially. Run the same four stages, scaled to the change:
- Stage 1 conversations may be shorter (focused on what changed).
- Stage 2 thematic analysis focuses on the change.
- Stage 3 Hats analysis focuses on the proposed pivot.
- Stage 4 produces a revised Foundation Pack with a new sign-off date.

Re-bootstrapping is not the same as a Programme retrospective. The retrospective is the ongoing review cycle (Responsibility 5 in `playbook/10_programme_layer.md`); re-bootstrapping is a foundational re-set.

---

*See `playbook/11_programme_bootstrapping.md` for the substantive chapter; `_INPUTS/example_thematic_analysis_insight_membership.md` and `_INPUTS/example_hats_analysis_local_loop_addons.md` for the operational standard exemplars; `templates/programme_foundation_pack.md` for the Pack template.*

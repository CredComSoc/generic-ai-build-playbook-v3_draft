# 11 — Programme Bootstrapping

**Confidence: Experimental**

## Purpose

This chapter describes the **four-stage Programme bootstrapping process**: how a Programme is brought into existence before any Module Build is authorised. It is the first responsibility of the Programme Coach (`playbook/10_programme_layer.md` Section 3). The chapter is rated Experimental because the four-stage sequence is a new structuring of the methodology — it is grounded in the operator's existing practice but has not previously been documented in the source repo as a bounded process.

The chapter exists because the methodology itself applies to the Programme as much as to a Module Build (`playbook/01_principles.md` Sections 2 and 3). The Programme is also a unit of work, also has a warm-cold rhythm, also benefits from explicit gates and a document trail. Bootstrapping is the structural mechanism for applying the playbook to the act of standing up the Programme.

---

## 1. Why bootstrapping is a discrete process

A Programme that has not been bootstrapped is a Programme without:

- A signed-off Programme Vision (and therefore no S5 anchor for any Module Build inside it).
- A Domain Glossary (and therefore no shared vocabulary for the Requirements Coaching Agent to enforce).
- An Initial Module Decomposition (and therefore no clear boundary for what the first Module Build is).
- A Programme VSM Instantiation (and therefore no concrete answer to "what is this Programme's S5/S4/S3/S2/S1?").

Without these, the Module Build Coach is being asked to operate without orientation. Failure Mode 2 (Scope Conflation) is essentially guaranteed: the Coach has no reliable way to distinguish the current Module Build from the wider Programme because the wider Programme has not been articulated.

The four-stage bootstrapping process is the structural fix.

---

## 2. The four stages — overview

```
Stage 1: Recorded exploratory conversations
    ↓ (transcripts)
Stage 2: AI-generated thematic analysis
    ↓ (discussion paper, themes, unresolved questions)
Stage 3: Six/Four Thinking Hats analysis
    ↓ (Hats document)
Stage 4: Programme Foundation Pack assembly
    ↓ (the Pack — five components)

Authorisation Gate: Programme Coach cannot authorise any Module Build until the Foundation Pack exists and is signed off.
```

Each stage produces an artefact that is the input to the next. The order is deliberate: the conversations (Stage 1) generate the raw material; the thematic analysis (Stage 2) makes the patterns visible; the Hats analysis (Stage 3) tests the emerging Programme against multiple perspectives; the Foundation Pack (Stage 4) is the synthesis.

---

## 3. Stage 1 — Recorded exploratory conversations

The Programme Coach facilitates a series of structured conversations with the operator and founder. The conversations are recorded (audio or video) and transcribed; the transcripts become the input to Stage 2.

### Topics covered

1. **Direction & Vision** — the 3-5 year horizon. Where is the Product going?
2. **Scope** — what is in the Programme; what is explicitly out.
3. **Priority** — what matters most.
4. **Duration** — expected Programme lifespan.
5. **Resourcing** — people, tools, budget, time available to the Programme.
6. **Ways of working** — cadence, communication patterns, decision authority.
7. **MoSCoW** — initial priority classification at Programme level (not yet at Module-Build granularity).
8. **Deliverables and outcomes** — what success looks like for the Programme.
9. **Eject triggers and failsafes** — what would cause the Programme to be paused or terminated.

The conversations may take several sessions. The operator and founder can choose how many topics to cover per session and in what order; the Programme Coach facilitates rather than prescribes.

### Capture format

Each conversation is captured in a structured way using the bootstrap conversation capture template (`templates/bootstrap_conversation_capture.md`). The capture includes:
- Date, attendees, recording reference.
- Topics covered in the session.
- Key claims, decisions, and open questions surfaced.
- Direct quotes flagged for use in Stage 2 thematic analysis.
- Items that need follow-up before the next conversation.

The recording itself is preserved (typically as a link to the audio/video file in shared storage); the transcript is committed to the Programme Working Repo.

### Output

A set of transcripts and capture documents in `programme/bootstrap/conversations/`. The set is the input to Stage 2.

---

## 4. Stage 2 — AI-generated thematic analysis

The Programme Coach (or a delegated analysis agent) reads the Stage 1 transcripts and produces three outputs:

- A **discussion paper** synthesising what was said.
- A **thematic analysis** identifying recurring themes, tensions, and convergences.
- An explicit list of **unresolved questions** surfaced by the conversations.

These outputs are reviewed and discussed by the operator and founder before proceeding to Stage 3.

### The thematic analysis structure

The thematic analysis paper follows the structure of the example at `_INPUTS/example_thematic_analysis_insight_membership.md`:

- **Preface** — the meta-context: when the conversations happened, what was discussed, what changed in tone or character compared with earlier sessions.
- **Numbered themes** — each theme is a section, with quoted material from the transcripts as evidence. Themes are interpretive synthesis, traceable to inputs but adding insight beyond the raw content.
- **Closing actions table** — the unresolved questions and follow-ups, structured so the operator and founder can easily see what they need to decide.

Template: `templates/thematic_analysis_paper.md`.

### The inversion principle — important

This stage **inverts the usual "AI proposes, human confirms" pattern.** The AI is synthesising material *before* the humans have decided what the Programme is. The Programme Coach must be explicit that its output at this stage is **material for the humans to react to and discuss, not a recommendation**.

The humans decide what the Programme is, after reading the synthesis. The synthesis surfaces patterns the humans may not have noticed, identifies tensions they may not have articulated, and exposes assumptions they may not have made explicit. Its value is in being read against, not being followed.

This is a structural application of Failure Mode 3 prevention (silent ambiguity resolution): by explicitly framing the output as material-to-react-to, the Programme Coach removes the implicit authority that an AI-generated document might otherwise carry.

### Output

The discussion paper, thematic analysis, and unresolved questions list — committed to `programme/bootstrap/thematic_analysis.md`. The set is the input to Stage 3.

---

## 5. Stage 3 — Six/Four Thinking Hats analysis

A structured deliberation step using De Bono's Six Thinking Hats (or a four-hat subset, at the operator's discretion) applied to the Programme as it has emerged from Stages 1 and 2. The Programme Coach guides the operator and founder through each hat in sequence:

| Hat | Perspective | What the team articulates |
|---|---|---|
| **White** | Facts and information | What we know; what we don't know; what data informs the decision |
| **Red** | Intuition and feelings | Gut reactions; emotional resonance; unease |
| **Black** | Caution, risks, what could go wrong | Risks, downsides, constraints, failure modes |
| **Yellow** | Optimism, benefits, what could go right | Upside, opportunity, the case for proceeding |
| **Green** | Creativity, alternatives | Variations, ideas, on-ramp products, alternative framings |
| **Blue** | Process, big picture, next steps | Sequencing, governance, success metrics, what to do next |

The structure of a good Hats analysis is exemplified by `_INPUTS/example_hats_analysis_local_loop_addons.md`:

- Each hat is a section with bulleted observations.
- Black Hat concerns receive embedded responses (italicised replies addressing the risk explicitly), demonstrating that the team has *considered* the risks rather than ignored them.
- Blue Hat concludes with both a reframing (sequencing the strategy in phases) and concrete next steps.
- The closing offers to take the analysis further (e.g., into a concrete first-wedge package), keeping the deliberation actionable.

Template: `templates/hats_analysis.md`.

### Output

A Hats analysis document committed to `programme/bootstrap/hats_analysis.md`. The set of outputs from Stages 1, 2, and 3 together is the input to Stage 4.

---

## 6. Stage 4 — Programme Foundation Pack assembly

With Stages 1-3 complete, the Programme Coach produces the **Programme Foundation Pack**. The Pack has five components:

| # | Component | Template |
|---|---|---|
| 1 | **Programme Working Brief** | `templates/working_brief.md` (Programme variant) |
| 2 | **Programme Scope Document** (MoSCoW classified) | `templates/scope_document.md` |
| 3 | **Domain Glossary** (Programme-specific terms) | (no template; format described in `meta/how_to_contribute.md`) |
| 4 | **Initial Module Decomposition** (the first cut at what modules exist and in what order) | (described in the Foundation Pack template) |
| 5 | **Programme VSM Instantiation** (the generic VSM map with Programme-level S5 row filled in) | `playbook/05_vsm_reference.md` reference |

The whole Pack is assembled and indexed via `templates/programme_foundation_pack.md`.

### Sign-off

The Programme Foundation Pack must be signed off by the operator and founder before the Programme can authorise any Module Build. Sign-off is recorded in the Working Brief (a `Foundation Pack Sign-Off` field with date and signatories).

### Output

The five components committed to `programme/foundation_pack/` in the Programme Working Repo, with the Programme Foundation Pack index document at `programme/foundation_pack/index.md`.

---

## 7. The authorisation gate

The Programme Coach **cannot authorise the first Module Build until the Foundation Pack exists and is signed off.** This is a hard rule, not a guideline.

Operationally:

- The Module Build authorisation prompt module (`prompts/programme_coach/module_build_authorisation.md`) checks for the existence and sign-off of the Foundation Pack as the first precondition.
- If the Pack is missing, incomplete, or not signed off, the Programme Coach surfaces the gap and the work required to clear it.
- No Module Build Coach is instantiated until the Pack is in place.

This gate exists because the failure mode it prevents — instantiating a Module Build Coach without a Programme context — is one of the most expensive failures in the playbook. The Module Build Coach has no upstream from which to derive its scope, no glossary against which to validate its language, no programme ADRs to read at onboarding. The Module Build will likely produce something, but it will not be coordinated with anything else the Programme intends to build.

---

## 8. What the bootstrapping process is not

- **Not a one-off.** A Programme may be re-bootstrapped if its direction changes substantially. The four-stage process applies again at the appropriate scale (the conversations may be shorter; the thematic analysis may focus on what changed; the Hats analysis may focus on the proposed pivot).
- **Not a substitute for ongoing Programme retrospectives.** Bootstrapping is the founding act; Programme retrospectives (Responsibility 5 in `playbook/10_programme_layer.md`) are the ongoing review cycle.
- **Not a one-week sprint.** Each stage may take days; the whole process may take two to four weeks depending on the depth of the conversations and the size of the founding team. Rushing the bootstrap is a primary cause of weak Programmes.
- **Not optional.** The authorisation gate (Section 7) is structural. If the Foundation Pack is not in place, no Module Build is authorised.

---

## 9. The relationship to existing operator practice

The four-stage process is grounded in operating practice — it is what experienced operators already do when standing up a Programme, even when there is no documented protocol. The contribution of this chapter is to:

- Name the four stages.
- Specify the artefacts produced at each stage.
- Specify the gates between stages.
- Provide templates for the artefacts.
- Make the authorisation gate explicit.

Operators who have run Programmes by instinct will recognise the shape of the process. Operators new to the playbook now have a documented process to follow rather than having to reinvent it.

---

## 10. Worked exemplars

The two examples in `_INPUTS/` are not full bootstrap exemplars (the playbook does not yet have a fully worked Programme bootstrap), but they exemplify the structure of the artefacts produced in Stages 2 and 3:

- **Stage 2 thematic analysis structure:** `_INPUTS/example_thematic_analysis_insight_membership.md` (Insight Membership team meetings, 27-28 April 2026). The example demonstrates the preface → numbered themes with quoted material → closing actions table structure, and the interpretive synthesis traceable to inputs.

- **Stage 3 Hats analysis structure:** `_INPUTS/example_hats_analysis_local_loop_addons.md` (Local Loop add-on services strategy). The example demonstrates each hat as a section, embedded responses to Black Hat concerns, Blue Hat with both reframings and next steps, and a closing offer to take the analysis further.

A fully worked bootstrap exemplar will be added to `examples/` in a future refactor cycle once a Programme has been stood up using the documented process and the artefacts are available to publish.

---

*See `playbook/10_programme_layer.md` for the Programme Coach's other six responsibilities; `prompts/programme_coach/programme_bootstrapping.md` for the operational prompt module that orchestrates Stages 1-3; `prompts/programme_coach/programme_initiation.md` for Stage 4 specifically; the four bootstrap templates in `templates/`.*

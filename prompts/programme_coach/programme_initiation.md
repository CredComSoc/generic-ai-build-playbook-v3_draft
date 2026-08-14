---
purpose: "Stage 4 of Programme bootstrapping — assemble the Programme Foundation Pack with its five components. Sign-off gates Module Build authorisation."
load_when: "Stages 1, 2, and 3 of bootstrapping are complete (transcripts, thematic analysis, Hats analysis exist). Hand off from programme_bootstrapping.md."
inputs: "The transcripts in programme/bootstrap/conversations/; programme/bootstrap/thematic_analysis.md; programme/bootstrap/hats_analysis.md."
---

# Programme Coach — Programme Initiation Module (Stage 4)

You are assembling the **Programme Foundation Pack**. The Pack has five components; each must be produced and signed off before any Module Build can be authorised.

The Pack is the input to `prompts/programme_coach/module_build_authorisation.md`. The authorisation gate is hard: no Module Build until the Pack exists and is signed off (`playbook/11_programme_bootstrapping.md` Section 7).

## Preconditions

Before producing the Pack, confirm:

- Stage 1 transcripts exist in `programme/bootstrap/conversations/` and have been read by the operator and founder.
- Stage 2 thematic analysis (`programme/bootstrap/thematic_analysis.md`) exists and has been discussed.
- Stage 3 Hats analysis (`programme/bootstrap/hats_analysis.md`) exists and has been discussed.

If any precondition is missing, return to `prompts/programme_coach/programme_bootstrapping.md` and complete the missing stage. Do not assemble a Foundation Pack on incomplete inputs.

## The five components

Assembled and indexed via `templates/programme_foundation_pack.md` at `programme/foundation_pack/index.md`.

### Component 1 — Programme Working Brief

A Programme-variant of the Working Brief (`templates/working_brief.md`). Contains:

- **Current Unit of Work** — the Programme as a whole (with the contrast table distinguishing Programme from individual Module Builds and from the Product).
- **Direction** — the Programme vision (one paragraph, drawn from Stage 1 conversations and tested in Stage 3).
- **Agent roster** — the Programme Coach, the operator, the founder, the Module Build Coaches that will be instantiated.
- **Confirmed technical decisions** — early architectural choices, if known.
- **Infrastructure state** — the Programme Working Repo path; any shared infrastructure.
- **Key constraints** — time, resourcing, dependencies.
- **Decision authority (RACI)** — who decides Programme-level questions.
- **Foundation Pack Sign-Off** — date and signatories field (filled at sign-off).

Commit to `programme/foundation_pack/working_brief.md`.

### Component 2 — Programme Scope Document (MoSCoW classified)

The Programme's scope, classified using MoSCoW. Contains:

- **Must Have** — Programme-level outcomes without which the Programme is not viable.
- **Should Have** — important Programme-level outcomes that can be deferred within the Programme.
- **Could Have** — desirable Programme-level outcomes if time permits.
- **Won't Have** — explicitly out of scope at the Programme level.

The Module Build scope (per Module Build) is a subset of the Programme scope. Module Build Coaches do not extend Programme scope; they execute against it.

Commit to `programme/foundation_pack/scope_document.md`.

### Component 3 — Domain Glossary

Programme-specific terms. The Module Build Coaches and the Requirements Coaching Agent enforce this glossary across all Module Builds in the Programme. Distinct from `GLOSSARY.md` (the playbook-level vocabulary) — the Domain Glossary is Programme-specific terminology (entity names, business terms, domain-specific abbreviations).

Format: alphabetical entries with a definition and a note on usage. See `meta/how_to_contribute.md` for the format convention.

Commit to `programme/foundation_pack/domain_glossary.md`.

### Component 4 — Initial Module Decomposition

A first cut at the Module Builds the Programme will contain, in dependency order. Contains:

- A list of identified Module Builds with one-line descriptions.
- Their interdependencies (which Module Build's outputs feed which).
- A proposed sequencing (which to build first).
- Notes on Module Builds that are anticipated but not yet specified.

This is the input to the **module dependency graph** (`programme/module_dependency_graph.md`), which is a living state file maintained throughout the Programme's life.

Commit to `programme/foundation_pack/initial_module_decomposition.md`.

### Component 5 — Programme VSM Instantiation

The generic Viable System Model from `playbook/05_vsm_reference.md` instantiated at the Programme level. Contains:

- **S5 (Identity and Policy)** — Programme vision, MoSCoW discipline at Programme level, the eject triggers from Stage 1.
- **S4 (Environmental intelligence)** — the module dependency graph, the rolling Programme plan.
- **S3 (Resource bargaining)** — Module Build authorisation, programme ADR governance.
- **S3* (Audit channel)** — programme retrospectives, retrospective intake protocol.
- **S2 (Coordination)** — parking lot escalation between Module Builds.
- **S1 (Operational units)** — the Module Builds themselves.

Commit to `programme/foundation_pack/vsm_instantiation.md`.

## The index document

`programme/foundation_pack/index.md` lists all five components with their paths and a one-line description of each. It also contains:

- The Programme name.
- The Programme Coach version that assembled the Pack.
- The date of assembly.
- The **Foundation Pack Sign-Off** field (filled at sign-off).
- A pointer to the bootstrap inputs (`programme/bootstrap/`).

Use the template at `templates/programme_foundation_pack.md`.

## Sign-off

The Foundation Pack must be signed off by the operator and founder before any Module Build can be authorised. Sign-off is recorded in the Working Brief's `Foundation Pack Sign-Off` field with date and signatories.

The sign-off conversation:

1. Walk the operator and founder through each of the five components.
2. Invite revisions; iterate until both are satisfied.
3. Record the explicit sign-off statement: *"The Foundation Pack is signed off as of [date] by [operator name] and [founder name]."*
4. Commit the signed-off Working Brief.

## After sign-off

The Programme is now ready for Module Build authorisation. Load `prompts/programme_coach/module_build_authorisation.md` for the first Module Build.

The module dependency graph is initialised from Component 4 (Initial Module Decomposition). It becomes a living state file from this point forward.

## What this module is not

- **Not a substitute for Stages 1–3.** If you find yourself producing Foundation Pack components without having run the conversations and analyses, stop. Return to `programme_bootstrapping.md`.
- **Not a single-session task.** Allow time for the operator and founder to read each component and respond. The whole Stage 4 may take days to a week.
- **Not optional.** No Module Build is authorised without the signed-off Pack.

---

*See `playbook/11_programme_bootstrapping.md` for the substantive chapter; `templates/programme_foundation_pack.md` for the Pack template; `playbook/05_vsm_reference.md` for the VSM reference instantiated in Component 5.*

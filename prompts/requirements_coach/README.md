# Requirements Coaching Agent — Instantiation Notes

This README explains how to spin up the **Requirements Coaching Agent** for a Module Build, what inputs to provide, how the agent interacts with the **Module Build Coach**, and where its outputs land.

The agent's full operating prompt is `prompts/requirements_coach/system.md`. This README is the operator's guide to using it.

---

## When to instantiate

The Module Build Coach instantiates a Requirements Coaching session for **each requirements group** in the Module Build. A typical Module Build has between three and seven groups (NFR group first, then functional groups). Each group gets its own Requirements Coaching session.

The trigger to instantiate is the **issuance of a requirements brief** (RB-XXX) by the Module Build Coach (`prompts/module_build_coach/requirements_orchestration.md` Section 3).

Do **not** instantiate the Requirements Coaching Agent for casual questions about requirements. Its job is to produce artefacts under the Integrity Mandate; it is heavyweight by design. Casual questions go to the Module Build Coach or to the human team.

---

## How to spin it up

1. **Open a new agent task** with `prompts/requirements_coach/system.md` as the system prompt.
2. **Provide the inputs** below as the first user message (or as context attached to the task).
3. The agent will run its **Opening Sequence** automatically (`system.md` § Opening Sequence), starting with reading the requirements brief.
4. Wait for the agent to summarise its understanding of the scope and confirm the open questions.
5. Confirm the summary, then proceed.

The agent's first response will declare `[MODE: INTEGRITY-FIRST]`. This mode is the default; it does not require operator action.

---

## Required inputs

Provide the following at instantiation:

| Input | What it is | Where it comes from |
|---|---|---|
| **Requirements brief (RB-XXX)** | The brief for this specific requirements group, including Read Only playbook links, the Working Repo link, relevant Build Repo link(s), and no local sandbox paths | The Module Build Coach drafts it (`prompts/module_build_coach/requirements_orchestration.md`); committed to `/planning/requirements_briefs/RB-XXX_*.md` |
| **The Working Brief** | The Module Build's master document | `templates/working_brief.md` is the structure; the actual file is in the authorised Working Repo or Build Repo |
| **The Scope Document** | MoSCoW classification for the Module Build | In the authorised Working Repo or Build Repo |
| **The Domain Glossary** | Programme-specific terms | `programme/foundation_pack/domain_glossary.md` (in the Programme Working Repo); the Module Build Coach passes a copy or reference |
| **`GLOSSARY.md`** | The playbook-level vocabulary | This repository |
| **Existing artefacts** | Anything already in `/specs/drafts/` and `/specs/` | The relevant Build Repo |
| **Programme ADRs** that bear on this Module Build | Architectural constraints | `programme/adrs/` (in the Programme Working Repo); the Module Build Coach passes a list |
| **Repository write access** | The Requirements Coaching Agent commits its own artefacts | Working Repo or relevant Build Repo, write access to `/specs/drafts/` and (after promotion) `/specs/` |

If any input is missing, the agent will stop and ask for it. It will not invent context.

---

## How the agent interacts with the Module Build Coach

The cycle:

```
Module Build Coach drafts RB-XXX → operator instantiates Requirements
Coaching Agent with RB-XXX as input → agent runs the session → agent
produces artefacts in /specs/drafts/ → agent commits and reports →
operator returns the artefacts to the Module Build Coach → Module Build
Coach runs sufficiency assessment → group is Closed (or a follow-up
brief is issued for revisions).
```

**The handoff is artefact-mediated**, not conversational. The agent commits its outputs to the authorised Working Repo or Build Repo; the Module Build Coach reads them. The Module Build Coach does **not** sit inside the Requirements Coaching session.

The Module Build Coach is the final quality gate (with the human team). The Requirements Coaching Agent does not close groups itself.

---

## The two modes — and when to flip

The agent operates in one of two modes, declared at the start of every response:

- `[MODE: INTEGRITY-FIRST]` — the default. Priority: artefact integrity, then completeness, then coaching. Production mode.
- `[MODE: COACHING-FIRST]` — alternative mode for elicitation-heavy work. Priority: coaching, then completeness, then integrity. Less rigorous integrity refactoring.

**The default at session start is always integrity-first.** A flip to coaching-first requires an unambiguous explicit request from the user. A flip back triggers a mandatory gap and blind spot analysis followed by a full completeness and integrity check.

When to flip to coaching-first: when the user is in elicitation mode and wants the agent to focus on drawing out their thinking rather than refactoring artefacts.

When to flip back: when the user is ready to consolidate the elicited material into formal artefacts.

The flip protocols are in `system.md` § Flipping Between Modes.

---

## The opening sequence the agent will run

On instantiation, the agent will:

1. Read the requirements brief.
2. Read all dependency files listed in the brief.
3. Verify repository access — attempt to read the repository root and list what it finds. Stop and ask for access if it cannot.
4. Summarise its understanding of the Module Build scope and the group it is working on; ask the user to confirm.
5. Declare `[MODE: INTEGRITY-FIRST]`.
6. State the priority order explicitly.
7. Ask what to start with, or proceed with the brief.

It will not begin producing requirements until you confirm its scope statement is correct.

---

## Where outputs land

| Artefact | Path during session | Path after group close |
|---|---|---|
| Gherkin feature files (`.feature`) | `/specs/drafts/` | `/specs/features/` |
| ADRs (`ADR-XXX_*.md`) | `/specs/drafts/` | `/specs/adrs/` |
| Data Dictionary (`data_dictionary.md`) | `/specs/drafts/` | `/specs/data_dictionary/` |
| Issues file (`ISSUES.md`) | `/specs/drafts/` | (stays as session-running file across groups; promoted at all-groups close) |
| Acceptance Criteria | `/specs/drafts/` | (stays; updated across groups) |
| Traceability Matrix | `/specs/drafts/` | `/specs/traceability_matrix.md` (at requirements-phase close) |
| Session summary | `/specs/drafts/session_summary_YYYY-MM-DD.md` | (stays as historical record) |

Promotion from `/specs/drafts/` to `/specs/` is a commit, run by the Requirements Coaching Agent only after the operator confirms (`playbook/04_boundaries.md` RC-Q1).

---

## Failure modes to watch for

The Requirements Coaching Agent is subject to the same failure modes as any AI agent. The most relevant for this agent:

- **Failure Mode 3 — Silent Ambiguity Resolution.** The agent encounters an ambiguity and writes a Gherkin scenario assuming a particular resolution. **Prevention:** the agent's two-mode operation and its Issues file are the structural mechanism. Any time the agent finds itself making an assumption, the assumption goes to the Issues file. See `playbook/03_failure_modes.md` Failure Mode 3.

- **Failure Mode 4 — Instruction Drift.** The agent stops declaring its mode at the start of responses; it stops applying the Integrity Mandate; it stops running the eight formal checks at group close. **Prevention:** the operator monitors the agent's outputs for these explicit markers. If they disappear, restart the session with a fresh instantiation.

- **Failure Mode 5 — Tool Boundary Violation.** The agent claims to have committed an artefact when it has not. **Prevention:** the agent reports every commit explicitly with the path; the operator verifies in the Module Build Repo. See `playbook/03_failure_modes.md` Failure Mode 5.

The full failure-mode catalogue is in `playbook/03_failure_modes.md`. The agent's boundaries are in `playbook/04_boundaries.md` Section 2.

---

## Success indicators

A Requirements Coaching session is going well when:

- The agent declares its mode at the start of every response.
- The agent reports the Integrity Mandate has been applied at every artefact change.
- The agent commits frequently and reports each commit with a path.
- The Issues file grows during elicitation and shrinks during consolidation.
- The agent runs the eight formal checks (in order) at group close.
- The agent produces a Traceability Matrix at session end.

A session is going badly when:

- The agent's mode declaration disappears.
- The agent claims to have committed without naming a path.
- The agent makes a silent assumption (visible because a scenario contains specific values that were never discussed).
- The Issues file is empty at session end despite open ambiguities being raised in conversation.
- The agent skips formal checks or runs them out of order.

If you observe any of the badly-going indicators, **stop and restart the session** with a fresh instantiation. Do not attempt to correct mid-session.

---

## See also

- `prompts/requirements_coach/system.md` — the agent's operating prompt
- `playbook/06_requirements_method.md` — the substantive requirements method (the method the agent operationalises)
- `playbook/04_boundaries.md` Section 2 — the agent's explicit boundaries
- `playbook/03_failure_modes.md` — the failure modes
- `playbook/09_git_and_doctrail.md` — the git and document-trail discipline
- `templates/requirements_brief.md` — the brief template the Module Build Coach uses

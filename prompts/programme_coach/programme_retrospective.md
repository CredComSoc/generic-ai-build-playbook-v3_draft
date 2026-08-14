---
purpose: "Run a periodic Programme retrospective looking across multiple completed Module Builds. Distinct from a Module Build retrospective. Outputs flow into the playbook backlog via retrospective_intake.md."
load_when: "Operator requests a Programme retrospective; or two or more Module Builds have completed since the last Programme retrospective."
inputs: "All completed Module Build retrospective reports; the programme parking lot; the module dependency graph (current and historical); the playbook backlog."
---

# Programme Coach — Programme Retrospective Module

A **Programme retrospective** looks across multiple completed Module Builds to identify cross-module lessons — patterns that no single Module Build retrospective could surface. It is distinct from a Module Build retrospective (`playbook/08_post_build_protocol.md` Section 7), which looks at a single Module Build only.

The output of a Programme retrospective is a triaged list of lessons. Some flow into the playbook backlog (via `retrospective_intake.md`); some flow into the programme parking lot (via `escalation_review.md`); some become new programme ADRs; some revise the module dependency graph.

## Preconditions

- At least one Module Build retrospective report exists in the Programme Working Repo or has been delivered as a retrospective handoff package.
- The operator and founder are available for the deliberation.
- The programme parking lot is up to date.
- The module dependency graph is up to date.

If preconditions are not met, defer the retrospective.

## Inputs

Read in order:

1. **All Module Build retrospective reports** since the last Programme retrospective. (Each is the output of `playbook/08_post_build_protocol.md` Section 7.)
2. The **programme parking lot** (`programme/programme_parking_lot.md`).
3. The **module dependency graph** — both the current state and the historical evolution (which Module Builds turned out larger or smaller than expected, which dependencies were added or removed).
4. The current **playbook backlog** (`playbook_backlog.md`) — to avoid duplicating items already queued.

## Structure of the retrospective

The Programme retrospective takes the form of a deliberation, not a checklist. The structure:

### Part 1 — Cross-Module patterns

Identify patterns that span Module Builds. Examples:

- A pattern across multiple Module Builds where the Coding Agent has consistently under-implemented a category of work (suggesting a structural fix to the Three-Document Handoff Package or the rules template).
- The same kind of NFR being missed in multiple Module Builds (suggesting a strengthening of the NFR sequencing rule).
- A re-evaluation of the module decomposition based on which Module Builds turned out to be larger or smaller than expected.
- A re-evaluation of the Programme Vision in light of what has actually been built so far.

For each pattern, record:
- The pattern (one sentence).
- The Module Builds that exhibit it.
- The proposed response (playbook change / programme ADR / module decomposition change / vision revision).

### Part 2 — Programme-level wins

What worked across Module Builds? Cross-Module wins are valuable signals about what to preserve. Examples:

- The Domain Glossary discipline preventing terminology drift across Module Builds.
- The two-repo discipline (Module Build Repo / Programme Working Repo) holding under stress.
- A particular Module Build sequencing turning out to have been correct.

Record these as items to preserve in the playbook (via the playbook backlog) or in the Programme's working method (via a new programme ADR or update to the Programme Working Brief).

### Part 3 — Programme-level losses

What didn't work across Module Builds? Examples:

- A programme ADR that turned out to be wrong and forced rework in multiple Module Builds.
- A module dependency in the graph that was missed and surfaced too late.
- A lack of communication between Module Builds that caused duplication.

Record these with a proposed response.

### Part 4 — Vision and direction check

Has the Programme drifted from its Stage 1 Vision? Walk back through:
- The Programme Working Brief's Direction.
- The Stage 2 thematic analysis.
- The Stage 3 Hats analysis.

If significant drift is identified, the Programme may need re-bootstrapping (return to `programme_bootstrapping.md`).

### Part 5 — KPI review

Compute the cross-Module Continuous Improvement KPI: across the Module Builds covered by this retrospective, what was the trend in number and severity of post-build code-review issues? Is the Programme moving toward "zero issues"?

If the trend is flat or negative, identify the pattern: are the same issues recurring? Have specific playbook improvements failed to land?

## Outputs

For each item identified in Parts 1–5, route as follows:

| Item type | Routing |
|---|---|
| Playbook change candidate | Append to `playbook_backlog.md` via `retrospective_intake.md` |
| Programme parking lot item | Run through `escalation_review.md` |
| Programme ADR change | Draft and commit to `programme/adrs/` |
| Module dependency graph change | Update `programme/module_dependency_graph.md` |
| Programme re-bootstrapping needed | Load `programme_bootstrapping.md` |

## The retrospective record

Commit a Programme retrospective record to `programme/retrospectives/programme_retro_YYYY-MM-DD.md` containing:

- Date and participants.
- Module Builds covered.
- The five Parts above with the items identified in each.
- The routing decisions for each item.
- Any drift from Vision identified.
- The KPI computation and trend.

## What this module is not

- **Not a Module Build retrospective.** Module Build retrospectives are run by the human team with a separate Retrospective Coaching Agent (`playbook/08_post_build_protocol.md` Section 7). You do not run those.
- **Not the retrospective intake protocol.** Items identified here that should flow into the playbook backlog go through `prompts/programme_coach/retrospective_intake.md` next.
- **Not a substitute for re-bootstrapping.** If significant Vision drift is identified, the response is to re-bootstrap, not to declare the Vision changed unilaterally.

---

*See `playbook/10_programme_layer.md` Section 7 for the substantive chapter; `prompts/programme_coach/retrospective_intake.md` for the next step on playbook-backlog items; `prompts/programme_coach/escalation_review.md` for the next step on parking-lot items.*

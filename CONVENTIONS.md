# Repository and Campaign Conventions

This document is the authoritative reference for all coaches (Programme Coach, Module Build Coach, Requirements Coach, Coding Agent) and the human team operating in a Programme. All conventions apply to the `[WORKING]` Programme Working Repo and, where stated, to any `[BUILD]` repositories named in the Repository Topology ADR (`templates/repository_topology_adr.md`).

This file governs **repository directory structure, naming, and branch/campaign lifecycle**. For the normative-language standard (MUST/SHOULD/MAY) and the conformance-account discipline, see `playbook/CONVENTIONS.md` — the two documents are distinct and both apply.

---

## 1. Directory structure

```
specs/
  {campaign}/             ← everything the module coach and requirements coach produce
    requirements_briefs/  ← RB handoff briefs (module-build-coach → requirements coach)
    features/             ← Gherkin scenarios
    adrs/                 ← campaign-scoped ADRs
    data_dictionary/      ← data dictionary (may be a folder or single file)
    migrations/           ← migration files (where applicable)
    fixtures/             ← test fixtures (where applicable)
    handoff_brief.md      ← coding agent handoff brief
    coding_agent_rules.md ← coding agent rules
    traceability_matrix.md
    acceptance_criteria.md
    requirements_map.md   ← if produced
    module_build_checklist.md ← if produced
    orientation_synthesis.md  ← if produced
    ...                   ← all other campaign-scoped specification artefacts

programme/
  module_commissions/     ← Programme Coach outbound commission documents only
  adrs/                   ← Programme-level PADRs (padr_NNN_*.md)
  foundation_pack/        ← programme_adr_index.md, programme_state_summary.md, working_brief.md
  assessments/            ← Programme-level analytical documents
  planning/                ← Programme-wide forward plans
  retrospectives/         ← Programme retrospectives
  process_evolution_notes/ ← Process change records
  bootstrap/               ← Bootstrapping source sets
```

---

## 2. Canonical placement rules

| Document type | Canonical home |
|---|---|
| Coding agent handoff brief | `specs/{campaign}/handoff_brief.md` |
| Coding agent rules | `specs/{campaign}/coding_agent_rules.md` |
| RB handoff briefs (module-build-coach → requirements coach) | `specs/{campaign}/requirements_briefs/rb-NNN_<slug>_brief.md` |
| Requirements outputs (RB packages, Gherkin, traceability, data dictionary, ADRs, migrations, fixtures) | `specs/{campaign}/` |
| Module build checklist, orientation synthesis (if produced) | `specs/{campaign}/` |
| Programme-coach-to-module-coach commission brief | `programme/module_commissions/` |
| Programme-level PADRs | `programme/adrs/padr_NNN_*.md` |
| Programme-wide planning, assessments, retrospectives | `programme/planning/`, `programme/assessments/`, `programme/retrospectives/` |

**Rule:** everything the module coach and requirements coach produce lives in `specs/{campaign}/`. Only the Programme Coach's outbound commission documents live in `programme/module_commissions/`.

---

## 3. Naming conventions

### Programme ADRs (PADRs)

Files are named `padr_NNN_<slug>.md` (e.g., `padr_016_api_conventions.md`). The `padr_` prefix distinguishes them from campaign-scoped ADRs.

### Campaign ADRs

Files are named `{campaign}_adr_NNN_<slug>.md` (e.g., `billing_adr_003_invoice_numbering.md`). The campaign prefix prevents number collisions between programme and campaign ADR sequences.

### Requirements packages and briefs

Files follow the pattern `RB-NNN_<slug>.md` within `specs/{campaign}/`, and `RB-NNN_<slug>_brief.md` within `specs/{campaign}/requirements_briefs/`. The `RB-` prefix is uppercase for all new campaigns.

### Session summaries and formal quality checks reports

Files follow the pattern `RB-NNN_session_summary.md` and `RB-NNN_formal_checks.md` within `specs/{campaign}/`. The number-first ordering groups all artefacts from the same requirements group together when sorted alphabetically.

### Legacy module-numbering naming

A Programme may have used a numbered Module Build convention (e.g. `MB-XXX`) before adopting the campaign naming convention in this file. Artefacts produced under that earlier convention are preserved as-is and must not be renamed. All new campaigns use the `{campaign}` pattern (a short descriptive name, e.g. `billing`, `onboarding`) instead of a sequential number. If a Programme is switching conventions mid-flight, record the switchover point and the legacy-naming exception explicitly in `programme/foundation_pack/programme_state_summary.md`, and preserve historical numbered artefacts unchanged.

---

## 4. Branch lifecycle rules

Every branch in `[WORKING]` has a defined creation point, naming pattern, merge condition, and deletion trigger. `programme/foundation_pack/programme_state_summary.md` **must** be updated at each lifecycle event (see §5 PSS update triggers).

| Branch type | Naming pattern | Created by | Created when | Merge condition | Deletion trigger |
|---|---|---|---|---|---|
| Requirements phase | `{campaign}/requirements` | Module Build Coach | Campaign authorisation memo is committed to `main`; clean-state declaration confirmed (§5) | All RB packages accepted; handoff brief and coding agent rules committed to `specs/{campaign}/`; PR reviewed and approved by Programme Coach | Immediately after merge |
| Build phase | `{campaign}/build` | Coding Agent | Handoff package committed to `specs/{campaign}/`; Module Build Coach has issued the handoff | Build complete; all tickets closed; passing tests committed; Programme Coach post-build review complete | Immediately after merge |
| Programme coach work | `chore/<slug>` or `programme/<slug>` | Programme Coach | As needed for structural or process changes | PR reviewed and approved | Immediately after merge |
| PADR production | `padr/<slug>` | MB Coach or Programme Coach | PADR batch commissioned | PR reviewed and approved by Programme Coach; no duplicate PADR numbers confirmed (§6.2) | Immediately after merge |
| Fix / hotfix | `fix/<slug>` | Any coach | Defect identified post-merge | PR reviewed and approved | Immediately after merge |

**Branch verification at session start:** at the start of any working session, the active coach must confirm it is operating on the correct branch for its role. If the branch does not exist or does not match the expected pattern from this table, the coach must halt and raise the discrepancy with the Programme Coach before proceeding.

---

## 5. Clean-state definition and PSS update triggers

### 5.1 Clean-state definition

Before any new campaign is authorised, the Programme Coach must verify that `[WORKING] main` is in a clean state and produce a written declaration. "Clean state" means all of the following are true:

1. **Zero open campaign branches** — `git branch -r | grep -v main` returns no campaign branches (i.e., no `{campaign}/requirements` or `{campaign}/build` branches).
2. **Programme State Summary is current** — `programme/foundation_pack/programme_state_summary.md` reflects the actual state of all campaigns and branches.
3. **Zero unresolved PADRs** — all PADRs cited as "Accepted" in any merged requirements package have standalone files in `programme/adrs/`. Check: `programme/foundation_pack/programme_adr_index.md` shows no "Bundle only" entries for merged campaigns.
4. **Zero stale path references** — run the following grep and confirm zero results:
   ```bash
   grep -r "specs/drafts\|module_build_briefs" . --include="*.md" | grep -v ".git"
   ```
   Add any Programme-specific superseded-path patterns (e.g. from an earlier naming convention) to this check as they arise.
5. **No duplicate PADR numbers** — `ls programme/adrs/padr_NNN_*.md` for any proposed new PADR number returns no existing file.

The clean-state declaration is a written statement committed to `main` as an update to `programme_state_summary.md` §3, confirming all five conditions are met and recording the date.

### 5.2 PSS update triggers (minimum required)

`programme/foundation_pack/programme_state_summary.md` must be updated when:

1. A new campaign branch is cut (add row to §3 Active Campaigns).
2. A campaign branch is merged (update status; note deletion).
3. A new PADR reaches standalone status (update §2 PADR table).
4. The clean-state declaration is produced (update §3 and record date).
5. A campaign is closed (update §3; trigger `prompts/programme_coach/campaign_closure.md`).

The PSS may be updated at any other time; these are the minimum required moments.

---

## 6. Process gates

### 6.1 PADR standalone file gate

Before any campaign build is signed off as complete, all PADRs cited as "Accepted" in that campaign's requirements packages must have standalone files in `programme/adrs/`. This is a hard gate enforced at module build authorisation (see `prompts/programme_coach/module_build_authorisation.md` precondition 9) and at campaign closure (see `prompts/programme_coach/campaign_closure.md`).

### 6.2 No-duplicate-PADR-numbers check

Before authoring or committing any new PADR, the Programme Coach **must** verify that the proposed number does not already exist as a standalone file in `programme/adrs/`. Run:

```bash
ls programme/adrs/padr_NNN_*.md
```

where `NNN` is the proposed number. If a file already exists with that number, allocate the next available number instead. Do not silently overwrite or shadow an existing PADR. This check must also be applied during PR review: any PR that adds a new `padr_NNN_*.md` file must be verified against the current `programme/adrs/` listing before merge.

**Why this gate exists:** it closes a real failure mode observed in practice — a standalone PADR file existed before a formal numbering scheme was established, and a later PR review did not check for pre-existing files with the same number before merging a second, colliding PADR. Left uncaught, this produces two accepted decisions under one number with no way to tell which governs.

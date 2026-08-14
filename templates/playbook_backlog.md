# Playbook Backlog

## Purpose

The Playbook Backlog is the system-evolution state file for the AI Build Playbook itself. It holds proposed improvements to the playbook — its chapters, prompts, templates, and boundaries — that have been identified through Module Build retrospectives, programme retrospectives, and the retrospective intake protocol. Items are MoSCoW-classified and carry FW-XXX, CP-XXX, or PB-XXX reference numbers. The Programme Coach populates it from intake reports; the playbook is then improved in a future refactor cycle. The backlog is not a request list — every item must trace to a specific retrospective finding and an INTAKE-XXX report.

## When to create / When to update

**Create:** When the first retrospective intake report is produced. Initially populated from the first INTAKE-XXX report.

**Update:** After each retrospective intake. Each INTAKE-XXX report produces one or more backlog entries. The Programme Coach appends new entries; does not edit existing entries without a new intake justification.

## Schema

```yaml
last_updated: ISO-8601           # date of last update
next_fw_id: string               # e.g. "FW-013" — next available FW number
next_cp_id: string               # e.g. "CP-005" — next available CP number
next_pb_id: string               # e.g. "PB-003" — next available PB number

items:
  - id: string                   # FW-XXX | CP-XXX | PB-XXX
    title: string                # short title of the improvement
    category: failure-mode-driven | coaching-prompt-driven | programme-bootstrapping-driven
    moscow: M | S | C | W
    source_intake: string        # e.g. "INTAKE-001"
    source_retro_items: [string] # e.g. ["F-03", "CP-06"] from the source retro
    target_files: [string]       # which playbook files would change
    description: string          # what the change is; one to three sentences
    rationale: string            # why this addresses the retro finding
    status: pending | in-progress | complete | rejected
    completed_in_refactor: string | null  # e.g. "v2 refactor" — when done
    rejection_reason: string | null
```

## Template body

```markdown
# Playbook Backlog

**Last updated:** {{date}}
**Next FW ID:** {{FW-XXX}}
**Next CP ID:** {{CP-XXX}}
**Next PB ID:** {{PB-XXX}}

---

## Must Have

| ID | Title | Category | Source | Target Files | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| {{FW-XXX}} | {{Title}} | {{failure-mode-driven}} | INTAKE-{{XXX}} | `{{path/to/file.md}}` | pending |

## Should Have

| ID | Title | Category | Source | Target Files | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| {{CP-XXX}} | {{Title}} | {{coaching-prompt-driven}} | INTAKE-{{XXX}} | `{{path/to/prompt.md}}` | pending |

## Could Have

| ID | Title | Category | Source | Target Files | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| {{PB-XXX}} | {{Title}} | {{programme-bootstrapping-driven}} | INTAKE-{{XXX}} | `{{path/to/template.md}}` | pending |

## Won't Have (Rejected)

| ID | Title | Category | Source | Rejection Reason |
| :--- | :--- | :--- | :--- | :--- |
| {{FW-XXX}} | {{Title}} | {{category}} | INTAKE-{{XXX}} | {{Reason}} |

---

## Per-Item Detail

### {{FW-XXX}}: {{Title}}

**Category:** failure-mode-driven
**MoSCoW:** Must Have
**Source intake:** INTAKE-{{XXX}}
**Source retro items:** {{F-XX, CP-XX}}
**Target files:** `{{path/to/file.md}}`
**Status:** pending

{{Two to three sentences describing the change, why it addresses the retro finding, and what specifically in the target file needs to change.}}
```

## Example

```markdown
# Playbook Backlog

**Last updated:** 2026-05-22
**Next FW ID:** FW-013
**Next CP ID:** CP-007
**Next PB ID:** PB-004

---

## Must Have

| ID | Title | Category | Source | Target Files | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| FW-011 | Add pre-handoff gate to prevent Three-Document conflation | failure-mode-driven | INTAKE-001 | `playbook/07_handoff_package.md`, `prompts/module_build_coach/produce_handoff_package.md` | complete |
| FW-012 | Strengthen anti-loop check cadence — daily, not weekly | failure-mode-driven | INTAKE-001 | `playbook/02_warm_cold_rhythm.md`, `prompts/module_build_coach/end_of_day_batch.md` | complete |

## Should Have

| ID | Title | Category | Source | Target Files | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| CP-005 | Add CP-01 (test files as named deliverables) to handoff brief authoring discipline | coaching-prompt-driven | INTAKE-001 | `prompts/module_build_coach/produce_handoff_package.md` | complete |
| CP-006 | Add NFR sequencing gate: NFRs must be the first requirements group | coaching-prompt-driven | INTAKE-001 | `prompts/module_build_coach/requirements_orchestration.md` | complete |

## Could Have

| ID | Title | Category | Source | Target Files | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| PB-003 | Add explicit re-bootstrap trigger when vision drift is detected | programme-bootstrapping-driven | INTAKE-002 | `playbook/11_programme_bootstrapping.md`, `prompts/programme_coach/programme_bootstrapping.md` | pending |

## Won't Have (Rejected)

| ID | Title | Category | Source | Rejection Reason |
| :--- | :--- | :--- | :--- | :--- |
| FW-009 | Add daily automated dependency scanning as a Module Build requirement | failure-mode-driven | INTAKE-001 | Dependency monitoring is an operational concern, not a Module Build Coach responsibility. The programme operator handles it. Adding it to Module Build requirements would over-constrain Module Builds with no external dependencies. |

---

## Per-Item Detail

### FW-011: Add pre-handoff gate to prevent Three-Document conflation

**Category:** failure-mode-driven
**MoSCoW:** Must Have
**Source intake:** INTAKE-001
**Source retro items:** F-05, CP-03
**Target files:** `playbook/07_handoff_package.md`, `prompts/module_build_coach/produce_handoff_package.md`
**Status:** complete (v2 refactor)

The LLM Test Data Generator retrospective (April 2026) identified that the Module Build Coach conflated the Three-Document Handoff Package into a single file after the pre-handoff Q&A. This change adds an explicit four-item pre-handoff gate checklist to `playbook/07_handoff_package.md` and encodes the anti-conflation rule as the single most important rule in `prompts/module_build_coach/produce_handoff_package.md`. The rule is structural: three distinct Write actions, one per file, with explicit naming.

### CP-005: Add CP-01 (test files as named deliverables) to handoff brief authoring discipline

**Category:** coaching-prompt-driven
**MoSCoW:** Should Have
**Source intake:** INTAKE-001
**Source retro items:** F-07, CP-01
**Target files:** `prompts/module_build_coach/produce_handoff_package.md`
**Status:** complete (v2 refactor)

The retrospective found that the Coding Agent deprioritised test scaffolding because it appeared late in the handoff brief and was not named explicitly. CP-01 requires test file names to be stated explicitly in the handoff brief's opening section, before feature descriptions. This ensures the Coding Agent treats tests as first-class deliverables, not afterthoughts.
```

## Notes for the maintaining agent

1. **Every item must trace to an INTAKE-XXX report.** The Programme Coach does not add items to the playbook backlog directly from observation or informal feedback. All items enter through the retrospective intake protocol. If you want to add an item, run the intake protocol first.

2. **ID numbering is global and permanent.** FW-001 through FW-N are sequential across all intakes. Do not reuse IDs. Track the next available IDs in the header fields (`next_fw_id`, `next_cp_id`, `next_pb_id`).

3. **Do not edit existing item descriptions without a new intake.** If a new retrospective provides more detail about a previously intaken item, create a new item referencing the previous one, or update the existing item with a dated note and the new INTAKE reference.

4. **Complete items are kept.** Set status to `complete` with the refactor cycle reference when an item is addressed. Do not delete completed items — they are a record of playbook evolution.

5. **The backlog is not the Module Build parking lot or the programme parking lot.** Items in those lots are Module Build-scope or Programme-scope issues. The playbook backlog is for systemic improvements to the playbook itself. If an item in a parking lot reveals a playbook improvement need, run the intake protocol; do not directly add it here.

---

## Initial backlog — seeded from the LLM Test Data Generator retrospective (April 2026)

The three items below were deferred as Could Haves during the v2 refactor. They originate from `RetrospectiveReport_LLMTestDataGenerator.md` (April 2026). They are preserved here as provisional seed entries pending a formal INTAKE-XXX report when the retrospective intake protocol is run against the LLM TDG retrospective.

**Last updated:** 2026-05-14
**Next FW ID:** FW-013 (FW-001 through FW-012 consumed by source repo and v2 refactor)
**Next CP ID:** CP-008 (CP-001 through CP-007 consumed by canary retro and v2 refactor)
**Next PB ID:** PB-004

---

### Could Have

| ID | Title | Category | Source | Target Files | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| PB-001 | Module Build Coach decomposition into a Python script | failure-mode-driven | LLM TDG Retrospective, April 2026 (FW-08) | `prompts/module_build_coach/system.md` and all module files | pending |
| PB-002 | Dedicated NFR Coach agent | failure-mode-driven | LLM TDG Retrospective, April 2026 (FW-09) | `prompts/` (new directory: `nfr_coach/`) | pending |
| PB-003 | Reusable Replit-specific coding agent knowledge document | failure-mode-driven | LLM TDG Retrospective, April 2026 (FW-10) | New file: `prompts/coding_agent/replit_supplement.md` | pending |

---

### Per-Item Detail

#### PB-001: Module Build Coach decomposition into a Python script

**Category:** failure-mode-driven
**MoSCoW:** Could Have
**Source intake:** Provisional — pending INTAKE-001 (LLM TDG retrospective formal intake)
**Source retro items:** FW-08
**Target files:** `prompts/module_build_coach/system.md`, `prompts/module_build_coach/*.md`
**Status:** pending

The LLM TDG retrospective identified that the prompt-based Module Build Coach could be replaced by a Python script with hard-coded phase gates, preventing the agent from skipping or reordering mandatory steps. This is a significant architectural change — it replaces an AI-orchestrated process with a programmatic one. Deferred until the v2 prompt-based operation produces sufficient evidence about which steps are actually skipped in practice. A Python orchestrator is only justified if the evidence shows consistent gate-skipping that prompts cannot prevent.

#### PB-002: Dedicated NFR Coach agent

**Category:** failure-mode-driven
**MoSCoW:** Could Have
**Source intake:** Provisional — pending INTAKE-001 (LLM TDG retrospective formal intake)
**Source retro items:** FW-09
**Target files:** `prompts/` (new `nfr_coach/` directory); `playbook/06_requirements_method.md`
**Status:** pending

A specialised requirements coaching agent with a library of context-aware NFRs, capable of prompting domain experts through security, performance, accessibility, and deployment constraints in a structured way. The v2 refactor addresses the immediate NFR gap through the NFR sequencing rule (FW-05) and the NFR tiering protocol. A dedicated NFR Coach would provide deeper elicitation capability for programmes where NFR specification is a recurring challenge.

#### PB-003: Reusable Replit-specific coding agent knowledge document

**Category:** failure-mode-driven
**MoSCoW:** Could Have
**Source intake:** Provisional — pending INTAKE-001 (LLM TDG retrospective formal intake)
**Source retro items:** FW-10
**Target files:** `prompts/coding_agent/replit_supplement.md` (new)
**Status:** pending

A dedicated document capturing the Replit-specific patterns developed during the LLM TDG project: the Vitest harness design strategy, the checkpoint-commit pattern and `commit_log.md` equivalent, the Railway deployment context, and known Replit agent behaviour patterns (including its tendency to deprioritise tests under build pressure). The v2 refactor covers the principle (environment-aware audit trail in `prompts/module_build_coach/onboarding.md` Step 6 and `playbook/09_git_and_doctrail.md` § 2), but a full Replit-specific reference document would accelerate onboarding for Replit-first programmes.

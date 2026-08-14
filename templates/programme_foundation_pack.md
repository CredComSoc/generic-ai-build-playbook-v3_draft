# Programme Foundation Pack

## Purpose

The Programme Foundation Pack is the assembly of five documents produced at the end of Stage 4 of Programme bootstrapping. It is the authorisation gate for the entire Programme: no Module Build can be authorised until the Pack exists and is signed off by the operator and founder. The Pack contains the five components that give any downstream Module Build Coach the full context it needs to operate: what the Programme is building, what is in and out of scope, the shared vocabulary, how modules relate to each other, and how the VSM is instantiated for this Programme. This template is an index document — it references the five component files rather than containing them inline.

## When to create / When to update

**Create:** At the end of Stage 4 of Programme bootstrapping, once all five components have been drafted and reviewed. File the index at `programme/foundation_pack/index.md`.

**Update:** When a component is revised and re-signed (e.g., a direction change triggers a scope document revision). Update the component's status and sign-off date. If the revision is substantial enough to be considered a re-bootstrap, run all four bootstrapping stages again and produce a new index with a new sign-off.

## Schema

```yaml
programme_name: string           # Programme name
date_created: ISO-8601           # date the pack was first assembled
last_updated: ISO-8601           # date of last update

components:
  programme_working_brief:
    path: string                 # e.g. "programme/foundation_pack/working_brief.md"
    status: draft | reviewed | signed-off
    signed_off_by: string | null # name(s) of signatories
    signed_off_at: ISO-8601 | null

  programme_scope_document:
    path: string
    status: draft | reviewed | signed-off
    signed_off_by: string | null
    signed_off_at: ISO-8601 | null

  domain_glossary:
    path: string
    status: draft | reviewed | signed-off
    signed_off_by: string | null
    signed_off_at: ISO-8601 | null

  initial_module_decomposition:
    path: string
    status: draft | reviewed | signed-off
    signed_off_by: string | null
    signed_off_at: ISO-8601 | null

  programme_vsm_instantiation:
    path: string
    status: draft | reviewed | signed-off
    signed_off_by: string | null
    signed_off_at: ISO-8601 | null

pack_status: incomplete | complete | signed-off
foundation_pack_sign_off:
  date: ISO-8601 | null
  signed_off_by: [string]        # names of operator and founder

gate: |
  No Module Build can be authorised until pack_status is signed-off.
  The Programme Coach enforces this gate.
```

## Template body

```markdown
# Programme Foundation Pack — {{Programme Name}}

**Created:** {{date}}
**Last updated:** {{date}}
**Pack status:** {{incomplete | complete | signed-off}}

---

> **Gate:** No Module Build can be authorised until this pack has status `signed-off`. The Programme Coach enforces this gate. If you are a Module Build Coach and this pack is not yet signed off, you may not proceed with Module Build planning. Return to the Programme Coach.

---

## Components

### 1. Programme Working Brief

**Path:** `{{programme/foundation_pack/working_brief.md}}`
**Status:** {{draft | reviewed | signed-off}}
**Signed off by:** {{Name(s) | —}}
**Signed off at:** {{date | —}}

The Programme Working Brief establishes: the Programme's long-term direction and vision; the agent roster; confirmed cross-Programme technical decisions; infrastructure baseline; key Programme-level constraints; and RACI for Programme-level decisions. It is the analogue of the Module Build Working Brief, but scoped to the Programme as a whole.

---

### 2. Programme Scope Document

**Path:** `{{programme/foundation_pack/scope_document.md}}`
**Status:** {{draft | reviewed | signed-off}}
**Signed off by:** {{Name(s) | —}}
**Signed off at:** {{date | —}}

The Programme Scope Document defines the Programme-level MoSCoW classification: what the Programme must produce (Module Builds that are Must Have), what it should produce (Should Have Module Builds or capabilities), and what is explicitly excluded. It is the policy boundary for Module Build authorisation decisions.

---

### 3. Domain Glossary

**Path:** `{{programme/foundation_pack/domain_glossary.md}}`
**Status:** {{draft | reviewed | signed-off}}
**Signed off by:** {{Name(s) | —}}
**Signed off at:** {{date | —}}

The Domain Glossary defines the authoritative vocabulary for the Programme's problem domain. Every term that appears in requirements artefacts must resolve here. The Module Build Coach and Requirements Coaching Agent consult this document as a primary reference; inconsistency with the glossary is a formal check failure.

---

### 4. Initial Module Decomposition

**Path:** `{{programme/foundation_pack/module_decomposition.md}}`
**Status:** {{draft | reviewed | signed-off}}
**Signed off by:** {{Name(s) | —}}
**Signed off at:** {{date | —}}

The Initial Module Decomposition names and describes each planned Module Build, their dependencies, and their sequencing rationale. It is the source from which the Module Dependency Graph is initialised. It does not lock the Programme into a fixed structure — Module Builds may be added, split, or merged as the Programme evolves — but it provides the baseline from which the Programme Coach manages the dependency graph.

---

### 5. Programme VSM Instantiation

**Path:** `{{programme/foundation_pack/vsm_instantiation.md}}`
**Status:** {{draft | reviewed | signed-off}}
**Signed off by:** {{Name(s) | —}}
**Signed off at:** {{date | —}}

The Programme VSM Instantiation describes how the five VSM systems are instantiated for this Programme: which agents fill S1 (operations), S2 (coordination), S3 (resource management), S4 (environmental intelligence), and S5 (identity and policy) roles. It makes explicit how the warm-cold rhythm, the parking lot escalation path, and the authorisation gate operate within this Programme's specific human-team and tooling configuration.

---

## Foundation Pack Sign-Off

| Signatory | Role | Date |
| :--- | :--- | :--- |
| {{Name}} | {{Founder \| Programme operator}} | {{date}} |
| {{Name}} | {{Founder \| Programme operator}} | {{date}} |

**Notes:** {{Any qualifications on the sign-off, or "None"}}
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Programme Foundation Pack — Tasks Programme

**Created:** 2026-05-02
**Last updated:** 2026-05-02
**Pack status:** signed-off

---

> **Gate:** No Module Build can be authorised until this pack has status `signed-off`. The Programme Coach enforces this gate.

---

## Components

### 1. Programme Working Brief

**Path:** `programme/foundation_pack/working_brief.md`
**Status:** signed-off
**Signed off by:** Maria, Sam
**Signed off at:** 2026-05-02

The Programme Working Brief establishes: the long-term direction (a personal task tracker a founder reaches for first thing in the morning and last thing at night); the agent roster (Programme Coach, Module Build Coach, Requirements Coaching Agent, Coding Agent); confirmed cross-Programme technical decisions (TypeScript, Vercel, PostgreSQL, Vitest); and RACI for Programme-level decisions (Maria and Sam as approvers).

---

### 2. Programme Scope Document

**Path:** `programme/foundation_pack/scope_document.md`
**Status:** signed-off
**Signed off by:** Maria, Sam
**Signed off at:** 2026-05-02

The Programme Scope Document defines: Must Have Module Builds (account management, task CRUD, weekly review); Should Have (light project structure, dependency monitoring process); Could Have (calendar integration, team/collaboration features); Won't Have in Phase 1 (multi-tenant/team accounts, offline sync, native mobile apps).

---

### 3. Domain Glossary

**Path:** `programme/foundation_pack/domain_glossary.md`
**Status:** signed-off
**Signed off by:** Maria, Sam
**Signed off at:** 2026-05-02

Key terms: Task (a single trackable unit of work owned by one user; "Item" is forbidden), Session (an authenticated device connection; distinct from Account), Canonical schema (the internal calendar-event format, provider-agnostic), Project (a lightweight grouping of tasks; not a full project-management construct), Weekly Review (the guided reflection flow over a user's open and completed tasks).

---

### 4. Initial Module Decomposition

**Path:** `programme/foundation_pack/module_decomposition.md`
**Status:** signed-off
**Signed off by:** Maria, Sam
**Signed off at:** 2026-05-02

Five planned Module Builds: MB-001 (account management — registration and sessions), MB-002 (task CRUD — depends on MB-001), MB-003 (weekly review — depends on MB-002), MB-004 (light project structure — depends on MB-002), MB-005 (calendar integration — depends on MB-002 and MB-003). Sequential sequencing for MB-001 and MB-002; MB-003, MB-004, and MB-005 can run in parallel after MB-002.

---

### 5. Programme VSM Instantiation

**Path:** `programme/foundation_pack/vsm_instantiation.md`
**Status:** signed-off
**Signed off by:** Maria, Sam
**Signed off at:** 2026-05-02

S1 (operations): each Module Build Coach; S2 (coordination): warm-cold rhythm, handoff notes, session charters; S3 (resource management): daily state documents, MoSCoW boundary enforcement; S3* (audit): course-correction signals, capture signals, parking lot escalation; S4 (environmental intelligence): rolling plan, dependency graph, retrospective intake; S5 (identity and policy): Programme Foundation Pack, programme ADRs, Foundation Pack sign-off gate.

---

## Foundation Pack Sign-Off

| Signatory | Role | Date |
| :--- | :--- | :--- |
| Maria | Founder | 2026-05-02 |
| Sam | Programme operator | 2026-05-02 |

**Notes:** Sign-off covers all five components. Calendar-provider sequencing (PPL item) is noted as open; it must be resolved via a Programme ADR before MB-005 is authorised.
```

## Notes for the maintaining agent

1. **The gate is absolute.** No Module Build may be authorised until pack_status is `signed-off`. Do not improvise a Foundation Pack to clear the gate. Do not treat a partial pack as sufficient. If the operator asks to begin a Module Build before sign-off, state the gate requirement explicitly and decline.

2. **Five components are mandatory.** The Pack is not complete without all five. If one component is missing or not yet drafted, the pack_status remains `incomplete`. Every component must reach `signed-off` before the pack itself can be signed off.

3. **Sign-off is by both operator and founder.** The Foundation Pack is a joint commitment. A sign-off by the operator alone is not sufficient. The founder must sign off.

4. **Revisions after sign-off.** If a component is revised after sign-off (e.g., a scope change), reset that component's status to `draft`, produce the revision, and obtain a new sign-off for the revised component. If the revision is minor, a pack-level re-sign may not be required — the Programme Coach makes this call. If the revision is substantial (direction change), re-bootstrap.

5. **The Initial Module Decomposition is the seed for the Module Dependency Graph.** After Foundation Pack sign-off, the Programme Coach initialises `module_dependency_graph.md` from the decomposition. The decomposition is not locked — the graph evolves — but every change to the graph that diverges from the decomposition should be recorded with a rationale.

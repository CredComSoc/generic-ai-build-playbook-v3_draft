# Working Brief

## Purpose

The Working Brief is the master document for a single Module Build. It is signed off by the human team before any build work begins and remains the canonical reference throughout the Module Build. The Module Build Coach reads it at the start of every session to orient itself to scope, constraints, technical decisions, and infrastructure state. It is not a planning document — it is a signed statement of what has been agreed. The Module Build Coach does not alter scope, technical decisions, or RACI by unilateral action; those fields reflect human-team decisions.

## When to create / When to update

**Create:** Once, at Module Build inception, before any requirements sessions begin. The operator and founder co-author it; the Module Build Coach does not produce the first draft unaided.

**Update:** Sparingly. The Preflight Status field is updated when preflight completes. Technical decisions may be added when the human team confirms them. Scope changes require a new sign-off entry. Do not update in response to build-phase discoveries without explicit human team sign-off.

## Schema

```yaml
version: string              # e.g. "1.0", "1.1" — increment on substantive change
date: ISO-8601               # date of current version
status: Draft | Approved     # Approved = human-team sign-off obtained

current_unit_of_work:
  name: string               # short name of this Module Build
  module_build_scope: string # one sentence: what is being built
  deployment_target: string  # e.g. "local execution", "Railway production"
  success_criteria: string   # one sentence: what done looks like
  duration: string           # e.g. "3 days", "one build sprint"
  programme_vision: string   # one sentence: the wider Programme direction (not this build)

module_build_repo: string    # repo path, e.g. "org/repo-name"

direction:
  programme_vision: string   # 2–4 sentences on the long-term Programme direction
  build_context: string      # how this Module Build serves the Programme

agent_roster:
  - role: string             # e.g. "Programme Coach", "Module Build Coach", "Coding Agent"
    tool_or_model: string    # e.g. "Claude Code", "Cursor", "Replit"
    responsibilities: string # brief description
  coding_agent_characterisation: string  # tool-specific notes; commit discipline; runtime behaviour

confirmed_technical_decisions:
  - category: string         # e.g. "Language", "Testing framework", "Database"
    decision: string         # the confirmed choice
    notes: string | null     # any qualifications

infrastructure_state:
  preflight_status: Pending | Complete | Failed
  repository: string         # status: e.g. "created at org/repo", "needs creation"
  deployment_environment: string | null
  dummy_data: string | null  # notes on test data availability

key_constraints:
  - description: string      # numbered constraints; each one sentence

decision_authority:
  - role: string             # e.g. "Approval", "Advisory"
    persons: [string]        # names
    authority: string        # brief description of what they can do

source_material:
  - description: string      # e.g. "Verbal intake, 13 April 2026"
```

## Template body

```markdown
# {{Module Build Name}} — Working Brief

**Version:** {{version}}
**Date:** {{date}}
**Status:** {{Draft | Approved}}

---

## 1. Critical: Current Unit of Work

*This section is mandatory. It prevents the Module Build Coach from conflating the immediate Module Build with the wider Programme Direction/Vision (a known failure mode).*

**The current unit of work is the {{Module Build Name}}.** It is a scoped, self-contained exercise with its own deployment target and success criteria. It is not the full {{Programme Name}}.

| Attribute | Current Unit of Work (this Module Build) | Full Programme Vision |
| :--- | :--- | :--- |
| **Scope** | {{What this Module Build builds, in one sentence}} | {{The long-term Programme aspiration}} |
| **Deployment target** | {{Deployment target for this Module Build}} | {{Target for the full Programme}} |
| **Success criteria** | {{What done looks like for this Module Build}} | {{What the Programme is ultimately trying to achieve}} |
| **Duration** | {{Expected duration, e.g. "5 days"}} | {{Programme lifetime, e.g. "Long-term programme"}} |

**Module Build Repository:** `{{org/repo-name}}`

---

## 2. Direction (The Programme Vision)

{{2–4 sentences describing the Programme's long-term direction. What is the product trying to become? What problem does it solve at scale?}}

{{1–2 sentences on how this Module Build specifically serves that direction. Why does this Module Build need to exist for the Programme to succeed?}}

---

## 3. The Agent Roster

| Agent Role | Tool / Model | Responsibilities |
| :--- | :--- | :--- |
| **Programme Coach** | {{tool}} | Governs the playbook; authorises Module Builds; does not get involved in Module Build execution. |
| **Module Build Coach** | {{tool}} | Orchestrates requirements, maintains the rolling plan, enforces the working method, produces handoff briefs. **Never writes code or requirements artefacts.** |
| **Requirements Coaching Agent** | {{tool}} | Produces Gherkin feature files, ADRs, and data dictionary entries under the Integrity Mandate. |
| **Coding Agent** | {{tool}} | Writes application code, test harnesses, and infrastructure configuration from the Three-Document Handoff Package. |

**Coding Agent Characterisation:** {{Tool-specific notes: how does the Coding Agent communicate? Does it commit directly? What are its runtime constraints? What must be stated prominently to avoid deprioritisation?}}

---

## 4. Confirmed Technical Decisions

The following technical choices have been confirmed and are not open for reconsideration by the Module Build Coach unless explicitly requested by the human team.

| Category | Confirmed Choice | Notes |
| :--- | :--- | :--- |
| **Language** | {{e.g. TypeScript}} | — |
| **Coding tool** | {{e.g. Cursor}} | {{Characterisation note}} |
| **Testing framework** | {{e.g. Vitest}} | To be scaffolded before feature code |
| **Database** | {{e.g. PostgreSQL on Railway}} | — |
| **Deployment** | {{e.g. Railway production}} | {{Any qualifications}} |
| **Version control** | {{e.g. GitHub (org/repo)}} | Verbose commit bodies mandatory |

---

## 5. Infrastructure State (Preflight)

*Before the Module Build Coach begins requirements orchestration or build planning, the infrastructure state must be known.*

- **Preflight Status:** {{Pending | Complete | Failed}}
- **Repository:** {{Created at org/repo | Needs creation}}
- **Deployment Environment:** {{Status and location, or "not required"}}
- **Dummy Data / Test Data:** {{Status, or "not applicable"}}

---

## 6. Key Constraints

The following constraints govern this Module Build:

1. **MoSCoW is the policy boundary.** The Scope Document defines what is Must, Should, Could, and Won't. The Module Build Coach enforces this boundary.
2. **The Integrity Mandate.** The requirements artefact set (Gherkin, ADRs, data dictionary) must be internally consistent at all times.
3. {{Add additional constraints as confirmed by the human team.}}

---

## 7. Decision Authority (RACI)

| Role | Person(s) | Authority |
| :--- | :--- | :--- |
| **Approval** | {{Names}} | Final sign-off on plan and deliverables |
| **Advisory** | {{Names}} | Consulted; no approval authority |

---

## Source Material

- {{Description of source material: verbal intake, prior session handoff notes, etc.}}
```

## Example

```markdown
# Insight Membership Data Pipeline — Working Brief

**Version:** 1.0
**Date:** 14 May 2026
**Status:** Approved

---

## 1. Critical: Current Unit of Work

*This section is mandatory. It prevents the Module Build Coach from conflating the immediate Module Build with the wider Programme Direction/Vision (a known failure mode).*

**The current unit of work is the Insight Membership Data Pipeline Module Build.** It is a scoped, self-contained exercise with its own deployment target and success criteria. It is not the full Local Loop programme.

| Attribute | Current Unit of Work (this Module Build) | Full Programme Vision |
| :--- | :--- | :--- |
| **Scope** | Build a headless backend service that ingests Xero invoice data via OAuth, normalises it to a canonical schema, and persists it to PostgreSQL | A robust, accurate, and reliable graph of local obligations on a real-time basis, leveraged to provide useful insights and actionable analysis |
| **Deployment target** | Railway (staging environment) | Production Local Loop platform |
| **Success criteria** | A deployable TypeScript service that ingests authenticated Xero data, passes all Gherkin scenarios, and persists normalised invoices to PostgreSQL with a test coverage report showing >80% line coverage | Full real-time local obligation graph with clearing and analytical query capabilities |
| **Duration** | 5 days (one build sprint) | Long-term programme |

**Module Build Repository:** `mcsadmin/insight-membership-data-pipeline`

---

## 2. Direction (The Programme Vision)

The long-term Programme direction is a robust, accurate, and reliable graph of local obligations on a real-time basis, which can be leveraged to provide useful insights and actionable analysis for Local Loop members.

This Module Build serves that direction by establishing the ingestion foundation: without a reliable, schema-agnostic Xero data pipeline, no subsequent module can build the obligation graph. The canonical schema produced here is the backbone all downstream modules depend on.

---

## 3. The Agent Roster

| Agent Role | Tool / Model | Responsibilities |
| :--- | :--- | :--- |
| **Programme Coach** | Claude Code (`prompts/programme_coach/system.md`) | Governs the playbook; authorises Module Builds; does not get involved in Module Build execution. |
| **Module Build Coach** | Claude Code (`prompts/module_build_coach/system.md`) | Orchestrates requirements, maintains the rolling plan, enforces the working method, produces handoff briefs. **Never writes code or requirements artefacts.** |
| **Requirements Coaching Agent** | Claude Code (`prompts/requirements_coach/system.md`) | Produces Gherkin feature files, ADRs, and data dictionary entries under the Integrity Mandate. |
| **Coding Agent** | Cursor | Writes application code, test harnesses, and infrastructure configuration from the Three-Document Handoff Package. |

**Coding Agent Characterisation:** Cursor is a desktop AI coding environment with direct Git integration. It can commit directly to the repository. Non-functional requirements (test coverage, error handling) should appear at the top of the handoff brief. The agent applies verbose commit bodies reliably when explicitly instructed; confirm commit discipline in the pre-handoff Q&A.

---

## 4. Confirmed Technical Decisions

| Category | Confirmed Choice | Notes |
| :--- | :--- | :--- |
| **Language** | TypeScript | — |
| **Coding tool** | Cursor | Desktop AI coding environment with direct Git integration |
| **Testing framework** | Vitest | To be scaffolded before feature code; unit and integration layers |
| **Database** | PostgreSQL | Hosted on Railway |
| **Deployment** | Railway (staging) | Production deployment out of scope for this Module Build |
| **Version control** | GitHub (`mcsadmin/insight-membership-data-pipeline`) | Verbose commit bodies mandatory |

---

## 5. Infrastructure State (Preflight)

- **Preflight Status:** Complete
- **Repository:** Created at `mcsadmin/insight-membership-data-pipeline`
- **Deployment Environment:** Railway staging project created; environment variables provisioned
- **Dummy Data / Test Data:** Xero sandbox account confirmed available for integration testing

---

## 6. Key Constraints

1. **MoSCoW is the policy boundary.** The Scope Document defines what is Must, Should, Could, and Won't. The Module Build Coach enforces this boundary.
2. **The Integrity Mandate.** The requirements artefact set (Gherkin, ADRs, data dictionary) must be internally consistent at all times.
3. **Schema must be platform-agnostic from the outset.** The Xero connector translates Xero's data format into the canonical internal schema; the schema must not contain Xero-specific fields. Adding a QuickBooks connector later must not require schema changes.
4. **No secrets in code.** All Xero OAuth credentials and database connection strings must be environment variables.

---

## 7. Decision Authority (RACI)

| Role | Person(s) | Authority |
| :--- | :--- | :--- |
| **Approval** | Dil, Tom | Final sign-off on plan and deliverables |
| **Advisory** | Paul, Yani | Consulted; no approval authority |

---

## Source Material

- Verbal intake responses provided by the human team, 13 May 2026.
- Thematic analysis paper: `programme/bootstrap/thematic_analysis.md`
- Programme Foundation Pack: `programme/foundation_pack/index.md`
```

## Notes for the maintaining agent

1. **The "Critical: Current Unit of Work" section must be the first content section.** Never move or remove it. Its job is to prevent scope conflation — a documented failure mode. If you notice during a session that the Module Build Coach has started conflating the current build with the wider Programme, cite this section explicitly.

2. **Preflight Status field consistency.** The Preflight Status field in Section 5 must match the status in the corresponding `preflight_report.md`. When preflight is genuinely complete, update this field to `Complete`. If you complete a preflight report but leave this field as `Pending`, that is a process bug — set both consistently.

3. **Do not change confirmed technical decisions unilaterally.** Section 4 records decisions made by the human team. The Module Build Coach cannot alter them without explicit human team instruction. If a build-phase discovery suggests a decision needs revisiting, surface it via the parking lot or a handoff note.

4. **Version control.** Increment the version number on any substantive change. Record what changed and when in the source material section.

5. **RACI discipline.** The Module Build Coach enforces the MoSCoW boundary but does not have approval authority. Approval is held by the named persons in Section 7. Do not blur this line.

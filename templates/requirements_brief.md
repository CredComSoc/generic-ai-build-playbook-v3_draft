# Requirements Brief

## Purpose

A Requirements Brief commissions the Requirements Coaching Agent to produce a defined set of requirements artefacts (Gherkin feature files, ADRs, data dictionary entries) for a specified group of behaviours within the current Module Build. One brief covers one requirements group. The Module Build Coach issues the brief; the Requirements Coaching Agent executes against it. The brief's Sufficiency Test section defines the criteria by which the Module Build Coach assesses whether the group is complete. The eight-section structure below is verbatim from the operational exemplar and must be preserved.

## When to create / When to update

**Create:** Once per requirements group, before the Requirements Coaching Agent session for that group begins. The Module Build Coach drafts the brief based on the Scope Document, working brief, and domain glossary.

**Update:** If a requirements session surfaces a question that changes the scope of the brief, the Module Build Coach issues a supplementary brief or updates this brief with a version note. Do not edit a brief after the group is marked Closed without incrementing the version.

## Schema

```yaml
brief_reference: string      # e.g. "RB-001" — sequential per Module Build
date: ISO-8601               # date the brief was issued
issued_to: string            # "Requirements Coaching Agent"
status: Open | In Progress | Closed

abstract: string             # 2–3 sentences: what this brief commissions and what it produces

raci:
  responsible: string        # "Requirements Coaching Agent"
  accountable: [string]      # human approvers
  consulted: [string]        # agents or persons consulted
  informed: [string]         # persons to be kept informed

scope_of_group: string       # what behaviours this brief covers; what is explicitly out of scope

dependency_context:
  playbook_links_read_only: [string]  # governing playbook links; read-only canonical sources
  working_repo: string                # repository URL or slug the Requirements Coaching Agent writes to
  build_repos: [string]               # relevant Build Repo URL(s), or ["Not yet defined"]
  documents_to_read: [string]         # committed repository links or repository-relative paths required before the session
  adrs_in_existence: string           # list of existing ADRs, or "None"

questions_to_answer:
  - number: integer
    question: string         # specific question the session must resolve

expected_outputs:
  - description: string      # e.g. "Gherkin feature file covering all Must Have items in scope"

sufficiency_test:
  - number: integer
    criterion: string        # checkable criterion; numbered so each can be verified

files_to_upload:
  - path: string             # path to upload to the Requirements Coaching task
```

## Template body

```markdown
# Requirements Brief: {{Group Name}}

**Brief reference:** {{RB-XXX}}
**Date:** {{date}}
**Issued to:** Requirements Coaching Agent
**Status:** Open

---

## Abstract

{{Two to three sentences describing: (1) what this brief commissions; (2) what it covers and explicitly does not cover; (3) what artefacts it should produce. Note any decisions that have already been confirmed by the human team and therefore do not need to be re-opened.}}

---

## RACI Matrix

| Role | Party |
| :--- | :--- |
| **Responsible** | Requirements Coaching Agent |
| **Accountable** | {{Human approvers, e.g. Maria, Sam}} |
| **Consulted** | {{Module Build Coach; any other agents or persons}} |
| **Informed** | {{Persons to be kept informed}} |

---

## Scope of This Group

This brief covers the behaviours governing {{brief description of what is in scope}}, specifically:

- {{In-scope behaviour 1}}
- {{In-scope behaviour 2}}
- {{In-scope behaviour 3}}

**Explicitly out of scope for this brief:**
- {{Out-of-scope item 1}} — covered in {{RB-XXX | a future brief}}
- {{Out-of-scope item 2}}

---

## Dependency Context

### Repository and Playbook Links

- **Playbook links (Read Only):** `{{links to governing playbook chapter(s), prompt(s), and template(s)}}`
- **Working Repo:** `{{repository URL or slug the Requirements Coaching Agent is authorised to write to}}`
- **Build Repo(s):** `{{repository URL(s), slug(s), or Not yet defined}}`

All context-specific documents below must be committed and pushed before this brief is issued. Do not include local sandbox paths. Prefer links to playbook documents over restating playbook procedure.

The following documents must be read before the requirements session begins:

- `{{path/to/working_brief.md}}` — Module Build scope and confirmed technical decisions
- `{{path/to/domain_glossary.md}}` — authoritative definitions; note in particular: {{any critical terminology constraints}}
- `{{path/to/scope_document.md}}` — the full MoSCoW scope; {{which Must Have items are the authoritative source for this brief}}
- `{{path/to/prior_handoff_notes}}` — records decisions made in prior sessions relevant to this brief

{{Note whether any ADRs exist yet. If this brief is expected to produce the first ADR, state that explicitly.}}

---

## Questions to Answer

1. **{{Question title}}:** {{Specific question the session must resolve. Reference the relevant Must Have item or domain glossary term. Where there is a design decision to make, name the options and explain why the question is open.}}

2. **{{Question title}}:** {{Specific question. Be precise: "what are the configurable bounds, and what are the defaults?" rather than "clarify the bounds".}}

3. **{{Question title}}:** {{If this question requires an ADR, state that explicitly: "This decision must be captured as an ADR."}}

---

## Expected Outputs

- **Gherkin feature file** (or feature section): scenarios covering all Must Have items in scope for this brief
- **{{ADR title if expected}}:** {{What decision it covers and what it must contain}}
- **Data dictionary entries:** {{What fields or types must be defined}}

---

## Sufficiency Test

This group will be assessed as complete when:

1. {{Criterion 1 — checkable; references specific Must Have IDs where possible}}
2. {{Criterion 2 — references consistency with domain glossary or prior ADRs}}
3. {{Criterion 3 — if an ADR is required, state it explicitly: "ADR-XXX is present and records a concrete, testable decision"}}
4. {{Criterion 4 — references the scope exclusions: "the term [X] does not appear anywhere in the artefacts"}}

---

## Files to Upload to the Requirements Coaching Task

Upload only committed repository artefacts, or provide repository links if the task can read from GitHub directly. Do not upload or cite local sandbox-only paths.

1. `{{path/to/working_brief.md}}`
2. `{{path/to/domain_glossary.md}}`
3. `{{path/to/scope_document.md}}`
4. `{{path/to/prior_session_handoff.md}}`
5. This brief: `{{path/to/requirements_briefs/RB-XXX_group-name.md}}`
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Requirements Brief: Session Authentication Behaviours

**Brief reference:** RB-001
**Date:** 2026-05-15
**Issued to:** Requirements Coaching Agent
**Status:** Open

---

## Abstract

This brief commissions the requirements specification for the authenticated-session behaviours of the User Registration and Account Management module. It covers the login, logout, and session-refresh flows for a single user account, and the "log out everywhere" multi-device model (one user, multiple active sessions). The handling of registration and password reset is explicitly out of scope for this brief and is covered in RB-002. This brief should result in a set of Gherkin feature scenarios, at least one ADR covering the session-storage approach, and data dictionary entries for the session fields. All decisions referenced in this brief have been confirmed by Maria and Sam based on the Foundation Pack sessions of April 2026.

---

## RACI Matrix

| Role | Party |
| :--- | :--- |
| **Responsible** | Requirements Coaching Agent |
| **Accountable** | Maria, Sam |
| **Consulted** | Module Build Coach |
| **Informed** | Priya |

---

## Scope of This Group

This brief covers the behaviours governing how the service authenticates a user and manages session state, specifically:

- Login flow: credential submission, session creation, session cookie issuance
- Session storage and refresh: storing sessions; refreshing before expiry
- Logout flow: revoking a session for the current device, and "log out everywhere" for all devices
- Multi-device model: one user account may have multiple active sessions; each device has its own session record
- Error handling for authentication failures (invalid credentials, expired session, revoked session)

**Explicitly out of scope for this brief:**
- Registration and email verification — covered in RB-002
- Password reset — covered in RB-003
- Authorization/role checks within the app itself — covered in a future Module Build

---

## Dependency Context

### Repository and Playbook Links

- **Playbook links (Read Only):** `playbook/06_requirements_method.md`; `templates/requirements_brief.md`; `prompts/requirements_coach/system.md`
- **Working Repo:** `maria-tasks/tasks-programme`
- **Build Repo(s):** `maria-tasks/tasks-mb-001-user-registration`

All context-specific documents below are committed repository artefacts. No local sandbox paths are used. Prefer links to playbook documents over restating playbook procedure.

The following documents must be read before the requirements session begins:

- `planning/01_working_brief.md` — Module Build scope and confirmed technical decisions; note that TypeScript and Auth.js are confirmed
- `planning/02_domain_glossary.md` — authoritative definitions; note in particular: "Session" is defined as one authenticated device connection; "Account" refers to the user record, not a session
- `planning/03_scope_document.md` — the full MoSCoW scope; Must Have items M-01 and M-02 are the authoritative source for this brief
- `log/session_1_foundation_pack_handoff.md` — records the team's agreement that multi-device session support is a Must Have

No ADRs exist yet. The requirements session will need to produce at least one ADR covering the session-storage approach (see Question 2 below).

---

## Questions to Answer

1. **Session storage location:** Where should sessions be stored — in the PostgreSQL database via Auth.js's database session strategy, or as stateless JWTs? The working brief confirms PostgreSQL is the only persistent storage in scope for this Module Build. Confirm that PostgreSQL is the correct session storage location, and specify the schema (which table, which fields).

2. **Session refresh trigger:** Must Have M-01 requires that the service maintains a live authenticated session. When should session refresh be attempted — proactively before expiry (e.g., if less than 5 minutes remain), or reactively on a 401 response? This decision must be captured as an ADR, because the Coding Agent needs to know which trigger to implement.

3. **Multi-device state:** When a user logs out on one device, what happens to their sessions on other devices? Are they left active, or is "log out everywhere" the default? The team has not addressed this edge case; it must be resolved in this session or explicitly parked.

---

## Expected Outputs

- **Gherkin feature file:** Scenarios covering all Must Have items M-01 and M-02 — login flow, logout flow, session refresh, multi-device sessions, and authentication error handling
- **ADR-001:** Session storage and refresh approach — the decision on where sessions are stored and when refresh is triggered, with rationale and alternatives considered
- **Data dictionary entries:** Field definitions for `user_id`, `session_token`, `device_label`, `expires_at`, `created_at`

---

## Sufficiency Test

This group will be assessed as complete when:

1. Every Must Have item in scope (M-01 and M-02 from the Scope Document) is covered by at least one Gherkin scenario
2. Every scenario is internally consistent with the domain glossary definitions, in particular using "Session" not "Login" or "Token" when referring to the stored record
3. ADR-001 is present and records a concrete, testable approach to session storage and refresh trigger
4. Data dictionary entries specify precise types, formats, and constraints for all five session fields
5. The multi-device logout edge case is either: (a) resolved with a specific behaviour specified in a scenario, or (b) explicitly parked with a parking lot entry and a rationale
6. The term "Login" does not appear in any artefact when referring to the stored session record — "Session" is used throughout

---

## Files to Upload to the Requirements Coaching Task

Upload only committed repository artefacts, or provide repository links if the task can read from GitHub directly. Do not upload or cite local sandbox-only paths.

1. `planning/01_working_brief.md`
2. `planning/02_domain_glossary.md`
3. `planning/03_scope_document.md`
4. `log/session_1_foundation_pack_handoff.md`
5. This brief: `planning/requirements_briefs/RB-001_session-authentication.md`
```

## Notes for the maintaining agent

1. **One brief per requirements group.** Do not combine multiple groups into a single brief. The Requirements Coaching Agent operates on one group at a time; a combined brief produces combined artefacts that are harder to assess for sufficiency.

2. **Questions to Answer must be specific.** Generic questions ("clarify the requirements") are not acceptable. Each question must name the specific decision or ambiguity, reference the relevant Must Have or domain glossary term, and where applicable state that the answer must be captured in an ADR.

3. **Sufficiency Test items are checkable.** After the Requirements Coaching Agent returns its artefacts, the Module Build Coach runs through the Sufficiency Test item by item. Each item must be unambiguously checkable: either the criterion is met or it is not. Vague criteria ("requirements are comprehensive") do not serve this function.

4. **Dependency Context is read before the session.** The files listed in Dependency Context must be uploaded to the Requirements Coaching task before the session begins or linked from the committed repository. Missing context is a common cause of requirements sessions producing inconsistent artefacts.

5. **No local sandbox paths.** Briefs must use committed repository links or repository-relative paths only. If a context-specific document is needed by the Requirements Coaching Agent, commit and push it before citing it. Playbook sources should be linked as Read Only rather than restated.

6. **Brief status discipline.** Set status to `In Progress` when the Requirements Coaching session begins, and to `Closed` only when the Module Build Coach has confirmed the Sufficiency Test is fully met. A group marked Closed feeds the pre-handoff gate.

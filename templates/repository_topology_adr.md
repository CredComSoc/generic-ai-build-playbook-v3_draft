# Repository Topology ADR

## Purpose

This template records the Programme-level decision that defines the repository topology for a Programme. It is a specialised Programme ADR and must be committed to `programme/adrs/` before the first implementation-bearing Module Build is authorised.

## Template body

```markdown
# PADR-XXX: Repository Topology for [Programme Name]

**Date:** [date]
**Status:** Accepted
**Decision level:** Programme
**Decision kind:** Repository Topology
**Affected Module Builds:** All implementation-bearing Module Builds

---

## Context

[Describe the Programme, the expected implementation surfaces, and why the repository topology must be decided now. State whether the Programme is using a forked playbook repository, a shared read-only playbook, or another Foundation Repository arrangement.]

## Decision

The Programme will use the following topology:

| Field | Decision |
|---|---|
| Chosen topology | [Per-Module-Build Repo / Foundation + Implementation Repos / Monorepo Implementation / justified variant] |
| Foundation Repository | [GitHub URL or repository slug] |
| Working Repository for Programme Coach | [GitHub URL or repository slug] |
| Build Repo(s) | [GitHub URL(s), repository slug(s), or `Not yet created — trigger recorded below`] |
| Branch naming convention | Explicit suffix everywhere: [examples for this Programme] |
| Review-before-main control | [branch / PR / equivalent review path] |
| Repository creation route | [coach-created after confirmation / human-created / not applicable] |

## Naming Convention

New repositories and branches will use explicit purpose suffixes. Accepted examples for this Programme are:

| Object | Name |
|---|---|
| Foundation Repository | [name] |
| Backend Build Repo | [name or not applicable] |
| Frontend Build Repo | [name or not applicable] |
| Module handoff branch | `mbNN-handoff` |
| Ticket decomposition branch | `mbNN-ticket-decomposition` |
| Build implementation branch | `mbNN-build` |
| UAT / bolt-on branch | `mbNN-uat-boltons` |

Any legacy repository name retained without an explicit suffix must be listed here with its effective role.

## Build Repository Creation Trigger

[State whether the required Build Repo(s) already exist. If not, state the trigger condition, the proposed repository names, and whether the human team has chosen coach creation or human creation. If coach creation is chosen, record that explicit confirmation is required before the repository is created.]

## Rationale

[Explain why this topology was chosen over the alternatives. Include the operational effect on coaches, Coding Agent handoff, review-before-main control, and retrospective traceability.]

## Consequences

1. Module Build and Requirements Coach briefings must include Read Only playbook links, the Working Repo link, and relevant Build Repo link(s).
2. Context-specific briefing documents must be committed and pushed before being cited by another task.
3. Local sandbox paths must not appear in committed briefs, authorisation memos, or coach instantiation prompts.
4. Build work must use the named branch or equivalent review-before-main control; unreviewed implementation work must not reach `main`.
5. Any future repository topology change requires a superseding Programme ADR.

## Review Trigger

Revisit this ADR when a new implementation surface is authorised, when a Build Repo boundary proves too coarse or too fine, or when the current topology prevents reliable review-before-main control.
```

## Notes for the maintaining agent

Treat this as a Programme ADR. It binds downstream Module Build Coaches and Requirements Coaching Agents because it defines where their source documents live and where they are allowed to write.

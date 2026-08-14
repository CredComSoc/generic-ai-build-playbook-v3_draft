# Programme ADR (Architecture Decision Record)

## Purpose

A Programme ADR records a significant architectural decision made at Programme level — one that affects multiple Module Builds or the Programme as a whole. It is distinct from a Module Build ADR (which governs a single Module Build): a Programme ADR cannot be overridden by a Module Build Coach and must be respected as a constraint by every downstream Module Build. Programme ADRs are part of the Programme Foundation Pack domain and are maintained by the Programme Coach. The citability test still applies: a Programme ADR must be specific enough that a Module Build Coach can cite it against a concrete decision they face.

## When to create / When to update

**Create:** When a decision crosses Module Build boundaries — when the same decision affects two or more Module Builds, or when a Module Build-level decision has Programme-wide implications (e.g., a canonical data schema, an auth strategy, a deployment platform choice).

**Update:** Sparingly. Programme ADRs are stable reference points. If a Programme ADR is superseded, update its status field to "Superseded by PADR-XXX" and record the new ADR. Never delete a superseded ADR.

## Schema

```yaml
id: string                   # e.g. "PADR-001" — Programme ADR, sequential
title: string                # short title of the decision
date: ISO-8601               # date the decision was taken
status: Accepted | Superseded by PADR-XXX | Deprecated
decision_level: Programme    # always "Programme" for this template
decision_kind: string         # e.g. Architecture | Repository Topology | Operating Policy

affected_module_builds: [string]  # list of MB-IDs affected; or ["All"] if programme-wide
supersedes: string | null    # PADR-ID this supersedes, if any
superseded_by: string | null # PADR-ID that supersedes this, if any

context: string              # 1–3 paragraphs: situation requiring a decision
decision: string             # 1–3 paragraphs: what was decided
rationale: string            # 1–3 paragraphs: why this choice over alternatives
consequences: string         # 1–3 paragraphs: what follows from this decision
review_trigger: string       # one sentence: condition under which to revisit
```

## Template body

```markdown
# PADR-{{number}}: {{Decision Title}}

**Date:** {{date}}
**Status:** Accepted
**Decision level:** Programme
**Decision kind:** {{Architecture | Repository Topology | Operating Policy}}
**Affected Module Builds:** {{MB-01, MB-02 | All}}

---

## Context

{{One to three paragraphs describing the situation that requires a Programme-level decision. What is the problem? What are the Programme-wide constraints? Why does this decision affect more than one Module Build?}}

## Decision

{{One to three paragraphs stating the decision clearly and unambiguously. What are we going to do across the Programme?}}

## Rationale

{{One to three paragraphs explaining why this decision was made over alternatives. What tradeoffs were accepted? Why is Programme-level standardisation appropriate here rather than per-Module-Build discretion?}}

## Consequences

{{One to three paragraphs describing what follows from this decision. What constraints does this impose on each affected Module Build? What does it make easier? What must the Module Build Coach enforce in downstream builds?}}

## Review Trigger

{{One sentence describing the condition under which this Programme ADR should be revisited. Example: "Revisit if a second data-source connector is authorised and the canonical schema requires extension."}}
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# PADR-001: Canonical Calendar-Event Schema Is Provider-Agnostic

**Date:** 2026-05-14
**Status:** Accepted
**Decision level:** Programme
**Affected Module Builds:** All

---

## Context

The Tasks Programme will sync task due-dates with external calendars from multiple providers over time (Google Calendar initially; Outlook and iCloud in future Module Builds). Each provider has its own data format, field names, and conventions. If the internal event schema is tightly coupled to Google Calendar's format, adding an Outlook connector in a future Module Build will require schema changes that could break existing data and downstream modules.

The team agreed during the Programme bootstrapping sessions (April 2026) that the schema must be designed to accept any new provider without breaking changes. Priya confirmed this is achievable, and the design principle has been accepted by the full team.

## Decision

The internal calendar-event schema (the canonical schema) must use no field names, enumerated values, or structural conventions that are specific to any single calendar provider. The Google Calendar connector (built in MB-005) is responsible for translating Google's format into the canonical schema at the boundary. Future connectors for Outlook, iCloud, or other providers must perform the same translation; they must not alter the canonical schema to accommodate provider-specific data.

## Rationale

A provider-agnostic canonical schema ensures that future calendar-related Module Builds are insulated from changes to the Google Calendar connector or the addition of new connectors. The cost of this decision is a translation layer in each connector; the benefit is that downstream Module Builds do not need to change when new providers are added. The team explicitly accepted this tradeoff during the April 28th session.

## Consequences

1. MB-005 (Calendar Integration) must implement a translation layer between Google Calendar's API response format and the canonical schema. This is a Must Have constraint on MB-005.
2. The canonical schema (defined in MB-005's data dictionary) becomes a Programme-level interface contract (IC-03) and must not be modified by downstream Module Builds without a new Programme ADR.
3. Any future connector Module Build must implement its own translation layer; it may not add Google-Calendar-specific fields to the canonical schema.
4. The Module Build Coach for any Module Build is bound by this ADR and may not override it.

## Review Trigger

Revisit if the canonical schema cannot accommodate a new provider without a breaking change — at which point a schema versioning or migration strategy must be decided at Programme level.
```

## Notes for the maintaining agent

1. **Programme ADRs bind all Module Build Coaches.** A Module Build Coach that encounters a situation covered by a Programme ADR must follow it. They may not override it, even temporarily, without escalating to the Programme Coach and triggering a review.

2. **Citability test applies.** A Programme ADR must be specific enough to be cited against a concrete decision. "Use PostgreSQL" is too vague; "The obligation graph is persisted in PostgreSQL on Railway; no Module Build may introduce an alternative database without a new Programme ADR" passes.

3. **Status field discipline.** When a Programme ADR is superseded, set its status to "Superseded by PADR-XXX" immediately. The new ADR's Context section must reference the superseded ADR. Never delete superseded ADRs — they are historical record.

4. **Affected Module Builds field.** Keep this list current. When a new Module Build is authorised that will be affected by an existing Programme ADR, add it to that ADR's `Affected Module Builds` field.

5. **Review triggers are real.** If a review trigger condition is met during a Module Build, surface it via the Module Build parking lot and escalate to the Programme Coach. Do not silently proceed in a way that contradicts the ADR.

6. **Repository topology ADRs are mandatory before implementation-bearing Module Builds.** Use `templates/repository_topology_adr.md` when the decision is about Foundation Repository, Working Repo, Build Repo(s), GitHub repository creation route, naming convention, or review-before-main control.

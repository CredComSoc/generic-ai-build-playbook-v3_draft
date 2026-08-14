# Preflight Report

## Purpose

The Preflight Report records the checks performed before a Module Build begins, verifying that all infrastructure is in place and the build can proceed safely. It is the authoritative record that the Module Build is ready: repository created and accessible, Coding Agent can commit, hosting configured, tool integrations working, and the Working Brief signed off. The Preflight Report resolves directly to the Working Brief's `Preflight Status` field: when the preflight is genuinely complete (all items resolved), both the Preflight Report status and the Working Brief's Preflight Status field must be set to `Complete` consistently. If they diverge, that is a known process bug.

## When to create / When to update

**Create:** Once, at Module Build inception, before any requirements sessions begin. Produced by the operator (with Module Build Coach assistance where appropriate). File at `planning/preflight_report.md` in the Module Build repo.

**Update:** As infrastructure items are confirmed. When all items are resolved and the report status is set to `Complete`, update the Working Brief's Preflight Status field immediately — in the same session. Do not leave one field set without updating the other.

## Status taxonomy (MB-01 spike PI-06 / PI-08)

Every precondition item carries one of four states, and the distinction is load-bearing:

| State | Meaning |
|---|---|
| `complete` | Done and verified. |
| `blocked` | Not done; something is preventing it; it is an open blocker. |
| `deferred-by-decision` | Not done, deliberately, by operator decision. MUST record an owner, a date, and a re-entry condition. This is **not** a blocker. |
| `not-applicable` | Does not apply to this Module Build. |

`deferred-by-decision` exists because the spike surfaced Railway setup that was deliberately deferred but could have been misread as an unresolved blocker. "Not done" MUST be distinguished from "deferred by decision."

Readiness is reported in **two independent statuses**, which MUST NOT be conflated:

- **Local implementation readiness** — can implementation planning and local build work proceed? (Railway, production DNS, payment providers, etc. may be `deferred-by-decision` without blocking this.)
- **Deployment readiness** — is the Module Build ready for production deployment? This requires every `deferred-by-decision` item to have been resolved.

A Module Build can be `local implementation readiness: complete` while `deployment readiness: blocked` — and in the spike, it was.

## Schema

```yaml
module_build: string             # Module Build name
date: ISO-8601                   # date the report was produced or last updated
prepared_by: string              # operator name or "Module Build Coach (assisted)"
status: in-progress | complete | failed

# Each item's state uses the taxonomy above:
#   complete | blocked | deferred-by-decision | not-applicable
# A deferred-by-decision item MUST carry deferral: {owner, date, re_entry_condition}.

items:
  repository_access:
    state: verified | not-yet-tried | failed
    detail: string               # repo path, access method, outcome

  build_repo:
    state: created | exists | queued | failed
    path: string                 # GitHub URL or repository slug
    creation_route: coach-created | human-created | already-existed | queued
    detail: string               # initial commit status, default branch, branch protection status
    working_branch: string       # MUST use {campaign}/requirements or {campaign}/build convention (see CONVENTIONS.md §4)
    review_before_main: complete | blocked

  hosting_configuration:
    state: configured | not-applicable | failed
    detail: string               # hosting platform, environment, configuration status

  tool_integrations:
    state: configured | not-applicable | failed
    items:
      - name: string             # e.g. "Xero OAuth sandbox", "Railway CLI"
        status: configured | not-yet-tried | failed
        detail: string

  database_provisioning:
    state: configured | not-applicable | failed
    detail: string               # database type, location, connection confirmed

  dns_setup:
    state: configured | not-applicable | failed
    detail: string

  test_framework:
    state: configured | not-applicable | failed
    detail: string               # e.g. "Vitest scaffolded; sample test passes"

issues_encountered:
  - description: string          # what went wrong
    resolution: string           # how it was resolved, or "unresolved"

pending_items: [string]          # items not yet confirmed; must be empty for status: complete

deferrals:                       # every deferred-by-decision item is recorded here
  - item: string                 # which precondition
    owner: string                # who owns re-entry
    date: ISO-8601               # when it was deferred
    re_entry_condition: string   # what must happen before it is resolved

local_implementation_readiness: complete | blocked   # can local build/planning proceed?
deployment_readiness: complete | blocked             # ready for production? requires all deferrals resolved
working_brief_status_set_to: complete | pending  # MUST be 'complete' if local implementation readiness is complete
```

## Template body

```markdown
# Preflight Report — {{Module Build Name}}

**Date:** {{date}}
**Prepared by:** {{operator name or "Module Build Coach (assisted)"}}
**Preflight Status:** {{in-progress | complete | failed}}

---

## Checklist

### Repository Access

**State:** {{verified | not-yet-tried | failed}}
**Detail:** {{Repo path; access method (SSH / HTTPS); confirmed that the operator and Coding Agent can read and write.}}

---

### Build Repository

**State:** {{created | exists | queued | failed}}
**Path:** `{{org/repo-name or GitHub URL}}`
**Creation Route:** {{coach-created | human-created | already-existed | queued}}
**Detail:** {{Initial commit present; default branch set; README committed; branch protection rules if applicable.}}
**Working Branch / Review Path:** `{{MUST use {campaign}/requirements or {campaign}/build convention — see CONVENTIONS.md §4}}`
**Review Before Main:** {{complete | blocked — confirm how ticket decomposition, implementation, and bolt-ons will be reviewed before reaching main}}

---

### Hosting Configuration

**State:** {{configured | not-applicable | failed}}
**Detail:** {{Hosting platform (e.g. Railway); environment name (e.g. staging); environment variables provisioned; deployment pipeline connected to repo, or "Not applicable — local execution only".}}

---

### Tool Integrations

**State:** {{configured | not-applicable | failed}}

| Tool | Status | Detail |
| :--- | :--- | :--- |
| {{e.g. Xero OAuth sandbox}} | {{configured \| not-yet-tried \| failed}} | {{What was confirmed}} |
| {{e.g. Railway CLI}} | {{configured}} | {{What was confirmed}} |

---

### Database Provisioning

**State:** {{configured | not-applicable | failed}}
**Detail:** {{Database type and hosting; connection string confirmed as environment variable; initial migration applied, or "Not applicable".}}

---

### DNS Setup

**State:** {{configured | not-applicable | failed}}
**Detail:** {{Domain configuration, or "Not applicable — staging environment uses Railway-provided URL".}}

---

### Test Framework

**State:** {{configured | not-applicable | failed}}
**Detail:** {{Testing library (e.g. Vitest); scaffolding confirmed; sample test passes; coverage reporting configured, if applicable.}}

---

## Issues Encountered

| Issue | Resolution |
| :--- | :--- |
| {{What went wrong}} | {{How it was resolved, or "Unresolved — see pending items"}} |

---

## Pending Items

{{List of items not yet confirmed, or "None — all items resolved."}}

---

## Readiness Assessment

**Ready to begin build:** {{Yes | No}}
**Working Brief Preflight Status set to:** {{Complete | Pending}}

{{One sentence explanation if not ready, or "All preflight items confirmed. Module Build may proceed."}}
```

## Example

*This example continues the Tasks Programme worked example used in `templates/working_brief.md` and `examples/tasks_app_walkthrough/`, for consistency with the rest of this repository.*

```markdown
# Preflight Report — User Registration and Account Management

**Date:** 2026-05-11
**Prepared by:** Sam (Programme operator)
**Preflight Status:** complete

---

## Checklist

### Repository Access

**State:** verified
**Detail:** Repository `maria-tasks/tasks-mb-001-user-registration` created on GitHub. Sam has owner access. Cursor Pro (Coding Agent) access confirmed via a test commit to a `preflight-check` branch, subsequently deleted. SSH key configured.

---

### Build Repository

**State:** created
**Path:** `maria-tasks/tasks-mb-001-user-registration`
**Creation Route:** human-created
**Detail:** Repository created 2026-05-11. Initial commit: README.md with Module Build name and Working Brief reference. Main branch set as default. No branch protection rules applied at this stage (low team size).

---

### Hosting Configuration

**State:** configured
**Detail:** Vercel staging project created: `tasks-mb-001-staging`. Environment variables provisioned: `DATABASE_URL` (pointing to a Neon PostgreSQL staging branch), `AUTH_SECRET`, `RESEND_API_KEY`. All set as Vercel environment variables, not committed to repo. Deployment pipeline connected to `main`; auto-deploy on push confirmed, gated behind the `mb-001-registration` LaunchDarkly flag.

---

### Tool Integrations

**State:** configured

| Tool | Status | Detail |
| :--- | :--- | :--- |
| Resend (email) | configured | Sandbox API key provisioned. Test verification email delivered to a test inbox. |
| LaunchDarkly | configured | `mb-001-registration` flag created, defaulted off in production, on in staging. |

---

### Database Provisioning

**State:** configured
**Detail:** PostgreSQL provisioned on Neon (staging branch). Connection string available as `DATABASE_URL` via Prisma. No migrations applied yet (schema will be created by the Coding Agent during the build). Connection from local machine confirmed via `npx prisma db pull`.

---

### DNS Setup

**State:** not-applicable
**Detail:** Staging environment uses the Vercel-provided preview URL. Production DNS (`tasks.app`) is a Programme-level concern, not this Module Build's.

---

### Test Framework

**State:** configured
**Detail:** Vitest scaffolded in the repo. `package.json` includes `vitest` as a dev dependency. A sample test (`src/__tests__/sample.test.ts`) passes with `npm run test`. Playwright installed for the e2e login/registration flow; `npx playwright test` runs a smoke scenario successfully.

---

## Issues Encountered

| Issue | Resolution |
| :--- | :--- |
| Resend sandbox key initially rejected by the verification-email template | Regenerated the API key and confirmed the sender domain in the Resend dashboard. Confirmed working. |

---

## Pending Items

None — all items resolved.

---

## Readiness Assessment

**Ready to begin build:** Yes
**Working Brief Preflight Status set to:** Complete

All preflight items confirmed. Module Build may proceed. Working Brief Section 5 `Preflight Status` field updated to `Complete` in the same session as this report.
```

## Notes for the maintaining agent

1. **When the preflight is genuinely complete, update the Working Brief's Preflight Status field to `Complete`.** Do this in the same session as completing this report. If you complete the preflight report but leave the Working Brief showing `Preflight Status: Pending`, that is a known process bug — set both fields consistently.

2. **Status `complete` requires all items resolved and no pending items.** If any item is in state `not-yet-tried` or `failed`, the status must be `in-progress` or `failed`. Do not set status to `complete` with pending items remaining.

3. **Test framework configuration is always checked.** Even if the Module Build does not use Vitest specifically, a test framework must be configured and confirmed working before the build begins. An unconfigured test framework is a common reason for test scaffolding being deprioritised by the Coding Agent.

4. **Issues are honest.** If something went wrong during preflight and was resolved, record it. If something went wrong and is not yet resolved, record it as a pending item. Do not omit issues to make the report look clean.

5. **Preflight is the operator's responsibility, not the Coding Agent's.** The Coding Agent should not be doing infrastructure setup. If the operator discovers during the build that a preflight item was not actually confirmed (e.g., the Coding Agent cannot push to the repo), stop the build and resolve the preflight item before proceeding.

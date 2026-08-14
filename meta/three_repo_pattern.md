# Repository Topology Pattern

## Purpose

This document describes the governed repository topology model that the playbook expects: how the **Generic Playbook**, the **Programme Working Repo**, and any **Build Repo(s)** relate, what each holds, what their lifetimes are, and how artefacts and authority flow between them. Earlier versions of the playbook treated the three-repo pattern as the universal default. The current rule is more explicit: every Programme must make a **Programme-level Repository Topology ADR** before implementation-bearing Module Builds begin.

The repository topology decision is load-bearing because it determines where agents read and write, which repository is the accepted state of record for each artefact, and how review-before-main controls are enforced. A topology may be simple, but it must never be implicit.

---

## 1. The governed topology decision

Before the first implementation-bearing Module Build is authorised, the Programme Coach must ensure that a Programme ADR records the chosen topology. Use `templates/repository_topology_adr.md` or the general `templates/programme_adr.md` with `decision_kind: Repository Topology`.

The ADR must name:

| Field | Required content |
|---|---|
| **Chosen topology** | One of the supported topologies below, or a justified variant. |
| **Foundation repository** | The repository that holds the playbook copy, Programme Foundation Pack, Programme ADRs, dependency graph, authorisations, and cross-Module document trail. |
| **Working repository** | The repository the current coach writes to during its task. For Programme Coach work this is normally the Foundation Repository. |
| **Build repository or repositories** | Any repository that contains implementation code, requirements artefacts, handoff package, tickets, and Module-Build document trail. |
| **Branch naming convention** | The explicit suffix convention for branches, including module ID and purpose. |
| **GitHub repository creation route** | Whether the build repository is created by a coach with human confirmation, or by a human operator before the coach proceeds. |
| **Review-before-main control** | The branch or PR-style mechanism that keeps unreviewed implementation work off `main`. |

If the Programme does not yet have a Build Repo because it is still in bootstrapping or non-implementation planning, the ADR must say so and must record the trigger for creating one.

---

## 2. Supported topology options

| Option | Name | Use when | Repository structure |
|---|---|---|---|
| A | **Per-Module-Build Repo** | Each Module Build is operationally distinct and should close as its own read-only record. | Foundation Repository plus one separate Build Repo per Module Build. |
| B | **Foundation + Implementation Repos** | The Programme needs a stable methodology / Programme-state repository and one or more long-lived implementation repositories. | Foundation Repository plus one or more Build Repos, usually aligned to implementation surfaces such as backend, frontend, infrastructure, data pipeline, or service family. |
| C | **Monorepo Implementation** | A single implementation codebase is clearly the simplest durable unit of ownership and deployment. | Foundation Repository plus one Build Repo that contains all implementation packages or services. |

**Option B is the recommended default for the Insight MVP Programme.** It preserves a clean Foundation Repository while allowing implementation repositories to live long enough to carry real product history. It avoids forcing a new code repository for every Module Build where the implementation surface is continuous across modules.

---

## 3. Naming convention: explicit suffix everywhere

Repository and branch names must use an **explicit suffix everywhere** convention. The suffix communicates the repository or branch purpose; the prefix identifies the Programme, module, or implementation surface. Avoid ambiguous names that require a human reader to infer whether a repository is foundation, backend, frontend, a branch, or an experimental scratch area.

| Object | Pattern | Example |
|---|---|---|
| Foundation Repository | `[programme-slug]-foundation` or accepted legacy equivalent documented in the ADR | `insight-mvp-foundation` |
| Backend Build Repo | `[programme-slug]-backend` | `insight-mvp-backend` |
| Frontend Build Repo | `[programme-slug]-frontend` | `insight-mvp-frontend` |
| Data / pipeline Build Repo | `[programme-slug]-data` or `[programme-slug]-pipeline` | `insight-mvp-data` |
| Module handoff branch | `mbNN-handoff` | `mb02-handoff` |
| Ticket decomposition branch | `mbNN-ticket-decomposition` | `mb02-ticket-decomposition` |
| Build implementation branch | `mbNN-build` | `mb02-build` |
| UAT / bolt-on branch | `mbNN-uat-boltons` | `mb02-uat-boltons` |

Existing repositories may retain their current names if renaming would create operational risk, but the topology ADR must state the accepted legacy name and its effective role. New repositories and new branches should follow the explicit suffix convention unless the human team records a named exception.

---

## 4. Foundation Repository

The Foundation Repository is the source of Programme method and Programme-level state. In a forked-playbook setup it contains the local playbook copy as well as Programme state. In a shared-playbook setup it may reference a read-only upstream playbook and hold only Programme-state artefacts.

**Contents:**

| Path | Holds |
|---|---|
| `playbook/` | The local methodology copy, if this repository carries the playbook. |
| `prompts/` | Coach and agent prompt modules, if this repository carries the playbook. |
| `templates/` | Templates for Programme, Module Build, Requirements, and handoff artefacts. |
| `programme/foundation_pack/` | Programme Foundation Pack. |
| `programme/module_dependency_graph.md` | The living module dependency graph. |
| `programme/adrs/` | Programme-level ADRs, including the Repository Topology ADR. |
| `programme/authorisations/` | Module Build authorisation notes. |
| `programme/intake/` | Retrospective intake reports. |
| `playbook_backlog.md` or equivalent | System-evolution backlog items. |

**Boundary:** the Foundation Repository does not hold implementation code unless the topology ADR explicitly chooses a monorepo variant and explains how playbook/Programme state is protected from implementation churn.

---

## 5. Build Repo(s)

A Build Repo is any repository that carries implementation work. Depending on the topology ADR, a Build Repo may correspond to a single Module Build, a durable implementation surface such as backend or frontend, or a monorepo implementation.

**Typical contents:**

| Path | Holds |
|---|---|
| `/planning/working_brief.md` | The Module Build's Working Brief. |
| `/planning/scope_document.md` | The Module Build's Scope Document. |
| `/planning/requirements_map.md` | Requirements map. |
| `/planning/requirements_briefs/` | RB-XXX briefs. |
| `/planning/tickets/` | Coding Agent ticket decomposition and bolt-on tickets. |
| `/planning/issues.md` | Post-build issues and bolt-ons. |
| `/specs/drafts/` | In-progress requirements artefacts. |
| `/specs/` | Promoted requirements artefacts. |
| `/log/` | Method log. |
| `/method/` | Daily state, working state, post-build materials. |
| `/handoff_brief.md` | The handoff brief. |
| `/coding_agent_rules.md` | Coding Agent rules. |
| `/src/`, `/app/`, `/packages/`, or equivalent | Implementation code. |
| `/tests/`, `/e2e/`, or equivalent | Test harness. |
| `SUMMARY.md` | GitBook or repository index, when used. |

A Build Repo may contain outputs from multiple Module Builds if the topology ADR chooses a long-lived implementation repository. In that case, Module-Build-specific artefacts must be namespaced by module ID where needed to prevent collisions, and the handoff brief must identify exactly which branch and directories the Coding Agent is authorised to touch.

---

## 6. GitHub build-repository creation trigger

When Module Build authorisation identifies that a required Build Repo does not yet exist, the Programme Coach must pause authorisation long enough to offer the human team a clear choice:

| Choice | Meaning | Required record |
|---|---|---|
| **Coach-created repository** | The coach creates the GitHub repository only after explicit human confirmation of name, visibility, owner/organisation, and initial contents. | Authorisation memo records the confirmation and resulting repository URL. |
| **Human-created repository** | The human operator creates the GitHub repository and provides the URL before the Module Build Coach proceeds. | Authorisation memo records the URL and notes that creation was human-owned. |

The coach must not silently create a GitHub repository, and must not proceed with an inaccessible placeholder. If repository creation is deferred, the Module Build may be authorised only if the preflight is explicitly queued as the Module Build Coach's first action and the authorisation memo states that no implementation work may begin until repository access is verified.

---

## 7. Briefing link discipline

Coach-produced briefs must include **links, not local sandbox paths**, for every artefact that a future task must read. Playbook documents should be linked as **Read Only** canonical sources. Context-specific artefacts must be committed and pushed to the relevant repository before being cited in a brief.

Every Module Build Coach and Requirements Coaching Agent briefing must include a repository link block with:

| Link | Required status |
|---|---|
| **Playbook links** | Explicitly marked **Read Only** and linked to the committed playbook files used by the task. |
| **Working Repo link** | The repository the receiving coach is authorised to write to for this task. |
| **Build Repo link(s)** | Each defined Build Repo relevant to the task, or `Not yet defined` if the topology ADR has not created one. |

Local paths such as temporary sandbox directories may be useful while drafting, but they must not appear in committed briefs or task instantiation prompts. If a document is not a playbook source and is needed by another task, commit and push it first; then link the repository URL or repository-relative path in the brief.

---

## 8. Cross-repo discipline

A single agent should not write across repository boundaries. Cross-repo state changes happen via explicit handoffs:

| Direction | Mechanism | Trigger |
|---|---|---|
| Foundation → Build | Module Build authorisation and coach instantiation prompt | Once per authorised Module Build or build phase. |
| Build → Foundation | Programme parking-lot escalation or retrospective handoff | Session boundary and post-build protocol. |
| Foundation → Generic Playbook upstream | Playbook evolution cycle consuming the backlog | Periodic governed refactor. |
| Build Repo → Build Repo | Explicit interface or dependency handoff | Only when the topology ADR names more than one Build Repo. |

The Module Build Coach may read Programme-level artefacts specified in its briefing, but writes only to the task's authorised Working Repo. The Programme Coach may read Build Repo retrospective materials after handoff, but does not write to active Build Repos except through a separately authorised task and repository link block.

---

## 9. Tooling notes

The pattern is repository-system-agnostic. GitHub is the default in operating practice. The SUMMARY.md rule (`playbook/09_git_and_doctrail.md` Section 3) assumes GitBook is used for publishing; without GitBook, the rule is still useful as an index.

When starting a Programme, the recommended approach is:

1. Create or fork the Foundation Repository.
2. Run Programme bootstrapping.
3. Before implementation-bearing Module Builds begin, author the Repository Topology ADR.
4. At each Module Build authorisation, confirm whether a Build Repo already exists or must be created.
5. Create Build Repo(s) through the human-confirmed GitHub repository creation trigger.
6. Instantiate downstream coaches with explicit Read Only playbook links, a Working Repo link, and Build Repo link(s).

---

*See `playbook/01_principles.md` Section 2 for the three-level hierarchy that this repo pattern implements; `playbook/09_git_and_doctrail.md` for git discipline; `playbook/10_programme_layer.md` for the Programme Coach responsibilities that govern topology ADRs and Module Build authorisation.*

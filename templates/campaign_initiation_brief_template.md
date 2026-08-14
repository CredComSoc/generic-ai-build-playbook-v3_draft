---
purpose: "Template for a Programme-Coach-authored brief that orients a new campaign's Module Build Coach to campaign-specific scope, naming, traceability, and source-access discipline. Issued alongside — not instead of — the standard onboarding module and Module Build authorisation."
load_when: "A new campaign is being commissioned, especially where the Programme has a legacy module-numbering frame that predates the campaign naming convention, or where the campaign spans more than one repository."
inputs: "The campaign's authorisation memo; the Programme Foundation Pack; any legacy module-decomposition frame the Programme is preserving traceability against; the Repository Topology ADR."
---

# [Campaign Name] Module Build Coach Handoff Brief

**Prepared by:** [Author/Agent]
**Prepared for:** [Campaign Name] Module Build Coach
**Programme:** [Programme Name]
**Brief status:** [Draft / Approved for Handoff]
**Brief scope:** Requirements decomposition and handoff preparation only; not implementation

---

> **Terminology note.** In this Programme, a **campaign** is the forward-facing delivery label for a cluster of related work (see `CONVENTIONS.md` §3). [Where the Programme is preserving traceability against an earlier numbering frame:] each campaign maps back to one or more entries in [Legacy Module Frame, e.g. "the original MB-01 to MB-09 decomposition"]. Each campaign is owned end-to-end by a single Module Build Coach, from requirements decomposition through to post-build retro and close-out. A campaign is subdivided into **subcampaigns** (e.g. [Campaign Name]-[Substream 1], [Campaign Name]-[Substream 2]), each of which corresponds to one or more **requirements groups** as defined in the requirements method. A requirements group is the unit of work for a single Requirements Coaching session: a coherent cluster of related behaviours with a clear scope boundary, identified dependencies, and scope small enough to be addressed in one session.

---

## 1. Authority boundary for this brief

This handoff brief is deliberately **not** a generic process manual. It exists to orient the [Campaign Name] Module Build Coach to the [Campaign Name]-specific scope, naming discipline, and traceability obligations. The coach must use the Programme playbook and module-build-coach prompt materials as the authority for the generic requirements-coaching workflow, templates, Gherkin scenario expectations, handoff packaging, repository navigation discipline, and quality checks.

| Source class | Status for the [Campaign Name] Coach | Repository reference |
| --- | --- | --- |
| Programme playbook overview | **Generic process authority; read only** | `playbook/00_overview.md` |
| Requirements method | **Generic process authority; read only** | `playbook/06_requirements_method.md` |
| Handoff package method | **Generic process authority; read only** | `playbook/07_handoff_package.md` |
| Module Build Coach requirements orchestration | **Generic process authority; read only** | `prompts/module_build_coach/requirements_orchestration.md` |
| Module Build Coach handoff production | **Generic process authority; read only** | `prompts/module_build_coach/produce_handoff_package.md` |
| Repository and campaign conventions | **Generic process authority; read only** | `CONVENTIONS.md` |

> **Instruction to the [Campaign Name] Coach:** if this brief appears to restate or compete with the playbook on generic process, the playbook wins. The only intentional process overrides in this brief are the campaign-specific items in Section 2.

---

## 2. [Campaign Name]-specific process override: naming and legacy traceability

*Use this section only where the Programme has a legacy numbering frame predating the campaign convention. Where a Programme has adopted campaigns from the outset, delete this section — there is no traceability obligation to preserve.*

The coach must use **[Campaign Name]** as the campaign identity throughout all outputs. [If applicable:] This is a Programme-specific naming convention introduced after [trigger point, e.g. "the second Module Build"] to make post-foundation work easier to plan, brief, ticket, branch, and review. It does not replace [the legacy frame]. It is a coordination layer that sits beneath the original Programme traceability frame.

| Rule | Mandatory [Campaign Name] behaviour | Why this matters |
| --- | --- | --- |
| Campaign-first naming | The campaign must be named **[Campaign Name] — [Subtitle]** in headings, handoff summaries, workstream names, and suggested tickets. | Campaign names are the stable identities for post-foundation build coordination. |
| Legacy traceability retained | Every [Campaign Name] decomposition output must include a traceability table back to [Legacy Module Frame]. | The original sequence remains the historical Programme map and must remain auditable. |
| No legacy renaming | The coach must not rename legacy module identifiers, substitute revised labels for them, or imply that [Campaign Name] changes their original meaning. | Earlier planning remains source material; [Campaign Name] is an overlay, not a rewrite. |
| No campaign-as-scope-expansion | The coach must not treat the existence of [Campaign Name] as permission to add scope beyond what was authorised. | Campaign naming clarifies dependency structure; it does not authorise new Programme scope. |
| Campaign subnames allowed | The coach may use subcampaign names such as **[Campaign Name]-[Substream 1]**, **[Campaign Name]-[Substream 2]**, etc. | Subcampaigns make the requirements output implementation-ready without pretending [Campaign Name] is one monolithic coding task. |
| Legacy reference second | When naming work, the coach must put the campaign/subcampaign first and the legacy reference second. | Follows the campaign convention while preserving lineage. |

The coach must write the [Campaign Name] requirements output so another reader can understand both statements at once: **"This is the [Campaign Name] campaign"** and **"This traces back to [Legacy Module Frame]."**

---

## 3. Campaign summary

[Campaign Name] is the recommended next requirements-decomposition campaign after [Preceding Campaign/Gate] because it defines the **[Core Output/Capability]** on which later [Downstream Campaigns] depend.

The [Campaign Name] Coach should treat [Campaign Name] as a **single coherent requirements-coaching campaign**, not as a single monolithic implementation package.

| [Campaign Name] outcome | Why it matters to the Programme | Why it should be decomposed internally |
| --- | --- | --- |
| [Outcome 1] | [Rationale 1] | [Decomposition rationale 1] |
| [Outcome 2] | [Rationale 2] | [Decomposition rationale 2] |
| [Outcome 3] | [Rationale 3] | [Decomposition rationale 3] |

---

## 4. Why [Campaign Name] follows [Preceding Campaign]

[Preceding Campaign] established the [Preceding Baselines] needed before [Campaign Name] can be specified safely.

---

## 5. [Campaign Name]-specific scope

| Area | [Campaign Name] in-scope posture | Boundary control |
| --- | --- | --- |
| [Scope Area 1] | Define [Specific Inclusion 1]. | Do not implement [Specific Exclusion 1]. |
| [Scope Area 2] | Define [Specific Inclusion 2]. | Do not specify [Specific Exclusion 2]. |

---

## 6. Recommended internal decomposition for the [Campaign Name] Coach

| Workstream | Purpose | Likely dependency posture | Main reason for the split |
| --- | --- | --- | --- |
| **[Campaign Name]-[Substream 1]** | Define [Substream 1 Scope]. | First. Other [Campaign Name] workstreams depend on it. | Prevents [Failure Mode 1]. |
| **[Campaign Name]-[Substream 2]** | Define [Substream 2 Scope]. | Close to [Substream 1]. | [Rationale]. |

---

## 7. [Campaign Name]-specific source context to preserve

| Understanding | [Campaign Name] implication |
| --- | --- |
| [Programme context 1] | [Implication 1] |
| [Programme context 2] | [Implication 2] |

---

## 8. Key modelling questions for the [Campaign Name] Coach

| Question | Why it matters |
| --- | --- |
| [Modelling question 1] | [Why this drives downstream correctness] |
| [Modelling question 2] | [What breaks if resolved wrongly] |

---

## 9. Explicit exclusions for [Campaign Name]

| Excluded from [Campaign Name] | Reason |
| --- | --- |
| [Excluded Area 1] | [Reason 1] |
| [Excluded Area 2] | [Reason 2] |

---

## 10. Required source-access discipline for this [Campaign Name] campaign

*This section is the load-bearing part of this template. Where a campaign's work draws on more than one repository (a Programme Working Repo plus one or more Build Repos — see `meta/three_repo_pattern.md` and the Repository Topology ADR), the coach must be told explicitly which repository each source lives in. This supersedes the thinner repository-link-block guidance in `templates/coach_instantiation_prompt.md` for any campaign that spans more than one repository; use whichever is sufficient for the campaign at hand.*

There are **[N] distinct repositories** the [Campaign Name] Coach must understand and keep clearly separate throughout all outputs.

The **working repository** (`[org/programme-working-repo]`) is where the Module Build Coach develops and commits all requirements artefacts: this brief, requirements packages, Gherkin scenarios, handoff notes, and traceability documents. All planning and requirements work lives here, and all references to planning documents in this brief are paths within this repository.

[If a separate Build Repo exists:] The **build repository** (`[org/build-repo]`) is the separate codebase repository where the actual implementation lives. The [Campaign Name] Coach must read the build repository to understand the existing implementation baseline before finalising requirements, but must not commit requirements artefacts into it, and must not confuse its paths or conventions with those of the working repository.

The coach must use repository references, not local sandbox paths, when naming sources in either repository. If a required seed pack or planning document is not available through a repository path, the coach should stop and ask for it to be attached to the repository or otherwise provided as a durable project source. It should not cite temporary sandbox paths, upload locations, or previous task-local filesystem paths in the final package.

| Source | Repository | Why it matters to [Campaign Name] | Reference or required action |
| --- | --- | --- | --- |
| Programme scope document | Working repo | Defines the authorised Programme capabilities and exclusions that bound [Campaign Name]'s scope. The coach must not add capabilities that are not listed here unless a separate authorised decision has been recorded. | `programme/foundation_pack/scope_document.md` |
| Programme working brief | Working repo | Establishes the Programme's operating assumptions that [Campaign Name] must respect. | `programme/foundation_pack/working_brief.md` |
| Initial module decomposition | Working repo | Preserves the original Programme map and posture that [Campaign Name] must plan within. | `programme/foundation_pack/initial_module_decomposition.md` |
| Previous campaign(s) build outputs | Working repo | Explains the foundations, baselines, and accepted implementation decisions that [Campaign Name] builds on. The coach must read the merged build outputs for all preceding campaigns — not just their briefings. | Locate the relevant merged build outputs in the repository's campaign directories. Do not cite local checkout paths or task-local generated files. |
| Build repository | Build repo | Provides the actual implementation baseline — file structure, accepted patterns, existing migrations, service boundaries, and test conventions — that [Campaign Name] requirements must be consistent with. | The build repository should be cloned or referenced via its canonical GitHub URL. Confirm the correct repository name and branch with the Programme team before starting requirements decomposition. |
| [Campaign-specific seed pack or ADR candidates] | [Repo] | [Why this source provides campaign-relevant seed understanding.] | If not already present in the repository, request it be added as a durable project source before finalising the coach package. |

---

## 11. Risks the [Campaign Name] Coach should actively control

| Risk | [Campaign Name]-specific control |
| --- | --- |
| Campaign naming treated as a replacement for legacy traceability | Apply the Section 2 override: campaign names first, legacy reference second, and no legacy renaming. |
| [Risk 2] | [Control 2] |
| Coach output becoming a monolithic implementation brief | Require [Campaign Name] subcampaign decomposition so later build work can be reviewed, sequenced, and assigned safely. |

---

## 12. Expected [Campaign Name]-specific output emphasis

The [Campaign Name] Coach's final requirements output should make a later implementation handoff possible without reopening the Programme fundamentals, and should make explicit how each [Campaign Name] subcampaign maps back to [Legacy Module Frame], if one applies.

---

## 13. Immediate next steps for the [Campaign Name] Coach

1. Read the relevant source material and any updated Programme campaign plan to understand the [Campaign Name] boundaries and Programme invariants.
2. Review the playbook and generic module-build-coach prompt materials to confirm the expected requirements-orchestration and handoff-packaging formats.
3. Adopt the **[Campaign Name]** naming layer and prepare to produce a requirements handoff that uses **[Campaign Name]-[Substream]** labels while retaining any required legacy traceability.
4. Begin the requirements-orchestration dialogue to decompose [Campaign Name] into the recommended subcampaigns.

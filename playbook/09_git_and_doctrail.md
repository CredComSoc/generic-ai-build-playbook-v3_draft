# 09 — Git and the Document Trail

**Confidence: High**

## Purpose

This chapter sets out git discipline — commit standards, the SUMMARY.md rule, the direct-commit requirement, the git ratchet — and the broader **document trail** discipline that elevates the repository from version control to institutional memory. The chapter exists because the document trail is the single most important enabling condition for everything else in the playbook: the warm-cold rhythm, the audit channel, the retrospective intake, context recovery after agent failure. Without a disciplined document trail, the playbook does not function.

---

## 1. Why git discipline matters

In an AI-assisted Module Build, the git repository is not just version control — it is the system's memory. Every commit captures a decision, a specification, a process change, or a build output. If the commit discipline is weak, the repository becomes an unreliable record, and the Module Build Coach, the Coding Agent, and the human team all lose their shared source of truth.

The compounding value of the captured document trail is itself a structural feature of the method. Canary retro W17 records this directly: the document trail compounded over the build and *directly enabled the retrospective itself* when the main coaching agent ran out of context. The team did not have to reconstruct the build from memory; they had the EOD batches, session summaries, handoff notes, and daily state documents to read.

Document trail discipline has seven components: commit message standards, the SUMMARY.md rule, the direct-commit requirement, the module working branch and review-before-main rule, the git ratchet principle, the governed repository-topology decision, and the briefing-link discipline that prevents inaccessible local-path handoffs. Plus the document-trail-as-mandatory-rule that makes EOD batches, session summaries, and handoff notes non-optional process outputs.

---

## 2. Commit message standards — the five-element body

Every commit from any agent (Module Build Coach or Coding Agent) must have a **verbose message body** of five to six sentences covering five elements:

1. **What was done** — the specific change made.
2. **Why it was done** — the rationale or the session charter or the ticket that drove it (cite the ADR or feature file where applicable).
3. **Design decisions made** — any choices that were not obvious from the specification, and why this option was chosen.
4. **Concerns or uncertainties** — anything the committer is not confident about, or that might need review.
5. **Deviations from specification** — any departure from the agreed architecture or requirements, with an explanation.

A one-line subject is not sufficient. The commit body is the mechanism by which future readers (human or AI) understand not just what changed, but *why* and *with what confidence*.

Example structure:

```
feat(MODULE-07): Implement registration form validation

This commit implements the email and password validation logic for the
registration form, per the Gherkin scenarios in features/registration.feature.

The implementation follows ADR-014, using zod for schema validation. I chose
zod over Joi because the project already includes zod for the API layer, and
adding a second validation library would have created two ways to define
schemas. This is consistent with the minimal-set check at requirements close.

I am uncertain about the rate-limiting behaviour: ADR-014 specifies a
limit but does not define the lookback window. I have used a sliding 60-second
window as a reasonable default and flagged this for review at the next session.

No deviation from specification. Test files at src/__tests__/registration.test.ts
are committed in this same change and pass.
```

### Repl-environment commit caveat

In environments where the Coding Agent cannot author verbose commit bodies (e.g., Replit, where commits are auto-generated at checkpoints), the **environment-aware audit trail protocol** applies. From canary retro F4: maintain a separate `commit_log.md` updated at each ticket boundary, where the verbose-body equivalent is written as a markdown entry. The Coding Agent commits the updated `commit_log.md` together with the code change.

The Module Build Coach asks the Coding Agent during onboarding what audit trail and commit discipline it supports, and includes the appropriate protocol in the handoff brief. (Source: canary CP-04.)

---

## 3. The SUMMARY.md rule

When a repository uses GitBook for publishing (the default in this playbook), GitBook only displays files that are explicitly listed in `SUMMARY.md`. Files committed to the repository but absent from `SUMMARY.md` are invisible in GitBook, even though they exist in GitHub.

**Every file committed to the repository must have a corresponding entry added to `SUMMARY.md` in the same commit.** This applies to all new files: session charters, handoff notes, daily state documents, rolling plans, requirements briefs, artefacts, and prompt revisions.

The format:

```markdown
* [Human-readable title](path/to/file.md)
```

This is not optional and must not be deferred to a later commit. The Module Build Coach is responsible for ensuring this rule is followed in every commit that adds a new file.

---

## 4. The direct-commit requirement

The Coding Agent must be able to push directly to the repository. This is a **hard requirement** when selecting a coding tool. Tools that cannot commit directly to the repository are not suitable for the playbook's working method, because they break the feedback loop between the Coding Agent's output and the repository as the source of truth.

Before any coding session begins, confirm that the coding tool can make direct commits. If it cannot, resolve the issue before starting — do not work around it. If a workaround is unavoidable for a specific tool (for example, the Replit checkpoint pattern), the workaround is documented in the handoff brief and is understood as an environment-specific limitation, not a process choice.

The Module Build Coach also has direct commit access. It commits handoff notes, daily state documents, morning briefings, working state summaries, requirements maps, requirements briefs, sufficiency assessments, the Three-Document Handoff Package, and post-build artefacts. If the Module Build Coach cannot commit, it stops and asks (Failure Mode 5 in `playbook/03_failure_modes.md`).

### Module working branch and review-before-main control

The direct-commit requirement means the Coding Agent and Module Build Coach must be able to write to the authorised repository. It does **not** mean implementation work may land directly on `main` without review. `main` is the accepted state of record; it is not the scratch space for an active Module Build.

Each Module Build must use a named module-scoped working branch or an equivalent PR-style review flow for Coding Agent planning, ticket decomposition, implementation, and post-build bolt-ons. Branch names must follow the Programme's explicit-suffix convention recorded in the Repository Topology ADR. The default pattern is `mbNN-[purpose-suffix]`, for example `mb02-handoff`, `mb02-ticket-decomposition`, `mb02-build`, or `mb02-uat-boltons`. If the environment uses checkpoint commits or another non-PR mechanism, the handoff brief must state the equivalent review-before-main control.

The Coding Agent must not commit implementation work directly to `main` unless the human team has explicitly accepted direct-to-main work as a recorded exception in the preflight report and the Three-Document Handoff Package. Silence is not acceptance. A direct-to-main exception must name the reason, the scope of work covered, the review gate that substitutes for the branch/PR review, and the point at which the exception expires.

---

## 5. The git ratchet principle

Every session should leave the repository in a better state than it found it. This is the **ratchet**: the repository moves forward with every commit, and a commit MUST NOT leave the repository in a worse or ambiguous state.

In practice:

- Do not commit broken code or incomplete specifications without flagging them explicitly in the commit message.
- Do not commit a file without updating `SUMMARY.md`.
- Do not commit a process document without ensuring it is consistent with the current state of the Module Build.
- If a commit introduces a known issue, state it in the commit body and create a follow-up ticket.

The ratchet is enforced by the Module Build Coach's monitoring role: the Coach reads the commit log at the start of each session as part of its S3* audit function and flags any commit that appears to violate the ratchet.

---

## 6. The document trail as mandatory rule

EOD batches, session summaries, handoff notes, and morning briefings are **mandatory process outputs, not optional**. The compounding value of the captured document trail is a structural feature of the method (see canary W17 above; preserved into the v6 coaching prompt as an explicit rule).

What this means operationally:

| Artefact | Frequency | Path | Responsibility |
|---|---|---|---|
| Handoff note | After every warm session | `/log/handoff_note_YYYY-MM-DD_HHMM.md` | Module Build Coach commits; humans write the bullets |
| Working state summary | At every session boundary | `/method/working_state_YYYY-MM-DD_HHMM.md` | Module Build Coach |
| Morning briefing | Start of each day | `/method/daily_state/morning_briefing_YYYY-MM-DD.md` | Module Build Coach |
| Daily state document | End of each day, in EOD batch | `/method/daily_state/daily_state_YYYY-MM-DD.md` | Module Build Coach |
| Requirements map | Every group status change | `/planning/requirements_map.md` | Module Build Coach |
| Requirements brief | Per requirements group | `/planning/requirements_briefs/RB-XXX_[group-name].md` | Module Build Coach |
| Requirements artefacts | Per requirements group | `/specs/drafts/` then `/specs/` | Requirements Coaching Agent |
| Three-Document Handoff Package | Once per Module Build at handoff | `/handoff_brief.md`, `/coding_agent_rules.md`, `/specs/` | Module Build Coach |
| Tickets | Decomposition before build; bolt-ons before implementation | `/planning/tickets/XX_[title].md` | Coding Agent |
| Issues / bolt-ons | Recorded during post-build review | `/planning/issues.md` | Module Build Coach |
| Method log entries | As they arise during sessions | `/log/` | Anyone (including raw human voice notes) |
| Capture signal artefacts | When triggered | `/artefacts/` | Module Build Coach |

If the artefact is not committed, it does not exist for the next agent that picks up the Module Build. This is what Failure Mode 5 (Tool Boundary Violation) prevents at the agent level; the document trail rule prevents it at the institutional level.

---

## 7. Minimise distinct document locations

Document management overhead is acknowledged as a design tension. Strive to minimise the number of distinct document locations used in any Module Build to prevent fragmentation. Source: canary retro F24, preserved into v6 coaching prompt as a design constraint.

The default locations within a Module Build Repo are listed in Section 6 above. Avoid creating additional location conventions without a clear justification. If a new location is required, document it in the Module Build's working brief or in a README at the top of the new directory.

---

## 8. Governed repository topology

The playbook uses a governed topology model rather than an implicit universal three-repo assumption. Every Programme must record a Programme-level **Repository Topology ADR** before implementation-bearing Module Builds begin. The ADR names the Foundation Repository, the Working Repo for each coach task, any Build Repo(s), the explicit-suffix naming convention, and the review-before-main control. See `meta/three_repo_pattern.md` and `templates/repository_topology_adr.md`.

Supported topologies are:

| Option | Name | Repository structure |
|---|---|---|
| A | Per-Module-Build Repo | Foundation Repository plus one Build Repo per Module Build. |
| B | Foundation + Implementation Repos | Foundation Repository plus one or more long-lived Build Repos such as backend, frontend, data, or infrastructure. |
| C | Monorepo Implementation | Foundation Repository plus one implementation monorepo. |

The default recommendation for the Insight MVP Programme is **Option B: Foundation + Implementation Repos**, with explicit suffixes on every new repository and branch. Existing repository names may be retained only if the topology ADR records the accepted legacy name and its effective role.

### GitHub Build Repo creation trigger

When Module Build authorisation identifies that a required Build Repo does not yet exist, the Programme Coach must offer the human team a choice before proceeding: the coach can create the GitHub repository after explicit confirmation, or the human operator can create it and provide the URL. The authorisation memo records the chosen route, the repository URL or proposed name, visibility, owner/organisation, and whether preflight is complete or queued. The coach must not silently create a GitHub repository.

## 9. Cross-repository discipline (Foundation + Build)

A single agent should not write across repository boundaries (canary D-WMP-02). Cross-repo handoffs are explicit:

- Items escalated from a Build Repo to the Programme parking lot are passed to the Programme Coach at the retrospective handoff (see `playbook/10_programme_layer.md` Section 4).
- Items escalated from the Programme to the playbook backlog are passed to the next refactor cycle via `playbook_backlog.md` in the Foundation Repository or upstream Generic Playbook — not by the Programme Coach reaching across repos.
- Interface or dependency handoffs between Build Repos must be recorded in the relevant handoff brief or Programme ADR.

Each repo has its own commit history, its own SUMMARY.md where applicable, and its own document-trail discipline. The cross-repo handoff is the boundary; cross-repo writes are the failure pattern to prevent.

## 10. Briefing-source and accessible-link discipline

Coach-produced briefs must prefer links to playbook documents over restating playbook content. The brief supplies current context-specific information de novo; the playbook remains the canonical source for procedure. A brief that copies procedure from the playbook creates a second source of truth and should be rejected.

Coach-produced briefs must never contain local sandbox paths as links to documents that another task must read. Local drafting paths are inaccessible to other tasks. Any non-playbook briefing document needed by a downstream coach must first be committed and pushed to the relevant Working Repo or Build Repo, then cited by repository URL or repository-relative path.

Every Module Build Coach and Requirements Coaching Agent briefing must include an explicit repository link block:

| Link block item | Required treatment |
|---|---|
| Playbook links | Mark as **Read Only** and link to the governing playbook chapter, prompt, or template. |
| Working Repo | Name the repository the receiving coach is authorised to write to. |
| Build Repo(s) | Name each defined Build Repo relevant to the task, or state `Not yet defined` with the topology ADR trigger. |

This rule applies to authorisation memos, coach instantiation prompts, Module Build handoff briefs, and Requirements Briefs. If a needed document has not been committed and pushed, the correct action is to commit/push it or ask the operator to do so before issuing the brief.

For a campaign that spans more than one repository, cites many files across different repos or branches, or needs to keep a legacy traceability frame distinct from its own campaign identity, this single link-block pattern is not enough on its own — use `templates/campaign_initiation_brief_template.md` §10 (the fuller "Required source-access discipline" table) and, where a document cites many individual paths, the per-reference `[REPO - branch]` inline tagging convention demonstrated in `templates/programme_coach_assessment_prompt.md` and `templates/programme_coach_integration_review_prompt.md`. The block above remains sufficient for short, single-repository role handoffs (`templates/coach_instantiation_prompt.md`).

---

## 11. The audit trail enables the retrospective

The retrospective handoff (see `playbook/08_post_build_protocol.md` Section 7) depends on the document trail. The Retrospective Coaching Agent reads:

- The commit log (filtered to the Module Build period)
- The session-by-session sequence of handoff notes
- The daily state documents
- The morning briefings
- The requirements map and requirements briefs
- The post-build issues file
- The Three-Document Handoff Package as committed at handoff

If any of these is missing, the retrospective loses fidelity. The KPI question — *"what change to a spec, prompt, or rule would have prevented the top three findings?"* — cannot be answered without the document trail.

This is the practical reason the document trail is mandatory, not just culturally encouraged. The retrospective intake protocol (see `playbook/10_programme_layer.md` Section 7) is the further downstream consumer: retrospective findings flow into the playbook backlog only if the retrospective itself was sound, which requires the document trail.

---

*See `playbook/02_warm_cold_rhythm.md` for the rhythm that produces most of the document trail; `playbook/07_handoff_package.md` for the Three-Document Handoff Package committed at handoff; `playbook/10_programme_layer.md` for the cross-Module-Build document trail; `meta/three_repo_pattern.md` for the governed repository topology model. For the concrete directory structure, naming, branch-lifecycle, and clean-state rules that operationalise this chapter within a live Programme Working Repo, see the root `CONVENTIONS.md` — distinct from `playbook/CONVENTIONS.md`, which governs normative language rather than repository mechanics.*

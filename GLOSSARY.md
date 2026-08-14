# GLOSSARY — AI Build Playbook

Canonical vocabulary for the AI Build Playbook. Every term used in the playbook, prompts, and templates resolves here. When a term's meaning is disputed, this document governs.

---

## A

**ADR (Architecture Decision Record)**
A short document recording a single architectural decision: its context, the options considered, the decision taken, and its consequences. ADRs are first-class artefacts: Gherkin scenarios cite them, Module Build Coaches cannot override programme-level ADRs, and the citability test checks whether an ADR is specific enough to be cited against an individual function or class. See also: **citability test**, **programme ADR**.

**anti-loop check**
A daily assessment by the **Module Build Coach**, reviewing the planning-to-building ratio. If the Module Build is spending too many sessions planning and not building, this check surfaces the imbalance for the human team to review and sign off. It is one step in the **end-of-day batch**.

**anti-conflation rules**
A set of explicit rules, documented in `playbook/07_handoff_package.md` and enforced by `prompts/module_build_coach/produce_handoff_package.md`, that prohibit merging the three components of the **Three-Document Handoff Package** into a single file. The rules exist because conflation (combining `handoff_brief.md`, `coding_agent_rules.md`, and the `specs/` directory into one document) was a documented failure pattern in the LLM Test Data Generator retrospective (Phase 3B).

---

## B

**BDD (Behaviour-Driven Development)**
A software development approach in which requirements are expressed as concrete, human-readable scenarios using the Given/When/Then structure (**Gherkin**). BDD bridges business intent and technical implementation. In this playbook, BDD scenarios are the primary specification artefact handed to the **Coding Agent**. The **Requirements Coaching Agent** is the agent primarily responsible for BDD scenario authorship.

---

## C

**campaign**
The current preferred term for a **Module Build**: one bounded engagement, owned end-to-end by a single **Module Build Coach**, from requirements decomposition through to retrospective and close-out. A campaign is named descriptively (e.g. `billing`, `onboarding`) rather than sequentially numbered. Where a Programme has prior artefacts produced under an earlier sequential numbering convention (e.g. `MB-XXX`), those are preserved as-is and not renamed; new work uses the campaign form. See `CONVENTIONS.md` §3 and §4, and `prompts/programme_coach/campaign_closure.md`. A campaign is subdivided into **subcampaigns**.

**Campaign ADR**
An ADR scoped to a single campaign, named `{campaign}_adr_NNN_<slug>.md` and stored in `specs/{campaign}/adrs/`. Distinct from a **programme ADR** (`padr_NNN_*.md`, Programme-wide scope). The campaign prefix prevents number collisions between the programme and campaign ADR sequences. See `CONVENTIONS.md` §3.

**capture signal**
One of the two **S3*** (audit channel) mechanisms. Triggered when something important needs to be made visible — a decision, a risk, an observation — regardless of whether it is a problem. The capture signal is flexible in medium (a note, a commit, a parking lot entry) and produces a visible artefact. Contrast with **course-correction signal**, which is triggered specifically by a problem.

**citability test**
The gate applied to ADRs during the **Requirements Coaching Agent**'s integrity checks. An ADR passes the citability test if, given the ADR alone, a developer could identify the specific function, algorithm, or parameter it governs. An ADR that says only "use JWT for authentication" fails (too vague); one that says "the `authenticate()` function in `auth/service.js` must use RS256-signed JWTs with a 1-hour expiry" passes. See `playbook/06_requirements_method.md`.

**clean-state declaration**
A written statement, produced by the **Programme Coach** and committed to `programme/foundation_pack/programme_state_summary.md`, confirming that the Programme Working Repo's `main` branch meets all five conditions in `CONVENTIONS.md` §5.1 (zero open campaign branches, a current Programme State Summary, zero unresolved PADRs, zero stale path references, no duplicate PADR numbers). Required before any new campaign is authorised and produced again at **campaign closure**. See `prompts/programme_coach/campaign_closure.md`.

**Coding Agent**
The AI agent (typically Cursor, Claude Code, or Replit) that writes application code, test harnesses, and infrastructure configuration. The Coding Agent operates from the **Three-Document Handoff Package** and does not attend requirements conversations. Its operating rules are in `prompts/coding_agent/rules_template.md`. The Coding Agent is scoped to one **Module Build**. Contrast with **Module Build Coach** (orchestrator) and **Requirements Coaching Agent** (requirements author).

**cold phase**
The AI-led part of the **warm-cold rhythm**. The **Module Build Coach** (or another agent) processes the **handoff note**, produces artefacts, updates the **daily state document**, and runs the **end-of-day batch**. The cold phase produces structured outputs ready for the next **warm phase**. Contrast with **warm phase**.

**completeness and integrity check**
Check 3 in the eight-step **formal checks** sequence. Verifies that all artefacts are internally consistent: every requirement referenced in a scenario exists in the requirements document, every field mentioned in a scenario exists in the data dictionary, every ADR decision is reflected in requirements, and no orphaned items exist. See `_INPUTS/requirements_quality_checks_v1.1.md`.

**conflict check**
Check 4 in the eight-step **formal checks** sequence. Asks whether all requirements can be satisfied simultaneously — logical satisfiability, not textual consistency (that is the **completeness and integrity check**). Identifies direct conflicts (two requirements specifying different values for the same parameter) and indirect conflicts (a performance requirement making a thoroughness requirement unachievable).

**course-correction signal**
One of the two **S3*** (audit channel) mechanisms. Triggered by any of seven defined conditions (for example: a build session produces no working artefact after the allocated T-shirt time; a requirements group fails the **sufficiency assessment** twice; a team member feels the build is not working). When triggered, current work stops and a brief meta-conversation is held. See `playbook/02_warm_cold_rhythm.md`.

---

## D

**daily state document**
An AI-generated document produced by the **Module Build Coach** at the end of each day as part of the **end-of-day batch**. Contains: artefacts produced, MoSCoW status, rolling plan, and any signals raised. The primary S3 (resource management) artefact for operational visibility within a **Module Build**.

**dependency ordering check**
Check 5 in the eight-step **formal checks** sequence. Maps requirements onto a directed dependency graph to verify they can be satisfied in a valid order. Identifies cycles, unresolved ordering ambiguities, and implicit sequencing assumptions. Produces an explicit dependency map that informs the **Coding Agent**'s implementation order.

**done-with-you**
The operating model for this playbook. A technically literate **programme operator** runs the methodology on behalf of a non-technical founder. The founder experiences the methodology through coached conversations; the operator manages the agents, the repos, and the process. The methodology is done *with* the founder (not *for* them, and not by the founder independently).

---

## E

**end-of-day batch**
A six-step sequence run by the **Module Build Coach** at the end of each working day, triggered by a single human signal. Steps in order: (1) method log processing; (2) daily state document; (3) anti-loop check; (4) Formal Checks Part 1 — blind spot check and gap analysis; (5) Formal Checks Part 2 — integrity, conflict, dependency, feasibility, testability, minimal set checks; (6) coaching AI health check. The human team reviews and signs off on the anti-loop check assessment. See `playbook/02_warm_cold_rhythm.md`.

---

## F

**feasibility check**
Check 6 in the eight-step **formal checks** sequence. Evaluates requirements against external reality: APIs with unknown behaviour, performance targets unachievable at the required data volumes, or SHOULD HAVE items whose complexity is underestimated. The only check that requires domain knowledge and judgment rather than logical analysis. Infeasible MUST HAVE requirements are escalated immediately.

**formal checks**
The eight-step sequence of quality checks applied to requirements artefacts before any code build begins. The sequence (from `_INPUTS/requirements_quality_checks_v1.1.md`) is: (1) **blind spot check**, (2) **gap analysis**, (3) **completeness and integrity check**, (4) **conflict check**, (5) **dependency ordering check**, (6) **feasibility check**, (7) **testability check**, (8) **minimal set check**. The sequence is deliberate: each check assumes the earlier checks have passed. See `playbook/06_requirements_method.md`.

**Foundation Pack**
See **Programme Foundation Pack**.

---

## G

**gap analysis**
Check 2 in the eight-step **formal checks** sequence. Identifies requirements that exist but are partially specified — incomplete, ambiguous, missing boundary conditions, or with unspecified error handling. Distinct from the **blind spot check** (which looks for complete absence): a requirement can exist and still be a gap if it does not provide enough detail to constrain implementation.

**Gherkin**
The plain-language syntax used to write **BDD** scenarios. A Gherkin scenario has three parts: `Given` (the precondition), `When` (the action), and `Then` (the expected outcome). Gherkin is the primary format for requirements in this playbook. Feature files (`.feature`) are part of the **Three-Document Handoff Package**. The **Requirements Coaching Agent** authors Gherkin scenarios under the **Integrity Mandate**.

---

## H

**handoff note**
A three-to-five-bullet-point human-curated summary produced at the end of a **warm phase** conversation. It tells the **Module Build Coach** what was decided, what was parked, and what is needed next. The handoff note is the bridge between the warm and cold phases of the **warm-cold rhythm**. Template: `templates/handoff_note.md`. Distinct from the **Three-Document Handoff Package** (which is the set of documents handed to the **Coding Agent** before implementation).

**handoff package**
See **Three-Document Handoff Package**.

---

## I

**Integrity Mandate**
The **Requirements Coaching Agent**'s core operating rule: all artefacts (Gherkin scenarios, ADRs, data dictionary, requirements document) must be internally consistent at the end of every response. The agent does not produce a response that leaves artefacts in a contradictory state. This is a commitment to consistency, not just a final check. Distinct from the **integrity check** (Check 3 in the formal checks sequence, which is a systematic cross-referencing exercise run at requirements close). See `prompts/requirements_coach/system.md`.

**integrity check**
See **completeness and integrity check**.

**Issues file**
The **Requirements Coaching Agent**'s session-running working file at `/specs/drafts/ISSUES.md` within the Module Build repo. It holds open questions, flagged ambiguities, and items that need human decision during the current session. It is a within-session coordination mechanism. Distinct from: the **Module Build parking lot** (`module_build_parking_lot.md`, the Module Build Coach's cross-session state file); the **programme parking lot** (`programme_parking_lot.md`, the Programme Coach's cross-Module-Build state); and the **playbook backlog** (`playbook_backlog.md`, the system-evolution backlog).

---

## M

**minimal set check**
Check 8 in the eight-step **formal checks** sequence. Applied last, once the artefact set is known to be complete, consistent, conflict-free, correctly ordered, feasible, and testable. Removes redundancy: requirements duplicated across artefacts, requirements derivable from others, or requirements specified at more detail than necessary. Every requirement that survives this check should be load-bearing.

**Mode**
The **Requirements Coaching Agent**'s current operating posture: either `[MODE: INTEGRITY-FIRST]` (artefact consistency is the primary obligation; coaching quality is secondary) or `[MODE: COACHING-FIRST]` (coaching the human through requirements elicitation is primary). The agent declares its mode at the start of each response and switches as circumstances require. Distinct from **session charter** (the **Module Build Coach**'s per-session purpose statement, a separate concept).

**Module Build**
One bounded engagement of the **warm-cold rhythm** to design, specify, and build one software module. Short-lived (days to weeks). The Module Build has its own repo (the Module Build Repo), its own **Module Build Coach**, its own requirements artefacts, and its own retrospective. A Programme contains multiple Module Builds in sequence or parallel. Replaces the source-repo term "project" or "build project". See `playbook/10_programme_layer.md`. **Terminology note:** "Module Build" is the structural/conceptual term used throughout this playbook's chapters; **campaign** is the current preferred naming and branch-lifecycle convention for the same unit of work in a live Programme (see `CONVENTIONS.md` §3-4). The two terms describe the same thing at different layers — "Module Build" for the method, "campaign" for how it's named and tracked in a repo — and a Programme may use `MB-XXX`-style legacy naming for artefacts predating its adoption of the campaign convention.

**Module Build Coach**
The primary AI agent for a single **Module Build**. Orchestrates requirements, maintains the rolling plan, enforces the working method, produces the **Three-Document Handoff Package**, runs the **end-of-day batch**, and coordinates handoff to the **Requirements Coaching Agent** and **Coding Agent**. Does not write code or Gherkin scenarios directly. System prompt: `prompts/module_build_coach/system.md`. Replaces the source-repo term "Project Coach". Distinct from **Programme Coach** (cross-module-build level).

**Module Build parking lot**
The **Module Build Coach**'s cross-session state file within a Module Build. Holds items that arose during the Module Build but are out of scope for the current session, deferred for later within this Module Build, or flagged for escalation to the **programme parking lot**. File: `module_build_parking_lot.md` in the Module Build repo (template at `templates/module_build_parking_lot.md`). Distinct from: **Issues file** (the Requirements Coaching Agent's within-session working file); **programme parking lot** (cross-Module-Build scope); **playbook backlog** (system-evolution scope). Items in any parking lot carry a MoSCoW attribute.

**Module Build sprint**
A time-boxed working period within a **Module Build**, typically one to five days. Replaces the source-repo term "build week" (a "week" is too rigid; "sprint" generalises better). See also **T-shirt size**.

**MoSCoW**
A priority classification scheme: **Must Have** (required for the module to be viable), **Should Have** (important but can be deferred within the Module Build), **Could Have** (desirable if time permits), **Won't Have** (explicitly out of scope). MoSCoW governs all scope decisions across all levels (Module Build, Programme, and playbook backlog). The **Module Build Coach** enforces the MoSCoW boundary: no Could Have may be implemented before all Must Haves are done.

---

## P

**parking lot**
A state-management mechanism that holds items which have surfaced but are out of scope for the current unit of work. There are three distinct parking lots in this playbook, each at a different level: (1) **Module Build parking lot** — Module Build scope (`module_build_parking_lot.md`); (2) **programme parking lot** — cross-Module-Build scope (`programme_parking_lot.md`); (3) **playbook backlog** — system-evolution scope (`playbook_backlog.md`). Items escalate upward (Module Build → Programme → playbook backlog) as their scope becomes clearer. All three are distinct from the **Issues file** (within-session, Requirements Coach only).

**playbook**
This repository and the methodology it encodes. The canonical name for the whole system. Use "the playbook" not "the framework" when referring to the whole system. "Framework" is reserved for named methodological structures: **VSM**, **BDD**, the test framework.

**playbook backlog**
The system-evolution state file at `playbook_backlog.md` (template at `templates/playbook_backlog.md`). Holds proposed improvements to the playbook itself — items that emerged from **programme retrospectives** and the **retrospective intake protocol**. Items are MoSCoW-classified and carry FW-XXX or PB-XXX reference numbers. The **Programme Coach** populates it from retrospective reports. Distinct from **Module Build parking lot** (Module Build scope) and **programme parking lot** (Programme scope).

**preflight**
The set of checks performed before a **Module Build** begins, verifying that all infrastructure is in place: the Module Build Repo exists and is accessible, the Coding Agent can commit to it, the Working Brief is signed off, and the Preflight Status field is set to "Complete". The preflight produces a `preflight_report.md`. See `playbook/04_boundaries.md` and `templates/preflight_report.md`.

**Product**
The founder's venture as a whole — the long-lived commercial or social entity being built. The Product is the top level of the three-level hierarchy: Product → **Programme** → **Module Build**. A Product may have one or more Programmes running over its lifetime. The Product level is owned by the founder and the programme operator together.

**Programme**
A cross-**Module Build** coordination container for one **Product**. Long-lived. Owns the module dependency graph, programme-level ADRs, the programme parking lot, and the **Programme Foundation Pack**. A Programme may contain many Module Builds in sequence or parallel. Managed by the **Programme Coach**. The Programme is distinct from the individual Module Builds it contains. See `playbook/10_programme_layer.md`.

**Programme Coach**
The AI agent responsible for the Programme level. Has seven substantive responsibilities: (1) Programme bootstrapping (the four-stage initiation process); (2) module dependency graph maintenance; (3) programme-level ADRs; (4) parking lot escalation; (5) programme retrospectives; (6) Module Build authorisation; (7) retrospective intake protocol. The Programme Coach does not get involved in Module Build execution. System prompt: `prompts/programme_coach/system.md`. See `playbook/10_programme_layer.md`.

**Programme Foundation Pack**
The set of documents produced at the end of Stage 4 of **Programme bootstrapping** that authorises the first **Module Build**. Contains: Programme Working Brief, Programme Scope Document (MoSCoW classified), Domain Glossary, Initial Module Decomposition, and Programme VSM Instantiation. No Module Build may begin until the Foundation Pack is signed off. Template: `templates/programme_foundation_pack.md`. See `playbook/11_programme_bootstrapping.md`.

**programme operator**
The primary human user of this playbook. A technically literate person who runs AI-assisted builds on behalf of non-technical founders in the **done-with-you** model. The programme operator instantiates agents, manages repos, enforces process discipline, and is the primary reader of this repository. Founders experience the methodology through coached conversations.

**programme parking lot**
The **Programme Coach**'s cross-**Module Build** state file. Holds items escalated from **Module Build parking lots** that have Programme-level implications. The Programme Coach reviews at Module Build boundaries and decides: trigger new Module Build / change programme ADR / keep parked / reject. Template: `templates/programme_parking_lot.md`. Distinct from **Module Build parking lot** (Module Build scope), **Issues file** (Requirements Coach within-session), and **playbook backlog** (system-evolution scope).

**programme retrospective**
A retrospective held periodically, looking across multiple completed **Module Builds** to identify cross-module lessons. Distinct from a **Module Build** retrospective (which looks at a single module). Programme retrospectives produce inputs to the **playbook backlog** via the **retrospective intake protocol**. See `playbook/10_programme_layer.md`.

**Programme State Summary (PSS)**
The living state document at `programme/foundation_pack/programme_state_summary.md`, maintained by the Programme Coach. Records the active campaigns and their branch/status, the current programme ADR table, and the most recent **clean-state declaration**. Updated at the minimum trigger points listed in `CONVENTIONS.md` §5.2 (a campaign branch cut or merged, a PADR reaching standalone status, a clean-state declaration, a campaign closing). The authoritative source the Programme Coach checks before authorising a new campaign — not a narrative status update, a structured record.

---

## R

**Requirements Coaching Agent**
A separate, scoped AI agent that the **Module Build Coach** hands off to for Gherkin scenario and ADR authorship. The Requirements Coaching Agent operates under the **Integrity Mandate** and the two-mode operating system (**Mode**). It does not orchestrate the Module Build and does not commit code. Adapted from the v5 generic-framework source at `_INPUTS/requirements_coach_v5_source.md`. Prompts: `prompts/requirements_coach/`. See `playbook/06_requirements_method.md`.

**retrospective intake protocol**
The **Programme Coach**'s structured process for consuming a retrospective report and translating its findings into MoSCoW-classified improvements with FW-XXX reference numbers, which flow into the **playbook backlog**. Defined as Programme Coach responsibility 7. See `playbook/10_programme_layer.md` and `prompts/programme_coach/retrospective_intake.md`.

**rolling plan**
The current, updated build plan for a **Module Build**, maintained by the **Module Build Coach** and updated in each **daily state document**. Uses **T-shirt sizes** for effort estimation. Part of the S4 (environmental intelligence) VSM function.

---

## S

**S1 / S2 / S3 / S3\* / S4 / S5**
The five systems of Stafford Beer's **Viable System Model (VSM)**, as applied to a **Module Build**. S1 = operational units (requirements, build, review, deployment). S2 = coordination and anti-oscillation (**session charter**, **handoff note**, **anti-loop check**). S3 = resource bargaining and performance management (**daily state document**, MoSCoW boundary calls, git discipline). S3\* = audit channel (bypasses S3; includes **course-correction signal** and **capture signal**). S4 = environmental intelligence and adaptation (**rolling plan**, **T-shirt size**, **warm-cold rhythm**). S5 = identity and policy (vision, MoSCoW discipline). See `playbook/05_vsm_reference.md`.

**scope conflation**
Failure Mode 2 from the agent failure modes catalogue. The agent conflates a narrow current task (the **Module Build**) with a wider context (the **Product** vision or the **Programme**). Prevented by the "Current Unit of Work" section in the **Working Brief** and the contrast table it contains. See `playbook/03_failure_modes.md`.

**session charter**
A one-to-two-sentence statement agreed at the start of each **warm phase** session, defining: what will be produced, what is out of scope, and the **T-shirt size** of any build work. The session charter is the **Module Build Coach**'s per-session purpose statement. It is the primary S2 (coordination) mechanism. Distinct from **Mode** (the **Requirements Coaching Agent**'s operating posture, a separate concept). See `playbook/02_warm_cold_rhythm.md`.

**Six Thinking Hats**
De Bono's structured deliberation method, used in Stage 3 of **Programme bootstrapping**. Six perspectives applied to the Programme as it has emerged: White Hat (facts), Red Hat (intuition/feelings), Black Hat (caution/risks), Yellow Hat (optimism/benefits), Green Hat (creativity/alternatives), Blue Hat (process/next steps). A four-hat subset may be used at the operator's discretion. Output: a Hats document committed to the Programme Working Repo. Template: `templates/hats_analysis.md`.

**subcampaign**
A named subdivision of a **campaign** (e.g. `billing-invoicing`, `billing-refunds`), corresponding to one or more **requirements groups**. Subcampaigns make a campaign's requirements output implementation-ready without treating the whole campaign as one monolithic coding task, while a traceability reference back to the parent campaign (and, where a Programme is mid-transition from an earlier numbering convention, back to any legacy module reference) is preserved throughout. See `CONVENTIONS.md` §3 and `playbook/templates/campaign_initiation_brief_template.md`.

**sufficiency assessment**
The **Module Build Coach**'s evaluation of a requirements group returned by the **Requirements Coaching Agent**. A group passes sufficiency if all **formal checks** are satisfied. If a group fails sufficiency twice, the **course-correction signal** is triggered. See `playbook/06_requirements_method.md`.

---

## T

**T-shirt size**
An effort estimate for a build task expressed as a clothing size (XS, S, M, L, XL) rather than hours, to reduce false precision. T-shirt sizes are attached to build sessions in the **session charter** and to items in the **rolling plan**. Part of the S4 (environmental intelligence) VSM function.

**testability check**
Check 7 in the eight-step **formal checks** sequence. Identifies requirements that cannot be objectively verified — those using vague qualifiers such as "as fast as possible", "where appropriate", or "if feasible". Each non-testable requirement is either rewritten with a measurable criterion or explicitly accepted as a qualitative requirement with a defined evaluation method.

**thematic analysis paper**
A document produced in Stage 2 of **Programme bootstrapping**. The **Programme Coach** reads the Stage 1 conversation transcripts and produces: a discussion paper synthesising what was said, a thematic analysis identifying recurring themes and tensions, and a list of unresolved questions. This is synthesis for the humans to react to, not a recommendation. Template: `templates/thematic_analysis_paper.md`. See `playbook/11_programme_bootstrapping.md`.

**Three-Document Handoff Package**
The set of three distinct artefacts handed to the **Coding Agent** before any implementation begins: (1) `handoff_brief.md` — the Module Build-specific build instructions; (2) `coding_agent_rules.md` — the mandatory working protocols; (3) `specs/` directory — the Gherkin feature files and ADRs (the supreme authority). These three must never be merged into a single document. The pre-handoff Q&A with the Coding Agent (in plan mode) occurs as a distinct step before the package is finalised. See `playbook/07_handoff_package.md` and the **anti-conflation rules**. Distinct from **handoff note** (the human-curated bridge between warm and cold phases).

**Traceability Matrix**
A **Module Build**-scope artefact produced by the **Requirements Coaching Agent** at requirements close. Maps Gherkin scenarios ↔ ADRs ↔ Must Have requirements, verifying that every Must Have is covered by at least one scenario and at least one ADR. Distinct from **v6 requirements traceability** (the refactor-scope artefact in `meta/v6_requirements_traceability.md` that maps source MoSCoW requirements to refactored playbook documents — a different purpose entirely).

---

## V

**v6 requirements traceability**
The refactor-scope artefact at `meta/v6_requirements_traceability.md`. Maps the 37 original MoSCoW requirements from the source repository (M-01..M-15, S-01..S-13, C-01..C-07, W-01..W-04), plus the 10 FW-numbered improvements from the LLM Test Data Generator retrospective, plus the upgrade-requirements items, to the refactored playbook documents that satisfy them. Produced by the `traceability-mapper` subagent in Phase 6 of the refactor. Distinct from **Traceability Matrix** (a Module-Build-scope artefact about requirements ↔ scenarios ↔ ADRs, not about the refactor).

**VSM (Viable System Model)**
Stafford Beer's management cybernetics framework, applied in this playbook to give each **Module Build** (and each **Programme**) a complete self-regulating structure. VSM provides the conceptual skeleton for the **warm-cold rhythm** and the **end-of-day batch**. The five systems are S1 through S5 (see **S1 / S2 / S3 / S3\* / S4 / S5**). "VSM" is a named framework; it is not "the playbook" or "the system". See `playbook/05_vsm_reference.md`.

---

## W

**warm phase**
The human-led part of the **warm-cold rhythm**. The programme operator and founder think, discuss, and decide. The warm phase ends with a **handoff note** that captures what was decided. Contrast with **cold phase**.

**warm-cold rhythm**
The primary structural loop of a **Module Build**. One cycle: `[warm phase: conversation] → [handoff note] → [cold phase: AI processing] → [artefacts committed to repo] → [review] → [next warm phase]`. The rhythm prevents the human team from being overwhelmed by AI output and ensures every AI output is anchored to a human decision. See `playbook/02_warm_cold_rhythm.md`.

**Working Brief**
The master document for a **Module Build**, signed off before any build work begins. Contains: Current Unit of Work (mandatory first section, with contrast table), Direction (Programme vision), agent roster, confirmed technical decisions, infrastructure state (Preflight Status), key constraints, and decision authority (RACI). The Working Brief is the canonical source for the Module Build Coach's understanding of what is being built and for whom. Template: `templates/working_brief.md`. See `_INPUTS/example_working_brief_canary.md` for an exemplar.

---

*Last updated: Phase 1 of the v2 refactor. For changes, see `meta/CHANGELOG.md`. For additions, follow `meta/how_to_contribute.md`.*

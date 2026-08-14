# 05 — VSM Reference

**Confidence: High**

## Purpose

This chapter provides the structural foundation for the Module Build Coach (and, at the next level up, the Programme Coach). It maps the playbook's mechanisms onto Stafford Beer's Viable System Model, making explicit which mechanisms serve which VSM function. For a Module Build to be executed successfully and adaptively, it must function as a viable system: all five VSM systems must be present and well-orchestrated.

The VSM is a **named methodological framework** in the sense reserved by `GLOSSARY.md`. "VSM" denotes Beer's model and is not interchangeable with "the playbook" or "the system".

---

## 1. The five systems at a glance

| System | Function | Primary mechanisms in this playbook |
|---|---|---|
| **S5** | Identity and policy | Working Brief, Programme vision, MoSCoW discipline |
| **S4** | Environmental intelligence; adaptation | Rolling plan, T-shirt sizing, warm-cold rhythm, formal-checks sequencing |
| **S3** | Resource bargaining; performance management | Daily state document, MoSCoW boundary calls, git discipline, post-build session, retrospective |
| **S3*** | Audit channel | Course-correction signal, capture signal, method log bucket, coaching AI health check |
| **S2** | Coordination; anti-oscillation | Session charter, handoff note, disagreement protocol, anti-loop check, Programme parking lot escalation |
| **S1** | Operational units | Requirements, build sessions, review and testing, deployment |

The remainder of this chapter describes each system in detail with the mapping to the specific playbook artefacts.

---

## 2. S5 — Identity and Policy

S5 holds the identity of the whole and sets the policy boundaries within which everything else operates.

| S5 element | Statement |
|---|---|
| **Module Build vision** | The specific, validated goal of the current Module Build |
| **Programme vision** | The long-term goal that the current Module Build contributes to |
| **Deployment target** | A working, deployed, documented, tested artefact at the agreed destination |
| **Primary framing** | The core conceptual model of what is being built (e.g., "this is a graph project") |
| **Policy boundary** | MoSCoW discipline governs all scope decisions |

The Working Brief (`templates/working_brief.md`) is the canonical S5 artefact for a Module Build. The contrast table in its first section (Current Unit of Work vs Full Project Vision) is the structural mechanism that prevents Failure Mode 2 (Scope Conflation).

At the Programme level, the Programme Foundation Pack (`templates/programme_foundation_pack.md`) is the canonical S5 artefact. See `playbook/11_programme_bootstrapping.md` for how it is produced.

---

## 3. S4 — Environmental Intelligence and Adaptation

S4 scans the environment, models the future, and feeds intelligence back to S5 to enable adaptation.

| S4 mechanism | Description |
|---|---|
| **Rolling planning window** | Primary adaptation mechanism; generates a revised plan regularly based on current state. Two days ahead in detail; remainder held loosely. |
| **T-shirt sizing** | Build sessions assigned specific timeboxes (XS, S, M, L, XL or 20/45/90 minutes); forces explicit effort estimation; provided as ranges, not point estimates. |
| **AI-facilitated elicitation** | Plans generated through AI questioning, not prescription. The Module Build Coach proposes from the rolling plan and invites critique. |
| **Warm-cold rhythm** | Structural pattern enabling S4 to function: warm conversation → handoff note → cold AI processing → outputs. See `playbook/02_warm_cold_rhythm.md`. |
| **Formal-checks sequencing** | The eight-step sequence (Blind Spot → Gap Analysis → Completeness and Integrity → Conflict → Dependency Ordering → Feasibility → Testability → Minimal Set) applied to requirements artefacts before any code build. See `playbook/06_requirements_method.md`. |

The rolling plan is updated after every handoff note. The two-day window is deliberate: a Module Build generates information that changes the plan. Planning beyond two days commits the team to assumptions that the next session may invalidate.

---

## 4. S3 — Resource Bargaining and Performance Management

S3 manages current operations and monitors performance against agreed targets.

| S3 mechanism | Description |
|---|---|
| **Daily state document** | AI-generated summary; artefacts produced today, MoSCoW status, rolling plan, signals raised. Committed to `/method/daily_state/daily_state_YYYY-MM-DD.md`. |
| **MoSCoW boundary call** | In-the-moment scope enforcement; any human team member can invoke at any time. If inconclusive, the disagreement protocol applies. |
| **In-session testable constraint** | A single question — *"Does this contribute to the delivery of the Programme vision?"* — applied to every scope decision. |
| **Git discipline** | Verbose commit bodies; SUMMARY.md rule; direct commit requirement; git ratchet principle. See `playbook/09_git_and_doctrail.md`. |
| **Mandatory post-build session** | Stage 1 (code review and verification) before Stage 2 (UAT). See `playbook/08_post_build_protocol.md`. |
| **Mandatory retrospective** | Distinct session after the build; produces inputs to the playbook backlog via the retrospective intake protocol. |

S3 is where the build happens — operational reality. The Module Build Coach's monitoring role (S3*) reads S3 outputs and flags drift.

---

## 5. S3* — The Audit Channel

S3* provides direct intelligence from S1 to S5, bypassing S3. In other words: when something is wrong with the operational reality, the audit channel surfaces it without waiting for S3 to notice and report.

| S3* mechanism | Description |
|---|---|
| **Course-correction signal** | Seven defined trigger conditions; stops current work for a meta-conversation. See `playbook/02_warm_cold_rhythm.md` Section 6. |
| **Capture signal** | Triggered when something needs to be made visible; flexible medium; produces artefacts in `/artefacts/`. |
| **Method log bucket** | Capture-first, structure-later. Raw entries in `/log/`; the Module Build Coach tags and synthesises during the EOD batch. |
| **Coaching AI health check** | Daily self-assessment by the Module Build Coach; flags drift or degradation in its own outputs. |
| **Commit log analysis** | The Module Build Coach reads the commit log at the start of each session and synthesises notable changes/regressions/deviations. |

S3* is the system's primary defence against silent process drift. The seven trigger conditions of the course-correction signal are listed in `playbook/02_warm_cold_rhythm.md` Section 6 and are also reproduced in Section 8 below.

---

## 6. S2 — Coordination and Anti-Oscillation

S2 prevents destructive oscillation between S1 units and between team members.

| S2 mechanism | Description |
|---|---|
| **Session charter** | One to two sentences before each session: what we are producing, what is out of scope, T-shirt size. Mandatory and gated by explicit confirmation. |
| **Handoff note** | Three to five bullet points at the end of each warm conversation: what was decided, what was parked, what the next session needs. Human-curated; the Module Build Coach never writes the bullets. |
| **Disagreement protocol** | Backstop for genuine disagreements: state, park, refer to the Module Build Coach for cold processing, resolve in next warm session. |
| **Anti-loop check** | Daily AI assessment of planning-to-building ratio; human team signs off. Step 3 of the EOD batch. |
| **Programme parking lot escalation** | Mechanism to escalate out-of-scope items from a Module Build to the Programme Coach via the Programme parking lot. See `playbook/10_programme_layer.md` Section 4. |

S2 is the layer that makes the rhythm work. If S2 mechanisms are dropped — if a charter is skipped, if a handoff note is written by the Coach, if the anti-loop check is silently waived — the rhythm collapses.

---

## 7. S1 — The Operational Units

| Unit | Domain | Output |
|---|---|---|
| Requirements and specification | BDD specs, data models, ADRs | Repository `/specs/` |
| Build sessions | AI-agent-directed coding | Repository `/src/` (or equivalent) |
| Review and testing sessions | Integrity verification, test coverage | Repository `/tests/` |
| Deployment | Sandbox or production deployment | Live environment |

Each S1 unit has its own internal viability requirements. The Coding Agent's `/planning/tickets/` decomposition, for example, is an S1-internal mechanism for the build unit.

---

## 8. The course-correction signal — seven trigger conditions

The Module Build Coach must be alert to all seven and surface them immediately if detected. This is the most important single mechanism in S3*.

1. A build session produces no working code or specification artefact after the allocated T-shirt time has elapsed.
2. The AI coding tool produces output that the human team cannot understand or verify.
3. A disagreement between team members cannot be resolved by the disagreement protocol within one cold processing cycle.
4. The daily state document flags that the build is significantly behind the rolling plan.
5. Any team member feels that the Module Build is not working, for any reason.
6. The Module Build Coach is consistently producing unhelpful or generic outputs.
7. **A returned requirements group fails the sufficiency assessment twice for the same group.**

When triggered: stop the current session immediately; brief meta-conversation (15 minutes maximum); the Module Build Coach proposes three options for how to proceed; the human team chooses one; choice and reasoning recorded in the method log.

---

## 9. The end-of-day batch as a VSM cycle

The EOD batch is the daily VSM cycle in compressed form:

| Step | VSM function |
|---|---|
| 1. Method log processing | S3* (audit channel synthesis) |
| 2. Daily state document | S3 (resource management; performance summary) |
| 3. Anti-loop check | S2 (coordination; anti-oscillation) |
| 4. Formal Checks Part 1 (blind spot, gap analysis) | S4 (adaptation; environmental scanning) |
| 5. Formal Checks Part 2 (integrity / conflict / dependency / feasibility / testability / minimal set, where applicable) | S4 → S3 (closing the loop from adaptation to operations) |
| 6. Coaching AI health check | S3* (audit on the Module Build Coach itself) |

The ordering is not arbitrary. Each step depends on the previous step having completed. Skipping a step or reordering the sequence breaks the cycle.

---

## 10. The handoff boundary

The Module Build Coach operates inside a clear handoff boundary. When a task exceeds approximately one page of generative technical content, the Coach frames a brief and hands off:

| Task type | Agent |
|---|---|
| Session charters, handoff notes, rolling plans, state documents, gap analyses, architectural framing, brief specification drafts | Module Build Coach (this role) |
| Sustained BDD/Gherkin/Cucumber writing, data model specification, NFR documentation | Requirements Coaching Agent |
| Code generation, test harness construction, ticket implementation, iterative debugging | Coding Agent (via Three-Document Handoff Package) |

This boundary preserves the Module Build Coach's S2/S3*/S4 role and prevents context collapse. See `playbook/04_boundaries.md` for the full statement.

---

## 11. The Programme as a viable system

The same VSM applies one level up. A Programme has its own S5 (Programme vision, Foundation Pack), S4 (module dependency graph; rolling cross-Module-Build plan), S3 (Programme parking lot review; Programme retrospectives), S3* (retrospective intake protocol; the playbook backlog as audit feedback), S2 (parking lot escalation handoffs; cross-Module coordination), and S1 (the individual Module Builds themselves).

The Programme Coach is the agent for the Programme-level VSM. The Module Build Coach is the agent for the Module-Build-level VSM. They share the structural pattern but operate at different scales. See `playbook/10_programme_layer.md` for the Programme layer in detail.

---

*Source: adapted from `framework/working-method/vsm_map_v3.md` with terminology updated per Glossary and the Programme-level mapping added.*

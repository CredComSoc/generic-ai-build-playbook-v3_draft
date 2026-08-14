# Test Data Generation — Technical Working Brief

**Version:** 1.1
**Date:** 13 April 2026
**Status:** Approved

---

## 1. Critical: Current Unit of Work

*This section is mandatory. It prevents the project coaching agent from conflating the immediate task with the wider project Direction/Vision (a known failure mode).*

**The current unit of work is the Test Data Generation project.** It is a scoped, self-contained exercise with its own deployment target and success criteria. It is not the full Local Loop programme.

| Attribute | Current Unit of Work | Full Project Vision |
| :--- | :--- | :--- |
| **Scope** | Build a test data generator that produces realistic synthetic data for the Local Loop platform | A robust, accurate, and reliable graph of local obligations on a real-time basis, leveraged to provide useful insights and actionable analysis |
| **Deployment target** | Local execution (command line) | Production Local Loop platform |
| **Success criteria** | A deployable JavaScript service capable of generating valid synthetic test data (invoices with a defined set of fields) suitable for use in the Local Loop platform | Full real-time local obligation graph with clearing and analytical query capabilities |
| **Duration** | 13 April 2026 (single day) | Long-term programme |

**Project Repository:** `mcsadmin/LLM-test-data-generator`

---

## 2. Direction (The Programme Vision)

The long-term programme direction is a **robust, accurate, and reliable graph of local obligations on a real-time basis**, which can be leveraged to provide useful insights and actionable analysis.

The immediate project serves this direction by building the test data infrastructure required to develop, validate, and iterate on the graph platform. Specifically, the current vision is to build a **graph-based platform that maps local business obligations — invoices as edges, businesses as nodes — to enable clearing and other analytical queries on the local economy.**

---

## 3. The Agent Roster

This project uses a multi-agent architecture. The Project Coach orchestrates the work but hands off specific tasks to specialised agents.

| Agent Role | Tool/Model | Responsibilities |
| :--- | :--- | :--- |
| **Programme Coach** | Manus | Governs the framework; stands up the project; does not get involved in project-level execution. |
| **Project Coach** | Manus (`coaching_master_prompt_v6.md`) | Orchestrates requirements, maintains the plan, enforces the working method, produces handoff briefs. **Never writes code or requirements artifacts.** |
| **Coding Agent** | Replit | Writes application code, test harnesses, and infrastructure configuration based on handoff briefs. |

**Coding Agent Characterisation:** Replit is a browser-based AI coding environment. It operates within its own managed runtime and may require explicit instruction to run tests before committing. Non-functional requirements (e.g., test coverage, error handling) should be placed prominently at the top of any handoff brief to prevent deprioritisation. The agent's commit discipline and ability to integrate with external GitHub repositories should be confirmed during the Preflight step.

---

## 4. Confirmed Technical Decisions

The following technical choices have been confirmed and are not open for debate by the project coaching agent unless explicitly requested by the human team.

| Category | Confirmed Choice | Notes |
| :--- | :--- | :--- |
| **Language** | JavaScript | — |
| **Coding tool** | Replit | Browser-based AI coding environment |
| **Testing framework** | Vitest | To be scaffolded before feature code |
| **Database** | None required | — |
| **Deployment** | Local execution (command line) | Railway deployment explicitly out of scope for this phase |
| **Version control** | GitHub (`mcsadmin/LLM-test-data-generator`) | Repository to be created; verbose commit bodies mandatory |

---

## 5. Infrastructure State (Preflight)

*Before the project coaching agent begins requirements orchestration or build planning, the infrastructure state must be known.*

- **Preflight Status:** Pending
- **Repository:** Needs creation (`mcsadmin/LLM-test-data-generator`)
- **Deployment Environment:** Not required — service runs locally
- **Dummy Data:** Not applicable — this project *generates* test data

---

## 6. Key Constraints

The following constraints govern the project:

1. **MoSCoW is the policy boundary.** The Scope Document defines what is Must, Should, Could, and Won't. The project coaching agent enforces this boundary.
2. **The Integrity Mandate.** The requirements artifact set (Gherkin, ADRs, Data Dictionary) must be internally consistent at all times.
3. **No database.** The project must not introduce a persistent database layer. Any state management must be handled in-memory or via file output.

---

## 7. Decision Authority (RACI)

| Role | Person(s) | Authority |
| :--- | :--- | :--- |
| **Approval** | Dil, Tom | Final sign-off on plan and deliverables |
| **Advisory** | Mohammed, Paul, Yani | Consulted; no approval authority |

---

## Source Material

- Verbal intake responses provided by the human team, 13 April 2026.

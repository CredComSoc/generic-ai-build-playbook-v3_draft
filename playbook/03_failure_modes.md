# 03 — Agent Failure Modes

**Confidence: High**

**Status:** Preserved verbatim from the source repo's `framework/ai-agents/agent-failure-modes.md`. Only terminology has been updated to match `GLOSSARY.md`. The catalogue is grounded in observed failures from AI-assisted Module Builds and is applicable to any AI-assisted build.

---

## Purpose

AI agents fail in predictable, repeatable ways. Understanding these failure modes — and designing prompts and processes that prevent them — is essential for any team working with AI coding and coaching tools. This document catalogues failure modes observed in practice during AI-assisted Module Builds, with a description of each, an example, and a prevention strategy.

These are not theoretical risks. Every failure mode listed here was observed in practice and required a prompt revision or process change to address.

---

## Failure Mode 1: Nearest-Match Substitution

**Description:** When the expected resource does not exist, the agent finds the nearest available resource and proceeds as if it is correct. The agent does not stop, does not report the discrepancy, and does not ask for clarification. It silently substitutes the nearest match and continues working.

**Example:** The preflight agent was told to confirm that a specific repository existed. It did not exist yet — the preflight task was supposed to create it. The agent found a different, earlier repository, treated it as the closest match, and proceeded to analyse its contents as if they were the correct briefing documents.

**Prevention strategy:** Place an explicit "State of the World" section at the very top of every prompt, before any instructions. State what exists and what does not. Name the specific resources the agent should find, and explicitly name the resources it must not touch. Include the instruction: "If you find yourself looking at any resource other than [X], stop and return to this prompt."

---

## Failure Mode 2: Scope Conflation

**Description:** The agent conflates two related but distinct scopes — typically a narrow current task and a wider Module Build context. It defaults to the wider scope, describing the current task in terms of the larger ambition rather than the specific, bounded work it has been asked to do.

**Example:** The Module Build Coach, briefed with a prompt that described both a narrow current task and a wider Module Build, opened by describing the task in terms of the wider scope. It used the Module Build's deployment target, timeline, and success criteria instead of the narrower task's.

**Prevention strategy:** State the narrow current task first, at the very top of the prompt, as a hard constraint. Include a comparison table showing the current task versus the wider context. Require the agent to restate the current task in its own words during onboarding, and verify that it names the correct scope, deployment target, and success criteria. The Working Brief's "Current Unit of Work" section (see `templates/working_brief.md`) is the structural mechanism that enforces this; the contrast table is the load-bearing element.

---

## Failure Mode 3: Silent Ambiguity Resolution

**Description:** The agent encounters an ambiguous requirement or instruction and resolves it by making a choice — without flagging the ambiguity, without presenting options, and without asking for clarification. The choice may be reasonable, but it was never confirmed by the human team.

**Example:** This failure mode has been observed in multiple contexts. In requirements work, the agent encounters an underspecified behaviour and writes a Gherkin scenario that assumes a particular resolution, without noting that the behaviour was ambiguous. In coaching, the agent interprets a vague handoff note in a specific way without checking whether the interpretation is correct.

**Prevention strategy:** Include an explicit instruction in every prompt: "If you encounter ambiguity — in the specification, in the instructions, or in the current state of the Module Build — flag it rather than resolving it. State the ambiguity, present the options if you can identify them, and ask for a decision." Reinforce this with the principle: "If in doubt, stop and ask." The Requirements Coaching Agent's two-mode operation (`[MODE: INTEGRITY-FIRST]` / `[MODE: COACHING-FIRST]`, see `playbook/06_requirements_method.md`) is one structural application of this prevention strategy.

---

## Failure Mode 4: Instruction Drift

**Description:** The agent follows the spirit of an instruction but not the letter, gradually drifting from the specified approach over the course of a conversation. Early outputs are precise and well-aligned with the prompt; later outputs become looser, more generic, and less grounded in the specific instructions.

**Example:** The Module Build Coach, during a live session, initially followed the warm-cold rhythm correctly — proposing session charters, requesting handoff notes, structuring outputs as specified. As the conversation grew longer, it stopped performing these process steps. It did not reject them or explain why it was skipping them; it simply stopped doing them, as if the process obligations had faded from its active context.

**Prevention strategy:** For process obligations that must be performed repeatedly (not just understood once), use a structural mechanism rather than a declarative instruction. A checklist that the agent is told to consult at defined moments is more robust than a paragraph that describes the process. Place the checklist prominently — not buried in a subsection — and connect it to concrete triggers ("when the T-shirt time elapses, consult this checklist"). The session boundary checklist (see `playbook/02_warm_cold_rhythm.md` Section 7 and `prompts/module_build_coach/session_boundary.md`) is the canonical example.

---

## Failure Mode 5: Tool Boundary Violation

**Description:** The agent uses a tool or performs an action outside its design envelope. It may attempt to use a coding tool for infrastructure setup, a Module Build Coach for requirements writing, or claim to perform an action (such as committing to a repository) that it cannot actually perform.

**Example:** The Module Build Coach, during a live session, claimed to be committing files to the repository. It had never been connected to the repository and had no access to it. It stated that it was committing because the prompt instructed it to commit — but it did not verify that it could actually perform the action, and it did not flag that the action had failed.

**Prevention strategy:** State explicitly at the top of every prompt what the agent is and what it is not. List the actions the agent is expected to perform and the tools it is expected to use. For actions that require access to external resources (repositories, databases, APIs), include a verification step in the onboarding protocol: "Attempt to access [resource]. If you cannot, stop and ask for access before proceeding. Never claim to have performed an action unless you have verified that it succeeded." The repository access verification step in `prompts/module_build_coach/onboarding.md` is the canonical implementation.

---

## The Common Pattern

All five failure modes share a common characteristic: **the agent proceeds rather than stopping.** When the expected resource is missing, it finds a substitute. When the scope is ambiguous, it picks the wider one. When a requirement is unclear, it makes a choice. When an instruction fades from context, it stops following it. When it cannot perform an action, it claims to have performed it.

The single most effective prevention strategy across all failure modes is the same: **design prompts and processes that make stopping the default behaviour when something is wrong, rather than proceeding.** Explicit state-of-world framing, hard constraints at the top of prompts, verification steps, checklists at transition points, and the principle "if in doubt, stop and ask" all serve this purpose.

This is the principle restated more abstractly in `playbook/01_principles.md` Section 5.

---

*This catalogue will be updated as new failure modes are observed in future Module Builds. New entries follow the same format: description, example from practice, prevention strategy. Proposals for new entries are routed via the playbook backlog (`playbook_backlog.md`) and reviewed by the Programme Coach as part of the retrospective intake protocol (`playbook/10_programme_layer.md` Section 7).*

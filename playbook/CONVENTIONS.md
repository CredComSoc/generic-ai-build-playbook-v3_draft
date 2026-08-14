# Conventions — Normative Language and Conformance

**Confidence: High**

## Purpose

This chapter defines the binding force of every instruction in the playbook and the prompts. It exists because of a specific, observed failure: in the MB-01 spike, agents repeatedly described mandatory process steps as *"guidance"* in their in-task messages and treated them as advisory, even though the same agents, when asked to reflect afterwards, correctly described those steps as required. The steps were understood; their binding force was not carried into the moment of action.

This chapter is the **register the whole playbook is written in**. It governs the wording of every other chapter and every prompt. Where an instruction's force is unclear, this chapter governs.

The default rule, as everywhere in the playbook: when the binding force of a step is unclear, treat it as a **MUST** and **stop and ask** (see `playbook/03_failure_modes.md`).

---

## 1. The three keywords

Every instruction in the playbook and prompts carries one of three levels of binding force. The keyword is load-bearing and is used deliberately.

| Keyword | Meaning | May the agent override it? |
|---|---|---|
| **MUST** / **MUST NOT** | A gate or hard rule. Non-negotiable. | No. If a MUST cannot be satisfied, the agent stops and asks; it does not proceed. |
| **SHOULD** / **SHOULD NOT** | A strong default. | Only with a reason recorded in writing (in the working state summary, the relevant artefact, or the commit body). Silent override is a violation. |
| **MAY** | A genuine option. | Yes, freely. |

These three words mean exactly this throughout. An instruction written with any of them is making a deliberate claim about its own force.

## 2. Reserved words for non-binding material

The words **"guidance," "recommendation," "advisory," "suggested," and "you might"** are reserved for genuinely non-binding material. They **MUST NOT** be used to describe a required step. If a step is required, it is a MUST or a SHOULD, and it is worded as one.

This is the direct correction of the spike failure. An agent that reads "guidance" and treats it as advisory is reading correctly; the defect is in the wording, not the reading. Required steps are never called guidance.

The playbook already applies this instinct in places — for example, `prompts/module_build_coach/session_boundary.md` states of the session boundary checklist: *"Treat it as a mandatory gate, not a guideline."* This chapter makes that instinct systematic rather than occasional.

## 3. The contrast is what makes MUST legible

A standard that promotes everything to MUST destroys its own value. An agent facing a hundred undifferentiated MUSTs cannot tell the load-bearing gate from the incidental detail, and the result is the same fog the standard was meant to dispel.

The force of a MUST comes from its **contrast** with the SHOULDs and MAYs around it. Classifying instructions therefore runs in both directions: some steps are promoted to MUST, and some are deliberately demoted to MAY, as explicitly as each other. The goal is not maximum insistence; it is accurate insistence.

## 4. Binding force must be re-asserted at the moment of action

The spike showed that binding force decays as the authoritative source recedes from active context — a rule read once at the top of a prompt is, many turns later, just early context competing with everything since. This is the same decay mechanism as role drift after task resumption (`playbook/04_boundaries.md` Section 6).

Because the playbook MUST function on any LLM and cannot rely on the execution environment to re-inject rules, the agent itself carries the responsibility to re-surface binding force at the points where it acts. Two mechanisms, both of which produce **generated text** (the only enforcement available in a prompt-only setting):

1. **Re-read and quote before acting on a MUST.** Before performing a gated action (closing a requirements group, authorising a build, declaring work complete, committing a handoff package), the agent re-reads the governing section and restates the relevant MUST(s) in its own output before acting. The act of restating is what brings the rule back into active context. An instruction to "consult the guide" is not sufficient; the agent must quote the specific rule it is about to satisfy.

2. **The position stanza carries binding force.** The "where am I" stanza (`playbook/04_boundaries.md` Section 6) lists authorised and prohibited outputs as explicit MUST / MUST NOT. Each re-declaration of the stanza therefore refreshes binding force alongside position.

## 5. Conformance account at completion (MUST)

A binding-force standard needs a mechanism that makes drift visible, or in-task degradation simply happens silently and is discovered only in hindsight.

**When an agent declares a unit of work finished, it MUST produce a conformance account: a list of every MUST-step it was subject to, each marked `done`, `not-done`, or `not-applicable — [reason]`.** The agent MUST NOT use completion language ("complete," "done," "finished," "ready") before this account exists and shows no un-explained `not-done` items.

This fires **at the point of declaring completion**, not afterwards. In the spike, an agent's end-of-task self-assessment revealed that of nine process commitments it had honoured only two — but that reckoning came in the post-mortem, after the work was already declared done. The conformance account moves that reckoning to the moment of completion, where it can still change the outcome.

The conformance account is a generated artefact and is committed with the work it certifies (it goes in the working state summary, the session closure note, or the relevant gate output). It is itself subject to the verification discipline: an agent MUST NOT claim a step is `done` without having actually performed it (`playbook/03_failure_modes.md` Failure Mode 5).

## 6. The honest limit of prompt-only enforcement

None of the mechanisms in this chapter is bulletproof. With no environmental enforcement, the agent ultimately chooses whether to follow the rule, and a sufficiently drifted agent can skip a self-emission step just as it can skip reading a file. What these mechanisms do is make drift **rarer and conspicuous** rather than impossible: a missing stanza, a missing conformance account, or completion language without an account is visible — to the operator, and to the agent's own next self-check.

This is the structural reason the operator remains in the review loop (`playbook/04_boundaries.md` Section 7, the show-before-commit gate). The human reviewer is the backstop the environment does not provide. The prompt-only mechanisms reduce how often the backstop is needed; they do not remove the need for it.

---

## How this chapter is applied

- Every coach `system.md` names this chapter in its always-consult references and states that MUST/SHOULD/MAY are load-bearing.
- Across the playbook and prompts, each instruction's keyword reflects its true force; "guidance" and its synonyms are reserved for genuinely optional material.
- The position stanza (Section 6 of `04_boundaries.md`) and the show-before-commit gate (Section 7) carry binding force explicitly.
- The conformance account is produced wherever an agent can declare work finished — at minimum: requirements-group closure, handoff-package authorisation, post-build Stage 1 closure, and any session or spike closeout.

---

*See also `playbook/04_boundaries.md` Sections 6 and 7 for the position stanza and the show-before-commit gate that carry these conventions; `playbook/03_failure_modes.md` for the failure modes (instruction drift, tool-boundary violation) that these conventions are designed to counter.*

# MUST/SHOULD/MAY classification sweep — audit log

This log records every binding-force reclassification made during the sweep over the playbook chapters and prompt modules not edited in the first round. It implements the classification pass that `playbook/CONVENTIONS.md` (Improvement 0) calls for.

**Classification rubric used:**
- **MUST / MUST NOT** — gates, hard rules, anything whose violation produced (or would produce) a real defect. When genuinely torn between MUST and SHOULD, default to **MUST** (operator direction).
- **SHOULD** — a genuine overridable default (override allowed with recorded reason).
- **MAY** — a genuine option.
- **Left unchanged** — where the existing wording already carries the right force, or where the word ("guidance," "should," "may") is correct as-is (e.g. the Coach advising the human, who genuinely decides; or a word appearing in quoted/explanatory prose rather than an instruction).

**Principle honoured throughout:** the contrast between MUST, SHOULD, and MAY is what makes MUST legible (`CONVENTIONS.md` Section 3). The MUST-bias applies only to genuine MUST-vs-SHOULD ambiguity; it does not promote genuine defaults or options, and it does not touch explanatory prose.

Format per change: `[file] line ~N — OLD → NEW — rationale`.

---

## playbook/02_warm_cold_rhythm.md

- ~134 — "Flag proactively if context load is judged to be high; recommend a session boundary" → "You MUST flag context load proactively when it is judged to be high, and recommend a session boundary to the human team (the decision to break is theirs)" — **split call.** The Coach's own action (flagging) is a MUST; the recommendation to the human stays soft because the human genuinely decides whether to break. Promoting only the half the Coach controls.
- ~140 — "Treat it as a mandatory gate, not a guideline." → same + cite to `CONVENTIONS.md` Section 2 and explicit "every step here is a MUST." — reinforcement; the line was already correct, now anchored to the reserved-word rule.
- ~189 — "the next session should not begin" → "the next session MUST NOT begin" — **promote.** This is the boundary-protection rule; skipping it is the canary F2 / spike failure. Torn-toward-MUST → MUST.
- ~91 — "*What has not been discussed that probably should have been?*" — **left unchanged.** "Should" is inside a quoted reflective question, not an instruction.
- ~174 — "the Module Build Coach provides lightweight guidance but does not enforce" — **left unchanged.** Parallel-working is explicitly the human team's decision; "guidance" is the correct, accurate word here.

## playbook/06_requirements_method.md

- ~232 (Section 8 lead-in) — "The eight formal checks are applied to requirements artefacts before any code build begins." → "The eight formal checks **MUST** be run, in order, before a requirements group is closed — a required pre-close stage, not a post-close recommendation (MB-01 spike RC PI-004)" + added MUST-NOT-close-until-conformance sentence — **promote.** This is the single most important promotion in the sweep: RC PI-004 is the literal "treated as optional" failure. Now explicitly MUST and tied to the conformance account.
- ~80 — "[The condition under which this decision should be revisited.]" — **left unchanged.** Quoted ADR-template field placeholder, not an instruction.
- ~128 — "Ask first: ... recommending a major specification change." — **left unchanged.** Accurately describes an ask-first action.
- ~247, 254, 257 — "should be load-bearing", "should be resolved before", "should be in their final form" — **left unchanged.** These are in the sequencing *rationale* — explanatory text describing why the order is what it is, not gated instructions. Promoting them would be churn that erodes MUST/SHOULD contrast.

## playbook/11_programme_bootstrapping.md

- ~104 — "material for the humans to react to and discuss, not a recommendation" — **left unchanged.** Correctly emphasises the inversion; "recommendation" is being explicitly negated, which is the right force.
- ~170 — "This is a hard rule, not a guideline." — **left unchanged.** Already correctly bound; the reserved-word usage is correct.

## prompts/module_build_coach/onboarding.md

- ~76 — "recommend a scoped pilot task before committing to the full Module Build" — **left unchanged.** The Coach is advising the human team, who decide. Genuine recommendation; correct word.

## prompts/module_build_coach/requirements_orchestration.md

- ~88 ("if a defect ... the integrity check should have caught"), ~135/~143 (MoSCoW "Should/Could Haves"; "each remaining requirement should be load-bearing"), ~151 (sequencing rationale) — **all left unchanged.** Explanatory text and MoSCoW terminology; not gated instructions. (The binding "MUST run the checks" force is now carried by the promoted lead-in in `06_requirements_method.md` Section 8, which this module operationalises.)

## prompts/coding_agent/rules_template.md

- **Left essentially unchanged — already exemplary.** Uses the three-tier Always / Ask-first / Never structure, "Treat a scope constraint expressed in MUST NOT language as a suggestion → Never," "Do not edit," "Never commit a secret ... must be stored as environment variables," "always governs" for the spec hierarchy. The "should"s present (errors *should* be logged with context but not surfaced; ticket ID *should* be derived from filename) are genuine quality defaults with legitimate exceptions — correctly SHOULD, not MUST. Promoting the already-clear imperatives to the MUST keyword would be churn with no legibility gain. This file is the model the others should follow.

## playbook/07_handoff_package.md

- ~208 — "the Coding Agent should not be implementing feature code" (until the five handoff conditions are met) → "MUST NOT" — **promote.** This is a gate (pre-handoff completion); torn-toward-MUST and a real boundary.

## playbook/09_git_and_doctrail.md

- ~90 — "no commit should leave the repository in a worse or ambiguous state" → "a commit MUST NOT leave the repository in a worse or ambiguous state" — **promote** (the enforceable half of the ratchet). The aspirational first clause ("every session should leave the repo in a better state") **left as SHOULD** — it's a genuine aspiration, not a per-commit gate. Split call.

## prompts/programme_coach/onboarding.md

- ~21 — "If you cannot access the named repository, do not look for an alternative." → "you MUST NOT look for an alternative." — **promote.** Failure Mode 1 (nearest-match substitution) is the highest-severity class; the spike showed substitution-class drift. Hard rule.

## playbook/03_failure_modes.md

- **Left unchanged (whole file).** This is a *catalogue* describing failure modes and prevention strategies; the prevention strategies quote the exact binding prompt language to use ("Never claim...", "stop and ask"). It is reference material about how to write binding rules, not itself a set of gated instructions. Promoting its descriptive "should"s would be a category error.

## playbook/10_programme_layer.md, playbook/01_principles.md, playbook/05_vsm_reference.md

- **Left unchanged.** Surveyed; "should"/"must" instances are either MoSCoW terminology, quoted passages, or principle/explanatory prose. `01_principles` already uses "must" appropriately for its few hard claims. `05_vsm_reference` is conceptual reference. No soft-MUST gates found.

## prompts/programme_coach: programme_bootstrapping, programme_initiation, module_build_authorisation, escalation_review, programme_retrospective, retrospective_intake; prompts/module_build_coach/eod_batch

- **Left unchanged.** Surveyed. Modal instances are MoSCoW terminology, quoted reflective questions, genuine quality defaults ("scope should be tight enough"), or imperative step headers that already carry directive force. `programme_bootstrapping` uses imperative stage structure; its one hard rule ("cannot authorise until the Foundation Pack is signed off") is already framed as "a hard rule, not a guideline."

---

## Summary

**Genuine reclassifications: 6 promotions** (plus reserved-word anchoring in two places).

| File | Change | Direction |
|---|---|---|
| 02_warm_cold_rhythm.md | context-load flag → MUST (recommendation-to-human kept soft) | promote (split) |
| 02_warm_cold_rhythm.md | "next session should not begin" → MUST NOT | promote |
| 06_requirements_method.md | formal-checks lead-in → MUST run before close; MUST NOT close until conformance | promote (highest-value; RC PI-004) |
| 07_handoff_package.md | Coding Agent "should not implement" → MUST NOT | promote |
| 09_git_and_doctrail.md | ratchet "no commit should" → MUST NOT (aspiration kept SHOULD) | promote (split) |
| programme_coach/onboarding.md | anti-substitution "do not" → MUST NOT | promote |

**The significant finding:** the playbook was already well-disciplined. Across ~3,400 lines and 21 files, genuine soft-MUST mis-classifications were rare and concentrated. Most "should"/"guidance"/"recommend" instances were already correct — MoSCoW terminology, the Coach genuinely advising the human, quoted/explanatory prose, or legitimate quality defaults. The MUST-bias-on-ambiguity rule was applied, but very few cases were genuinely ambiguous.

This is consistent with the original diagnosis: the spike's "guidance" failure was largely an **in-task interpretation** problem (the agent reading binding rules as advisory under load), not primarily a **source-wording** problem. The source wording needed sharpening in a handful of real places — done here — but the larger fix remains the re-assertion-at-the-moment-of-action mechanisms from Improvement 0 and the position stanza, not the wording pass alone. The wording pass was necessary but, as predicted, modest in yield.

**Reserved-word note:** no instance of "guidance"/"guideline" was found being used for a genuinely required step in the swept files (the one borderline case, `02_warm_cold_rhythm.md` line 140, was already asserting bindingness — "mandatory gate, not a guideline" — and was merely anchored to CONVENTIONS). The reserved-word rule in CONVENTIONS Section 2 is therefore mostly preventative for future authoring rather than corrective of existing text.

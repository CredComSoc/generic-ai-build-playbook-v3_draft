# Spike improvements — file changes manifest

This round implements **Improvement 0** (normative-language standard, cross-cutting) and **Improvements 1, 2, 4, 5** (position stanza; show-before-commit; thin instantiation template; status taxonomy + working-copy declaration). Improvement 3 was dropped at operator direction; its one load-bearing element (the per-MUST conformance account) is relocated into Improvement 0.

All paths below are relative to the repo root. Files are presented as complete replacement copies, in the repo's existing voice and structure.

## New files (2)

| File | Improvement | What it is |
|---|---|---|
| `playbook/CONVENTIONS.md` | 0 | The normative-language standard: MUST/SHOULD/MAY are load-bearing; "guidance" reserved for optional material; binding force re-asserted at the moment of action; per-MUST conformance account at completion; the honest limit of prompt-only enforcement. |
| `templates/coach_instantiation_prompt.md` | 4 | Thin instantiation-prompt template — routes and contextualises, names the governing files, never restates their procedure. |

## Changed files (7)

| File | Improvements | Changes |
|---|---|---|
| `playbook/00_overview.md` | 0, 1, 2 | Added `CONVENTIONS.md` to the chapter map; updated the `04_boundaries.md` chapter-map entry to mention the position stanza, show-before-commit gate, and deferral taxonomy. |
| `playbook/04_boundaries.md` | 1, 2, 5 | New Section 6 (position stanza, self-interrupt, working-copy declaration); new Section 7 (show-before-commit gate, assumption disposition, human-backstop rationale); MB-A12/A13 added to the Always table; MB-N11/N12/N13 added to the Never table; Section 4 (preflight gate) extended with the deferral taxonomy, the local-vs-deployment readiness split, and the preflight-remediation decision pattern. |
| `prompts/module_build_coach/system.md` | 0, 1, 2 | `CONVENTIONS.md` added to always-consult with MUST/SHOULD/MAY note; three new hard rules (11 stanza, 12 show-before-commit, 13 conformance account); four new self-check rows in the failure-mode table. |
| `prompts/module_build_coach/session_boundary.md` | 0, 1 | New Step 0 (emit position stanza, especially on resume; working-copy declaration; re-read-and-quote); CONVENTIONS cite on the existing "mandatory gate, not a guideline" line; stanza + conformance account added to the clean-boundary criteria. |
| `prompts/module_build_coach/produce_handoff_package.md` | 2 | New Step 6a (show the package before committing it; assumption disposition; silence is not acceptance). |
| `prompts/module_build_coach/post_build.md` | 0, 2 | Stage 1 closure strengthened: show evidence in reviewable form before sign-off; conformance account before "build accepted" language. |
| `prompts/programme_coach/system.md` | 0, 1, 2, 4 | `CONVENTIONS.md` added to always-consult; four new hard rules (6 stanza, 7 authorisation→Module-Build separation referencing the instantiation template, 8 show-before-commit, 9 conformance account); three new self-check rows in the failure-mode table. |
| `prompts/requirements_coach/system.md` | 0, 1 | Normative-language note added after "what you are not" (MUST/SHOULD/MAY; formal checks are a MUST-run pre-close stage; conformance account before closure); new "Position Stanza" subsection alongside the existing per-response MODE declaration. Edits match the file's manual hard-wrap width to preserve the verbatim-v5 character of the file. |

## Coverage map — which report findings each change addresses

| Improvement | Report findings subsumed |
|---|---|
| 0 (normative language + conformance) | The in-task "guidance" reading; RC PI-001/004 (premature-completion aspect) |
| 1 (position stanza) | PC PI-01, 02, 03, 09; MBC 3.2, 3.4 (working-copy), 3.12; RC PI-001 |
| 2 (show-before-commit) | MBC 3.1, 3.9, 3.10 |
| 4 (thin instantiation template) | PC PI-04, 05, 07, 10 |
| 5 (status taxonomy + working-copy) | PC PI-06, 08; MBC 3.4, 3.5; PC PI-02/07 (preflight remediation) |

## Deliberately not implemented this round

- **MBC 3.3** (draft-vs-promoted spec authority) — fell out of scope with the dropped Improvement 3; can be settled with one sentence in `playbook/09_git_and_doctrail.md` if it recurs.
- **Per-ticket negative-scope paragraph** (MBC 3.7) — covered by a scope-inference rule rather than per-ticket ceremony; the existing gate already caught the logout-route defect.
- **Reviewer-artefact-location policy** (MBC 3.11), **two-stage planning bundle** (MBC 3.6) — low-frequency; subsumed by Improvements 1 and 2 or settleable in one sentence.

## Notes for integration

- The new chapter is `CONVENTIONS.md` (no number prefix), placed conceptually between `00_overview.md` and `01_principles.md`. If you prefer a numbered slot, `00a_conventions.md` or renumbering is trivial — but the unnumbered name signals its cross-cutting status, which matches its role.
- The MUST/SHOULD/MAY classification *pass* over the rest of the playbook and prompts (changing existing "should"/"guidance" wording to reflect true force) is the larger, more mechanical follow-on that Improvement 0 implies. It is **not** included here — this round establishes the standard and wires it into the load-bearing files; the full sweep is a separate, scoped task.
- Cross-references in all edited files have been checked: every referenced path resolves against the repo plus the two new files.

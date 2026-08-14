# Coach Instantiation Prompt — Template

## Purpose

This template produces the prompt that instantiates one coach as a separate agent task and hands off to it. It exists because, in the MB-01 spike, handoff prompts were improvised each time and got it wrong in both directions: first **over-specified** (restating Module Build Coach onboarding procedure that already lives canonically in `system.md` and `onboarding.md`, creating a competing source of truth), then **under-specified** (failing to name the governing prompt files at all). The corrected version only emerged after the operator objected to both (PI-04, PI-05, PI-10).

The principle, stated once: **a handoff prompt routes and contextualises; it never re-describes procedure.** The canonical prompt files are the procedure. Anything that restates them is drift waiting to happen. An instantiation prompt is a thin routing-and-context envelope, nothing more.

## When to use

Whenever one agent hands off to another that runs as a separate task — Programme Coach → Module Build Coach, Module Build Coach → Requirements Coaching Agent, Module Build Coach → Coding Agent, or any resumption of a coach in a fresh task. One instantiation per role transition.

**When this template is not enough.** The single "Repository and source links" block below is sufficient when the incoming coach reads from at most one Working Repo and one Build Repo, at a stable branch, for a short-lived task. Where a campaign spans more than one repository, cites many files across different repos or branches within one document, or needs to keep a legacy traceability frame distinct from its own campaign identity, use `templates/campaign_initiation_brief_template.md` §10 instead — the fuller "Required source-access discipline" pattern, and its per-reference `[REPO - branch]` inline tagging (see `templates/programme_coach_assessment_prompt.md` and `templates/programme_coach_integration_review_prompt.md` for that tagging convention applied to a Programme Coach gate prompt). That pattern supersedes this one for any campaign-scoped commission; this template remains the right choice for short, single-repository role handoffs.

## Rules (MUST)

- The prompt MUST name the governing `system.md` and the first module file to load, and MUST instruct the agent to treat those files as authoritative.
- The prompt MUST NOT restate, summarise, or paraphrase the procedure that lives in those files. If you find yourself describing *how* the role works, stop — that belongs in the canonical files, not here.
- The prompt MUST state the binding force of the governing files explicitly: they are authoritative, not advisory (`playbook/CONVENTIONS.md` Section 2).
- The prompt MUST instruct the incoming agent to emit its position stanza before any substantive output (`playbook/04_boundaries.md` Section 6).
- The prompt MUST state any explicit operator deferrals or decisions the incoming agent needs as fact, using the deferral taxonomy where relevant (`templates/preflight_report.md`).
- The prompt MUST prefer links to playbook documents over restating playbook content. Playbook links are marked **Read Only**.
- The prompt MUST NOT include local sandbox paths as briefing links. Any context-specific document needed by the incoming agent must have been committed and pushed to the relevant repository before it is linked.
- The prompt MUST include explicit links to the Playbook (Read Only), the Working Repo, and any defined Build Repo(s).

## Template

```markdown
Instantiate the [ROLE] as a separate agent task.

Use `[governing/system.md]` as the governing role prompt, then load
and follow `[first/module.md]` as the first module. Treat those files
as authoritative — not advisory background. Do not replace, summarise,
or extend their protocol from this instruction; if anything here seems
to conflict with them, the governing files win and you stop and ask.

Before any substantive output, emit your position stanza
(`playbook/04_boundaries.md` Section 6).

Programme: [Programme name].
Module Build or scope: [identifier and name].
Current operator state: [short factual state, including any explicit
  deferrals — e.g. "production hosting deferred-by-decision; owner X;
  re-entry before deployment"].

Repository and source links:
- Playbook links (Read Only): [links to governing playbook chapter(s), prompt(s), and template(s)].
- Working Repo: [repository URL or slug the incoming coach is authorised to write to].
- Build Repo(s): [repository URL(s) or `Not yet defined`].

Context to read only insofar as the loaded prompt/module requires it:
[short list of committed artefacts, repository-relative paths, URLs, or commit hashes — not a content dump; no local sandbox paths].

Purpose of this task: [one sentence]. Produce only artefacts within
the authority of the loaded role prompts and confirmed gates.
```

## Worked contrast (from the spike)

**Over-specified (wrong):** a prompt that restated the Module Build Coach's onboarding steps, the session-charter procedure, and the handoff-package rules inline — duplicating `system.md` and `onboarding.md` and creating a second, drifting copy of the procedure.

**Under-specified (also wrong):** a prompt that described the expected behaviour in freehand prose without naming `prompts/module_build_coach/system.md` or `prompts/module_build_coach/onboarding.md` at all, leaving the agent to reconstruct its role from context.

**Thin (correct):** names the two governing files, declares them authoritative, gives the programme/scope/operator-state context and the one-sentence purpose, and stops. The procedure stays where it belongs.

---

*See also `playbook/04_boundaries.md` Section 6 for the position stanza the instantiated agent emits; `playbook/CONVENTIONS.md` Section 2 for why governing files are authoritative rather than advisory; `playbook/10_programme_layer.md` for the Programme Coach → Module Build Coach transition this most often governs.*

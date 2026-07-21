# Field report — empty-state sheet rework (cheap-tier execution #2, checklist-authored)

**Prompt:** the UI-assembly handoff prompt (a personal side-project).
**Executor:** Opus 4.8 (1M). **Strong tier:** Fable, used once, as the closing
auditor only. **Outcome:** the merged PR, `** TEST SUCCEEDED **` (unit 49→55, both
named UI tests), both screenshots matched the answer key, closing audit
returned **SHIPPED-AS-SPECIFIED**.

## Why this run matters to the skill

It is the first prompt **authored via this skill's checklist** (the one whose
authoring drove the 1.1.0 additions) to be run on a cheap tier — the exact
gap the Evidence-status section flagged as "still unobserved" (the n=1
research run used a pre-checklist prompt). It is a different *shape*
of task from n=1: small, deterministic iOS-UI assembly, not open-ended
research.

## What happened, against the 8 parts

- **No fork fired. None.** F0 (pointers) verified clean; F1 (`searchOptions`
  visibility) compiled first try; F2 (chip wrap) — chips fit, no wrap needed;
  F3 (fifth string) — copy stayed closed to the four; F4 (files outside the
  list) — did not occur. This is the **clean assembly-shaped downshift** the
  n=1 research run couldn't demonstrate (there the synthesis fork fired twice
  and a measurement bug was caught off-fork). Contrast is the point: fork
  pressure scales with how open-ended the task is, not with the skill.
- **Pre-registered expectations (part 3) were again the load-bearing
  mechanism.** "49→~55 tests" and the literal answer-key strings
  ("exact label A", "exact label B", the family→CTA mapping, "NO Try again on
  empty-state") let the executor confirm correctness by *recognition*, with zero
  judgment. The baseline count came back exactly 49; the run landed exactly
  55. This matches n=1's headline that part 3 carries the most weight.
- **The anti-fork list did real work.** The one genuine implementation choice
  — the sheet needed a runtime value to gate a conditional chip
  (matrix note ²), so a `distanceParam` param was added to `EmptyStateSheet` — was
  correctly **not** escalated: it touched only files already in the allowed
  list and is Swift plumbing, both explicitly on the "do NOT consult for"
  list. A less disciplined executor would have burned a fork here. The
  catch-all ("anything not covered: stop") did not trip because the matrix
  requirement *did* cover it; only the HOW was open, and HOW-plumbing is
  anti-fork by construction.
- **Part 8 (closing audit) earned its keep.** One bounded Fable call,
  fed the PR report (not the transcript), independently re-derived matrix
  fidelity from file:line and eyeballed both screenshots. It confirmed the
  ship and surfaced 3 cosmetic nits (a now-misleading test name kept only
  because §8's done-command names it; presence-only UI asserts backed by a
  structural switch; `Int(distance)` truncation safe while the ladder is
  whole-number). None blocking — but the audit is the reason we can say
  "SHIPPED" rather than "I believe it shipped".

## What this adds to the evidence base

- **A checklist-authored prompt is executable cheap end-to-end with no
  escalation** when the task is genuinely assembly-shaped. The "3–5 forks
  or don't downshift" heuristic held from below: this prompt had 5 authored
  forks and 0 fired, and the run was still clean — i.e. authored-fork *count*
  is an upper bound on expected escalation, not a prediction of it.
- **The two runs now bracket the space:** n=1 (research, forks + off-fork
  measurement catch) and n=2 (UI assembly, zero forks, clean audit). Both
  agree part 3 > part 7 in day-to-day weight; part 7's value is as a floor
  against the *unknown* fork, which n=2 simply never hit.
- **Open still:** the named *product*-forks firing on a checklist-authored
  prompt (n=2 saw none fire); thresholds remain asserted.

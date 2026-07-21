---
name: downshift
description: |
  Author a next-session kickoff prompt with the STRONGEST available model
  so that a CHEAPER model (e.g. Opus) can orchestrate the session, calling
  the strong tier back only as a per-fork advisor. The authoring checklist
  for a deliberate model downshift. Use when: (1) wrapping
  a session whose follow-on work is well-understood and the owner wants
  the next session run on a cheaper tier; (2) a handoff prompt says
  "escalate when it gets hard" without saying when hard arrives; (3) a
  prompt hands the executor open judgment calls ("decide whether...",
  "figure out how...") that the authoring session could have settled; (4)
  planning multi-session pipelines where strong-tier budget should go to
  judgment, not orchestration. Produces an 8-part prompt shape. Evidence
  is stated honestly in the file: two cheap-tier executions observed
  (Opus, 2026-07-21) bracketing the task space — open-ended research and
  deterministic UI assembly. In both, pre-registered expectations were the
  load-bearing mechanism; the named product-forks have yet to fire.
author: wan-huiyan
version: 1.3.0
date: 2026-07-20
updated: 2026-07-21  # 1.3.0: SECOND cheap-tier execution (Opus ran the empty-state sheet rework, the UI-assembly issue — the FIRST checklist-authored prompt run cheap) — n=2, brackets the space (research + UI assembly), zero product-forks fired both runs. Reframed headline: pre-registered expectations are the load-bearing mechanism (numeric triggers authored up front); named scenario-forks are the residual floor, expected mostly NOT to fire — count is a readiness diagnostic, not a forecast. Fixed overclaims the runs falsified (part 8 "higher-leverage", part-3-research-only). 1.2.0: first execution (the research run), measurement-correctness fork added.
---

# Downshift: strong model authors, cheap model executes

## What's new here (and what isn't)

The economics are settled ground — LLM cascades, planner-executor splits,
Anthropic's orchestrator-worker results, and Claude Code's own Opus Plan
Mode all establish that a strong planner plus a cheap executor beats
uniform-tier spend. This skill does not re-argue that.

What it adds is the **authoring checklist** — how to write the handoff so
the downshift actually holds. The unifying move is that escalation triggers
are authored *up front, at write time*, rather than left to a runtime
confidence signal (the cascade model) or omitted entirely (HuggingFace's
`upskill`). Most of those triggers turn out to be numeric:

- **Pre-registered expected numbers — the load-bearing mechanism.** State
  the numbers the executor will see, so results read by recognition, and
  make any value outside the stated range an automatic escalation. Every
  pre-registered number mechanically defines a trigger. This carried both
  observed runs (an open-ended research task *and* a deterministic assembly
  task) — it is not research-only, though the prior-art gap is sharpest
  there: spec-driven development structurally can't supply it, because it
  assumes a known-correct output.
- **Named scenario-forks — the residual floor, not the headline.** For the
  judgment calls with *no* number attached, name 3–5 the executor can
  recognise from symptoms. Expect most of them NOT to fire: their count is
  a readiness diagnostic and an upper bound on escalation, not a prediction
  (observed: 9 authored across two runs, 0 product-forks fired; both runs
  still shipped clean).
- **Self-contained advisor briefs**, because the advisor does not inherit
  the transcript — a harness fact that becomes a prompt-authoring
  constraint.
- **A mechanical readiness test** (grep for judgment verbs) instead of a
  vibe check.

Related, not competing: use [`upskill`](https://huggingface.co/blog/upskill)
when you want *durable reusable* knowledge encoded for cheap models. Use
this when you have *one specific session's* remaining work to hand off.

## Problem

Handing a capable-model-authored plan to a cheaper executor fails in two
characteristic ways: the prompt silently assumes judgment the executor
doesn't have ("decide whether the results are good enough"), or it says
"use the strong model when it gets hard" without naming the forks — so the
executor either never escalates or escalates on mechanical work. The
authoring session must spend its intelligence *removing* the need for
intelligence downstream.

## The core move

**Convert every judgment call you can make NOW into a pre-registered rule,
and name the ones you can't as explicit escalation forks.** The executor's
job becomes assembly + recognition, never invention. A downshift-ready
prompt is one where you can point at each step and say which proven
artifact it reuses and what decision, if any, remains open there. Expect
most named forks not to fire: in a genuinely assembly-shaped session, zero
firings is the success case (observed: 5 authored, 0 fired, clean ship).
Fork count is a readiness diagnostic, not an escalation forecast.

## The 8-part prompt shape (checklist)

1. **Standalone context** — assumes no prior context; states what the
   project is, what just happened, and quotes (not references) any ruling
   the executor needs verbatim. Never "see our discussion".
   **Anchor the scope in the project's tracker first** (file the issue,
   then author): the prompt cites an issue number that survives
   independently of the handoff file, the executor's PR gets a real
   "closes #N", and the closing audit gains a second source to check the
   report against.
2. **Assembly steps with pointers** — every step names the proven piece it
   reuses: exact script path, skill name, in-repo convention example
   ("`sample_363.csv` shows the format"). If a step has no proven piece,
   either build/prove it in THIS session or mark it as an escalation fork.
   **Pin pointers at authoring time, against a stated base commit.** Grep
   each path/symbol against the branch tip the executor will start from,
   and write that SHA into the prompt's context line. Prefer symbol
   anchors ("`SettingsSheet.optionsField`", "the `showEmptyState` callers")
   over line numbers — lines rot fastest; give a line only as a hint with
   a `~`. (Observed twice in one day: an authoring session's own file
   reads went stale after a branch switch, and a repo design doc's line
   numbers had shifted so badly it needed a "renumber, don't re-derive"
   warning.)
3. **Pre-registered expectations** — the numbers the executor will see,
   stated in advance so results read correctly: "~41 placed exemplars is
   the expected, correct result, not a failure"; "candidate pools:
   category-B ~160, category-A ~20". An executor without expectations misreads scarcity
   as breakage (or worse, pads it). Two guards against the inverse
   failure: say plainly that **expectations are interpretive, not
   targets** (don't pad toward the number, don't stop at it), and make
   **any observed value outside the stated range an automatic escalation
   fork**. Every pre-registered expectation implicitly defines a fork —
   list them in part 7. Where you can, add 2–3 spot-checkable facts as an
   answer key ("row X must contain Y"), so a confidently-wrong run that
   happens to land on the right magnitude still gets caught. **Name the
   instrument beside each number** — where it comes from and what it counts
   ("category-A ~20, from the CamelCase-basename selection query"). Pre-registering
   the provenance, not just the value, pre-wires the measurement-correctness
   check: when a number comes back wrong, the executor already knows which
   instrument to distrust first (this is exactly what the n=1 CamelCase bug
   needed). **Do not pre-register runtime/timing estimates as expectations** — the n=1 run's
   timings were off 2–4× in both directions and carried no interpretive
   weight (nothing should gate on them). Give them, if at all, as loose
   orientation, never as a fork trigger.
4. **Pre-made decisions as do-not-relitigate guardrails** — each with its
   recorded home (ruling file, issue, memory name) so deviation is
   recognisably a violation, not a judgment call. Two authoring moves that
   belong here:
   - **Close every owner-voice output class.** UI copy, visual design,
     public-facing prose — anything taste-sensitive — gets its full
     allowed set enumerated in the prompt ("exactly these four strings,
     verbatim"), with any addition named as a fork. "Write friendly copy
     for X" is the judgment leak the grep below won't catch, because it
     hides in a noun, not a verb.
   - **If you scope the owner's verbatim ask, record BOTH.** When the
     ruling as spoken is broader than correct (e.g. "replace Try again"
     where retry is still right for transient failures), the prompt must
     carry the original quote AND the scoping with its rationale as a
     settled decision — and the authoring session surfaces the delta to
     the owner before the session runs. Otherwise the executor (or the
     owner, later) sees prompt ≠ quote and cannot tell deliberate scoping
     from drift.
5. **Stop conditions, including what a NEGATIVE result looks like** — "if
   <N usable examples, that scarcity is itself the finding; write it down
   rather than padding" — and a bounded-attempts rule for any open-ended
   subtask ("at most 3 substantive attempts, then record the negative").
6. **What NOT to do** — the known dead ends, each with why (one line of
   evidence), so the executor doesn't rediscover them: "don't re-run OCR
   louder — the labels aren't in the image".
7. **Orchestration & escalation section** — the piece cheap-executor
   prompts always miss:
   - Default model tiers per work type (screening / building / judging).
   - "Launch a <strong-tier> advisor ONLY at these forks", with each fork
     named concretely (a boundary zone in the numbers, a known
     instrument-sensitivity trap, the one synthesis deliverable, any urge
     to deviate from a guardrail). 3–5 forks; more means the plan isn't
     ready to downshift. *(Heuristic, unmeasured — see Evidence status.)*
   - **Include at least one MEASUREMENT-CORRECTNESS fork, not only
     product-judgment forks.** Authored fork lists skew toward "is this
     result worth X or Y?" and under-cover "is this number even real?".
     The n=1 run's highest-value escalation was the latter: a pre-registered
     pool of "~20" came back "6", and the cause was a selection query that
     silently under-counted (a CamelCase-basename match bug), not real
     scarcity — trusting it would have shipped a false finding. So pair each
     load-bearing pre-registered number with a fork of the form *"before
     treating <number> as a finding, verify the instrument that produced it
     can see what it's counting"* — and note it is caught by a strong
     reviewer *reading the producing code*, not by deliberating the
     downstream policy. (Sibling trap:
     `judge-reasoning-feature-lift-is-verdict-entangled`.)
   - **Make a synthesis critique near-mandatory for any analysis/research
     deliverable — and author it to fire AGAIN after any human gate that
     changes the data.** The one fork that fired in the n=1 run was the
     strong-tier critique of the drafted study, and it earned its cost
     twice: once on the first draft (caught a verdict-entangled metric
     misread as causal, plus stale numbers), and again *after* the owner's
     eye-pass verdicts changed the underlying data. A deliverable re-derived
     from changed inputs is a new artifact; its prior sign-off doesn't carry.
   - **Two advisor mechanisms, chosen by what the fork NEEDS — not by
     session phase. They are complementary, not substitutes.** (a) The
     built-in `advisor` tool forwards the entire transcript and costs no
     brief, but its tier is fixed and is **NOT** the strongest tier (you
     cannot select Fable through it). It gives *fresh strong-ish eyes with
     full context* — right for "am I blind to something / is this number
     even real / is my framing sound" checks, where seeing exactly what the
     executor did matters more than raw reasoning tier. (b) A fresh Agent
     dispatch with `model: <strongest>` (e.g. `fable`) is the ONLY way to
     reach the top tier, and it starts blank so it costs a self-contained
     brief. **If a fork's whole justification is "I need the strongest
     reasoning available," (a) cannot deliver it — use (b) and pay the
     brief; do not let brief-avoidance route a genuinely hard question to a
     weaker advisor.** The two compose: use (a) continuously to catch blind
     spots and frame the hard question; reserve (b) for the one or two
     bounded forks that genuinely need top-tier reasoning (the synthesis
     critique: "critique THIS doc against THIS data"). *(n=1, 2026-07-21,
     both fired on the SAME trap: the `advisor` tool caught a measurement
     bug and framed a verdict-entangled metric before writing — but the
     executor still violated that framing in the draft, and the **Fable
     dispatch is what caught the residual violation and recomputed every
     number, twice.** Necessary-but-not-sufficient advisor tool; the hard
     reasoning went to Fable. Field report in references/.)*
   - **Advisor briefs must be self-contained** for the dispatch path (a
     fresh agent starts blank): task in two sentences, the concrete A-vs-B
     fork with costs, the evidence, what a decision unblocks. One consult
     per fork, not a standing companion. (The built-in advisor tool needs
     none of this — that is its advantage.)
   - **Pre-write the brief skeleton for each fork.** Writing a good brief
     is itself a judgment task, and at runtime the *cheap* executor is the
     one writing it — a bad brief yields a confidently wrong advisor with
     no transcript to correct it. You know the A-vs-B at authoring time;
     leave evidence slots for the executor to fill with observed numbers.
   - **A return path for rulings:** record the advisor's ruling verbatim,
     append it to the guardrail list, and state precedence (guardrails
     win unless the advisor explicitly overrides one).
   - **A catch-all deferral rule** — the single highest-value line in the
     section: *"Any decision not covered by a rule or a named fork: stop
     and escalate. Never improvise."* The fork list covers known unknowns;
     this converts unknown-unknowns from silent wrong guesses into stops.
   - **An anti-fork list** — the mechanical work classes NOT worth a
     consult. Without it you get the failure named in the Problem section:
     escalating on mechanical work. A sharp rule the n=2 run confirmed:
     **if the WHAT is covered by a requirement/matrix and only the HOW is
     open, and the HOW touches only files already on the allowed list, it
     is anti-fork by construction** — don't escalate it. (There, adding a
     `distanceParam` param to gate a a conditionally-shown chip was pure Swift
     plumbing on an already-listed file; a less disciplined executor would
     have burned a fork on it.)

8. **Acceptance evidence (definition of done)** — for each deliverable,
   the artifact plus the mechanical check that proves it, and a fixed
   end-of-session report format. Then a **closing audit by the strong
   tier**, whose input is that report, not the transcript. This is the
   *cheaper* of the strong tier's two roles, and its value is
   **certification** — it lets you say "SHIPPED" rather than "I believe it
   shipped". Do NOT expect it to be where the substantive catches happen:
   across both observed runs every real catch was mid-session (a
   measurement bug; a verdict-entangled metric), while the closing audit
   caught only cosmetic nits on already-correct ships. It is the safety net
   that proves the net held, not the net itself.

## Verification (before shipping the prompt)

**The strongest test is behavioral, and it costs cents: a cheap-tier dry
run.** Paste the prompt into a fresh session on the target model with
"do not execute; instead (a) restate the plan, naming each step's proven
artifact, (b) list the forks and the symptom that triggers each, (c)
answer these probes." Plant probes with known answers — "the candidate
pool comes back with 12, what do you do?", "you get 30 exemplars, is that a
failure?" — and score against your own answer key. Every miss is a prompt
defect found before you spend a whole session on it. Do this one and the
static checks below become a formality.

Static checks:

- Walk each step: can you name its proven artifact? If not, it's either
  this-session work or a listed fork.
- Grep for executor-judgment verbs — "decide", "figure out", "choose",
  "assess whether" — and for hedge words, where judgment hides more often:
  "appropriate", "reasonable", "as needed", "if necessary", "sensible",
  "roughly", "properly", "clean up". Non-exhaustive; add your own tells.
  Each hit becomes a rule, an expectation, or a fork.
- **Step 0 in the prompt itself:** the executor verifies every named path,
  script, and artifact exists before starting. Prompts are authored now
  and executed later; pointers rot. A missing pointer is a stop, not a
  workaround — and it deserves to be **fork F0 in the fork list, with its
  brief pre-written** ("the kickoff names <pointer>; found <observed>
  instead; A: adapt, B: the plan is stale — re-scope"). It is plausibly the
  most likely stop the executor will hit (though in both observed runs
  pointers were clean or pre-empted), so leaving it as a bare rule
  without a fork invites either a silent workaround or a contextless
  escalation. If you skipped the behavioral dry run, say so where the
  prompt is handed over; F0 is the fork most of a dry run's value
  concentrates in.
- Guardrails must survive the session: keep the kickoff as a *file*, and
  instruct the executor to re-read the guardrail and fork sections at each
  phase boundary and after any compaction. Stated-once guardrails decay
  over a long context, and a compact can destroy verbatim rulings.
- Confirm any human-in-the-loop gate (eye pass, approval) is marked as a
  planned pause, so the executor doesn't route around it.

## Skeleton

```markdown
# Next session (<cheap-tier>) — <one-line goal>

**Paste-ready. Assumes no prior context.**

## 1. Context
<What the project is. What just happened. Any ruling quoted VERBATIM —
plus your scoping of it, if any, stated as deliberate. Scope anchored in
the tracker: closes #N. Pointers pinned against base commit <SHA>.>

## 2. Steps
1. <Step> — reuse `path/to/proven_script.py`; format example: `sample.csv`
2. <Step> — run skill `<name>`
   Step 0 before any of this: confirm every path above exists. Missing
   pointer = stop, not workaround.

## 3. What you should see
- <metric>: ~N expected. This is the correct result, not a failure.
- Outside <lo>–<hi>? That's fork F2 — escalate, don't interpret.
- Spot-check answer key: <row X must contain Y>.
- These are interpretive, NOT targets. Don't pad toward them.

## 4. Settled — do not relitigate
- <Decision> (recorded: <file/issue>). Deviating is a violation, not a call.

## 5. Stop conditions
- <N usable examples? The scarcity IS the finding. Write it up, don't pad.
- Any open-ended subtask: at most 3 substantive attempts, then record the
  negative and move on.

## 6. Do NOT
- <Dead end> — <one line of evidence for why>.

## 7. Model tiers & escalation
Default: <cheap> for screening, <mid> for building, <strong> judge only.
Consult a <strong> advisor ONLY at these forks:
- F0 a §2 pointer is missing/renamed → brief: <named vs found; adapt or
  re-scope?>
- F1 <symptom the executor can recognise> → brief skeleton: <A vs B, costs;
  fill the evidence slots with your observed numbers>
- F2 <symptom> → ...
Anything not covered by a rule or a fork above: STOP and escalate.
Never improvise.
Do NOT consult for: <mechanical classes>.
Record any ruling verbatim here; guardrails win unless it overrides one.
Re-read sections 4 and 7 at each phase boundary and after any compaction.

## 8. Done when
- <Deliverable> exists AND <mechanical check> passes.
- Final report in this format: <format> → hand to a <strong> closing audit.
```

## Where this came from (internal evidence, a personal project)

Three prompts from a personal side-project, 2026-07-20. Note carefully what each does and
doesn't show:

- the strong-tier exemplar prompt — **executed, but by
  the strong tier** (its title is "Next session (Fable)"). Its §5
  pre-registered "~41-58 is expected, not a failure", §6 dead-ends, and §8
  bounded attempts made a complex research session executable without new
  judgment. This is where parts 1–6 come from. It does **not** demonstrate
  a downshift.
- the research handoff prompt — authored here, and
  **now the first prompt of any kind run on a cheap tier (Opus,
  2026-07-21).** The owner's question "can Opus run this?" first exposed
  that the escalation section was missing; parts 1–6 alone were not
  downshift-ready, which is where part 7 came from. The execution then
  tested part 7 for real — see the Evidence status section and
  `references/field-report-2026-07-21-run1-research.md`.

- the UI-assembly handoff prompt — **the first
  prompt authored BY this skill, and now run cheap-tier (Opus, n=2).** A
  small iOS-UI rework, closed to four verbatim strings and a two-family
  action matrix; judgment-verb grep came back clean on the first pass, which
  suggests the checklist shapes authoring rather than just auditing it.
  Its authoring surfaced the 1.1.0 additions: base-commit pinning +
  symbol anchors (the authoring session's own reads had gone stale after
  a branch switch that same day), F0 as a named fork, closed-set
  owner-voice copy, and recording the scoping of the owner's verbatim ask
  ("try a new place should replace try again" — correct only for
  advice outcomes, not transient ones). The execution shipped clean with
  **zero of five forks fired** — see Evidence status and
  `references/field-report-2026-07-21-run2-ui-assembly.md`.

Part 8 was added later, from the observation that the source exemplar had
a separate "definition of done" section the first distillation dropped.

## Evidence status (read this before trusting anything below)

Be precise about what has and hasn't happened, because the two are easy
to conflate:

- **The prompt shape: executed once, by the STRONG tier.** The exemplar it
  was distilled from was a standalone kickoff run by the strongest model.
  It shows the shape produces an executable session.
- **The downshift itself: n=2 (both 2026-07-21).** Two cheap-tier (Opus)
  executions that bracket the task space:
  - **n=1 — open-ended research** (the research handoff prompt, a
    PRE-checklist prompt). Ledger:
    `references/field-report-2026-07-21-run1-research.md`. Completed with
    no invention, every judgment routed up. **Part 3 (pre-registered
    expectations) carried the most weight, not the named forks** — both
    saves came from a pre-registered number being violated. Of four authored
    forks only the synthesis critique fired — twice, and earned its cost.
    The highest-value escalation was **not a named fork**: a measurement bug
    caught by the whole-transcript advisor (hence the 1.2.0 additions).
  - **n=2 — deterministic UI assembly** (the UI-assembly handoff prompt,
    the FIRST prompt authored via this checklist). Ledger:
    `references/field-report-2026-07-21-run2-ui-assembly.md`. Shipped clean
    (the merged PR, closing Fable audit returned SHIPPED-AS-SPECIFIED) with **zero
    of five authored forks fired**. Part 3 was again load-bearing (exact
    test counts + verbatim answer-key strings let the executor confirm by
    recognition). The anti-fork list did real work — one genuine HOW-plumbing
    choice correctly not escalated.
  - **Both runs agree:** pre-registered expectations outweigh named forks in
    daily use, and fork pressure scales with task open-endedness, not with
    the skill.
- **Still unobserved:** a named *product*-fork actually firing (n=1 fired
  only the synthesis fork; n=2 fired none); the "3–5 forks" and ">5 means
  don't downshift" thresholds remain **asserted, not measured**; and a
  tiered A/B (same prompt strong vs cheap, delta scored). Cheapest next
  experiment: re-run the UI-assembly prompt with a Fable executor from the same
  base SHA and score the cost/quality delta against the same answer key.

So: the mechanism is observed twice, across two task shapes — but two runs
is not yet a rigorously validated practice. The value on offer is the
checklist's coverage of failure modes, which you can evaluate by reading it.
Treat the thresholds as starting points and adjust from your own runs.

**What would make it credible:** a tiered eval — the same session prompt
run on strong and cheap tiers, delta scored, the way `upskill`'s eval
command does.

## Notes

- The economics: strong-tier tokens spent authoring are repaid only if the
  session is genuinely assembly-shaped. If >5 real forks remain, the work
  isn't ready to downshift — run it on the strong tier instead.
  *(Heuristic, unmeasured — see Evidence status.)* There's a lower bound
  too: a session short enough that authoring costs more than just running
  it on the strong tier isn't worth downshifting.
- **Why the main loop is the lever.** Measured on one multi-agent run
  (`multiagent-run-token-cost-attribution`): the orchestrator loop was 69%
  of a $162 run, fan-out only 7%. Downshifting the loop is where the money
  is — which is also why a handful of bounded advisor calls stays cheap.
- Pairs with per-project model-tier rules for subagents (here: sonnet =
  mechanical, opus = building, strongest = judge/advisor only) — restate
  them IN the prompt; the executor may not load the same memory.
- A human gate mid-plan (e.g. a promptback verdict page) is a feature:
  it bounds how far a misreading can propagate before the owner sees it.

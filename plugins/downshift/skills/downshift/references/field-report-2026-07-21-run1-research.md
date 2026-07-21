# Field report — first cheap-tier execution of a downshift prompt

**Date:** 2026-07-21
**Prompt executed:** the research handoff prompt (the side-project)
**Executor:** Opus 4.8, ultracode mode. **Advisor tier used:** Fable 5 (Agent
dispatch) + the built-in whole-transcript `advisor` tool.
**Result:** session completed end to end (the merged PR, 189 packaged contours,
study doc, owner eye pass). No user clarification needed to proceed; the only
human interaction was the intended eye-pass gate.

This is the skill's **first observed cheap-tier execution** (the evidence
ledger had it at n=0 and named the UI-assembly session as the scheduled first run —
this run beat it there, on a different prompt). Everything below is n=1; read
it as one data point, not a calibration.

Note the prompt was **not authored via this skill's checklist** — it predates
1.1.0 and is the exemplar the skill cites as "where part 7 comes from." So this
tests the *shape*, not the authoring workflow.

## What the prompt's four named forks actually did

| Fork (as authored) | Fired? | What happened |
|---|---|---|
| F1 category-A/B scarcity boundary (~5–9 "awkward zone": record vs widen) | **No — mis-targeted** | The initial category-A count of 6 was a **selection bug**, not real scarcity. The awkward-zone judgment the fork anticipated never arose. |
| F2 blind-panel monoculture ("abstract shape" collapse) | **No — pre-empted** | A small pilot (per a referenced project vision-panel skill) confirmed no collapse before the full run. The pointer in the prompt did the work. |
| F3 distinctive-feature synthesis — draft, then Fable-critique | **Yes — twice, highest value** | Fable caught real overreach on the drafted study (verdict-entangled `lift` misread as causal, a feature overclaim, stale numbers), and **again** after the owner's verdicts changed the data. |
| F4 deviate from a standing ruling | No | Never arose. |

## The single most important finding: the near-miss was a *measurement* bug, and the fork list didn't cover its class

The prompt's pre-registered pool sizes (part 3) said "category-A ~20." The first
selection returned **6**. That mismatch is what triggered escalation — I called
the built-in `advisor` tool before any expensive work, and it diagnosed the
cause: the selection query lowercased the `<Prefix><Category>.jpg` basename before
matching, destroying the CamelCase boundary (`CityCategory` → `citycategory`, no word
boundary before `category`). Most basenames are CamelCase. Fixing it moved
category-A 6→15, category-B 17→30. **The "scarcity" was an instrument artifact**, and had
I trusted it I'd have written down a false product finding.

The fork the prompt *named* (F1) was a **product-judgment** fork ("is this
scarcity worth recording or widening?"). The risk that actually materialised
was a **measurement-correctness** bug ("is this count even real?") — caught not
by deliberating scarcity policy but by a strong reviewer reading the query. The
same class recurred: 125 image-download "failures" were my own concurrent-fetch
throttling, not link rot — caught because part 3 pre-registered "prior-issue link rot =
0 across the corpus", so the number was distrusted on sight.

**Lesson for the checklist:** fork authoring skews toward product/policy
judgments and under-covers measurement-correctness. Add a fork template of the
form *"before treating <number> as a finding, verify the instrument that
produced it can see what it's counting."* (Same family as the sibling skill
`judge-reasoning-feature-lift-is-verdict-entangled`: distrust a number that can
co-vary with a bug.)

## What was validated

- **Part 3 (pre-registered expectations) was the MVP.** Both saves this session
  came from a pre-registered number being violated (category-A 6 vs ~20 → CamelCase
  bug; 125 fails vs 0-across-the-corpus → throttling). This is the strongest evidence *for*
  the skill, and it is part 3, not the named-fork mechanism, that delivered it.
- **Part 7 tier defaults held exactly:** sonnet screening (verified
  `claude-sonnet-5` in the run transcripts), opus assembly, Fable advisor.
- **Pointers pre-empted forks.** The project vision-panel skill
  pointer (part 2) carried the pilot-first discipline *and* the self-write
  backfill recipe, so the monoculture fork and the "22 agents returned done
  without writing + 3 wrote crops" failures were handled from the pointer, no
  consult.
- **The human gate (part 8) worked as designed** — the owner eye pass bounded
  how far any misread could propagate; the executor did not route around it.
- **Guardrails never relitigated:** an earlier banned-item ruling, a data-source precedence rule, curation policy.

## What the skill is missing (n=1 proposals)

1. **Document the built-in `advisor` tool as a SECOND, complementary
   escalation mechanism — not a substitute for the Fable dispatch.** The
   skill only describes launching a self-contained Fable *Agent dispatch* and
   flags its own biggest risk: "at runtime the cheap executor writes the
   brief — a bad brief yields a confidently wrong advisor with no transcript
   to correct it." The built-in `advisor` tool sidesteps that (whole
   transcript, no brief) — BUT its tier is fixed and is **not Fable**, and you
   cannot select Fable through it. So the axis is *what the fork needs*, not
   session phase:
   - `advisor` tool = fresh strong-ish eyes + full context → blind spots,
     correctness bugs, framing. This session used it for the CamelCase catch
     (needed to read my query, not top-tier reasoning) and to frame the
     lift-entanglement issue before writing.
   - Fable dispatch = the strongest reasoning on a bounded question → the
     synthesis critique. **The owner pushed back on an earlier draft of this
     finding that called the tool "preferred for mid-session forks" — rightly:
     the tool cannot reach Fable, so a genuinely hard reasoning fork must use
     the dispatch and pay the brief.** Evidence they were right: the tool
     *framed* the lift trap but I still violated it in the draft; the **Fable
     dispatch is what caught the residual violation and recomputed every
     number, twice.** Necessary-but-not-sufficient tool; hard reasoning → Fable.

2. **The synthesis-critique fork should be near-mandatory for any
   analysis/research deliverable, and authors should expect it to fire
   AGAIN after a human gate that changes the data.** It fired twice here and
   earned its cost both times.

3. **Add measurement-correctness forks** (see the near-miss above).

4. **Timing estimates are the least reliable pre-registration** — this prompt
   was off by 2–4× in both directions (download slower + threw a throttling
   red herring; contour extraction far faster than "~1–2 h"). Harmless because
   nothing gated on time, but the skill could say plainly: don't pre-register
   timings as forks; they carry no interpretive weight.

## Executor-introduced friction (not the prompt's fault)

- I added a `MAX_POLYLINES` quality gate during extraction, then eyeballed the
  9 rows it dropped and found every one was a clean, legible item — removed
  it. An over-engineered gate a strong reviewer would have flagged. The prompt
  didn't cause it, but it's the kind of thing a lighter-touch executor invents;
  the "eyeball what a gate drops before trusting it" instinct saved it.

## Net

The shape is executable by a cheap tier: the session ran to completion with no
invention, and every genuine judgment task routed upward. The mechanism that
carried the most weight was **part 3 (pre-registered expectations) + a
transcript-inheriting advisor**, not the named product-forks — which suggests
the highest-leverage authoring investment is (a) pre-register the numbers *and
their provenance/instrument*, and (b) wire BOTH escalation mechanisms by role:
the whole-transcript `advisor` tool for continuous blind-spot / correctness /
framing checks, and the top-tier (Fable) dispatch for the one or two bounded
forks that genuinely need the strongest reasoning — the tool cannot reach Fable,
so it complements the dispatch, it does not replace it.

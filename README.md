# downshift

> **Retired: use [session-handoff](https://github.com/wan-huiyan/session-handoff) instead.**
> Its [cheaper-model page](https://github.com/wan-huiyan/session-handoff/blob/main/plugins/session-handoff/references/cheaper-model.md)
> keeps the part that did the work here: write an expected range beside each step,
> stop when a result falls outside it, and escalate anything the prompt does not
> cover. Install it with:
>
> ```
> /plugin marketplace add wan-huiyan/session-handoff
> /plugin install session-handoff@wan-huiyan-session-handoff
> ```
>
> No further updates will land in this repo. The text below is kept for reference.

**An authoring checklist for deliberate model downshifting: a strong model writes a next-session prompt so a cheaper model can execute the whole session, escalating to the strong tier only at a few pre-named forks.**

[![GitHub release](https://img.shields.io/github/v/release/wan-huiyan/downshift)](https://github.com/wan-huiyan/downshift/releases)
[![license](https://img.shields.io/github/license/wan-huiyan/downshift)](LICENSE)
[![last commit](https://img.shields.io/github/last-commit/wan-huiyan/downshift)](https://github.com/wan-huiyan/downshift/commits)
[![Tests](https://github.com/wan-huiyan/downshift/actions/workflows/test.yml/badge.svg)](https://github.com/wan-huiyan/downshift/actions/workflows/test.yml)
[![Claude Code](https://img.shields.io/badge/Claude_Code-skill-orange)](https://claude.com/claude-code)

---

That a strong planner plus a cheap executor beats uniform-tier spend is **settled ground** — LLM cascades ([FrugalGPT](https://arxiv.org/abs/2305.05176)), planner-executor splits ([PEAR](https://arxiv.org/pdf/2510.07505)), [Anthropic's orchestrator-worker results](https://www.anthropic.com/engineering/multi-agent-research-system), and Claude Code's own Opus Plan Mode all establish it. This skill does not re-argue the economics.

It answers the next question: **how do you write the handoff so the downshift actually holds?** A capable model authors a next-session prompt; a cheaper model runs the entire session from it, calling the strong tier back only at named decision points. The skill is the discipline that makes the cheap session run without inventing judgment it doesn't have.

## Quick start

```
You: /downshift

Claude: [wrapping a session whose follow-on work is well-understood]
        I'll author the next-session prompt so <cheaper-model> can run it.
        Walking the 8-part shape:
        - pre-registering the numbers the executor will see (+ their provenance)
        - naming 3–5 escalation forks it can recognise from symptoms
        - grepping the draft for judgment verbs — each one becomes a rule,
          an expectation, or a fork
        - a closing strong-tier audit fed the report, not the transcript
        Here is the paste-ready prompt. →
```

## Installation

**Claude Code (plugin):**
```bash
/plugin marketplace add wan-huiyan/downshift
/plugin install downshift@wan-huiyan-downshift
```

**Claude Code (git clone):**
```bash
git clone --depth 1 https://github.com/wan-huiyan/downshift.git /tmp/downshift
mkdir -p ~/.claude/skills && cp -R /tmp/downshift/plugins/downshift/skills/downshift ~/.claude/skills/downshift
```

## What you get

A **paste-ready next-session prompt** that a cheaper model can execute end-to-end, plus the discipline behind it:

- **Pre-registered expectations** so results read by *recognition* ("~41 is the correct answer, not a failure"), with the producing instrument named beside each number.
- **Named escalation forks** the executor recognises from symptoms — and a catch-all "anything not covered: stop and escalate, never improvise."
- **A closing audit** by the strong tier, fed the end-of-session report rather than the transcript, so you can say *shipped* rather than *I believe it shipped*.
- **A mechanical readiness test** — grep the draft for judgment verbs and hedge words; every hit is a leak to convert.

## The core insight

Across two observed runs, the mechanism that carried the work was **not** the named forks — it was **pre-registered numbers**. So the checklist is organised around that:

| Tier of trigger | What it is | Evidence |
|---|---|---|
| **Numeric triggers** | Every pre-registered number defines one: out-of-range ⇒ escalate | Carried **both** runs; both real saves came from a violated number |
| **Named scenario-forks** | 3–5 for the judgment calls with *no* number attached | The residual floor. Across 2 runs, **0 of 9 product-forks fired** — and that's fine |
| **Closing audit** | One bounded strong-tier call on the final report | Certifies the ship; catches confidently-wrong output |

The differentiation from cascades survives: cascades escalate on a **runtime confidence signal**; here the triggers are **authored at write time**, most of them numeric. Named forks are a *readiness diagnostic and an upper bound on escalation* — not a prediction. In a genuinely assembly-shaped session, zero firings is the success case.

## Typical ad-hoc handoff vs. with the skill

| | Ad-hoc "next session" note | With `downshift` |
|---|---|---|
| Escalation | "use the strong model when it gets hard" (never says when) | 3–5 forks named by symptom + a catch-all deferral rule |
| Numbers | executor sees a count, can't tell scarcity from breakage | pre-registered ranges; out-of-range auto-escalates; instrument named |
| Judgment leaks | "decide whether the results are good enough" | grepped out — converted to a rule, expectation, or fork |
| Advisor briefs | assume shared context the fresh advisor doesn't have | self-contained by construction (the advisor inherits no transcript) |
| Done | "looks done" | mechanical check + a strong-tier closing audit |

## The 8-part prompt shape

1. **Standalone context** — assumes nothing; quotes rulings verbatim; anchors scope in the tracker.
2. **Assembly steps with pointers** — every step names a proven artifact; pointers pinned against a base commit, symbol-anchored.
3. **Pre-registered expectations** — the numbers + their provenance; out-of-range is an automatic fork.
4. **Do-not-relitigate guardrails** — settled decisions, each with its recorded home; owner-voice output closed to an enumerated set.
5. **Stop conditions** — including what a *negative* result looks like, and bounded attempts.
6. **What NOT to do** — known dead ends, each with one line of evidence.
7. **Orchestration & escalation** — tier defaults, the named forks, two advisor mechanisms, a catch-all, and an anti-fork list.
8. **Acceptance evidence** — the mechanical check + a fixed report format + a strong-tier closing audit.

## Limitations (read the Evidence status in `SKILL.md`)

- **Two observed runs, not a validated practice.** The mechanism is documented across two task shapes (open-ended research + deterministic UI assembly), both cheap-tier executions. That's honest bracketing, not calibration.
- **The named product-forks have never fired.** 0 of 9 across the two runs. The insurance may be working (zero firings is consistent with that), but the mechanism is unproven in the field.
- **The "3–5 forks / >5 means don't downshift" thresholds are asserted, not measured.** Treat them as starting points.
- **No tiered A/B yet.** The credibility experiment — same prompt on strong vs. cheap tier, delta scored — hasn't been run.

## Related skills

- [`upskill`](https://huggingface.co/blog/upskill) (HuggingFace) — the closest neighbour: a strong teacher model encodes a *durable, reusable* skill for cheaper models. Use `upskill` for reusable knowledge; use `downshift` for *one specific session's* remaining work. (No escalation concept in `upskill`.)
- [`session-handoff`](https://github.com/wan-huiyan/session-handoff) — end-of-session handoff and next-session prompt authoring. It replaces this repo and has a short page for handing work to a cheaper model.

## Version history

- **1.3.0** (2026-07-21) — second cheap-tier execution observed; reframed around pre-registered expectations as the load-bearing mechanism with named forks as the residual floor; fixed overclaims the runs falsified.
- **1.2.0** (2026-07-21) — first cheap-tier execution observed; added measurement-correctness forks and the two-advisor-mechanism guidance.
- **1.0.0** (2026-07-20) — initial 8-part shape and verification checklist.

## License

MIT — see [LICENSE](LICENSE). All examples use a synthetic/anonymized personal project; no client data.

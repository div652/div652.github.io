---
layout: page
title: invariant-miner
description: Learning verifiers for LLM agents from their own trajectories · Microsoft Research India · 2026, ongoing
permalink: /projects/invariant-miner/
importance: 1
category: agents
---

<div class="pf-page-links">
<a href="https://github.com/div652/invariant-miner">Code &amp; analysis <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
</div>

<div class="pf-tldr">
<b>TL;DR</b> Agents doing long professional tasks fail in ways that repeat. invariant-miner borrows
<a href="https://plse.cs.washington.edu/daikon/">Daikon</a>'s idea of inferring likely invariants from execution
traces: it mines rules that every passing run obeys and some failing run breaks, then enforces them while the agent
works. Mined from just <b>13</b> training tasks, the rules lift the held-out APEX-Agents pass rate from
<b>30.8% to 40.2%</b>.
</div>

### Why verifiers

Parallel sampling and longer reasoning make every step more expensive, including the steps the agent already gets
right. If a verifier flags the moment an agent breaks a rule, the agent can be stopped and given feedback, so it
thinks harder only where it went wrong. The hard part is getting verifiers when nobody has written the policy down.

### How it works

An **invariant** is a pair {precondition, action}: whenever the precondition holds, the agent should take the action.
A candidate is kept only if it holds on every passing trajectory and is broken by at least one failing one.

1. **Propose.** For each training task, compare passing runs of a strong model with failing runs of the target agent,
   and propose observation → action rules that explain the difference.
2. **Refine to a fixed point.** Drop any rule that a passing run breaks (Houdini-style). If a failing run breaks no rule,
   read the rubric item it failed: a plain reasoning error drops the run, otherwise a new rule is added
   (counterexample-guided, CEGIS-style).
3. **Merge across tasks.** Cluster rules by meaning and merge them, so they describe a domain rather than one task.
4. **Enforce.** Soft rules go into the system prompt as guidelines; hard ones, where breaking the rule usually means
   failing, become a finish-time verifier that sends the agent back with feedback.

The goal is rules that generalise up a ladder: task → benchmark → domain → harness.

### Results: APEX-Agents, 160 held-out tasks × 3 runs

<table class="pf-results">
<tr><th>Arm</th><th>Pass rate</th><th>Δ vs baseline (95% CI)</th></tr>
<tr><td>Baseline agent, no invariants</td><td>30.8%</td><td>—</td></tr>
<tr><td>invariant-miner, rules from 13 tasks</td><td><b>40.2%</b> <span class="pf-muted">(runs 39.4 / 38.8 / 42.5)</span></td><td><span class="pf-heldout">+9.4 pts [+4.6, +14.4]</span></td></tr>
</table>

- Mean rubric score 0.489 → 0.573 (+0.085, CI [+0.045, +0.128]).
- Tasks passed at least once in 3 tries: 72 → 86.
- By domain: banking +13.8 pts [+5.0, +23.3], consulting +8.8 [+0.6, +17.0]; law +5.6 [−2.5, +13.6] is not significant.

<p class="pf-muted">
Honest caveat: several variants were evaluated on the same 160 test tasks (an earlier 21-invariant gate scored
35.6%), so the best variant benefits from selection. Against that earlier gate the gain is +4.6 points [+0.0, +9.4].
</p>

### Related

- [Policy-graph harnesses](/projects/policy-graph-harnesses/) — the hand-built version of the same idea: take
  decisions away from the model.
- [Benchmark & harness infrastructure](/projects/harness-infrastructure/) — the harness these runs use.

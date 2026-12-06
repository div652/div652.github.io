---
layout: page
title: Prophet inequalities
description: Optimal stopping with limited information · B.Tech projects with Prof. Ashish Chiplunkar, IIT Delhi · Aug 2023 – May 2024
permalink: /projects/prophet-inequalities/
importance: 6
category: theory
---

<div class="pf-page-links">
<a href="https://github.com/div652/Prophet-Inequalties/blob/main/Semi_Online_Problem.pdf">Semi-online report (PDF) <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
<a href="https://github.com/div652/IID-Prophet-Inequality-OverTime/blob/main/Report_Divyanshu.pdf">Over-time report (PDF) <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
</div>

<div class="pf-tldr">
<b>The setting.</b> Random values arrive one by one from known distributions and you must decide, irrevocably, when to
stop. A <i>prophet</i> sees everything in advance; a prophet inequality bounds how much of the prophet's value an online
algorithm can guarantee (its competitive ratio). I worked on two variants.
</div>

### 1. Semi-online selection with threshold queries (May 2024, with Utsav)

Here the algorithm cannot see values directly: it can only ask yes/no questions of the form "is X<sub>i</sub> ≥ τ?",
and it picks at the end.

- **A flaw in a published guarantee.** Hoefer et al. give an IID multi-query algorithm claimed to be
  1 − o(1)-competitive. We showed its analysis breaks: the algorithm achieves at most
  **1 − 1/(2e) ≈ 0.816**.
- **A fix.** Splitting the top n<sup>−2/3</sup> quantile into n<sup>4/3</sup> buckets instead of n restores a
  1 − o(1) guarantee.
- **A hardness instance.** For the non-IID setting with one query per variable, we wrote the optimal policy as a
  dynamic program, proved the optimal last threshold is the current best conditional expectation, and found (by a
  grid search) a 2-variable, 3-point instance where no algorithm beats **0.9** of the prophet.

### 2. Prophet inequalities over time (Jan 2024, solo)

Rent out a room over n days to bidders whose prices are i.i.d.: each day you decide whether to accept the current
bidder and for how many days to commit the room (Abels, Pitschmann and Schmand, EC'23). Starting from their optimal dynamic program and their 0.598 / 0.618
bounds, I:

- showed CR<sub>n</sub> ≥ CR<sup>\*</sup>(1 − 1/n), which motivates studying the limit n → ∞;
- derived continuous-limit equations for the dynamic program's thresholds;
- proved, via LP duality, that _approximate stochastic dominance_ is equivalent to being competitive;
- reduced the best quantile-threshold policy to a second-order nonlinear ODE whose largest feasible parameter is the
  competitive ratio.

The ODE itself is left unsolved in the report.

<p class="pf-muted">This work taught me LP duality and stochastic dominance, and led me to ask how to learn good policies
for long-horizon problems from data, which is what pulled me toward neuro-symbolic AI.</p>

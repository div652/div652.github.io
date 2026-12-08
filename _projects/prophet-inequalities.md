---
layout: page
title: Prophet inequalities
description: Optimal stopping with limited information · research with Prof. Ashish Chiplunkar, IIT Delhi · Jun 2022 – May 2024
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
algorithm can guarantee (its competitive ratio). I worked on three variants.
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

### 3. Prophet inequalities with shortlists (Jun – Aug 2022, with Akarsh Jain) {#shortlists}

My first research project, with Prof. Ashish Chiplunkar and Prof. Rohit Vaish. It won IIT Delhi's **Summer
Undergraduate Research Award (SURA) 2022**. The values are i.i.d., and the algorithm may shortlist up to k of them
online and keep the best ℓ at the end: k = 1 is the classic online problem, k = n is fully offline. Overbooking a
flight is the everyday version.

- **Exact thresholds for a shortlist of 2.** We wrote the optimal policy as a dynamic program. With
  θ(a) = a + ∫<sub>a</sub><sup>∞</sup>(1 − F), the expected value after shortlisting x with i items left is
  θ<sup>i</sup>(x), which gives the optimal thresholds. They stay as integrals of F, with no closed form.
- **A continuous-time model.** We reproduced the calculus-of-variations analysis of the classic i.i.d. prophet problem
  and extended its threshold equations to shortlists. The shortlist version could not be closed.
- **A tighter overbooking bound.** In the proof for Ezra, Feldman and Nehama's single-sample ℓ-out-of-k algorithm,
  one step lower-bounds a sum by 1/2 when it is at least min(i, ℓ)/2. Tightening it removes the factor ℓ from the
  guarantee: 1 − 4e<sup>−(k−ℓ)²/32k</sup> instead of 1 − 4ℓ·e<sup>−(k−ℓ)²/32k</sup>, so a shorter shortlist reaches
  the same ratio.
- **A discrete reduction.** For i.i.d. values, a rule that raises its threshold to each value it accepts only ever
  accepts the records (running maxima) of a random permutation, about ln n of them. This suggests a shortlist of
  about log n is enough. We derived the recurrence nB(n, k) = B(n−1, k−1) + (n−1)B(n−1, k) for the chance of more
  than k records.

<p class="pf-muted">This work taught me LP duality and stochastic dominance, and led me to ask how to learn good policies
for long-horizon problems from data, which is what pulled me toward neuro-symbolic AI.</p>

---
layout: page
title: Sketch-Plan-Generalize
description: Learning inductive spatial concepts from a few robot demonstrations · IIT Delhi, Prof. Parag Singla · Aug 2023 – Feb 2024
permalink: /projects/sketch-plan-generalize/
importance: 5
category: nesy
---

<div class="pf-page-links">
<a href="https://arxiv.org/abs/2404.07774">Paper (arXiv) <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
<a href="https://github.com/div652/nsrm_data_gen">Scene &amp; data generator <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
<span class="pf-muted">ICML 2025 Workshop on Programmatic Representations for Agent Learning</span>
</div>

<div class="pf-tldr">
<b>TL;DR</b> Show a robot three examples of a tower or a staircase and it should be able to build a bigger one it has
never seen. SPG learns each concept as a reusable program: an LLM <b>sketches</b> it, Monte Carlo tree search
<b>plans</b> grounded actions, and GPT-4 <b>generalises</b> the plan into a looped program added to a concept library.
</div>

### How it works

1. **Sketch.** An LLM writes the concept's signature (what a "staircase of size n" takes as arguments).
2. **Plan.** MCTS over grounded pick-and-place actions, guided by a dense IoU reward against the demonstration and
   pruned by neural models, finds a plan that reproduces it.
3. **Generalise.** GPT-4 abstracts the plan into a program with loops, which can then be called at new sizes and
   composed into new concepts.

### Results

Relative drop in IoU when moving to larger, unseen sizes (lower is better):

<table class="pf-results">
<tr><th>Method</th><th>Simple structures</th><th>Complex structures</th></tr>
<tr><td><b>SPG</b></td><td><b>7.3%</b></td><td><b>5.7%</b></td></tr>
<tr><td>GPT-4 (programs only)</td><td>12.6%</td><td>53.9%</td></tr>
<tr><td>GPT-4V</td><td>23.3%</td><td>41.6%</td></tr>
<tr><td>Diffusion baseline (StructDiffusion)</td><td>63.3%</td><td>74.7%</td></tr>
</table>

- Program accuracy, simple / complex: SPG 1.00 / 0.83, GPT-4 0.78 / 0.00, GPT-4V 0.33 / 0.00.
- 15 structure types, 3 demonstrations each. Neural pruning reaches 0.933 accuracy in 4,000 search expansions
  instead of 512,000.

### My part

I worked on SPG from August 2023 until the ICML 2024 submission in February 2024. I worked daily with Sachit Sachdeva
and Namasivayam Kalithasan, the paper's equal-contribution first authors, and met Prof. Parag Singla and Prof. Rohan
Paul every week. My work fell into four areas.

**1. Data generation in PyBullet: I owned the pipeline.**

- **Speed.** I made generation about **12×** faster by running it headless (no GUI), skipping the Panda arm's motion
  while generating scenes, and building scenes in parallel threads. In all I generated **50k+** simulated
  demonstrations.
- **The action-simulator dataset.** I co-designed and built a systematic set of 52 templates (4 directions × 4 heights
  × 3 gaps, plus 4 twin towers): **28,800 demonstrations**, about 100 GB.
- **Multiple camera views.** Seen from one tilted camera, a block _on top of_ another and a block _behind_ it both move
  up in the image. I rendered every scene from 3 views so the model could tell them apart.
- **New concepts in the simulator.** I added the _behind_ relation, four diagonal directions, multi-step moves
  ("3 steps left of…") and two new colours. The code stored colours in 3 bits, which allowed only 8, so I reworked it.
  The new brown became the paper's example of learning an unseen colour ("chocolate").
- **Correctness fixes.**
  - Objects floated above or sank into the table, because the table height was set differently in different files.
  - Dice faced the wrong way.
  - Some examples were duplicated across train and test.
  - Depth was stored as 0–255 PNG values, which was too coarse.
  - The model failed near the table's edges and corners. I traced this to training positions that never covered those
    areas, and widened them.
- **Evaluation data.** I generated the structures the paper tests on, at sizes 3–5 and at the larger sizes 6–8. I also
  generated the constraint tasks, such as "a tower as tall as the existing one" and "alternate red and blue".

**2. The planner.** I took part in designing the planner, which Sachit implemented.

- **Why MCTS.** We started with a greedy local search, but it returned flat plans of primitive actions instead of
  modular plans that reuse learned concepts (a staircase built from towers), and GPT-4 could not generalise flat plans
  well.
- **How it is set up.** MCTS with max backups is valid because the search is deterministic. Discounted rewards make it
  prefer short, modular plans.
- **Pruning.** Each search node keeps only the best size of each learned concept, plus one primitive action proposed by
  a small learned policy. With pruning the search reaches 0.933 program accuracy in about 4,000 expansions; without it,
  it needs about 512,000.
- **Testing.** I built the staircase test sets used to check the planner.

**3. The neural baseline (StructDiffusion), end to end.** StructDiffusion predicts each object's target pose from the
instruction and the scene, and it works on point clouds.

- **Adapting it.** I replaced its object encoder with per-object image crops plus bounding boxes. I removed size words
  from the instructions, since the model never sees how many blocks a structure needs, and padded them to its fixed
  8 tokens.
- **Training and evaluation.** I trained it and wrote a 3D-IoU evaluation against the gold positions.
- **Result.** It did reasonably on familiar sizes but lost up to 75% of its IoU on larger structures, while SPG lost
  about 6–7%. This is the paper's main evidence that a purely neural model does not generalise to new sizes.

**4. Experiments, robot and handover.**

- On the ICML deadline I ran the final LLM-baseline experiments on Sachit's code: normal and reversed concept names,
  complex structures, and CodeLlama. I also made the robot-arm figures.
- I debugged the Panda arm's grasp failures in the demo videos.
- I handed the simulator and data-generation code over to Gurarmaan Singh Panjeta when I moved on.

The lesson I took away: GPT-4 writing programs alone failed on every complex structure, and the diffusion model
collapsed at larger sizes. The neuro-symbolic hybrid built most of them and generalised.

<p class="pf-muted">Authors: N. Kalithasan, S. Sachdeva, H. G. Singh, V. Bindal, A. Tuli, G. S. Panjeta, H. H. Vora, D. Agarwal, R. Paul, P. Singla.</p>

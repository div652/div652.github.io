---
layout: page
title: Benchmark & harness infrastructure
description: dsh-bench-harness and evo-harness · Microsoft Research India · 2026
permalink: /projects/harness-infrastructure/
importance: 3
category: agents
---

<div class="pf-page-links">
<a href="https://github.com/div652/evo-harness">evo-harness <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
<span class="pf-muted">dsh-bench-harness is private.</span>
</div>

<div class="pf-tldr">
<b>TL;DR</b> Research on agent harnesses is only as good as the numbers underneath it. I built the shared harness that
7 researchers on the team branch from, checked it against published results before trusting it, and open-sourced a
runner for harness-evolution algorithms.
</div>

### dsh-bench-harness

A benchmark-independent harness around the DeepSeek Harness agent. The agent runs on the host, its tools run in a
separate rootless container per task, and each benchmark adds only a patch file and an adapter. It runs APEX-Agents,
Harvey LAB and JobBench on shared splits.

**Reproductions before use**

<table class="pf-results">
<tr><th>Benchmark</th><th>Ours</th><th>Published</th><th>Notes</th></tr>
<tr><td>APEX-Agents</td><td><b>43.75%</b> (105/240), mean 0.599</td><td>43.0% (±5.4), mean 0.578 (Mercor leaderboard)</td><td class="pf-muted">single run; different judge model</td></tr>
<tr><td>JobBench</td><td>0.325</td><td>0.307 (reference runner)</td><td class="pf-muted">20-task training subset, one run each; difference +0.018 [−0.028, +0.067], not significant</td></tr>
<tr><td>Harvey LAB, firm knowledge</td><td>31.2% (subagents off) / 30.4% (on)</td><td>36% reported</td><td class="pf-muted">all 250 tasks; not a like-for-like setup</td></tr>
</table>

### evo-harness

A runner that evolves file-based agent harnesses. Plug in a base harness, a benchmark adapter and a search algorithm;
it saves every candidate harness, picks one on a validation split and tests it against the base. It ships two
published algorithms behind one interface: **AHE** (Agentic Harness Engineering) and **RRSI**. The repo reports no
benchmark gains of its own; it is the plumbing, with 194 passing tests.

### Related

- [invariant-miner](/projects/invariant-miner/) and [policy-graph harnesses](/projects/policy-graph-harnesses/) both run on this stack.

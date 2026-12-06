---
layout: page
title: Policy-graph harnesses for τ²-bench
description: Making a small model policy-compliant by taking the decisions away from it · Microsoft Research India · Oct–Nov 2026
permalink: /projects/policy-graph-harnesses/
importance: 2
category: agents
---

<div class="pf-page-links">
<a href="https://github.com/div652/policy-graph-harnesses">Code &amp; write-up <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
<a href="https://github.com/div652/policy-graph-harnesses/blob/main/docs/methodology.md">Methodology <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
<a href="https://github.com/div652/policy-graph-harnesses/blob/main/docs/measurement.md">Measurement notes <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
<a href="https://github.com/div652/policy-graph-harnesses/blob/main/experiments/telecom.md">Telecom experiments <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
</div>

<div class="pf-tldr">
<b>TL;DR</b> Small models break policy when they have to both talk to the customer and decide what to do. Here a
frontier model builds, offline, a typed <b>policy-state graph</b> that makes every decision; at run time the small model
only interprets what the customer said. On the 40 held-out τ²-bench Telecom tasks, GPT-5.4-mini goes from
<b>46.7%</b> to <b>87.5%</b>.
</div>

### How it works

<svg class="pf-diagram" viewBox="0 0 860 150" font-family="Roboto, sans-serif" font-size="13" role="img" aria-label="Customer reply goes to a small LLM that interprets it into a typed slot; the policy-state graph decides the next tool call or reply.">
  <defs><marker id="pfar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#888"/></marker></defs>
  <g fill="none" stroke="#888" stroke-width="1.4" marker-end="url(#pfar)"><path d="M150,75H205"/><path d="M370,75H425"/><path d="M610,75H665"/><path d="M745,105 C745,140 90,140 90,105"/></g>
  <g stroke-width="1.4" fill-opacity="0.12"><rect x="20" y="45" width="130" height="60" rx="8" fill="#888" stroke="#888"/><rect x="205" y="45" width="165" height="60" rx="8" fill="#2a6fdb" stroke="#2a6fdb"/><rect x="425" y="35" width="185" height="80" rx="8" fill="#b509ac" stroke="#b509ac"/><rect x="665" y="45" width="165" height="60" rx="8" fill="#0f8a6a" stroke="#0f8a6a"/></g>
  <g text-anchor="middle">
    <text x="85" y="72">Customer</text><text class="pf-sub" x="85" y="90" font-size="11">free-text reply</text>
    <text x="287" y="72">Small LLM</text><text class="pf-sub" x="287" y="90" font-size="11">interprets reply → typed slot</text>
    <text x="517" y="64" font-weight="500">Policy-state graph</text><text class="pf-sub" x="517" y="82" font-size="11">every decision lives here</text><text class="pf-sub" x="517" y="98" font-size="11">built offline with a frontier model</text>
    <text x="747" y="72">Tool call / reply</text><text class="pf-sub" x="747" y="90" font-size="11">chosen by the graph</text>
  </g>
</svg>

The graph is built per domain, offline, with a frontier model in the loop (the builder prompts are in the repo). It is
not yet a general policy compiler: each domain's graph is authored, then repaired on observed failures.

### Results: τ²-bench Telecom, official 74 / 40 train–test split

<table class="pf-results">
<tr><th>Harness</th><th>Model</th><th>Set</th><th>Pass rate</th><th>Status</th></tr>
<tr><td>Non-graph baseline</td><td>GPT-5.4-mini</td><td>40 test tasks</td><td>46.7%</td><td class="pf-muted">reconstructed from 80 earlier episodes, not a fresh matched run</td></tr>
<tr><td>Graph v2</td><td>GPT-5.4-mini</td><td>40 test × 3</td><td><b>87.5%</b></td><td class="pf-heldout">truly held-out</td></tr>
<tr><td>Graph v3 (repaired)</td><td>GPT-5.4-mini</td><td>40 test × 3</td><td>99.2%</td><td class="pf-rerun">re-run after v2's test failures were inspected</td></tr>
<tr><td>Graph v3</td><td>Qwen3-30B-A3B-Thinking</td><td>40 test × 3</td><td>95.8%</td><td class="pf-rerun">same, already-inspected test set</td></tr>
</table>

- Training set: v1 27.0% → v2 93.2% → v3 98.6%.
- Retail and airline graphs are built and trained; their 49 reserved test tasks have not been evaluated yet.
- The open-weight result matters: once decisions live in the graph, a 30B mixture-of-experts model with ~3B active
  parameters is enough.

### Related

- [invariant-miner](/projects/invariant-miner/) — learning such rules automatically instead of authoring them.

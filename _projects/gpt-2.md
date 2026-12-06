---
layout: page
title: GPT-2 from scratch
description: Reimplementing GPT-2 (124M) in PyTorch and making it train fast · Independent · Apr–May 2026
permalink: /projects/gpt-2/
importance: 4
category: llm
---

<div class="pf-page-links">
<a href="https://github.com/div652/GPT-2">Code &amp; training log <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i></a>
</div>

<div class="pf-tldr">
<b>TL;DR</b> A ground-up GPT-2 (124M parameters: 12 layers, 12 heads, 768-dim embeddings) in PyTorch, following
Andrej Karpathy's <i>build-nanogpt</i> lectures, checked by loading the pretrained Hugging Face weights. Trained on
<b>10B tokens of FineWeb-edu</b> across <b>8 GPUs</b> to <b>33.24% on HellaSwag</b>, with a step-by-step log of making
training fast: <b>3,650 → 138,252 tokens/s</b>.
</div>

### Training run

- **Data.** FineWeb-edu, 10B tokens in 100 shards of 100M tokens.
- **Scale.** 8 GPUs with DistributedDataParallel (DDP); the memory estimator picks the batch size per GPU.
- **Result.** **33.24%** on HellaSwag over ~40B training tokens.

### Throughput, one change at a time

<table class="pf-results">
<tr><th>#</th><th>Change</th><th>tok/s</th><th>Why it helps</th></tr>
<tr><td>1</td><td>Baseline, batch size 4</td><td>3,650</td><td class="pf-muted">local GPU, memory-limited</td></tr>
<tr><td>2</td><td>Cloud GPU, batch size 16</td><td>14,610</td><td class="pf-muted">hardware change</td></tr>
<tr><td>3</td><td>TensorFloat-32 matmuls</td><td>40,463</td><td class="pf-muted">tensor cores at reduced mantissa</td></tr>
<tr><td>4</td><td>BF16 mixed precision</td><td>47,804</td><td class="pf-muted">half the bytes moved</td></tr>
<tr><td>5</td><td><code>torch.compile()</code></td><td>93,743</td><td class="pf-muted">kernel fusion: fewer round-trips to HBM</td></tr>
<tr><td>6</td><td>Flash Attention</td><td>123,793</td><td class="pf-muted">memory-access pattern the compiler can't find</td></tr>
<tr><td>7</td><td>Vocabulary 50,257 → 50,304</td><td><b>138,252</b></td><td class="pf-muted">more compute, but power-of-2-friendly shapes</td></tr>
</table>

Steps 3–7 run on the same GPU, so software alone gives **9.5×**; end to end it is about **38×**.

### Beyond raw speed

- **Memory estimator.** Before allocating any tensors, it profiles the GPU, subtracts weights and runtime overhead,
  and picks the largest power-of-2 batch size that fits. It showed batch 32 would fit instead of 16 — yet throughput
  only rose from 138k to 146k tok/s, because training was already memory-bandwidth bound.
- **Non-overlapping batches.** Switching from sliding windows to disjoint sequences roughly halved the steps needed to
  reach a loss below 5.
- **GPT-3 recipe.** AdamW with GPT-3's β and ε, gradient clipping at 1.0, cosine decay with warmup, weight decay
  only on matrices and embeddings, fused AdamW, and gradient accumulation to emulate GPT-3's large batches.

<img src="https://github.com/user-attachments/assets/5300a5d4-db2c-46f4-9376-eb07275fce5c" alt="Loss and gradient-norm curves after the GPT-3 recipe" class="img-fluid rounded z-depth-1" style="max-width: 420px" loading="lazy">

### Next

Activation checkpointing (the estimator predicts ~17× less activation memory), KV caching, RoPE, mixture-of-experts
feed-forward layers and multi-head latent attention.

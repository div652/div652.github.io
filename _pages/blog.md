---
layout: page
permalink: /blog/
title: notes
description: Study notes I keep in Slite. A note appears here when I share it publicly there; they are working notes, not polished essays.
nav: true
nav_order: 3
---

{%- comment -%}
Notes index (Dec 2026). Posts with `slite_id` are synced from Slite by bin/slite_sync.py and grouped by
their `topic` (the parent page in Slite). Any hand-written post (no `slite_id`) is listed first under "writing".
{%- endcomment -%}
{%- assign notes = site.posts | where_exp: "p", "p.slite_id" -%}
{%- assign writing = site.posts | where_exp: "p", "p.slite_id == nil" -%}
{%- assign topics = notes | group_by: "topic" | sort: "size" | reverse -%}

<div class="pf-chips" data-pf-filter="pf-notes" role="group" aria-label="Filter notes by topic">
<button type="button" class="pf-chip active" data-cat="all">All <span>{{ site.posts | size }}</span></button>
{%- if writing.size > 0 -%}
<button type="button" class="pf-chip" data-cat="writing">Writing <span>{{ writing.size }}</span></button>
{%- endif -%}
{%- for t in topics -%}
<button type="button" class="pf-chip" data-cat="{{ t.name | slugify }}">{{ t.name }} <span>{{ t.size }}</span></button>
{%- endfor -%}
</div>

<div id="pf-notes">
{%- if writing.size > 0 -%}
<section class="pf-notes-topic" data-pf-section="writing">
<h2 class="pf-h2">writing</h2>
<ul class="pf-notes-list">
{%- for p in writing -%}
<li data-cat="writing"><span class="pf-notes-date">{{ p.date | date: '%b %Y' }}</span><a href="{{ p.url | relative_url }}">{{ p.title }}</a>{% if p.description %}<span class="pf-notes-desc">{{ p.description }}</span>{% endif %}</li>
{%- endfor -%}
</ul>
</section>
{%- endif -%}
{%- for t in topics -%}
{%- assign key = t.name | slugify -%}
{%- assign items = t.items | sort: 'date' | reverse -%}
<section class="pf-notes-topic" data-pf-section="{{ key }}">
<h2 class="pf-h2" id="{{ key }}">{{ t.name }}</h2>
<ul class="pf-notes-list">
{%- for p in items -%}
<li data-cat="{{ key }}"><span class="pf-notes-date">{{ p.date | date: '%b %Y' }}</span><a href="{{ p.url | relative_url }}">{{ p.title }}</a>{% if p.description %}<span class="pf-notes-desc">{{ p.description }}</span>{% endif %}</li>
{%- endfor -%}
</ul>
</section>
{%- endfor -%}
</div>

<script src="{{ '/assets/js/portfolio-filter.js' | relative_url | bust_file_cache }}" defer></script>

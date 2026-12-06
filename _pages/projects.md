---
layout: page
title: projects
permalink: /projects/
description: Research, industry and side projects. Cards with "Details →" open a full write-up with results and caveats; the rest link straight to the code.
nav: true
nav_order: 1
---

<!-- All content comes from _data/projects.yml and _data/project_categories.yml -->

{% include portfolio/filter_chips.liquid target="pf-projects" %}

<div id="pf-projects">
{%- for c in site.data.project_categories -%}
  {%- assign items = site.data.projects | where: 'category', c.key | sort: 'sort' | reverse -%}
  <h2 class="pf-section-title" data-pf-section="{{ c.key }}">{{ c.name }}</h2>
  <div class="pf-grid" data-pf-section="{{ c.key }}">
    {%- for p in items -%}
      {% include portfolio/project_card.liquid p=p cat=c %}
    {%- endfor -%}
  </div>
{%- endfor -%}
</div>

<script src="{{ '/assets/js/portfolio-filter.js' | relative_url | bust_file_cache }}" defer></script>

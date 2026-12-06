---
layout: home
title: about
permalink: /

thesis: I build verifiers that let LLM agents check themselves at run time.
subtitle: >
  Research SDE II at <a href="https://www.microsoft.com/en-us/research/lab/microsoft-research-india/">Microsoft Research India</a>
  (Reasoning &amp; Verification), Bangalore. Previously ML Engineer at Samsung Electronics HQ, Korea.
  B.Tech in Computer Science, IIT Delhi.

hero_links:
  - { name: GitHub, url: "https://github.com/div652", icon: "fa-brands fa-github" }
  - { name: LinkedIn, url: "https://www.linkedin.com/in/div652/", icon: "fa-brands fa-linkedin" }
  - { name: Email, url: "mailto:div652@gmail.com", icon: "fa-solid fa-envelope" }
  - { name: CV, url: "/cv/", icon: "fa-solid fa-file-lines" }

now: >
  building <a href="/projects/invariant-miner/">invariant-miner</a>: mining invariants from passing and
  failing agent runs, in the spirit of Daikon, and wiring the important ones into the harness as verifiers.

profile:
  image: prof_pic_portrait.jpg
  alt: Divyanshu Agarwal

selected_papers: true # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: true
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

My research bet is that verifiers around an LLM make it both more compliant and cheaper to run: if a check
flags the moment an agent breaks a rule, the agent can think harder only on its mistakes, instead of paying for
extra test-time compute everywhere. The open question is where such verifiers come from when nobody has written
the policy down. My answer is to mine them from the agent's own trajectories, the way
[Daikon](https://plse.cs.washington.edu/daikon/) infers invariants from a program's execution traces.

Before Microsoft Research I spent two years as an ML engineer at Samsung's headquarters in Korea, shipping
on-device vision and audio models for TVs. At IIT Delhi I worked on neuro-symbolic concept learning
([Sketch-Plan-Generalize](/projects/sketch-plan-generalize/)) with Prof. Parag Singla, and on
[prophet inequalities](/projects/prophet-inequalities/) with Prof. Ashish Chiplunkar.

**Interests:** neuro-symbolic AI · run-time verification of agents · specification mining · agent harnesses ·
online algorithms.

Outside work I read about world politics, philosophy and modern fiction, play the acoustic guitar, run and
cycle, and never miss the daily word games.

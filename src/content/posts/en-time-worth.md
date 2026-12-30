---
title: Putting a price on an hour of my time
description: "Why I built Time Worth: I can't tell whether I'm making the best choice until I've put a number on my own time."
date: 2026-12-30
tags: ["Frontend", "Design", "AI"]
lang: en
draft: false
featured: true
order: 50
thumb: /time-worth/thumb.webp
---

People like to say time is priceless. But when I'm weighing up what something costs, how efficient it is, or whether it's worth doing at all, I have to put a number on myself first, and "priceless" doesn't get me very far. Once I know roughly what an hour is worth, I can start to judge whether the choice I'm making is the best one, opportunity cost included.

That's why I built [Time Worth](/time-worth/) (the site is in Chinese). It's a web page with three boxes to fill in: your income, your working hours and your commute. It works out roughly what an hour of your time is worth, and you can then hold that up against the things you want to buy or do.

<figure class="shot">
  <a class="shot-img" href="/time-worth/" target="_blank" rel="noopener"><img src="/time-worth/cover.webp" alt="Time Worth screenshot: a day split into work, commuting, meals, sleep and free time" width="1400" height="594" /></a>
  <a class="btn" href="/time-worth/" target="_blank" rel="noopener">Work out what your hour is worth ↗</a>
</figure>

## Know the price first, then decide what to trade it for

Take Taiwan's median total pay for 2025, which the government statistics office puts at [around NT$600,000 a year](https://ws.dgbas.gov.tw/001/Upload/463/relfile/10980/236912/114%E5%B9%B4%E5%8F%97%E5%83%B1%E5%93%A1%E5%B7%A5%E8%96%AA%E8%B3%87%E4%B8%AD%E4%BD%8D%E6%95%B8%E7%B5%B1%E8%A8%88%E7%B5%90%E6%9E%9C%E6%96%B0%E8%81%9E%E7%A8%BF.pdf) for full-time employees who are Taiwanese nationals. Spread that over the whole year, days off included, and an hour comes to a little over NT$200. Count only the days you actually work and it's a little over NT$300.

Say an hour is worth NT$300. Something that costs NT$3,000 is then ten hours of your time. You won't get those ten hours back, and whether it's worth it will depend on who you ask.

The 80/20 rule works for time as well: only about a fifth of what we do really matters. When you know how much time each thing takes, it's easier to decide what to set time aside for first.

The price can change, too. The same skills might pay differently somewhere else, or you could spend the same hours on something you think is a better use of them. I'd like people to start thinking about that once they've had a go.

## How I worked with AI

### What I spelled out at the start

- **Goal**: get people to think again about what an hour of their time is worth, and weigh it against the choice in front of them
- **Output**: simple, quick to grasp and told like a story, with before-and-after comparisons that make the difference obvious
- **Visual references**: a few websites, for their colour palette and level of polish, with the illustrations to be done in 3D
- **Checking**: cross-check the finished work, and simulate users to see whether they can follow it
- **When things go wrong**: the AI fills in the details, and if it gets stuck along the way it sorts that out itself

### Why 3D

Part of it was a technical limit. Claude isn't good at drawing illustrations, and ChatGPT does a better job of that. I was building this with Claude, so I went with 3D modelling instead, which was a quicker way to get to a prototype.

The other part was warmth. I wanted the page to be something anyone could use, and to feel approachable, so 3D made sense.

The material changed later as well, from solid 3D to something a bit like jelly or clear glass that lets the light through. It ties in with the Chinese name, 一寸光陰, "an inch of time", where the word for time has "light" in it.

### One agent, one job

I split the work between different agents, gave each of them a single job, and had them check one another. For the visuals, two agents each made a sample and a third, which hadn't been involved, picked between them. Working out the wording, test-reading as a beginner, and checking the features and layout all went to different agents too.

### Some feedback only comes from real people

**The number didn't match their own sums.** Using the example above, the first vibe-coded version would simply tell you an hour was worth just over NT$300. Most people working it out for themselves would get just over NT$200, so it looked off. AI isn't very good at simulating that kind of mismatch yet, so I gave it the feedback myself and asked it to start from the number people would work out on their own, then explain where the difference comes from.

**They were worried about their personal data.** I'm a developer, so I know how these things work and didn't think twice about it. But when I showed it to someone who doesn't code at all, they didn't dare try it, in case the site kept their personal data. So I added a note at the start: there's no login, and your numbers never leave the page.

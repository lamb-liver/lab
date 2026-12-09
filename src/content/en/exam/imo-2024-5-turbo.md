---
title: "How many attempts does Turbo need?"
description: "Each collision reveals a safe corridor. Three attempts are necessary and sufficient."
subject: IMO
year: 2024
questionType: 非選
questionNo: '5'
unit: IMO · Worst-case strategy
topics:
  - Worst-case strategy
  - Snail
  - Board
  - Strategy lower bound
concepts:
  - worst-case-strategy
sourceUrl: https://www.imo-official.org/problems/2024/
date: 2026-12-07
order: 45
coverImage: /images/exam-covers/imo-2024-5-turbo.png
featured: false
draft: false
---

## Problem

A board has 2024 rows and 2023 columns. Each interior row has one fixed monster; no column contains two. Turbo starts each attempt anywhere on the top row and moves between cells sharing a side. A collision ends that attempt, but Turbo remembers what happened. Minimize the number of attempts guaranteeing arrival at the bottom.

## Where it goes wrong

A successful route on one board does not settle the worst case. Establish both a lower bound and a strategy.

## Idea

Put a monster at the first cell entered in row two. On attempt two, the first entry into row three must use a different column if Turbo is to pass row two. That entry can also contain a monster. These placements occupy distinct rows and columns and can be extended to a legal board. Two attempts cannot guarantee success.

On attempt one, sweep row two until hitting its monster in column $i$. All cells below it in that column are safe. For an interior column, approach from either neighboring column via row three, then turn into column $i$. At most one of the two entry cells in row three is blocked. At the left edge, try the staircase through $(2,2),(2,3),(3,3),(3,4)$ and so on, then descend the last column. If it hits in row $r$, the monster is in column $r$ or $r+1$. Retrace the safe prefix to $(r-1,r-1)$, step down, cross left along row $r$, and descend column one. The row monster lies to the right and the column monster above. Reflect for the right edge. Three attempts suffice.

## What the figure shows

Replay the strategy on a six-column board with seven rows. Distinguish visited cells from cells inferred safe. The edge cases show both a clear staircase and a collision followed by escape.

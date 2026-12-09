---
title: "Which windmill visits every point?"
description: "The pivot follows a fixed rank in the order of projected points."
subject: IMO
year: 2011
questionType: 非選
questionNo: '2'
unit: IMO · Geometric invariants
topics:
  - Geometric invariants
  - Windmill
  - Pivot
  - Projection
concepts:
  - dot-cross-product
sourceUrl: https://www.imo-official.org/problems/2011/
relatedWorks:
  - vector-projection
date: 2026-12-07
order: 42
coverImage: /images/exam-covers/imo-2011-2-windmill.png
featured: false
draft: false
---

## Problem

A clockwise line pivots at a point of a finite planar set of at least two points. No three are collinear. Each time it reaches another point, that point becomes the pivot. Choose a start that visits every point infinitely often.

## Where it goes wrong

Starting on a supporting line can trap the pivot on the hull. Repetition alone does not imply coverage.

## Idea

Order the points by projection onto the normal. Follow the median rank, taking the lower median for an even set. At a tie the line meets both points. Their ranks swap immediately afterwards, transferring the pivot. No three points can tie at the same height. Any point initially at rank $j$ has rank $n+1-j$ after a half-turn from a direction with distinct projections. Its rank changes one place at a time, so it attains the chosen median rank. A full turn restores the initial order.

## What the figure shows

Compare a supporting line and a balanced line on the same set of points. Follow interior point F through a turn and find the interval when it holds the pivot.

---
title: "Balancing weight and color"
description: "Equal-weight pairs become edges in an Euler circuit."
subject: IMO
year: 2020
questionType: 非選
questionNo: '3'
unit: IMO · Euler circuits
topics:
  - Euler circuits
  - Pebbles
  - Equal piles
  - Graph theory
concepts:
  - euler-circuit
sourceUrl: https://www.imo-official.org/problems/2020/
date: 2026-12-07
order: 43
coverImage: /images/exam-covers/imo-2020-3-pebbles.png
featured: false
draft: false
---

## Problem

Four pebbles of each of $n$ colors carry the weights from $1$ through $4n$, each used once. Split them into equally heavy piles with two pebbles of every color in each pile.

## Where it goes wrong

Swapping individual pebbles to correct a color can spoil the weight balance. Choose the unit of transfer first.

## Idea

Pair $k$ with $4n+1-k$. Regard each pair as an edge between its colors, counting a loop twice at its vertex. Each vertex now has degree four. A connected component on $v$ vertices has $2v$ edges and an Euler circuit. Assign successive edges alternately to the two piles. Even circuit length makes the last and first assignments opposite too. At each vertex every arrival and departure contributes one incidence to each pile. Each pile therefore has two of every color and half of the equal-weight packages.

## What the figure shows

The twelve-pebble example uses three colors and packages of weight 13. Advance one edge at a time and compare the counts. Switch to disconnected loops to see the alternating assignment restart in each component.

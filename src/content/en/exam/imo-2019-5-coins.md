---
title: Why the coin flips must stop
description: The last coin pairs starting states whose stopping times differ by exactly n.
subject: IMO
year: 2019
questionType: 非選
questionNo: '5'
unit: IMO · Termination and expectation
topics:
  - Termination and expectation
  - Coins
  - Coin flipping
  - Mathematical induction
concepts:
  - expected-value
  - permutation-combination
sourceUrl: https://www.imo-official.org/assets/documents/problems/2019/2019_eng.pdf
analysisUrl: https://www.imo2019.uk/wp-content/uploads/2018/07/solutions-r856.pdf
date: 2026-12-08
order: 46
coverImage: /images/exam-covers/imo-2019-5-coins.png
featured: false
draft: false
---

## Problem

Place $n$ coins in a row. If there are $k>0$ heads, flip coin number $k$ from the left. Prove that all starting states reach all tails and find their mean stopping time, counting each start once.

## Where it goes wrong

In THT the first move gives HHT: the number of heads can rise. A finite state space alone allows cycles. The useful distinction is the face of the last coin.

## Idea

For a string $X$ of length $n-1$, pair $XT$ with $R(X)H$, where $R$ reverses the string and swaps heads and tails. This pairs all starts because $R$ is its own inverse. Assume by induction that $X$ takes $L(X)$ moves to reach all tails; the empty string takes zero moves.

In $XT$ the last coin is never selected, so the stopping time is $L(X)$. While $X$ has $k>0$ heads, $R(X)H$ has $n-k$ heads. Position $n-k$ in its prefix mirrors position $k$ in $X$, and flipping both preserves the reversed, complemented relationship. Thus when $X$ reaches all tails, its partner has become all heads. That row takes exactly $n$ more moves, flipping coins from right to left. This proves termination and gives paired times $L(X)$ and $L(X)+n$.

Averaging the pairs gives $E_n=E_{n-1}+n/2$. Starting from $E_0=0$ yields $E_n=n(n+1)/4$.

## What the figure shows

Choose three or four coins and an initial state. H means heads and T means tails. Each edge leads one level upward to the next state. Move the step slider to follow the highlighted path. For three coins, compare THT and THH: they share the prefix transformation described above and take three and six moves respectively.

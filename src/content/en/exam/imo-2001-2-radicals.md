---
title: "Three radicals with a common lower bound"
description: "Three termwise estimates share a denominator and sum to one."
subject: IMO
year: 2001
questionType: 非選
questionNo: '2'
unit: IMO · Homogeneous inequalities
topics:
  - Homogeneous inequalities
  - Radicals
  - AM–GM inequality
concepts:
  - inequalities
sourceUrl: https://www.imo-official.org/problems/2001/
date: 2026-12-07
order: 44
coverImage: /images/exam-covers/imo-2001-2-radicals.png
featured: false
draft: false
---

## Problem

For positive $a,b,c$, prove $\sum_{\rm cyc} a/\sqrt{a^2+8bc}\ge1$. The sum runs through the three cyclic orders.

## Where it goes wrong

Equality at equal inputs does not give a termwise bound of one third. A good lower bound must adapt to the other two variables.

## Idea

Set $A=a^{4/3}, B=b^{4/3}, C=c^{4/3}$ and $S=A+B+C$. AM–GM gives $B+C\ge2\sqrt{BC}$ and $2A+B+C\ge4(A^2BC)^{1/4}$. Multiplying gives $S^2-A^2\ge8a^{2/3}bc$. Add $A^2$ and take positive square roots to obtain $a/\sqrt{a^2+8bc}\ge A/S$. The three cyclic bounds sum to one. Equality requires and is attained by $a=b=c$.

## What the figure shows

Common scaling preserves every term. The triangle shows the proportions of the three inputs. Vary them until a term drops below one third. Compare that term with its own lower bound. Rows are rounded; the sum of the lower bounds is exact.

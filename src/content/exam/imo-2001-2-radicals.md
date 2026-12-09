---
title: "三個根式如何湊出下界 1"
description: "三個循環項各自找下界，共用分母讓總和固定為 1。"
subject: IMO
year: 2001
questionType: 非選
questionNo: '2'
unit: IMO · 齊次不等式
topics:
  - 齊次不等式
  - 根式
  - 算幾不等式
concepts:
  - inequalities
sourceUrl: https://www.imo-official.org/problems/2001/
date: 2026-12-07
order: 44
coverImage: /images/exam-covers/imo-2001-2-radicals.png
featured: false
draft: false
---

## 題意

設 $a,b,c>0$。證明 $\sum_{\rm cyc} a/\sqrt{a^2+8bc}\ge1$，其中三項依序輪換 $a,b,c$。

## 為什麼會錯

取 $a=b=c$ 得到等號，但各項並非都至少為三分之一。某一項很小時，另外兩項必須補足差額。

## 觀念

令 $A=a^{4/3}, B=b^{4/3}, C=c^{4/3}$，以及 $S=A+B+C$。由算幾不等式，$B+C\ge2\sqrt{BC}$，且 $2A+B+C\ge4(A^2BC)^{1/4}$。相乘得 $S^2-A^2\ge8a^{2/3}bc$。兩邊加上 $A^2$ 再開正平方根，即得 $a/\sqrt{a^2+8bc}\ge A/S$。循環相加時三個下界總和為 1。等號恰在 $a=b=c$ 成立。

## 互動怎麼看

同比放大三個變數不影響任何一項。三角形上的點顯示三者佔總和的比例。調整 $a,b,c$，先找出原值低於三分之一的一列，再比較該列下界。列內數值經四捨五入，下界總和顯示精確值。

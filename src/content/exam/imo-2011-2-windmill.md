---
title: "風車怎麼轉遍每一點"
description: "支點交換時，投影次序決定下一個支點。"
subject: IMO
year: 2011
questionType: 非選
questionNo: '2'
unit: IMO · 幾何不變量
topics:
  - 幾何不變量
  - 風車
  - 支點
  - 投影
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

## 題意

平面上有至少兩個點，任三點不共線。直線從一個點出發順時針旋轉，每碰到另一點就改以它為支點。證明可以選好起始點與方向，使每一點都無限多次成為支點。

## 為什麼會錯

從外圈出發可能永遠留在凸包上。點數有限只保證狀態可能重現，不能據此斷定每個點都被走到。

## 觀念

取有方向的直線，把各點投影到法線。從投影次序的中位點開始，偶數個點取兩個中位點中較低的一個。兩點投影相等時，直線通過兩點；剛越過這個方向，它們交換次序，固定名次也就換了支點。任三點不共線保證同一投影高度至多有兩點。對任意一點，若起始名次是 $j$，半圈後就是 $n+1-j$。它的名次每次只變一格，途中必取到所選的中位名次。整圈後次序復原，這個過程可以無限重複。

## 互動怎麼看

先選外圈支撐線，把角度轉一圈，再換成兩側平衡。追蹤內點 F 在哪一段成為支點。切換成六點，觀察較低的中位支點如何讓兩側保持二點與三點。

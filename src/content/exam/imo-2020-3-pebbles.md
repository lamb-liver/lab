---
title: "彩石如何同時平分重量與顏色"
description: "等重配對化成圖的邊，沿歐拉迴路交替分配。"
subject: IMO
year: 2020
questionType: 非選
questionNo: '3'
unit: IMO · 歐拉迴路
topics:
  - 歐拉迴路
  - 彩石
  - 分堆
  - 圖論
concepts:
  - euler-circuit
sourceUrl: https://www.imo-official.org/problems/2020/
date: 2026-12-07
order: 43
coverImage: /images/exam-covers/imo-2020-3-pebbles.png
featured: false
draft: false
---

## 題意

重量從 $1$ 到 $4n$ 的石頭分成 $n$ 色，每色四顆。證明任意配色都能分成兩堆，使總重相等，且每堆每色各有兩顆。

## 為什麼會錯

單獨平衡一種顏色很容易，但交換石頭可能打破總重。先決定哪些石頭要一起移動。

## 觀念

把 $k$ 與 $4n+1-k$ 配成一包，每包同重。以顏色為頂點，每包為一條邊，同色包形成自環，對度數貢獻二。每個頂點度數都是四。每個連通分量都有歐拉迴路；若有 $v$ 個頂點，就有 $2v$ 條邊。循迴路交替把邊分給兩堆，偶數長度保證最後一邊和第一邊也進不同堆。每次進出頂點各給一堆一個端點，所以每色各分得兩顆。每堆恰有一半包數，總重相同。

## 互動怎麼看

例中 A、B、C 代表三色，每包重 13。逐包推進，對照迴路的邊與兩堆的顏色計數。切換成分離的自環，每條迴路都要各自交替。

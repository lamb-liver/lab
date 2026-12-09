---
title: 翻到全反面要幾步
description: 把起始排列兩兩配對，證明一定停止，再算出全體平均步數。
subject: IMO
year: 2019
questionType: 非選
questionNo: '5'
unit: IMO · 終止性與期望值
topics:
  - 終止性與期望值
  - 硬幣
  - 翻幣
  - 數學歸納法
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

## 題意

將 $n$ 枚硬幣排成一列。有 $k>0$ 枚正面時，就翻轉從左數第 $k$ 枚。證明從任一起始排列都會走到全反面，再求全部排列的平均步數，每種起點各算一次。

## 為什麼會錯

從 THT 出發，第一步變成 HHT，正面數反而增加。即使排列有限，仍得排除循環。把注意力放到最後一枚硬幣，就能把問題縮小一枚。

## 觀念

用 H 表示正面、T 表示反面。對任意長度 $n-1$ 的排列 $X$，把 $XT$ 和 $R(X)H$ 配成一對，其中 $R$ 表示反轉順序再交換正反面。做兩次 $R$ 會回到原排列，所以所有起點都恰好配到一次。假設 $X$ 會在 $L(X)$ 步後變成全反面，空排列需要零步。

在 $XT$ 中，最後一枚永遠翻不到，停止時間就是 $L(X)$。只要 $X$ 還有 $k>0$ 枚正面，另一個排列 $R(X)H$ 就有 $n-k$ 枚正面。它要翻的第 $n-k$ 枚，恰對應到 $X$ 的第 $k$ 枚；兩邊翻完仍維持反序且正反相反。當 $X$ 變成全反面，另一排就變成全正面，接著從右往左翻完還需 $n$ 步。這同時證明一定停止，且這對起點分別需要 $L(X)$ 和 $L(X)+n$ 步。

每對取平均，就有 $E_n=E_{n-1}+n/2$。從 $E_0=0$ 累加，得到 $E_n=n(n+1)/4$。

## 互動怎麼看

選三枚或四枚硬幣，再選起始排列。圖上每條邊都往上一層通往下一個排列。拖動步數，亮點會沿選定路徑上行。三枚時比較 THT 與 THH：前者三步停止，後者六步，正是上面相差三步的一對。

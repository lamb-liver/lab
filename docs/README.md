# 專案文件

規格、架構與編輯指南集中於此目錄。Works、Explore 與 Exam 的網站正文位於 [`src/content/`](../src/content/)。

## 依修改內容選文件

- **修改公式或解說**　先看[編輯規則](editing-rules.md)，再用[數學內容清單](math-content-review-checklist.md)核對定義與例外條件。
- **修改互動畫布**　先查[架構](architecture.md)確認程式位置，再依[前端驗證流程](frontend-validation.md)測試。
- **處理讀者回報**　依[留言處理指南](feedback.md)判斷是否開 Issue。

## 入口

| 文件 | 說明 |
|------|------|
| [`AGENTS.md`](AGENTS.md) | AI 入口：權威順序、架構入口、編輯原則 |
| [`architecture.md`](architecture.md) | 系統地圖：data flow、ownership、registry |
| [`editing-rules.md`](editing-rules.md) | 編輯與驗收規則 |
| [`feedback.md`](feedback.md) | giscus 留言、何時轉 Issue、標題與優先級 |
| [`frontend-validation.md`](frontend-validation.md) | 前端驗證流程：build / test / DOM，僅在需要視覺證據時 screenshot |
| [`math-content-review-checklist.md`](math-content-review-checklist.md) | 維護期數學內容審查：定義、例外條件、公式、教學語氣 |
| [`../.grok/rules/post-change-review.md`](../.grok/rules/post-change-review.md) | 更新 Works／Explore／Exam 後自動跑的 review 閘門 |
| [`project-retrospective.md`](project-retrospective.md) | Git 全歷史回顧：最佳化、彎路、誤判、待修正與未來工作流程 |
| [`review-scan-ledger.md`](review-scan-ledger.md) | 嚴格審查接續用 ledger：已掃描、已修正、已確認保留的範圍 |
| [`i18n-glossary.md`](i18n-glossary.md) | 英文版用語表與官方來源（CEEC／MOE／MAA／樂詞網） |
| [`i18n-verification.md`](i18n-verification.md) | 中英文雙語正式站驗收紀錄（2026-10-09，已確認無問題） |
| [`og.md`](og.md) | 社群預覽圖（OG 卡片）：路徑、版面、字型、build 檢查、決定與 PR 紀錄（2026-10-10，已完成） |
| [`repo-maintenance.md`](repo-maintenance.md) | PR／分支整理、CI 與部署注意事項（2026-10-10 整理紀錄） |

## 視覺與互動規格

| 文件 | 說明 |
|------|------|
| [`art.md`](art.md) | 視覺風格入口 |
| [`workart.md`](workart.md) | Works 視覺與 build-time SVG 縮圖 |
| [`exploreart.md`](exploreart.md) | Explore 視覺與靜態 cover PNG |
| [`exploreplan.md`](exploreplan.md) | Explore 主題導覽規劃與去重規則 |
| [`p5toreact.md`](p5toreact.md) | p5 → React / CurveModule 整合 |
| [`site-ux.md`](site-ux.md) | 站點殼層 UX：導覽、列表 filter、詳情頂部、Footer、a11y |
| [`reactkey.md`](reactkey.md) | Morph 曲線 lifecycle 契約 |
| [`textstyle.md`](textstyle.md) | Content 文案結構與語氣 |

## 設計歷史與歸檔

| 文件 | 說明 |
|------|------|
| [`archive/visual_math_geometry_review.md`](archive/visual_math_geometry_review.md) | 幾何視覺化審查筆記 |

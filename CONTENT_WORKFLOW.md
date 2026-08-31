# 內容生成、審閱與網站更新流程

這份文件給協會內部維護者使用，說明青年政策共創牆、協會觀點與年會資料如何從內容生成進入網站。

## 1. 內容來源

內容可以來自：

- 協會觀點文章
- Podcast 逐字稿與摘要
- 年會紀錄、彈幕、工作坊便利貼
- 青年投稿
- 研究資料、政府預算與開放資料
- AI 協助整理的草稿

AI 可以協助摘要、分類、比對、提出缺漏，但不能直接把未審核的政策因果推論寫入正式資料。

## 2. 卡片類型

青年政策共創牆目前使用這些卡片：

- 問題卡：描述青年處境、痛點、利害關係人與資料缺口。
- 願景卡：描述青年希望抵達的未來狀態與制度價值。
- 政策卡：盤點現行政策、主管機關、法源、資格與流程。
- 預算卡：整理預算、受益人數、行政成本與資源落點。
- 指標卡：設定投入、產出、短期結果、長期影響與延遲效應。
- 案例卡：整理地方青諮、民間行動、國內外案例或政策實驗。
- 年會回聲卡：把年會討論回接到問題卡、願景卡、政策卡或提案卡。

每張卡片都應有 frontmatter：

```yaml
title:
type:
status:
author:
updated:
tags:
topics:
visions:
variables:
related:
responds_to:
causal_links:
response_time:
evidence_level:
review_cycle:
source:
```

其中 `topics`、`visions`、`variables` 會直接驅動網站自動更新：

- `topics`：卡片所屬的大主題，例如 `青年發展權, 政策管考`。PR 合併後，該卡片會自動出現在對應主題的導讀頁與稿件清單。
- `visions`：卡片回應的願景，例如 `尊嚴, 安居`。PR 合併後，願景圖會自動更新相關卡片數量與清單；若填入新的願景名稱，網站會先產生待策展的願景節點。
- `variables`：卡片涉及的系統變項，例如 `housing_cost, mental_load`。PR 合併後，系統變項圖會自動把該卡片列入相關稿件；若填入新的變項 ID，網站會先產生待定義的變項節點。
- `causal_links`：待人工審閱的候選因果邊。格式為 `from|polarity|to|delay|evidence|note`，多筆用分號分隔，例如 `market_transparency|+|data_quality|short|data.gov.tw|租賃資料可比較後，資料品質提高`。PR 合併後，這些邊會出現在共創牆的系統變項列表，供後續策展；新的變項 ID 會先成為待定義節點。

## 3. 雙向連結

雙向連結由 `related` 與 `responds_to` 產生。

- `related`：一般關聯，例如問題卡連到政策卡、預算卡、指標卡。
- `responds_to`：回應關係，常用於年會回聲卡、提案卡或爭點卡。

網站會自動顯示主動連結與反向引用。新增或修改關聯後，PR 合併即可更新網站。

卡片 frontmatter 的 `causal_links` 是「候選因果邊」：網站會顯示它，方便審閱與討論，但它不代表已經成為正式策展資料，也不代表已經形成完整環路。正式邊與命名環路另外維護在 JSON，避免維護者修改 React 程式。

## 4. 願景圖

願景圖用來呈現青年政策的價值方向，例如尊嚴、安居、好工作、健康、公共參與與世代正義。

維護方式：

- 編輯者維護願景的導讀、意義解讀與插畫呈現。
- 投稿者在卡片 frontmatter 的 `visions` 標記該卡片回應哪些願景。
- 網站會自動統計哪些問題卡、政策卡、預算卡回應了哪些願景。
- 若出現新的願景名稱，網站會先產生待策展節點，待編輯者補上完整解讀。

## 5. 系統變項

系統變項地圖用來描述政策系統中的因果變項，例如租屋成本、收入安全感、職涯轉換能力、心理負荷、公共參與效能感、制度信任、資料品質與預算精準度。

變項與因果邊可以半自動生成，但必須人工審閱：

1. 投稿者或 AI 提出變項與因果關係。
2. 編輯者確認方向、正負關係、延遲時間與證據品質。
3. 候選邊可保留在卡片 metadata；審閱通過的正式邊另寫入 `src/content/zh/causal-links.json`。
4. 多條正式邊經審閱後能閉合，才寫入 `src/content/zh/causal-loops.json`；網站會自動更新系統變項圖與命名環路。

不建議讓 AI 未經審閱自動新增政策因果關係。

## 6. 策展資料與人工審閱

人工維護入口集中在：

```text
src/content/zh/
  visions.json
  topic-guides.json
  tracking-reports.json
  causal-variables.json
  causal-links.json
  causal-loops.json
  cross-issue-relations.json
```

英文資料放在 `src/content/en/` 對應檔案。React 頁面只負責讀取與顯示，不應為了新增願景、變項、正式因果邊或環路而修改 `src/App.jsx`。

### 候選邊審閱流程

投稿者在共創牆卡片 frontmatter 提出：

```yaml
causal_links: data_quality|+|benefit_take_up|medium|資料卡初稿|資料越完整，越能辨識符合資格但未使用支持者
```

審閱者在 PR 中依序確認：

1. `from` 與 `to` 是否是清楚、可追蹤的變項。
2. `+` 或 `-` 是否正確描述同向或反向變動。
3. `delay` 是否合理，例如 `short`、`medium`、`long`。
4. `evidence` 是否指出可追蹤來源或明確標示待補證據。
5. `note` 是否避免把假設寫成已證實結論。

若審閱通過，將該邊加入：

```text
src/content/zh/causal-links.json
```

格式：

```json
[
  "data_quality",
  "+",
  "benefit_take_up",
  "資料越完整，越能辨識符合資格但未使用支持者。",
  "medium",
  "資料卡初稿，待補政策申請資料"
]
```

若出現新的變項 ID，先補進：

```text
src/content/zh/causal-variables.json
```

格式：

```json
[
  "benefit_take_up",
  "支持使用率",
  "符合資格者是否知道、願意且能完成申請或預約。"
]
```

### 正式命名環路審閱流程

只有在多條邊能閉合，而且編輯者已檢查極性、延遲與證據後，才加入：

```text
src/content/zh/causal-loops.json
```

環路的 `edges` 必須首尾相接；負向邊數為偶數時是增強環，奇數時是平衡環。每個環路還要提供：

- `id`：例如 `R7` 或 `B4`。
- `name`：可讀名稱。
- `topics`：涉及主題。
- `topicVariables`：各主題對應變項。
- `text`：環路解讀。
- `variables`：環路內全部變項。
- `edges`：依順序排列的閉合因果邊。
- `evidence`：證據狀態與待補限制。

### 願景與主題維護

- 新增或修改願景：編輯 `src/content/zh/visions.json`。
- 新增主題、細項標籤或政策基線：編輯 `src/content/zh/topic-guides.json`。
- 更新進展報告：編輯 `src/content/zh/tracking-reports.json`。
- 新增跨議題摘要連結：編輯 `src/content/zh/cross-issue-relations.json`。

修改後執行：

```bash
npm run validate:content
npm run lint
npm run build
```

`validate:content` 會檢查 JSON、主題、變項、來源卡片、因果邊、命名環路與跨議題連結是否互相一致。

## 7. PR / Issue / Discussion 分工

- Pull Request：正式新增或修改網站內容。
- Issue：資料缺漏、錯字、來源請求、待查政策與 broken link。
- Discussion / Giscus：價值討論、開放爭點、年會即時留言。

## 8. 更新狀態

建議使用以下狀態：

- `draft`：草稿。
- `source-seeded`：已有公開來源但仍需補證據。
- `open-for-review`：待審閱。
- `reviewed`：已審閱。
- `published`：正式發布。
- `needs-update`：資料過期，需要更新。

## 9. 發布流程

1. 新增或修改 Markdown。
2. 確認 frontmatter 完整。
3. 執行 `npm run validate:content`、`npm run lint` 與 `npm run build`。`npm run build` 會先自動重建 `src/content/zh/blog-index.json`，因此新增 `src/content/zh/blog/*.md` 後，協會觀點總覽會跟著更新。
4. 開 PR。
5. 編輯者審閱文字、來源、分類、雙向連結與系統變項。
6. 合併後 GitHub Pages 自動部署。

目前 GitHub Pages workflow 會在 PR 與 `main` 有新 commit 時自動執行：

- 安裝依賴。
- 重建協會觀點文章索引。
- 檢查共創牆 Markdown frontmatter。
- 建置網站。
- 只有 `main` push 或手動執行時，才發布 `dist/` 到 GitHub Pages；PR 只做驗證。

因此 PR 被審閱並合併後，只要新的 Markdown 放在 `src/content/{zh,en}/whitepaper/`，網站會在下一次部署時自動更新主題頁、願景圖相關卡片、系統變項相關稿件、雙向連結與 frontmatter 內的因果邊。若新的 Markdown 放在 `src/content/zh/blog/`，協會觀點總覽與文章頁會在下一次 build 自動更新。

## 10. 新增內容位置

### 協會觀點文章

新增一篇 Markdown 到：

```text
src/content/zh/blog/
```

檔名建議使用：

```text
056-文章標題-slug.md
```

frontmatter 範例：

```yaml
---
title: 文章標題
date: 2026-05-29
source: https://example.com/original-link
tags: 青年政策, 公共參與
status: published
---
```

`npm run build` 會自動重建 `src/content/zh/blog-index.json`，文章會出現在協會觀點總覽，並可用 `#/zh/viewpoints/{slug}` 開啟。

### 共創牆新卡片

新增一篇 Markdown 到：

```text
src/content/zh/whitepaper/
```

檔名就是卡片 slug，例如：

```text
030-dataset-youth-housing-support.md
```

最小 frontmatter 範例：

```yaml
---
title: 資料卡：青年租屋支持資料
type: 資料卡
status: source-seeded
author: YDA research seed
updated: 2026-05-29
tags: 居住政策, 開放資料
topics: 居住與生活安全, 政策管考
visions: 安居, 世代正義
variables: housing_cost_burden, benefit_take_up, data_quality
related: 014-problem-youth-rental-burden,019-dataset-real-price-registration
causal_links: data_quality|+|benefit_take_up|medium|資料卡初稿|資料越完整，越能辨識符合資格但未使用支持者
source: https://example.com/source
---
```

新增後，共創牆會自動更新：

- 主題卡片數量。
- 卡片列表與預覽。
- `related` 與 `responds_to` 的雙向連結。
- `variables` 相關稿件。
- `causal_links` 的因果邊。

`causal_links` 會顯示為可審閱的候選因果邊。審閱通過後，編輯者將正式邊加入 `src/content/zh/causal-links.json`；若多條邊能閉合成主要環路，再加入 `src/content/zh/causal-loops.json`。不需要修改 React 程式。

### 公開徵信 PDF / 連結

PDF 檔放到：

```text
public/disclosure/
```

例如：

```text
public/disclosure/2025-cash-flow.pdf
```

接著更新：

```text
src/content/zh/disclosure.json
```

範例：

```json
{
  "id": "2025-cash-flow",
  "year": "2025",
  "title": "2025 年度現金收支表",
  "type": "現金收支表",
  "status": "已上架",
  "date": "2026-05-29",
  "href": "./disclosure/2025-cash-flow.pdf",
  "summary": "經理監事審核、會員大會確認後公開。"
}
```

若只是外部連結，也可把 `href` 改成 `https://...`。`current` 欄位決定最新年度區塊嵌入哪一筆。

## 11. Favicon

網站 favicon 以 `public/logo.webp` 為唯一來源。`index.html` 的 `icon` 與 `shortcut icon` 都透過 `%BASE_URL%logo.webp` 指向公開資源；若替換協會標誌，請直接更新 `public/logo.webp`，不要新增另一套 favicon 圖樣。

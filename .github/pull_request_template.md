## PR 類型

請勾選這次更新的類型：

- [ ] 協會觀點文章：`src/content/zh/blog/*.md`
- [ ] 共創牆卡片：`src/content/{zh,en}/whitepaper/*.md`
- [ ] 願景、主題、正式因果邊或命名環路：`src/content/{zh,en}/*.json`
- [ ] 公開徵信檔案或索引：`public/disclosure/`、`src/content/zh/disclosure.json`
- [ ] 年會資料或頁面
- [ ] 網站功能、樣式或流程
- [ ] 文件或維護設定

## 更新摘要

請簡述這次改了什麼：

-

## 內容檢查

若本 PR 新增或修改內容，請確認：

- [ ] 協會觀點文章有 `title`、`date`、`tags`、必要時有 `source`。
- [ ] 共創牆卡片有必要 frontmatter：`title`、`type`、`status`、`author`、`updated`、`tags`、`topics`、`visions`、`variables`。
- [ ] `related` / `responds_to` 指向存在的卡片 slug。
- [ ] `causal_links` 格式為 `from|polarity|to|delay|evidence|note`，且因果關係可被審閱。
- [ ] 通過人工審閱的正式因果邊已加入 `src/content/{zh,en}/causal-links.json`。
- [ ] 新增命名環路時，已更新 `src/content/{zh,en}/causal-loops.json`，並確認因果邊首尾閉合、極性與證據狀態。
- [ ] 新增變項時，已更新 `src/content/{zh,en}/causal-variables.json`。
- [ ] 公開徵信 PDF 已放在 `public/disclosure/`，或 `href` 指向可公開存取的連結。
- [ ] 若要更新最新公開徵信，已同步調整 `src/content/zh/disclosure.json` 的 `current`。
- [ ] favicon 沒有新增另一套圖樣，仍使用 `public/logo.webp`。

## 審閱重點

請列出希望審閱者特別看的地方：

-

## 驗證

請貼上本機或 CI 驗證結果：

- [ ] `npm run validate:content`
- [ ] `npm run lint`
- [ ] `npm run build`

## 發布效果

合併後預期會自動更新：

- [ ] 協會觀點總覽 / 文章頁
- [ ] 共創牆主題、卡片、雙向連結、變項或因果邊
- [ ] 公開徵信最新 PDF 或歷年檔案列表
- [ ] 其他：

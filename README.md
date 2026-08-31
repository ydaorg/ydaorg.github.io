# Youth Development Association Website

This Vite/React site is the new GitHub-hostable official website for the Youth Development Association. It includes:

- bilingual Traditional Chinese and English pages
- Markdown-maintained association pages, viewpoints, podcast notes, contact info and policy whitepaper
- an annual conference archive landing page
- the 2026 conference microsite
- the Youth Policy Co-Creation Wall
- a linked public proposal HTML under `public/proposal/proposal.html`

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production output is generated in `dist/`. The build runs `npm run build:blog-index` first, so new Markdown under `src/content/zh/blog/*.md` is automatically added to the association viewpoints index.

## Content

Editable content lives in:

```text
src/content/zh/*.md
src/content/en/*.md
```

Add or edit Markdown files there, then connect them in `src/App.jsx` when adding a new section.

Whitepaper sample writings live in:

```text
src/content/zh/whitepaper/*.md
src/content/en/whitepaper/*.md
```

Each writing uses frontmatter such as `title`, `status`, `author`, `updated`, and `tags` so people and AI tools can search, summarize, compare, and review drafts.

Recommended whitepaper writing types:

- `問題卡` / `problem`: youth condition, need, stakeholder, data gap
- `願景卡` / `vision`: desired future state and values
- `政策卡` / `policy`: current policy, agency, legal basis, eligibility, service flow
- `預算卡` / `budget`: annual budget, line items, execution rate, beneficiaries, unused funds
- `資料卡` / `dataset`: open data, fields, update cadence and limitations
- `研究卡` / `research`: research, survey, evidence limits
- `指標卡` / `indicator`: input, output, outcome, long-term impact, delay effect
- `案例卡` / `case`: local councils, civic organizations, experiments or examples
- `年會回聲卡` / `conference echo`: conference discussion linked back to cards

## Collaboration Flow

Use pull requests for anything that should enter the website:

1. Add or edit Markdown.
2. Open a pull request.
3. Editors review source quality, policy logic, tags, delay-effect labels and stakeholder framing.
4. Approved PRs merge into the site and become visible after deployment.

Use issues for missing data, typos, broken links, requested cards, budget questions and source collection.

Use discussions or Giscus for open-ended debate, live event comments and values that are not ready to become a formal draft.

For policies with delayed impact, add fields such as:

```yaml
response_time: immediate | 1y | 3y | 5y | generation
evidence_level: anecdotal | administrative | survey | longitudinal
review_cycle: quarterly | yearly | multi-year
```

For reviewed or reviewable causal edges, add `causal_links`:

```yaml
variables: market_transparency, data_quality, housing_cost_burden
causal_links: market_transparency|+|data_quality|short|data.gov.tw|Comparable rental data improves policy data quality; data_quality|+|budget_targeting|short|policy audit|Better data helps resources target real gaps
```

Each entry is `from|polarity|to|delay|evidence|note`; multiple entries are separated by semicolons. The site displays these as causal links and creates pending variable nodes for any new variable IDs. Editors still review whether a set of links is strong enough to become a named reinforcing or balancing loop.

## Curated Policy Data

Editors maintain reviewed policy-map content in JSON rather than editing React:

```text
src/content/zh/visions.json
src/content/zh/topic-guides.json
src/content/zh/tracking-reports.json
src/content/zh/causal-variables.json
src/content/zh/causal-links.json
src/content/zh/causal-loops.json
src/content/zh/cross-issue-relations.json
```

Use `causal_links` in Markdown for proposed edges. After editorial review, copy accepted edges into `causal-links.json`. Add a named loop to `causal-loops.json` only when its edges form a reviewed closed loop. The Traditional Chinese operational guide is in `CONTENT_WORKFLOW.md`.

## Public Disclosure Files

Public disclosure cards are driven by:

```text
src/content/zh/disclosure.json
```

Put PDFs in:

```text
public/disclosure/
```

Then add or update an item in `disclosure.json`:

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

Use `current` in the same JSON file to choose the PDF embedded in the latest disclosure section.

## Auto-Growing Maps

The website currently auto-aggregates from Markdown frontmatter:

- topic groups
- card type counts
- backlinks
- selected-card previews
- related system variables
- `causal_links` edges
- llms.txt discoverability

Vision maps and system-variable maps grow from metadata, but causal claims should not be fully auto-generated without review. Recommended workflow:

1. Contributors add variables and causal links in Markdown/frontmatter.
2. AI can suggest possible relationships and missing evidence.
3. Editors review causality, polarity and delay labels through PR.
4. Approved metadata updates the visual maps after merge.

This keeps the site self-updating while avoiding unreliable automatic policy causal inference.

## WordPress Migration

Quick RSS migration:

```bash
npm run migrate:wordpress -- https://yda2018.wordpress.com src/content/zh/migrated
```

This fetches the public WordPress RSS feed and writes posts as Markdown. For a fuller migration, export XML from WordPress.com admin and adapt `scripts/migrate-wordpress.mjs` to read the local export; that keeps more images, categories, and metadata than public RSS.

## Podcast Embeds

Firstory and Spotify can be embedded with iframe players. Update `podcastEmbeds` in `src/App.jsx` with the official show or episode embed URL. If a platform blocks iframe playback, the page still keeps an external listen link.

## Routes

The site uses hash routes so it works on GitHub Pages without server rewrites:

- `#/zh/home`
- `#/zh/about`
- `#/zh/viewpoints`
- `#/zh/podcast`
- `#/zh/annual`
- `#/zh/annual/2026`
- `#/zh/whitepaper`
- `#/zh/contact`
- `#/en/home`

## GitHub Pages

For GitHub Pages, build from this folder and publish `dist/`. The workflow validates and builds on pull requests, then deploys only after a push to `main` or a manual dispatch. The included Vite `base: './'` setting keeps asset paths portable.

The site favicon is always `public/logo.webp`; `index.html` points both `icon` and `shortcut icon` to that public asset through `%BASE_URL%logo.webp`.

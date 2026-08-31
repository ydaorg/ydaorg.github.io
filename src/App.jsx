import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  BookOpen,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  ExternalLink,
  FileText,
  FilePlus2,
  Gauge,
  GitPullRequest,
  Globe2,
  LineChart,
  Mail,
  Menu,
  MessageSquareText,
  Mic2,
  Network,
  PenLine,
  Radio,
  SearchCheck,
  Sparkles,
  Square,
  TimerReset,
  TrendingUp,
  Volume2,
  Workflow,
  X,
} from 'lucide-react';
import Annual2026Archive from './Annual2026Archive.jsx';
import blogIndex from './content/zh/blog-index.json';
import disclosureZh from './content/zh/disclosure.json';
import visionsZh from './content/zh/visions.json';
import visionsEn from './content/en/visions.json';
import topicGuidesZh from './content/zh/topic-guides.json';
import topicGuidesEn from './content/en/topic-guides.json';
import trackingReportsZh from './content/zh/tracking-reports.json';
import trackingReportsEn from './content/en/tracking-reports.json';
import causalVariablesZh from './content/zh/causal-variables.json';
import causalVariablesEn from './content/en/causal-variables.json';
import causalLinksZh from './content/zh/causal-links.json';
import causalLinksEn from './content/en/causal-links.json';
import causalLoopsZh from './content/zh/causal-loops.json';
import causalLoopsEn from './content/en/causal-loops.json';
import crossIssueRelationsZh from './content/zh/cross-issue-relations.json';
import crossIssueRelationsEn from './content/en/cross-issue-relations.json';
import aboutZh from './content/zh/about.md?raw';
import viewpointZh from './content/zh/viewpoints.md?raw';
import podcastZh from './content/zh/podcast.md?raw';
import contactZh from './content/zh/contact.md?raw';
import whitepaperZh from './content/zh/whitepaper.md?raw';
import aboutEn from './content/en/about.md?raw';
import viewpointEn from './content/en/viewpoints.md?raw';
import podcastEn from './content/en/podcast.md?raw';
import contactEn from './content/en/contact.md?raw';
import whitepaperEn from './content/en/whitepaper.md?raw';

const whitepaperWritingModules = {
  zh: import.meta.glob('./content/zh/whitepaper/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
  }),
  en: import.meta.glob('./content/en/whitepaper/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
  }),
};

const blogModules = {
  zh: import.meta.glob('./content/zh/blog/*.md', {
    query: '?raw',
    import: 'default',
  }),
  en: import.meta.glob('./content/en/blog/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
  }),
};

const content = {
  zh: {
    about: aboutZh,
    viewpoints: viewpointZh,
    podcast: podcastZh,
    contact: contactZh,
    whitepaper: whitepaperZh,
  },
  en: {
    about: aboutEn,
    viewpoints: viewpointEn,
    podcast: podcastEn,
    contact: contactEn,
    whitepaper: whitepaperEn,
  },
};

const topicTaxonomy = { zh: topicGuidesZh.taxonomy, en: topicGuidesEn.taxonomy };
const topicPolicyBaselines = { zh: topicGuidesZh.baselines, en: topicGuidesEn.baselines };
const youthPolicyVisions = { zh: visionsZh, en: visionsEn };
const trackingReports = { zh: trackingReportsZh, en: trackingReportsEn };
const causalVariables = { zh: causalVariablesZh, en: causalVariablesEn };
const causalLinks = { zh: causalLinksZh, en: causalLinksEn };
const causalLoopStories = { zh: causalLoopsZh, en: causalLoopsEn };
const crossIssueRelations = { zh: crossIssueRelationsZh, en: crossIssueRelationsEn };

const membershipFormUrl = 'https://forms.gle/oZHfCveiawzpVUWA6';

const dictionary = {
  zh: {
    siteName: '青年發展協進會',
    tagline: '落實青年基本法，實踐青年發展權',
    coreTagline: '落實青年基本法・實踐青年發展權・確立青年權利・儲蓄未來願景',
    coreAxes: ['青年基本法', '青年發展權', '青年權利', '未來願景'],
    intro:
      '從2017 年底青年諮詢組織交流會出發，開始有機而彈性地推動青年發展權及相關立法倡議，盼將青年真實處境轉譯成公共論述、政策倡議與可持續的世代願景。',
    primaryCta: '共創青年政策願景',
    secondaryCta: '查看年會',
    joinCta: '加入我們',
    nav: [
      ['about', '協會介紹'],
      ['viewpoints', '協會觀點'],
      ['podcast', 'Podcast'],
      ['annual', '年會專區'],
      ['whitepaper', '青年政策共創牆'],
      ['disclosure', '公開徵信'],
      ['contact', '聯絡資訊'],
    ],
    annualTitle: '年會專區',
    annualLead:
      '年會是青年世代把焦慮轉成論述、把論述轉成政策雛形的公共場域。每一年留下主題、議程、提案與素材，成為下一次協作的基礎。',
    archiveLabel: '歷屆年會',
    openArchive: '開啟今年年會網站',
    proposal: '公版計畫書',
    contribution: '如何加入共創',
    contributionText:
      '如果你想補充資料、撰寫案例或修正因果關係，可以先從既有主題進入，確認目前缺口後再提交稿件或提案。每一筆政策、預算與指標都會保留版本紀錄。',
    readSource: '閱讀 Markdown 原始內容',
    liveWall: '即時彈幕與討論',
    livePlaceholder: '輸入你想補充的青年政策問題...',
    readAloud: '朗讀',
    stopReading: '停止',
    readUnavailable: '此瀏覽器暫不支援朗讀',
    taiwanVoiceUnavailable: '需要瀏覽器安裝或啟用臺灣中文（zh-TW）朗讀語音',
    featuredArticles: '精選文章',
    articleArchive: '文章總覽',
    allCategories: '全部分類',
    allTags: '全部標籤',
    readFull: '查看全文',
    backToViewpoints: '回到協會觀點',
    writings: '主題稿件',
    auditTitle: '卡片類型',
    loopTitle: '因果環路與系統變項',
    visionTitle: '青年願景圖',
    visionMeaning: '意義解讀',
    visionWhy: '為什麼成為願景',
    workflowTitle: '貢獻方式',
    topicIndex: '主題索引',
    visionFirstTitle: '青年世代願景',
    visionFirstLead: '這裡先說清楚青年想走向什麼樣的社會，再把每個願景拆成主題、策略、指標與後續報告。願景是方向，過程中的尊嚴、平等、參與與當責，是判斷政策是否走對路的價值。',
    openVision: '查看這個願景',
    visionLinkedTopics: '相關主題',
    visionValues: '過程中的重要價值',
    visionStrategy: '策略方向',
    visionEvidence: '依據與延伸閱讀',
    topicPolicyBriefTitle: '這個主題目前看到什麼',
    topicStatus: '現況與問題',
    topicLawPolicy: '現有法規與政策',
    topicData: '可用數據與研究',
    topicMeasures: '資源與措施缺口',
    reportTitle: '青年願景追蹤報告',
    reportLead: '參考聯合國 Youth2030 進展報告：願景不是一次性的宣言，而是持續透過策略、指標、資料、投資與當責檢查進展。臺灣資料會先引用官方統計與研究，再標註資料限制、更新時間與仍待串接的欄位。',
    reportUpdated: '最新更新',
    reportIndicators: '參考指標',
    reportNext: '未來追蹤參考方向',
    disclosureTitle: '公開徵信',
    disclosureKicker: 'FINANCIAL DISCLOSURE',
    disclosureLead: '現階段協會收支主要來自個人會費及部分計畫款項。依照章程規定，年度預算與決算均經理監事審核、會員大會確認後，報內政部備查。',
    disclosureCurrentPdf: '最新年度現金收支表',
    disclosurePdfPlaceholder: '最新年度現金收支表 PDF 將嵌入於此。待年度資料完成確認後，可將 PDF 放入公開檔案資料夾並更新連結。',
    disclosureHistory: '歷年現金收支表',
    disclosurePending: '尚待上架',
    issueExplorer: '議題探索',
    allEntry: '共創牆入口',
    allTopics: '全部',
    autoGrowthTitle: '如何自動成長',
    autoGrowthText:
      '每篇稿件都會標記主題、卡片類型、相關變項與延伸稿件。新的資料或修正會先經過審閱，再更新到主題頁與因果環路中。',
    topicGuideTitle: '主題策展導讀',
    topicGuideLead: '選擇一個主題後，可以看到這個主題已整理的稿件、相關文章、細項標籤與仍待補上的資料缺口。',
    topicArgumentTitle: '目前論述整理',
    topicArgumentLead: '這一段整理目前可公開說明的問題意識、政策方向與資料基礎；下方卡片則提供更完整的政策、資料、研究與指標內容。',
    curatedSelection: '精選稿件',
    relatedWritings: '主題稿件',
    cardPreview: '稿件內容',
    fineTopics: '細項索引',
    typeSummary: '類型彙整',
    matchingWritings: '符合稿件',
    wallOverview: '這個頁面可以做什麼',
    wallOverviewText: '共創牆是一個對外開放的青年政策共創頁：從青年世代願景出發，接著看主題如何描述現況、問題、政策回應、可用資料、需要補上的措施，以及這些條件如何互相影響。',
    researchTitle: '主題資料與研究',
    researchLead: '官方資料、研究與法規會直接放進政策卡、資料卡、研究卡與指標卡，成為主題論述與因果關係的依據。',
    researchSource: '參考來源',
    relatedArticlesTitle: '相關文章',
    relatedArticlesLead: '這些文章保留協會一路以來的提問、觀察與現場經驗。讀完主題卡後，可以回到文章，看見議題如何從一段處境、一次討論或一場行動慢慢長出來。',
    readArticle: '閱讀文章',
    aboutBelief: '我們相信',
    aboutWork: '我們的工作',
    aboutParticipation: '會員類別與權益',
    wallHeroLead: '一起把青年想抵達的社會，轉成可以討論、修正、追蹤的政策願景。',
    wallHeroText: '先看願景與價值，再進入主題。每個主題都整理現況、問題、法規政策、數據資料、可能措施與因果關係，讓後續白皮書與追蹤報告有共同基礎。',
    startExploring: '從願景開始',
    outcomeTitle: '目前共創成果',
    openTopic: '查看主題',
    evidenceTitle: '證據基礎',
    evidenceLead: '因果關係只放入有明確來源或可追蹤假設的連結；證據不足者先列為待補變項，不直接畫入環路。',
    contextTitle: '主題資料與研究',
    readPage: '朗讀此頁',
    backToTopics: '回到主題索引',
    jumpTopicIndex: '願景與主題',
    jumpTopicDetail: '目前主題',
    jumpLoopIndex: '因果環路',
    jumpContribution: '貢獻方式',
    loopByTopic: '此主題相關環路',
    allLoops: '全部環路',
    crossIssueLinks: '跨議題關聯',
    topicVariables: '主題變項',
    openLoop: '查看環路',
    backToLoopList: '回到環路列表',
    selectedLoop: '目前環路',
    loopInventory: '主要環路',
    pendingVariables: '待補文章的變項',
    evidenceLevel: '證據等級',
    currentExploration: '目前探索',
    noFilters: '未套用篩選',
    showingCards: '目前顯示',
    selectedTopic: '主題',
    selectedType: '類型',
    selectedFineTopic: '細項',
    resetFilters: '重置篩選',
    cardUnit: '張卡片',
    causalMapNote:
      '因果環路圖以系統動力學的讀法整理：+ 代表同向變動，- 代表反向變動；零個或偶數個負向連結形成增強環，奇數個負向連結形成平衡環。每條邊都保留時間延遲與證據狀態，證據不足者不直接併入完成環路。',
    language: 'English',
    backHome: '回首頁',
  },
  en: {
    siteName: 'Youth Development Association',
    tagline: 'Youth rights, future capacity, public imagination',
    coreTagline: 'Implement the Youth Basic Act・Realize youth development rights・Secure youth rights・Invest in future visions',
    coreAxes: ['Youth Basic Act', 'Development Rights', 'Youth Rights', 'Future Visions'],
    intro:
      'We turn lived youth conditions into public language, policy advocacy and long-term civic imagination.',
    primaryCta: 'Open co-creation wall',
    secondaryCta: 'Browse conferences',
    joinCta: 'Join us',
    nav: [
      ['about', 'About'],
      ['viewpoints', 'Viewpoints'],
      ['podcast', 'Podcast'],
      ['annual', 'Conference'],
      ['whitepaper', 'Policy co-creation wall'],
      ['disclosure', 'Disclosure'],
      ['contact', 'Contact'],
    ],
    annualTitle: 'Annual Conference',
    annualLead:
      'The annual conference turns generational anxiety into public arguments and policy drafts. Each edition preserves themes, agendas, proposals and references for the next cycle of collaboration.',
    archiveLabel: 'Archive',
    openArchive: 'Open 2026 conference site',
    proposal: 'Proposal HTML',
    contribution: 'Collaboration layer',
    contributionText:
      'New writings enter the site through pull requests. Once reviewed, they merge directly into the website. Comments, missing sources and disagreements become issues or discussions with traceable records.',
    readSource: 'Read Markdown source',
    liveWall: 'Live comments',
    livePlaceholder: 'Add a youth policy question...',
    readAloud: 'Read aloud',
    stopReading: 'Stop',
    readUnavailable: 'Read-aloud is unavailable in this browser',
    taiwanVoiceUnavailable: 'A zh-TW voice must be installed or enabled in this browser',
    featuredArticles: 'Featured articles',
    articleArchive: 'Article archive',
    allCategories: 'All categories',
    allTags: 'All tags',
    readFull: 'Read full article',
    backToViewpoints: 'Back to viewpoints',
    writings: 'Topic drafts',
    auditTitle: 'Card types',
    loopTitle: 'Youth policy system variables',
    visionTitle: 'Youth vision map',
    visionMeaning: 'Meaning',
    visionWhy: 'Why this is a vision',
    workflowTitle: 'From draft to website',
    topicIndex: 'Topic index',
    issueExplorer: 'Issue explorer',
    allEntry: 'Wall entry',
    allTopics: 'All',
    autoGrowthTitle: 'How it grows',
    autoGrowthText:
      'The site aggregates card types, topics, backlinks, vision items and system variables from Markdown frontmatter. New cards or metadata changes update the page after PR merge; new causal claims still need human review before entering causal metadata.',
    topicGuideTitle: 'Curated topic guide',
    topicGuideLead: 'After choosing a theme, this panel gathers an editorial introduction, selected drafts, subtopic tags and related cards.',
    curatedSelection: 'Selected drafts',
    relatedWritings: 'Topic drafts',
    cardPreview: 'Draft content',
    fineTopics: 'Subtopic index',
    typeSummary: 'Type summary',
    matchingWritings: 'Matching drafts',
    wallOverview: 'Wall overview',
    wallOverviewText: 'Explore drafts through themes, card types and subtopics to see current evidence gaps and policy questions.',
    researchTitle: 'Research-backed entry point',
    researchLead: 'The wall connects youth consultation, public participation platforms and association articles into reviewable and traceable policy drafts.',
    researchSource: 'Source',
    relatedArticlesTitle: 'Related articles',
    relatedArticlesLead: 'These essays keep YDA’s questions, field notes and public conversations in view. After reading the cards, return to the articles to see how each issue grew from lived conditions, debates and action.',
    readArticle: 'Read article',
    aboutBelief: 'What we believe',
    aboutWork: 'What we do',
    aboutParticipation: 'Membership types and rights',
    currentExploration: 'Current view',
    wallHeroLead: 'A public entry point for Taiwan youth policy problems, evidence, responses and co-created drafts.',
    wallHeroText: 'Start from a theme to see drafts, related articles, system variables and evidence gaps that still need review.',
    startExploring: 'Start with themes',
    outcomeTitle: 'Current outputs',
    openTopic: 'Open theme',
    topicArgumentTitle: 'Current policy argument',
    topicArgumentLead: 'This panel turns the selected theme, subtopic and card type into readable whitepaper language. The drafts below remain the source materials.',
    reportTitle: 'Youth vision tracking reports',
    reportLead: 'Inspired by Youth2030 progress reporting, visions are checked through strategy, indicators, data, investment and accountability.',
    reportUpdated: 'Latest update',
    reportIndicators: 'Indicators',
    reportNext: 'Future tracking reference',
    disclosureTitle: 'Financial disclosure',
    disclosureKicker: 'PUBLIC ACCOUNTABILITY',
    disclosureLead: 'At this stage, the association’s income and expenses mainly come from individual membership fees and selected project funds. In accordance with the association charter, annual budgets and final accounts are reviewed by supervisors and directors, confirmed by the general assembly, and filed with the Ministry of the Interior.',
    disclosureCurrentPdf: 'Latest annual final accounts and cash statement',
    disclosurePdfPlaceholder: 'The latest annual final accounts and cash receipts and payments statement PDF will be embedded here once the confirmed file is available.',
    disclosureHistory: 'Past annual statements',
    disclosurePending: 'Pending',
    evidenceTitle: 'Evidence base',
    evidenceLead: 'Causal links enter the map only when they have a clear source or a traceable hypothesis; unsupported claims stay as pending variables.',
    contextTitle: 'Taiwan context and evidence',
    readPage: 'Read this page',
    backToTopics: 'Back to themes',
    jumpTopicIndex: 'Theme index',
    jumpTopicDetail: 'Current theme',
    jumpLoopIndex: 'System variables',
    jumpContribution: 'Contribution',
    loopByTopic: 'Loops by theme',
    allLoops: 'All loops',
    crossIssueLinks: 'Cross-issue links',
    topicVariables: 'Theme variables',
    openLoop: 'Open loop',
    backToLoopList: 'Back to loop list',
    selectedLoop: 'Selected loop',
    pendingVariables: 'Pending variables from drafts',
    noFilters: 'No filters applied',
    showingCards: 'Showing',
    selectedTopic: 'Theme',
    selectedType: 'Type',
    selectedFineTopic: 'Subtopic',
    resetFilters: 'Reset filters',
    cardUnit: 'cards',
    causalMapNote:
      'A real system loop needs maintained variables and causal edges. This site first shows editable variables, directions, reinforcing/balancing links and delay labels; it can later connect to Mermaid or Cytoscape.',
    language: '正體中文',
    backHome: 'Home',
  },
};

const annuals = {
  zh: [
    {
      year: '2026',
      title: '世代清倉：殼骨銘薪生存檔案',
      theme: '勞動環境、居住政策與 1990 後世代記憶',
      status: '今年年會',
      href: '#/zh/annual/2026',
    },
  ],
  en: [
    {
      year: '2026',
      title: 'Generation Clearance: Survival Archive',
      theme: 'Labor, housing and the post-1990 generational memory',
      status: 'Current edition',
      href: '#/en/annual/2026',
    },
  ],
};

const featureCards = {
  zh: [
    ['青年基本法', '推動青年發展權成為可追蹤、可當責的制度承諾。'],
    ['觀點與紀錄', '保存協會評論、活動紀錄與青年政策新聞脈絡。'],
    ['年會專區', '讓每一屆年會成為可回看、可延伸的公共資料庫。'],
    ['政策共創', '邀請青年、研究者與公民共同整理政策需求與願景。'],
  ],
  en: [
    ['Youth rights', 'Turning youth development rights into trackable public commitments.'],
    ['Viewpoints', 'Preserving commentary, records and youth policy context.'],
    ['Conference archive', 'Making each annual conference searchable and reusable.'],
    ['Policy co-creation', 'Inviting young people, researchers and citizens to co-write policy needs.'],
  ],
};

const podcastEmbeds = [
  {
    label: 'Firstory',
    url: 'https://ydasin2018avpuresponse.firstory.io/episodes',
    embedUrl: '',
  },
  {
    label: 'Spotify',
    url: 'https://open.spotify.com/show/73CsftmcLQx6uD21jzkY2J',
    embedUrl: 'https://open.spotify.com/embed/show/73CsftmcLQx6uD21jzkY2J?utm_source=generator',
  },
  {
    label: 'Apple Podcast',
    url: 'https://podcasts.apple.com/us/podcast/%E9%9D%92%E8%81%B2%E9%80%9A%E5%90%A6/id1868765158',
    embedUrl: '',
  },
];

const collaborationFlow = {
  zh: [
    ['提出稿件', '以 Markdown 新增問題、政策、預算或指標稿件。', FilePlus2],
    ['開 Pull Request', 'PR 是正式納入網站的主要入口，可被審閱、修改、合併。', GitPullRequest],
    ['編輯審閱', '檢查來源、資料品質、政策邏輯、延遲效應與利害關係人。', ClipboardCheck],
    ['合併發布', '審閱通過後進入網站、llms.txt 索引與白皮書資料圖譜。', Workflow],
  ],
  en: [
    ['Draft', 'Create a Markdown draft for a problem, policy, budget or indicator.', FilePlus2],
    ['Pull request', 'PRs are the main path for content entering the website.', GitPullRequest],
    ['Review', 'Editors check sources, evidence, policy logic, delay effects and stakeholders.', ClipboardCheck],
    ['Publish', 'Approved drafts merge into the site, llms.txt and the policy graph.', Workflow],
  ],
};

const auditUnits = {
  zh: [
    ['問題卡', '把青年真實處境寫清楚：誰受影響、痛點在哪、缺什麼資料。', SearchCheck, '問題卡'],
    ['願景卡', '描述青年想要的未來狀態，避免政策只修補眼前破洞。', Sparkles, '願景卡'],
    ['政策卡', '盤點現行政策、主管機關、法源依據、資格限制與服務流程。', FileText, '政策卡'],
    ['預算卡', '整理年度預算、補助額度、受益人數、行政成本與資源落點。', CircleDollarSign, '預算卡'],
    ['指標卡', '區分投入、產出、短期結果、長期影響，並標注可觀測資料。', Gauge, '指標卡'],
    ['資料卡', '整理可追蹤資料集、欄位、更新頻率、限制與可連接的系統變項。', Network, '資料卡'],
    ['案例卡', '整理地方青諮、青年組織、政策實驗或國內外案例。', ClipboardCheck, '案例卡'],
    ['年會回聲卡', '把年會討論回接到問題卡、願景卡或提案卡，形成下一輪修正。', Radio, '年會回聲卡'],
  ],
  en: [
    ['Problem cards', 'Clarify lived conditions, affected groups, pain points and missing data.', SearchCheck, 'problem'],
    ['Vision cards', 'Describe desired futures beyond short-term fixes.', Sparkles, 'vision'],
    ['Policy cards', 'Inventory current policies, agencies, legal basis, eligibility and service flow.', FileText, 'policy'],
    ['Budget cards', 'Track annual budgets, subsidies, beneficiaries, administrative cost and targeting.', CircleDollarSign, 'budget'],
    ['Indicator cards', 'Separate inputs, outputs, outcomes and long-term impact.', Gauge, 'indicator'],
    ['Dataset cards', 'Organize datasets, fields, update cadence, limits and connected system variables.', Network, 'dataset'],
    ['Research cards', 'Summarize research evidence, sources, methods and limits.', BookOpen, 'research'],
    ['Case cards', 'Document local councils, civic organizations, experiments or policy examples.', ClipboardCheck, 'case'],
    ['Conference echo cards', 'Connect conference discussions back to problem, vision or proposal cards.', Radio, 'conference echo'],
  ],
};

const wallResearchNotes = {
  zh: [
    {
      title: '青年基本法把青年政策推向跨部會治理',
      text: '青年基本法明定青年為 18 至 35 歲，並將青年政策白皮書、中央與地方青年事務發展會報、公共參與等制度化。共創牆因此先整理「制度承諾是否可被追蹤」。',
      source: '教育部青年發展署、行政院',
      href: 'https://www.yda.gov.tw/docDetail.aspx?docid=59323&pid=53&uid=60',
    },
    {
      title: '青年勞動資料顯示薪資、轉職與訓練需要一起看',
      text: '勞動部 113 年調查指出，15 至 29 歲青年勞工中，想轉換工作者以薪資福利不符期望為主因；未參加教育訓練者則常因工作太忙或不知道課程來源。',
      source: '勞動部 113 年 15-29 歲青年勞工就業狀況調查',
      href: 'https://www.mol.gov.tw/1607/1632/1640/79694/',
    },
    {
      title: '資料必須先回到可引用的官方數字',
      text: '共創牆目前已先把青年勞工調查、實價登錄、心理健康支持方案與青年署預算轉成初步統計與政策判讀。每張資料卡會區分資料來源、可引用數字、初步分析、資料範圍與不能推論的邊界。',
      source: '勞動部、內政部、衛生福利部、政府資料開放平臺',
      href: '#/zh/whitepaper',
    },
    {
      title: '租屋支持與心理健康都需要看可近性',
      text: '內政部租金補貼資料顯示青年是重要受益族群；衛福部心理健康支持方案則反映青壯世代對心理諮商入口的需求。共創牆會把「補貼是否抵達」與「支持是否可近」列為系統變項。',
      source: '內政部、衛生福利部公開資料',
      href: 'https://www.moi.gov.tw/News_Content.aspx?n=4&s=336918',
    },
  ],
  en: [
    {
      title: 'Youth consultation needs traceable response chains',
      text: 'The Youth Development Administration youth advisory group gathers youth opinions, proposes policy advice and builds bridges between campuses, civil society and the agency. The wall turns that mission into problem, policy, indicator and response cards.',
      source: 'Youth Development Administration youth advisory group',
      href: 'https://www.yda.gov.tw/plan.aspx?p=1058',
    },
    {
      title: 'Central youth advisory bodies are participation infrastructure',
      text: 'YDA lists the Executive Yuan youth advisory committee and the YDA youth advisory group as central youth consultation bodies. The wall can serve as a civic data layer for issue framing, evidence gaps and adoption tracking.',
      source: 'YDA current plans',
      href: 'https://www.yda.gov.tw/docDetail.aspx?docid=55886&pid=54&uid=30240',
    },
    {
      title: 'JOIN offers a vocabulary for proposal, discussion and oversight',
      text: 'Taiwan public policy participation platform JOIN organizes proposal, deliberation and oversight channels. The co-creation wall adapts that logic for youth policy editing, sources, delayed effects and whitepaper links.',
      source: 'Public Policy Online Participation Platform',
      href: 'https://join.gov.tw/',
    },
  ],
};

const topicEvidenceNotes = {
  zh: {
    青年發展權: [
      {
        title: '青年基本法已建立白皮書與會報責任',
        text: '青年基本法通過後，青年政策白皮書與青年事務發展會報成為後續追蹤重點。主題稿件會聚焦制度承諾、回應透明度與青年參與是否能被追蹤。',
        source: '行政院青年基本法政策說明',
        href: 'https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/15320224-d228-4336-9784-f61b33e12cdc',
      },
      {
        title: '青年願景應轉成可追蹤的能力條件',
        text: '共創牆把尊嚴、安居、合宜工作、健康、公共參與與世代正義寫成可追蹤的生活能力：能否負擔居住、能否承擔轉職、能否取得心理支持、能否影響政策回應。',
        source: '共創牆願景卡與官方資料卡',
        href: '#/zh/whitepaper',
      },
    ],
    公共參與: [
      {
        title: '青年諮詢需要回應與採納紀錄',
        text: '青年署青年諮詢小組任務包含蒐集青年意見與研提政策建言；共創牆把重點放在建言如何被回應、採納或修正。',
        source: '教育部青年發展署青年諮詢小組',
        href: 'https://www.yda.gov.tw/plan.aspx?p=1058',
      },
    ],
    居住與生活安全: [
      {
        title: '租金補貼資料可作為青年居住支持起點',
        text: '內政部租金補貼資料能初步觀察青年受益情形、補貼抵達與租金負擔。後續仍需補上搬遷、租屋品質與心理壓力的臺灣本土資料。',
        source: '內政部租金補貼統計',
        href: 'https://www.moi.gov.tw/News_Content.aspx?n=4&s=336918',
      },
      {
        title: '實價登錄可補上地方市場價格訊號',
        text: '政府資料開放平臺的新北市不動產實價登錄買賣資料可先做行政區、建物型態、總價與單價中位數分析；搭配租金、收入與通勤資料，才能進一步判斷青年可負擔地區。',
        source: '政府資料開放平臺不動產實價登錄資訊',
        href: 'https://data.gov.tw/dataset/139700',
      },
      {
        title: '臺灣青年居住路徑和家庭支持密切交纏',
        text: '臺灣青年住房轉銜研究指出，青年離家、租屋、購屋與家庭支持之間並非線性進程；私人租屋路徑與房屋不平等需要被放進青年政策脈絡。',
        source: 'Chang, 2023, Housing Studies',
        href: 'https://ideas.repec.org/a/taf/chosxx/v38y2023i6p1027-1049.html',
      },
    ],
    勞動與職涯: [
      {
        title: '青年勞動需要同時看薪資、轉職與訓練',
        text: '勞動部青年勞工調查指出，想轉換工作者常以薪資福利不符期望為主因；未參加訓練也和工作太忙、資訊不足有關。',
        source: '勞動部 113 年青年勞工就業狀況調查',
        href: 'https://www.mol.gov.tw/1607/1632/1640/79694/',
      },
      {
        title: '就業支持資料可追蹤尋職與穩定就業',
        text: '勞動部青年勞工調查已能看見薪資中位數、初次尋職時間、轉職原因與訓練缺口；共創牆會把這些數字轉成薪資差距、尋職困難與訓練障礙的初步分析，再接到收入安全、職涯轉換與訓練可近性。',
        source: '勞動部 113 年青年勞工就業狀況調查',
        href: 'https://www.mol.gov.tw/1607/1632/1640/79694/',
      },
    ],
    健康與照顧: [
      {
        title: '心理健康支持要看入口是否可近',
        text: '青壯世代心理健康支持方案可觀察諮商入口、合作機構、名額與轉介；主題稿件會把心理支持放回青年生活條件中討論。',
        source: '衛生福利部青壯世代心理健康支持方案',
        href: 'https://sps.mohw.gov.tw/mhs',
      },
      {
        title: '心理支持量能正在擴張，但仍需看等待與地區落差',
        text: '衛福部指出方案自 113 年 8 月上路後，至 114 年 10 月底已有超過 8 萬人、20 萬人次使用，合作機構也增加。共創牆會把這些資料放進服務量能、可近性與求助可見度。',
        source: '衛生福利部青壯世代心理健康支持方案',
        href: 'https://www.mohw.gov.tw/cp-16-85046-1.html',
      },
    ],
    政策管考: [
      {
        title: '政策管考需要資料品質與預算精準度',
        text: '青年政策若要被公眾追蹤，需要把預算、受益對象、資料限制與延遲效應放在同一套欄位中，而不是只看活動件數。',
        source: '共創牆政策稽核稿件',
        href: '#/zh/whitepaper',
      },
      {
        title: '資料來源和政策成效必須分開判讀',
        text: '政府資料與方案人次不能直接證明政策有效。共創牆會把可引用數字先做初步統計，再標明資料限制、更新頻率、年齡範圍與是否能推論到 18 至 35 歲青年。',
        source: '共創牆資料卡審閱規範',
        href: '#/zh/whitepaper',
      },
      {
        title: '參與式政策要看能否從形式賦權走到實質回應',
        text: '臺灣參與式預算研究提醒，培力與參與機制若沒有接上行政回應、預算編列與執行能力，容易停留在形式參與。這會直接影響青年是否相信參與能改變政策。',
        source: '孫煒，2019，審議式公民參與的公共賦權',
        href: 'https://scholars.lib.ntu.edu.tw/entities/publication/8df41912-4e40-4f93-ac3d-26f699b12ead',
      },
    ],
    年會與願景: [
      {
        title: '2026 年會把居住與勞動放回同一個生存問題',
        text: '「居住政策的實質剝奪」與「勞動環境的身心損耗」會共同決定青年是否能安身、工作、轉職、學習與想像未來。年會討論將被整理成可回接願景、問題、政策與資料的稿件。',
        source: '青年政策共創牆年會回聲卡',
        href: '#/zh/whitepaper',
      },
      {
        title: '年會回聲應進入後續修訂',
        text: '線上與實體共創不是留下活動花絮，而是把現場經驗轉成下一輪共創牆修訂：哪些政策需要補證據、哪些資料需要串接、哪些願景需要重新描述。',
        source: '2026 年會：世代清倉',
        href: '#/zh/annual/2026',
      },
    ],
  },
  en: {
    'Conference and vision': [
      {
        title: 'The 2026 conference reads housing and labor as one survival question',
        text: 'Housing Policy as Substantive Deprivation and Labor Conditions and Psychosocial Depletion together shape whether young people can live, work, move, learn and imagine a future. Conference discussion becomes drafts that link back to visions, problems, policies and datasets.',
        source: 'Conference echo cards',
        href: '#/en/whitepaper',
      },
      {
        title: 'Conference echoes should become revisions',
        text: 'Online and in-person co-creation are not event highlights. They become the next round of wall revisions: which policies need evidence, which datasets need connection and which visions need clearer language.',
        source: '2026 conference: Generation Clearance',
        href: '#/en/annual/2026',
      },
    ],
  },
};

const wallArticleCollections = {
  zh: {
    all: [
      '003-青-聲-通-否-青年議題意識快速評估與協會podcast企畫',
      '002-青聲通否-ep-1-出發很好-想好了再出發',
      '037-倡議青年專法-落實世代正義',
      '009-誰代表青年-導讀-青年如何公共參與',
    ],
    青年發展權: [
      '037-倡議青年專法-落實世代正義',
      '046-在青年發展之前ii-青年政策談什麼',
      '047-行政院青年發展政策綱領評析',
      '053-在青年發展之前-i-誰是青年',
    ],
    公共參與: [
      '009-誰代表青年-導讀-青年如何公共參與',
      '032-談談青諮-青諮定位-現況與夥伴之間',
      '034-青顧-青諮哪裡不一樣',
      '050-從兒少代表到青諮委員',
    ],
    居住與生活安全: [
      '040-青年洄流-真的是改變城鄉與地方創生口號的萬靈藥嗎',
      '039-地方創生-創生-了誰-來自第一線的回饋',
      '055-let-s-talk-在地青年化-vs-青年在地化',
      '052-地方創生政策的歷史重置-感覺主要發展單位還活在102年部會剛重整合併的時空環境中-滅飛計畫-二-諸神黃昏',
    ],
    勞動與職涯: [
      '029-你的勞動尊嚴嗎-談青年與勞動的距離',
      '007-青年新聞-高雄勞工局推一把-帶青年走入職場',
      '049-專案或計畫的輔導業師-真的是青年所需與有幫助的嗎',
      '036-青年與體育改革的距離-上',
    ],
    健康與照顧: [
      '018-世界心理健康日-打破迷思-從了解自身開始',
      '020-2021世界預防自殺日-創造希望-簡談自殺防治',
      '027-疫起宅在家-居家時覺得孤單-憂鬱怎麼辦',
      '026-疫起宅在家-疫情下的大專院校學生權益',
    ],
    政策管考: [
      '051-從預算淺談十年青年政策演變',
      '048-青年政策議題取材的偏頗與偏食',
      '047-行政院青年發展政策綱領評析',
      '038-中央青年專責行政機關諮詢組織演變評析',
    ],
    年會與願景: [
      '030-together-we-can-do-so-much-會內工作坊小記',
      '033-時代創造青年-青年考驗時代',
      '035-青諮-青織-在桃園',
      '031-小調查-對於青年諮詢組織的期待或想像',
    ],
  },
  en: {
    all: [],
  },
};

function parseMarkdown(source) {
  const frontmatter = {};
  let body = source.trim();

  if (body.startsWith('---')) {
    const end = body.indexOf('\n---', 3);
    if (end !== -1) {
      const raw = body.slice(3, end).trim();
      raw.split('\n').forEach((line) => {
        const [key, ...rest] = line.split(':');
        if (key && rest.length) frontmatter[key.trim()] = rest.join(':').trim();
      });
      body = body.slice(end + 4).trim();
    }
  }

  return { frontmatter, body };
}

function parseList(value) {
  return value
    ? value.split(',').map((item) => item.trim()).filter(Boolean)
    : [];
}

function parseCausalLinks(value = '', sourceTitle = '') {
  return value
    .split(';')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const [from = '', polarity = '', to = '', delay = '', evidence = '', ...noteParts] = item.split('|').map((part) => part.trim());
      return {
        from,
        polarity,
        to,
        delay,
        evidence,
        note: noteParts.join('|'),
        sourceTitle,
      };
    })
    .filter((link) => link.from && ['+', '-'].includes(link.polarity) && link.to);
}

function parseWriting(path, source) {
  const parsed = parseMarkdown(source);
  const tags = parseList(parsed.frontmatter.tags);
  const related = [parsed.frontmatter.related, parsed.frontmatter.responds_to]
    .filter(Boolean)
    .flatMap((value) => parseList(value));
  return {
    ...parsed,
    path,
    slug: path.split('/').pop().replace('.md', ''),
    title: parsed.frontmatter.title || path.split('/').pop().replace('.md', ''),
    type: parsed.frontmatter.type || '未分類',
    status: parsed.frontmatter.status || 'draft',
    author: parsed.frontmatter.author || 'community',
    updated: parsed.frontmatter.updated || '',
    related,
    tags,
    topics: parseList(parsed.frontmatter.topics),
    visions: parseList(parsed.frontmatter.visions),
    variables: parseList(parsed.frontmatter.variables),
    causalLinks: parseCausalLinks(parsed.frontmatter.causal_links, parsed.frontmatter.title || path.split('/').pop().replace('.md', '')),
  };
}

function getWhitepaperWritings(lang) {
  return Object.entries(whitepaperWritingModules[lang])
    .map(([path, source]) => parseWriting(path, source))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

const blogCategoryTranslations = {
  聽見青發協: 'Hear YDA',
  協會公告: 'Association announcement',
  青年新聞: 'Youth news',
  協會觀點: 'Association viewpoint',
  政策評論: 'Policy commentary',
  青年政策: 'Youth policy',
  青諮點點名: 'Youth advisory groups',
  開箱青諮: 'Youth advisory Q&A',
  青聲通否: 'Podcast notes',
  活動紀錄: 'Event record',
};

const blogTagTranslations = {
  聽見青發協: 'Hear YDA',
  青年政策: 'youth policy',
  青年諮詢: 'youth consultation',
  公共參與: 'public participation',
  地方創生: 'regional revitalization',
  勞動: 'labor',
  居住: 'housing',
  心理健康: 'mental health',
  青年發展: 'youth development',
  世代正義: 'generational justice',
};

function localizeBlogPost(post, lang) {
  if (lang === 'zh') return post;
  const englishPath = post.path.replace('./content/zh/blog/', './content/en/blog/');
  const englishSource = blogModules.en[englishPath];
  if (englishSource) {
    const { frontmatter, body } = parseMarkdown(englishSource);
    return {
      ...post,
      title: frontmatter.title || post.title,
      category: frontmatter.category || blogCategoryTranslations[post.category] || post.category || 'Viewpoint',
      tags: parseList(frontmatter.tags).length ? parseList(frontmatter.tags) : post.tags.map((tag) => blogTagTranslations[tag] || tag),
      excerpt: stripMarkdown(body).slice(0, 130),
      translated: true,
      translatedPath: englishPath,
    };
  }
  return {
    ...post,
    category: blogCategoryTranslations[post.category] || post.category || 'Viewpoint',
    tags: post.tags.map((tag) => blogTagTranslations[tag] || tag),
    excerpt: post.excerpt
      ? `Chinese-language article. ${post.excerpt}`
      : 'Chinese-language article from the association archive.',
    translated: false,
  };
}

function getBlogPosts(lang = 'zh') {
  return blogIndex.map((post) => localizeBlogPost(post, lang));
}

function writingMatchesTopic(writing, topicEntry) {
  if (!topicEntry) return true;
  const [topicName, topicTags] = topicEntry;
  if (writing.topics.includes(topicName)) return true;
  if (writing.topics.length > 0) return false;
  return writing.tags.some((tag) => topicTags.includes(tag));
}

function stripMarkdown(source = '') {
  const { body } = parseMarkdown(source);
  return body
    .replace(/^#+\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_>#-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function findTaiwanMandarinVoice(voices) {
  const twVoices = voices.filter((voice) => voice.lang?.toLowerCase().replace('_', '-') === 'zh-tw');
  const preferredNames = ['meijia', 'mei-jia', 'hanhan', 'google 國語', 'taiwan', 'zh-tw', '臺灣'];
  return (
    twVoices.find((voice) => preferredNames.some((name) => voice.name.toLowerCase().includes(name))) ||
    twVoices[0] ||
    null
  );
}

function findEnglishVoice(voices) {
  const enVoices = voices.filter((voice) => voice.lang?.toLowerCase().replace('_', '-').startsWith('en-'));
  const preferredNames = ['samantha', 'alex', 'daniel', 'google us english', 'microsoft aria', 'english'];
  return (
    enVoices.find((voice) => preferredNames.some((name) => voice.name.toLowerCase().includes(name))) ||
    enVoices.find((voice) => voice.lang?.toLowerCase().replace('_', '-') === 'en-us') ||
    enVoices[0] ||
    null
  );
}

function splitReadableText(source, lang) {
  const normalized = source
    .replace(/\s+/g, ' ')
    .replace(/\s+([，。！？；：、,.!?;:])/g, '$1')
    .trim();
  if (!normalized) return [];
  const locale = lang === 'zh' ? 'zh-TW' : 'en-US';
  const maxLength = lang === 'zh' ? 90 : 180;
  const sentenceSegmenter = typeof Intl?.Segmenter === 'function'
    ? new Intl.Segmenter(locale, { granularity: 'sentence' })
    : null;
  const sentences = sentenceSegmenter
    ? [...sentenceSegmenter.segment(normalized)].map(({ segment }) => segment.trim())
    : normalized.split(/(?<=[。！？.!?])\s*/).map((sentence) => sentence.trim());

  return sentences.flatMap((sentence) => {
    if (sentence.length <= maxLength) return sentence;
    const clauses = sentence.split(lang === 'zh' ? /(?<=[，；：、])/ : /(?<=[,;:])\s+/);
    const chunks = [];
    let current = '';
    clauses.forEach((clause) => {
      const next = `${current}${current && lang !== 'zh' ? ' ' : ''}${clause}`.trim();
      if (current && next.length > maxLength) {
        chunks.push(current);
        current = clause;
      } else {
        current = next;
      }
    });
    if (current) chunks.push(current);
    return chunks;
  }).filter(Boolean);
}

function getReadableSegmentsFromPage(selector, fallbackText, lang) {
  if (typeof document === 'undefined' || !selector) return splitReadableText(fallbackText, lang);
  const root = document.querySelector(selector);
  if (!root) return splitReadableText(fallbackText, lang);
  const skipSelector = [
    '.read-aloud-button',
    '[data-read-aloud-skip="true"]',
    '.floating-live-box',
    '.danmaku-stage',
    'script',
    'style',
    'noscript',
    'svg',
  ].join(',');
  const isVisible = (element) => {
    if (!element || element.nodeType !== Node.ELEMENT_NODE) return true;
    if (element.closest('[hidden], [aria-hidden="true"]')) return false;
    let current = element;
    while (current && current !== root.parentElement) {
      if (current.matches?.(skipSelector)) return false;
      const style = window.getComputedStyle(current);
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
      current = current.parentElement;
    }
    return true;
  };
  const blockSelector = 'h1, h2, h3, h4, h5, h6, p, li, blockquote, figcaption, dt, dd';
  const blocks = [...root.querySelectorAll(blockSelector)]
    .filter((element) => isVisible(element))
    .filter((element) => !element.querySelector(blockSelector))
    .map((element) => element.textContent?.trim())
    .filter(Boolean);
  const readableBlocks = blocks.length ? blocks : [root.textContent || fallbackText];
  return readableBlocks.flatMap((block) => splitReadableText(block, lang));
}

function ReadAloudButton({ text, lang, label, targetSelector }) {
  const t = dictionary[lang];
  const [speaking, setSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const speechQueue = useRef([]);
  const speechIndex = useRef(0);
  const stopped = useRef(false);
  const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const taiwanVoice = findTaiwanMandarinVoice(voices);
  const englishVoice = findEnglishVoice(voices);
  const selectedVoice = lang === 'zh' ? taiwanVoice : englishVoice;
  const canSpeak = hasSpeech && (lang === 'zh' ? Boolean(taiwanVoice) : Boolean(englishVoice));

  useEffect(() => {
    if (!hasSpeech) return undefined;
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      stopped.current = true;
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [hasSpeech]);

  const speakNext = () => {
    const readableText = speechQueue.current[speechIndex.current];
    if (!readableText || stopped.current) {
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(readableText);
    utterance.lang = lang === 'zh' ? 'zh-TW' : 'en-US';
    utterance.voice = selectedVoice;
    utterance.rate = lang === 'zh' ? 0.9 : 0.94;
    utterance.pitch = lang === 'zh' ? 1.01 : 1;
    utterance.onend = () => {
      speechIndex.current += 1;
      speakNext();
    };
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const toggle = () => {
    if (!canSpeak) return;
    if (speaking) {
      stopped.current = true;
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    speechQueue.current = getReadableSegmentsFromPage(targetSelector, text, lang);
    speechIndex.current = 0;
    stopped.current = false;
    window.speechSynthesis.cancel();
    setSpeaking(true);
    speakNext();
  };

  return (
    <button
      className="read-aloud-button"
      onClick={toggle}
      type="button"
      disabled={!canSpeak}
      title={canSpeak ? selectedVoice?.name : lang === 'zh' ? t.taiwanVoiceUnavailable : t.readUnavailable}
      aria-pressed={speaking}
    >
      {speaking ? <Square size={15} /> : <Volume2 size={17} />}
      {speaking ? t.stopReading : label || t.readAloud}
    </button>
  );
}

function Markdown({ source }) {
  const { body } = parseMarkdown(source);
  const blocks = body.split(/\n{2,}/);
  const isTableBlock = (block) => {
    const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
    return lines.length >= 2
      && lines[0].startsWith('|')
      && lines[1].startsWith('|')
      && /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(lines[1]);
  };
  const renderInline = (value, keyPrefix) => {
    const parts = [];
    const pattern = /(\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\))/g;
    let cursor = 0;
    let match = pattern.exec(value);
    while (match) {
      if (match.index > cursor) parts.push(value.slice(cursor, match.index));
      if (match[2]) {
        parts.push(<strong key={`${keyPrefix}-strong-${match.index}`}>{match[2]}</strong>);
      } else if (match[3] && match[4]) {
        parts.push(<a href={match[4]} key={`${keyPrefix}-link-${match.index}`}>{match[3]}</a>);
      }
      cursor = match.index + match[0].length;
      match = pattern.exec(value);
    }
    if (cursor < value.length) parts.push(value.slice(cursor));
    return parts;
  };
  const parseTable = (block) => {
    const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
    const splitRow = (line) => line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
    const headers = splitRow(lines[0]);
    const alignments = splitRow(lines[1]).map((cell) => {
      if (cell.startsWith(':') && cell.endsWith(':')) return 'center';
      if (cell.endsWith(':')) return 'right';
      return 'left';
    });
    const rows = lines.slice(2).map(splitRow);
    return { headers, alignments, rows };
  };

  return (
    <div className="markdown-flow">
      {blocks.map((block, index) => {
        if (block.startsWith('# ')) return <h1 key={index}>{block.slice(2)}</h1>;
        if (block.startsWith('## ')) return <h2 key={index}>{block.slice(3)}</h2>;
        if (block.startsWith('### ')) return <h3 key={index}>{block.slice(4)}</h3>;
        if (isTableBlock(block)) {
          const { headers, alignments, rows } = parseTable(block);
          return (
            <div className="markdown-table-wrap" key={index}>
              <table>
                <thead>
                  <tr>
                    {headers.map((header, cellIndex) => (
                      <th key={header || cellIndex} style={{ textAlign: alignments[cellIndex] }}>
                        {renderInline(header, `${index}-head-${cellIndex}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr key={`${index}-row-${rowIndex}`}>
                      {headers.map((_, cellIndex) => (
                        <td key={`${rowIndex}-${cellIndex}`} style={{ textAlign: alignments[cellIndex] }}>
                          {renderInline(row[cellIndex] || '', `${index}-${rowIndex}-${cellIndex}`)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (block.split('\n').every((line) => line.startsWith('- '))) {
          return (
            <ul key={index}>
              {block.split('\n').map((line, lineIndex) => (
                <li key={`${index}-${lineIndex}`}>{renderInline(line.slice(2), `${index}-li-${lineIndex}`)}</li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{renderInline(block, `${index}-p`)}</p>;
      })}
    </div>
  );
}

const writingDashboards = {
  zh: {
    '004-youth-policy-budget-audit': {
      label: '預算配置儀表板',
      summary: '把 115 年青年署預算案先轉成可比較的資源配置訊號；這不是成效判定，而是後續追蹤預算是否連到青年結果的基準。',
      metrics: [
        { value: '258,386', unit: '千元', label: '青年生涯輔導', note: '約為一般行政 2.49 倍' },
        { value: '212,784', unit: '千元', label: '國際及體驗學習獎補助費', note: '其中 87.4% 連到國際與壯遊體驗' },
        { value: '115,000', unit: '千元', label: '教育與就業儲蓄帳戶', note: '約為青年生涯輔導 44.5%' },
        { value: '75,000', unit: '千元', label: '地方創生年度編列', note: '約占總經費 3.2 億元的 23.4%' },
      ],
      bars: [
        { label: '青年生涯輔導', value: 258.386, display: '2.58 億元', max: 258.386 },
        { label: '國際及體驗學習獎補助費', value: 212.784, display: '2.13 億元', max: 258.386 },
        { label: '教育與就業儲蓄帳戶', value: 115, display: '1.15 億元', max: 258.386 },
        { label: '一般行政', value: 103.908, display: '1.04 億元', max: 258.386 },
        { label: '地方創生年度編列', value: 75, display: '0.75 億元', max: 258.386 },
      ],
      caveat: '預算案只能說明資源配置，不能直接代表青年受益。需再接決算、補助名冊、18-35 歲受益者與政策結果。',
    },
    '019-dataset-real-price-registration': {
      label: '居住市場資料儀表板',
      summary: '以政府資料開放平臺連結的新北市買賣案件 CSV 做初步統計，呈現地方市場價格訊號與行政區落差。',
      metrics: [
        { value: '47,110', unit: '筆', label: '買賣案件', note: '涵蓋 29 個行政區' },
        { value: '1,368', unit: '萬元', label: '總價中位數', note: '全體買賣案件' },
        { value: '138,155.5', unit: '元/平方公尺', label: '單價中位數', note: '全體買賣案件' },
        { value: '41,080', unit: '筆', label: '住宅類案件', note: '住宅類總價中位數 1,450 萬元' },
      ],
      bars: [
        { label: '永和區', value: 182634, display: '182,634 元/平方公尺', max: 182634 },
        { label: '板橋區', value: 173916, display: '173,916 元/平方公尺', max: 182634 },
        { label: '三重區', value: 171528, display: '171,528 元/平方公尺', max: 182634 },
        { label: '中和區', value: 162527, display: '162,527 元/平方公尺', max: 182634 },
        { label: '萬里區', value: 31799, display: '31,799 元/平方公尺', max: 182634 },
      ],
      caveat: '這是新北市買賣資料，不是全臺租屋資料。青年居住分析仍需租賃實價、租金補貼、18-35 歲收入與通勤資料。',
    },
    '020-dataset-youth-employment-support': {
      label: '青年就業資料儀表板',
      summary: '把勞動部 113 年青年勞工調查轉成早期職涯、薪資與訓練障礙的政策訊號。',
      metrics: [
        { value: '199.6', unit: '萬人', label: '113 年青年就業者', note: '較 103 年減少 10.3 萬人，約 4.9%' },
        { value: '3.1', unit: '萬元', label: '月經常性薪資中位數', note: '15-29 歲受僱青年員工' },
        { value: '24.7', unit: '%', label: '職涯方向不清風險粗估', note: '初次尋職困難 × 不知道適合工作' },
        { value: '18.1', unit: '%', label: '待遇造成轉職壓力粗估', note: '想轉職 × 薪資福利不符期望' },
      ],
      bars: [
        { label: '25-29 歲平均薪資', value: 3.9, display: '3.9 萬元', max: 3.9 },
        { label: '25-29 歲薪資中位數', value: 3.4, display: '3.4 萬元', max: 3.9 },
        { label: '未滿 25 歲薪資中位數', value: 2.8, display: '2.8 萬元', max: 3.9 },
        { label: '未滿 25 歲平均薪資', value: 2.7, display: '2.7 萬元', max: 3.9 },
      ],
      caveat: '調查年齡為 15-29 歲，尚不能完整代表青年基本法 18-35 歲。30-35 歲與跨資料交叉分析仍需補齊。',
    },
    '021-dataset-mental-health-access': {
      label: '心理健康服務儀表板',
      summary: '把青壯世代心理健康支持方案的使用量、服務量能與預算轉成可近性判讀。',
      metrics: [
        { value: '8', unit: '萬人以上', label: '方案使用者', note: '113/8 至 114/10 底' },
        { value: '20', unit: '萬人次以上', label: '服務使用人次', note: '平均至少約 2.5 人次/人' },
        { value: '17.8', unit: '%', label: '合作機構成長率', note: '523 家增至 616 家' },
        { value: '3.5', unit: '億元', label: '115 年預算', note: '以 20 萬人次壓力測試約 1,750 元/人次' },
      ],
      bars: [
        { label: '合作機構 114 年', value: 616, display: '616 家', max: 616 },
        { label: '合作機構 113 年', value: 523, display: '523 家', max: 616 },
        { label: '免費諮商上限', value: 3, display: '3 次/人', max: 3 },
        { label: '平均使用粗估', value: 2.5, display: '至少 2.5 人次/人', max: 3 },
      ],
      caveat: '方案範圍為 15-45 歲，公開總量不能直接代表 18-35 歲青年。仍需年齡、縣市、等待時間、完成率與轉介結果。',
    },
  },
  en: {
    '004-youth-policy-budget-audit': {
      label: 'Budget Allocation Dashboard',
      summary: 'Converts the 2026 YDA budget proposal into comparable resource signals. This is a baseline for tracking whether budgets later connect to youth outcomes.',
      metrics: [
        { value: '258.386', unit: 'NT$ million', label: 'Youth career guidance', note: 'About 2.49 times general administration' },
        { value: '212.784', unit: 'NT$ million', label: 'International and experiential learning grants', note: '87.4% linked to international and experiential learning' },
        { value: '115', unit: 'NT$ million', label: 'Education and employment savings account', note: 'About 44.5% of youth career guidance' },
        { value: '75', unit: 'NT$ million', label: 'Local revitalization in 2026', note: '23.4% of NT$320 million total project cost' },
      ],
      bars: [
        { label: 'Youth career guidance', value: 258.386, display: 'NT$258.386m', max: 258.386 },
        { label: 'International and experiential learning grants', value: 212.784, display: 'NT$212.784m', max: 258.386 },
        { label: 'Education and employment savings account', value: 115, display: 'NT$115m', max: 258.386 },
        { label: 'General administration', value: 103.908, display: 'NT$103.908m', max: 258.386 },
        { label: 'Local revitalization in 2026', value: 75, display: 'NT$75m', max: 258.386 },
      ],
      caveat: 'Budget proposals show allocation, not youth benefit. Final accounts, grant records, 18-35 beneficiary data and outcomes are still required.',
    },
    '019-dataset-real-price-registration': {
      label: 'Housing Market Data Dashboard',
      summary: 'Uses New Taipei City sales transaction CSV data linked from the open-data portal to show local price signals and district differences.',
      metrics: [
        { value: '47,110', unit: 'records', label: 'Sales transactions', note: 'Across 29 districts' },
        { value: '13.68', unit: 'NT$ million', label: 'Median total price', note: 'All sales transactions' },
        { value: '138,155.5', unit: 'NT$/m²', label: 'Median unit price', note: 'All sales transactions' },
        { value: '41,080', unit: 'records', label: 'Residential transactions', note: 'Residential median total price NT$14.5m' },
      ],
      bars: [
        { label: 'Yonghe', value: 182634, display: 'NT$182,634/m²', max: 182634 },
        { label: 'Banqiao', value: 173916, display: 'NT$173,916/m²', max: 182634 },
        { label: 'Sanchong', value: 171528, display: 'NT$171,528/m²', max: 182634 },
        { label: 'Zhonghe', value: 162527, display: 'NT$162,527/m²', max: 182634 },
        { label: 'Wanli', value: 31799, display: 'NT$31,799/m²', max: 182634 },
      ],
      caveat: 'This is New Taipei sales data, not national rental data. Youth housing analysis still needs rental prices, rent subsidies, 18-35 income and commuting data.',
    },
    '020-dataset-youth-employment-support': {
      label: 'Youth Employment Dashboard',
      summary: 'Turns the Ministry of Labor youth worker survey into signals on early career, wages and training barriers.',
      metrics: [
        { value: '1.996', unit: 'million', label: 'Employed young people in 2024', note: 'Down 103,000, or about 4.9%, from 2014' },
        { value: '31,000', unit: 'NT$/month', label: 'Median regular monthly wage', note: 'Employees aged 15-29' },
        { value: '24.7', unit: '%', label: 'Rough career-direction risk', note: 'First-job difficulty × unclear suitable work' },
        { value: '18.1', unit: '%', label: 'Rough pay-related job-change pressure', note: 'Want to change jobs × wages and benefits below expectation' },
      ],
      bars: [
        { label: 'Average wage, ages 25-29', value: 3.9, display: 'NT$39,000', max: 3.9 },
        { label: 'Median wage, ages 25-29', value: 3.4, display: 'NT$34,000', max: 3.9 },
        { label: 'Median wage, under 25', value: 2.8, display: 'NT$28,000', max: 3.9 },
        { label: 'Average wage, under 25', value: 2.7, display: 'NT$27,000', max: 3.9 },
      ],
      caveat: 'The survey covers ages 15-29, not the full 18-35 definition. Data for ages 30-35 and cross-dataset analysis are still required.',
    },
    '021-dataset-mental-health-access': {
      label: 'Mental Health Access Dashboard',
      summary: 'Turns program use, service capacity and budget figures into an access-focused reading.',
      metrics: [
        { value: '80,000+', unit: 'people', label: 'Program users', note: 'Aug. 2024 to end of Oct. 2025' },
        { value: '200,000+', unit: 'visits', label: 'Service use', note: 'At least about 2.5 visits per user' },
        { value: '17.8', unit: '%', label: 'Partner institution growth', note: 'From 523 to 616 institutions' },
        { value: '350', unit: 'NT$ million', label: '2026 budget', note: 'Stress-test denominator: about NT$1,750 per visit' },
      ],
      bars: [
        { label: 'Partner institutions in 2025', value: 616, display: '616', max: 616 },
        { label: 'Partner institutions in 2024', value: 523, display: '523', max: 616 },
        { label: 'Free-session ceiling', value: 3, display: '3 sessions/person', max: 3 },
        { label: 'Rough average use', value: 2.5, display: 'at least 2.5 visits/person', max: 3 },
      ],
      caveat: 'The program covers ages 15-45. Public totals cannot directly represent ages 18-35 without age, county, waiting-time, completion and referral data.',
    },
  },
};

function WritingDataDashboard({ writing, lang }) {
  const dashboard = writingDashboards[lang]?.[writing?.slug];
  if (!dashboard) return null;
  const icon = writing.type?.includes('預算') || writing.type === 'budget' ? CircleDollarSign : BarChart3;

  return (
    <section className="writing-data-dashboard" aria-label={dashboard.label}>
      <div className="dashboard-heading">
        <div>
          <span>{dashboard.label}</span>
          <h3>{lang === 'zh' ? '核心數字先讀' : 'Key Numbers First'}</h3>
        </div>
        {React.createElement(icon, { size: 26 })}
      </div>
      <p>{dashboard.summary}</p>
      <div className="dashboard-metrics">
        {dashboard.metrics.map((metric) => (
          <article key={`${metric.label}-${metric.value}`} className="dashboard-metric">
            <strong>
              {metric.value}
              <span>{metric.unit}</span>
            </strong>
            <h4>{metric.label}</h4>
            <p>{metric.note}</p>
          </article>
        ))}
      </div>
      <div className="dashboard-bar-panel">
        <div className="dashboard-panel-title">
          <LineChart size={18} />
          <strong>{lang === 'zh' ? '比較視圖' : 'Comparison View'}</strong>
        </div>
        <div className="dashboard-bars">
          {dashboard.bars.map((bar) => {
            const max = bar.max || Math.max(...dashboard.bars.map((item) => item.value));
            const width = Math.max(5, Math.min(100, (bar.value / max) * 100));
            return (
              <div className="dashboard-bar-row" key={bar.label}>
                <div>
                  <span>{bar.label}</span>
                  <strong>{bar.display}</strong>
                </div>
                <div className="dashboard-bar-track" aria-hidden="true">
                  <span style={{ width: `${width}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <aside className="dashboard-caveat">
        <TrendingUp size={18} />
        <p>{dashboard.caveat}</p>
      </aside>
    </section>
  );
}

function getRoute() {
  const cleaned = window.location.hash.replace(/^#\/?/, '');
  const [maybeLang, maybePage, maybeSlug] = cleaned.split('/');
  const lang = maybeLang === 'en' ? 'en' : 'zh';
  return { lang, page: maybePage || 'home', slug: maybeSlug || '' };
}

function Header({ lang, page, onNavigate, onLanguageToggle }) {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const t = dictionary[lang];
  const menuLabel = lang === 'zh' ? '開啟導覽選單' : 'Open navigation menu';
  const closeMenuLabel = lang === 'zh' ? '關閉導覽選單' : 'Close navigation menu';
  const languageLabel = lang === 'zh' ? '切換語言至 English' : 'Switch language to 正體中文';

  useEffect(() => {
    if (!open) return undefined;

    const backgroundElements = [
      ...document.querySelectorAll('.official-site > :not(.site-header), .site-header > :not(.mobile-panel)'),
    ];
    const previousStates = backgroundElements.map((element) => ({
      element,
      ariaHidden: element.getAttribute('aria-hidden'),
      inert: element.hasAttribute('inert'),
    }));
    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    backgroundElements.forEach((element) => {
      element.setAttribute('aria-hidden', 'true');
      element.setAttribute('inert', '');
    });
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    closeButtonRef.current?.focus();

    return () => {
      previousStates.forEach(({ element, ariaHidden, inert }) => {
        if (ariaHidden === null) element.removeAttribute('aria-hidden');
        else element.setAttribute('aria-hidden', ariaHidden);
        if (inert) element.setAttribute('inert', '');
        else element.removeAttribute('inert');
      });
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      menuButton?.focus();
    };
  }, [open]);

  const links = t.nav.map(([id, label]) => (
    <button
      className={page === id ? 'nav-link active' : 'nav-link'}
      key={id}
      onClick={() => {
        onNavigate(id);
        setOpen(false);
      }}
    >
      {label}
    </button>
  ));

  return (
    <header className="site-header">
      <button className="brand" onClick={() => onNavigate('home')} aria-label={t.backHome}>
        <span className="brand-mark">
          <img src="./logo.webp" alt="" />
        </span>
        <span>
          <strong>{t.siteName}</strong>
          <small>{t.tagline}</small>
        </span>
      </button>
      <nav className="desktop-nav">{links}</nav>
      <div className="header-actions">
        <button className="language-button" onClick={onLanguageToggle} aria-label={languageLabel}>
          <Globe2 size={16} aria-hidden="true" />
          <span>{t.language}</span>
        </button>
        <button
          className="menu-button"
          onClick={() => setOpen(true)}
          aria-label={menuLabel}
          aria-controls="mobile-navigation-panel"
          aria-expanded={open}
          ref={menuButtonRef}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>
      {open && (
        <div
          className="mobile-panel"
          id="mobile-navigation-panel"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'zh' ? '網站導覽' : 'Site navigation'}
        >
          <button className="close-button" onClick={() => setOpen(false)} aria-label={closeMenuLabel} ref={closeButtonRef}>
            <X size={22} aria-hidden="true" />
          </button>
          {links}
        </div>
      )}
    </header>
  );
}

function Home({ lang, onNavigate }) {
  const t = dictionary[lang];
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <img className="hero-logo" src="./logo.webp" alt="" />
          <h1>{t.siteName}</h1>
          <p>{t.intro}</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => onNavigate('whitepaper')}>
              {t.primaryCta}
              <ArrowRight size={18} />
            </button>
            <button className="secondary-button" onClick={() => onNavigate('annual')}>
              {t.secondaryCta}
              <CalendarDays size={18} />
            </button>
            <a className="secondary-button join-button" href={membershipFormUrl} target="_blank" rel="noreferrer">
              {t.joinCta}
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
        <div className="signal-board" aria-hidden="true">
          <div className="signal-line top" />
          <div className="signal-kicker">YOUTH DEVELOPMENT RIGHTS</div>
          <div className="signal-title">{t.coreTagline}</div>
          <div className="signal-grid">
            {t.coreAxes.map((axis) => (
              <span key={axis}>{axis}</span>
            ))}
          </div>
          <div className="signal-line" />
        </div>
      </section>
      <section className="feature-band">
        {featureCards[lang].map(([title, text]) => (
          <article key={title} className="feature-card">
            <Sparkles size={18} />
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </>
  );
}

function ArticlePage({ lang, page }) {
  if (page === 'about') return <AboutPage lang={lang} />;

  const { frontmatter } = parseMarkdown(content[lang][page]);
  const icons = {
    about: Network,
    viewpoints: MessageSquareText,
    podcast: Mic2,
    contact: Mail,
  };
  const Icon = icons[page] || FileText;

  return (
    <main className="article-page">
      <div className="page-heading">
        <Icon size={30} />
        <div>
          <p>{frontmatter.kicker}</p>
          <h1>{frontmatter.title}</h1>
        </div>
      </div>
      <ReadAloudButton text={`${frontmatter.title}. ${stripMarkdown(content[lang][page])}`} lang={lang} targetSelector=".article-page" />
      <Markdown source={content[lang][page]} />
    </main>
  );
}

function BrandMark({ label }) {
  return <span className="social-brand-mark" aria-hidden="true">{label}</span>;
}

function ContactPage({ lang }) {
  const t = dictionary[lang];
  const { frontmatter } = parseMarkdown(content[lang].contact);
  const isZh = lang === 'zh';
  const intro = isZh
    ? '歡迎青年夥伴、研究者、媒體、學校、公民團體與我們聯繫。無論是活動合作、政策研究、Podcast 訪談、專欄投稿或倡議串連，都可以先透過下方管道與協會聯絡。'
    : 'We welcome young people, researchers, media, schools and civic groups to contact us for event partnerships, policy research, podcast interviews, essays and advocacy collaboration.';
  const collaborations = isZh
    ? [
      ['年會協力、講者邀請與議題工作坊', CalendarDays],
      ['青年政策研究、資料整理與共同倡議', SearchCheck],
      ['Podcast 訪談、專欄投稿與媒體合作', Mic2],
    ]
    : [
      ['Conference partnerships, speakers and issue workshops', CalendarDays],
      ['Youth policy research, data work and advocacy', SearchCheck],
      ['Podcast interviews, essays and media collaboration', Mic2],
    ];
  const channels = [
    { label: 'Email', value: 'ydasin@ydasin.org', href: 'mailto:ydasin@ydasin.org', icon: <Mail size={22} /> },
    { label: 'Facebook', value: 'yda2018', href: 'https://www.facebook.com/yda2018', icon: <BrandMark label="f" /> },
    { label: 'Instagram', value: '@ydasin2018', href: 'https://www.instagram.com/ydasin2018', icon: <BrandMark label="IG" /> },
    { label: 'Mastodon', value: '@ydasin2018', href: 'https://mastodon.social/@ydasin2018', icon: <BrandMark label="M" /> },
  ];
  const readText = `${frontmatter.title}. ${intro}. ${collaborations.map(([item]) => item).join('。')}. ${channels.map((channel) => `${channel.label}: ${channel.value}`).join('。')}`;

  return (
    <main className="article-page contact-page">
      <div className="page-heading">
        <Mail size={30} />
        <div>
          <p>{frontmatter.kicker}</p>
          <h1>{frontmatter.title}</h1>
        </div>
      </div>
      <ReadAloudButton text={readText} lang={lang} targetSelector=".contact-page" />
      <section className="contact-intro">
        <p>{intro}</p>
      </section>
      <section className="contact-section">
        <div className="section-title-row compact">
          <div>
            <p>{isZh ? 'Collaboration' : 'Collaboration'}</p>
            <h2>{isZh ? '合作類型' : 'Ways to collaborate'}</h2>
          </div>
        </div>
        <div className="contact-collab-grid">
          {collaborations.map(([item, icon]) => (
            <article key={item}>
              {React.createElement(icon, { size: 18 })}
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="contact-section">
        <div className="section-title-row compact">
          <div>
            <p>{isZh ? 'Channels' : 'Channels'}</p>
            <h2>{isZh ? '聯絡方式' : 'Contact channels'}</h2>
          </div>
        </div>
        <div className="social-icon-grid" aria-label={isZh ? '社群與聯絡連結' : 'Social and contact links'}>
          {channels.map((channel) => (
            <a href={channel.href} target={channel.href.startsWith('mailto:') ? undefined : '_blank'} rel={channel.href.startsWith('mailto:') ? undefined : 'noreferrer'} key={channel.label}>
              {channel.icon}
              <span>
                <strong>{channel.label}</strong>
                <small>{channel.value}</small>
              </span>
            </a>
          ))}
        </div>
      </section>
      <section className="contact-join">
        <div>
          <p>{isZh ? 'Membership' : 'Membership'}</p>
          <h2>{isZh ? '加入我們' : 'Join us'}</h2>
          <span>{isZh ? '認同青年發展權與青年政策倡議的夥伴，歡迎填寫入會表單。' : 'Partners who support youth development rights and youth policy advocacy are welcome to apply for membership.'}</span>
        </div>
        <a className="primary-button join-button" href={membershipFormUrl} target="_blank" rel="noreferrer">
          {t.joinCta}
          <ExternalLink size={18} />
        </a>
      </section>
    </main>
  );
}

function AboutPage({ lang }) {
  const t = dictionary[lang];
  const { frontmatter } = parseMarkdown(content[lang].about);
  const isZh = lang === 'zh';
  const belief = isZh
    ? ['青年政策應該從真實生活處境出發，而不是只停留在口號。', '公共討論需要開放資料、可追溯版本與可被檢驗的論述。', '世代經驗值得被保存，也需要被轉譯成制度設計。']
    : ['Youth policy should begin from lived conditions, not slogans.', 'Public debate needs open data, traceable versions and testable arguments.', 'Generational experience should be preserved and translated into institutions.'];
  const work = isZh
    ? ['舉辦年會與政策工作坊，整理青年議題的共同語言。', '發布協會觀點與 Podcast，讓公共議題更容易被理解與參與。', '推動青年政策共創，邀請青年、研究者與實務工作者共同書寫。']
    : ['Host conferences and policy workshops to build shared language.', 'Publish viewpoints and podcasts that make public issues easier to enter.', 'Invite young people, researchers and practitioners to co-create youth policy.'];
  const orgTabs = isZh
    ? [
      ['board', '理監事'],
      ['secretariat', '秘書處'],
    ]
    : [
      ['board', 'Board and supervisors'],
      ['secretariat', 'Secretariat'],
    ];
  const boardTerms = isZh
    ? [
      {
        id: '4',
        label: '第四屆',
        board: [
          ['理事長', ['詹培昕']],
          ['常務理事', ['張宇文', '楊昀臻']],
          ['常務監事', ['吳律德']],
          ['理事', ['李昀城', '黃意晴', '黃精豪', '涂菀茜', '馬瑞成', '謝佩玲']],
          ['監事', ['林希同', '陳泓元']],
        ],
      },
      {
        id: '3',
        label: '第三屆',
        board: [
          ['理事長', ['詹培昕']],
          ['常務理事', ['吳律德', '賴建宏']],
          ['理事', ['涂菀茜', '黃偉翔', '楊昀臻', '馬瑞成', '黃意晴', '謝佩玲']],
          ['常務監事', ['曾廣芝']],
          ['監事', ['林希同', '張宇文']],
        ],
      },
      {
        id: '2',
        label: '第二屆',
        board: [
          ['理事長', ['吳律德']],
          ['常務理事', ['詹培昕', '張斐昕']],
          ['理事', ['林希同', '黃偉翔', '陳嘉緯', '黃意晴', '楊昀臻', '謝佩玲']],
          ['常務監事', ['賴建宏']],
          ['監事', ['吳馨如', '蔡宗杭']],
        ],
      },
      {
        id: '1',
        label: '第一屆',
        board: [
          ['理事長', ['吳律德']],
          ['常務理事', ['吳馨如', '林冠亨']],
          ['理事', ['張斐昕', '鄭予彤', '蔡宗杭', '黃意晴', '謝佩玲', '王品超']],
          ['常務監事', ['詹培昕']],
          ['監事', ['林希同', '陳嘉緯']],
          ['理事會常設委員會', [
            { name: '招募委員會', chair: '曾廣芝' },
            { name: '研究委員會', chair: '林冠亨' },
            { name: '遊說委員會', chair: '蔡宗杭' },
          ], 'committees'],
        ],
      },
    ]
    : [
      {
        id: '4',
        label: '4th term',
        board: [
          ['Chairperson', ['Aaron Chan']],
          ['Executive directors', ['Chang Yu-wen', 'Yang Yun-chen']],
          ['Executive supervisor', ['Wu Lu-te']],
          ['Directors', ['Lee Yun-cheng', 'Huang Yi-ching', 'Huang Ching-hao', 'Tu Wan-chien', 'Ma Jui-cheng', 'Hsieh Pei-ling']],
          ['Supervisors', ['Lin Hsi-tung', 'Chen Hung-yuan']],
        ],
      },
      {
        id: '3',
        label: '3rd term',
        board: [
          ['Chairperson', ['Aaron Chan']],
          ['Executive directors', ['Wu Lu-te', 'Lai Chien-hung']],
          ['Directors', ['Tu Wan-chien', 'Huang Wei-hsiang', 'Yang Yun-chen', 'Ma Jui-cheng', 'Huang Yi-ching', 'Hsieh Pei-ling']],
          ['Executive supervisor', ['KC Tseng']],
          ['Supervisors', ['Lin Hsi-tung', 'Chang Yu-wen']],
        ],
      },
      {
        id: '2',
        label: '2nd term',
        board: [
          ['Chairperson', ['Wu Lu-te']],
          ['Executive directors', ['Aaron Chan', 'Chang Fei-hsin']],
          ['Directors', ['Lin Hsi-tung', 'Huang Wei-hsiang', 'Chen Chia-wei', 'Huang Yi-ching', 'Yang Yun-chen', 'Hsieh Pei-ling']],
          ['Executive supervisor', ['Lai Chien-hung']],
          ['Supervisors', ['Wu Hsin-ju', 'Tsai Tsung-hang']],
        ],
      },
      {
        id: '1',
        label: '1st term',
        board: [
          ['Chairperson', ['Wu Lu-te']],
          ['Executive directors', ['Wu Hsin-ju', 'Lin Kuan-heng']],
          ['Directors', ['Chang Fei-hsin', 'Cheng Yu-tung', 'Tsai Tsung-hang', 'Huang Yi-ching', 'Hsieh Pei-ling', 'Wang Pin-chao']],
          ['Executive supervisor', ['Aaron Chan']],
          ['Supervisors', ['Lin Hsi-tung', 'Chen Chia-wei']],
          ['Standing Committees of the Board', [
            { name: 'Recruitment Committee', chair: 'KC Tseng' },
            { name: 'Research Committee', chair: 'Lin Kuan-heng' },
            { name: 'Lobbying Committee', chair: 'Tsai Tsung-hang' },
          ], 'committees'],
        ],
      },
    ];
  const secretariatTerms = isZh
    ? [
      { id: '4', secretariat: [['秘書長', ['曾廣芝']], ['秘書處工作小組', ['年會籌備核心小組']]] },
      { id: '3', secretariat: [['秘書長', ['黃精豪']], ['副秘書長', ['陳泓元']]] },
      { id: '2', secretariat: [['秘書長', ['曾廣芝']], ['秘書處工作小組', ['社群實驗工作小組']]] },
      { id: '1', secretariat: [['秘書長', ['曾廣芝']]] },
    ]
    : [
      { id: '4', secretariat: [['Secretary-general', ['KC Tseng']], ['Secretariat working group', ['Annual conference core preparation group']]] },
      { id: '3', secretariat: [['Secretary-general', ['Huang Ching-hao']], ['Deputy secretary-general', ['Chen Hung-yuan']]] },
      { id: '2', secretariat: [['Secretary-general', ['KC Tseng']], ['Secretariat working group', ['Community experiment working group']]] },
      { id: '1', secretariat: [['Secretary-general', ['KC Tseng']]] },
    ];
  const membershipCards = isZh
    ? [
      {
        title: '個人會員',
        fee: '入會費 200 元、常年會費 200 元；未滿 25 歲者各 100 元',
        items: ['贊同本會宗旨', '年滿 18 歲', '填具入會申請書', '經理事會通過', '享有選舉權、被選舉權、罷免權、提案權與表決權', '受邀參與本會活動'],
      },
      {
        title: '團體會員',
        fee: '入會費 200 元、常年會費 200 元',
        items: ['贊同本會宗旨的機構或團體', '填具入會申請書', '經理事會通過', '推派滿 18 歲代表 1 人', '享有選舉權、被選舉權、罷免權、提案權與表決權', '受邀參與本會活動'],
      },
      {
        title: '贊助會員',
        fee: '以定期或單次捐款支持；如申請成為會員，入會費與常年會費依會員類別辦理',
        items: ['贊同本會宗旨', '個人或團體皆可申請', '填具入會申請書', '經理事會通過', '受邀參與本會活動', '得列席本會會員大會'],
      },
      {
        title: '預備會員',
        items: ['贊同本會宗旨', '未滿 18 歲', '填具入會申請書', '經理事會通過', '受邀參與本會活動', '得列席本會會員大會'],
      },
    ]
    : [
      {
        title: 'Individual members',
        fee: 'Admission fee NT$200 and annual fee NT$200; members under 25 pay NT$100 for each.',
        items: ['Support the association mission', 'Age 18 or above', 'Submit an application', 'Approved by the board', 'Voting, election, recall, proposal and resolution rights', 'Invited to association activities'],
      },
      {
        title: 'Organization members',
        fee: 'Admission fee NT$200 and annual fee NT$200.',
        items: ['Institutions or organizations supporting the mission', 'Submit an application', 'Approved by the board', 'Appoint one representative aged 18 or above', 'Voting, election, recall, proposal and resolution rights', 'Invited to association activities'],
      },
      {
        title: 'Supporting members',
        fee: 'Support through recurring or one-time donations; membership fees follow the selected member type when applying as a member.',
        items: ['Individuals or organizations supporting the mission', 'Submit an application', 'Approved by the board', 'Invited to association activities', 'May attend the general assembly as non-voting participants'],
      },
      {
        title: 'Associate members',
        items: ['Support the association mission', 'Under age 18', 'Submit an application', 'Approved by the board', 'Invited to association activities', 'May attend the general assembly as non-voting participants'],
      },
    ];
  const [activeMembership, setActiveMembership] = useState(membershipCards[0].title);
  const [activeOrgTab, setActiveOrgTab] = useState('board');
  const [activeTerm, setActiveTerm] = useState('4');
  const activeBoardTerm = boardTerms.find((term) => term.id === activeTerm) || boardTerms[0];
  const activeSecretariatTerm = secretariatTerms.find((term) => term.id === activeTerm) || secretariatTerms[0];

  return (
    <main className="article-page about-page">
      <section className="about-hero">
        <div>
          <p>{frontmatter.kicker}</p>
          <h1>{frontmatter.title}</h1>
          <strong>{t.coreTagline}</strong>
        </div>
        <img src="./logo.webp" alt="" />
      </section>
      <ReadAloudButton text={`${frontmatter.title}. ${stripMarkdown(content[lang].about)}`} lang={lang} targetSelector=".about-page" />
      <section className="about-story">
        <p>
          {isZh
            ? '社團法人青年發展協進會成立於 2018 年，致力於確立青年權利，儲蓄未來願景以實踐青年發展權。'
            : 'The Youth Development Association was founded in 2018 to secure youth rights, invest in future visions and realize youth development rights.'}
        </p>
        <p>
          {isZh
            ? '協會從青年諮詢現場出發，持續推動青年基本法、公共參與與青年政策論述，讓青年經驗能被制度看見，也能被社會共同討論。'
            : 'Starting from youth consultation practice, the association advocates for youth legislation, public participation and policy language that makes youth experience visible.'}
        </p>
      </section>
      <section className="about-org-section">
        <div className="section-title-row compact">
          <div>
            <h2>{isZh ? '協會組織' : 'Organization'}</h2>
            <p>{isZh ? '預設顯示本屆組織資訊，可切換查看歷任理監事與秘書處資料。' : 'Current term information is shown by default, with past board and secretariat records available by term.'}</p>
          </div>
          <span>{activeBoardTerm.label}</span>
        </div>
        <div className="about-org-tabs" role="tablist" aria-label={isZh ? '協會組織子選單' : 'Organization submenu'}>
          {orgTabs.map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={activeOrgTab === id ? 'active' : ''}
              onClick={() => setActiveOrgTab(id)}
              role="tab"
              aria-selected={activeOrgTab === id}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="about-term-tabs" aria-label={isZh ? '屆次切換' : 'Term switcher'}>
          {boardTerms.map((term) => (
            <button className={activeTerm === term.id ? 'active' : ''} onClick={() => setActiveTerm(term.id)} type="button" key={term.id}>
              {term.label}
            </button>
          ))}
        </div>
        {activeOrgTab === 'board' ? (
          <div className="about-org-grid">
            {activeBoardTerm.board.map(([role, names, type]) => (
              <article key={role} className={type === 'committees' ? 'committee-card' : undefined}>
                <span>{role}</span>
                {type === 'committees' ? (
                  <div className="committee-list">
                    {names.map((committee) => (
                      <p key={committee.name}>
                        <strong>{committee.name}</strong>
                        <em>{isZh ? `主委：${committee.chair}` : `Convener: ${committee.chair}`}</em>
                      </p>
                    ))}
                  </div>
                ) : (
                  <p>{names.join('、')}</p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="about-org-grid">
            {activeSecretariatTerm.secretariat.map(([role, names]) => (
              <article key={role}>
                <span>{role}</span>
                <p>{names.join('、')}</p>
              </article>
            ))}
          </div>
        )}
      </section>
      <section className="about-grid">
        <article>
          <h2>{t.aboutBelief}</h2>
          {belief.map((item) => <p key={item}>{item}</p>)}
        </article>
        <article>
          <h2>{t.aboutWork}</h2>
          {work.map((item) => <p key={item}>{item}</p>)}
        </article>
        <article>
          <h2>{t.aboutParticipation}</h2>
          <div className="about-members">
            {membershipCards.map((card) => {
              const isActive = activeMembership === card.title;
              return (
                <section className={isActive ? 'membership-card active' : 'membership-card'} key={card.title}>
                  <button type="button" onClick={() => setActiveMembership(isActive ? '' : card.title)}>
                    <span>{card.title}</span>
                    <ChevronRight size={16} />
                  </button>
                  {isActive && (
                    <div>
                      {card.fee && <strong>{card.fee}</strong>}
                      <ul>
                        {card.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
          <a className="primary-button join-button about-join-button" href={membershipFormUrl} target="_blank" rel="noreferrer">
            {t.joinCta}
            <ExternalLink size={18} />
          </a>
        </article>
      </section>
    </main>
  );
}

function ViewpointsPage({ lang }) {
  const t = dictionary[lang];
  const { frontmatter } = parseMarkdown(content[lang].viewpoints);
  const posts = getBlogPosts(lang);
  const featured = posts.slice(0, 5);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTag, setActiveTag] = useState('all');
  const categories = [...new Set(posts.map((post) => post.category))];
  const tags = [...new Set(posts.flatMap((post) => post.tags))].slice(0, 18);
  const filteredPosts = posts.filter((post) => {
    const categoryMatches = activeCategory === 'all' || post.category === activeCategory;
    const tagMatches = activeTag === 'all' || post.tags.includes(activeTag);
    return categoryMatches && tagMatches;
  });

  return (
    <main className="article-page viewpoints-page">
      <div className="page-heading">
        <MessageSquareText size={30} />
        <div>
          <p>{frontmatter.kicker}</p>
          <h1>{frontmatter.title}</h1>
        </div>
      </div>
      <ReadAloudButton text={`${frontmatter.title}. ${stripMarkdown(content[lang].viewpoints)}`} lang={lang} targetSelector=".viewpoints-page" />
      <p className="viewpoints-lead">
        {lang === 'zh'
          ? '協會觀點收錄青年基本法、青年發展權、青年諮詢、地方治理與公共參與的短文、評論、活動紀錄與政策備忘錄。'
          : 'Viewpoints collect essays, commentary, records and policy notes on youth rights, consultation, local governance and participation.'}
      </p>
      <section className="blog-archive-section">
          <div className="section-title-row">
            <h2>{t.featuredArticles}</h2>
            <span>{featured.length} / {posts.length}</span>
          </div>
          <div className="featured-blog-grid">
            {featured.map((post) => (
              <article className="featured-blog-card" key={post.slug}>
                <span>{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href={`#/${lang}/viewpoints/${encodeURIComponent(post.slug)}`}>
                  {t.readFull}
                  <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
          <div className="section-title-row archive-title">
            <h2>{t.articleArchive}</h2>
            <span>{filteredPosts.length} articles</span>
          </div>
          <div className="blog-controls" aria-label="Blog taxonomy filters">
            <div>
              <button
                className={activeCategory === 'all' ? 'taxonomy-chip active' : 'taxonomy-chip'}
                onClick={() => setActiveCategory('all')}
              >
                {t.allCategories}
                <span>{posts.length}</span>
              </button>
              {categories.map((category) => (
                <button
                  className={activeCategory === category ? 'taxonomy-chip active' : 'taxonomy-chip'}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                  <span>{posts.filter((post) => post.category === category).length}</span>
                </button>
              ))}
            </div>
            <div>
              <button
                className={activeTag === 'all' ? 'taxonomy-chip quiet active' : 'taxonomy-chip quiet'}
                onClick={() => setActiveTag('all')}
              >
                {t.allTags}
              </button>
              {tags.map((tag) => (
                <button
                  className={activeTag === tag ? 'taxonomy-chip quiet active' : 'taxonomy-chip quiet'}
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
          <div className="blog-list">
            {filteredPosts.map((post) => (
              <article className="blog-row" key={post.slug}>
                <div className="blog-row-meta">
                  <span>{post.date}</span>
                  <strong>{post.category}</strong>
                </div>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="post-tags">
                    {post.tags.slice(0, 5).map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                </div>
                <a href={`#/${lang}/viewpoints/${encodeURIComponent(post.slug)}`}>
                  {t.readFull}
                  <ChevronRight size={16} />
                </a>
              </article>
            ))}
          </div>
      </section>
    </main>
  );
}

function BlogArticlePage({ lang, slug }) {
  const decodedSlug = decodeURIComponent(slug);
  const t = dictionary[lang];
  const sourcePost = blogIndex.find((item) => item.slug === decodedSlug);
  const post = sourcePost ? localizeBlogPost(sourcePost, lang) : null;
  const [source, setSource] = useState('');

  useEffect(() => {
    let alive = true;
    if (!sourcePost) return undefined;
    const englishPath = sourcePost.path.replace('./content/zh/blog/', './content/en/blog/');
    const englishSource = lang === 'en' ? blogModules.en[englishPath] : '';
    const loader = blogModules.zh[sourcePost.path];
    const sourcePromise = englishSource ? Promise.resolve(englishSource) : loader?.();
    if (sourcePromise) {
      sourcePromise.then((raw) => {
        if (alive) setSource(raw);
      });
    }
    return () => {
      alive = false;
    };
  }, [lang, sourcePost]);

  if (!post) {
    return (
      <main className="article-page blog-detail-page">
        <a href={`#/${lang}/viewpoints`} className="back-link">
          <ChevronRight size={16} />
          {t.backToViewpoints}
        </a>
        <h1>{lang === 'zh' ? '找不到文章' : 'Article unavailable'}</h1>
      </main>
    );
  }

  const readText = source ? `${post.title}. ${stripMarkdown(source)}` : post.title;

  return (
    <main className="article-page blog-detail-page">
      <a href={`#/${lang}/viewpoints`} className="back-link">
        <ChevronRight size={16} />
        {t.backToViewpoints}
      </a>
      <article className="blog-detail-card">
        <div className="blog-detail-meta">
          <span>{post.category}</span>
          <time dateTime={post.date}>{post.date}</time>
        </div>
        <h1>{post.title}</h1>
        <div className="post-tags">
          {post.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        <ReadAloudButton text={readText} lang={lang} targetSelector=".blog-detail-card" />
        {lang === 'en' && !post.translated && (
          <p className="translation-note">
            This archive article is currently provided in the original Chinese. English metadata is available while full article translations are prepared for review.
          </p>
        )}
        {source ? <Markdown source={source} /> : <p className="loading-text">Loading...</p>}
      </article>
    </main>
  );
}

function PodcastPage({ lang }) {
  const { frontmatter } = parseMarkdown(content[lang].podcast);

  return (
    <main className="article-page podcast-page">
      <div className="page-heading">
        <Mic2 size={30} />
        <div>
          <p>{frontmatter.kicker}</p>
          <h1>{frontmatter.title}</h1>
        </div>
      </div>
      <ReadAloudButton text={`${frontmatter.title}. ${stripMarkdown(content[lang].podcast)}`} lang={lang} targetSelector=".podcast-page" />
      <Markdown source={content[lang].podcast} />
      <section className="podcast-platforms" aria-label={lang === 'zh' ? '收聽平台' : 'Listening platforms'}>
        {podcastEmbeds.map((embed) => (
          <a className="podcast-platform-button" href={embed.url} target="_blank" rel="noreferrer" key={embed.label}>
            <span>{embed.label}</span>
            <small>{lang === 'zh' ? '收聽節目' : 'Listen'}</small>
            <ExternalLink size={15} />
          </a>
        ))}
      </section>
    </main>
  );
}

function AnnualLanding({ lang }) {
  const t = dictionary[lang];
  const annualReadText = `${t.annualTitle}. ${t.annualLead}. ${annuals[lang].map((annual) => `${annual.year} ${annual.title}. ${annual.theme}`).join(' ')}`;
  return (
    <main className="annual-page">
      <section className="page-heading wide">
        <CalendarDays size={30} />
        <div>
          <p>{t.archiveLabel}</p>
          <h1>{t.annualTitle}</h1>
        </div>
      </section>
      <ReadAloudButton text={annualReadText} lang={lang} label={t.readPage} targetSelector=".annual-page" />
      <p className="lead-text">{t.annualLead}</p>
      <div className="annual-grid">
        {annuals[lang].map((annual) => (
          <a className="annual-card" href={annual.href} key={annual.year}>
            <span>{annual.year}</span>
            <h2>{annual.title}</h2>
            <p>{annual.theme}</p>
            <strong>
              {annual.status}
              <ChevronRight size={18} />
            </strong>
          </a>
        ))}
      </div>
      <div className="annual-tools">
        <a href={`#/${lang}/annual/2026`} className="primary-button">
          {t.openArchive}
          <ExternalLink size={18} />
        </a>
        <a href="./proposal/proposal.html" target="_blank" rel="noreferrer" className="secondary-button">
          {t.proposal}
          <FileText size={18} />
        </a>
      </div>
    </main>
  );
}

function CausalLoopFigure({ loop, variableMap }) {
  const nodes = loop.variables.map((id, index) => {
    const angle = (Math.PI * 2 * index) / loop.variables.length - Math.PI / 2;
    return {
      id,
      label: variableMap[id]?.[1] || id,
      x: 50 + Math.cos(angle) * 31,
      y: 50 + Math.sin(angle) * 28,
      width: Math.min(34, Math.max(22, (variableMap[id]?.[1] || id).length * 3.2)),
    };
  });
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));

  return (
    <figure className="causal-loop-figure" aria-label={loop.name}>
      <svg viewBox="0 0 100 100" role="img">
        <defs>
          <marker id={`arrow-${loop.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        {loop.edges.map(([from, polarity, to, note], index) => {
          const a = byId[from];
          const b = byId[to];
          const midX = (a.x + b.x) / 2;
          const midY = (a.y + b.y) / 2;
          const isBalancingLoop = loop.type === '平衡環' || loop.type === 'Balancing loop';
          const lift = isBalancingLoop ? 5 : -5;
          return (
            <g className="loop-edge" key={`${from}-${to}`}>
              <path
                d={`M ${a.x} ${a.y} Q ${50 + (midX - 50) * 0.55} ${50 + (midY - 50) * 0.55 + lift} ${b.x} ${b.y}`}
                markerEnd={`url(#arrow-${loop.id})`}
              />
              <text x={midX} y={midY + (index % 2 === 0 ? -3 : 4)}>
                {polarity}
              </text>
              <title>{note}</title>
            </g>
          );
        })}
        {nodes.map((node) => (
          <g className="loop-node-svg" key={node.id}>
            <rect x={node.x - node.width / 2} y={node.y - 7} width={node.width} height="14" rx="2" />
            <text x={node.x} y={node.y + 1.5}>{node.label}</text>
          </g>
        ))}
        <g className={loop.type === '平衡環' || loop.type === 'Balancing loop' ? 'loop-type balancing' : 'loop-type reinforcing'}>
          <circle cx="50" cy="50" r="9" />
          <text x="50" y="53">{loop.id}</text>
        </g>
      </svg>
      <figcaption>
        <strong>{loop.type}</strong>
        <span>{loop.edges.map(([, polarity]) => polarity).join(' / ')}</span>
      </figcaption>
    </figure>
  );
}

function SystemLoopDiagram({ lang, activeTopic, topics = [], onSelectTopic, writings = [], onSelectWriting }) {
  const [activeVariable, setActiveVariable] = useState(causalVariables[lang][0][0]);
  const initialLoops = causalLoopStories[lang]?.length ? causalLoopStories[lang] : causalLoopStories.zh;
  const [activeLoopId, setActiveLoopId] = useState(initialLoops[0]?.id);
  const baseVariables = causalVariables[lang];
  const baseIds = new Set(baseVariables.map(([id]) => id));
  const frontmatterCausalLinks = writings.flatMap((writing) =>
    (writing.causalLinks || []).map((link) => [
      link.from,
      link.polarity,
      link.to,
      link.note || (lang === 'zh' ? `由「${link.sourceTitle}」frontmatter 提出，等待編輯者補上完整說明。` : `Proposed by "${link.sourceTitle}" frontmatter and awaiting editorial notes.`),
      link.delay || (lang === 'zh' ? '待定' : 'pending'),
      link.evidence || (lang === 'zh' ? `frontmatter / ${link.sourceTitle}` : `frontmatter / ${link.sourceTitle}`),
    ]),
  );
  const dynamicVariableIds = writings.flatMap((writing) => [
    ...writing.variables,
    ...(writing.causalLinks || []).flatMap((link) => [link.from, link.to]),
  ]);
  const dynamicVariables = [...new Set(dynamicVariableIds)]
    .filter((id) => !baseIds.has(id))
    .map((id) => [
      id,
      id.replace(/_/g, ' '),
      lang === 'zh'
        ? '這個系統變項由稿件 frontmatter 自動新增，等待編輯者補上清楚定義與因果邊。'
        : 'This system variable was added from draft frontmatter and awaits an editorial definition.',
    ]);
  const variables = [...baseVariables, ...dynamicVariables];
  const variableMap = Object.fromEntries(variables.map((variable) => [variable[0], variable]));
  const active = variableMap[activeVariable] || variables[0];
  const allCausalLinks = [...new Map(
    [...causalLinks[lang], ...frontmatterCausalLinks].map((link) => [
      `${link[0]}|${link[1]}|${link[2]}|${link[3]}`,
      link,
    ]),
  ).values()];
  const activeLinks = allCausalLinks.filter((link) => link[0] === activeVariable || link[2] === activeVariable);
  const variableWritings = writings.filter((writing) => writing.variables.includes(activeVariable));
  const loops = causalLoopStories[lang]?.length ? causalLoopStories[lang] : causalLoopStories.zh;
  const topicLoops = activeTopic ? loops.filter((loop) => loop.topics?.includes(activeTopic)) : loops;
  const activeLoop = loops.find((loop) => loop.id === activeLoopId) || loops[0];
  const pendingVariables = variables.filter(([id]) => !baseIds.has(id));
  const activeLoopNegativeCount = activeLoop.edges.filter(([, polarity]) => polarity === '-').length;
  const activeLoopComputedType = activeLoopNegativeCount % 2 === 0
    ? (lang === 'zh' ? '增強環' : 'Reinforcing loop')
    : (lang === 'zh' ? '平衡環' : 'Balancing loop');
  const activeLoopTopics = activeLoop.topics || [];
  const activeLoopTopicVariables = activeLoop.topicVariables || {};
  const relations = crossIssueRelations[lang] || [];
  const activeTopicRelations = activeTopic
    ? relations.filter((relation) => relation.fromTopic === activeTopic || relation.toTopic === activeTopic)
    : relations;
  const variableLabel = (id) => variableMap[id]?.[1] || id;
  const loopSelect = (loop, shouldScroll = false) => {
    setActiveLoopId(loop.id);
    setActiveVariable(loop.variables[0]);
    if (shouldScroll && window.matchMedia('(max-width: 980px)').matches) {
      window.setTimeout(() => {
        document.getElementById('selected-loop-workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    }
  };
  const scrollToLoopList = () => {
    document.getElementById('loop-index')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="system-loop-panel">
      <p className="causal-note">{dictionary[lang].causalMapNote}</p>
      <div className="loop-system-layout">
        <aside className="loop-navigator" id="loop-index">
          <div className="loop-navigator-head">
            <strong>{dictionary[lang].loopByTopic}</strong>
            <span>{topicLoops.length} / {loops.length}</span>
          </div>
          <div className="loop-topic-strip" aria-label={dictionary[lang].topicIndex}>
            {topics.map((topic) => (
              <button
                className={topic === activeTopic ? 'active' : ''}
                key={topic}
                onClick={() => onSelectTopic?.(topic)}
                type="button"
              >
                {topic}
                <span>{loops.filter((loop) => loop.topics?.includes(topic)).length}</span>
              </button>
            ))}
          </div>
          <strong className="loop-list-label">{activeTopic || dictionary[lang].allLoops}</strong>
          <div className="loop-story-grid">
            {loops.map((loop) => {
              const isTopicLoop = !activeTopic || loop.topics?.includes(activeTopic);
              const topicVariableIds = activeTopic ? loop.topicVariables?.[activeTopic] || [] : [];
              return (
                <button
                  key={loop.id}
                  className={[
                    activeLoop.id === loop.id ? 'loop-story-card active' : 'loop-story-card',
                    isTopicLoop ? 'topic-related' : 'cross-related',
                  ].join(' ')}
                  onClick={() => loopSelect(loop, true)}
                  type="button"
                >
                  <span>{loop.id} / {loop.type}</span>
                  <h3>{loop.name}</h3>
                  <small>{loop.topics?.join(' / ')}</small>
                  {topicVariableIds.length > 0 && (
                    <div className="loop-card-variable-list">
                      {topicVariableIds.map((id) => <b key={`${loop.id}-${activeTopic}-${id}`}>{variableLabel(id)}</b>)}
                    </div>
                  )}
                  <em>{dictionary[lang].openLoop}</em>
                </button>
              );
            })}
          </div>
          <div className="cross-issue-panel">
            <strong>{dictionary[lang].crossIssueLinks}</strong>
            {activeTopicRelations.map((relation) => (
              <button
                key={`${relation.fromTopic}-${relation.fromVariable}-${relation.toTopic}-${relation.toVariable}`}
                onClick={() => {
                  onSelectTopic?.(relation.fromTopic === activeTopic ? relation.toTopic : relation.fromTopic);
                  setActiveVariable(relation.fromVariable);
                }}
                type="button"
              >
                <span>{relation.fromTopic} → {relation.toTopic}</span>
                <div className="cross-variable-chain">
                  <strong>{variableLabel(relation.fromVariable)}</strong>
                  <b>{relation.polarity}</b>
                  <strong>{variableLabel(relation.toVariable)}</strong>
                </div>
                <small>{relation.note}</small>
                <em>{relation.delay} delay / {relation.evidence}</em>
              </button>
            ))}
          </div>
        </aside>
        <div className="selected-loop-panel" id="selected-loop-workspace">
          <CausalLoopFigure loop={activeLoop} variableMap={variableMap} />
          <div className="selected-loop-proof">
            <div className="selected-loop-toolbar">
              <span>{dictionary[lang].selectedLoop}</span>
              <button onClick={scrollToLoopList} type="button">{dictionary[lang].backToLoopList}</button>
            </div>
            <h3>{activeLoop.name}</h3>
            <div className="selected-loop-topic-tags">
              {activeLoopTopics.map((topic) => (
                <button
                  className={topic === activeTopic ? 'active' : ''}
                  key={topic}
                  onClick={() => onSelectTopic?.(topic)}
                  type="button"
                >
                  {topic}
                </button>
              ))}
            </div>
            <div className="selected-loop-variable-bridges">
              <strong>{dictionary[lang].topicVariables}</strong>
              {activeLoopTopics.map((topic) => (
                <article key={`${activeLoop.id}-${topic}`}>
                  <span>{topic}</span>
                  <div>
                    {(activeLoopTopicVariables[topic] || []).map((id) => (
                      <button
                        className={id === activeVariable ? 'active' : ''}
                        key={`${activeLoop.id}-${topic}-${id}`}
                        onClick={() => setActiveVariable(id)}
                        type="button"
                      >
                        {variableLabel(id)}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p>
              {activeLoop.text}
            </p>
            <p>
              {activeLoopComputedType === activeLoop.type
                ? lang === 'zh'
                  ? `${activeLoop.type}：${activeLoopNegativeCount} 個反向連結，符合目前環路極性判讀。`
                  : `${activeLoop.type}: ${activeLoopNegativeCount} negative link(s), matching the current loop polarity reading.`
                : lang === 'zh'
                  ? `此環路標示為 ${activeLoop.type}，但目前邊資料會被判讀為 ${activeLoopComputedType}；需優先檢查。`
                  : `This loop is labeled ${activeLoop.type}, but current edge data reads as ${activeLoopComputedType}; review is needed.`}
            </p>
            <small className="selected-loop-evidence">{activeLoop.evidence}</small>
            <div className="loop-edge-list">
              {activeLoop.edges.map(([from, polarity, to, note, delay]) => (
                <article key={`${activeLoop.id}-${from}-${to}`}>
                  <strong>{variableMap[from]?.[1] || from}</strong>
                  <b>{polarity}</b>
                  <strong>{variableMap[to]?.[1] || to}</strong>
                  <small>{delay} delay</small>
                  <p>{note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="causal-map">
        <div className="variable-cloud">
          {variables.map(([id, label]) => (
            <button
              key={id}
              className={id === activeVariable ? 'variable-node active' : 'variable-node'}
              onClick={() => setActiveVariable(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <article className="variable-detail">
          <span>{active[0]}</span>
          <h3>{active[1]}</h3>
          <p>{active[2]}</p>
          {variableWritings.length > 0 && (
            <div className="variable-writing-list">
              <strong>{lang === 'zh' ? '相關稿件' : 'Related drafts'}</strong>
              {variableWritings.map((writing) => (
                <button key={writing.slug} onClick={() => onSelectWriting?.(writing.slug)} type="button">
                  {writing.title}
                </button>
              ))}
            </div>
          )}
        </article>
      </div>
      <div className="causal-links">
        {activeLinks.map(([from, polarity, to, note, delay, evidence]) => (
          <article key={`${from}-${to}-${note}`} className="causal-link-card">
            <div>
              <strong>{variableMap[from]?.[1] || from}</strong>
              <span className={polarity === '+' ? 'positive' : 'negative'}>{polarity}</span>
              <strong>{variableMap[to]?.[1] || to}</strong>
            </div>
            <p>{note}</p>
            <small>{delay} / {evidence}</small>
          </article>
        ))}
      </div>
      {pendingVariables.length > 0 && (
        <aside className="pending-variable-note">
          <strong>{dictionary[lang].pendingVariables}</strong>
          <p>
            {pendingVariables.map(([, label]) => label).join('、')}
          </p>
        </aside>
      )}
    </div>
  );
}

function ResearchBriefing({ lang, activeTopic, writings = [], onSelectWriting }) {
  const t = dictionary[lang];
  const topicNotes = topicEvidenceNotes[lang]?.[activeTopic];
  const notes = topicNotes || wallResearchNotes[lang] || wallResearchNotes.zh;
  const sourceTypes = new Set(['政策卡', '預算卡', '指標卡', '資料卡', '研究數據卡', '案例卡']);
  const sourceCards = writings.filter((writing) => sourceTypes.has(writing.type));

  return (
    <section className="research-briefing">
      <div className="research-briefing-head">
        <span>{activeTopic || (lang === 'zh' ? 'policy x data' : 'policy x data')}</span>
        <h2>{t.contextTitle || t.researchTitle}</h2>
        <p>{t.researchLead}</p>
      </div>
      {sourceCards.length > 0 && (
        <div className="source-card-strip">
          {sourceCards.map((writing) => (
            <button key={writing.slug} onClick={() => onSelectWriting?.(writing.slug)} type="button">
              <span>{writing.type}</span>
              <strong>{writing.title}</strong>
              <small>{writing.tags.slice(0, 4).join(' / ')}</small>
            </button>
          ))}
        </div>
      )}
      <div className="research-note-grid">
        {notes.map((note) => (
          <article className="research-note-card" key={note.href}>
            <h3>{note.title}</h3>
            <p>{note.text}</p>
            <a href={note.href} target="_blank" rel="noreferrer">
              {t.researchSource}: {note.source}
              <ExternalLink size={15} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function VisionFirstSection({ lang, activeVisionId, onSelectVision, onSelectTopic, onSelectWriting }) {
  const t = dictionary[lang];
  const visions = youthPolicyVisions[lang]?.length ? youthPolicyVisions[lang] : youthPolicyVisions.zh;
  const activeVision = visions.find((vision) => vision.id === activeVisionId) || visions[0];
  const writings = getWhitepaperWritings(lang);
  const writingBySlug = Object.fromEntries(writings.map((writing) => [writing.slug, writing]));
  const selectVision = (id) => {
    onSelectVision(id);
    window.setTimeout(() => {
      document.getElementById('vision-detail-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  return (
    <section className="vision-first-section" id="vision-framework">
      <div className="section-title-row">
        <div>
          <h2>{t.visionFirstTitle}</h2>
          <p>{t.visionFirstLead}</p>
        </div>
        <span>{visions.length} visions</span>
      </div>
      <div className="vision-first-layout">
        <div className="vision-first-grid">
          {visions.map((vision) => (
            <button
              className={vision.id === activeVision.id ? 'vision-first-card active' : 'vision-first-card'}
              key={vision.id}
              onClick={() => selectVision(vision.id)}
              type="button"
            >
              <span>{vision.variables.length} {lang === 'zh' ? '個關鍵條件' : 'key conditions'}</span>
              <h3>{vision.title}</h3>
              <p>{vision.condition}</p>
              <em>{t.openVision}</em>
            </button>
          ))}
        </div>
        <article className="vision-pipeline-panel" id="vision-detail-panel">
          <span>{t.visionLinkedTopics}</span>
          <h3>{activeVision.title}</h3>
          <p>{activeVision.condition}</p>
          <div className="vision-values-box">
            <strong>{t.visionValues}</strong>
            <div>
              {activeVision.values.map((value) => <span key={value}>{value}</span>)}
            </div>
          </div>
          <div className="vision-strategy-box">
            <strong>{t.visionStrategy}</strong>
            <p>{activeVision.strategy}</p>
            <p>{activeVision.evidence}</p>
          </div>
          <div className="vision-topic-links">
            {activeVision.topics.map((topic) => (
              <button key={topic} onClick={() => onSelectTopic(topic, true)} type="button">
                {topic}
              </button>
            ))}
          </div>
          <div className="vision-source-links" aria-label={t.visionEvidence}>
            <strong>{t.visionEvidence}</strong>
            {activeVision.sourceCards.map((slug) => (
              <button key={slug} onClick={() => onSelectWriting(slug)} type="button">
                {writingBySlug[slug]?.title || slug}
              </button>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function TrackingReportSection({ lang }) {
  const t = dictionary[lang];
  const reports = trackingReports[lang] || trackingReports.zh;

  return (
    <section className="tracking-report-section" id="tracking-reports">
      <div className="section-title-row">
        <div>
          <h2>{t.reportTitle}</h2>
          <p>{t.reportLead}</p>
        </div>
        <span>{reports.length} {lang === 'zh' ? '份報告' : 'reports'}</span>
      </div>
      <div className="tracking-report-grid">
        {reports.map((report) => (
          <article key={report.title} className="tracking-report-card">
            <span>{t.reportUpdated}: {report.updated}</span>
            <h3>{report.title}</h3>
            <p>{report.text}</p>
            <strong>{t.reportIndicators}</strong>
            <ul>
              {report.indicators.map((indicator) => <li key={indicator}>{indicator}</li>)}
            </ul>
            {report.scorecard?.length > 0 && (
              <div className="tracking-scorecard" aria-label={lang === 'zh' ? '政策進展狀態' : 'Progress status'}>
                {report.scorecard.map((item) => (
                  <div key={item.label}>
                    <span>{item.status}</span>
                    <strong>{item.label}</strong>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            )}
            {report.linkSlug && (
              <a className="tracking-report-link" href={`#/${lang}/viewpoints/${encodeURIComponent(report.linkSlug)}`}>
                {report.linkLabel || (lang === 'zh' ? '閱讀完整報告' : 'Read full report')}
                <ArrowRight size={15} />
              </a>
            )}
            <small>{t.reportNext}: {report.next}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function localizeDisclosureRecord(record, lang) {
  if (lang === 'zh' || !record) return record;
  const year = record.year;
  const statusMap = {
    已上架: 'Published',
    待上架: 'Pending',
  };
  return {
    ...record,
    title: `${year} Annual Final Accounts and Cash Receipts and Payments Statement`,
    type: record.type === '現金收支表' ? 'Annual statement' : record.type,
    status: statusMap[record.status] || record.status,
    summary: record.href
      ? `${year} annual final accounts and cash receipts and payments statement is available for preview or download.`
      : `${year} annual final accounts and cash receipts and payments statement is reserved for publication after confirmation.`,
  };
}

function DisclosurePage({ lang }) {
  const t = dictionary[lang];
  const disclosure = lang === 'zh' ? disclosureZh : disclosureZh;
  const records = (disclosure.items || []).map((record) => localizeDisclosureRecord(record, lang));
  const currentRecord = records.find((item) => item.id === disclosure.current) || records[0];
  const historyRecords = records.filter((item) => item.id !== currentRecord?.id);
  const publicHref = (href = '') => {
    if (!href) return '';
    if (/^https?:\/\//.test(href) || href.startsWith('/')) return href;
    return `${import.meta.env.BASE_URL}${href}`.replace(/\/{2,}/g, '/');
  };
  const currentHref = publicHref(currentRecord?.href);
  const currentPreviewHref = publicHref(currentRecord?.preview);

  return (
    <main className="article-page disclosure-page">
      <section className="disclosure-hero">
        <div>
          <p>{t.disclosureKicker}</p>
          <h1>{t.disclosureTitle}</h1>
          <strong>{t.disclosureLead}</strong>
        </div>
        <CircleDollarSign size={48} aria-hidden="true" />
      </section>
      <ReadAloudButton
        text={`${t.disclosureTitle}. ${t.disclosureLead}. ${currentRecord?.title || t.disclosureCurrentPdf}. ${currentRecord?.summary || ''}`}
        lang={lang}
        label={t.readPage}
        targetSelector=".disclosure-page"
      />
      <section className="disclosure-current">
        <div className="section-title-row compact">
          <div>
            <h2>{currentRecord?.title || t.disclosureCurrentPdf}</h2>
            <p>{currentRecord?.summary || (lang === 'zh' ? '預留最新年度正式 PDF 嵌入區。' : 'Reserved area for the latest confirmed PDF.')}</p>
          </div>
          <span>{currentRecord?.type || 'PDF'}</span>
        </div>
        {currentPreviewHref ? (
          <figure className="pdf-preview-frame">
            <img src={currentPreviewHref} alt={currentRecord.title} loading="lazy" />
          </figure>
        ) : (
          <div className="pdf-placeholder" role="img" aria-label={t.disclosureCurrentPdf}>
            <FileText size={42} />
            <p>{currentRecord?.href ? currentHref : t.disclosurePdfPlaceholder}</p>
          </div>
        )}
        {currentHref && (
          <a className="pdf-open-link" href={currentHref} target="_blank" rel="noreferrer">
            {lang === 'zh' ? '開啟完整檔案' : 'Open full file'}
            <ExternalLink size={15} />
          </a>
        )}
      </section>
      <section className="disclosure-history">
        <div className="section-title-row compact">
          <h2>{t.disclosureHistory}</h2>
          <span>{records.length} {lang === 'zh' ? '筆資料' : 'records'}</span>
        </div>
        <div className="pdf-year-list">
          {historyRecords.map((record) => {
            const content = (
              <>
                <span>{record.year}</span>
                <strong>{record.title}</strong>
                <small>{record.status || t.disclosurePending}</small>
                <ExternalLink size={15} />
              </>
            );
            const recordHref = publicHref(record.href);
            return recordHref ? (
              <a key={record.id} href={recordHref} target="_blank" rel="noreferrer">
                {content}
              </a>
            ) : (
              <button key={record.id} type="button" disabled>
                {content}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function TopicPolicyBrief({ lang, topic, writings = [], onSelectWriting }) {
  const t = dictionary[lang];
  const baseline = topicPolicyBaselines[lang]?.[topic];
  if (!baseline) return null;
  const visibleTypes = new Set(auditUnits[lang].map((unit) => unit[3]));
  const cards = writings.filter((writing) => visibleTypes.has(writing.type));
  const laneTypes = auditUnits[lang]
    .filter((unit) => ['vision', 'problem', 'policy', 'dataset', 'research', 'indicator'].includes(unit[3]))
    .map((unit) => [unit[0], unit[3]]);
  const isAnnualVision = topic === '年會與願景' || topic === 'Conference and vision';
  const annualNarratives = lang === 'zh'
    ? [
        {
          title: '居住政策的實質剝奪',
          text: '2026 年會把居住放回青年生活安全，而不是只討論買房或社宅。房價所得比、租金補貼有效租約、租屋市場透明度、押金與搬遷成本，都會影響青年能否留在工作、學習與支持網絡中。',
          points: ['回接安居、生活安全與世代正義願景', '延伸到租屋負擔、補貼抵達、社宅等待與市場透明資料', '需要把青年收入、通勤與租屋品質一起納入後續稿件'],
        },
        {
          title: '勞動環境的身心損耗',
          text: '2026 年會把勞動問題寫成青年能否穩定生活的條件。失業率只是入口，真正要追問的是薪資福利、工作發展性、轉職成本、訓練可近性與心理耗損如何彼此加重。',
          points: ['回接合宜工作、健康與尊嚴生活願景', '延伸到年齡別失業率、薪資中位數、轉職原因與訓練障礙', '需要把短期就業、長期收入與身心健康結果分開追蹤'],
        },
        {
          title: '年會如何進入共創願景牆',
          text: '年會不是活動紀錄，而是共創牆的下一輪素材來源。線上與實體討論會被整理成問題、政策、資料、指標與願景稿件，再透過雙向連結回到相關主題，讓現場經驗可以被審閱、補證據與持續修訂。',
          points: ['年會回聲卡回應問題卡、願景卡與政策卡', '被採納的稿件透過 PR 合併後更新網站', '仍有爭議或資料不足的內容保留為 issue 或 discussion'],
        },
      ]
    : [
        {
          title: 'Housing Policy as Substantive Deprivation',
          text: 'The 2026 conference treats housing as a condition for youth life security, not only as homeownership or social-housing supply. Price-to-income ratios, rental subsidies, market transparency, deposits and moving costs all shape whether young people can stay connected to work, learning and support networks.',
          points: ['Links back to housing stability, life security and generational justice', 'Extends to rent burden, subsidy reach, social-housing waits and market transparency', 'Requires follow-up drafts connecting youth income, commuting and housing quality'],
        },
        {
          title: 'Labor Conditions and Psychosocial Depletion',
          text: 'The 2026 conference frames labor as a condition for stable youth life. Unemployment is only an entry point; the deeper question is how wages, benefits, career prospects, job-change costs, training access and mental strain reinforce one another.',
          points: ['Links back to decent work, health and dignified life visions', 'Extends to age-segmented unemployment, median wages, job-change reasons and training barriers', 'Requires separate tracking of short-term employment, long-term income and health outcomes'],
        },
        {
          title: 'How conference outputs enter the wall',
          text: 'The conference is not an event log. Online and in-person discussions become problem, policy, dataset, indicator and vision drafts, then link back to related themes so lived experience can be reviewed, sourced and revised.',
          points: ['Conference echo cards respond to problem, vision and policy cards', 'Accepted drafts update the website after PR merge', 'Disputed or under-sourced points remain as issues or discussions'],
        },
      ];

  if (isAnnualVision) {
    return (
      <section className="topic-policy-brief annual-vision-brief">
        <div className="section-title-row compact">
          <div>
            <h2>{t.topicPolicyBriefTitle}</h2>
            <p>{topic}</p>
          </div>
          <span>{cards.length} {t.cardUnit}</span>
        </div>
        <div className="topic-policy-grid annual-topic-grid">
          {annualNarratives.map((item) => (
            <article key={item.title}>
              <span>{topic}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ul>
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="topic-card-lanes">
          {laneTypes.map(([label, type]) => {
            const typeCards = cards.filter((writing) => writing.type === type);
            if (!typeCards.length) return null;
            return (
              <div className="topic-card-lane" key={type}>
                <strong>{label}</strong>
                {typeCards.map((writing) => (
                  <button key={writing.slug} onClick={() => onSelectWriting(writing.slug)} type="button">
                    {writing.title}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  const groupedCards = [
    [t.topicStatus, baseline.status],
    [t.topicLawPolicy, baseline.lawPolicy],
    [t.topicData, baseline.data],
    [t.topicMeasures, baseline.measures],
  ];

  return (
    <section className="topic-policy-brief">
      <div className="section-title-row compact">
        <div>
          <h2>{t.topicPolicyBriefTitle}</h2>
          <p>{topic}</p>
        </div>
        <span>{cards.length} {t.cardUnit}</span>
      </div>
      <div className="topic-policy-grid">
        {groupedCards.map(([label, value]) => (
          <article key={label}>
            <span>{label}</span>
            {Array.isArray(value) ? (
              <ul>
                {value.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : (
              <p>{value}</p>
            )}
          </article>
        ))}
      </div>
      <div className="topic-card-lanes">
        {laneTypes.map(([label, type]) => {
          const typeCards = cards.filter((writing) => writing.type === type);
          if (!typeCards.length) return null;
          return (
            <div className="topic-card-lane" key={type}>
              <strong>{label}</strong>
              {typeCards.map((writing) => (
                <button key={writing.slug} onClick={() => onSelectWriting(writing.slug)} type="button">
                  {writing.title}
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function RelatedArticleShelf({ lang, activeTopic }) {
  const t = dictionary[lang];
  const collection = wallArticleCollections[lang] || wallArticleCollections.zh;
  const slugs = collection[activeTopic] || collection.all || [];
  const articles = slugs
    .map((slug) => blogIndex.find((post) => post.slug === slug))
    .filter(Boolean)
    .map((post) => localizeBlogPost(post, lang));

  if (!articles.length) return null;

  return (
    <section className="related-article-shelf">
      <div>
        <span>{activeTopic === 'all' ? t.allEntry : activeTopic}</span>
        <h3>{t.relatedArticlesTitle}</h3>
        <p>{t.relatedArticlesLead}</p>
      </div>
      <div className="related-article-list">
        {articles.map((article) => (
          <a href={`#/${lang}/viewpoints/${encodeURIComponent(article.slug)}`} key={article.slug}>
            <span>{article.category}</span>
            <strong>{article.title}</strong>
            <small>{article.excerpt}</small>
            <em>
              {t.readArticle}
              <ChevronRight size={15} />
            </em>
          </a>
        ))}
      </div>
    </section>
  );
}

function buildTopicArgument({ lang, topic, summary, fineTag, type, writings, relatedArticlesCount }) {
  if (topic === '年會與願景') {
    return [
      '2026 年會把「居住政策的實質剝奪」與「勞動環境的身心損耗」作為青年政策願景的兩個入口。它們不是分開的議題：租屋負擔會限制求職與轉職，低薪與不穩定工作會壓縮居住選擇，兩者又共同影響心理健康、公共參與與青年對未來的想像。',
      '因此，共創願景牆會把年會討論整理成可延伸的論述，而不是只保存活動紀錄。居住主題會追問租金補貼、社宅、租賃市場透明與青年收入是否真的形成安居條件；勞動主題會追問薪資福利、職涯發展、訓練可近性與身心耗損是否被政策共同回應。',
      fineTag !== 'all' || type !== 'all'
        ? `目前聚焦在${fineTag !== 'all' ? `「${fineTag}」` : '年會與願景'}${type !== 'all' ? `中的「${type}」` : ''}，可用來判斷這段年會論述應該回接哪一張問題卡、願景卡、政策卡或資料卡。`
        : `閱讀時可以先看兩個年會主題，再進入相關稿件與協會文章；${relatedArticlesCount} 篇文章提供過去的組織經驗、公共參與觀察與世代論述背景。`,
    ];
  }
  if (topic === 'Conference and vision') {
    return [
      'The 2026 conference uses “Housing Policy as Substantive Deprivation” and “Labor Conditions and Psychosocial Depletion” as two entry points into youth policy visions. They are not separate issues: rent burden limits job search and mobility, low and unstable work compresses housing choices, and both affect mental health, participation and future imagination.',
      'The co-creation wall therefore turns conference discussion into an expandable argument, not an event archive. The housing theme asks whether rental subsidies, social housing, rental-market transparency and youth income can actually create housing stability; the labor theme asks whether pay, benefits, career prospects, training access and psychosocial strain are addressed together.',
      fineTag !== 'all' || type !== 'all'
        ? `The current view focuses on ${fineTag !== 'all' ? fineTag : 'Conference and vision'}${type !== 'all' ? ` and ${type}` : ''}, helping identify which problem, vision, policy or dataset card this conference argument should link to.`
        : `Start with the two conference themes, then move into related drafts and YDA articles. ${relatedArticlesCount} articles provide organizational memory, participation context and generational arguments.`,
    ];
  }
  const typeNames = [...new Set(writings.map((writing) => writing.type))].filter(Boolean);
  const opening =
    lang === 'zh'
      ? `${topic}目前不是單一政策欄位，而是一組需要被共同閱讀的青年生活條件。${summary}`
      : `${topic} is not a single policy field; it is a set of youth life conditions that should be read together. ${summary}`;
  const evidence =
    lang === 'zh'
      ? `目前這個主題已整理 ${writings.length} 篇內容，涵蓋${typeNames.length ? typeNames.join('、') : '多種資料'}。問題卡描述青年正在面對的處境，政策卡與預算卡檢視制度回應，指標卡與資料卡提供可追蹤證據，願景卡則說明這個主題最後想讓青年抵達什麼生活狀態。`
      : `This theme currently contains ${writings.length} drafts across ${typeNames.length ? typeNames.join(', ') : 'multiple writing types'}. They are not isolated cards; they are the source material for the whitepaper argument: problem cards describe conditions, policy and budget cards test institutional responses, indicator and dataset cards add evidence, and vision cards describe the future young people want to reach.`;
  const filter =
    fineTag !== 'all' || type !== 'all'
      ? lang === 'zh'
        ? `目前聚焦在${fineTag !== 'all' ? `「${fineTag}」` : '這個主題'}${type !== 'all' ? `中的「${type}」` : ''}。這有助於看清楚：哪些經驗已有資料支持，哪些仍需要調查，哪些可以成為下一輪年會討論、政策倡議或追蹤報告的題目。`
        : `The current view focuses on ${fineTag !== 'all' ? fineTag : 'this theme'}${type !== 'all' ? ` and ${type}` : ''}. This is useful for asking which experiences already have evidence, which remain field observations, and which should become the next pull request or conference question.`
      : lang === 'zh'
        ? `閱讀這個主題時，可以先從導讀抓住問題意識，再看精選文章與細項索引；${relatedArticlesCount} 篇協會文章會把制度語言拉回青年處境、現場經驗與行動脈絡。`
        : `For the full theme, begin with the guide, then read the selected pieces and subtopic index. ${relatedArticlesCount} YDA articles bring policy language back to young people’s lived conditions, field experience and public action.`;

  return [opening, evidence, filter];
}

function Whitepaper({ lang }) {
  const t = dictionary[lang];
  const { frontmatter } = parseMarkdown(content[lang].whitepaper);
  const writings = getWhitepaperWritings(lang);
  const taxonomy = topicTaxonomy[lang];
  const initialTopic = taxonomy[0]?.[0] || 'all';
  const [activeSlug, setActiveSlug] = useState(writings[0]?.slug || '');
  const [activeTopic, setActiveTopic] = useState(initialTopic);
  const [activeVisionId, setActiveVisionId] = useState((youthPolicyVisions[lang]?.[0] || youthPolicyVisions.zh[0])?.id);
  const [activeFineTag, setActiveFineTag] = useState('all');
  const [activeType, setActiveType] = useState('all');
  const activeWriting = writings.find((writing) => writing.slug === activeSlug) || writings[0];
  const topics = taxonomy.map(([topic]) => topic);
  const activeTopicEntry = taxonomy.find(([topic]) => topic === activeTopic);
  const activeTopicTags = activeTopicEntry?.[1] || [];
  const activeTopicSummary = activeTopicEntry?.[2] || t.topicGuideLead;
  const topicWritings =
    activeTopic === 'all'
      ? writings
      : writings.filter((writing) => writingMatchesTopic(writing, activeTopicEntry));
  const filterLabels = [
    activeTopic !== 'all' ? activeTopic : '',
    activeFineTag !== 'all' ? activeFineTag : '',
    activeType !== 'all' ? activeType : '',
  ].filter(Boolean);
  const filteredWritings =
    topicWritings.filter((writing) => {
      const fineTagMatches = activeFineTag === 'all' || writing.tags.includes(activeFineTag);
      const typeMatches = activeType === 'all' || writing.type === activeType;
      return fineTagMatches && typeMatches;
    });
  const backlinkWritings = writings.filter((writing) => writing.related.includes(activeWriting?.slug));
  const linkedWritings = [...new Set([...(activeWriting?.related || []), ...backlinkWritings.map((writing) => writing.slug)])]
    .map((slug) => writings.find((writing) => writing.slug === slug))
    .filter(Boolean);
  const typeCount = new Set(writings.map((writing) => writing.type)).size;
  const variableCount = causalVariables[lang]?.length || 0;
  const outcomeStats = [
    [topics.length, lang === 'zh' ? '主題' : 'Themes'],
    [writings.length, lang === 'zh' ? '共創稿件' : 'Drafts'],
    [typeCount, lang === 'zh' ? '卡片類型' : 'Card types'],
    [variableCount, lang === 'zh' ? '系統變項' : 'Variables'],
  ];

  const selectWriting = (slug) => {
    setActiveSlug(slug);
    if (window.matchMedia('(max-width: 980px)').matches) {
      window.setTimeout(() => {
        document.getElementById('writing-preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    }
  };
  const resetFilters = () => {
    setActiveTopic(initialTopic);
    setActiveFineTag('all');
    setActiveType('all');
    if (writings[0]) setActiveSlug(writings[0].slug);
  };
  const scrollToTopicDetail = () => {
    window.setTimeout(() => {
      document.getElementById('topic-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };
  const scrollToTopicIndex = () => {
    document.getElementById('topic-index')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const selectTopic = (topic, shouldScroll = false) => {
    const nextTopicEntry = taxonomy.find(([name]) => name === topic);
    const nextWritings = topic === 'all' ? writings : writings.filter((writing) => writingMatchesTopic(writing, nextTopicEntry));
    setActiveTopic(topic);
    setActiveFineTag('all');
    setActiveType('all');
    if (nextWritings[0]) setActiveSlug(nextWritings[0].slug);
    if (shouldScroll) scrollToTopicDetail();
  };
  const selectFineTag = (tag) => {
    const nextWritings = topicWritings.filter((writing) => writing.tags.includes(tag));
    setActiveFineTag(tag);
    setActiveType('all');
    if (nextWritings[0]) setActiveSlug(nextWritings[0].slug);
  };
  const selectType = (type) => {
    const nextType = activeType === type ? 'all' : type;
    const nextWritings = nextType === 'all' ? topicWritings : topicWritings.filter((writing) => writing.type === nextType);
    setActiveType(nextType);
    if (nextWritings[0]) setActiveSlug(nextWritings[0].slug);
  };
  const countByTopic = (topic) => {
    const topicEntry = taxonomy.find(([name]) => name === topic);
    return writings.filter((writing) => writingMatchesTopic(writing, topicEntry)).length;
  };
  const activeArticleCollection = wallArticleCollections[lang]?.[activeTopic] || wallArticleCollections[lang]?.all || [];
  const topicArgument = buildTopicArgument({
    lang,
    topic: activeTopic,
    summary: activeTopicSummary,
    fineTag: activeFineTag,
    type: activeType,
    writings: filteredWritings,
    relatedArticlesCount: activeArticleCollection.length,
  });

  return (
    <main className="whitepaper-page whitepaper-public">
      <section className="wall-hero">
        <div className="wall-hero-copy">
          <div className="wall-hero-kicker">
            <span>{frontmatter.kicker}</span>
          </div>
          <h1>{frontmatter.title}</h1>
          <p className="wall-hero-lead">{t.wallHeroLead}</p>
          <p>{t.wallHeroText}</p>
          <div className="wall-hero-utility">
            <ReadAloudButton text={`${frontmatter.title}. ${stripMarkdown(content[lang].whitepaper)}`} lang={lang} label={t.readPage} targetSelector=".whitepaper-public" />
          </div>
          <div className="wall-hero-actions">
            <button className="primary-button" onClick={() => scrollToSection('vision-framework')} type="button">
              {t.startExploring}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        <div className="wall-outcome-panel" aria-label={t.outcomeTitle}>
          <strong>{t.outcomeTitle}</strong>
          <div>
            {outcomeStats.map(([value, label]) => (
              <span key={label}>
                <b>{value}</b>
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="wall-purpose">
        <BookOpen size={24} />
        <div>
          <h2>{t.wallOverview}</h2>
          <p>{t.wallOverviewText}</p>
        </div>
      </section>

      <nav className="whitepaper-quick-nav" aria-label={lang === 'zh' ? '共創牆快速導覽' : 'Whitepaper quick navigation'}>
        <button onClick={() => scrollToSection('vision-framework')} type="button">{t.jumpTopicIndex}</button>
        <button onClick={() => scrollToSection('topic-detail')} type="button">{t.jumpTopicDetail}</button>
        <button onClick={() => scrollToSection('loop-section')} type="button">{t.jumpLoopIndex}</button>
        <button onClick={() => scrollToSection('tracking-reports')} type="button">{t.reportTitle}</button>
      </nav>

      <VisionFirstSection
        lang={lang}
        activeVisionId={activeVisionId}
        onSelectVision={setActiveVisionId}
        onSelectTopic={selectTopic}
        onSelectWriting={selectWriting}
      />

      <section className="topic-overview-section" id="topic-index">
        <div className="section-title-row">
          <h2>{t.topicIndex}</h2>
          <span>{topics.length} {lang === 'zh' ? '個主題' : 'themes'}</span>
        </div>
        <div className="topic-overview-grid">
          {taxonomy.map(([topic, tags, summary]) => {
            const count = countByTopic(topic);
            const isActive = activeTopic === topic;
            return (
              <button
                key={topic}
                className={isActive ? 'topic-overview-card active' : 'topic-overview-card'}
                onClick={() => selectTopic(topic, true)}
                type="button"
              >
                <span>{count} {t.cardUnit}</span>
                <h3>{topic}</h3>
                <p>{summary}</p>
                <small>{tags.slice(0, 4).join(' / ')}</small>
                <em>
                  {t.openTopic}
                  <ChevronRight size={16} />
                </em>
              </button>
            );
          })}
        </div>
      </section>

      <section className="topic-detail-section" id="topic-detail">
        <div className="topic-detail-head">
          <div>
            <span>{t.currentExploration}</span>
            <h2>{activeTopic}</h2>
            <p>{activeTopicSummary}</p>
          </div>
          <div className="writing-browser-toolbar">
            <strong>{t.showingCards} {filteredWritings.length}</strong>
            {filterLabels.length ? filterLabels.map((label) => <span key={label}>{label}</span>) : <span>{t.noFilters}</span>}
            <button className="back-to-topics-button" onClick={scrollToTopicIndex} type="button">
              {t.backToTopics}
            </button>
            {filterLabels.length > 0 && <button onClick={resetFilters} type="button">{t.resetFilters}</button>}
          </div>
        </div>
        <article className="topic-argument-panel">
          <span>{t.topicArgumentTitle}</span>
          <h3>{activeFineTag !== 'all' || activeType !== 'all' ? `${activeTopic}：${filterLabels.join(' / ')}` : activeTopic}</h3>
          <p className="argument-lead">{t.topicArgumentLead}</p>
          {topicArgument.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
        <TopicPolicyBrief
          lang={lang}
          topic={activeTopic}
          writings={topicWritings}
          onSelectWriting={selectWriting}
        />
        <div className="topic-detail-grid">
          <aside className="topic-filter-panel">
            <strong>{t.fineTopics}</strong>
            <div className="fine-topic-list">
              <button
                className={activeFineTag === 'all' ? 'active' : ''}
                onClick={() => {
                  setActiveFineTag('all');
                  setActiveType('all');
                }}
                type="button"
              >
                {t.allTopics}
              </button>
              {activeTopicTags.map((tag) => (
                <button
                  className={activeFineTag === tag ? 'active' : ''}
                  key={tag}
                  onClick={() => selectFineTag(tag)}
                  type="button"
                >
                  {tag}
                </button>
              ))}
            </div>
            <strong>{t.auditTitle}</strong>
            <div className="type-filter-list">
              {auditUnits[lang].map((unit) => {
                const UnitIcon = unit[2];
                const unitType = unit[3];
                const unitWritings = topicWritings.filter((writing) => writing.type === unitType);
                return (
                  <button
                    key={unit[0]}
                    className={activeType === unitType ? 'active' : ''}
                    onClick={() => selectType(unitType)}
                    type="button"
                  >
                    <UnitIcon size={16} />
                    {unit[0]}
                    <span>{unitWritings.length}</span>
                  </button>
                );
              })}
            </div>
          </aside>
          <div className="writing-explorer public-writing-explorer">
            <div className="writing-list">
              {filteredWritings.map((writing) => (
                <button
                  className={writing.slug === activeWriting.slug ? 'writing-card active' : 'writing-card'}
                  key={writing.slug}
                  onClick={() => selectWriting(writing.slug)}
                >
                  <span>{writing.type}</span>
                  <strong>{writing.title}</strong>
                  <small>{writing.tags.join(' / ')}</small>
                </button>
              ))}
            </div>
            {activeWriting && (
              <article className="writing-preview" id="writing-preview">
                <div className="writing-meta">
                  <span>{activeWriting.type}</span>
                  <span>{activeWriting.updated}</span>
                  <span>{activeWriting.status}</span>
                </div>
                <h2 className="preview-title">{activeWriting.title}</h2>
                <WritingDataDashboard writing={activeWriting} lang={lang} />
                <Markdown source={activeWriting.body} />
                {linkedWritings.length > 0 && (
                  <aside className="backlink-panel">
                    <h3>{lang === 'zh' ? '延伸稿件' : 'Related drafts'}</h3>
                    <div>
                      {linkedWritings.map((writing) => (
                        <button key={writing.slug} onClick={() => selectWriting(writing.slug)}>
                          <span>{writing.type}</span>
                          {writing.title}
                        </button>
                      ))}
                    </div>
                  </aside>
                )}
              </article>
            )}
          </div>
        </div>
        <ResearchBriefing
          lang={lang}
          activeTopic={activeTopic}
          writings={topicWritings}
          onSelectWriting={selectWriting}
        />
        <RelatedArticleShelf lang={lang} activeTopic={activeTopic} />
      </section>

      <section className="loop-section public-loop-section" id="loop-section">
        <div className="section-title-row">
          <div>
            <h2>{t.loopTitle}</h2>
            <p>{t.evidenceLead}</p>
          </div>
          <span>{variableCount} {lang === 'zh' ? '個系統變項' : 'system variables'}</span>
        </div>
        <SystemLoopDiagram
          lang={lang}
          activeTopic={activeTopic}
          topics={topics}
          onSelectTopic={(topic) => selectTopic(topic, false)}
          writings={writings}
          onSelectWriting={selectWriting}
        />
      </section>

      <TrackingReportSection lang={lang} />

      <section className="collab-flow-section contribution-bottom" id="contribution-section">
        <div className="section-title-row">
          <div>
            <h2>{t.workflowTitle}</h2>
            <p>{t.contributionText}</p>
          </div>
          <span>PR / issue / review</span>
        </div>
        <div className="collab-flow">
          {collaborationFlow[lang].map((step, index) => {
            const StepIcon = step[2];
            return (
              <article key={step[0]} className="flow-step">
                <div>
                  <StepIcon size={22} />
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{step[0]}</h3>
                <p>{step[1]}</p>
              </article>
            );
          })}
        </div>
        <aside className="contribution-panel inline-contribution-panel">
          <Radio size={24} />
          <h2>{t.contribution}</h2>
          <p>{t.contributionText}</p>
          <a href="https://github.com/your-org/yda-web/issues" target="_blank" rel="noreferrer">
            {lang === 'zh' ? '提出補充或修正' : 'Suggest an update'}
            <ExternalLink size={16} />
          </a>
          <a
            href={`https://github.com/your-org/yda-web/blob/main/src/content/${lang}/whitepaper.md`}
            target="_blank"
            rel="noreferrer"
            className="ghost-link"
          >
            {lang === 'zh' ? '查看共創內容' : 'View co-creation content'}
            <PenLine size={16} />
          </a>
          <div className="ai-collab-box">
            <Bot size={20} />
            <strong>{t.autoGrowthTitle}</strong>
            <p>{t.autoGrowthText}</p>
          </div>
        </aside>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© 2026 社團法人青年發展協進會 Youth Development Association</span>
    </footer>
  );
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());
    window.addEventListener('hashchange', onHashChange);
    if (!window.location.hash) window.location.hash = '#/zh/home';
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = route.lang === 'zh' ? 'zh-TW' : 'en';
  }, [route.lang]);

  const navigate = (page) => {
    window.location.hash = `#/${route.lang}/${page}`;
  };
  const toggleLanguage = () => {
    const next = route.lang === 'zh' ? 'en' : 'zh';
    window.location.hash = `#/${next}/${route.page}${route.slug ? `/${route.slug}` : ''}`;
  };

  const rendered = (() => {
    if (route.page === 'annual' && route.slug === '2026') return <Annual2026Archive lang={route.lang} />;
    if (route.page === 'annual') return <AnnualLanding lang={route.lang} />;
    if (route.page === 'whitepaper') return <Whitepaper lang={route.lang} />;
    if (route.page === 'disclosure') return <DisclosurePage lang={route.lang} />;
    if (route.page === 'podcast') return <PodcastPage lang={route.lang} />;
    if (route.page === 'viewpoints' && route.slug) return <BlogArticlePage lang={route.lang} slug={route.slug} />;
    if (route.page === 'viewpoints') return <ViewpointsPage lang={route.lang} />;
    if (route.page === 'contact') return <ContactPage lang={route.lang} />;
    if (route.page === 'about') {
      return <ArticlePage lang={route.lang} page={route.page} />;
    }
    return <Home lang={route.lang} onNavigate={navigate} />;
  })();

  if (route.page === 'annual' && route.slug === '2026') return rendered;

  return (
    <div className="official-site">
      <a className="skip-link" href="#main-content">
        {route.lang === 'zh' ? '跳到主要內容' : 'Skip to content'}
      </a>
      <Header
        lang={route.lang}
        page={route.page}
        onNavigate={navigate}
        onLanguageToggle={toggleLanguage}
      />
      <div id="main-content" tabIndex="-1">
        {rendered}
      </div>
      <Footer />
    </div>
  );
}

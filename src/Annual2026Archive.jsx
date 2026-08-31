import React, { useState } from 'react';
import { Activity, ArrowRight, BookOpen, Briefcase, ChevronDown, Home, Key, Layers, Mic2, Moon, PenLine, ShieldCheck, Sun, Users } from 'lucide-react';

const annualData = {
  zh: {
    title: '世代清倉',
    subtitle: '殼骨銘薪生存檔案',
    tagline: '被掏空的我們，與即將填滿的未來',
    intro:
      '「努力就有收穫」曾是社會運行的齒輪，但在 1990 年後出生的青年世代眼中，齒輪早已鏽蝕。勞動、居住與心理健康不再是分開的問題，而是共同構成青年能否安身、工作與想像未來的生存條件。',
    core:
      '本次年會以「勞動環境」與「居住政策」為主軸，結合主計總處、勞動部、內政部公開資料與年會現場討論，整理 1990 後青年世代的生存檔案。',
    vision:
      '這場年會是一場世代補課：把焦慮整理成論述，把論述寫入願景，讓青年政策回到真實生活處境。',
    nav: {
      theme: '年會主題',
      agenda: '行動議程',
      speakers: '檔案人物',
      register: '參與年會',
      home: '回到官網',
      language: 'English',
      annual: '年會索引',
      proposal: '公版計畫書',
      modeDay: '日間',
      modeNight: '夜間',
    },
    stats: [
      {
        label: '18-35 歲青年定義',
        value: '18-35',
        source: '青年基本法',
        text: '青年基本法將青年定義為 18 歲以上 35 歲以下；本年會因此以 18-35 歲的轉銜歷程看待就學、初入職場、穩定職涯、租屋與家庭形成。',
      },
      {
        label: '2026 年 7 月 15-24 歲失業率',
        value: '11.71%',
        source: '行政院主計總處人力資源調查統計',
        text: '主計總處 115 年 7 月年齡別失業率附表顯示，15-24 歲失業率為 11.71%，遠高於整體 3.39%；18-24 歲沒有單獨切出，因此暫以 15-24 歲作為就學到初入職場的參照。',
      },
      {
        label: '2026 年 7 月 25-29 歲失業率',
        value: '5.82%',
        source: '行政院主計總處人力資源調查統計',
        text: '25-29 歲已離開大量就學階段，但 2026 年 7 月失業率仍達 5.82%，顯示從第一份工作走向穩定職涯仍有明顯摩擦。',
      },
      {
        label: '2026 年 7 月 30-34 歲失業率',
        value: '3.29%',
        source: '行政院主計總處人力資源調查統計',
        text: '30-34 歲失業率接近整體平均，但政策問題會轉向薪資成長、租屋負擔、照顧責任與家庭形成成本。',
      },
      {
        label: '2026 年 7 月 15-34 歲失業人數',
        value: '21.2萬',
        source: '行政院主計總處人力資源調查統計',
        text: '主計總處年齡別失業人數顯示，15-24 歲約 9 萬人、25-29 歲約 7.5 萬人、30-34 歲約 4.7 萬人；加總可作為 18-35 青年失業壓力的近似參照。',
      },
      {
        label: '青年勞工轉職主因',
        value: '53.4%',
        source: '勞動部 113 年 15-29 歲青年勞工就業狀況調查',
        text: '勞動部調查指出，33.9% 青年勞工想轉換工作，其中主因為薪資及福利不符期望者占 53.4%，其次為工作無發展前景 35.2%。',
      },
      {
        label: '2026 Q1 全國房價所得比',
        value: '9.47x',
        source: '內政部房價負擔能力統計',
        text: '內政部 115 年第 1 季資料顯示，全國房貸負擔率為 41.46%、房價所得比為 9.47 倍；臺北市房價所得比達 14.72 倍，新北市為 12.63 倍。',
      },
      {
        label: '租金補貼有效租約',
        value: '71.7萬',
        source: '內政部租金補貼統計',
        text: '內政部 114 年 9 月底租金補貼有效租約約 71.7 萬戶；25 歲以下承租人占 28.6%、25-34 歲占 23.9%，青年是租屋支持的重要使用者。',
      },
      {
        label: '青壯心理支持使用人次',
        value: '20萬+',
        source: '衛生福利部',
        text: '青壯世代心理健康支持方案至 2025 年 10 月底已有超過 8 萬人、20 萬人次使用，顯示心理健康已是青年政策的核心議題。',
      },
    ],
    agendaTabs: {
      digital: {
        label: '數位場次',
        date: '2026.10.03 13:00-17:00',
        items: [
          ['13:00-13:10', '年會開幕：活動緣起與目標說明', '主持人曾廣芝與理事長詹培昕共同開場，說明「世代清倉」如何從勞動、居住與身心耗損切入。'],
          ['13:10-13:30', 'Keynote I：勞動與身心剝奪專題', '由廖郁雯擔任勞動結構解析師，從數據與宏觀結構切入，解析最低工資調漲、薪資停滯與青年職場耗損。'],
          ['13:35-13:55', '論壇一：窮忙世代的平行時空', '由吳律德主持，黃意晴以世代觀察員角色回應青年對窮忙、工作期待與身心耗損的經驗。'],
          ['13:55-14:20', '閃電快講：Discord 語音互動', '邀請線上參與者即時分享職場觀察，讓年會不只是單向傳播。'],
          ['14:20-14:40', 'Keynote II：居住政策的實質剝奪', '由廖庭輝擔任居住政策導讀人，從三十年政策脈絡分析「買不起」與「租不到」如何壓縮青年生活選擇權。'],
          ['14:40-15:00', '論壇二：永遠的過客？', '由吳律德主持，蔡欣原以租屋族生存家角色回應租屋黑市、社宅等待與居住安全感。'],
          ['15:10-16:30', '數位共創工作坊：生存檔案建構', '進入 Google Meet 分組討論室，整理問題、政策、願景與資料缺口。'],
          ['16:30-17:00', '彩蛋時光：議題交流與行動分享', '收束討論並說明後續如何把年會輸出轉回青年政策共創牆。'],
        ],
      },
      physical: {
        label: '實體共創',
        date: '2026.10.04',
        items: [
          ['14:45-15:00', '參與者報到', '完成報到、領取資料，讓參與者先理解線上年會輸出與實體共創任務。'],
          ['15:00-15:40', '活動與議題簡介', '由主持人說明活動方式、線上年會摘要，以及勞動與居住兩大議題的討論基礎。'],
          ['15:40-16:40', '生存檔案共創工作坊：議題盤點與未來圖像', '以勞動、居住兩大議題為軸，分組整理青年經驗、政策落差與初步願景。'],
          ['16:40-16:55', '願景共創', '大場分享初步願景，讓參與者即時補充、修正與標記後續需要追蹤的資料。'],
          ['16:55-17:00', '閉幕與場復', '收束討論成果，說明後續如何整理成青年政策共創牆內容。'],
        ],
      },
    },
    speakers: [
      { name: '廖郁雯', role: 'Keynote I 講者 / 勞動結構解析師', topic: '最低工資、薪資停滯與青年職涯轉換', icon: Briefcase, bio: ['從數據與宏觀結構視角爬梳政策脈絡', '解析青年對勞動環境「有感」與「無感」背後的結構因素', '協助把個人職場經驗轉成可討論的制度問題'] },
      { name: '黃意晴', role: '論壇一與談人 / 世代觀察員', topic: '窮忙世代、福利期待與職場耗損', icon: Briefcase, bio: ['從微觀而內在的視角出發', '探索新世代對「窮忙」的定義', '回應青年在勞動環境壓力下的個體感受'] },
      { name: '廖庭輝', role: 'Keynote II 講者 / 居住政策導讀人', topic: '房價所得比、社會住宅與居住政策史', icon: Home, bio: ['帶領參與者理解 30 餘年居住政策脈絡', '分析「買不起」與「租不到」背後的制度根源', '協助把居住焦慮放回青年生活選擇權'] },
      { name: '蔡欣原', role: '論壇二與談人 / 租屋族生存家', topic: '租屋黑市、生存現場與居住安全感', icon: Home, bio: ['透過觀察與經驗分享租屋現場', '討論居住如何影響青年生涯與生活選擇', '補足政策語言難以呈現的日常安全感問題'] },
      { name: '吳律德', role: '與談主持人', topic: '串接勞動與居住兩場即時論壇', icon: Mic2, bio: ['協助議題聚焦與文字 Q&A', '引導講者回應線上參與者提問', '整理論壇回應與後續追蹤問題'] },
      { name: '曾廣芝', role: '大會主持人', topic: '開幕、互動快講與年會流程銜接', icon: Users, bio: ['主持年會主流程', '協助 Discord 語音互動與現場節奏', '銜接線上年會與實體共創成果'] },
      { name: '願景記錄員', role: '共創紀錄', topic: '把討論整理成問題、願景與後續行動', icon: PenLine, bio: ['參與者 A：紀錄勞動議題問題意識', '參與者 B：紀錄居住政策與生活經驗', '參與者 C：整理青年願景與關鍵語句', '參與者 D：協助年會回聲卡初稿'] },
    ],
    registerTitle: 'JOIN US',
    registerText: '這是一場世代的補課，也是生存的宣告。歡迎加入年會現場，一起書寫下一版青年生存檔案。',
    registerButtons: [
      { label: '報名線上年會', href: 'https://luma.com/dlbap5fn' },
      { label: '報名實體活動', href: 'https://luma.com/4hbxs8bx' },
    ],
  },
  en: {
    title: 'Generation Clearance',
    subtitle: 'Survival Archive',
    tagline: 'What has been hollowed out, and the future we still have to build',
    intro:
      'For many post-1990 young people in Taiwan, effort no longer reliably leads to stability. Work, housing and mental health are not separate issues; together they shape whether young people can live, work and imagine a future.',
    core:
      'The 2026 conference focuses on labor conditions and housing policy. It combines public data from Taiwan’s statistics, labor and housing authorities with conference discussion to build a generational survival archive.',
    vision:
      'The conference is a collective catch-up session: turning anxiety into public language, and public language into a youth policy vision.',
    nav: {
      theme: 'Theme',
      agenda: 'Agenda',
      speakers: 'People',
      register: 'Join',
      home: 'Official site',
      language: '正體中文',
      annual: 'Conference index',
      proposal: 'Proposal',
      modeDay: 'Day',
      modeNight: 'Night',
    },
    stats: [
      {
        label: 'Legal youth definition',
        value: '18-35',
        source: 'Youth Basic Act',
        text: 'Taiwan’s Youth Basic Act defines youth as people aged 18 to 35. The conference therefore reads youth policy as a transition from school to work, stable career, housing and family formation.',
      },
      {
        label: 'July 2026 unemployment, age 15-24',
        value: '11.71%',
        source: 'DGBAS public reporting',
        text: 'DGBAS age-disaggregated tables show 11.71% unemployment for ages 15-24 in July 2026, far above the overall 3.39%. Ages 18-24 are not isolated, so this is used as the closest school-to-work reference.',
      },
      {
        label: 'July 2026 unemployment, age 25-29',
        value: '5.82%',
        source: 'DGBAS public reporting',
        text: 'The 25-29 group is mostly beyond schooling, yet unemployment remained 5.82% in July 2026, showing friction between first employment and stable careers.',
      },
      {
        label: 'July 2026 unemployment, age 30-34',
        value: '3.29%',
        source: 'DGBAS public reporting',
        text: 'The 30-34 rate was close to the overall average, but the policy question shifts toward wage growth, rent burden, care responsibility and family formation costs.',
      },
      {
        label: 'July 2026 unemployed, age 15-34',
        value: '212k',
        source: 'DGBAS public reporting',
        text: 'DGBAS age tables report about 90k unemployed people aged 15-24, 75k aged 25-29 and 47k aged 30-34; together they provide an approximate 18-35 pressure reference.',
      },
      {
        label: 'Main reason for job change',
        value: '53.4%',
        source: '2024 MOL youth labor survey',
        text: 'The MOL survey found that 33.9% of young workers wanted to change jobs; among them, 53.4% cited pay and benefits falling short of expectations, followed by lack of prospects at 35.2%.',
      },
      {
        label: '2026 Q1 national price-to-income ratio',
        value: '9.47x',
        source: 'MOI housing affordability indicators',
        text: 'MOI 2026 Q1 data show a national mortgage burden rate of 41.46% and a price-to-income ratio of 9.47x. Taipei reached 14.72x and New Taipei 12.63x.',
      },
      {
        label: 'Rental subsidy active leases',
        value: '717k',
        source: 'MOI rental subsidy statistics',
        text: 'MOI reported about 717k active rental-subsidy leases at the end of September 2025. Tenants under 25 accounted for 28.6%, and those aged 25-34 for 23.9%.',
      },
      {
        label: 'Mental health support sessions',
        value: '200k+',
        source: 'Ministry of Health and Welfare',
        text: 'MOHW reported more than 80,000 users and over 200,000 sessions by the end of October 2025.',
      },
    ],
    agendaTabs: {
      digital: {
        label: 'Online program',
        date: 'Oct 3, 2026, 13:00-17:00',
        items: [
          ['13:00-13:10', 'Opening: why this archive exists', 'Hosted by KC Tseng with chair Aaron Chan, framing labor, housing and depletion as a youth survival archive.'],
          ['13:10-13:30', 'Keynote I: labor and psychosocial depletion', 'Liao Yu-wen speaks as the labor-structure analyst, reading minimum wage, stalled mobility and workplace depletion through data and structural context.'],
          ['13:35-13:55', 'Forum I: parallel worlds of working poverty', 'Hosted by Wu Lu-te, Huang Yi-ching responds as a generational observer on working poverty, expectations and psychosocial strain.'],
          ['13:55-14:20', 'Lightning talk: Discord voice interaction', 'Participants share immediate workplace observations to break one-way broadcasting.'],
          ['14:20-14:40', 'Keynote II: housing policy and deprivation', 'Liao Ting-hui speaks as the housing-policy guide, reviewing three decades of policy through unaffordable ownership and unstable renting.'],
          ['14:40-15:00', 'Forum II: always temporary residents?', 'Hosted by Wu Lu-te, Tsai Hsin-yuan responds as a renter-survival practitioner on rental opacity, social housing waits and housing security.'],
          ['15:10-16:30', 'Digital workshop: building the survival archive', 'Breakout rooms organize problems, policies, visions and data gaps.'],
          ['16:30-17:00', 'Exchange: issues and next actions', 'Close with contribution paths for turning conference outputs into co-creation wall drafts.'],
        ],
      },
      physical: {
        label: 'In-person co-creation',
        date: 'Oct 4, 2026',
        items: [
          ['14:45-15:00', 'Participant check-in', 'Participants receive materials and review the online program outputs before the co-creation session.'],
          ['15:00-15:40', 'Activity and issue briefing', 'Hosts explain the format, summarize the online program and frame the labor and housing discussion base.'],
          ['15:40-16:40', 'Survival archive workshop: mapping issues and future images', 'Small groups organize youth experience, policy gaps and early vision statements around labor and housing.'],
          ['16:40-16:55', 'Vision co-creation', 'Participants share draft visions, add corrections and mark data that should be tracked after the conference.'],
          ['16:55-17:00', 'Closing and reset', 'Close the session and explain how outputs will be converted into co-creation wall content.'],
        ],
      },
    },
    speakers: [
      { name: 'Liao Yu-wen', role: 'Keynote I speaker / labor-structure analyst', topic: 'Minimum wage, wage stagnation and youth career mobility', icon: Briefcase, bio: ['Reads policy context through data and macro structures', 'Explains why young people feel labor policies as either present or absent in everyday work', 'Helps translate workplace experience into institutional questions'] },
      { name: 'Huang Yi-ching', role: 'Forum I discussant / generational observer', topic: 'Working poverty, benefit expectations and workplace depletion', icon: Briefcase, bio: ['Starts from micro and internal experience', 'Explores how the new generation defines working poverty', 'Responds to young people’s felt strain under current work conditions'] },
      { name: 'Liao Ting-hui', role: 'Keynote II speaker / housing-policy guide', topic: 'Price-to-income ratio, social housing and housing policy history', icon: Home, bio: ['Guides participants through more than three decades of housing policy context', 'Analyzes the institutional roots of unaffordable ownership and unstable renting', 'Connects housing anxiety back to young people’s life choices'] },
      { name: 'Tsai Hsin-yuan', role: 'Forum II discussant / renter-survival practitioner', topic: 'Rental opacity, survival cases and housing security', icon: Home, bio: ['Shares observations and lived rental experience', 'Discusses how housing shapes career and life choices', 'Adds everyday security concerns that policy language often misses'] },
      { name: 'Wu Lu-te', role: 'Forum host', topic: 'Connecting the labor and housing forums', icon: Mic2, bio: ['Focuses forum discussion and text Q&A', 'Guides speakers to respond to online participants', 'Organizes forum responses and follow-up questions'] },
      { name: 'KC Tseng', role: 'Conference host', topic: 'Opening, lightning talk and program transitions', icon: Users, bio: ['Hosts the main conference flow', 'Supports Discord voice interaction and pacing', 'Connects online outputs with in-person co-creation'] },
      { name: 'Vision recorders', role: 'Co-creation record', topic: 'Turning discussion into problems, visions and actions', icon: PenLine, bio: ['Participant A: labor problem notes', 'Participant B: housing policy and lived experience notes', 'Participant C: youth vision phrases', 'Participant D: conference echo draft'] },
    ],
    registerTitle: 'JOIN US',
    registerText: 'This is a collective catch-up session and a public declaration of survival. Join the conference and help write the next version of the archive.',
    registerButtons: [
      { label: 'Register for online conference', href: 'https://luma.com/dlbap5fn' },
      { label: 'Register for in-person event', href: 'https://luma.com/4hbxs8bx' },
    ],
  },
};

export default function Annual2026Archive({ lang = 'zh' }) {
  const copy = annualData[lang] || annualData.zh;
  const nextLang = lang === 'zh' ? 'en' : 'zh';
  const agendaKeys = Object.keys(copy.agendaTabs);
  const [activeSpeaker, setActiveSpeaker] = useState(copy.speakers[0]?.name);
  const [activeAgenda, setActiveAgenda] = useState(agendaKeys[0]);
  const [active, setActive] = useState('theme');
  const [dark, setDark] = useState(true);
  const palette = {
    bg: dark ? '#080b0a' : '#f3f4ed',
    panel: dark ? '#111614' : '#ffffff',
    ink: dark ? '#f6f3ea' : '#17211c',
    muted: dark ? 'rgba(246,243,234,.66)' : '#647063',
    line: dark ? 'rgba(246,243,234,.14)' : 'rgba(23,33,28,.14)',
    accent: '#c84b31',
    teal: '#00adb5',
    gold: '#ffd369',
  };

  const tabs = [
    ['theme', copy.nav.theme, BookOpen],
    ['agenda', copy.nav.agenda, Activity],
    ['speakers', copy.nav.speakers, Users],
    ['register', copy.nav.register, Key],
  ];
  const moveTabFocus = (event, keys, currentKey, selectTab, idPrefix) => {
    const currentIndex = keys.indexOf(currentKey);
    let nextIndex;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % keys.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + keys.length) % keys.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = keys.length - 1;
    else return;

    event.preventDefault();
    const nextKey = keys[nextIndex];
    selectTab(nextKey);
    requestAnimationFrame(() => document.getElementById(`${idPrefix}-${nextKey}`)?.focus());
  };

  return (
    <>
    <a className="skip-link" href="#annual-main-content">
      {lang === 'zh' ? '跳到主要內容' : 'Skip to content'}
    </a>
    <main id="annual-main-content" className="annual26" style={{ backgroundColor: palette.bg, color: palette.ink }} tabIndex="-1">
      <header className="annual26-header" style={{ borderColor: palette.line, backgroundColor: palette.bg }}>
        <a href={`#/${lang}/home`} className="annual26-brand">{copy.nav.home}</a>
        <nav role="tablist" aria-label={lang === 'zh' ? '年會內容' : 'Conference content'}>
          {tabs.map(([id, label, icon]) => (
            <button
              key={id}
              id={`annual-section-tab-${id}`}
              className={active === id ? 'active' : ''}
              onClick={() => setActive(id)}
              onKeyDown={(event) => moveTabFocus(event, tabs.map(([tabId]) => tabId), id, setActive, 'annual-section-tab')}
              role="tab"
              aria-controls={`annual-section-panel-${id}`}
              aria-selected={active === id}
              tabIndex={active === id ? 0 : -1}
            >
              {React.createElement(icon, { size: 16, 'aria-hidden': true })}
              {label}
            </button>
          ))}
        </nav>
        <a className="annual26-language" href={`#/${nextLang}/annual/2026`}>{copy.nav.language}</a>
        <button className="annual26-mode" onClick={() => setDark(!dark)}>
          {dark ? <Sun size={16} /> : <Moon size={16} />}
          {dark ? copy.nav.modeDay : copy.nav.modeNight}
        </button>
      </header>

      <section className="annual26-hero">
        <div>
          <p>{copy.tagline}</p>
          <h1>{copy.title}<span>{copy.subtitle}</span></h1>
        </div>
        <aside style={{ borderColor: palette.line }}>
          <strong>YDASIN2018_2026_OCT</strong>
          <span>2026.10.03 13:00-17:00</span>
          <a href={`#/${lang}/annual`}>{copy.nav.annual}<ArrowRight size={16} /></a>
          <a href="./proposal/proposal.html" target="_blank" rel="noreferrer">{copy.nav.proposal}<ArrowRight size={16} /></a>
        </aside>
      </section>

      <section className="annual26-window" style={{ backgroundColor: palette.panel, borderColor: palette.line }}>
          <div
            className="annual26-theme"
            id="annual-section-panel-theme"
            role="tabpanel"
            aria-labelledby="annual-section-tab-theme"
            hidden={active !== 'theme'}
          >
            <div className="annual26-copy">
              <p>{copy.intro}</p>
              <blockquote style={{ borderColor: palette.accent }}>{copy.core}</blockquote>
              <strong>{copy.vision}</strong>
            </div>
            <div className="annual26-stats">
              {copy.stats.map((stat) => (
                <article key={stat.label} style={{ borderColor: palette.line }}>
                  <span>{stat.label}</span>
                  <b>{stat.value}</b>
                  <p>{stat.text}</p>
                  <small>{stat.source}</small>
                </article>
              ))}
            </div>
          </div>

          <div
            className="annual26-agenda"
            id="annual-section-panel-agenda"
            role="tabpanel"
            aria-labelledby="annual-section-tab-agenda"
            hidden={active !== 'agenda'}
          >
            <div className="annual26-agenda-tabs" role="tablist" aria-label={copy.nav.agenda}>
              {agendaKeys.map((key) => (
                <button
                  key={key}
                  id={`annual-agenda-tab-${key}`}
                  type="button"
                  className={activeAgenda === key ? 'active' : ''}
                  onClick={() => setActiveAgenda(key)}
                  onKeyDown={(event) => moveTabFocus(event, agendaKeys, key, setActiveAgenda, 'annual-agenda-tab')}
                  role="tab"
                  aria-selected={activeAgenda === key}
                  aria-controls={`annual-agenda-panel-${key}`}
                  tabIndex={activeAgenda === key ? 0 : -1}
                >
                  {copy.agendaTabs[key].label}
                </button>
              ))}
            </div>
            {agendaKeys.map((key) => (
              <div
                id={`annual-agenda-panel-${key}`}
                key={key}
                role="tabpanel"
                aria-labelledby={`annual-agenda-tab-${key}`}
                hidden={activeAgenda !== key}
              >
                <strong className="annual26-date-line">{copy.agendaTabs[key].date}</strong>
                {copy.agendaTabs[key].items.map(([time, title, text]) => (
                  <article key={time} style={{ borderColor: palette.line }}>
                    <time>{time}</time>
                    <div>
                      <h2>{title}</h2>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>

          <div
            className="annual26-speakers"
            id="annual-section-panel-speakers"
            role="tabpanel"
            aria-labelledby="annual-section-tab-speakers"
            hidden={active !== 'speakers'}
          >
            {copy.speakers.map((speaker, index) => {
              const Icon = speaker.icon || Layers;
              const isOpen = activeSpeaker === speaker.name;
              return (
              <article className={isOpen ? 'active' : ''} key={speaker.name} style={{ borderColor: palette.line }}>
                <button
                  id={`annual-speaker-button-${index}`}
                  type="button"
                  onClick={() => setActiveSpeaker(isOpen ? '' : speaker.name)}
                  aria-controls={`annual-speaker-panel-${index}`}
                  aria-expanded={isOpen}
                >
                  <span>{React.createElement(Icon, { size: 28, 'aria-hidden': true })}</span>
                  <strong className="annual26-speaker-heading">
                    <b>{speaker.name}</b>
                    <small>{speaker.role}</small>
                  </strong>
                  <ChevronDown size={18} aria-hidden="true" />
                </button>
                <p>{speaker.topic}</p>
                <div id={`annual-speaker-panel-${index}`} role="region" aria-labelledby={`annual-speaker-button-${index}`} hidden={!isOpen}>
                  <ul>
                    {speaker.bio.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </article>
              );
            })}
          </div>

          <div
            className="annual26-register"
            id="annual-section-panel-register"
            role="tabpanel"
            aria-labelledby="annual-section-tab-register"
            hidden={active !== 'register'}
          >
            <ShieldCheck size={46} aria-hidden="true" />
            <h2>{copy.registerTitle}</h2>
            <p>{copy.registerText}</p>
            <div className="annual26-register-actions">
              {copy.registerButtons.map((button) => (
                <a key={button.href} href={button.href} target="_blank" rel="noreferrer">
                  {button.label}
                  <ArrowRight size={18} />
                </a>
              ))}
            </div>
          </div>
      </section>
    </main>
    </>
  );
}

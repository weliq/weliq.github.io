// =============================================================
//  Weliq 全站設定（改名、換網域、加 AdSense 都只需改呢個檔案）
//  Single source of truth for brand, URL, author and AdSense.
// =============================================================

export const SITE = {
  // 品牌名稱：改呢度，全站標題、Logo 文字、版權、JSON-LD 都會跟住變
  name: 'Weliq',
  // 品牌副標題 / 口號
  tagline: '香港退休・銀髮理財・醫療保障指南',
  // 首頁及預設 meta description
  description:
    'Weliq 整理香港退休規劃、長者福利、醫療保障、穩健理財及銀髮生活資訊：樂悠咭「兩蚊兩折」、長者醫療券、香港年金計劃、強積金提取及政府津貼，資料以官方來源為本。',
  // 正式網址（無尾斜線）。轉自訂網域時改呢度，並喺 public/ 加 CNAME
  url: 'https://weliq.github.io',
  locale: 'zh-HK',
  ogLocale: 'zh_HK',
  // 聯絡電郵（聯絡我們、私隱政策會顯示）。
  // ⚠️ 暫用此地址，正式啟用前請改為 Weliq 專用電郵；留空時聯絡頁只顯示 contactUrl（GitHub Issues）。
  contactEmail: 'vvotzs@gmail.com',
  contactUrl: 'https://github.com/weliq/weliq.github.io/issues',
  // 每頁文章數（首頁「最新」、分類、標籤、彙整分頁）
  postsPerPage: 9,
  // 預設分享圖（OG image）
  defaultOgImage: '/images/og-default.png',
  // 網站成立年份（版權用）
  foundedYear: 2026,
};

// =============================================================
//  品牌圖像（BRAND）：換品牌時換晒呢度嘅檔案路徑同 alt 就得，模板唔使改。
// =============================================================
export const BRAND = {
  logo: {
    alt: 'Weliq 香港退休・銀髮理財・醫療保障指南',
    desktop: { webp: '/brand/logo-header.webp', png: '/brand/logo-header.png', width: 221, height: 44 },  // ≥640px
    mobile: { webp: '/brand/logo-header-m.webp', png: '/brand/logo-header-m.png', width: 169, height: 32 }, // <640px（無口號版）
  },
  // 所有品牌檔案放 public/brand/（/favicon.ico 例外：瀏覽器會直接搵根目錄）
  icon: '/brand/icon-512.png',            // JSON-LD publisher / Organization logo、manifest 512
  icon192: '/brand/icon-192.png',         // manifest 192
  favicon32: '/brand/favicon-32.png',
  appleTouchIcon: '/brand/apple-touch-icon.png', // 180×180，實色底
  footerIcon: '/brand/icon-72.png', // 頁尾細 icon（36px 顯示）
  footerBlurb: 'Weliq 專寫香港退休規劃、長者福利、醫療保障同銀髮生活。每篇文章返查政府部門、法定機構同公營機構官方網頁，列明最後核對日期；金額同資格以官方最新公布為準。',
};

// 頁尾連結（分類一欄自動由 CATEGORIES 生成）
export const FOOTER = {
  about: { title: '關於本站', links: [ ['關於我們', '/about/'], ['聯絡我們', '/contact/'], ['電郵訂閱', '/subscribe/'], ['文章彙整', '/archive/'], ['RSS', '/rss.xml'] ] },
  legal: { title: '法律資訊', links: [ ['私隱政策', '/privacy/'], ['免責聲明', '/disclaimer/'], ['使用條款', '/terms/'] ] }, // 「Cookie 設定」自動加喺最尾
};

// =============================================================
//  首頁（HOME）：所有首頁文案同區塊都由呢度控制，模板係通用財經版面
//  （hero → 最新（頭條＋2）→ 精選指南 → 分類區塊 → 更多文章 → 按範疇瀏覽）。
// =============================================================
export const HOME = {
  hero: {
    eyebrow: '香港退休・銀髮理財・長者福利備忘',
    title: ['樂悠咭、醫療券、年金、強積金，', '退休要用嘅數，一次睇齊。'], // 每個元素一行（桌面換行）
    sub: '樂悠咭「兩蚊兩折」、長者醫療券、香港年金計劃、強積金提取同各項長者津貼——每篇按政府部門同法定機構官方公布整理，附來源連結同最後核對日期。',
    note: 'Weliq 唔係銀行、保險公司、醫療機構或持牌財務機構；內容只供一般參考，金額同資格以官方機構最新公布為準。',
    primary: { label: '瀏覽全部指南', href: '/archive/' },
    secondary: { label: '關於 Weliq', href: '/about/' },
  },
  latestTitle: '最新退休長者指南',
  moreTitle: '更多退休・長者福利文章',
  moreCount: 6,
  // 精選指南（留空陣列 = 唔顯示呢個區塊）。slug = 文章檔名；icon = 24×24 SVG path（stroke 線條）。
  highlightsTitle: '退休前後必睇',
  highlights: [
    { slug: 'joyyou-card-2-dollar-scheme-2026', title: '樂悠咭・兩蚊兩折', desc: '2026年4月3日起點計車費、申請及手機版', icon: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/><path d="M17 8.5v3"/>' },
    { slug: 'elderly-health-voucher-2026', title: '長者醫療券', desc: '每年 $2,000、配偶共用、灣區 21 個服務點', icon: '<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/><path d="M12 10v5M9.5 12.5h5"/>' },
    { slug: 'hk-public-annuity-guide-2026', title: '香港年金計劃', desc: '保費、每月年金、身故賠償及退保安排', icon: '<path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 4v4M5.6 8.6l2.1 2.1M18.4 8.6l-2.1 2.1"/>' },
    { slug: 'mpf-withdrawal-rules-2026', title: '強積金提取', desc: '65歲、60歲提早退休、永久離港等條件', icon: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>' },
  ],
  // 分類區塊：按 CATEGORIES 次序，喺「最新」以外仲有 ≥ categoryBlockMin 篇嘅分類先出（每個 3 篇）；[] = 自動，填 key 陣列 = 指定。
  categoryBlocks: [],
  categoryBlockMin: 3,
  categoryBlockMax: 3, // 最多幾多個分類區塊
  browseTitle: '按長者題目瀏覽',
};

// 作者（誠實編輯身份；可自由修改；slug 會成為 /author/<slug>/ 網址）
export const AUTHORS = {
  'editor': {
    name: '阿儀',
    slug: 'ah-yee',
    title: 'Weliq 退休主筆',
    bio: '阿儀專寫香港退休規劃、長者福利、醫療保障同穩健理財題目，整理政府部門、法定機構同公營機構官方公布，並標明核對日期；未公布或會變動嘅數字會寫明「以官方最新公布為準」。阿儀唔係持牌金融、保險、醫療或法律專業人士，文章只供一般參考。',
  },
};
export const DEFAULT_AUTHOR = 'editor';

// 分類：key = 網址 slug（/category/<key>/），name = 顯示名稱
export const CATEGORIES = {
  retirement: {
    name: '退休規劃',
    description: '強積金、公共年金、安老按揭同退休預算，幫你計清退休後每個月嘅收入同開支。',
    icon: '<path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 4v4M5.6 8.6l2.1 2.1M18.4 8.6l-2.1 2.1"/>',
  },
  'silver-benefits': {
    name: '長者福利',
    description: '樂悠咭、$2乘車、長者醫療券、政府津貼同各項長者福利，申請資格同最新安排一目了然。',
    icon: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
  },
  insurance: {
    name: '醫療保險',
    description: '自願醫保（VHIS）、危疾、門診同醫療保障知識，投保前要識嘅保障範圍、條款同注意事項。',
    icon: '<path d="M12 3l7 3v6c0 4.2-2.8 7.3-7 9-4.2-1.7-7-4.8-7-9V6z"/><path d="M9 12h6M12 9v6"/>',
  },
  finance: {
    name: '穩健理財',
    description: '定期存款、銀色債券、政府債券同遺產規劃，適合退休人士嘅低風險理財知識。',
    icon: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  },
  living: {
    name: '銀髮生活',
    description: '安老院舍、家居護理、長者餐飲購物優惠同樂齡生活點子，過好退休每一天。',
    icon: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M12 17s-3-1.8-3-4a1.8 1.8 0 0 1 3-1.2A1.8 1.8 0 0 1 15 13c0 2.2-3 4-3 4z"/>',
  },
};

// =============================================================
//  Google AdSense
//  ⚠️ publisherId 留空 = 全站唔會載入任何廣告程式碼，所有廣告位都唔會輸出，
//     亦唔會產生 ads.txt。AdSense 批核後，填入 "ca-pub-XXXXXXXXXXXXXXXX"。
//  slots：喺 AdSense 建立「廣告單元」後，把各自嘅 data-ad-slot 數字填入；
//         留空嘅位置會用「自動尺寸」單元但無 slot ID（建議逐個填好）。
// =============================================================
// Google Analytics 4 + Consent Mode v2：ga4Id 留空 = 唔載入任何 GA4；填好後只喺 productionHost 上報。
export const ANALYTICS = {
  ga4Id: 'G-BS8N5JCV2H', // Weliq GA4 衡量 ID（weliq.github.io，Property 571491631）
  productionHost: 'weliq.github.io',
  // 呢啲地區預設 denied（EEA + 英國 + 瑞士），其他地區預設 granted
  deniedRegions: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],
};

export const ADSENSE = {
  publisherId: '', // 例如 'ca-pub-1234567890123456'（現時刻意留空）
  slots: {
    inArticleTop: '', // 文章引言之後
    inArticleMid: '', // 文章中段（約一半 H2 位置）
    afterContent: '', // 文章完結後
    sidebar: '', // 桌面版側欄
  },
};

export const adsEnabled = () => /^ca-pub-\d{10,20}$/.test(ADSENSE.publisherId.trim());

// =============================================================
//  配色主題（THEME）
//  改 THEME 一個字就換晒全站顏色。所有顏色會變成 CSS 變數（--c-primary、--c-accent…），
//  衍生色（淺色底、文字用嘅深色 accent、accent 按鈕上嘅字色）由 src/lib/theme.mjs
//  按 WCAG AA（4.5:1）自動計算，唔使手動調。
//  Weliq 主題：沉穩青綠 + 暖金，與同系列理財站嘅橙藍明確區分。
//    primary #0F5C5C = 頁頭頂線、hero、H1/H2、表格標題列、logo（配白字）
//    accent  #C58B2A = 暖金，只作細小非文字裝飾（圖示、底線、進度、分隔）
//    cta     #8A5A12 = 全站唯一實色白字按鈕（深金），hover #6E470D、active #553607
// =============================================================
export const THEMES = {
  'weliq-teal-gold': {
    label: '青綠・暖金',
    primary: '#0F5C5C', accent: '#C58B2A', bg: '#FFFFFF', alt: '#F4F8F7',
    text: '#1B2B2A', muted: '#566A6B',
    accentInk: '#7A5510', success: '#2E9E7B', successInk: '#0F5C5C',
    cta: '#8A5A12', ctaHover: '#6E470D', ctaActive: '#553607',
    dealBg: '#EEF7F4', dealFg: '#0F5C5C', dealBorder: '#BFE0D8',
    tagBg: '#FBF1DC', tagFg: '#7A5510',
  },
};
// 現用主題。build 時可用環境變數 WELIQ_THEME 臨時覆蓋（只供預覽）。
export const THEME = 'weliq-teal-gold';

// =============================================================
//  電郵訂閱（Newsletter）
//  provider 留空 = 全站唔顯示任何訂閱表格（首頁、文章尾、頁尾都唔出），
//  /subscribe/ 頁只顯示「電郵訂閱即將推出」+ RSS，並設 noindex；唔會有壞咗嘅表格。
//  開通方法（揀一個，填好對應欄位）：
//   • buttondown：provider: 'buttondown'，buttondown.username = 你嘅 Buttondown 用戶名
//   • mailerlite：provider: 'mailerlite'，mailerlite.action = MailerLite 嵌入表格 <form action="…"> 完整網址
//   • formspree：provider: 'formspree'，formspree.formId = Formspree 表格 ID
//  ⚠️ 唔好作一個用戶名／ID；未開帳戶就保持留空。
// =============================================================
export const NEWSLETTER = {
  provider: 'mailerlite', // '' | 'buttondown' | 'mailerlite' | 'formspree'
  buttondown: { username: '' },
  mailerlite: { action: 'https://assets.mailerlite.com/jsonp/2884528/forms/207702424575543203/subscribe' },
  formspree: { formId: '' },
  heading: '每周一封，長者福利同退休資訊',
  blurb: '樂悠咭、醫療券、年金同津貼有新變動，第一時間話你知。免費訂閱，隨時一撳取消。',
};

/** 根據 NEWSLETTER 設定，回傳表格設定；未設定好就回傳 null（即唔顯示表格） */
export function newsletterForm() {
  const n = NEWSLETTER;
  const p = (n.provider || '').trim();
  if (p === 'buttondown' && /^[A-Za-z0-9_-]+$/.test(n.buttondown.username.trim()))
    return { provider: p, action: `https://buttondown.com/api/emails/embed-subscribe/${n.buttondown.username.trim()}`, emailName: 'email', hidden: { embed: '1' }, mode: 'no-cors' };
  if (p === 'mailerlite' && /^https:\/\/[^\s"]+$/.test(n.mailerlite.action.trim()))
    return { provider: p, action: n.mailerlite.action.trim(), emailName: 'fields[email]', hidden: { 'ml-submit': '1', anticsrf: 'true' }, mode: 'no-cors' };
  if (p === 'formspree' && /^[A-Za-z0-9]+$/.test(n.formspree.formId.trim()))
    return { provider: p, action: `https://formspree.io/f/${n.formspree.formId.trim()}`, emailName: 'email', hidden: {}, mode: 'cors', honeypotName: '_gotcha' };
  return null;
}

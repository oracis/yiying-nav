// ===== 分类配置（仅作导航占位，无数据）=====
const categories = [
  { id: 'z-mirror', name: '镜像入口', icon: '🔗', color: '#10b981' },
  { id: 'z-client', name: '客户端', icon: '📥', color: '#3b82f6' },
  { id: 'z-tool', name: '下载工具', icon: '🔧', color: '#f59e0b' },
  { id: 'z-resource', name: '综合资源', icon: '🗂️', color: '#ec4899' },
  { id: 'z-nav', name: '导航大全', icon: '📑', color: '#06b6d4' },
  { id: 'faq', name: '使用指南', icon: '💡', color: '#8b5cf6' },
];

// ===== 分类数据（全部为空，内容直接展示在首页）=====
const categoryData = {};

// ===== Z站数据 =====
const zlibCards = [
  {
    title: '镜像入口',
    icon: '🔗',
    iconBg: 'rgba(16,185,129,0.15)',
    iconColor: '#34d399',
    desc: '国内可直接访问的镜像站点，无需科学上网',
    items: [
      { label: '镜像1', text: 'zlib.re', status: 'ok', link: 'https://zlib.re/' },
      { label: '镜像2', text: 'zlib.by', status: 'ok', link: 'https://zlib.by/' },
    ]
  },
  {
    title: '官网入口',
    icon: '🌐',
    iconBg: 'rgba(59,130,246,0.15)',
    iconColor: '#60a5fa',
    desc: '官方主站，需科学上网访问',
    items: [
      { label: '官网', text: 'zh.z-library.sk', status: 'ok', link: 'https://zh.z-library.sk/' },
      { label: '说明', text: '打不开请参考使用指南', status: 'warn' },
    ]
  },
  {
    title: '客户端下载',
    icon: '📥',
    iconBg: 'rgba(139,92,246,0.15)',
    iconColor: '#c4b5fd',
    desc: '支持 Win/Mac/Linux/安卓，每天可下载20本',
    items: [
      { label: '本地页面', text: '查看下载工具', status: 'ok', link: './client/' },
      { label: '官网', text: 'ztsg.pages.dev', status: 'ok', link: 'https://ztsg.pages.dev/' },
    ]
  },
  {
    title: 'OLIB下载工具',
    icon: '🔧',
    iconBg: 'rgba(245,158,11,0.15)',
    iconColor: '#fbbf24',
    desc: 'Z站国内下载工具，免注册高速无限制下载',
    items: [
      { label: '访问', text: '本地页面', status: 'ok', link: './olib/' },
      { label: '官网', text: 'olibz.wwwnav.com', status: 'ok', link: 'https://olibz.wwwnav.com/' },
      { label: '适配', text: '仅 Windows', status: 'warn' },
    ]
  },
  {
    title: '综合资源',
    icon: '🗂️',
    iconBg: 'rgba(236,72,153,0.15)',
    iconColor: '#f472b6',
    desc: '电子书、电影、音乐、游戏等综合资源',
    items: [
      { label: '资源站', text: 'wangpanziyuan.pages.dev', status: 'ok', link: 'https://wangpanziyuan.pages.dev/' },
      { label: '内容', text: '100W+电子书 · 2000+电影', status: 'warn' },
    ]
  },
  {
    title: '导航大全',
    icon: '📑',
    iconBg: 'rgba(6,182,212,0.15)',
    iconColor: '#67e8f9',
    desc: '更多电子书网站入口和影视动漫导航',
    items: [
      { label: '电子书', text: 'dianzishu.wwwnav.com', status: 'ok', link: 'https://dianzishu.wwwnav.com/' },
      { label: '影视', text: 'appxiazai.pages.dev', status: 'ok', link: 'https://appxiazai.pages.dev/' },
    ]
  },
];

// ===== FAQ数据 =====
const faqs = [
  { q: '无法访问主域名怎么办？', a: '使用镜像站、客户端，或修改 DNS 为 1.1.1.1 和 1.0.0.1。推荐直接使用镜像入口，无需科学上网。' },
  { q: '下载次数受限怎么办？', a: '更换 IP（切换 WiFi/移动数据）、注册账号（10次/天）或捐赠账号（更多次数）。客户端用户每天可下载 20 本。' },
  { q: '所有需要开通会员才能下载的是真的吗？', a: '⚠️ 所有需要开通会员才能下载的均为诈骗，请注意防范！Z站本身是免费的。' },
  { q: '支持哪些下载格式？', a: '支持 PDF、EPUB、MOBI 等多种格式，提供批量下载和断点续传功能。' },
  { q: '资源规模有多大？', a: '超过 1.3 亿本电子书 + 8000 万篇学术论文，涵盖文学、科技、历史等全学科领域。' },
];

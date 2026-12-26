export type StationDeliveryMode =
  | 'streamlit-external'
  | 'media-brief'
  | 'pages-fastapi'
  | 'faq'
  | 'reserved';

export interface StationItem {
  id: number;
  slug: string;
  title: string;
  shortLabel: string;
  summary: string;
  image: string;
  deliveryMode: StationDeliveryMode;
  actionLabel: string;
  url?: string;
  statusNote: string;
  futureRoadmap?: string;
  highlights: string[];
  /** 後續拆分或改版時可在此留存舊連結，避免遺失 */
  legacyUrl?: string;
}

export const STATIONS: StationItem[] = [
  {
    id: 1,
    slug: 't100-ops',
    title: 'T100 營運與作業輔助',
    shortLabel: '第 1 站',
    summary: '維持 Streamlit 運作，透過總站摘要卡與外開按鈕進入檢視。',
    image: '/images/t100.webp',
    deliveryMode: 'streamlit-external',
    actionLabel: '開啟 Streamlit',
    statusNote: '外開摘要卡',
    highlights: ['Streamlit 獨立託管', '無搜尋框控制台入口'],
  },
  {
    id: 2,
    slug: 'schedule-equipment-agent',
    title: '生管排程與設備故障診斷',
    shortLabel: '第 2 站',
    summary:
      '生管排程為主，目前暫時整合 AI Agent 設備故障診斷功能；後續拆分或調整頁面後再同步更新。',
    image: '/images/schedule.webp',
    deliveryMode: 'streamlit-external',
    actionLabel: '開啟排程與診斷',
    url: 'https://smart-equipment-ai-agent-ap4wfhao83yqfbvzoya86b.streamlit.app/',
    statusNote: 'Streamlit 整合中',
    futureRoadmap: '待設備故障診斷獨立或拆分後更新分流連結',
    highlights: ['生管排程', 'AI Agent 設備故障診斷（暫併）'],
  },
  {
    id: 3,
    slug: 'vision-showcase',
    title: '視覺辨識展示（截圖與短片）',
    shortLabel: '第 3 站',
    summary: '改以截圖與短片說明核心流程與辨識結果，避免常駐容器冷啟動。',
    image: '/images/vision.webp',
    deliveryMode: 'media-brief',
    actionLabel: '查看截圖與短片',
    statusNote: '靜態影音說明',
    highlights: ['截圖導覽', '短片重點回放'],
  },
  {
    id: 4,
    slug: 'auto-detect-alert',
    title: 'AI 自動檢測與多端預警通知',
    shortLabel: '第 4 站',
    summary:
      '自動偵測異常並同步推送至 HMI、手機與電腦；原雲端資安監控已移除，待後續改版一併替換頁面。',
    image: '/images/security.webp',
    deliveryMode: 'streamlit-external',
    actionLabel: '開啟預警系統',
    url: 'https://my-ai-security-dash.streamlit.app/',
    legacyUrl: 'https://my-ai-security-dash.streamlit.app/',
    statusNote: '待同步替換頁面',
    futureRoadmap: '視需求評估導入機器學習模型；改版後改為 AI Agent 設備故障診斷',
    highlights: ['AI 自動檢測', 'HMI / 手機 / 電腦同步通知'],
  },
  {
    id: 5,
    slug: 'three-star-fullstack',
    title: '全端應用展示（Pages + FastAPI）',
    shortLabel: '第 5 站',
    summary:
      '前端託管於 Cloudflare Pages，FastAPI 後端獨立外掛於外部免費雲端；定時或手動喚醒僅作輔助。',
    image: '/images/three-star.webp',
    deliveryMode: 'pages-fastapi',
    actionLabel: '進入互動前端',
    statusNote: '前後端分離',
    highlights: ['Cloudflare Pages 前端', '外部免費雲端 FastAPI'],
  },
  {
    id: 6,
    slug: 'faq',
    title: '常見問答與架構說明（FAQ）',
    shortLabel: '第 6 站',
    summary: '集中說明部署邊界、冷啟動策略、資料更新頻率與各站分工。',
    image: '/images/cs-bot.webp',
    deliveryMode: 'faq',
    actionLabel: '閱讀 FAQ',
    statusNote: '靜態說明',
    highlights: ['架構邊界', '面試與檢閱快查'],
  },
  {
    id: 7,
    slug: 'reserved-lab',
    title: '預留擴充站點',
    shortLabel: '第 7 站',
    summary: '保留給後續新增實驗或專案模組，不影響現有 6 站導覽與建置。',
    image: '/images/misc.webp',
    deliveryMode: 'reserved',
    actionLabel: '保留中',
    statusNote: '擴充預留',
    highlights: ['模組化插槽', '低耦合擴充'],
  },
];
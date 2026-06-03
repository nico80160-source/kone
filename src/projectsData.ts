import { Project, SkillGroup } from './types';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: '系統架構與設計 (Architecture & Design)',
    skills: [
      '大型分散式系統架構',
      '政府級高資安架構 (OWASP TOP 10 / ISMS 27001)',
      '關聯式資料庫設計 & 性能優化',
      '微服務與群集負載平衡',
      'GIS 地理資訊整合',
      '跨機關單一窗口與資料介接規格設計'
    ]
  },
  {
    category: '後端開發技術 (Backend Tech Stack)',
    skills: [
      '.NET Core / ASP.NET MVC / WebForms',
      'Java Spring Boot / Spring Cloud',
      'Node.js / Express',
      'RESTful API / SOAP Web Services',
      'SSO 單一登入與 PKI 金鑰晶片卡驗證'
    ]
  },
  {
    category: '前端開發技術 (Frontend Tech Stack)',
    skills: [
      'React / Redux / Tailwind CSS',
      'TypeScript / ESNext',
      'Vue.js',
      'Responsive Web Design (RWD) 響應式網頁',
      '無障礙網頁規格 (Web Accessibility Guidelines 2.0 AA)'
    ]
  },
  {
    category: '資料庫與基礎設施 (Databases & DevOps)',
    skills: [
      'Oracle / RAC & PL/SQL',
      'Microsoft SQL Server / SSRS',
      'PostgreSQL / MySQL',
      'IIS / Apache / Nginx 伺服器配置',
      'CI/CD 流程規劃 & Git 版本控管'
    ]
  },
  {
    category: '專案管理與業務分析 (Management & Analysis)',
    skills: [
      '服務建議書編寫 (曾參與多項千萬級政府標案提案)',
      '系統需求分析 (SA) 與功能規格書編寫',
      '專案進度與品質管理',
      '資安漏洞弱點掃描修補 (Fortify / Nessus)',
      '客戶溝通與公部門跨單位協調'
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-1",
    title: "大臺中 勞工行政管理資訊系統",
    client: "臺中市政府勞工局",
    period: "2014/11 ~ 2018/07",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/勞工_anpxcb.png",
    domainTag: "勞工行政"
  },
  {
    id: "proj-1999",
    title: "台中市政府陳情整合平台-1999",
    client: "台中市政府",
    period: "2016/10~2018/07",
    image: "https://images.unsplash.com/photo-1521791136364-7286472b5b5c?auto=format&fit=crop&q=80&w=300",
    domainTag: "市政服務"
  },
  {
    id: "proj-2",
    title: "食品藥物稽查管理系統",
    client: "臺中市食品藥物安全處",
    period: "2017/12 ~ 2018/07",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/食_gmt1ps.png",
    domainTag: "醫療衛安"
  },
  {
    id: "proj-3",
    title: "臺北市旅遊服務中心 內部行政網站",
    client: "臺北市政府觀光傳播局",
    period: "2014/11 ~ 2018/07",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/旅_kix0xn.png",
    domainTag: "市政服務"
  },
  {
    id: "proj-4",
    title: "宜蘭縣議會議事系統 整體改善計畫案",
    client: "宜蘭縣議會",
    period: "2015/3 ~ 2016/8",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/宜蘭_yoqllo.png",
    domainTag: "議事治安與採購"
  },
  {
    id: "proj-5",
    title: "臺中市 緊急醫療救護作業系統",
    client: "臺中市衛生局",
    period: "2017/05 ~ 2018/07",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/緊急_gbcd6p.png",
    domainTag: "醫療照護"
  },
  {
    id: "proj-6",
    title: "Easy Go為民服務單一櫃檯暨跨區服務系統維護案",
    client: "臺中市民政局",
    period: "2015/11 ~ 2018/07",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/easy_yre7q7.png",
    domainTag: "市政服務"
  },
  {
    id: "proj-7",
    title: "檢警環查緝環保犯罪 通報系統改版增修案",
    client: "臺中市環保局",
    period: "2017/01 ~ 2018/07",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/檢警_aweco3.png",
    domainTag: "議事治安與採購"
  },
  {
    id: "proj-8",
    title: "大臺中人力資源網",
    client: "臺中市勞工局",
    period: "2016/01 ~ 2017/03",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/人力_mlzfge.png",
    domainTag: "勞工行政"
  },
  {
    id: "proj-9",
    title: "就業平等網",
    client: "臺中市勞工局",
    period: "2015/05 ~ 2018/06",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/就業_u8wdym.png",
    domainTag: "勞工行政"
  },
  {
    id: "proj-10",
    title: "求職防騙暨保障就業隱私 宣導網",
    client: "臺中市勞工局",
    period: "2015/05 ~ 2018/06",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/job_oueydy.png",
    domainTag: "勞工行政"
  },
  {
    id: "proj-11",
    title: "採購招標資訊系統",
    client: "金門縣採購招標所",
    period: "2017/10 ~ 2018/06",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/金門_fyhdfj.png",
    domainTag: "議事治安與採購"
  },
  {
    id: "proj-12",
    title: "客家數位探索樂園-愛玩客",
    client: "客家委員會客家文化發展中心",
    period: "2014/3 ~ 2014/12",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/愛玩客_fywvko.png",
    domainTag: "教育與文化"
  },
  {
    id: "proj-13",
    title: "學員輔導管理資訊系統",
    client: "勞動部勞動力發展署中彰投分署",
    period: "2017/10 ~ 2018/07",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/學原_dp0zby.png",
    domainTag: "教育與文化"
  },
  {
    id: "proj-14",
    title: "國中小代理代課教師暨幼兒園教保服務人員人才庫平臺",
    client: "教育部國民及學前教育署 國立臺中科技大學",
    period: "2018/3 ~ 2018/07",
    image: "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_1440,w_720,f_auto,q_auto/1440862/代理代課_um9byj.png",
    domainTag: "教育與文化"
  },
  {
    id: "proj-15",
    title: "出生通報系統",
    client: "國民健康署",
    period: "98/09 ~ 103/01",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    domainTag: "醫療照護"
  },
  {
    id: "proj-16",
    title: "婦幼健康管理資料庫系統",
    client: "國民健康署",
    period: "98/09 ~ 103/01",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    domainTag: "醫療照護"
  },
  {
    id: "proj-17",
    title: "全國遺傳診斷系統",
    client: "國民健康署",
    period: "98/09 ~ 100/12",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    domainTag: "醫療照護"
  },
  {
    id: "proj-18",
    title: "精神照護資訊管理系統",
    client: "衛生福利部",
    period: "98/09 ~ 100/12",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    domainTag: "醫療照護"
  },
  {
    id: "proj-19",
    title: "自殺防治管理系統",
    client: "衛生福利部",
    period: "98/09 ~ 100/12",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    domainTag: "醫療照護"
  },
  {
    id: "proj-20",
    title: "身心障礙管理系統",
    client: "衛生福利部",
    period: "98/09 ~ 100/12",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    domainTag: "醫療照護"
  },
  {
    id: "proj-21",
    title: "衛生署便民服務網",
    client: "衛生福利部",
    period: "98/09 ~ 100/12",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    domainTag: "醫療照護"
  },
  {
    id: "proj-22",
    title: "公共衛生資訊入口網",
    client: "衛生福利部",
    period: "98/09 ~ 100/12",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    domainTag: "醫療照護"
  }
];

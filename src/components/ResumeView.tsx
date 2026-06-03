import React from 'react';
import { 
  Mail, GraduationCap, Briefcase, 
  Users, Layers, Trophy, HeartHandshake, FileBadge
} from 'lucide-react';

export default function ResumeView() {
  const coreCompetencies = [
    {
      title: '專案管理',
      items: [
        '大型資訊系統建置與導入',
        '專案時程與風險控管',
        '預算與資源管理',
        '驗收與上線管理',
        '利害關係人管理'
      ]
    },
    {
      title: '產品規劃',
      items: [
        '需求訪談與分析',
        '功能規格設計',
        '產品策略規劃',
        '使用者流程設計',
        'UI／UX規劃與優化'
      ]
    },
    {
      title: '團隊領導',
      items: [
        '60+人跨職能團隊管理',
        '專案制度與SOP建立',
        '跨部門溝通協調',
        '資源整合與推動'
      ]
    },
    {
      title: '產業經驗',
      items: [
        '政府資訊系統',
        '醫療資訊系統',
        '公共衛生資訊系統',
        '遊戲產品開發',
        'Web / App平台建置'
      ]
    }
  ];

  const accomplishments = [
    {
      category: '專案成果',
      icon: Briefcase,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
      items: [
        '累積參與50+個百萬至千萬級專案',
        '主導10+項政府及醫療資訊系統建置與維運',
        '負責3000萬級公共衛生資訊系統重構專案',
        '執行全台多縣市政府及衛生單位專案'
      ]
    },
    {
      category: '產品成果',
      icon: Layers,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
      items: [
        '規劃20+款遊戲產品',
        '推動Web/App平台從0到1建置',
        '主導產品規劃、開發、測試與上線'
      ]
    },
    {
      category: '團隊成果',
      icon: Users,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
      items: [
        '統籌60+人跨職能團隊',
        '建立專案管理制度與SOP',
        '提升團隊執行效率30%以上'
      ]
    }
  ];

  const workExperience = [
    {
      company: '采威國際股份有限公司',
      role: '資深專案經理／產品經理',
      period: '2026/01－至今',
      contributions: [
        '主導3000萬級公共衛生資訊系統重構專案',
        '整合全台多單位需求訪談與業務分析',
        '梳理法規及作業流程，建立系統需求藍圖',
        '規劃產品策略與UI／UX優化方向',
        '協調跨部門團隊推動專案執行與驗收'
      ],
      results: []
    },
    {
      company: '中佑資訊股份有限公司',
      role: '專案經理／產品經理',
      period: '2019/05－2024/07',
      contributions: [
        '規劃20+款遊戲產品功能與營運需求',
        '統籌60+人跨職能團隊完成Web/App平台建置',
        '建立專案管理制度與SOP',
        '執行市場研究與競品分析',
        '推動產品開發、測試及正式上線'
      ],
      results: [
        '完成平台及產品從0到1建置並正式營運',
        '建立跨部門協作流程與管理機制',
        '整合工程、美術、營運及行銷團隊資源'
      ]
    },
    {
      company: '富研智醫股份有限公司',
      role: '專案經理',
      period: '2014/11－2018/10',
      contributions: [
        '主導10+項政府及醫療資訊系統專案',
        '執行需求訪談與使用者體驗優化',
        '負責專案驗收測試與品質管理',
        '規劃教育訓練與客戶導入',
        '撰寫政府標案及服務建議書'
      ],
      results: [
        '累積管理專案金額超過千萬元',
        '年均辦理20+場客戶教育訓練',
        '年均完成20+件標案服務建議書'
      ]
    },
    {
      company: '新陽電腦科技股份有限公司',
      role: '助理工程師',
      period: '2009/09－2014/02',
      contributions: [
        '醫療資訊系統維運與技術支援',
        '問題分析與數據報表整理',
        '系統功能測試與優化建議',
        '全台巡迴教育訓練'
      ],
      results: []
    }
  ];

  const getCompetencyStyle = (title: string) => {
    switch (title) {
      case '專案管理':
        return 'bg-[#edfbf4] dark:bg-slate-900/50 border-emerald-100/80 dark:border-slate-850 hover:bg-[#e4faf0]/80 text-[#0f5132] dark:text-emerald-450';
      case '產品規劃':
        return 'bg-[#edfcfc] dark:bg-slate-900/50 border-cyan-100/80 dark:border-slate-855 hover:bg-[#e3fafc]/80 text-[#055160] dark:text-cyan-455';
      case '團隊領導':
        return 'bg-[#f5f3ff] dark:bg-slate-900/50 border-violet-100/80 dark:border-slate-860 hover:bg-[#ede9fe]/80 text-[#4c1d95] dark:text-violet-405';
      case '產業經驗':
        return 'bg-[#fffbeb] dark:bg-slate-900/50 border-amber-100/80 dark:border-slate-865 hover:bg-[#fef3c7]/80 text-[#78350f] dark:text-amber-455';
      default:
        return 'bg-slate-50 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-300';
    }
  };

  const getCompetencyDot = (title: string) => {
    switch (title) {
      case '專案管理': return 'bg-emerald-500 shadow-sm shadow-emerald-200';
      case '產品規劃': return 'bg-cyan-500 shadow-sm shadow-cyan-200';
      case '團隊領導': return 'bg-violet-500 shadow-sm shadow-violet-200';
      case '產業經驗': return 'bg-amber-500 shadow-sm shadow-amber-200';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-fade-in pb-16">
      
      {/* Top Header Card */}
      <div className="bg-white/80 dark:bg-slate-900/90 backdrop-blur-md border border-emerald-100/60 dark:border-slate-800/80 rounded-3xl p-8 shadow-md shadow-emerald-100/20 dark:shadow-none flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-200/20 hover:border-emerald-200/50">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-400 text-[10px] font-mono tracking-widest uppercase font-bold whitespace-nowrap shadow-3xs animate-pulse">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Senior PM & Product Expert</span>
          </div>
          <div className="space-y-1.5">
            <h1 className="text-4xl sm:text-5xl md:text-5.5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 bg-clip-text text-transparent leading-none py-1">
              李佩陵 Kone Li
            </h1>
            <p className="text-sm font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1">
              <span>資深專案經理 ｜ 產品經理</span>
              <span className="text-xs">✨</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-405">
            <div className="flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-950 px-3 py-1 rounded-full border border-slate-100 dark:border-slate-850 hover:bg-emerald-50/50 hover:border-emerald-100 transition duration-200">
              <Mail className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <a href="mailto:nico80160@gmail.com" className="hover:text-emerald-700 dark:hover:text-white hover:underline transition">nico80160@gmail.com</a>
            </div>
            <div className="flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-950 px-3 py-1 rounded-full border border-slate-100 dark:border-slate-850">
              <GraduationCap className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <span className="font-semibold text-slate-600 dark:text-slate-350">朝陽科技大學</span>
            </div>
          </div>
        </div>

        <div className="bg-[#f0fbf6]/90 dark:bg-slate-950/40 border border-emerald-100/50 dark:border-slate-850 rounded-2xl p-5 md:max-w-md w-full space-y-3 shadow-3xs transition-colors duration-300">
          <div className="text-[10px] font-mono font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase flex items-center gap-1.5 border-b border-emerald-100/40 dark:border-slate-800 pb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Tools & Skills ｜ 專業工具與日常應用
          </div>
          <div className="space-y-2 text-xs text-slate-605 dark:text-slate-400 font-sans">
            <div className="flex gap-1.5 flex-col xs:flex-row">
              <span className="font-extrabold text-teal-850 dark:text-teal-400 shrink-0">AI 工具：</span>
              <span className="bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-800 text-[11px]">GPT, Gemini, Claude, AI studio, stitch</span>
            </div>
            <div className="flex gap-1.5 flex-col xs:flex-row">
              <span className="font-extrabold text-teal-850 dark:text-teal-400 shrink-0">介面設計：</span>
              <span className="bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-800 text-[11px]">Axure RP, Figma, Xmind</span>
            </div>
            <div className="flex gap-1.5 flex-col xs:flex-row">
              <span className="font-extrabold text-teal-850 dark:text-teal-400 shrink-0">管理輔助：</span>
              <span className="bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-800 text-[11px]">Jira, Trello, MS Office</span>
            </div>
            <div className="flex gap-1.5 flex-col xs:flex-row">
              <span className="font-extrabold text-teal-850 dark:text-teal-400 shrink-0">數據管理：</span>
              <span className="bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-800 text-[11px]">Google Analytics</span>
            </div>
            <div className="flex gap-1.5 flex-col xs:flex-row">
              <span className="font-extrabold text-teal-850 dark:text-teal-400 shrink-0">影像處理：</span>
              <span className="bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-800 text-[11px]">Adobe Photoshop, Illustrator, Lightroom</span>
            </div>
            <div className="flex gap-1.5 flex-col xs:flex-row">
              <span className="font-extrabold text-teal-850 dark:text-teal-400 shrink-0">資料系統：</span>
              <span className="bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-800 text-[11px]">MS SQL, MySQL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Executive Summary */}
      <section className="bg-white/85 dark:bg-slate-900 border border-emerald-50/60 dark:border-slate-800 rounded-3xl p-8 shadow-xs hover:shadow-sm space-y-4 transition-all duration-300">
        <h2 className="text-lg font-bold text-slate-905 dark:text-white border-l-4 border-emerald-400 pl-3.5 flex items-center gap-1.5">
          <span className="text-lg">🌿</span> 專業摘要
        </h2>
        <div className="space-y-3.5 text-slate-650 dark:text-slate-350 text-sm leading-relaxed font-sans">
          <p>
            擁有 <strong className="text-emerald-700 dark:text-emerald-450 font-bold">12 年以上專案管理經驗</strong> 及 <strong className="text-teal-700 dark:text-teal-450 font-bold">10 年以上產品規劃經驗</strong>，橫跨政府公部門、醫療科技及遊戲產業，具備大型資訊系統建置、產品策略釐清、需求分析模型化、UI/UX 全流程設計及專案安全交付之複合實力。
          </p>
          <p>
            累積參與超過 <strong className="text-emerald-750 dark:text-emerald-400 font-bold">50 個百萬至千萬級專案</strong>，曾統籌高達 60 人以上跨職能多元團隊，成功推動多項中央及地方政府核心資訊服務與醫療大數據系統在超高資安標準下平滑上線維運。
          </p>
          <p>
            對利害關係人管理、跨部門談判協調、敏捷開發週期具有極豐富之經驗，擅長整合多元商務訴求、最新技術引擎與人性化使用者界面設計（UI/UX），推動前瞻性的整體架構安全降落。
          </p>
        </div>
      </section>

      {/* Core Competencies Grid Section */}
      <section className="bg-white/85 dark:bg-slate-900 border border-emerald-50/60 dark:border-slate-800 rounded-3xl p-8 shadow-xs hover:shadow-sm space-y-6 transition-all duration-300">
        <h3 className="text-lg font-bold text-slate-905 dark:text-white border-l-4 border-emerald-400 pl-3.5 uppercase tracking-wider flex items-center">
          <FileBadge className="h-5 w-5 mr-2 text-emerald-500 dark:text-emerald-400" />
          核心專業能力
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreCompetencies.map((comp) => (
            <div key={comp.title} className={`border rounded-2xl p-5 shadow-3xs transition duration-300 ${getCompetencyStyle(comp.title)}`}>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center mb-3">
                <span className={`h-2.5 w-2.5 rounded-full mr-2.5 ${getCompetencyDot(comp.title)}`} />
                {comp.title}
              </h4>
              <ul className="space-y-2 pl-4">
                {comp.items.map((item, idx) => (
                  <li key={idx} className="list-disc text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-semibold font-sans">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Side: Accomplishments & Clients (col-span-5) */}
        <div className="md:col-span-5 space-y-8">
          
          {/* Key Achievements Grid */}
          <div className="bg-white/85 dark:bg-slate-900 border border-emerald-50/65 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-sm space-y-6 transition-all duration-300">
            <h3 className="text-sm font-extrabold text-emerald-800 dark:text-emerald-400 border-b border-emerald-100/50 dark:border-slate-800 pb-3 uppercase tracking-wider flex items-center">
              <Trophy className="h-4 w-4 mr-2 text-amber-500 animate-bounce" />
              重大成果與戰績
            </h3>

            <div className="space-y-5">
              {accomplishments.map((acc, idx) => {
                const IconComp = acc.icon;
                return (
                  <div key={idx} className="flex gap-4 items-start hover:translate-x-1 transition-transform duration-250">
                    <div className={`p-2 rounded-xl border shrink-0 ${acc.color} dark:bg-opacity-10 dark:border-opacity-20 shadow-3xs`}>
                      <IconComp className="h-4 w-4" />
                    </div>
                    <div className="space-y-1.5 pt-0.5">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{acc.category}</h4>
                      <ul className="space-y-1">
                        {acc.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex items-start">
                            <span className="text-emerald-500 dark:text-emerald-400 mr-2 font-bold select-none">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Representative Clients List */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-3xl p-6 shadow-md shadow-emerald-150/40 dark:shadow-none space-y-4 relative overflow-hidden transition-all duration-300 hover:scale-[1.01]">
            {/* Playful aesthetic vector blobs */}
            <div className="absolute top-[-20%] right-[-10%] w-24 h-24 rounded-full bg-white/10 blur-md pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-20 h-20 rounded-full bg-white/5 blur-sm pointer-events-none" />

            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center border-b border-white/20 pb-3 relative z-10">
              <HeartHandshake className="h-4 w-4 mr-2 text-teal-200" />
              代表客戶與合作單位
            </h3>
            <p className="text-xs text-emerald-50 leading-relaxed font-semibold font-sans relative z-10">
              醫療衛生福利部、國民健康署、臺北市政府、臺中市政府、宜蘭縣政府、中山醫學大學附設醫院、及全台各大衛生行政局所等百萬量級系統指定對口專家。
            </p>
          </div>

        </div>

        {/* Right Side: Professional Timeline (col-span-7) */}
        <div className="md:col-span-7 space-y-8">
          
          {/* Timeline Professional Experiences */}
          <div className="bg-white/85 dark:bg-slate-900 border border-emerald-50/60 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-sm space-y-6 transition-all duration-300">
            <h3 className="text-sm font-extrabold text-emerald-850 dark:text-emerald-450 border-b border-emerald-100/50 dark:border-slate-800 pb-3 uppercase tracking-wider flex items-center">
              <Briefcase className="h-4 w-4 mr-2 text-emerald-500" />
              經理人實戰經歷
            </h3>

            <div className="relative border-l-2 border-emerald-100/80 dark:border-slate-800 pl-5 space-y-8">
              {workExperience.map((work, idx) => (
                <div key={idx} className="relative space-y-2">
                  
                  {/* Bullet indicator point */}
                  <span className="absolute -left-[26px] top-1 flex h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 ring-4 ring-emerald-50 dark:ring-slate-950 transition-all duration-300 hover:scale-110" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{work.company}</h4>
                    <span className="text-[10px] font-mono bg-emerald-50 border border-emerald-100 dark:bg-slate-800 text-emerald-805 dark:text-emerald-350 px-2.5 py-1 rounded-full font-bold inline-block w-fit whitespace-nowrap">
                      {work.period}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-teal-600 dark:text-teal-400 italic mt-0.5">{work.role}</p>

                  <div className="space-y-1.5 pt-1.5">
                    <h5 className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                      核心貢獻
                    </h5>
                    <ul className="space-y-1.5">
                      {work.contributions.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed flex items-start">
                          <span className="text-emerald-400 dark:text-emerald-600 mr-2 shrink-0">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {work.results && work.results.length > 0 && (
                    <div className="space-y-1.5 pt-1.5">
                      <h5 className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                        代表成果看板
                      </h5>
                      <ul className="space-y-1.5">
                        {work.results.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed flex items-start">
                            <span className="text-emerald-550 dark:text-emerald-405 mr-2 shrink-0">✓</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

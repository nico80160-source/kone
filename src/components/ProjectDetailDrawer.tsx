import { X, Calendar, UserCheck, Activity, Award, Cpu } from 'lucide-react';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectDetailDrawerProps {
  project: Project | null;
  onClose: () => void;
}

const defaultTechStack = (tag?: string, title?: string): string[] => {
  if (tag === '醫療照護' || tag === '醫療衛安') {
    return ['.NET MVC / C#', 'Oracle PL/SQL', 'SOAP / REST Web Services', 'SSO / PKI 憑證驗證', 'OWASP top 10 安全規範'];
  }
  if (tag === '勞工行政') {
    return ['.NET Core 系統重構', 'SQL Server', 'AJAX 異步檢索', 'IIS 伺服器部署', '響應式網頁 (RWD)', '弱點修補與滲透防禦'];
  }
  if (tag === '市政服務') {
    return ['Java Spring Boot', 'PostgreSQL', 'RESTful API 介接', '跨機關資料單一窗口', '無障礙網頁規範 (RWD)'];
  }
  if (tag === '議事行政' || tag === '採購招標') {
    return ['.NET Framework', 'SQL Server / SSRS', 'IIS 配置與調校', '公文電子簽章與加密', 'PKI 晶片驗證技術'];
  }
  if (tag === '教育人才' || tag === '文化行政') {
    return ['React / TypeScript', 'Node.js Express', 'MySQL', '無障礙規範 2.0 AA級', '電子看板系統'];
  }
  return ['.NET Framework / C#', 'SQL Server Database', 'RESTful API 介接技術', 'IIS 配合分流負載', '弱掃漏洞自動化修補'];
};

export default function ProjectDetailDrawer({ project, onClose }: ProjectDetailDrawerProps) {
  if (!project) return null;

  const currentTechnologies = project.technologies && project.technologies.length > 0 
    ? project.technologies 
    : defaultTechStack(project.domainTag, project.title);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" id="project-detail-drawer">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-905/30 backdrop-blur-sm transition-opacity"
        />

        <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-2xl bg-white shadow-xl flex flex-col h-full border-l border-slate-100"
          >
            {/* Header segment of Drawer */}
            <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-6 py-6 text-white flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-emerald-100 font-mono font-bold">
                  系統架構深度解析
                </span>
                <h2 className="text-xl font-bold font-sans tracking-tight text-white mt-1">
                  {project.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                id="close-drawer-btn"
                className="rounded-full p-1.5 text-emerald-100 hover:text-white hover:bg-white/10 transition outline-none cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable contents */}
            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
              
              {/* Project Metadata Cards banner */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="space-y-1">
                  <span className="flex items-center text-[10px] font-sans font-medium text-slate-400">
                    <Award className="h-3.5 w-3.5 mr-1 text-slate-400" />
                    委建客戶 / 機關
                  </span>
                  <p className="font-sans text-xs font-semibold text-slate-800 leading-tight">
                    {project.client}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="flex items-center text-[10px] font-sans font-medium text-slate-400">
                    <UserCheck className="h-3.5 w-3.5 mr-1 text-slate-400" />
                    Kone 擔綱角色
                  </span>
                  <p className="font-sans text-xs font-semibold text-slate-800 leading-tight">
                    {project.role || "資深核心架構師 / 專案主導"}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1 space-y-1">
                  <span className="flex items-center text-[10px] font-sans font-medium text-slate-400">
                    <Calendar className="h-3.5 w-3.5 mr-1 text-slate-400" />
                    期程年度
                  </span>
                  <p className="font-sans text-xs font-semibold text-slate-800 leading-tight">
                    {project.year || project.period.replace(/\s*~\s*/g, ' ～ ')}
                  </p>
                </div>
              </div>

              {/* Subtitle brief summary */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-1.5 flex items-center">
                  <Activity className="h-3.5 w-3.5 mr-1 text-slate-500" />
                  專案背景概述
                </h3>
                <p className="font-sans text-sm text-slate-600 leading-relaxed">
                  {project.fullDetail || "本系統由專案主導工程師 Kone 規劃與開發，旨在落實高可用性（HA）主機分流、極具前瞻性的底層關聯資料庫架構、以及符合公部門最嚴格標準（ISO 27001）安全防範，實施全流程資料整合和安全介接。"}
                </p>
              </div>

              {/* Grid: Challenges vs Solutions */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="bg-rose-50/20 p-5 rounded-xl border border-rose-100/30 space-y-2">
                  <h4 className="font-sans text-sm font-bold text-rose-850 flex items-center">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-rose-100 text-rose-700 text-[10px] font-bold mr-2">!</span>
                    面臨之技術挑戰
                  </h4>
                  <p className="font-sans text-xs text-rose-900/80 leading-relaxed">
                    {project.challenge || "涉及大量機敏人口、醫療或行政個資，面臨嚴峻的資安威脅。舊系統效能低落、索引結構不完善、且缺乏跨部門的安全單一窗口連通驗證機制，造成查詢效能瓶頸及高負載瓶頸。"}
                  </p>
                </div>

                <div className="bg-emerald-50/20 p-5 rounded-xl border border-emerald-100/30 space-y-2">
                  <h4 className="font-sans text-sm font-bold text-emerald-850 flex items-center">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold mr-2">✓</span>
                    Kone 採行之架構對策
                  </h4>
                  <p className="font-sans text-xs text-emerald-900/80 leading-relaxed">
                    {project.solution || "進行全站程式防禦重構，調校資料庫索引與執行計畫，縮短核心流程回應時間；部署安全加密機制，並整合政府 PKI 金鑰憑證與多因子晶片卡，落實更厚實的安全認證及連線過濾。"}
                  </p>
                </div>
              </div>

              {/* Project Quantified Impact */}
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-2">
                <h4 className="font-sans text-sm font-bold text-slate-800 flex items-center">
                  <Cpu className="h-4.5 w-4.5 mr-2 text-slate-500" />
                  落地成效與公共價值
                </h4>
                <p className="font-sans text-xs text-slate-600 leading-relaxed">
                  {project.impact || "順利修補所有資安中高風險缺陷，成功通過第三方專業單位弱點掃描及滲透測試（Fortify / Nessus無任何重大漏失）。極大提升查詢效率、減少跨機關介接回應延遲，保障行政流程不中斷。"}
                </p>
              </div>

            {/* Technical Stack used */}
            <div className="space-y-3 pb-8">
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-1.5">
                系統主要技術堆疊 / 開發規格
              </h3>
              <div className="flex flex-wrap gap-2">
                {currentTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-lg bg-white border border-slate-205 px-3 py-1 font-mono text-xs font-medium text-slate-700 shadow-xs"
                  >
                    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-slate-900" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  </AnimatePresence>
  );
}

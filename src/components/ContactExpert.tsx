import React, { useState } from 'react';
import { Mail, Briefcase, CalendarCheck, FileCheck, CheckCircle2, User, Phone, MessageSquare, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactExpert() {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    serviceType: 'architecture_design',
    projectBudget: 'million_level',
    description: '',
    contactTime: 'morning',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    { id: 'architecture_design', label: '大型分散式系統與高資安架構規劃' },
    { id: 'database_tuning', label: 'Oracle / SQL Server 高安全資料庫效能優化' },
    { id: 'gov_proposal', label: '千萬級政府標案「服務建議書」技術編撰與競投' },
    { id: 'system_migration', label: '核心老舊 Legacy 系統平滑迁移與改版安全白皮書' },
    { id: 'consultancy', label: '公部門跨單位系統介接與單一窗口流程分析設計' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.description) {
      alert('請填寫姓名、信箱及委建專案需求。');
      return;
    }
    // Simulate real success dispatch
    setIsSubmitted(true);
  };

  return (
    <section className="animate-fade-in" id="contact-business-form">
      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 bg-white/95 dark:bg-slate-900 border border-emerald-50/60 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs">
          
          {/* Quick sidebar credentials branding */}
          <div className="lg:col-span-2 bg-emerald-950 p-8 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Decorative organic glow blobs */}
            <div className="absolute top-[-20%] right-[-10%] w-24 h-24 rounded-full bg-emerald-800/30 blur-md pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-20 h-20 rounded-full bg-teal-900/40 blur-sm pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold">
                  Business Partnership
                </span>
                <h3 className="text-xl font-bold font-sans tracking-tight text-white mt-1">
                  招標與開發需求諮詢
                </h3>
              </div>
              <p className="text-xs text-emerald-200/90 leading-relaxed font-medium">
                Kone 擁有多年公共部門、衛生系統高可靠架構競合、投標與實戰落地經歷。填寫此表單或直接寫信，獲得最符合公務運作與高度資安規範的技術方案分析。
              </p>

              <div className="space-y-4 pt-4 border-t border-emerald-900">
                <div className="flex items-center space-x-3 text-xs text-emerald-100">
                  <Mail className="h-4 w-4 text-emerald-400" />
                  <span className="font-semibold select-all">nico80160@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 text-xs text-emerald-100">
                  <Briefcase className="h-4 w-4 text-emerald-400" />
                  <span className="font-semibold">資深系統架構顧問服務</span>
                 </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-emerald-900/40 p-4 border border-emerald-800/30 relative z-10">
              <h4 className="text-[11px] font-extrabold text-emerald-300 tracking-wider uppercase mb-1">
                資安保密協議誓言
              </h4>
              <p className="text-[10px] text-emerald-100/80 leading-normal font-sans">
                專案合作前皆可簽署高標準不公開密約 (NDA)，確保機關組織與核心資安邏輯絕對安全。
              </p>
            </div>
          </div>

          {/* Core Form Area */}
          <div className="lg:col-span-3 p-8">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-12 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 mb-4 animate-bounce">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-sans text-lg font-bold text-slate-900">
                  諮詢需求發送成功！
                </h3>
                <p className="mt-2 text-xs text-slate-500 max-w-sm leading-relaxed mx-auto">
                  感謝您的來信。我們已鎖定您的諮詢細節，系統分析師與主管 Kone 將會在 24 小時內親自透過 <strong>{formData.email}</strong> 或是電話與您取得聯繫。
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  id="reset-contact-btn"
                  className="mt-6 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 text-xs font-semibold tracking-wide transition"
                >
                  填寫另一份需求書
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  
                  {/* Name field */}
                  <div className="space-y-1">
                    <label htmlFor="name-input" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                      您的姓名 *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        id="name-input"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="請輸入大名"
                        className="w-full rounded-lg border border-slate-205 pl-9 pr-3 py-2 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Organization field */}
                  <div className="space-y-1">
                    <label htmlFor="org-input" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                      機關門戶 / 組織公司
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        id="org-input"
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        placeholder="例：衛福部、資訊處、OO科技"
                        className="w-full rounded-lg border border-slate-205 pl-9 pr-3 py-2 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="space-y-1">
                    <label htmlFor="email-input" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                      公務電子信箱 *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        id="email-input"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="例：client@gov.tw"
                        className="w-full rounded-lg border border-slate-205 pl-9 pr-3 py-2 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1">
                    <label htmlFor="phone-input" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                      聯絡電話 / 分機
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        id="phone-input"
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="例：0912-345678"
                        className="w-full rounded-lg border border-slate-205 pl-9 pr-3 py-2 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                </div>

                {/* Service type drop menu */}
                <div className="space-y-1">
                  <label htmlFor="service-select" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                    預訂諮詢技術類別
                  </label>
                  <select
                    id="service-select"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-slate-205 px-3 py-2 text-xs outline-none bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  >
                    {services.map((srv) => (
                      <option key={srv.id} value={srv.id}>
                        {srv.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget Scale segment */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor="budget-select" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                      規劃標案合約規模
                    </label>
                    <select
                      id="budget-select"
                      name="projectBudget"
                      value={formData.projectBudget}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border border-slate-205 px-3 py-2 text-xs outline-none bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="minor_level">百萬級以下輕量升級案</option>
                      <option value="million_level">百萬級～千萬級標案整改</option>
                      <option value="multimillion_level">千萬級至五千萬級大型規劃</option>
                      <option value="enterprise_level">五千萬以上旗艦級跨機關案</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-time-select" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                      期望回訪聯絡時段
                    </label>
                    <select
                      id="contact-time-select"
                      name="contactTime"
                      value={formData.contactTime}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border border-slate-205 px-3 py-2 text-xs outline-none bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="morning">上午時段 (09:00 - 12:00)</option>
                      <option value="afternoon">下午時段 (13:30 - 18:00)</option>
                      <option value="evening">下班後晚間 (18:30 - 20:30)</option>
                      <option value="anytime">不拘，隨時信件洽談皆可</option>
                    </select>
                  </div>
                </div>

                {/* Requirement Description text-area */}
                <div className="space-y-1">
                  <label htmlFor="description-textarea" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                    專案背景與需求規劃概述 *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
                    <textarea
                      id="description-textarea"
                      name="description"
                      required
                      rows={4}
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="例：我們單位希望於下半年度，針對現有內外部單一登入 (SSO) 及 Oracle 資料庫備用叢集效能進行整體翻修，且需要技術主管協助共同編寫招標規範與服務建議書技術規格，希冀尋求 Kone 的架構方案指導..."
                      className="w-full rounded-lg border border-slate-205 pl-9 pr-3 py-2.5 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  id="submit-contact-btn"
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-3.5 text-xs font-bold tracking-wide transition shadow-sm active:scale-[0.985] flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <FileCheck className="h-4 w-4 text-amber-250 animate-pulse" />
                  <span>提交技術評估需求書</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

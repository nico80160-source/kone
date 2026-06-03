import { useState } from 'react';
import { Mail, Check, FileText, User, Laptop, Compass, Sparkles, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [copied, setCopied] = useState(false);
  const email = 'nico80160@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navItems = [
    { id: 'resume', label: '個人履歷', icon: FileText },
    { id: 'projects', label: '專案經歷', icon: Compass },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100/70 bg-white/70 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-6 md:px-12">
        
        {/* Navigation Desktop / Mobile */}
        <nav className="flex items-center space-x-1.5 sm:space-x-2" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 sm:space-x-2 px-3.5 sm:px-4.5 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-sm shadow-teal-150/60 translate-y-[-0.5px]'
                    : 'text-slate-600 hover:bg-emerald-50/60 hover:text-emerald-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick Contact & Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            id="copy-email-btn"
            onClick={handleCopyEmail}
            className="flex items-center space-x-2 rounded-full border border-slate-150 bg-white/90 px-4 py-2 font-mono text-xs font-semibold text-slate-700 transition hover:bg-emerald-50/50 active:bg-emerald-100 hover:text-teal-700 cursor-pointer shadow-3xs"
            title="複製信箱"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
                <span className="text-emerald-600">已複製</span>
              </>
            ) : (
              <>
                <Mail className="h-3.5 w-3.5 text-slate-450" />
                <span className="hidden sm:inline">nico80160</span>
                <span className="inline text-slate-450">@gmail.com</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

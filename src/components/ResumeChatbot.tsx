import { useState, useRef, useEffect } from 'react';
import { Project, Message } from '../types';
import { Send, Sparkles, User, Loader2, Bot, Trash2, HelpCircle, CornerDownLeft, ShieldAlert } from 'lucide-react';

interface ResumeChatbotProps {
  currentProjectContext: Project | null;
  onClearContext: () => void;
}

export default function ResumeChatbot({ currentProjectContext, onClearContext }: ResumeChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: '您好！我是資深系統架構師 Kone 的 AI 職涯與系統規劃助理。我深知 Kone 在過去 15+ 年中的 22 項國家與地方政府大型資訊系統之建設脈絡。\n\n不論您是政府招標主管、企業夥伴或招募團隊，您可以直接詢問我 Kone 相關的實戰經驗。例如公部門千萬級招標服務建議書規劃、高難度系統資料庫優化、或是醫療及食安稽查系統的完全離線對策。祝您今天順心！',
      timestamp: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    { text: 'Kone 開發過哪些國家級醫療系統？', query: '請條列並說明 Kone 曾主導過哪些衛生福利部或國民健康署的醫療系統？其技術特點與公共社會價值為何？' },
    { text: '如何克服「極端離線現場」之作業需求？', query: '在高寒冷凍庫或偏鄉等無電力、無網際網路極端環境現場（例如食品藥物稽查系統），Kone 曾使用哪些前端或離線資料同步架構來實行百分之百穩定備援？' },
    { text: '在千萬級招標案「建議書」最擅長解決什麼？', query: '在數千萬大型政府資訊採購案的「服務建議書」中，Kone 開辦與撰寫時如何幫助團隊回答評委最擔憂的核心資安、舊資料平滑移轉與未來擴充能力？' },
    { text: '如何應對數百萬筆高敏公共病歷的效能死鎖？', query: '在處理例如婦幼健康資料庫等數百萬條極度機敏身障與病歷數據時，Kone 如何利用 SQL Server / Oracle 叢集、唯讀副本以及安全加密，在極高資安標準下解決交叉比對的資料庫死鎖或宕機問題？' },
  ];

  // Auto-scroll logic
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.role, text: m.text })),
          currentProjectContext: currentProjectContext,
        }),
      });

      const data = await response.json();
      
      const botMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: 'model',
        text: data.reply || '抱歉，我的連結目前有些延遲，但我隨時歡迎您直接寫信給 Kone: nico80160@gmail.com。',
        timestamp: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: `msg-err-${Date.now()}`,
        role: 'model',
        text: '⚠️ 架構規劃引擎連線異常。這可能是因為環境中尚未正確配置 `GEMINI_API_KEY`。您可以先透過下方聯繫表單或 Mail (nico80160@gmail.com) 聯絡 Kone，或在 AI Studio "Settings > Secrets" 中配置金鑰再試。',
        timestamp: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('確定要清除目前的諮詢對話紀錄嗎？')) {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          text: '對話紀錄已重設。我是 Kone 的 AI 職涯顧問，隨時準備回答您關於他的架構方案與專案履歷詢問。',
          timestamp: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
      onClearContext();
    }
  };

  // Simple Paragraph and Bold Highlights renderer for flawless system readability
  const renderMessageText = (text: string) => {
    return text.split('\n').map((para, i) => {
      if (!para.trim()) return <div key={i} className="h-2" />;
      
      // Parse basic bold markings **text** to nice inline UI elements
      const parts = [];
      let lastIndex = 0;
      const boldRegex = /\*\*(.*?)\*\*/g;
      let match;

      while ((match = boldRegex.exec(para)) !== null) {
        if (match.index > lastIndex) {
          parts.push(para.substring(lastIndex, match.index));
        }
        parts.push(
          <strong key={match.index} className="font-semibold text-slate-900 bg-slate-100/50 px-1 rounded">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < para.length) {
        parts.push(para.substring(lastIndex));
      }

      return (
        <p key={i} className="text-slate-700 leading-relaxed text-xs">
          {parts.length > 0 ? parts : para}
        </p>
      );
    });
  };

  return (
    <section className="flex flex-col rounded-2xl border border-emerald-100/50 bg-white shadow-md shadow-emerald-50/40 h-[600px]" id="resume-ai-chatbot">
      {/* Chat header area */}
      <div className="flex items-center justify-between border-b border-emerald-100/40 px-6 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-t-2xl text-white">
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md text-white shadow-3xs border border-white/25">
            <Sparkles className="h-5 w-5 text-amber-200 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-sans text-sm font-bold text-white tracking-wide">K.One AI 系統與職涯規劃顧問</h3>
              <span className="inline-flex items-center rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold text-white border border-white/30 animate-pulse">
                智能代表
              </span>
            </div>
            <p className="font-mono text-[9px] text-emerald-105 opacity-90">Powered by Gemini 3.5 & Kone Knowledge</p>
          </div>
        </div>

        {/* Clear chat button */}
        <button
          onClick={handleClearChat}
          id="clear-chat-btn"
          className="rounded-lg p-2 text-emerald-100 hover:bg-white/10 hover:text-white transition cursor-pointer"
          title="重設對話"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Active Project Context Pill row */}
      {currentProjectContext && (
        <div className="bg-amber-50/50 border-b border-amber-100 px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-[11px] font-sans text-amber-800">
            <Bot className="h-3.5 w-3.5 text-amber-600" />
            <span>
              已載入專案背景資料：<strong className="font-semibold text-slate-800">『{currentProjectContext.title}』</strong>
            </span>
          </div>
          <button
            onClick={onClearContext}
            id="clear-context-btn"
            className="text-[10px] font-serif tracking-wider text-amber-700 hover:text-amber-900 underline font-medium"
          >
            清除特定脈絡
          </button>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/20">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex items-start gap-3 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* User or Model visual avatar */}
                <div className={`flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full border border-slate-100 shadow-xs ${
                  isUser ? 'bg-slate-900 border-slate-905 text-white' : 'bg-white text-slate-705'
                }`}>
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4 text-slate-900" />}
                </div>

                {/* Message text container */}
                <div className="space-y-1">
                  <div className={`rounded-2xl px-4 py-3 shadow-xs border ${
                    isUser
                      ? 'bg-slate-850 text-white border-slate-900 rounded-tr-none'
                      : 'bg-white text-slate-800 border-slate-100 rounded-tl-none'
                  }`}>
                    {isUser ? (
                      <p className="text-xs leading-relaxed">{msg.text}</p>
                    ) : (
                      <div className="space-y-2">
                        {renderMessageText(msg.text)}
                      </div>
                    )}
                  </div>
                  <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} px-1`}>
                    <span className="font-mono text-[9px] text-slate-400">{msg.timestamp}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Animated State */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-900 shadow-xs">
                <Bot className="h-4 w-4 text-slate-900" />
              </div>
              <div className="flex items-center space-x-2 rounded-2xl bg-white border border-slate-100 px-4 py-3.5 shadow-xs">
                <Loader2 className="h-3.5 w-3.5 text-slate-400 animate-spin" />
                <span className="font-sans text-xs text-slate-500">Kone AI 正在分析資料併編譯建議...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts footer bar */}
      <div className="bg-white px-6 py-3 border-t border-emerald-100/40">
        <div className="flex items-center space-x-1.5 mb-2.5">
          <HelpCircle className="h-3.5 w-3.5 text-teal-500" />
          <span className="font-sans text-[10px] font-bold text-teal-600 uppercase tracking-widest">快速提問諮詢建議項目</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-none">
          {samplePrompts.map((prompt, i) => (
            <button
              key={i}
              id={`chat-prompt-chip-${i}`}
              onClick={() => handleSendMessage(prompt.query)}
              disabled={isLoading}
              className="shrink-0 rounded-full bg-emerald-550/5 border border-emerald-100 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-500 hover:text-white hover:border-transparent px-3.5 py-1.5 text-[11px] font-semibold text-emerald-800 transition disabled:opacity-50 cursor-pointer shadow-3xs"
            >
              {prompt.text}
            </button>
          ))}
        </div>
      </div>

      {/* Message input area */}
      <div className="p-4 bg-[#f8fdfb] border-t border-emerald-100/40 rounded-b-2xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex items-center gap-2.5"
        >
          <input
            id="chat-user-message-input"
            type="text"
            placeholder={currentProjectContext ? `詢問關於 『${currentProjectContext.title}』 的架構規劃...` : "詢問關於 Kone 的政府標案、系統整合或架構經歷..."}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            className="flex-1 rounded-xl border border-slate-205 bg-white py-3 px-4 font-sans text-xs outline-none transition hover:border-emerald-300 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:bg-slate-100"
          />
          <button
            id="send-message-btn"
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white transition-all duration-200 active:scale-95 disabled:bg-slate-100 disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 cursor-pointer shadow-3xs"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}

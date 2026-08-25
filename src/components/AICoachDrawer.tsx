import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Bot, 
  Zap, 
  CheckCircle2, 
  HelpCircle, 
  Flame, 
  Compass,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { Task } from '../types';
import { Language, translations } from '../utils/i18n';

interface AICoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  completedTodayCount: number;
  language: Language;
}

export const AICoachDrawer: React.FC<AICoachDrawerProps> = ({
  isOpen,
  onClose,
  tasks,
  completedTodayCount,
  language
}) => {
  const t = translations[language];
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'coach'; text: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (chatHistory.length === 0) {
      setChatHistory([
        {
          sender: 'coach',
          text: t.coachGreeting
        }
      ]);
    }
  }, [language]);

  if (!isOpen) return null;

  const quickPrompts = [
    t.coachPrompt1,
    t.coachPrompt2,
    t.coachPrompt3,
    t.coachPrompt4
  ];

  const handleSendPrompt = async (textToSend: string) => {
    const promptText = textToSend.trim();
    if (!promptText || isLoading) return;

    const newHistory = [...chatHistory, { sender: 'user' as const, text: promptText }];
    setChatHistory(newHistory);
    setQuestion('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: promptText,
          currentTasks: tasks,
          completedToday: completedTodayCount,
          currentEnergy: 'medium',
          currentTime: new Date().toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' }),
          language
        })
      });

      if (res.ok) {
        const data = await res.json();
        setChatHistory([
          ...newHistory,
          { sender: 'coach', text: data.advice || (language === 'ar' ? 'حافظ على تركيزك وتقدم خطوة واحدة في كل مرة!' : 'Keep your focus steady and take one small step at a time!') }
        ]);
      }
    } catch (e) {
      console.error('AI Coach error:', e);
      setChatHistory([
        ...newHistory,
        { sender: 'coach', text: language === 'ar' ? 'قاعدة ذهبية: اختر المهمة التي تشعرك بأكبر تردد وابدأ بالعمل عليها لمدة 5 دقائق فقط الآن.' : "Pick the task causing you the most cognitive friction and do just 5 minutes on it now." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end rtl:justify-start bg-slate-950/70 backdrop-blur-xs">
      <div className="bg-slate-900 border-l rtl:border-l-0 rtl:border-r border-slate-800 w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                <span>{t.coachDrawerTitle}</span>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.2 rounded border border-emerald-800/50">{t.liveBadge}</span>
              </h3>
              <p className="text-[11px] text-slate-400">{t.coachDrawerSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm">
          {chatHistory.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none rtl:rounded-br-2xl rtl:rounded-bl-none'
                    : 'bg-slate-800/90 border border-slate-700 text-slate-200 rounded-bl-none rtl:rounded-bl-2xl rtl:rounded-br-none shadow-sm'
                }`}
              >
                {msg.sender === 'coach' && (
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-400 mb-1">
                    <Sparkles className="w-3 h-3 text-amber-300" /> {t.executiveAdviceBadge}
                  </div>
                )}
                <div className="whitespace-pre-line text-xs sm:text-sm">{msg.text}</div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-3 text-slate-400 text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400 animate-spin" />
                <span>{t.formulatingStrategyLoading}</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-900/60">
          <span className="text-[11px] font-medium text-slate-400 block mb-1.5">{t.quickCoachingLabel}:</span>
          <div className="flex flex-col gap-1.5">
            {quickPrompts.slice(0, 2).map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendPrompt(q)}
                className="text-left rtl:text-right text-[11px] text-slate-300 hover:text-indigo-300 bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 p-2 rounded-lg transition-colors cursor-pointer flex items-center justify-between gap-1"
              >
                <span className="truncate">{q}</span>
                {language === 'ar' ? (
                  <ArrowLeft className="w-3 h-3 shrink-0 text-slate-500" />
                ) : (
                  <ArrowRight className="w-3 h-3 shrink-0 text-slate-500" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Footer */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-900">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSendPrompt(question);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder={t.coachInputPlaceholder}
              value={question}
              onChange={e => setQuestion(e.target.value)}
              className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={!question.trim() || isLoading}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl transition-colors cursor-pointer"
            >
              <Send className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

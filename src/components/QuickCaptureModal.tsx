import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Plus, 
  Zap, 
  Clock, 
  Check, 
  Layers, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Task, TaskCategory, PriorityLevel, EnergyLevel } from '../types';
import { Language, translations } from '../utils/i18n';

interface QuickCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddParsedTasks: (tasks: Task[]) => void;
  language: Language;
}

export const QuickCaptureModal: React.FC<QuickCaptureModalProps> = ({
  isOpen,
  onClose,
  onAddParsedTasks,
  language
}) => {
  const t = translations[language];
  const [rawText, setRawText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parsedTasks, setParsedTasks] = useState<any[] | null>(null);

  if (!isOpen) return null;

  const exampleTextEn = `1. Finish executive summary for Q3 investor report by tomorrow 4pm (60 mins, high energy, #investors)
2. Schedule doctor dental checkup for next week (10 mins, low energy, #health)
3. Refactor API rate limiter middleware to prevent throttling (45 mins, high energy, #backend)
4. Reply to Sarah's email regarding design contract terms (15 mins, low energy, #admin)`;

  const exampleTextAr = `1. إنهاء الملخص التنفيذي لتقرير المستثمرين بحلول الغد 4 مساءً (60 دقيقة، طاقة عالية، #استثمار)
2. حجز موعد طبيب الأسنان للأسبوع القادم (10 دقائق، طاقة منخفضة، #صحة)
3. تحسين برمجة الـ API لمنع انقطاع الخدمة (45 دقيقة، طاقة عالية، #برمجة)
4. الرد على بريد سارة بشأن شروط العقد (15 دقيقة، طاقة منخفضة، #إدارة)`;

  const exampleText = language === 'ar' ? exampleTextAr : exampleTextEn;

  const handleParse = async () => {
    if (!rawText.trim()) return;
    setIsParsing(true);

    try {
      const res = await fetch('/api/ai/quick-capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText, language })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.tasks && Array.isArray(data.tasks)) {
          setParsedTasks(data.tasks);
        }
      }
    } catch (e) {
      console.error('Quick capture parse error:', e);
    } finally {
      setIsParsing(false);
    }
  };

  const handleApplyAll = () => {
    if (!parsedTasks || parsedTasks.length === 0) return;

    const formatted: Task[] = parsedTasks.map((item, idx) => ({
      id: `task-qc-${Date.now()}-${idx}`,
      title: item.title || (language === 'ar' ? 'مهمة بدون عنوان' : 'Untitled task'),
      description: item.description || undefined,
      category: (item.category as TaskCategory) || 'Work',
      priority: (item.priority as PriorityLevel) || 'important_not_urgent',
      energyLevel: (item.energyLevel as EnergyLevel) || 'medium',
      estimatedMinutes: item.estimatedMinutes || 30,
      actualMinutesSpent: 0,
      dueDate: item.dueDate || undefined,
      dueTime: item.dueTime || undefined,
      status: 'todo',
      subtasks: [],
      tags: item.tags || ['captured'],
      createdAt: new Date().toISOString()
    }));

    onAddParsedTasks(formatted);
    confetti({ particleCount: 40, spread: 50 });
    setRawText('');
    setParsedTasks(null);
    onClose();
  };

  const handleUseExample = () => {
    setRawText(exampleText);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-950 border border-indigo-800/60 rounded-xl text-indigo-400">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">{t.quickCaptureModalTitle}</h3>
              <p className="text-xs text-slate-400">
                {t.quickCaptureModalSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Area */}
        <div className="mt-4 space-y-4 text-xs sm:text-sm">
          {!parsedTasks ? (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  {t.unstructuredNotesLabel}:
                </label>
                <button
                  type="button"
                  onClick={handleUseExample}
                  className="text-xs text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
                >
                  {t.insertSampleDump}
                </button>
              </div>

              <textarea
                rows={6}
                placeholder={t.quickCapturePlaceholder}
                value={rawText}
                onChange={e => setRawText(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-xs leading-relaxed"
              />

              <div className="flex items-center justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-slate-400 hover:text-slate-200 font-medium cursor-pointer"
                >
                  {t.btnCancel}
                </button>
                <button
                  type="button"
                  onClick={handleParse}
                  disabled={!rawText.trim() || isParsing}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <Sparkles className={`w-4 h-4 text-amber-300 ${isParsing ? 'animate-spin' : ''}`} />
                  <span>{isParsing ? t.extractingLoading : `⚡ ${t.btnAiParse}`}</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> {t.extractedCountPrefix} {parsedTasks.length} {t.extractedCountSuffix}:
                </span>
                <button
                  onClick={() => setParsedTasks(null)}
                  className="text-xs text-slate-400 hover:text-slate-200 underline cursor-pointer"
                >
                  {t.backToEdit}
                </button>
              </div>

              {/* Parsed task preview list */}
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1 rtl:pr-0 rtl:pl-1">
                {parsedTasks.map((task, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-800/80 border border-slate-700 rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-slate-200">{task.title}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                          {task.category}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                          {task.priority?.replace('_', ' ')}
                        </span>
                      </div>
                      {task.description && (
                        <p className="text-slate-400 mt-1">{task.description}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0 text-slate-400">
                      <span className="flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {task.estimatedMinutes}{language === 'ar' ? 'د' : 'm'}
                      </span>
                      {task.dueDate && (
                        <span className="text-[10px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                          {task.dueDate}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 mt-5 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setParsedTasks(null)}
                  className="px-4 py-2 text-slate-400 hover:text-slate-200 font-medium cursor-pointer"
                >
                  {t.discardAndRetype}
                </button>
                <button
                  type="button"
                  onClick={handleApplyAll}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.addAllTasksBtn} ({parsedTasks.length})</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { 
  Sparkles, 
  Plus, 
  Play, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Coffee, 
  Zap, 
  Trash2, 
  Calendar, 
  ChevronRight, 
  Layers,
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ScheduleBlock, Task, BlockType, AIScheduleSuggestion, UserPreferences } from '../types';
import { Language, translations } from '../utils/i18n';

interface DailyPlannerProps {
  schedule: ScheduleBlock[];
  tasks: Task[];
  preferences: UserPreferences;
  onUpdateSchedule: (schedule: ScheduleBlock[]) => void;
  onStartFocus: (task: Task) => void;
  onGenerateAISchedule: () => Promise<void>;
  aiScheduleSuggestion: AIScheduleSuggestion | null;
  isGeneratingSchedule: boolean;
  language: Language;
}

export const DailyPlanner: React.FC<DailyPlannerProps> = ({
  schedule,
  tasks,
  preferences,
  onUpdateSchedule,
  onStartFocus,
  onGenerateAISchedule,
  aiScheduleSuggestion,
  isGeneratingSchedule,
  language
}) => {
  const t = translations[language];
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newStartTime, setNewStartTime] = useState<string>('09:00');
  const [newEndTime, setNewEndTime] = useState<string>('10:00');
  const [newType, setNewType] = useState<BlockType>('deep_work');
  const [newTaskId, setNewTaskId] = useState<string>('');
  const [newNotes, setNewNotes] = useState<string>('');

  const handleToggleBlock = (blockId: string) => {
    const updated = schedule.map(b => {
      if (b.id === blockId) {
        const nextCompleted = !b.completed;
        if (nextCompleted) {
          confetti({
            particleCount: 35,
            spread: 45,
            origin: { y: 0.6 }
          });
        }
        return { ...b, completed: nextCompleted };
      }
      return b;
    });
    onUpdateSchedule(updated);
  };

  const handleDeleteBlock = (blockId: string) => {
    onUpdateSchedule(schedule.filter(b => b.id !== blockId));
  };

  const handleAddBlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newBlock: ScheduleBlock = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      startTime: newStartTime,
      endTime: newEndTime,
      type: newType,
      completed: false,
      notes: newNotes.trim() || undefined,
      taskId: newTaskId || undefined
    };

    const sorted = [...schedule, newBlock].sort((a, b) => a.startTime.localeCompare(b.startTime));
    onUpdateSchedule(sorted);

    setNewTitle('');
    setNewNotes('');
    setNewTaskId('');
    setShowAddModal(false);
  };

  // Helper to get associated task
  const getLinkedTask = (taskId?: string): Task | undefined => {
    if (!taskId) return undefined;
    return tasks.find(item => item.id === taskId);
  };

  // Calculate schedule stats
  const totalPlannedMinutes = schedule.reduce((acc, b) => {
    if (b.type === 'break') return acc;
    const [startH, startM] = b.startTime.split(':').map(Number);
    const [endH, endM] = b.endTime.split(':').map(Number);
    const duration = (endH * 60 + endM) - (startH * 60 + startM);
    return acc + (duration > 0 ? duration : 30);
  }, 0);

  const completedBlocksCount = schedule.filter(b => b.completed).length;

  const getBlockStyle = (type: BlockType, completed: boolean) => {
    if (completed) {
      return 'bg-slate-900/60 border-slate-800 text-slate-500 opacity-60';
    }
    switch (type) {
      case 'deep_work':
        return 'bg-indigo-950/40 border-indigo-500/40 text-indigo-200 hover:border-indigo-400';
      case 'quick_win':
        return 'bg-amber-950/40 border-amber-500/40 text-amber-200 hover:border-amber-400';
      case 'meeting':
        return 'bg-violet-950/40 border-violet-500/40 text-violet-200 hover:border-violet-400';
      case 'break':
        return 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300 hover:border-emerald-400';
      case 'wrap_up':
        return 'bg-slate-800/80 border-slate-600/50 text-slate-200 hover:border-slate-500';
      case 'personal':
        return 'bg-sky-950/40 border-sky-500/40 text-sky-200 hover:border-sky-400';
      default:
        return 'bg-slate-800 border-slate-700 text-slate-200';
    }
  };

  const getBadgeType = (type: BlockType) => {
    switch (type) {
      case 'deep_work':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-900/80 text-indigo-300 border border-indigo-700/50">⚡ {t.blockTypeDeepWork}</span>;
      case 'quick_win':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-900/80 text-amber-300 border border-amber-700/50">🚀 {t.blockTypeQuickWin}</span>;
      case 'break':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-900/80 text-emerald-300 border border-emerald-700/50">☕ {t.blockTypeBreak}</span>;
      case 'wrap_up':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300 border border-slate-600">🏁 {t.blockTypeWrapUp}</span>;
      default:
        return <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-300">{type}</span>;
    }
  };

  const getPeakEnergyLabel = (energy: string) => {
    if (language === 'ar') {
      if (energy === 'morning') return t.peakMorning;
      if (energy === 'afternoon') return t.peakAfternoon;
      if (energy === 'evening') return t.peakEvening;
      if (energy === 'night') return t.peakNight;
    }
    return energy;
  };

  const formattedDate = new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-6">
      {/* Top Banner with AI Optimizer Button & Daily Target Stats */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-white tracking-tight">{t.plannerTitle}</h2>
              <span className="text-xs bg-indigo-950 text-indigo-300 border border-indigo-800/60 px-2 py-0.5 rounded-full font-medium">
                {t.peakLabel}: {getPeakEnergyLabel(preferences.peakEnergyTime)}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {t.plannerSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              id="generate-ai-schedule-btn"
              onClick={onGenerateAISchedule}
              disabled={isGeneratingSchedule}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 text-amber-300 ${isGeneratingSchedule ? 'animate-spin' : ''}`} />
              <span>{isGeneratingSchedule ? t.btnOptimizingSchedule : t.btnAutoSchedule}</span>
            </button>

            <button
              id="add-custom-block-btn"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-medium px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.btnAddBlock}</span>
            </button>
          </div>
        </div>

        {/* AI Schedule Guidance Banner */}
        {aiScheduleSuggestion && (
          <div className="mt-4 pt-4 border-t border-slate-800 bg-indigo-950/20 border border-indigo-900/40 rounded-xl p-3.5 text-xs sm:text-sm text-slate-200">
            <div className="flex items-center gap-2 font-semibold text-indigo-300">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{t.aiEnergyScheduleStrategy}</span>
            </div>
            <p className="mt-1 text-slate-300 leading-relaxed">{aiScheduleSuggestion.summary}</p>
            {aiScheduleSuggestion.energyFlowAdvice && (
              <p className="mt-1.5 text-indigo-300/90 text-xs bg-slate-900/60 p-2 rounded border border-indigo-900/50">
                💡 <span className="font-medium">{t.pacingCueLabel}:</span> {aiScheduleSuggestion.energyFlowAdvice}
              </p>
            )}
          </div>
        )}

        {/* Quick summary stats bar */}
        <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-slate-800/70 border border-slate-700/60 p-2.5 rounded-xl">
            <span className="text-slate-400 block">{t.totalPlannedFocus}</span>
            <span className="text-sm font-bold text-slate-100">
              {Math.round((totalPlannedMinutes / 60) * 10) / 10} {t.hoursLabel}
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              {t.targetGoalLabel}: {preferences.dailyFocusGoalHours} {t.hoursLabel}/{t.perDayLabel}
            </span>
          </div>

          <div className="bg-slate-800/70 border border-slate-700/60 p-2.5 rounded-xl">
            <span className="text-slate-400 block">{t.blocksCompletedLabel}</span>
            <span className="text-sm font-bold text-emerald-400">
              {completedBlocksCount} / {schedule.length}
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              {schedule.length > 0 ? Math.round((completedBlocksCount / schedule.length) * 100) : 0}% {t.donePercentLabel}
            </span>
          </div>

          <div className="bg-slate-800/70 border border-slate-700/60 p-2.5 rounded-xl">
            <span className="text-slate-400 block">{t.workWindowLabel}</span>
            <span className="text-sm font-bold text-indigo-300">
              {preferences.workStartHour} - {preferences.workEndHour}
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">{t.configuredHoursLabel}</span>
          </div>

          <div className="bg-slate-800/70 border border-slate-700/60 p-2.5 rounded-xl">
            <span className="text-slate-400 block">{t.lunchResetLabel}</span>
            <span className="text-sm font-bold text-teal-300">
              {preferences.lunchStartHour} ({preferences.lunchDurationMinutes}{language === 'ar' ? 'د' : 'm'})
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">{t.protectedRechargeLabel}</span>
          </div>
        </div>
      </div>

      {/* Timeline Schedule View */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm">
        <h3 className="font-bold text-base text-white mb-4 flex items-center justify-between flex-wrap gap-2">
          <span>{t.todaysSequenceTitle}</span>
          <span className="text-xs font-normal text-slate-400">
            {formattedDate}
          </span>
        </h3>

        <div className="space-y-3">
          {schedule.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl">
              <Calendar className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm text-slate-400">{t.noBlocksScheduled}</p>
              <button
                onClick={onGenerateAISchedule}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 bg-indigo-950/80 border border-indigo-800 px-3 py-1.5 rounded-lg hover:bg-indigo-900 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {t.btnAutoSchedule}
              </button>
            </div>
          ) : (
            schedule.map((block) => {
              const linkedTask = getLinkedTask(block.taskId);

              return (
                <div
                  key={block.id}
                  id={`schedule-block-${block.id}`}
                  className={`group relative rounded-xl border p-3.5 sm:p-4 transition-all duration-200 ${getBlockStyle(
                    block.type,
                    block.completed
                  )}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {/* Left: Time & Checkbox & Details */}
                    <div className="flex items-start gap-3.5">
                      <button
                        onClick={() => handleToggleBlock(block.id)}
                        className="mt-0.5 text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer shrink-0"
                        title={block.completed ? t.markIncompleteTooltip : t.markCompleteTooltip}
                      >
                        {block.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-950" />
                        ) : (
                          <Circle className="w-5 h-5 hover:border-emerald-400" />
                        )}
                      </button>

                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-slate-200 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
                            {block.startTime} – {block.endTime}
                          </span>
                          {getBadgeType(block.type)}
                          {linkedTask && (
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-indigo-300 border border-indigo-900/50">
                              {t.fieldCategory}: {linkedTask.category}
                            </span>
                          )}
                        </div>

                        <h4 className={`text-sm sm:text-base font-semibold mt-1.5 ${
                          block.completed ? 'line-through text-slate-500' : 'text-slate-100'
                        }`}>
                          {block.title}
                        </h4>

                        {block.notes && (
                          <p className="text-xs text-slate-400 mt-1">{block.notes}</p>
                        )}
                      </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      {linkedTask && !block.completed && (
                        <button
                          onClick={() => onStartFocus(linkedTask)}
                          className="inline-flex items-center gap-1.5 bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                          title={t.startFocusTooltip}
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>{t.tabFocus}</span>
                        </button>
                      )}

                      <button
                        onClick={() => handleDeleteBlock(block.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                        title={t.btnDelete}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add Custom Block Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-5 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">{t.addCustomBlockModalTitle}</h3>
            
            <form onSubmit={handleAddBlockSubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t.blockTitleLabel}</label>
                <input
                  type="text"
                  required
                  placeholder={t.blockTitlePlaceholder}
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.startTimeLabel}</label>
                  <input
                    type="time"
                    required
                    value={newStartTime}
                    onChange={e => setNewStartTime(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">{t.endTimeLabel}</label>
                  <input
                    type="time"
                    required
                    value={newEndTime}
                    onChange={e => setNewEndTime(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t.blockTypeLabel}</label>
                <select
                  value={newType}
                  onChange={e => setNewType(e.target.value as BlockType)}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="deep_work">{t.blockTypeDeepWork}</option>
                  <option value="quick_win">{t.blockTypeQuickWin}</option>
                  <option value="meeting">{t.blockTypeMeeting}</option>
                  <option value="break">{t.blockTypeBreak}</option>
                  <option value="wrap_up">{t.blockTypeWrapUp}</option>
                  <option value="personal">{t.blockTypePersonal}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t.linkToTaskLabel}</label>
                <select
                  value={newTaskId}
                  onChange={e => {
                    setNewTaskId(e.target.value);
                    const taskItem = tasks.find(item => item.id === e.target.value);
                    if (taskItem && !newTitle) {
                      setNewTitle(taskItem.title);
                    }
                  }}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">{t.linkTaskNone}</option>
                  {tasks.filter(taskItem => taskItem.status !== 'completed').map(taskItem => (
                    <option key={taskItem.id} value={taskItem.id}>
                      [{taskItem.priority.toUpperCase().replace('_', ' ')}] {taskItem.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t.notesOptionalLabel}</label>
                <input
                  type="text"
                  placeholder={t.notesPlaceholder}
                  value={newNotes}
                  onChange={e => setNewNotes(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-slate-400 hover:text-slate-200 font-medium cursor-pointer"
                >
                  {t.btnCancel}
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 rounded-xl cursor-pointer"
                >
                  {t.btnSaveBlock}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

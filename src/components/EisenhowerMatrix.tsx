import React, { useState } from 'react';
import { 
  Sparkles, 
  Clock, 
  Flame, 
  CheckCircle2, 
  Circle, 
  MoreVertical, 
  Play, 
  CalendarPlus, 
  Trash2, 
  Edit3, 
  ChevronDown, 
  ChevronUp, 
  Zap, 
  Battery, 
  Coffee, 
  AlertTriangle, 
  Info,
  Layers,
  ArrowUpDown,
  Filter,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Task, PriorityLevel, EnergyLevel, AIPrioritizationResult, TaskCategory } from '../types';
import { Language, translations } from '../utils/i18n';

interface EisenhowerMatrixProps {
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onEditTask: (task: Task) => void;
  onStartFocus: (task: Task) => void;
  onAddToSchedule: (task: Task) => void;
  onRunAIPrioritization: () => Promise<void>;
  aiResult: AIPrioritizationResult | null;
  isPrioritizing: boolean;
  language: Language;
}

export const EisenhowerMatrix: React.FC<EisenhowerMatrixProps> = ({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
  onStartFocus,
  onAddToSchedule,
  onRunAIPrioritization,
  aiResult,
  isPrioritizing,
  language
}) => {
  const t = translations[language];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedEnergy, setSelectedEnergy] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedReasoning, setExpandedReasoning] = useState<Record<string, boolean>>({});
  const [expandedSubtasks, setExpandedSubtasks] = useState<Record<string, boolean>>({});
  const [showAIInsights, setShowAIInsights] = useState<boolean>(true);

  const toggleReasoning = (id: string) => {
    setExpandedReasoning(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSubtasks = (id: string) => {
    setExpandedSubtasks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleComplete = (task: Task) => {
    const isNowCompleted = task.status !== 'completed';
    const updated: Task = {
      ...task,
      status: isNowCompleted ? 'completed' : 'todo',
      completedAt: isNowCompleted ? new Date().toISOString() : undefined,
      subtasks: isNowCompleted 
        ? task.subtasks.map(st => ({ ...st, completed: true }))
        : task.subtasks
    };
    onUpdateTask(updated);

    if (isNowCompleted) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const handleToggleSubtask = (task: Task, subtaskId: string) => {
    const updatedSubtasks = task.subtasks.map(st => 
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );
    const allDone = updatedSubtasks.length > 0 && updatedSubtasks.every(st => st.completed);
    
    const updated: Task = {
      ...task,
      subtasks: updatedSubtasks,
      status: allDone ? 'completed' : (task.status === 'completed' ? 'in_progress' : task.status),
      completedAt: allDone ? new Date().toISOString() : undefined
    };
    onUpdateTask(updated);

    if (allDone) {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 }
      });
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (selectedCategory !== 'all' && task.category !== selectedCategory) return false;
    if (selectedEnergy !== 'all' && task.energyLevel !== selectedEnergy) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(q);
      const matchDesc = task.description?.toLowerCase().includes(q) || false;
      const matchTags = task.tags.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchTags) return false;
    }
    return true;
  });

  const getQuadrantTasks = (quadrant: PriorityLevel) => {
    return filteredTasks
      .filter(t => t.priority === quadrant)
      .sort((a, b) => {
        // completed items to bottom
        if (a.status === 'completed' && b.status !== 'completed') return 1;
        if (a.status !== 'completed' && b.status === 'completed') return -1;
        // then by AI priority rank
        return (a.aiPriorityRank || 999) - (b.aiPriorityRank || 999);
      });
  };

  const quadrants: {
    id: PriorityLevel;
    title: string;
    subtitle: string;
    badge: string;
    borderClass: string;
    headerBg: string;
    accentText: string;
    emptyText: string;
  }[] = [
    {
      id: 'urgent_important',
      title: t.q1Title,
      subtitle: t.q1Subtitle,
      badge: t.q1Badge,
      borderClass: 'border-rose-500/40 bg-slate-900/90',
      headerBg: 'bg-rose-950/30 text-rose-300 border-rose-800/40',
      accentText: 'text-rose-400',
      emptyText: t.q1Empty
    },
    {
      id: 'important_not_urgent',
      title: t.q2Title,
      subtitle: t.q2Subtitle,
      badge: t.q2Badge,
      borderClass: 'border-indigo-500/40 bg-slate-900/90',
      headerBg: 'bg-indigo-950/30 text-indigo-300 border-indigo-800/40',
      accentText: 'text-indigo-400',
      emptyText: t.q2Empty
    },
    {
      id: 'urgent_not_important',
      title: t.q3Title,
      subtitle: t.q3Subtitle,
      badge: t.q3Badge,
      borderClass: 'border-amber-500/40 bg-slate-900/90',
      headerBg: 'bg-amber-950/30 text-amber-300 border-amber-800/40',
      accentText: 'text-amber-400',
      emptyText: t.q3Empty
    },
    {
      id: 'neither',
      title: t.q4Title,
      subtitle: t.q4Subtitle,
      badge: t.q4Badge,
      borderClass: 'border-slate-700/60 bg-slate-900/90',
      headerBg: 'bg-slate-800/60 text-slate-300 border-slate-700/50',
      accentText: 'text-slate-400',
      emptyText: t.q4Empty
    }
  ];

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'Work': return t.catWork;
      case 'Creative': return t.catCreative;
      case 'Study': return t.catStudy;
      case 'Admin': return t.catAdmin;
      case 'Personal': return t.catPersonal;
      case 'Health': return t.catHealth;
      case 'Finance': return t.catFinance;
      default: return cat;
    }
  };

  const renderEnergyBadge = (energy: EnergyLevel) => {
    switch (energy) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-300 bg-rose-950/60 border border-rose-800/50 px-1.5 py-0.5 rounded">
            <Zap className="w-3 h-3 text-rose-400" /> {t.highEnergyBadge}
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-300 bg-amber-950/60 border border-amber-800/50 px-1.5 py-0.5 rounded">
            <Battery className="w-3 h-3 text-amber-400" /> {t.medEnergyBadge}
          </span>
        );
      case 'low':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-300 bg-teal-950/60 border border-teal-800/50 px-1.5 py-0.5 rounded">
            <Coffee className="w-3 h-3 text-teal-400" /> {t.lowEnergyBadge}
          </span>
        );
    }
  };

  const renderTaskCard = (task: Task) => {
    const isCompleted = task.status === 'completed';
    const subtasksTotal = task.subtasks.length;
    const subtasksDone = task.subtasks.filter(st => st.completed).length;
    const isQuickWin = task.estimatedMinutes <= 15;

    return (
      <div
        key={task.id}
        id={`task-card-${task.id}`}
        className={`group relative rounded-xl border p-3.5 transition-all duration-200 ${
          isCompleted 
            ? 'bg-slate-950/60 border-slate-800/60 opacity-60' 
            : 'bg-slate-800/70 hover:bg-slate-800 border-slate-700/80 hover:border-slate-600 shadow-sm'
        }`}
      >
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => handleToggleComplete(task)}
            className="mt-0.5 text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer shrink-0"
            title={isCompleted ? t.markIncompleteTooltip : t.markCompleteTooltip}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-950" />
            ) : (
              <Circle className="w-5 h-5 hover:border-emerald-400" />
            )}
          </button>

          {/* Core Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                {task.aiPriorityRank && (
                  <span className="text-[10px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-indigo-900/60 text-indigo-300 border border-indigo-700/40">
                    #{task.aiPriorityRank}
                  </span>
                )}
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-700/70 text-slate-300 border border-slate-600/50">
                  {getCategoryLabel(task.category)}
                </span>
                {isQuickWin && !isCompleted && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-700/60 flex items-center gap-1">
                    <Zap className="w-2.5 h-2.5" /> {t.quickWinBadge}
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                {!isCompleted && (
                  <>
                    <button
                      onClick={() => onStartFocus(task)}
                      className="p-1 text-slate-400 hover:text-indigo-300 hover:bg-indigo-950/60 rounded transition-colors cursor-pointer"
                      title={t.startFocusTooltip}
                    >
                      <Play className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onAddToSchedule(task)}
                      className="p-1 text-slate-400 hover:text-blue-300 hover:bg-blue-950/60 rounded transition-colors cursor-pointer"
                      title={t.addToScheduleTooltip}
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                <button
                  onClick={() => onEditTask(task)}
                  className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 rounded transition-colors cursor-pointer"
                  title={t.editTaskTooltip}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="p-1 text-slate-400 hover:text-rose-400 hover:bg-rose-950/60 rounded transition-colors cursor-pointer"
                  title={t.deleteTaskTooltip}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Title & Description */}
            <h4 className={`text-sm font-medium mt-1.5 leading-snug ${isCompleted ? 'line-through text-slate-500' : 'text-slate-100'}`}>
              {task.title}
            </h4>

            {task.description && (
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {task.description}
              </p>
            )}

            {/* Meta badges */}
            <div className="flex items-center gap-2 flex-wrap mt-2.5 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1 bg-slate-900/60 px-2 py-0.5 rounded border border-slate-800 text-slate-300">
                <Clock className="w-3 h-3 text-slate-400" />
                {task.estimatedMinutes}{language === 'ar' ? 'د' : 'm'}
              </span>

              {renderEnergyBadge(task.energyLevel)}

              {task.dueDate && (
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-300 bg-slate-900/60 px-2 py-0.5 rounded border border-slate-800">
                  {t.dueLabel} {task.dueDate} {task.dueTime ? `@ ${task.dueTime}` : ''}
                </span>
              )}

              {task.tags && task.tags.length > 0 && (
                <div className="flex items-center gap-1">
                  {task.tags.slice(0, 2).map((tTag, idx) => (
                    <span key={idx} className="text-[10px] text-slate-400 bg-slate-800/80 px-1.5 py-0.5 rounded border border-slate-700/50">
                      #{tTag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Subtasks summary and toggle */}
            {subtasksTotal > 0 && (
              <div className="mt-2.5 pt-2 border-t border-slate-700/50">
                <button
                  onClick={() => toggleSubtasks(task.id)}
                  className="flex items-center justify-between w-full text-xs text-slate-300 hover:text-slate-100 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-indigo-400" />
                    <span>{t.microStepsLabel} ({subtasksDone}/{subtasksTotal})</span>
                  </span>
                  {expandedSubtasks[task.id] ? (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>

                {/* Progress bar */}
                <div className="w-full bg-slate-700/50 h-1.5 rounded-full overflow-hidden mt-1.5">
                  <div 
                    className="bg-indigo-500 h-full transition-all duration-300"
                    style={{ width: `${(subtasksDone / subtasksTotal) * 100}%` }}
                  />
                </div>

                {expandedSubtasks[task.id] && (
                  <div className="mt-2 space-y-1.5 pl-1 rtl:pl-0 rtl:pr-1">
                    {task.subtasks.map(st => (
                      <label 
                        key={st.id} 
                        className="flex items-center gap-2 text-xs text-slate-300 hover:text-slate-100 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={st.completed}
                          onChange={() => handleToggleSubtask(task, st.id)}
                          className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 bg-slate-900"
                        />
                        <span className={st.completed ? 'line-through text-slate-500' : 'text-slate-200'}>
                          {st.title}
                        </span>
                        {st.estimatedMinutes && (
                          <span className="text-[10px] text-slate-500 ml-auto rtl:ml-0 rtl:mr-auto">
                            {st.estimatedMinutes}{language === 'ar' ? 'د' : 'm'}
                          </span>
                        )}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* AI Reasoning Accordion */}
            {task.aiReasoning && (
              <div className="mt-2 pt-2 border-t border-slate-700/40">
                <button
                  onClick={() => toggleReasoning(task.id)}
                  className="flex items-center justify-between w-full text-[11px] text-indigo-300 hover:text-indigo-200 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-indigo-400" />
                    <span>{t.aiRationaleLabel}</span>
                  </span>
                  {expandedReasoning[task.id] ? (
                    <ChevronUp className="w-3 h-3" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                </button>
                {expandedReasoning[task.id] && (
                  <p className="mt-1 text-xs text-slate-300 bg-slate-900/80 border border-indigo-900/40 p-2 rounded-lg leading-relaxed">
                    {task.aiReasoning}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: t.filterAll },
    { id: 'Work', label: t.catWork },
    { id: 'Creative', label: t.catCreative },
    { id: 'Study', label: t.catStudy },
    { id: 'Admin', label: t.catAdmin },
    { id: 'Personal', label: t.catPersonal },
    { id: 'Health', label: t.catHealth },
    { id: 'Finance', label: t.catFinance }
  ];

  return (
    <div className="space-y-6">
      {/* Top Controls & AI Trigger Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-white tracking-tight">{t.matrixTitle}</h2>
              <span className="text-xs bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded-full">
                {tasks.length} {t.matrixTotalTasks}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {t.matrixSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <button
              id="run-ai-prioritization-btn"
              onClick={onRunAIPrioritization}
              disabled={isPrioritizing || tasks.length === 0}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 text-amber-300 ${isPrioritizing ? 'animate-spin' : ''}`} />
              <span>{isPrioritizing ? t.btnPrioritizing : t.btnRunAIPrioritization}</span>
            </button>
          </div>
        </div>

        {/* AI Insight Highlights if available */}
        {aiResult && showAIInsights && (
          <div className="mt-4 pt-4 border-t border-slate-800 bg-indigo-950/20 border border-indigo-900/40 rounded-xl p-3.5 text-xs sm:text-sm text-slate-200">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold text-indigo-300">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{t.aiStrategyHeading}</span>
              </div>
              <button
                onClick={() => setShowAIInsights(false)}
                className="text-slate-400 hover:text-slate-200 text-xs cursor-pointer"
              >
                {t.btnDismiss}
              </button>
            </div>
            <p className="mt-1 text-slate-300 leading-relaxed">{aiResult.rationale}</p>

            {aiResult.topRecommendations && aiResult.topRecommendations.length > 0 && (
              <div className="mt-2.5 grid sm:grid-cols-3 gap-2">
                {aiResult.topRecommendations.map((rec, i) => (
                  <div key={i} className="bg-slate-900/80 border border-indigo-900/50 p-2 rounded-lg text-xs text-slate-300 flex items-start gap-1.5">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Search & Filters */}
        <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <span className="text-slate-400 font-medium whitespace-nowrap mr-1 rtl:mr-0 rtl:ml-1">{t.filterLabel}</span>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white font-medium shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Energy & Search */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <select
              value={selectedEnergy}
              onChange={e => setSelectedEnergy(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg text-xs focus:ring-1 focus:ring-indigo-500 outline-none"
            >
              <option value="all">{t.filterAllEnergy}</option>
              <option value="high">{t.filterHighEnergy}</option>
              <option value="medium">{t.filterMedEnergy}</option>
              <option value="low">{t.filterLowEnergy}</option>
            </select>

            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs focus:ring-1 focus:ring-indigo-500 outline-none placeholder:text-slate-500 w-full md:w-48"
            />
          </div>
        </div>
      </div>

      {/* 4-Quadrant Eisenhower Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {quadrants.map(quad => {
          const qTasks = getQuadrantTasks(quad.id);
          const activeCount = qTasks.filter(t => t.status !== 'completed').length;
          const totalEstimatedMinutes = qTasks
            .filter(t => t.status !== 'completed')
            .reduce((acc, t) => acc + (t.estimatedMinutes || 0), 0);

          return (
            <div
              key={quad.id}
              id={`quadrant-${quad.id}`}
              className={`rounded-2xl border ${quad.borderClass} p-4 sm:p-5 flex flex-col min-h-[380px] shadow-sm`}
            >
              {/* Quadrant Header */}
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base text-white tracking-tight">{quad.title}</h3>
                    <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${quad.headerBg}`}>
                      {quad.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{quad.subtitle}</p>
                </div>

                <div className="text-right rtl:text-left shrink-0">
                  <span className="text-xs font-semibold text-slate-200">
                    {activeCount} {t.activeCountLabel}
                  </span>
                  {totalEstimatedMinutes > 0 && (
                    <p className="text-[11px] text-slate-400">
                      ~{Math.round(totalEstimatedMinutes / 60 * 10) / 10} {t.hoursLabel}
                    </p>
                  )}
                </div>
              </div>

              {/* Task List */}
              <div className="mt-4 space-y-3 flex-1 overflow-y-auto max-h-[500px] pr-1 rtl:pr-0 rtl:pl-1">
                {qTasks.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 border border-dashed border-slate-800 rounded-xl">
                    <p className="text-xs text-slate-500">{quad.emptyText}</p>
                  </div>
                ) : (
                  qTasks.map(task => renderTaskCard(task))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

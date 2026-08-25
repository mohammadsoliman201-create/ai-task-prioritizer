import React from 'react';
import { 
  BarChart3, 
  Flame, 
  Clock, 
  CheckCircle2, 
  Zap, 
  Battery, 
  Coffee, 
  Award, 
  TrendingUp, 
  ShieldCheck,
  Calendar,
  Layers
} from 'lucide-react';
import { Task, ProductivityStats, UserPreferences, PriorityLevel } from '../types';
import { Language, translations } from '../utils/i18n';

interface AnalyticsViewProps {
  tasks: Task[];
  stats: ProductivityStats;
  preferences: UserPreferences;
  language: Language;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  tasks,
  stats,
  preferences,
  language
}) => {
  const t = translations[language];
  const completedTasks = tasks.filter(taskItem => taskItem.status === 'completed');
  const pendingTasks = tasks.filter(taskItem => taskItem.status !== 'completed');

  // Quadrant stats
  const quadrantCounts: Record<PriorityLevel, number> = {
    urgent_important: tasks.filter(taskItem => taskItem.priority === 'urgent_important').length,
    important_not_urgent: tasks.filter(taskItem => taskItem.priority === 'important_not_urgent').length,
    urgent_not_important: tasks.filter(taskItem => taskItem.priority === 'urgent_not_important').length,
    neither: tasks.filter(taskItem => taskItem.priority === 'neither').length,
  };

  const totalTasksCount = tasks.length || 1;

  // Energy distribution
  const highEnergyCount = tasks.filter(taskItem => taskItem.energyLevel === 'high').length;
  const medEnergyCount = tasks.filter(taskItem => taskItem.energyLevel === 'medium').length;
  const lowEnergyCount = tasks.filter(taskItem => taskItem.energyLevel === 'low').length;

  const targetFocusMinutes = preferences.dailyFocusGoalHours * 60;
  const focusGoalPercent = Math.min(100, Math.round((stats.totalFocusMinutesToday / targetFocusMinutes) * 100));

  const totalEstimatedPendingMinutes = pendingTasks.reduce((acc, taskItem) => acc + (taskItem.estimatedMinutes || 0), 0);

  const getRiskLabel = (mins: number) => {
    if (mins > 420) return t.riskHigh;
    if (mins > 240) return t.riskModerate;
    return t.riskOptimal;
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

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">{t.analyticsTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              {t.analyticsSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl bg-orange-950/60 text-orange-300 border border-orange-800/50">
              <Flame className="w-4 h-4 text-orange-400" />
              <span>{stats.streakDays} {t.daysStreakActive}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{t.focusTimeTodayLabel}</span>
            <Clock className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white font-mono">
              {Math.round(stats.totalFocusMinutesToday)}{language === 'ar' ? 'د' : 'm'}
            </span>
            <span className="text-xs text-slate-400">/ {targetFocusMinutes}{language === 'ar' ? 'د' : 'm'} {t.goalSuffix}</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-indigo-500 h-full transition-all duration-500"
              style={{ width: `${focusGoalPercent}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 mt-1.5 block">
            {focusGoalPercent}% {t.focusGoalMetDesc}
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{t.tasksCompletedLabel}</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-emerald-400 font-mono">
              {completedTasks.length}
            </span>
            <span className="text-xs text-slate-400">/ {tasks.length} {t.totalLabel}</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-500"
              style={{ width: `${Math.round((completedTasks.length / totalTasksCount) * 100)}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 mt-1.5 block">
            {Math.round((completedTasks.length / totalTasksCount) * 100)}% {t.completionRateLabel}
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{t.activeWorkloadLabel}</span>
            <Layers className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-amber-300 font-mono">
              {Math.round((totalEstimatedPendingMinutes / 60) * 10) / 10}{language === 'ar' ? 'س' : 'h'}
            </span>
            <span className="text-xs text-slate-400">({pendingTasks.length} {t.tasksLabel})</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-5 block">
            {t.pendingBacklogCommitment}
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{t.burnoutRiskLabel}</span>
            <ShieldCheck className="w-4 h-4 text-teal-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className={`text-2xl font-bold font-mono ${
              totalEstimatedPendingMinutes > 420 ? 'text-rose-400' : totalEstimatedPendingMinutes > 240 ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {getRiskLabel(totalEstimatedPendingMinutes)}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 mt-5 block">
            {t.cognitiveCapacityQueueDesc}
          </span>
        </div>
      </div>

      {/* Detailed Analysis Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Eisenhower Quadrant Balance */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-sm text-white mb-1 flex items-center justify-between">
            <span>{t.matrixAllocationTitle}</span>
            <span className="text-xs text-slate-400 font-normal">{t.idealGrowthSub}</span>
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            {t.matrixAllocationDesc}
          </p>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span className="font-semibold text-rose-300">Q1: {t.q1Title}</span>
                <span className="font-mono">{quadrantCounts.urgent_important} {t.tasksLabel} ({Math.round((quadrantCounts.urgent_important / totalTasksCount) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full" style={{ width: `${(quadrantCounts.urgent_important / totalTasksCount) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span className="font-semibold text-indigo-300">Q2: {t.q2Title}</span>
                <span className="font-mono">{quadrantCounts.important_not_urgent} {t.tasksLabel} ({Math.round((quadrantCounts.important_not_urgent / totalTasksCount) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full" style={{ width: `${(quadrantCounts.important_not_urgent / totalTasksCount) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span className="font-semibold text-amber-300">Q3: {t.q3Title}</span>
                <span className="font-mono">{quadrantCounts.urgent_not_important} {t.tasksLabel} ({Math.round((quadrantCounts.urgent_not_important / totalTasksCount) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full" style={{ width: `${(quadrantCounts.urgent_not_important / totalTasksCount) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span className="font-semibold text-slate-400">Q4: {t.q4Title}</span>
                <span className="font-mono">{quadrantCounts.neither} {t.tasksLabel} ({Math.round((quadrantCounts.neither / totalTasksCount) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-slate-600 h-full" style={{ width: `${(quadrantCounts.neither / totalTasksCount) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Energy Demand Distribution */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-sm text-white mb-1 flex items-center justify-between">
            <span>{t.cognitiveEnergyTitle}</span>
            <span className="text-xs text-indigo-400 font-normal">{t.peakLabel}: {getPeakEnergyLabel(preferences.peakEnergyTime)}</span>
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            {t.cognitiveEnergyDesc}
          </p>

          <div className="space-y-4 text-xs">
            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-rose-950/80 text-rose-400 border border-rose-800/60 rounded-lg">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-slate-200 block">{t.highEnergyBadge}</span>
                  <span className="text-[11px] text-slate-400">{t.highEnergyDesc}</span>
                </div>
              </div>
              <span className="font-mono font-bold text-slate-100 text-sm">{highEnergyCount} {t.tasksLabel}</span>
            </div>

            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-amber-950/80 text-amber-400 border border-amber-800/60 rounded-lg">
                  <Battery className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-slate-200 block">{t.medEnergyBadge}</span>
                  <span className="text-[11px] text-slate-400">{t.medEnergyDesc}</span>
                </div>
              </div>
              <span className="font-mono font-bold text-slate-100 text-sm">{medEnergyCount} {t.tasksLabel}</span>
            </div>

            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-teal-950/80 text-teal-400 border border-teal-800/60 rounded-lg">
                  <Coffee className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-slate-200 block">{t.lowEnergyBadge}</span>
                  <span className="text-[11px] text-slate-400">{t.lowEnergyDesc}</span>
                </div>
              </div>
              <span className="font-mono font-bold text-slate-100 text-sm">{lowEnergyCount} {t.tasksLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

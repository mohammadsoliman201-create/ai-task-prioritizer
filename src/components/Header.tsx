import React from 'react';
import { 
  Sparkles, 
  Grid2X2, 
  CalendarClock, 
  Timer, 
  BarChart3, 
  Plus, 
  Bot, 
  Zap, 
  Flame, 
  Clock, 
  CheckCircle2,
  Sliders,
  Languages,
  Download
} from 'lucide-react';
import { ProductivityStats } from '../types';
import { Language, translations } from '../utils/i18n';

interface HeaderProps {
  activeTab: 'matrix' | 'planner' | 'focus' | 'analytics';
  onTabChange: (tab: 'matrix' | 'planner' | 'focus' | 'analytics') => void;
  onOpenNewTask: () => void;
  onOpenQuickCapture: () => void;
  onOpenCoach: () => void;
  onOpenPreferences: () => void;
  onOpenInstall?: () => void;
  isInstalled?: boolean;
  stats: ProductivityStats;
  burnoutRisk?: 'Low' | 'Moderate' | 'High' | string;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  onOpenNewTask,
  onOpenQuickCapture,
  onOpenCoach,
  onOpenPreferences,
  onOpenInstall,
  isInstalled = false,
  stats,
  burnoutRisk = 'Low',
  language,
  onLanguageChange
}) => {
  const t = translations[language];

  const currentDateFormatted = new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  const getRiskLabel = (risk: string) => {
    if (language === 'ar') {
      if (risk === 'High' || risk === 'high') return t.riskHigh;
      if (risk === 'Moderate' || risk === 'moderate') return t.riskModerate;
      return t.riskOptimal;
    }
    return risk;
  };

  const handleToggleLanguage = () => {
    onLanguageChange(language === 'en' ? 'ar' : 'en');
  };

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar: Brand & Quick Stats & Primary Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-3">
          {/* Brand & Date */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-indigo-500/20 shadow-lg text-white font-bold text-xl shrink-0">
              <Zap className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-semibold text-base sm:text-lg text-white tracking-tight">{t.appTitle}</h1>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-indigo-950/80 text-indigo-300 border border-indigo-700/50 px-2 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3 text-indigo-400" /> {t.geminiModelBadge}
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                <span>{currentDateFormatted}</span>
                <span>•</span>
                <span>{t.appSubtitle}</span>
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-1 md:pb-0 text-xs text-slate-300">
            <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/60 px-2.5 py-1.5 rounded-lg whitespace-nowrap">
              <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span className="font-medium text-slate-200">{stats.streakDays}{language === 'ar' ? 'ي' : 'd'}</span>
              <span className="text-slate-400 hidden sm:inline">{t.metricStreak}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/60 px-2.5 py-1.5 rounded-lg whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="font-medium text-slate-200">{stats.completedTodayCount}</span>
              <span className="text-slate-400 hidden sm:inline">{t.metricDoneToday}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/60 px-2.5 py-1.5 rounded-lg whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="font-medium text-slate-200">{Math.round(stats.totalFocusMinutesToday)}{language === 'ar' ? 'د' : 'm'}</span>
              <span className="text-slate-400 hidden sm:inline">{t.metricFocus}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/60 px-2.5 py-1.5 rounded-lg whitespace-nowrap">
              <span className="text-slate-400">{t.metricLoad}</span>
              <span className={`font-semibold ${
                burnoutRisk === 'High' ? 'text-rose-400' : burnoutRisk === 'Moderate' ? 'text-amber-400' : 'text-emerald-400'
              }`}>
                {getRiskLabel(burnoutRisk)}
              </span>
            </div>
          </div>

          {/* Action Buttons & Language Switcher */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            {/* Language toggle button */}
            <button
              id="header-language-toggle-btn"
              onClick={handleToggleLanguage}
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold px-2.5 py-2 rounded-lg transition-colors cursor-pointer"
              title={language === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
            >
              <Languages className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t.switchLang}</span>
            </button>

            <button
              id="header-quick-capture-btn"
              onClick={onOpenQuickCapture}
              className="inline-flex items-center gap-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 text-xs font-medium px-3 py-2 rounded-lg transition-colors cursor-pointer"
              title={t.quickCaptureModalSubtitle}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="hidden sm:inline">{t.btnBrainDump}</span>
              <span className="sm:hidden">{t.btnBrainDumpShort}</span>
            </button>

            <button
              id="header-ai-coach-btn"
              onClick={onOpenCoach}
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium px-3 py-2 rounded-lg transition-colors cursor-pointer"
              title={t.aiCoachHeaderSubtitle}
            >
              <Bot className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span className="hidden sm:inline">{t.btnAICoach}</span>
            </button>

            <button
              id="header-new-task-btn"
              onClick={onOpenNewTask}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-3.5 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span>{t.btnAddTask}</span>
            </button>

            {/* Install PWA Button */}
            {onOpenInstall && (
              <button
                id="header-install-pwa-btn"
                onClick={onOpenInstall}
                className={`inline-flex items-center gap-1.5 border text-xs font-medium px-2.5 py-2 rounded-lg transition-colors cursor-pointer ${
                  isInstalled
                    ? 'bg-slate-800/80 text-emerald-400 border-slate-700 hover:bg-slate-800'
                    : 'bg-indigo-950/80 hover:bg-indigo-900 text-indigo-200 border-indigo-700/60 shadow-sm'
                }`}
                title={isInstalled ? t.appInstalledBadge : t.btnInstallAppTooltip}
              >
                <Download className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span className="hidden sm:inline">{isInstalled ? t.appInstalledBadge : t.btnInstallApp}</span>
                <span className="sm:hidden">{t.btnInstallAppShort}</span>
              </button>
            )}

            <button
              id="header-preferences-btn"
              onClick={onOpenPreferences}
              className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              title={t.btnSettings}
            >
              <Sliders className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 rtl:space-x-reverse border-t border-slate-800/80 pt-1 overflow-x-auto">
          <button
            id="tab-matrix-btn"
            onClick={() => onTabChange('matrix')}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'matrix'
                ? 'border-indigo-500 text-indigo-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            <Grid2X2 className="w-4 h-4 shrink-0" />
            <span>{t.tabMatrix}</span>
          </button>

          <button
            id="tab-planner-btn"
            onClick={() => onTabChange('planner')}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'planner'
                ? 'border-indigo-500 text-indigo-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            <CalendarClock className="w-4 h-4 shrink-0" />
            <span>{t.tabPlanner}</span>
          </button>

          <button
            id="tab-focus-btn"
            onClick={() => onTabChange('focus')}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'focus'
                ? 'border-indigo-500 text-indigo-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            <Timer className="w-4 h-4 shrink-0" />
            <span>{t.tabFocus}</span>
          </button>

          <button
            id="tab-analytics-btn"
            onClick={() => onTabChange('analytics')}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'border-indigo-500 text-indigo-400 font-semibold'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            <BarChart3 className="w-4 h-4 shrink-0" />
            <span>{t.tabAnalytics}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

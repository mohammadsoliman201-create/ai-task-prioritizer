import React, { useState, useEffect } from 'react';
import { 
  Task, 
  ScheduleBlock, 
  UserPreferences, 
  ProductivityStats, 
  AIPrioritizationResult, 
  AIScheduleSuggestion,
  PriorityLevel
} from './types';
import { 
  loadStoredTasks, 
  saveStoredTasks, 
  loadStoredSchedule, 
  saveStoredSchedule, 
  loadStoredPreferences, 
  saveStoredPreferences, 
  loadStoredStats, 
  saveStoredStats 
} from './utils/storage';
import { Language, getStoredLanguage, setStoredLanguage } from './utils/i18n';
import { Header } from './components/Header';
import { EisenhowerMatrix } from './components/EisenhowerMatrix';
import { DailyPlanner } from './components/DailyPlanner';
import { FocusTimer } from './components/FocusTimer';
import { AnalyticsView } from './components/AnalyticsView';
import { TaskModal } from './components/TaskModal';
import { QuickCaptureModal } from './components/QuickCaptureModal';
import { AICoachDrawer } from './components/AICoachDrawer';
import { PreferencesModal } from './components/PreferencesModal';
import { PWAInstallModal } from './components/PWAInstallModal';
import { usePWA } from './hooks/usePWA';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => getStoredLanguage());
  const [tasks, setTasks] = useState<Task[]>(() => loadStoredTasks());
  const [schedule, setSchedule] = useState<ScheduleBlock[]>(() => loadStoredSchedule());
  const [preferences, setPreferences] = useState<UserPreferences>(() => loadStoredPreferences());
  const [stats, setStats] = useState<ProductivityStats>(() => loadStoredStats());
  
  // PWA Support
  const {
    isInstallable,
    isInstalled,
    deferredPrompt,
    showInstallModal,
    setShowInstallModal,
    triggerInstall
  } = usePWA();

  const [activeTab, setActiveTab] = useState<'matrix' | 'planner' | 'focus' | 'analytics'>('matrix');
  const [activeTaskIdForFocus, setActiveTaskIdForFocus] = useState<string | null>(null);

  const [isPrioritizing, setIsPrioritizing] = useState<boolean>(false);
  const [aiPrioritizationResult, setAiPrioritizationResult] = useState<AIPrioritizationResult | null>(null);

  const [isGeneratingSchedule, setIsGeneratingSchedule] = useState<boolean>(false);
  const [aiScheduleSuggestion, setAiScheduleSuggestion] = useState<AIScheduleSuggestion | null>(null);

  // Modals state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState<boolean>(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isQuickCaptureOpen, setIsQuickCaptureOpen] = useState<boolean>(false);
  const [isCoachOpen, setIsCoachOpen] = useState<boolean>(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState<boolean>(false);

  // Sync language with HTML dir and storage
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    setStoredLanguage(language);
  }, [language]);

  // Sync to local storage
  useEffect(() => {
    saveStoredTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveStoredSchedule(schedule);
  }, [schedule]);

  useEffect(() => {
    saveStoredPreferences(preferences);
  }, [preferences]);

  useEffect(() => {
    saveStoredStats(stats);
  }, [stats]);

  // Task CRUD
  const handleSaveTask = (savedTask: Task) => {
    setTasks(prev => {
      const exists = prev.some(t => t.id === savedTask.id);
      if (exists) {
        return prev.map(t => (t.id === savedTask.id ? savedTask : t));
      }
      return [savedTask, ...prev];
    });
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => (t.id === updatedTask.id ? updatedTask : t)));

    // If marked completed, update stats
    if (updatedTask.status === 'completed') {
      setStats(prev => ({
        ...prev,
        completedTodayCount: prev.completedTodayCount + 1
      }));
    }
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    // Also remove from schedule link
    setSchedule(prev => prev.map(b => (b.taskId === taskId ? { ...b, taskId: undefined } : b)));
    if (activeTaskIdForFocus === taskId) {
      setActiveTaskIdForFocus(null);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleNewTask = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleAddParsedTasks = (newTasks: Task[]) => {
    setTasks(prev => [...newTasks, ...prev]);
  };

  // Launch Focus Timer with specific task
  const handleStartFocus = (task: Task) => {
    setActiveTaskIdForFocus(task.id);
    setActiveTab('focus');
  };

  // Add Task directly to daily time-blocked schedule
  const handleAddToSchedule = (task: Task) => {
    const nextStartHour = 10;
    const nextStartMin = 0;
    const duration = task.estimatedMinutes || 45;
    const endMinutesTotal = nextStartHour * 60 + nextStartMin + duration;
    const endH = Math.floor(endMinutesTotal / 60);
    const endM = endMinutesTotal % 60;

    const newBlock: ScheduleBlock = {
      id: `sched-task-${Date.now()}`,
      taskId: task.id,
      title: task.title,
      startTime: `${String(nextStartHour).padStart(2, '0')}:${String(nextStartMin).padStart(2, '0')}`,
      endTime: `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`,
      type: task.priority === 'urgent_important' || task.priority === 'important_not_urgent' ? 'deep_work' : 'quick_win',
      completed: false,
      energyLevel: task.energyLevel
    };

    const sorted = [...schedule, newBlock].sort((a, b) => a.startTime.localeCompare(b.startTime));
    setSchedule(sorted);
    setActiveTab('planner');
  };

  // Log Focus minutes from FocusTimer
  const handleLogFocusMinutes = (minutes: number) => {
    setStats(prev => ({
      ...prev,
      totalFocusMinutesToday: prev.totalFocusMinutesToday + minutes
    }));
  };

  // AI Prioritization Endpoint Trigger
  const handleRunAIPrioritization = async () => {
    if (tasks.length === 0) return;
    setIsPrioritizing(true);

    try {
      const res = await fetch('/api/ai/prioritize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tasks,
          preferences,
          currentDate: new Date().toISOString().split('T')[0],
          currentTime: new Date().toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' }),
          language
        })
      });

      if (res.ok) {
        const result: AIPrioritizationResult = await res.json();
        setAiPrioritizationResult(result);

        // Update task priority ranks, quadrant re-assignments, and AI reasonings
        setTasks(prev => {
          const rankMap = new Map<string, number>();
          if (result.prioritizedTaskIds) {
            result.prioritizedTaskIds.forEach((id, index) => {
              rankMap.set(id, index + 1);
            });
          }

          const matrixMap = new Map<string, { quadrant: PriorityLevel; reason: string }>();
          if (result.matrixAssignments) {
            result.matrixAssignments.forEach(item => {
              matrixMap.set(item.taskId, {
                quadrant: item.suggestedQuadrant,
                reason: item.reason
              });
            });
          }

          return prev.map(t => {
            const aiRank = rankMap.get(t.id);
            const matrixInfo = matrixMap.get(t.id);

            return {
              ...t,
              aiPriorityRank: aiRank !== undefined ? aiRank : t.aiPriorityRank,
              priority: matrixInfo ? matrixInfo.quadrant : t.priority,
              aiReasoning: matrixInfo ? matrixInfo.reason : t.aiReasoning
            };
          });
        });
      }
    } catch (e) {
      console.error('AI Prioritization trigger error:', e);
    } finally {
      setIsPrioritizing(false);
    }
  };

  // AI Schedule Generator Trigger
  const handleGenerateAISchedule = async () => {
    setIsGeneratingSchedule(true);

    try {
      const res = await fetch('/api/ai/generate-schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tasks,
          preferences,
          scheduleDate: new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
          existingBlocks: schedule.filter(b => b.type === 'meeting'),
          language
        })
      });

      if (res.ok) {
        const result: AIScheduleSuggestion = await res.json();
        setAiScheduleSuggestion(result);

        if (result.blocks && Array.isArray(result.blocks)) {
          const formattedBlocks: ScheduleBlock[] = result.blocks.map((b, i) => ({
            id: `ai-block-${Date.now()}-${i}`,
            taskId: b.taskId,
            title: b.title,
            startTime: b.startTime,
            endTime: b.endTime,
            type: b.type,
            completed: false,
            notes: b.reasoning
          }));

          const sorted = formattedBlocks.sort((a, b) => a.startTime.localeCompare(b.startTime));
          setSchedule(sorted);
        }
      }
    } catch (e) {
      console.error('AI Schedule trigger error:', e);
    } finally {
      setIsGeneratingSchedule(false);
    }
  };

  const currentBurnoutRisk = aiPrioritizationResult?.burnoutRiskAssessment?.riskLevel || 
    (tasks.filter(t => t.status !== 'completed').reduce((acc, t) => acc + (t.estimatedMinutes || 0), 0) > 420 ? 'High' : 'Low');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation & Stats Header */}
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenNewTask={handleNewTask}
        onOpenQuickCapture={() => setIsQuickCaptureOpen(true)}
        onOpenCoach={() => setIsCoachOpen(true)}
        onOpenPreferences={() => setIsPreferencesOpen(true)}
        onOpenInstall={triggerInstall}
        isInstalled={isInstalled}
        stats={stats}
        burnoutRisk={currentBurnoutRisk}
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* Main Workspace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'matrix' && (
          <EisenhowerMatrix
            tasks={tasks}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
            onStartFocus={handleStartFocus}
            onAddToSchedule={handleAddToSchedule}
            onRunAIPrioritization={handleRunAIPrioritization}
            aiResult={aiPrioritizationResult}
            isPrioritizing={isPrioritizing}
            language={language}
          />
        )}

        {activeTab === 'planner' && (
          <DailyPlanner
            schedule={schedule}
            tasks={tasks}
            preferences={preferences}
            onUpdateSchedule={setSchedule}
            onStartFocus={handleStartFocus}
            onGenerateAISchedule={handleGenerateAISchedule}
            aiScheduleSuggestion={aiScheduleSuggestion}
            isGeneratingSchedule={isGeneratingSchedule}
            language={language}
          />
        )}

        {activeTab === 'focus' && (
          <FocusTimer
            tasks={tasks}
            activeTaskId={activeTaskIdForFocus}
            onSelectActiveTask={setActiveTaskIdForFocus}
            onUpdateTask={handleUpdateTask}
            onLogFocusMinutes={handleLogFocusMinutes}
            language={language}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView
            tasks={tasks}
            stats={stats}
            preferences={preferences}
            language={language}
          />
        )}
      </main>

      {/* Modals & Drawers */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSaveTask={handleSaveTask}
        editingTask={editingTask}
        language={language}
      />

      <QuickCaptureModal
        isOpen={isQuickCaptureOpen}
        onClose={() => setIsQuickCaptureOpen(false)}
        onAddParsedTasks={handleAddParsedTasks}
        language={language}
      />

      <AICoachDrawer
        isOpen={isCoachOpen}
        onClose={() => setIsCoachOpen(false)}
        tasks={tasks}
        completedTodayCount={stats.completedTodayCount}
        language={language}
      />

      <PreferencesModal
        isOpen={isPreferencesOpen}
        onClose={() => setIsPreferencesOpen(false)}
        preferences={preferences}
        onSavePreferences={setPreferences}
        language={language}
        onOpenInstall={triggerInstall}
        isInstalled={isInstalled}
      />

      {/* PWA Installation Guidance / Prompt Modal */}
      <PWAInstallModal
        isOpen={showInstallModal}
        onClose={() => setShowInstallModal(false)}
        onInstall={triggerInstall}
        isInstalled={isInstalled}
        hasDeferredPrompt={Boolean(deferredPrompt)}
        language={language}
      />
    </div>
  );
}

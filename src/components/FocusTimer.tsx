import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  Layers, 
  Flame, 
  Clock, 
  Radio, 
  ArrowRight,
  Maximize2,
  Minimize2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Task, Subtask } from '../types';
import { playCompletionChime, playButtonPing, ambientSound } from '../utils/audio';
import { Language, translations } from '../utils/i18n';

interface FocusTimerProps {
  tasks: Task[];
  activeTaskId: string | null;
  onSelectActiveTask: (taskId: string | null) => void;
  onUpdateTask: (task: Task) => void;
  onLogFocusMinutes: (minutes: number) => void;
  language: Language;
}

export const FocusTimer: React.FC<FocusTimerProps> = ({
  tasks,
  activeTaskId,
  onSelectActiveTask,
  onUpdateTask,
  onLogFocusMinutes,
  language
}) => {
  const t = translations[language];
  const [durationMinutes, setDurationMinutes] = useState<number>(25);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(25 * 60);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isBreak, setIsBreak] = useState<boolean>(false);
  const [soundType, setSoundType] = useState<'off' | 'pink' | 'rain' | 'waves'>('off');
  const [volume, setVolume] = useState<number>(0.08);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeTask = tasks.find(item => item.id === activeTaskId);

  // Sync timer when duration preset changes (if not actively running)
  const setPreset = (mins: number, isBreakMode = false) => {
    setIsActive(false);
    setIsBreak(isBreakMode);
    setDurationMinutes(mins);
    setSecondsRemaining(mins * 60);
    playButtonPing();
  };

  // Timer interval
  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, durationMinutes, isBreak, activeTask]);

  const handleTimerComplete = () => {
    setIsActive(false);
    playCompletionChime();
    
    // Log focus time
    if (!isBreak) {
      onLogFocusMinutes(durationMinutes);

      if (activeTask) {
        const updated: Task = {
          ...activeTask,
          actualMinutesSpent: (activeTask.actualMinutesSpent || 0) + durationMinutes,
          status: activeTask.status === 'todo' ? 'in_progress' : activeTask.status
        };
        onUpdateTask(updated);
      }

      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const toggleStartPause = () => {
    playButtonPing();
    setIsActive(!isActive);
  };

  const handleReset = () => {
    playButtonPing();
    setIsActive(false);
    setSecondsRemaining(durationMinutes * 60);
  };

  const handleSoundChange = (type: 'off' | 'pink' | 'rain' | 'waves') => {
    setSoundType(type);
    if (type === 'off') {
      ambientSound.stop();
    } else {
      ambientSound.start(type);
      ambientSound.setVolume(volume);
    }
  };

  const handleVolumeChange = (v: number) => {
    setVolume(v);
    ambientSound.setVolume(v);
  };

  const handleToggleSubtask = (subtaskId: string) => {
    if (!activeTask) return;
    const updatedSubtasks = activeTask.subtasks.map(st =>
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );
    const allDone = updatedSubtasks.length > 0 && updatedSubtasks.every(st => st.completed);
    
    const updated: Task = {
      ...activeTask,
      subtasks: updatedSubtasks,
      status: allDone ? 'completed' : activeTask.status,
      completedAt: allDone ? new Date().toISOString() : activeTask.completedAt
    };
    onUpdateTask(updated);

    if (allDone) {
      confetti({ particleCount: 40, spread: 50 });
    }
  };

  // Format time
  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const progressPercent = ((durationMinutes * 60 - secondsRemaining) / (durationMinutes * 60)) * 100;
  const strokeDashoffset = 440 - (440 * progressPercent) / 100;

  return (
    <div className={`space-y-6 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-6 overflow-y-auto' : ''}`}>
      {/* Top Bar / Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-white tracking-tight">{t.focusTitle}</h2>
            <span className="text-xs bg-indigo-950 text-indigo-300 border border-indigo-800/60 px-2 py-0.5 rounded-full font-medium">
              {isBreak ? `☕ ${t.focusModeRecovery}` : `⚡ ${t.focusModeDeepWork}`}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t.focusSubtitle}
          </p>
        </div>

        {/* Ambient Noise Selector */}
        <div className="flex items-center gap-2 sm:gap-3 bg-slate-800/80 border border-slate-700/60 p-2 rounded-xl text-xs flex-wrap">
          <span className="text-slate-400 font-medium flex items-center gap-1">
            <Radio className="w-3.5 h-3.5 text-indigo-400" /> {t.focusAudioLabel}:
          </span>
          <div className="flex items-center gap-1 flex-wrap">
            <button
              onClick={() => handleSoundChange('off')}
              className={`px-2 py-1 rounded cursor-pointer ${soundType === 'off' ? 'bg-slate-700 text-white font-medium' : 'text-slate-400 hover:text-slate-200'}`}
            >
              {t.soundMute}
            </button>
            <button
              onClick={() => handleSoundChange('pink')}
              className={`px-2 py-1 rounded cursor-pointer ${soundType === 'pink' ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'}`}
            >
              {t.soundPinkNoise}
            </button>
            <button
              onClick={() => handleSoundChange('rain')}
              className={`px-2 py-1 rounded cursor-pointer ${soundType === 'rain' ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'}`}
            >
              {t.soundRain}
            </button>
            <button
              onClick={() => handleSoundChange('waves')}
              className={`px-2 py-1 rounded cursor-pointer ${soundType === 'waves' ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'}`}
            >
              {t.soundBinaural}
            </button>
          </div>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded-lg cursor-pointer ml-1 rtl:ml-0 rtl:mr-1"
            title={isFullscreen ? t.exitFullscreenTooltip : t.distractionFreeTooltip}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Focus Center */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Timer & Preset Selector */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center shadow-lg relative">
          {/* Preset Buttons */}
          <div className="flex items-center gap-2 mb-8 flex-wrap justify-center text-xs sm:text-sm">
            <button
              onClick={() => setPreset(25, false)}
              className={`px-3.5 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                durationMinutes === 25 && !isBreak
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
              }`}
            >
              {t.preset25}
            </button>
            <button
              onClick={() => setPreset(50, false)}
              className={`px-3.5 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                durationMinutes === 50 && !isBreak
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
              }`}
            >
              {t.preset50}
            </button>
            <button
              onClick={() => setPreset(90, false)}
              className={`px-3.5 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                durationMinutes === 90 && !isBreak
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
              }`}
            >
              {t.preset90}
            </button>
            <span className="text-slate-700 mx-1">|</span>
            <button
              onClick={() => setPreset(5, true)}
              className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                durationMinutes === 5 && isBreak
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-800/80 text-emerald-400 hover:bg-emerald-950/40'
              }`}
            >
              {t.preset5Break}
            </button>
            <button
              onClick={() => setPreset(15, true)}
              className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                durationMinutes === 15 && isBreak
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-800/80 text-emerald-400 hover:bg-emerald-950/40'
              }`}
            >
              {t.preset15Break}
            </button>
          </div>

          {/* Circular SVG Timer */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="7"
                fill="transparent"
                className="text-slate-800"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="7"
                fill="transparent"
                strokeDasharray="440"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className={`transition-all duration-1000 ${
                  isBreak ? 'text-emerald-500' : 'text-indigo-500'
                }`}
              />
            </svg>

            {/* Time readout in center */}
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tight text-white drop-shadow-md">
                {formattedTime}
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-400 mt-2 max-w-[200px] truncate">
                {isBreak ? t.restEyesText : activeTask ? `${t.focusingOnLabel}: ${activeTask.title.slice(0, 24)}...` : t.deepWorkDefaultLabel}
              </span>
            </div>
          </div>

          {/* Primary Controls */}
          <div className="flex items-center gap-4 mt-8">
            <button
              id="focus-start-pause-btn"
              onClick={toggleStartPause}
              className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm sm:text-base shadow-xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/30'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
              }`}
            >
              {isActive ? (
                <>
                  <Pause className="w-5 h-5" />
                  <span>{t.btnPauseSession}</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>{t.btnStartFocusSession}</span>
                </>
              )}
            </button>

            <button
              id="focus-reset-btn"
              onClick={handleReset}
              className="p-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl transition-colors cursor-pointer"
              title={t.btnResetTimer}
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right 1 Col: Active Task Context & Micro-Steps */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col shadow-sm">
          <h3 className="font-bold text-base text-white mb-3 flex items-center justify-between">
            <span>{t.sessionObjectiveTitle}</span>
            <span className="text-xs text-indigo-400 font-normal">{t.activeContextBadge}</span>
          </h3>

          {/* Task Selector Dropdown */}
          <div className="mb-4">
            <label className="block text-xs font-medium text-slate-400 mb-1">{t.assignedTaskLabel}:</label>
            <select
              value={activeTaskId || ''}
              onChange={e => onSelectActiveTask(e.target.value || null)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">-- {t.noSpecificTaskOption} --</option>
              {tasks.filter(item => item.status !== 'completed').map(item => (
                <option key={item.id} value={item.id}>
                  [{item.category}] {item.title} ({item.estimatedMinutes}{language === 'ar' ? 'د' : 'm'})
                </option>
              ))}
            </select>
          </div>

          {activeTask ? (
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="p-3.5 bg-slate-800/80 border border-slate-700 rounded-xl">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/50">
                    {activeTask.category} • {activeTask.priority.toUpperCase().replace('_', ' ')}
                  </span>
                  <h4 className="font-semibold text-sm text-slate-100 mt-2">{activeTask.title}</h4>
                  {activeTask.description && (
                    <p className="text-xs text-slate-400 mt-1">{activeTask.description}</p>
                  )}

                  <div className="flex items-center gap-3 mt-3 text-xs text-slate-300">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {t.timeSpentLabel}: {activeTask.actualMinutesSpent || 0}{language === 'ar' ? 'د' : 'm'} / {t.timeEstLabel}: {activeTask.estimatedMinutes}{language === 'ar' ? 'د' : 'm'}
                    </span>
                  </div>
                </div>

                {/* Subtask micro-steps list */}
                {activeTask.subtasks && activeTask.subtasks.length > 0 && (
                  <div className="mt-4">
                    <span className="text-xs font-semibold text-slate-300 flex items-center gap-1 mb-2">
                      <Layers className="w-3.5 h-3.5 text-indigo-400" /> {t.microChecklistLabel}:
                    </span>
                    <div className="space-y-2 max-h-52 overflow-y-auto pr-1 rtl:pr-0 rtl:pl-1">
                      {activeTask.subtasks.map(st => (
                        <label
                          key={st.id}
                          className="flex items-center gap-2.5 p-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 rounded-lg text-xs text-slate-200 cursor-pointer select-none transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={st.completed}
                            onChange={() => handleToggleSubtask(st.id)}
                            className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 h-4 w-4 bg-slate-900"
                          />
                          <span className={st.completed ? 'line-through text-slate-500' : 'text-slate-100'}>
                            {st.title}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Complete Task Button */}
              <button
                onClick={() => {
                  const updated: Task = {
                    ...activeTask,
                    status: 'completed',
                    completedAt: new Date().toISOString(),
                    subtasks: activeTask.subtasks.map(st => ({ ...st, completed: true }))
                  };
                  onUpdateTask(updated);
                  confetti({ particleCount: 60, spread: 60 });
                }}
                className="w-full mt-4 inline-flex items-center justify-center gap-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{t.btnMarkTaskComplete}</span>
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border border-dashed border-slate-800 rounded-xl text-slate-400">
              <Zap className="w-8 h-8 text-indigo-400/60 mb-2" />
              <p className="text-xs">{t.noTaskLinkedYet}</p>
              <p className="text-[11px] text-slate-500 mt-1">
                {t.noTaskLinkedSub}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

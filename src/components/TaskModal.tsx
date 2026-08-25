import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Clock, 
  Plus, 
  Trash2, 
  Zap, 
  Battery, 
  Coffee, 
  Layers, 
  Tag, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { Task, PriorityLevel, EnergyLevel, TaskCategory, Subtask } from '../types';
import { Language, translations } from '../utils/i18n';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveTask: (task: Task) => void;
  editingTask: Task | null;
  language: Language;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSaveTask,
  editingTask,
  language
}) => {
  const t = translations[language];
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Work');
  const [priority, setPriority] = useState<PriorityLevel>('urgent_important');
  const [energyLevel, setEnergyLevel] = useState<EnergyLevel>('high');
  const [estimatedMinutes, setEstimatedMinutes] = useState<number>(45);
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [isBreakingDown, setIsBreakingDown] = useState(false);
  const [breakdownAdvice, setBreakdownAdvice] = useState<string | null>(null);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      setCategory(editingTask.category);
      setPriority(editingTask.priority);
      setEnergyLevel(editingTask.energyLevel);
      setEstimatedMinutes(editingTask.estimatedMinutes);
      setDueDate(editingTask.dueDate || '');
      setDueTime(editingTask.dueTime || '');
      setTags(editingTask.tags || []);
      setSubtasks(editingTask.subtasks || []);
    } else {
      setTitle('');
      setDescription('');
      setCategory('Work');
      setPriority('urgent_important');
      setEnergyLevel('high');
      setEstimatedMinutes(45);
      setDueDate('');
      setDueTime('');
      setTags([]);
      setSubtasks([]);
      setBreakdownAdvice(null);
    }
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim().replace(/^#/, '')]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tagItem => tagItem !== tagToRemove));
  };

  const handleAddSubtask = () => {
    if (newSubtaskTitle.trim()) {
      setSubtasks([
        ...subtasks,
        {
          id: `st-${Date.now()}`,
          title: newSubtaskTitle.trim(),
          completed: false
        }
      ]);
      setNewSubtaskTitle('');
    }
  };

  const handleRemoveSubtask = (id: string) => {
    setSubtasks(subtasks.filter(s => s.id !== id));
  };

  const handleAIBreakdown = async () => {
    if (!title.trim()) return;
    setIsBreakingDown(true);
    setBreakdownAdvice(null);

    try {
      const res = await fetch('/api/ai/breakdown-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskTitle: title,
          taskDescription: description,
          estimatedTotalMinutes: estimatedMinutes,
          language
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.subtasks && Array.isArray(data.subtasks)) {
          const generatedSubtasks: Subtask[] = data.subtasks.map((st: any, i: number) => ({
            id: `st-ai-${Date.now()}-${i}`,
            title: st.title,
            completed: false,
            estimatedMinutes: st.estimatedMinutes
          }));
          setSubtasks(generatedSubtasks);
        }
        if (data.advice) {
          setBreakdownAdvice(data.advice);
        }
      }
    } catch (e) {
      console.error('AI breakdown error:', e);
    } finally {
      setIsBreakingDown(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const task: Task = {
      id: editingTask ? editingTask.id : `task-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || undefined,
      category,
      priority,
      energyLevel,
      estimatedMinutes: estimatedMinutes || 30,
      actualMinutesSpent: editingTask ? editingTask.actualMinutesSpent : 0,
      dueDate: dueDate || undefined,
      dueTime: dueTime || undefined,
      status: editingTask ? editingTask.status : 'todo',
      subtasks,
      tags,
      createdAt: editingTask ? editingTask.createdAt : new Date().toISOString()
    };

    onSaveTask(task);
    onClose();
  };

  const durationPresets = [15, 30, 45, 60, 90, 120];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white tracking-tight">
            {editingTask ? t.editTaskModalTitle : t.createTaskModalTitle}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs sm:text-sm">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {t.taskTitleField} <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              placeholder={t.taskTitlePlaceholder}
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3.5 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {t.detailsField}
            </label>
            <textarea
              rows={2}
              placeholder={t.detailsPlaceholder}
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Category & Eisenhower Quadrant */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.categoryField}</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as TaskCategory)}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Work">{t.catWork}</option>
                <option value="Creative">{t.catCreative}</option>
                <option value="Study">{t.catStudy}</option>
                <option value="Admin">{t.catAdmin}</option>
                <option value="Personal">{t.catPersonal}</option>
                <option value="Health">{t.catHealth}</option>
                <option value="Finance">{t.catFinance}</option>
                <option value="Other">{t.catOther}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.eisenhowerMatrixField}</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as PriorityLevel)}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="urgent_important">Q1: {t.q1Title} ({t.q1Sub})</option>
                <option value="important_not_urgent">Q2: {t.q2Title} ({t.q2Sub})</option>
                <option value="urgent_not_important">Q3: {t.q3Title} ({t.q3Sub})</option>
                <option value="neither">Q4: {t.q4Title} ({t.q4Sub})</option>
              </select>
            </div>
          </div>

          {/* Energy & Estimated Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.energyDemandField}</label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setEnergyLevel('high')}
                  className={`py-2 px-1 rounded-xl text-xs font-medium border flex items-center justify-center gap-1 cursor-pointer ${
                    energyLevel === 'high'
                      ? 'bg-rose-950/80 border-rose-600 text-rose-300 font-bold'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-rose-400" /> {t.highLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setEnergyLevel('medium')}
                  className={`py-2 px-1 rounded-xl text-xs font-medium border flex items-center justify-center gap-1 cursor-pointer ${
                    energyLevel === 'medium'
                      ? 'bg-amber-950/80 border-amber-600 text-amber-300 font-bold'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Battery className="w-3.5 h-3.5 text-amber-400" /> {t.medLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setEnergyLevel('low')}
                  className={`py-2 px-1 rounded-xl text-xs font-medium border flex items-center justify-center gap-1 cursor-pointer ${
                    energyLevel === 'low'
                      ? 'bg-teal-950/80 border-teal-600 text-teal-300 font-bold'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Coffee className="w-3.5 h-3.5 text-teal-400" /> {t.lowLabel}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t.estimatedDurationField} ({estimatedMinutes} {language === 'ar' ? 'دقيقة' : 'min'})
              </label>
              <div className="flex items-center gap-1.5 flex-wrap">
                {durationPresets.map(preset => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setEstimatedMinutes(preset)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      estimatedMinutes === preset
                        ? 'bg-indigo-600 text-white font-bold'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {preset}{language === 'ar' ? 'د' : 'm'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Due Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.dueDateField}</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.dueTimeField}</label>
              <input
                type="time"
                value={dueTime}
                onChange={e => setDueTime(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
              />
            </div>
          </div>

          {/* Subtask Checklist & AI Breakdown Feature */}
          <div className="pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t.microStepsTitle}</span>
              </label>

              <button
                type="button"
                onClick={handleAIBreakdown}
                disabled={!title.trim() || isBreakingDown}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-300 bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-700/60 px-2.5 py-1 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                title={t.aiBreakdownTooltip}
              >
                <Sparkles className={`w-3 h-3 text-amber-300 ${isBreakingDown ? 'animate-spin' : ''}`} />
                <span>{isBreakingDown ? t.breakingDownLoading : `⚡ ${t.btnAiBreakdown}`}</span>
              </button>
            </div>

            {breakdownAdvice && (
              <p className="mb-2 text-xs bg-indigo-950/40 border border-indigo-900/60 p-2 rounded-lg text-indigo-200">
                💡 <span className="font-semibold">{t.coachCueLabel}:</span> {breakdownAdvice}
              </p>
            )}

            {/* List of subtasks */}
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1 rtl:pr-0 rtl:pl-1 mb-2">
              {subtasks.map(st => (
                <div
                  key={st.id}
                  className="flex items-center justify-between gap-2 p-2 bg-slate-800/60 rounded-lg text-xs text-slate-200 border border-slate-700/50"
                >
                  <span className="truncate">{st.title}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    {st.estimatedMinutes && (
                      <span className="text-[10px] text-slate-400">{st.estimatedMinutes}{language === 'ar' ? 'د' : 'm'}</span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtask(st.id)}
                      className="text-slate-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add subtask input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder={t.addSubtaskPlaceholder}
                value={newSubtaskTitle}
                onChange={e => setNewSubtaskTitle(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSubtask();
                  }
                }}
                className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={handleAddSubtask}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">{t.tagsField}</label>
            <div className="flex items-center gap-1.5 flex-wrap mb-2">
              {tags.map(tag => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 text-xs bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded-full"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="text-slate-500 hover:text-rose-400 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder={t.addTagPlaceholder}
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium border border-slate-700 cursor-pointer"
              >
                {t.btnAddTag}
              </button>
            </div>
          </div>

          {/* Footer Submit */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-400 hover:text-slate-200 font-medium cursor-pointer"
            >
              {t.btnCancel}
            </button>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
            >
              {editingTask ? t.btnSaveChanges : t.btnCreateTask}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

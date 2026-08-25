import { Task, ScheduleBlock, UserPreferences, ProductivityStats } from '../types';

const STORAGE_KEYS = {
  TASKS: 'priority_ai_tasks_v1',
  SCHEDULE: 'priority_ai_schedule_v1',
  PREFERENCES: 'priority_ai_prefs_v1',
  STATS: 'priority_ai_stats_v1',
  AI_RATIONALE: 'priority_ai_last_rationale_v1'
};

export const defaultPreferences: UserPreferences = {
  workStartHour: '08:30',
  workEndHour: '17:30',
  peakEnergyTime: 'morning',
  pomodoroWorkMinutes: 25,
  pomodoroBreakMinutes: 5,
  dailyFocusGoalHours: 4,
  lunchStartHour: '12:30',
  lunchDurationMinutes: 45
};

export const initialTasks: Task[] = [
  {
    id: 't-1',
    title: 'Finalize Q3 Strategic Product Roadmap & Milestones',
    description: 'Synthesize user research insights, team bandwidth, and executive priority goals into the final presentation slide deck.',
    category: 'Work',
    priority: 'urgent_important',
    energyLevel: 'high',
    estimatedMinutes: 90,
    actualMinutesSpent: 30,
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    dueTime: '15:00',
    status: 'in_progress',
    subtasks: [
      { id: 'st-1', title: 'Review core feature requests from engineering lead', completed: true, estimatedMinutes: 20 },
      { id: 'st-2', title: 'Draft executive summary slide & timeline', completed: false, estimatedMinutes: 40 },
      { id: 'st-3', title: 'Run async review pass with department head', completed: false, estimatedMinutes: 30 }
    ],
    aiReasoning: 'High-impact business deliverable with an upcoming deadline. Requires deep cognitive focus during morning peak energy.',
    aiPriorityRank: 1,
    tags: ['Strategy', 'Roadmap', 'Exec'],
    createdAt: new Date().toISOString()
  },
  {
    id: 't-2',
    title: 'Fix critical production latency spike in user auth endpoint',
    description: 'Investigate Redis cache miss frequency and optimize database query indexing.',
    category: 'Work',
    priority: 'urgent_important',
    energyLevel: 'high',
    estimatedMinutes: 45,
    actualMinutesSpent: 0,
    dueDate: new Date().toISOString().split('T')[0],
    dueTime: '12:00',
    status: 'todo',
    subtasks: [
      { id: 'st-4', title: 'Check server logs for slow queries', completed: false, estimatedMinutes: 15 },
      { id: 'st-5', title: 'Deploy index patch to staging and benchmark', completed: false, estimatedMinutes: 30 }
    ],
    aiReasoning: 'Critical customer-facing system issue with high urgency.',
    aiPriorityRank: 2,
    tags: ['Engineering', 'Bug', 'Urgent'],
    createdAt: new Date().toISOString()
  },
  {
    id: 't-3',
    title: 'Architect modular design system components for v2 revamp',
    description: 'Establish standard typography scales, button hierarchy, and color tokens for team frontend consistency.',
    category: 'Creative',
    priority: 'important_not_urgent',
    energyLevel: 'high',
    estimatedMinutes: 60,
    actualMinutesSpent: 0,
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    status: 'todo',
    subtasks: [
      { id: 'st-6', title: 'Audit current inconsistent component instances', completed: false, estimatedMinutes: 20 },
      { id: 'st-7', title: 'Define unified token specs in Figma & code', completed: false, estimatedMinutes: 40 }
    ],
    aiReasoning: 'High leverage long-term compounding project. Schedule during uninterrupted deep work slots.',
    aiPriorityRank: 3,
    tags: ['Design', 'Frontend', 'Compound ROI'],
    createdAt: new Date().toISOString()
  },
  {
    id: 't-4',
    title: 'Reply to client feedback on invoice discrepancies',
    description: 'Reconcile billed hours with timesheet and send updated PDF.',
    category: 'Admin',
    priority: 'urgent_not_important',
    energyLevel: 'low',
    estimatedMinutes: 15,
    actualMinutesSpent: 0,
    dueDate: new Date().toISOString().split('T')[0],
    status: 'todo',
    subtasks: [],
    aiReasoning: 'Quick 15-minute administrative win. Batch during afternoon post-lunch dip.',
    aiPriorityRank: 4,
    tags: ['Admin', 'Finance', 'QuickWin'],
    createdAt: new Date().toISOString()
  },
  {
    id: 't-5',
    title: 'Read 2 chapters of "Deep Work" by Cal Newport',
    description: 'Highlight key actionable frameworks on attention management and deliberate practice.',
    category: 'Study',
    priority: 'important_not_urgent',
    energyLevel: 'medium',
    estimatedMinutes: 30,
    actualMinutesSpent: 0,
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    status: 'todo',
    subtasks: [],
    aiReasoning: 'Personal growth and habit cultivation.',
    aiPriorityRank: 5,
    tags: ['Learning', 'Habits'],
    createdAt: new Date().toISOString()
  },
  {
    id: 't-6',
    title: 'Clear email inbox down to zero and archive stale newsletters',
    description: 'Process backlog messages and unsubscribe from low-value marketing lists.',
    category: 'Admin',
    priority: 'urgent_not_important',
    energyLevel: 'low',
    estimatedMinutes: 20,
    actualMinutesSpent: 0,
    status: 'todo',
    subtasks: [],
    aiReasoning: 'Low cognitive load task suitable for end-of-day wrap-up.',
    aiPriorityRank: 6,
    tags: ['InboxZero', 'Admin'],
    createdAt: new Date().toISOString()
  }
];

export const initialScheduleBlocks: ScheduleBlock[] = [
  {
    id: 'sb-1',
    taskId: 't-2',
    title: 'Fix critical latency spike (P1 Bug)',
    startTime: '08:30',
    endTime: '09:15',
    type: 'deep_work',
    completed: false,
    notes: 'Focus on Redis index patch',
    energyLevel: 'high'
  },
  {
    id: 'sb-2',
    taskId: 't-1',
    title: 'Finalize Q3 Strategic Roadmap Deck',
    startTime: '09:30',
    endTime: '11:00',
    type: 'deep_work',
    completed: false,
    notes: 'Executive presentation slides',
    energyLevel: 'high'
  },
  {
    id: 'sb-3',
    title: 'Cognitive Reset & Walking Break',
    startTime: '11:00',
    endTime: '11:15',
    type: 'break',
    completed: false
  },
  {
    id: 'sb-4',
    taskId: 't-3',
    title: 'Design System Revamp Architecture',
    startTime: '11:15',
    endTime: '12:15',
    type: 'deep_work',
    completed: false,
    energyLevel: 'high'
  },
  {
    id: 'sb-5',
    title: 'Lunch & Sunlight Break',
    startTime: '12:30',
    endTime: '13:15',
    type: 'break',
    completed: false
  },
  {
    id: 'sb-6',
    taskId: 't-4',
    title: 'Quick Wins Batching: Invoice & Emails',
    startTime: '13:15',
    endTime: '14:00',
    type: 'quick_win',
    completed: false,
    energyLevel: 'low'
  },
  {
    id: 'sb-7',
    taskId: 't-5',
    title: 'Focus Learning: Deep Work Book Chapters',
    startTime: '16:30',
    endTime: '17:00',
    type: 'personal',
    completed: false,
    energyLevel: 'medium'
  },
  {
    id: 'sb-8',
    title: 'Daily Reflection & Tomorrow Planning',
    startTime: '17:00',
    endTime: '17:30',
    type: 'wrap_up',
    completed: false
  }
];

export const loadStoredTasks = (): Task[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TASKS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load tasks from storage', e);
  }
  return initialTasks;
};

export const saveStoredTasks = (tasks: Task[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks to storage', e);
  }
};

export const loadStoredSchedule = (): ScheduleBlock[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SCHEDULE);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load schedule from storage', e);
  }
  return initialScheduleBlocks;
};

export const saveStoredSchedule = (schedule: ScheduleBlock[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SCHEDULE, JSON.stringify(schedule));
  } catch (e) {
    console.error('Failed to save schedule to storage', e);
  }
};

export const loadStoredPreferences = (): UserPreferences => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load preferences from storage', e);
  }
  return defaultPreferences;
};

export const saveStoredPreferences = (prefs: UserPreferences) => {
  try {
    localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(prefs));
  } catch (e) {
    console.error('Failed to save preferences to storage', e);
  }
};

export const loadStoredStats = (): ProductivityStats => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load stats from storage', e);
  }
  return {
    completedTodayCount: 2,
    totalFocusMinutesToday: 75,
    streakDays: 4,
    quadrantBreakdown: {
      urgent_important: 2,
      important_not_urgent: 2,
      urgent_not_important: 2,
      neither: 0
    }
  };
};

export const saveStoredStats = (stats: ProductivityStats) => {
  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats to storage', e);
  }
};

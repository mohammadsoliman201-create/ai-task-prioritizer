export type PriorityLevel = 'urgent_important' | 'important_not_urgent' | 'urgent_not_important' | 'neither';

export type EnergyLevel = 'high' | 'medium' | 'low';

export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export type TaskCategory = 'Work' | 'Personal' | 'Study' | 'Health' | 'Finance' | 'Creative' | 'Admin' | 'Other';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  estimatedMinutes?: number;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  priority: PriorityLevel;
  energyLevel: EnergyLevel;
  estimatedMinutes: number;
  actualMinutesSpent: number;
  dueDate?: string; // YYYY-MM-DD
  dueTime?: string; // HH:MM
  status: TaskStatus;
  subtasks: Subtask[];
  aiReasoning?: string;
  aiPriorityRank?: number;
  tags: string[];
  createdAt: string;
  completedAt?: string;
}

export type BlockType = 'deep_work' | 'quick_win' | 'meeting' | 'break' | 'admin' | 'wrap_up' | 'personal';

export interface ScheduleBlock {
  id: string;
  taskId?: string;
  title: string;
  startTime: string; // "09:00"
  endTime: string;   // "10:30"
  type: BlockType;
  completed: boolean;
  notes?: string;
  energyLevel?: EnergyLevel;
}

export interface UserPreferences {
  workStartHour: string; // "08:30"
  workEndHour: string;   // "17:30"
  peakEnergyTime: 'morning' | 'midday' | 'afternoon' | 'evening';
  pomodoroWorkMinutes: number; // 25
  pomodoroBreakMinutes: number; // 5
  dailyFocusGoalHours: number; // 4
  lunchStartHour: string; // "12:30"
  lunchDurationMinutes: number; // 45
}

export interface AIPrioritizationResult {
  rationale: string;
  topRecommendations: string[];
  quickWins: string[];
  prioritizedTaskIds: string[];
  burnoutRiskAssessment: {
    riskLevel: 'Low' | 'Moderate' | 'High';
    explanation: string;
    totalPlannedHours: number;
  };
  matrixAssignments?: {
    taskId: string;
    suggestedQuadrant: PriorityLevel;
    reason: string;
  }[];
}

export interface AIScheduleSuggestion {
  scheduleDate: string;
  summary: string;
  energyFlowAdvice: string;
  blocks: {
    taskId?: string;
    title: string;
    startTime: string;
    endTime: string;
    type: BlockType;
    reasoning?: string;
  }[];
}

export interface ProductivityStats {
  completedTodayCount: number;
  totalFocusMinutesToday: number;
  streakDays: number;
  quadrantBreakdown: Record<PriorityLevel, number>;
}

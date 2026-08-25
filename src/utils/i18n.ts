export type Language = 'en' | 'ar';

export interface Translations {
  // Global & Navigation
  appTitle: string;
  appSubtitle: string;
  geminiModelBadge: string;
  tabMatrix: string;
  tabPlanner: string;
  tabFocus: string;
  tabAnalytics: string;

  // Header Actions & Stats
  btnBrainDump: string;
  btnBrainDumpShort: string;
  btnAICoach: string;
  btnAddTask: string;
  btnSettings: string;
  btnInstallApp: string;
  btnInstallAppShort: string;
  btnInstallAppTooltip: string;
  appInstalledBadge: string;
  pwaInstallModalTitle: string;
  pwaInstallModalSubtitle: string;
  pwaFeatureOffline: string;
  pwaFeatureDistractionFree: string;
  pwaFeatureFast: string;
  pwaInstallInstructions: string;
  pwaBtnInstall: string;
  pwaBtnClose: string;
  pwaInstalledMsg: string;
  metricStreak: string;
  metricDoneToday: string;
  metricFocus: string;
  metricLoad: string;
  switchLang: string;
  switchLangCode: string;

  // Eisenhower Matrix
  matrixTitle: string;
  matrixTotalTasks: string;
  matrixSubtitle: string;
  btnRunAIPrioritization: string;
  btnPrioritizing: string;
  aiStrategyHeading: string;
  btnDismiss: string;
  filterLabel: string;
  filterAll: string;
  filterAllEnergy: string;
  filterHighEnergy: string;
  filterMedEnergy: string;
  filterLowEnergy: string;
  searchPlaceholder: string;
  activeCountLabel: string;
  hoursLabel: string;

  // Quadrants
  q1Title: string;
  q1Subtitle: string;
  q1Sub: string;
  q1Badge: string;
  q1Empty: string;

  q2Title: string;
  q2Subtitle: string;
  q2Sub: string;
  q2Badge: string;
  q2Empty: string;

  q3Title: string;
  q3Subtitle: string;
  q3Sub: string;
  q3Badge: string;
  q3Empty: string;

  q4Title: string;
  q4Subtitle: string;
  q4Sub: string;
  q4Badge: string;
  q4Empty: string;

  // Task Card & Meta Badges
  quickWinBadge: string;
  highEnergyBadge: string;
  medEnergyBadge: string;
  lowEnergyBadge: string;
  highLabel: string;
  medLabel: string;
  lowLabel: string;
  startFocusTooltip: string;
  addToScheduleTooltip: string;
  editTaskTooltip: string;
  deleteTaskTooltip: string;
  markCompleteTooltip: string;
  markIncompleteTooltip: string;
  dueLabel: string;
  microStepsLabel: string;
  aiRationaleLabel: string;

  // Categories
  catWork: string;
  catCreative: string;
  catStudy: string;
  catAdmin: string;
  catPersonal: string;
  catHealth: string;
  catFinance: string;
  catOther: string;

  // Daily Planner
  plannerTitle: string;
  plannerSubtitle: string;
  plannerPeakBadge: string;
  peakLabel: string;
  peakMorning: string;
  peakMidday: string;
  peakAfternoon: string;
  peakEvening: string;
  peakNight: string;
  btnAutoSchedule: string;
  btnOptimizingSchedule: string;
  btnAddBlock: string;
  aiScheduleStrategyHeading: string;
  aiEnergyScheduleStrategy: string;
  pacingCueLabel: string;
  totalPlannedFocus: string;
  statTotalPlannedFocus: string;
  targetGoalLabel: string;
  perDayLabel: string;
  statTargetDaily: string;
  blocksCompletedLabel: string;
  donePercentLabel: string;
  statBlocksCompleted: string;
  workWindowLabel: string;
  configuredHoursLabel: string;
  statWorkWindow: string;
  statConfiguredHours: string;
  lunchResetLabel: string;
  protectedRechargeLabel: string;
  statLunchReset: string;
  statProtectedRecharge: string;
  todaysSequenceTitle: string;
  timelineHeading: string;
  noBlocksScheduled: string;
  emptyScheduleMsg: string;
  btnGenerateWithAI: string;
  blockDeepFocus: string;
  blockQuickWin: string;
  blockRecovery: string;
  blockReflection: string;
  blockMeeting: string;
  blockPersonal: string;
  blockTypeDeepWork: string;
  blockTypeQuickWin: string;
  blockTypeBreak: string;
  blockTypeWrapUp: string;
  blockTypeMeeting: string;
  blockTypePersonal: string;
  btnLaunchFocusTimer: string;
  removeBlockTooltip: string;
  btnDelete: string;

  // Add Block Modal
  addCustomBlockModalTitle: string;
  addBlockModalTitle: string;
  blockTitleLabel: string;
  fieldBlockTitle: string;
  blockTitlePlaceholder: string;
  fieldBlockTitlePlaceholder: string;
  startTimeLabel: string;
  fieldStartTime: string;
  endTimeLabel: string;
  fieldEndTime: string;
  blockTypeLabel: string;
  fieldBlockType: string;
  linkToTaskLabel: string;
  fieldLinkTask: string;
  linkTaskNone: string;
  fieldLinkTaskNone: string;
  notesOptionalLabel: string;
  fieldNotes: string;
  notesPlaceholder: string;
  fieldNotesPlaceholder: string;
  btnCancel: string;
  btnSaveBlock: string;

  // Focus Timer
  focusTitle: string;
  focusEngineTitle: string;
  focusModeRecovery: string;
  focusRecoveryMode: string;
  focusModeDeepWork: string;
  focusDeepWorkSession: string;
  focusSubtitle: string;
  focusAudioLabel: string;
  soundMute: string;
  audioMute: string;
  soundPinkNoise: string;
  audioPinkNoise: string;
  soundRain: string;
  audioRain: string;
  soundBinaural: string;
  audioBinaural: string;
  fullscreenEnterTooltip: string;
  distractionFreeTooltip: string;
  fullscreenExitTooltip: string;
  exitFullscreenTooltip: string;
  preset25: string;
  preset25Pomodoro: string;
  preset50: string;
  preset50DeepFlow: string;
  preset90: string;
  preset90Ultradian: string;
  preset5Break: string;
  preset15Break: string;
  preset15LongBreak: string;
  restEyesText: string;
  focusRestEyesPrompt: string;
  focusingOnLabel: string;
  focusingOnPrompt: string;
  deepWorkDefaultLabel: string;
  focusDeepWorkLabel: string;
  btnStartFocusSession: string;
  btnPauseSession: string;
  btnResetTimer: string;
  sessionObjectiveTitle: string;
  sessionObjectiveHeading: string;
  activeContextBadge: string;
  assignedTaskLabel: string;
  noSpecificTaskOption: string;
  noTaskSelectedOption: string;
  timeSpentLabel: string;
  timeEstLabel: string;
  microChecklistLabel: string;
  microActionChecklistHeading: string;
  btnMarkTaskComplete: string;
  noTaskLinkedYet: string;
  noTaskLinkedMsg: string;
  noTaskLinkedSub: string;
  noTaskLinkedSubtext: string;

  // Analytics View
  analyticsTitle: string;
  analyticsSubtitle: string;
  daysStreakActive: string;
  streakActiveBadge: string;
  focusTimeTodayLabel: string;
  cardFocusTimeToday: string;
  goalSuffix: string;
  focusGoalMetDesc: string;
  focusGoalMetSuffix: string;
  tasksCompletedLabel: string;
  cardTasksCompleted: string;
  totalLabel: string;
  totalSuffix: string;
  completionRateLabel: string;
  completionRateSuffix: string;
  activeWorkloadLabel: string;
  cardActiveWorkload: string;
  tasksLabel: string;
  tasksCountSuffix: string;
  pendingBacklogCommitment: string;
  backlogCommitmentDesc: string;
  burnoutRiskLabel: string;
  cardBurnoutRisk: string;
  riskHigh: string;
  riskModerate: string;
  riskOptimal: string;
  cognitiveCapacityQueueDesc: string;
  riskExplanationDesc: string;
  matrixAllocationTitle: string;
  matrixAllocationHeading: string;
  idealGrowthSub: string;
  matrixIdealText: string;
  matrixAllocationDesc: string;
  matrixAdviceDesc: string;
  cognitiveEnergyTitle: string;
  cognitiveEnergyHeading: string;
  cognitiveEnergyDesc: string;
  highEnergyDesc: string;
  highEnergyDeepFocusDesc: string;
  medEnergyDesc: string;
  medEnergySteadyFlowDesc: string;
  lowEnergyDesc: string;
  lowEnergyQuickWinsDesc: string;

  // Task Modal
  createTaskModalTitle: string;
  editTaskModalTitle: string;
  modalCreateTaskTitle: string;
  modalEditTaskTitle: string;
  taskTitleField: string;
  fieldTaskTitle: string;
  taskTitlePlaceholder: string;
  fieldTaskTitlePlaceholder: string;
  detailsField: string;
  fieldDetails: string;
  detailsPlaceholder: string;
  fieldDetailsPlaceholder: string;
  categoryField: string;
  fieldCategory: string;
  eisenhowerMatrixField: string;
  fieldEisenhowerMatrix: string;
  energyDemandField: string;
  fieldEnergyDemand: string;
  energyHigh: string;
  energyMed: string;
  energyLow: string;
  estimatedDurationField: string;
  fieldEstimatedDuration: string;
  dueDateField: string;
  fieldDueDate: string;
  dueTimeField: string;
  fieldDueTime: string;
  microStepsTitle: string;
  subtasksChecklistHeading: string;
  aiBreakdownTooltip: string;
  btnAiBreakdown: string;
  btnAIBreakdown: string;
  breakingDownLoading: string;
  btnBreakingDown: string;
  coachCueLabel: string;
  coachCueHeading: string;
  addSubtaskPlaceholder: string;
  tagsField: string;
  fieldTags: string;
  addTagPlaceholder: string;
  btnAddTag: string;
  btnSaveChanges: string;
  btnSaveTask: string;
  btnCreateTask: string;

  // Quick Capture Modal
  quickCaptureModalTitle: string;
  quickCaptureModalSubtitle: string;
  unstructuredNotesLabel: string;
  rawNotesLabel: string;
  insertSampleDump: string;
  btnInsertSampleDump: string;
  quickCapturePlaceholder: string;
  rawTextareaPlaceholder: string;
  btnAiParse: string;
  btnAIParse: string;
  extractingLoading: string;
  btnParsing: string;
  extractedCountPrefix: string;
  extractedCountSuffix: string;
  aiExtractedHeading: string;
  backToEdit: string;
  btnBackToTextEdit: string;
  discardAndRetype: string;
  btnDiscardAndRetype: string;
  addAllTasksBtn: string;
  btnAddAllTasksToBacklog: string;

  // AI Coach Drawer
  coachDrawerTitle: string;
  aiCoachHeaderTitle: string;
  liveBadge: string;
  aiCoachLiveBadge: string;
  coachDrawerSubtitle: string;
  aiCoachHeaderSubtitle: string;
  coachGreeting: string;
  aiCoachInitialGreeting: string;
  executiveAdviceBadge: string;
  executiveAdviceLabel: string;
  formulatingStrategyLoading: string;
  aiCoachFormulatingMsg: string;
  quickCoachingLabel: string;
  quickInquiriesLabel: string;
  coachPrompt1: string;
  promptOverwhelmed: string;
  coachPrompt2: string;
  prompt30MinFree: string;
  coachPrompt3: string;
  promptAfternoonPacing: string;
  coachPrompt4: string;
  promptQ1Unblock: string;
  coachInputPlaceholder: string;
  askCoachPlaceholder: string;

  // Preferences Modal
  preferencesModalTitle: string;
  prefsModalTitle: string;
  preferencesModalSubtitle: string;
  prefsModalSubtitle: string;
  workDayStart: string;
  fieldWorkDayStart: string;
  workDayEnd: string;
  fieldWorkDayEnd: string;
  peakEnergyWindowLabel: string;
  fieldPeakCognitiveWindow: string;
  peakEnergyWindowDesc: string;
  fieldPeakCognitiveWindowDesc: string;
  morningLabel: string;
  middayLabel: string;
  afternoonLabel: string;
  eveningLabel: string;
  lunchStartLabel: string;
  fieldLunchStart: string;
  lunchDurationLabel: string;
  fieldLunchDuration: string;
  dailyFocusTargetLabel: string;
  fieldDailyFocusTarget: string;
  pomodoroDurationLabel: string;
  fieldPomodoroDuration: string;
  savePreferencesBtn: string;
  btnSavePreferences: string;
}

const enTranslations: Translations = {
  // Global & Navigation
  appTitle: 'AI Task & Time Prioritizer',
  appSubtitle: 'Smart Eisenhower & Deep Work Planner',
  geminiModelBadge: 'Gemini 3.7',
  tabMatrix: 'Priority Matrix',
  tabPlanner: 'Time-Blocked Schedule',
  tabFocus: 'Focus & Flow Timer',
  tabAnalytics: 'Productivity & ROI',

  btnBrainDump: 'AI Brain Dump',
  btnBrainDumpShort: 'Dump',
  btnAICoach: 'AI Coach',
  btnAddTask: 'Add Task',
  btnSettings: 'Schedule & Energy Preferences',
  btnInstallApp: 'Install App',
  btnInstallAppShort: 'Install',
  btnInstallAppTooltip: 'Install PWA for offline access and fullscreen app experience',
  appInstalledBadge: 'Installed',
  pwaInstallModalTitle: 'Install AI Task & Time Prioritizer',
  pwaInstallModalSubtitle: 'Install on your device for instant offline access, standalone window mode, and faster daily focus.',
  pwaFeatureOffline: 'Full offline access for tasks, schedule blocking, and timer',
  pwaFeatureDistractionFree: 'Standalone distraction-free window without browser tabs',
  pwaFeatureFast: 'Instant loading and circadian pace tracking',
  pwaInstallInstructions: 'If your browser does not automatically show the install dialog, tap the browser menu (⋮ or Share) and select "Install App" or "Add to Home Screen".',
  pwaBtnInstall: 'Install Now',
  pwaBtnClose: 'Got it',
  pwaInstalledMsg: 'The app is already installed and running in standalone mode!',
  metricStreak: 'Streak',
  metricDoneToday: 'Done Today',
  metricFocus: 'Focus',
  metricLoad: 'Load:',
  switchLang: 'العربية',
  switchLangCode: 'AR',

  matrixTitle: 'Eisenhower Matrix & AI Prioritization',
  matrixTotalTasks: 'total tasks',
  matrixSubtitle: 'Separate urgency from genuine importance. Let AI evaluate effort, deadlines, and peak energy alignment.',
  btnRunAIPrioritization: 'AI Auto-Prioritize Backlog',
  btnPrioritizing: 'Analyzing Backlog with AI...',
  aiStrategyHeading: 'AI Prioritization Strategy:',
  btnDismiss: 'Dismiss',
  filterLabel: 'Filter:',
  filterAll: 'All Categories',
  filterAllEnergy: 'All Energy Levels',
  filterHighEnergy: 'High Energy Only',
  filterMedEnergy: 'Medium Energy Only',
  filterLowEnergy: 'Low Energy (Quick Win)',
  searchPlaceholder: 'Search tasks or #tags...',
  activeCountLabel: 'active',
  hoursLabel: 'hrs',

  q1Title: 'Do First',
  q1Subtitle: 'Urgent & Important (Crises, Deadlines, Critical)',
  q1Sub: 'Urgent & Important',
  q1Badge: 'Q1 • High Leverage',
  q1Empty: 'No critical urgent tasks pending.',

  q2Title: 'Schedule & Deep Work',
  q2Subtitle: 'Important, Not Urgent (Strategy, Growth, Health)',
  q2Sub: 'Important, Not Urgent',
  q2Badge: 'Q2 • Compounding ROI',
  q2Empty: 'No strategic deep work scheduled.',

  q3Title: 'Delegate & Batch',
  q3Subtitle: 'Urgent, Not Important (Admin, Quick Wins, Requests)',
  q3Sub: 'Urgent, Not Important',
  q3Badge: 'Q3 • Batch & Clear',
  q3Empty: 'No administrative interruptions pending.',

  q4Title: 'Eliminate or Defer',
  q4Subtitle: 'Neither Urgent Nor Important (Low-value distractions)',
  q4Sub: 'Neither Urgent nor Important',
  q4Badge: 'Q4 • Drop or Minimize',
  q4Empty: 'No low-value tasks in queue.',

  quickWinBadge: 'Quick Win',
  highEnergyBadge: 'High Focus',
  medEnergyBadge: 'Medium Flow',
  lowEnergyBadge: 'Low Energy',
  highLabel: 'High',
  medLabel: 'Medium',
  lowLabel: 'Low',
  startFocusTooltip: 'Start Focus Timer with this task',
  addToScheduleTooltip: 'Add to today’s schedule',
  editTaskTooltip: 'Edit Task',
  deleteTaskTooltip: 'Delete Task',
  markCompleteTooltip: 'Mark as completed',
  markIncompleteTooltip: 'Mark as incomplete',
  dueLabel: 'Due:',
  microStepsLabel: 'Micro-Steps',
  aiRationaleLabel: 'AI Strategy & Pacing',

  catWork: 'Work & Projects',
  catCreative: 'Creative & Deep',
  catStudy: 'Learning & Study',
  catAdmin: 'Admin & Operations',
  catPersonal: 'Personal Life',
  catHealth: 'Health & Fitness',
  catFinance: 'Finance & Legal',
  catOther: 'Other Tasks',

  plannerTitle: 'Daily Intelligent Time-Blocking',
  plannerSubtitle: 'Match task cognitive load with your circadian peak energy for unstoppable momentum.',
  plannerPeakBadge: 'Peak Energy Window:',
  peakLabel: 'Peak Window',
  peakMorning: 'Morning (8am - 12pm)',
  peakMidday: 'Midday (11am - 3pm)',
  peakAfternoon: 'Afternoon (1pm - 5pm)',
  peakEvening: 'Evening (5pm - 9pm)',
  peakNight: 'Night (8pm - 12am)',
  btnAutoSchedule: 'AI Auto-Schedule Day',
  btnOptimizingSchedule: 'Synthesizing Circadian Schedule...',
  btnAddBlock: 'Add Custom Block',
  aiScheduleStrategyHeading: 'AI Schedule Flow Strategy:',
  aiEnergyScheduleStrategy: 'AI Circadian Scheduling Insights:',
  pacingCueLabel: 'Pacing Cue',
  totalPlannedFocus: 'Planned Focus',
  statTotalPlannedFocus: 'Planned Focus',
  targetGoalLabel: 'Target',
  perDayLabel: '/day',
  statTargetDaily: 'Target / Day',
  blocksCompletedLabel: 'Blocks Done',
  donePercentLabel: 'completed',
  statBlocksCompleted: 'Blocks Done',
  workWindowLabel: 'Work Window',
  configuredHoursLabel: 'configured',
  statWorkWindow: 'Work Window',
  statConfiguredHours: 'configured',
  lunchResetLabel: 'Lunch & Reset',
  protectedRechargeLabel: 'protected recharge',
  statLunchReset: 'Lunch & Reset',
  statProtectedRecharge: 'protected recharge',
  todaysSequenceTitle: 'Today’s Timeline & Sequence',
  timelineHeading: 'Today’s Timeline & Sequence',
  noBlocksScheduled: 'No schedule blocks planned for today yet.',
  emptyScheduleMsg: 'No schedule blocks generated yet. Click "AI Auto-Schedule Day" or add custom blocks.',
  btnGenerateWithAI: 'Generate With AI',
  blockDeepFocus: 'Deep Focus',
  blockQuickWin: 'Quick Win / Batch',
  blockRecovery: 'Break / Recovery',
  blockReflection: 'Review & Wrap-Up',
  blockMeeting: 'Meeting / Sync',
  blockPersonal: 'Personal',
  blockTypeDeepWork: 'Deep Focus Work',
  blockTypeQuickWin: 'Quick Win / Batch',
  blockTypeBreak: 'Break / Recovery',
  blockTypeWrapUp: 'Review & Wrap-Up',
  blockTypeMeeting: 'Meeting & Sync',
  blockTypePersonal: 'Personal Activity',
  btnLaunchFocusTimer: 'Launch Focus Timer',
  removeBlockTooltip: 'Remove block from schedule',
  btnDelete: 'Delete',

  addCustomBlockModalTitle: 'Add Custom Schedule Block',
  addBlockModalTitle: 'Add Custom Schedule Block',
  blockTitleLabel: 'Block Title / Name',
  fieldBlockTitle: 'Block Title / Name',
  blockTitlePlaceholder: 'e.g., Deep Focus: Financial Model Refactor',
  fieldBlockTitlePlaceholder: 'e.g., Deep Focus: Financial Model Refactor',
  startTimeLabel: 'Start Time',
  fieldStartTime: 'Start Time',
  endTimeLabel: 'End Time',
  fieldEndTime: 'End Time',
  blockTypeLabel: 'Block Type & Category',
  fieldBlockType: 'Block Type & Category',
  linkToTaskLabel: 'Link to Backlog Task (Optional)',
  fieldLinkTask: 'Link to Backlog Task (Optional)',
  linkTaskNone: '-- No Task Linked (Freeform Block) --',
  fieldLinkTaskNone: '-- No Task Linked (Freeform Block) --',
  notesOptionalLabel: 'Notes & Objectives (Optional)',
  fieldNotes: 'Notes & Objectives (Optional)',
  notesPlaceholder: 'Outline key milestones or target deliverables...',
  fieldNotesPlaceholder: 'Outline key milestones or target deliverables...',
  btnCancel: 'Cancel',
  btnSaveBlock: 'Save Schedule Block',

  focusTitle: 'Focus Engine & Pomodoro Flow',
  focusEngineTitle: 'Focus Engine & Pomodoro Flow',
  focusModeRecovery: 'Recovery Mode',
  focusRecoveryMode: 'Recovery Mode',
  focusModeDeepWork: 'Deep Work Session',
  focusDeepWorkSession: 'Deep Work Session',
  focusSubtitle: 'Enter a state of distraction-free deep work with ambient soundscapes and integrated task context.',
  focusAudioLabel: 'Ambient Soundscape:',
  soundMute: 'Off (Mute)',
  audioMute: 'Off (Mute)',
  soundPinkNoise: 'Pink Noise',
  audioPinkNoise: 'Pink Noise',
  soundRain: 'Rain & Thunder',
  audioRain: 'Rain & Thunder',
  soundBinaural: '40Hz Gamma Flow',
  audioBinaural: '40Hz Gamma Flow',
  fullscreenEnterTooltip: 'Distraction-Free Mode',
  distractionFreeTooltip: 'Distraction-Free Mode',
  fullscreenExitTooltip: 'Exit Fullscreen',
  exitFullscreenTooltip: 'Exit Fullscreen',
  preset25: '25m Pomodoro',
  preset25Pomodoro: '25m Pomodoro',
  preset50: '50m Deep Flow',
  preset50DeepFlow: '50m Deep Flow',
  preset90: '90m Ultradian',
  preset90Ultradian: '90m Ultradian',
  preset5Break: '5m Short Break',
  preset15Break: '15m Long Break',
  preset15LongBreak: '15m Long Break',
  restEyesText: 'Rest your eyes, hydrate, and breathe deeply...',
  focusRestEyesPrompt: 'Rest your eyes, hydrate, and breathe deeply...',
  focusingOnLabel: 'Focusing on',
  focusingOnPrompt: 'Focusing on',
  deepWorkDefaultLabel: 'Deep Work Session',
  focusDeepWorkLabel: 'Deep Work Session',
  btnStartFocusSession: 'Start Focus Flow',
  btnPauseSession: 'Pause',
  btnResetTimer: 'Reset',
  sessionObjectiveTitle: 'Active Session Objective & Context',
  sessionObjectiveHeading: 'Active Session Objective & Context',
  activeContextBadge: 'Active Focus Context',
  assignedTaskLabel: 'Assigned Task:',
  noSpecificTaskOption: '-- Freeform Unlinked Focus Session --',
  noTaskSelectedOption: '-- Freeform Unlinked Focus Session --',
  timeSpentLabel: 'Time Logged:',
  timeEstLabel: 'Estimated:',
  microChecklistLabel: 'Micro-Action Checklist:',
  microActionChecklistHeading: 'Micro-Action Checklist:',
  btnMarkTaskComplete: 'Mark Task Fully Completed',
  noTaskLinkedYet: 'No specific task attached to this focus session.',
  noTaskLinkedMsg: 'No specific task attached to this focus session.',
  noTaskLinkedSub: 'Select a task above to track step-by-step progress during your focus sprint.',
  noTaskLinkedSubtext: 'Select a task above to track step-by-step progress during your focus sprint.',

  analyticsTitle: 'Productivity Intelligence & ROI',
  analyticsSubtitle: 'Understand cognitive output, Eisenhower balance, and work capacity to prevent burnout.',
  daysStreakActive: 'Days Streak Active',
  streakActiveBadge: 'Days Streak Active',
  focusTimeTodayLabel: 'Focus Time Today',
  cardFocusTimeToday: 'Focus Time Today',
  goalSuffix: 'goal',
  focusGoalMetDesc: 'of daily focus target achieved',
  focusGoalMetSuffix: 'of daily focus target achieved',
  tasksCompletedLabel: 'Completed Tasks',
  cardTasksCompleted: 'Completed Tasks',
  totalLabel: 'total',
  totalSuffix: 'total',
  completionRateLabel: 'completion rate',
  completionRateSuffix: 'completion rate',
  activeWorkloadLabel: 'Pending Workload',
  cardActiveWorkload: 'Pending Workload',
  tasksLabel: 'tasks',
  tasksCountSuffix: 'tasks',
  pendingBacklogCommitment: 'Estimated backlog time required',
  backlogCommitmentDesc: 'Estimated backlog time required',
  burnoutRiskLabel: 'Workload Velocity Risk',
  cardBurnoutRisk: 'Workload Velocity Risk',
  riskHigh: 'High Overload',
  riskModerate: 'Moderate Load',
  riskOptimal: 'Optimal Pace',
  cognitiveCapacityQueueDesc: 'Calculated from pending task volume and available daily work hours',
  riskExplanationDesc: 'Calculated from pending task volume and available daily work hours',
  matrixAllocationTitle: 'Eisenhower Quadrant Distribution',
  matrixAllocationHeading: 'Eisenhower Quadrant Distribution',
  idealGrowthSub: 'Ideal: >50% in Q2 Deep Work',
  matrixIdealText: 'Ideal: >50% in Q2 Deep Work',
  matrixAllocationDesc: 'High performers protect Q2 time to prevent recurring Q1 fires.',
  matrixAdviceDesc: 'High performers protect Q2 time to prevent recurring Q1 fires.',
  cognitiveEnergyTitle: 'Energy Demand Breakdown',
  cognitiveEnergyHeading: 'Energy Demand Breakdown',
  cognitiveEnergyDesc: 'Align demanding tasks with your circadian energy peaks.',
  highEnergyDesc: 'Demands intense problem-solving or complex creative flow',
  highEnergyDeepFocusDesc: 'Demands intense problem-solving or complex creative flow',
  medEnergyDesc: 'Requires steady concentration and structured execution',
  medEnergySteadyFlowDesc: 'Requires steady concentration and structured execution',
  lowEnergyDesc: 'Low cognitive friction; ideal for low-energy dips',
  lowEnergyQuickWinsDesc: 'Low cognitive friction; ideal for low-energy dips',

  createTaskModalTitle: 'Create New Task',
  editTaskModalTitle: 'Edit Task',
  modalCreateTaskTitle: 'Create New Task',
  modalEditTaskTitle: 'Edit Task',
  taskTitleField: 'Task Title / Action Item',
  fieldTaskTitle: 'Task Title / Action Item',
  taskTitlePlaceholder: 'e.g., Draft Q3 quarterly investor pitch deck',
  fieldTaskTitlePlaceholder: 'e.g., Draft Q3 quarterly investor pitch deck',
  detailsField: 'Details & Scope (Optional)',
  fieldDetails: 'Details & Scope (Optional)',
  detailsPlaceholder: 'Add any background notes, links, or criteria of success...',
  fieldDetailsPlaceholder: 'Add any background notes, links, or criteria of success...',
  categoryField: 'Category',
  fieldCategory: 'Category',
  eisenhowerMatrixField: 'Eisenhower Matrix Placement',
  fieldEisenhowerMatrix: 'Eisenhower Matrix Placement',
  energyDemandField: 'Cognitive Energy Demand',
  fieldEnergyDemand: 'Cognitive Energy Demand',
  energyHigh: 'High (Deep Focus)',
  energyMed: 'Medium (Steady Flow)',
  energyLow: 'Low (Quick Win)',
  estimatedDurationField: 'Estimated Duration',
  fieldEstimatedDuration: 'Estimated Duration',
  dueDateField: 'Due Date',
  fieldDueDate: 'Due Date',
  dueTimeField: 'Due Time',
  fieldDueTime: 'Due Time',
  microStepsTitle: 'Actionable Micro-Steps',
  subtasksChecklistHeading: 'Actionable Micro-Steps',
  aiBreakdownTooltip: 'Let AI break this task down into 3-5 manageable micro-steps',
  btnAiBreakdown: 'AI Task Breakdown',
  btnAIBreakdown: 'AI Task Breakdown',
  breakingDownLoading: 'Analyzing & Deconstructing Task...',
  btnBreakingDown: 'Analyzing & Deconstructing Task...',
  coachCueLabel: 'AI Breakdown Strategy',
  coachCueHeading: 'AI Breakdown Strategy',
  addSubtaskPlaceholder: 'Add a specific subtask and press Enter...',
  tagsField: 'Tags & Labels',
  fieldTags: 'Tags & Labels',
  addTagPlaceholder: 'Add a tag (e.g., #client, #urgent)...',
  btnAddTag: 'Add Tag',
  btnSaveChanges: 'Save Changes',
  btnSaveTask: 'Save Changes',
  btnCreateTask: 'Create Task',

  quickCaptureModalTitle: 'AI Quick Capture & Brain Dump',
  quickCaptureModalSubtitle: 'Type or paste rough notes, to-dos, or voice transcripts. AI will structure and categorize them instantly.',
  unstructuredNotesLabel: 'Raw Unstructured Brain Dump',
  rawNotesLabel: 'Raw Unstructured Brain Dump',
  insertSampleDump: 'Insert sample notes',
  btnInsertSampleDump: 'Insert sample notes',
  quickCapturePlaceholder: 'Paste any unstructured meeting notes, emails, or to-do lists here...',
  rawTextareaPlaceholder: 'Paste any unstructured meeting notes, emails, or to-do lists here...',
  btnAiParse: 'AI Parse & Structure Tasks',
  btnAIParse: 'AI Parse & Structure Tasks',
  extractingLoading: 'Extracting & Prioritizing Tasks with AI...',
  btnParsing: 'Extracting & Prioritizing Tasks with AI...',
  extractedCountPrefix: 'AI successfully extracted',
  extractedCountSuffix: 'tasks from your notes',
  aiExtractedHeading: 'AI Extracted Tasks',
  backToEdit: 'Back to text editor',
  btnBackToTextEdit: 'Back to text editor',
  discardAndRetype: 'Discard & Re-type',
  btnDiscardAndRetype: 'Discard & Re-type',
  addAllTasksBtn: 'Add All Extracted Tasks to Backlog',
  btnAddAllTasksToBacklog: 'Add All Extracted Tasks to Backlog',

  coachDrawerTitle: 'AI Productivity Coach',
  aiCoachHeaderTitle: 'AI Productivity Coach',
  liveBadge: 'Live Advisor',
  aiCoachLiveBadge: 'Live Advisor',
  coachDrawerSubtitle: 'Get tailored cognitive strategies, anti-procrastination cues, and deep work pacing advice.',
  aiCoachHeaderSubtitle: 'Get tailored cognitive strategies, anti-procrastination cues, and deep work pacing advice.',
  coachGreeting: 'Hello! I am your AI Productivity Coach. Ask me how to tackle overwhelm, optimize your peak energy, or unblock stuck tasks.',
  aiCoachInitialGreeting: 'Hello! I am your AI Productivity Coach. Ask me how to tackle overwhelm, optimize your peak energy, or unblock stuck tasks.',
  executiveAdviceBadge: 'AI Strategic Guidance',
  executiveAdviceLabel: 'AI Strategic Guidance',
  formulatingStrategyLoading: 'Formulating strategic recommendation...',
  aiCoachFormulatingMsg: 'Formulating strategic recommendation...',
  quickCoachingLabel: 'Quick Inquiries',
  quickInquiriesLabel: 'Quick Inquiries',
  coachPrompt1: 'I feel overwhelmed with too many tasks. What should I tackle right now?',
  promptOverwhelmed: 'I feel overwhelmed with too many tasks. What should I tackle right now?',
  coachPrompt2: 'I have 30 minutes of free time before my next meeting. What is the best use of this slot?',
  prompt30MinFree: 'I have 30 minutes of free time before my next meeting. What is the best use of this slot?',
  coachPrompt3: 'My energy is dropping this afternoon. How should I pace my remaining work?',
  promptAfternoonPacing: 'My energy is dropping this afternoon. How should I pace my remaining work?',
  coachPrompt4: 'Help me break my resistance to starting my biggest Q1 urgent task.',
  promptQ1Unblock: 'Help me break my resistance to starting my biggest Q1 urgent task.',
  coachInputPlaceholder: 'Ask your AI Coach for advice on prioritization or focus...',
  askCoachPlaceholder: 'Ask your AI Coach for advice on prioritization or focus...',

  preferencesModalTitle: 'Schedule & Energy Preferences',
  prefsModalTitle: 'Schedule & Energy Preferences',
  preferencesModalSubtitle: 'Customize your circadian work hours and cognitive focus goals.',
  prefsModalSubtitle: 'Customize your circadian work hours and cognitive focus goals.',
  workDayStart: 'Workday Start Time',
  fieldWorkDayStart: 'Workday Start Time',
  workDayEnd: 'Workday End Time',
  fieldWorkDayEnd: 'Workday End Time',
  peakEnergyWindowLabel: 'Peak Cognitive Energy Window',
  fieldPeakCognitiveWindow: 'Peak Cognitive Energy Window',
  peakEnergyWindowDesc: 'The AI will schedule your most demanding Q1 and Q2 deep work during this period.',
  fieldPeakCognitiveWindowDesc: 'The AI will schedule your most demanding Q1 and Q2 deep work during this period.',
  morningLabel: 'Morning',
  middayLabel: 'Midday',
  afternoonLabel: 'Afternoon',
  eveningLabel: 'Evening',
  lunchStartLabel: 'Lunch Start Time',
  fieldLunchStart: 'Lunch Start Time',
  lunchDurationLabel: 'Lunch Duration (Minutes)',
  fieldLunchDuration: 'Lunch Duration (Minutes)',
  dailyFocusTargetLabel: 'Daily Deep Focus Goal (Hours)',
  fieldDailyFocusTarget: 'Daily Deep Focus Goal (Hours)',
  pomodoroDurationLabel: 'Default Pomodoro Sprint (Minutes)',
  fieldPomodoroDuration: 'Default Pomodoro Sprint (Minutes)',
  savePreferencesBtn: 'Save Preferences',
  btnSavePreferences: 'Save Preferences'
};

const arTranslations: Translations = {
  // Global & Navigation
  appTitle: 'المُنظِّم الذكي للمهام والوقت',
  appSubtitle: 'مصفوفة أيزنهاور وتخطيط العمل العميق بالذكاء الاصطناعي',
  geminiModelBadge: 'Gemini 3.7',
  tabMatrix: 'مصفوفة الأولويات',
  tabPlanner: 'جدول الكتل الزمنية',
  tabFocus: 'مؤقت التركيز والتدفق',
  tabAnalytics: 'الإنتاجية والتحليلات',

  btnBrainDump: 'التفريغ الذهني الذكي',
  btnBrainDumpShort: 'تفريغ',
  btnAICoach: 'المستشار الذكي',
  btnAddTask: 'إضافة مهمة',
  btnSettings: 'إعدادات الطاقة والجدول',
  btnInstallApp: 'تثبيت التطبيق',
  btnInstallAppShort: 'تثبيت',
  btnInstallAppTooltip: 'تثبيت التطبيق للعمل بدون إنترنت وشاشة كاملة',
  appInstalledBadge: 'مثبّت',
  pwaInstallModalTitle: 'تثبيت تطبيق المنظّم الذكي',
  pwaInstallModalSubtitle: 'ثبّت التطبيق على هاتفك أو حاسوبك للوصول الفوري بدون إنترنت وتجربة شاشة كاملة وسرعة فائقة.',
  pwaFeatureOffline: 'وصول كامل بدون اتصال بالإنترنت لإدارة المصفوفة والجدول والمؤقت',
  pwaFeatureDistractionFree: 'نافذة تطبيق مستقلة بدون أشرطة المتصفح لتجنب المشتتات',
  pwaFeatureFast: 'تشغيل فائق السرعة ومتابعة دقيقة لإيقاع التركيز اليومي',
  pwaInstallInstructions: 'إذا لم يظهر مربع التثبيت تلقائياً، افتح قائمة المتصفح (⋮ أو زر المشاركة في Safari) واختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".',
  pwaBtnInstall: 'تثبيت التطبيق الآن',
  pwaBtnClose: 'حسناً، فهمت',
  pwaInstalledMsg: 'التطبيق مثبت بالفعل ويعمل في وضع التطبيق المستقل!',
  metricStreak: 'أيام متتالية',
  metricDoneToday: 'أُنجز اليوم',
  metricFocus: 'تركيز',
  metricLoad: 'العبء:',
  switchLang: 'English',
  switchLangCode: 'EN',

  matrixTitle: 'مصفوفة أيزنهاور والترتيب الذكي',
  matrixTotalTasks: 'إجمالي المهام',
  matrixSubtitle: 'افصل بين الأمور العاجلة والمهمة حقاً. دع الذكاء الاصطناعي يحلل الجهد والمواعيد وساعات ذروة نشاطك.',
  btnRunAIPrioritization: 'ترتيب الأولويات بالذكاء الاصطناعي',
  btnPrioritizing: 'جارٍ تحليل المهام وترتيبها...',
  aiStrategyHeading: 'استراتيجية الترتيب الذكي:',
  btnDismiss: 'إخفاء',
  filterLabel: 'التصنيف:',
  filterAll: 'جميع الفئات',
  filterAllEnergy: 'جميع مستويات الطاقة',
  filterHighEnergy: 'طاقة عالية فقط',
  filterMedEnergy: 'طاقة متوسطة فقط',
  filterLowEnergy: 'طاقة منخفضة (إنجاز سريع)',
  searchPlaceholder: 'ابحث في المهام أو الوسوم #...',
  activeCountLabel: 'نشطة',
  hoursLabel: 'ساعة',

  q1Title: 'افعل أولاً (عاجل ومهم)',
  q1Subtitle: 'عاجل ومهم (الأزمات، المواعيد النهائية الحاسمة)',
  q1Sub: 'عاجل ومهم',
  q1Badge: 'المربع 1 • تأثير عالي',
  q1Empty: 'لا توجد مهام عاجلة وحرجة معلقة حالياً.',

  q2Title: 'جدولة وعمل عميق (مهم وغير عاجل)',
  q2Subtitle: 'مهم وغير عاجل (التخطيط، التطوير، التعلم، الصحة)',
  q2Sub: 'مهم وغير عاجل',
  q2Badge: 'المربع 2 • عائد مستدام',
  q2Empty: 'لا توجد مهام عمل عميق استراتيجية مجدولة.',

  q3Title: 'تفويض وتجميع (عاجل وغير مهم)',
  q3Subtitle: 'عاجل وغير مهم (مهام روتينية، رسائل، طلبات سريعة)',
  q3Sub: 'عاجل وغير مهم',
  q3Badge: 'المربع 3 • إنجاز مجمّع',
  q3Empty: 'لا توجد مهام إدارية أو مقاطعات معلقة.',

  q4Title: 'حذف أو تأجيل (غير عاجل وغير مهم)',
  q4Subtitle: 'غير عاجل وغير مهم (مشتتات وقليلة القيمة)',
  q4Sub: 'غير عاجل وغير مهم',
  q4Badge: 'المربع 4 • تقليص أو إلغاء',
  q4Empty: 'لا توجد مهام منخفضة القيمة في قائمة الانتظار.',

  quickWinBadge: 'إنجاز سريع',
  highEnergyBadge: 'طاقة عالية',
  medEnergyBadge: 'طاقة متوسطة',
  lowEnergyBadge: 'طاقة منخفضة',
  highLabel: 'عالية',
  medLabel: 'متوسطة',
  lowLabel: 'منخفضة',
  startFocusTooltip: 'بدء جلسة تركيز لهذه المهمة',
  addToScheduleTooltip: 'إضافة إلى جدول اليوم',
  editTaskTooltip: 'تعديل المهمة',
  deleteTaskTooltip: 'حذف المهمة',
  markCompleteTooltip: 'تحديد كمكتملة',
  markIncompleteTooltip: 'تحديد كغير مكتملة',
  dueLabel: 'الموعد:',
  microStepsLabel: 'الخطوات الفرعية',
  aiRationaleLabel: 'توجيه الذكاء الاصطناعي',

  catWork: 'العمل والمشاريع',
  catCreative: 'الإبداع والابتكار',
  catStudy: 'التعلم والدراسة',
  catAdmin: 'الإدارة والعمليات',
  catPersonal: 'الحياة الشخصية',
  catHealth: 'الصحة والرياضة',
  catFinance: 'المالية والقانونية',
  catOther: 'مهام أخرى',

  plannerTitle: 'الجدول اليومي الذكي للكتل الزمنية',
  plannerSubtitle: 'وفّق بين الجهد الذهني المطلوب وساعات ذروة طاقتك الحيوية لتحقيق أقصى إنتاجية دون إرهاق.',
  plannerPeakBadge: 'ساعات ذروة الطاقة:',
  peakLabel: 'ذروة الطاقة',
  peakMorning: 'الصباح (8 ص - 12 م)',
  peakMidday: 'منتصف النهار (11 ص - 3 م)',
  peakAfternoon: 'بعد الظهر (1 م - 5 م)',
  peakEvening: 'المساء (5 م - 9 م)',
  peakNight: 'الليل (8 م - 12 ص)',
  btnAutoSchedule: 'جدولة اليوم بالذكاء الاصطناعي',
  btnOptimizingSchedule: 'جارٍ بناء الجدول وفق طاقتك الحيوية...',
  btnAddBlock: 'إضافة كتلة زمنية مخصصة',
  aiScheduleStrategyHeading: 'استراتيجية الجدول المقترحة:',
  aiEnergyScheduleStrategy: 'إرشادات التوزيع الزمني وفق الطاقة:',
  pacingCueLabel: 'نصيحة الإيقاع',
  totalPlannedFocus: 'التركيز المخطط',
  statTotalPlannedFocus: 'التركيز المخطط',
  targetGoalLabel: 'الهدف',
  perDayLabel: '/يوم',
  statTargetDaily: 'الهدف اليومي',
  blocksCompletedLabel: 'الكتل المنجزة',
  donePercentLabel: 'منجز',
  statBlocksCompleted: 'الكتل المنجزة',
  workWindowLabel: 'ساعات العمل',
  configuredHoursLabel: 'محددة',
  statWorkWindow: 'ساعات العمل',
  statConfiguredHours: 'محددة',
  lunchResetLabel: 'استراحة الغداء',
  protectedRechargeLabel: 'فترة تجديد نشاط',
  statLunchReset: 'استراحة الغداء',
  statProtectedRecharge: 'فترة تجديد نشاط',
  todaysSequenceTitle: 'الجدول الزمني لليوم',
  timelineHeading: 'الجدول الزمني لليوم',
  noBlocksScheduled: 'لم تتم جدولة أي كتل زمنية لهذا اليوم حتى الآن.',
  emptyScheduleMsg: 'لا توجد كتل زمنية حالياً. انقر على "جدولة اليوم بالذكاء الاصطناعي" أو أضف كتلة مخصصة.',
  btnGenerateWithAI: 'توليد بالذكاء الاصطناعي',
  blockDeepFocus: 'تركيز عميق',
  blockQuickWin: 'إنجاز سريع',
  blockRecovery: 'استراحة وتجديد طاقة',
  blockReflection: 'مراجعة وتقييم',
  blockMeeting: 'اجتماع وتنسيق',
  blockPersonal: 'شخصي',
  blockTypeDeepWork: 'جلسة عمل عميق',
  blockTypeQuickWin: 'إنجاز مهام سريعة',
  blockTypeBreak: 'استراحة واستعادة طاقة',
  blockTypeWrapUp: 'مراجعة وخاتمة اليوم',
  blockTypeMeeting: 'اجتماع وتنسيق',
  blockTypePersonal: 'نشاط شخصي',
  btnLaunchFocusTimer: 'تشغيل مؤقت التركيز',
  removeBlockTooltip: 'حذف الكتلة من الجدول',
  btnDelete: 'حذف',

  addCustomBlockModalTitle: 'إضافة كتلة زمنية مخصصة',
  addBlockModalTitle: 'إضافة كتلة زمنية مخصصة',
  blockTitleLabel: 'عنوان الكتلة / النشاط',
  fieldBlockTitle: 'عنوان الكتلة / النشاط',
  blockTitlePlaceholder: 'مثال: تركيز عميق على إعداد التقرير المالي',
  fieldBlockTitlePlaceholder: 'مثال: تركيز عميق على إعداد التقرير المالي',
  startTimeLabel: 'وقت البدء',
  fieldStartTime: 'وقت البدء',
  endTimeLabel: 'وقت الانتهاء',
  fieldEndTime: 'وقت الانتهاء',
  blockTypeLabel: 'نوع الكتلة والتصنيف',
  fieldBlockType: 'نوع الكتلة والتصنيف',
  linkToTaskLabel: 'ربط بمهمة من القائمة (اختياري)',
  fieldLinkTask: 'ربط بمهمة من القائمة (اختياري)',
  linkTaskNone: '-- بدون ربط بمهمة (كتلة حرة) --',
  fieldLinkTaskNone: '-- بدون ربط بمهمة (كتلة حرة) --',
  notesOptionalLabel: 'ملاحظات وأهداف (اختياري)',
  fieldNotes: 'ملاحظات وأهداف (اختياري)',
  notesPlaceholder: 'اكتب الأهداف المحددة أو النتائج المستهدفة...',
  fieldNotesPlaceholder: 'اكتب الأهداف المحددة أو النتائج المستهدفة...',
  btnCancel: 'إلغاء',
  btnSaveBlock: 'حفظ الكتلة الزمنية',

  focusTitle: 'محرك التركيز ومؤقت البومودورو',
  focusEngineTitle: 'محرك التركيز ومؤقت البومودورو',
  focusModeRecovery: 'وضع الاستراحة والتعافي',
  focusRecoveryMode: 'وضع الاستراحة والتعافي',
  focusModeDeepWork: 'جلسة عمل عميق',
  focusDeepWorkSession: 'جلسة عمل عميق',
  focusSubtitle: 'ادخل في حالة تدفق ذهني عميق خالية من المشتتات مع خلفيات صوتية طبيعية ومتابعة مباشرة لخطوات المهمة.',
  focusAudioLabel: 'الخلفية الصوتية المحفزة:',
  soundMute: 'بدون صوت (صامت)',
  audioMute: 'بدون صوت (صامت)',
  soundPinkNoise: 'الضوضاء الوردية (تركيز هادئ)',
  audioPinkNoise: 'الضوضاء الوردية (تركيز هادئ)',
  soundRain: 'صوت المطر والرعد',
  audioRain: 'صوت المطر والرعد',
  soundBinaural: 'موجات غاما 40Hz (تدفق ذهني)',
  audioBinaural: 'موجات غاما 40Hz (تدفق ذهني)',
  fullscreenEnterTooltip: 'وضع ملء الشاشة الخالي من المشتتات',
  distractionFreeTooltip: 'وضع ملء الشاشة الخالي من المشتتات',
  fullscreenExitTooltip: 'الخروج من ملء الشاشة',
  exitFullscreenTooltip: 'الخروج من ملء الشاشة',
  preset25: '25 دقيقة بومودورو',
  preset25Pomodoro: '25 دقيقة بومودورو',
  preset50: '50 دقيقة تدفق عميق',
  preset50DeepFlow: '50 دقيقة تدفق عميق',
  preset90: '90 دقيقة دورة متكاملة',
  preset90Ultradian: '90 دقيقة دورة متكاملة',
  preset5Break: '5 دقائق استراحة قصيرة',
  preset15Break: '15 دقيقة استراحة طويلة',
  preset15LongBreak: '15 دقيقة استراحة طويلة',
  restEyesText: 'أرح عينيك، اشرب ماءً، وتنفس بعمق...',
  focusRestEyesPrompt: 'أرح عينيك، اشرب ماءً، وتنفس بعمق...',
  focusingOnLabel: 'التركيز على',
  focusingOnPrompt: 'التركيز على',
  deepWorkDefaultLabel: 'جلسة عمل عميق',
  focusDeepWorkLabel: 'جلسة عمل عميق',
  btnStartFocusSession: 'بدء جلسة التركيز',
  btnPauseSession: 'إيقاف مؤقت',
  btnResetTimer: 'إعادة ضبط',
  sessionObjectiveTitle: 'هدف وسياق جلسة التركيز',
  sessionObjectiveHeading: 'هدف وسياق جلسة التركيز',
  activeContextBadge: 'سياق التركيز الحالي',
  assignedTaskLabel: 'المهمة المحددة:',
  noSpecificTaskOption: '-- جلسة تركيز عامة بدون ربط --',
  noTaskSelectedOption: '-- جلسة تركيز عامة بدون ربط --',
  timeSpentLabel: 'الوقت المستغرق:',
  timeEstLabel: 'المقدّر:',
  microChecklistLabel: 'قائمة الخطوات الفرعية:',
  microActionChecklistHeading: 'قائمة الخطوات الفرعية:',
  btnMarkTaskComplete: 'تحديد المهمة كمنجزة بالكامل',
  noTaskLinkedYet: 'لم يتم ربط مهمة محددة بجلسة التركيز الحالية.',
  noTaskLinkedMsg: 'لم يتم ربط مهمة محددة بجلسة التركيز الحالية.',
  noTaskLinkedSub: 'اختر مهمة من القائمة أعلاه لمتابعة خطواتها الفرعية أثناء الجلسة.',
  noTaskLinkedSubtext: 'اختر مهمة من القائمة أعلاه لمتابعة خطواتها الفرعية أثناء الجلسة.',

  analyticsTitle: 'تحليلات الإنتاجية والعائد على الوقت',
  analyticsSubtitle: 'افهم سعة طاقتك الذهنية، وتوزيع أولوياتك، وتجنب الاحتراق الوظيفي.',
  daysStreakActive: 'أيام متتالية من الإنجاز',
  streakActiveBadge: 'أيام متتالية من الإنجاز',
  focusTimeTodayLabel: 'وقت التركيز اليوم',
  cardFocusTimeToday: 'وقت التركيز اليوم',
  goalSuffix: 'الهدف',
  focusGoalMetDesc: 'من هدف التركيز اليومي تم تحقيقه',
  focusGoalMetSuffix: 'من هدف التركيز اليومي تم تحقيقه',
  tasksCompletedLabel: 'المهام المكتملة',
  cardTasksCompleted: 'المهام المكتملة',
  totalLabel: 'الإجمالي',
  totalSuffix: 'الإجمالي',
  completionRateLabel: 'نسبة الإنجاز',
  completionRateSuffix: 'نسبة الإنجاز',
  activeWorkloadLabel: 'العبء المعلق',
  cardActiveWorkload: 'العبء المعلق',
  tasksLabel: 'مهام',
  tasksCountSuffix: 'مهام',
  pendingBacklogCommitment: 'الوقت الإجمالي المتوقع لإنجاز المهام المعلقة',
  backlogCommitmentDesc: 'الوقت الإجمالي المتوقع لإنجاز المهام المعلقة',
  burnoutRiskLabel: 'مؤشر خطر تراكم المهام',
  cardBurnoutRisk: 'مؤشر خطر تراكم المهام',
  riskHigh: 'ضغط مرتفع جداً',
  riskModerate: 'عبء معتدل',
  riskOptimal: 'وتيرة مثالية',
  cognitiveCapacityQueueDesc: 'محسوب بناءً على حجم المهام وساعات العمل اليومية المتاحة',
  riskExplanationDesc: 'محسوب بناءً على حجم المهام وساعات العمل اليومية المتاحة',
  matrixAllocationTitle: 'توزيع المهام على مصفوفة أيزنهاور',
  matrixAllocationHeading: 'توزيع المهام على مصفوفة أيزنهاور',
  idealGrowthSub: 'الهدف المثالي: >50% في المربع 2',
  matrixIdealText: 'الهدف المثالي: >50% في المربع 2',
  matrixAllocationDesc: 'أصحاب الأداء العالي يحمون وقت المربع 2 لمنع حدوث أزمات المربع 1 المتكررة.',
  matrixAdviceDesc: 'أصحاب الأداء العالي يحمون وقت المربع 2 لمنع حدوث أزمات المربع 1 المتكررة.',
  cognitiveEnergyTitle: 'توزيع الطاقة الذهنية المطلوبة',
  cognitiveEnergyHeading: 'توزيع الطاقة الذهنية المطلوبة',
  cognitiveEnergyDesc: 'وجّه المهام التي تتطلب تفكيراً معقداً نحو فترات ذروة طاقتك.',
  highEnergyDesc: 'تتطلب تفكيراً عميقاً وحل مشكلات أو تدفقاً إبداعياً مكثفاً',
  highEnergyDeepFocusDesc: 'تتطلب تفكيراً عميقاً وحل مشكلات أو تدفقاً إبداعياً مكثفاً',
  medEnergyDesc: 'تتطلب تركيزاً منتظماً وتنفيذاً منهجياً دون إجهاد فائق',
  medEnergySteadyFlowDesc: 'تتطلب تركيزاً منتظماً وتنفيذاً منهجياً دون إجهاد فائق',
  lowEnergyDesc: 'جهد ذهني خفيف؛ مثالية لفترات انخفاض الطاقة والإنجاز السريع',
  lowEnergyQuickWinsDesc: 'جهد ذهني خفيف؛ مثالية لفترات انخفاض الطاقة والإنجاز السريع',

  createTaskModalTitle: 'إنشاء مهمة جديدة',
  editTaskModalTitle: 'تعديل المهمة',
  modalCreateTaskTitle: 'إنشاء مهمة جديدة',
  modalEditTaskTitle: 'تعديل المهمة',
  taskTitleField: 'عنوان المهمة / الإجراء المطلوب',
  fieldTaskTitle: 'عنوان المهمة / الإجراء المطلوب',
  taskTitlePlaceholder: 'مثال: إعداد العرض التقديمي للمستثمرين في الربع الثالث',
  fieldTaskTitlePlaceholder: 'مثال: إعداد العرض التقديمي للمستثمرين في الربع الثالث',
  detailsField: 'التفاصيل والوصف (اختياري)',
  fieldDetails: 'التفاصيل والوصف (اختياري)',
  detailsPlaceholder: 'أضف أي ملاحظات أو روابط أو معايير نجاح المهمة...',
  fieldDetailsPlaceholder: 'أضف أي ملاحظات أو روابط أو معايير نجاح المهمة...',
  categoryField: 'التصنيف والفئة',
  fieldCategory: 'التصنيف والفئة',
  eisenhowerMatrixField: 'الموضع في مصفوفة أيزنهاور',
  fieldEisenhowerMatrix: 'الموضع في مصفوفة أيزنهاور',
  energyDemandField: 'مستوى الطاقة الذهنية المطلوب',
  fieldEnergyDemand: 'مستوى الطاقة الذهنية المطلوب',
  energyHigh: 'عالية (تركيز عميق)',
  energyMed: 'متوسطة (تدفق مستقر)',
  energyLow: 'منخفضة (إنجاز سريع)',
  estimatedDurationField: 'المدة التقديرية',
  fieldEstimatedDuration: 'المدة التقديرية',
  dueDateField: 'تاريخ الاستحقاق',
  fieldDueDate: 'تاريخ الاستحقاق',
  dueTimeField: 'وقت الاستحقاق',
  fieldDueTime: 'وقت الاستحقاق',
  microStepsTitle: 'الخطوات الفرعية القابلة للتنفيذ',
  subtasksChecklistHeading: 'الخطوات الفرعية القابلة للتنفيذ',
  aiBreakdownTooltip: 'دع الذكاء الاصطناعي يفكك هذه المهمة إلى 3-5 خطوات ميسّرة',
  btnAiBreakdown: 'تفكيك المهمة بالذكاء الاصطناعي',
  btnAIBreakdown: 'تفكيك المهمة بالذكاء الاصطناعي',
  breakingDownLoading: 'جارٍ تحليل المهمة وتفكيكها...',
  btnBreakingDown: 'جارٍ تحليل المهمة وتفكيكها...',
  coachCueLabel: 'نصيحة الذكاء الاصطناعي للتنفيذ',
  coachCueHeading: 'نصيحة الذكاء الاصطناعي للتنفيذ',
  addSubtaskPlaceholder: 'أضف خطوة فرعية محددة واضغط Enter...',
  tagsField: 'الوسوم والتصنيفات',
  fieldTags: 'الوسوم والتصنيفات',
  addTagPlaceholder: 'أضف وسماً (مثال: #عملاء، #عاجل)...',
  btnAddTag: 'إضافة وسم',
  btnSaveChanges: 'حفظ التعديلات',
  btnSaveTask: 'حفظ التعديلات',
  btnCreateTask: 'إنشاء المهمة',

  quickCaptureModalTitle: 'التفريغ الذهني والالتقاط السريع بالذكاء الاصطناعي',
  quickCaptureModalSubtitle: 'اكتب أو الصق ملاحظاتك أو قوائم مهامك العشوائية، وسيقوم الذكاء الاصطناعي بهيكلتها وتصنيفها فوراً.',
  unstructuredNotesLabel: 'النص العشوائي / الملاحظات الأولية',
  rawNotesLabel: 'النص العشوائي / الملاحظات الأولية',
  insertSampleDump: 'إدراج نص تجريبي',
  btnInsertSampleDump: 'إدراج نص تجريبي',
  quickCapturePlaceholder: 'الصق أي ملاحظات اجتماعات، أو رسائل بريد، أو أفكار مبعثرة هنا...',
  rawTextareaPlaceholder: 'الصق أي ملاحظات اجتماعات، أو رسائل بريد، أو أفكار مبعثرة هنا...',
  btnAiParse: 'تحليل وهيكلة المهام بالذكاء الاصطناعي',
  btnAIParse: 'تحليل وهيكلة المهام بالذكاء الاصطناعي',
  extractingLoading: 'جارٍ استخراج المهام وتصنيفها...',
  btnParsing: 'جارٍ استخراج المهام وتصنيفها...',
  extractedCountPrefix: 'استخرج الذكاء الاصطناعي بنجاح',
  extractedCountSuffix: 'مهام من ملاحظاتك',
  aiExtractedHeading: 'المهام المستخرجة بالذكاء الاصطناعي',
  backToEdit: 'العودة لتعديل النص',
  btnBackToTextEdit: 'العودة لتعديل النص',
  discardAndRetype: 'تراجع وإعادة كتابة',
  btnDiscardAndRetype: 'تراجع وإعادة كتابة',
  addAllTasksBtn: 'إضافة جميع المهام المستخرجة إلى القائمة',
  btnAddAllTasksToBacklog: 'إضافة جميع المهام المستخرجة إلى القائمة',

  coachDrawerTitle: 'المستشار الذكي للإنتاجية',
  aiCoachHeaderTitle: 'المستشار الذكي للإنتاجية',
  liveBadge: 'مستشار مباشر',
  aiCoachLiveBadge: 'مستشار مباشر',
  coachDrawerSubtitle: 'احصل على نصائح عملية للتغلب على المماطلة، وتنظيم طاقتك، وتحديد الخطوة التالية.',
  aiCoachHeaderSubtitle: 'احصل على نصائح عملية للتغلب على المماطلة، وتنظيم طاقتك، وتحديد الخطوة التالية.',
  coachGreeting: 'أهلاً بك! أنا مستشارك الذكي للإنتاجية. اسألني عن كيفية التعامل مع كثرة المهام، أو تنظيم وقتك وفق طاقتك، أو تجاوز التردد في بدء أي مهمة.',
  aiCoachInitialGreeting: 'أهلاً بك! أنا مستشارك الذكي للإنتاجية. اسألني عن كيفية التعامل مع كثرة المهام، أو تنظيم وقتك وفق طاقتك، أو تجاوز التردد في بدء أي مهمة.',
  executiveAdviceBadge: 'توجيه استراتيجي من الذكاء الاصطناعي',
  executiveAdviceLabel: 'توجيه استراتيجي من الذكاء الاصطناعي',
  formulatingStrategyLoading: 'جارٍ صياغة التوجيه الاستراتيجي...',
  aiCoachFormulatingMsg: 'جارٍ صياغة التوجيه الاستراتيجي...',
  quickCoachingLabel: 'استفسارات شائعة وسريعة',
  quickInquiriesLabel: 'استفسارات شائعة وسريعة',
  coachPrompt1: 'أشعر بالتشتت وكثرة المهام، من أين أبدأ الآن؟',
  promptOverwhelmed: 'أشعر بالتشتت وكثرة المهام، من أين أبدأ الآن؟',
  coachPrompt2: 'لدي 30 دقيقة شاغرة قبل موعدي القادم، ما أفضل مهمة أنجزها؟',
  prompt30MinFree: 'لدي 30 دقيقة شاغرة قبل موعدي القادم، ما أفضل مهمة أنجزها؟',
  coachPrompt3: 'طاقتي تنخفض في فترة بعد الظهر، كيف أنظم بقية يومي؟',
  promptAfternoonPacing: 'طاقتي تنخفض في فترة بعد الظهر، كيف أنظم بقية يومي؟',
  coachPrompt4: 'ساعدني في التغلب على التردد والبدء في أكبر مهمة عاجلة في المربع 1.',
  promptQ1Unblock: 'ساعدني في التغلب على التردد والبدء في أكبر مهمة عاجلة في المربع 1.',
  coachInputPlaceholder: 'اسأل مستشارك الذكي عن الترتيب أو التركيز أو التغلب على التسويف...',
  askCoachPlaceholder: 'اسأل مستشارك الذكي عن الترتيب أو التركيز أو التغلب على التسويف...',

  preferencesModalTitle: 'إعدادات الجدول والطاقة الحيوية',
  prefsModalTitle: 'إعدادات الجدول والطاقة الحيوية',
  preferencesModalSubtitle: 'خصّص ساعات يومك وفترات ذروة نشاطك الذهني وأهداف التركيز.',
  prefsModalSubtitle: 'خصّص ساعات يومك وفترات ذروة نشاطك الذهني وأهداف التركيز.',
  workDayStart: 'وقت بدء يوم العمل',
  fieldWorkDayStart: 'وقت بدء يوم العمل',
  workDayEnd: 'وقت انتهاء يوم العمل',
  fieldWorkDayEnd: 'وقت انتهاء يوم العمل',
  peakEnergyWindowLabel: 'فترة ذروة الطاقة الذهنية',
  fieldPeakCognitiveWindow: 'فترة ذروة الطاقة الذهنية',
  peakEnergyWindowDesc: 'سيقوم الذكاء الاصطناعي بجدولة أهم مهامك الاستراتيجية خلال هذه الفترة.',
  fieldPeakCognitiveWindowDesc: 'سيقوم الذكاء الاصطناعي بجدولة أهم مهامك الاستراتيجية خلال هذه الفترة.',
  morningLabel: 'الصباح',
  middayLabel: 'منتصف النهار',
  afternoonLabel: 'بعد الظهر',
  eveningLabel: 'المساء',
  lunchStartLabel: 'وقت بدء استراحة الغداء',
  fieldLunchStart: 'وقت بدء استراحة الغداء',
  lunchDurationLabel: 'مدة الاستراحة (بالدقائق)',
  fieldLunchDuration: 'مدة الاستراحة (بالدقائق)',
  dailyFocusTargetLabel: 'الهدف اليومي للتركيز العميق (ساعات)',
  fieldDailyFocusTarget: 'الهدف اليومي للتركيز العميق (ساعات)',
  pomodoroDurationLabel: 'مدة جولة التركيز الافتراضية (بالدقائق)',
  fieldPomodoroDuration: 'مدة جولة التركيز الافتراضية (بالدقائق)',
  savePreferencesBtn: 'حفظ الإعدادات والتفضيلات',
  btnSavePreferences: 'حفظ الإعدادات والتفضيلات'
};

// Safe fallback Proxy: If any key in 'ar' is undefined or empty, it automatically falls back to 'en'
const createSafeTranslationProxy = (dict: Translations, fallback: Translations): Translations => {
  return new Proxy(dict, {
    get(target, prop: string) {
      if (prop in target) {
        const val = (target as any)[prop];
        if (typeof val === 'string' && val.trim().length > 0) {
          return val;
        }
      }
      if (prop in fallback) {
        return (fallback as any)[prop];
      }
      return '';
    }
  });
};

export const translations: Record<Language, Translations> = {
  en: createSafeTranslationProxy(enTranslations, enTranslations),
  ar: createSafeTranslationProxy(arTranslations, enTranslations)
};

export const getStoredLanguage = (): Language => {
  try {
    const saved = localStorage.getItem('ai_prioritizer_lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch (e) {
    // ignore
  }
  return 'en';
};

export const setStoredLanguage = (lang: Language): void => {
  try {
    localStorage.setItem('ai_prioritizer_lang', lang);
  } catch (e) {
    // ignore
  }
};

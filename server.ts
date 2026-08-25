import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize Gemini client helper
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Resilient helper with model fallback cascade & retry for 503 / high demand spikes
const CANDIDATE_MODELS = [
  'gemini-3.6-flash',
  'gemini-3.1-flash-lite',
  'gemini-3.7-flash',
  'gemini-flash-latest',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
];

async function generateWithFallback(
  ai: GoogleGenAI,
  prompt: string,
  schemaConfig?: any
): Promise<string | null> {
  for (const model of CANDIDATE_MODELS) {
    // Retry up to 2 times for transient 503/429/network errors per model
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const config: any = {};
        if (schemaConfig) {
          config.responseMimeType = 'application/json';
          config.responseSchema = schemaConfig;
        }

        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: Object.keys(config).length > 0 ? config : undefined,
        });

        let text = response.text?.trim();
        if (text) {
          // Clean possible markdown JSON wrappers if present
          if (schemaConfig && text.startsWith('```')) {
            text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
          }
          return text;
        }
      } catch (err: any) {
        const isTransient = err?.status === 'UNAVAILABLE' || err?.code === 503 || err?.code === 429 || (err?.message && (err.message.includes('503') || err.message.includes('demand') || err.message.includes('429')));
        if (attempt < 2 && isTransient) {
          // Exponential backoff before retrying same model
          await new Promise(res => setTimeout(res, 400 * attempt));
          continue;
        }
        console.warn(`Model ${model} attempt ${attempt} failed with: ${err?.message || err}.`);
        break; // Move to next fallback candidate
      }
    }
  }
  return null;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', hasGeminiKey: Boolean(process.env.GEMINI_API_KEY) });
});

// Helper fallback generator for Prioritize
function getFallbackPrioritization(tasks: any[], language: string = 'en') {
  const isAr = language === 'ar';
  const sorted = [...tasks].sort((a, b) => {
    const priorityScore: Record<string, number> = {
      urgent_important: 4,
      important_not_urgent: 3,
      urgent_not_important: 2,
      neither: 1,
    };
    const pDiff = (priorityScore[b.priority] || 0) - (priorityScore[a.priority] || 0);
    if (pDiff !== 0) return pDiff;
    return (a.estimatedMinutes || 30) - (b.estimatedMinutes || 30);
  });

  return {
    rationale: isAr
      ? "تم ترتيب أولويات المهام بناءً على تأثير مصفوفة أيزنهاور، وإلحاح المواعيد النهائية، وتحقيق مكاسب سريعة لبناء الزخم."
      : "Tasks prioritized based on Eisenhower quadrant leverage, deadline urgency, and quick-win momentum balancing.",
    topRecommendations: isAr
      ? [
          "ابدأ بالمهام العاجلة وذات التأثير العالي أولاً خلال ساعات ذروة طاقتك الذهنية.",
          "اجمع المهام الإدارية الصغيرة (15 دقيقة) ونفذها دفعة واحدة.",
          "احرص على حماية ما لا يقل عن 90 دقيقة لجلسة تركيز عميق دون مقاطعة."
        ]
      : [
          "Tackle urgent & high-leverage tasks first during your peak energy hours.",
          "Batch small 15-minute administrative items together.",
          "Protect at least 90 minutes for uninterrupted deep work."
        ],
    quickWins: sorted.filter(t => (t.estimatedMinutes || 30) <= 15).slice(0, 3).map(t => t.id),
    prioritizedTaskIds: sorted.map(t => t.id),
    burnoutRiskAssessment: {
      riskLevel: sorted.reduce((acc, t) => acc + (t.estimatedMinutes || 0), 0) > 420 ? 'High' : 'Low',
      explanation: isAr 
        ? 'تم التقييم استناداً إلى إجمالي حجم العمل التقديري المخطط لليوم.'
        : 'Calculated based on total estimated workload for the day.',
      totalPlannedHours: Math.round((sorted.reduce((acc, t) => acc + (t.estimatedMinutes || 0), 0) / 60) * 10) / 10
    },
    matrixAssignments: sorted.map(t => ({
      taskId: t.id,
      suggestedQuadrant: t.priority || 'important_not_urgent',
      reason: isAr ? `تقييم الأهمية والإلحاح لمهمة '${t.title}'.` : `Evaluated importance and urgency for '${t.title}'.`
    }))
  };
}

// Helper fallback generator for Daily Schedule
function getFallbackSchedule(tasks: any[], userPref: any, scheduleDate?: string, language: string = 'en') {
  const isAr = language === 'ar';
  const pendingTasks = (tasks || []).filter((t: any) => t.status !== 'completed');
  return {
    scheduleDate: scheduleDate || (isAr ? 'اليوم' : 'Today'),
    summary: isAr 
      ? "جدول زمني منظم بالكتل مصمم لتحقيق أعلى كفاءة ذهنية وتدفق عمل سلس ومستمر."
      : "Structured time-blocked day tailored for maximum cognitive efficiency and steady flow.",
    energyFlowAdvice: isAr
      ? "ابدأ بالمهام الأكثر تعقيداً عند ذروة النشاط الذهني، ونظم التواصل والمهام الإدارية بعد الغداء."
      : "Front-load complex tasks when alertness peaks, batch communications post-lunch.",
    blocks: [
      {
        title: pendingTasks[0]?.title 
          ? (isAr ? `تركيز عميق: ${pendingTasks[0].title}` : `Deep Work: ${pendingTasks[0].title}`)
          : (isAr ? "التخطيط الصباحي وجلسة التركيز العميق" : "Morning Planning & High-Energy Deep Work"),
        startTime: userPref.workStartHour || "09:00",
        endTime: "10:30",
        type: "deep_work",
        reasoning: isAr ? "فترة ذروة الطاقة الذهنية لأعلى درجات التركيز والإنجاز." : "Peak cognitive capacity slot for maximum focus.",
        taskId: pendingTasks[0]?.id
      },
      {
        title: isAr ? "استراحة قصيرة وترطيب" : "Mindful Break & Hydration",
        startTime: "10:30",
        endTime: "10:45",
        type: "break",
        reasoning: isAr ? "إراحة الدماغ لاستدامة التركيز." : "Rest brain to sustain focus."
      },
      {
        title: pendingTasks[1]?.title 
          ? (isAr ? `تركيز عميق: ${pendingTasks[1].title}` : `Deep Work: ${pendingTasks[1].title}`)
          : (isAr ? "جلسة تنفيذ: تسليم الأولويات الحرجة" : "Execution Block: Priority Deliverables"),
        startTime: "10:45",
        endTime: userPref.lunchStartHour || "12:30",
        type: "deep_work",
        reasoning: isAr ? "إنجاز الأولويات العاجلة الإضافية." : "Complete secondary urgent priorities.",
        taskId: pendingTasks[1]?.id
      },
      {
        title: isAr ? "الغداء وإعادة شحن الطاقة" : "Lunch & Recharge",
        startTime: userPref.lunchStartHour || "12:30",
        endTime: "13:15",
        type: "break",
        reasoning: isAr ? "وجبة متوازنة ومشي خفيف." : "Nutrition and restful walk."
      },
      {
        title: isAr ? "إنجازات سريعة ومهام إدارية" : "Quick Wins & Administrative Batching",
        startTime: "13:15",
        endTime: "14:15",
        type: "quick_win",
        reasoning: isAr ? "فترة هبوط الطاقة بعد الغداء مثالية للمهام الإدارية الروتينية." : "Post-lunch dip is ideal for lower-energy administrative tasks.",
        taskId: pendingTasks[2]?.id
      },
      {
        title: pendingTasks[3]?.title 
          ? (isAr ? `تركيز: ${pendingTasks[3].title}` : `Focus: ${pendingTasks[3].title}`)
          : (isAr ? "عمل عميق بعد الظهر / تقدم استراتيجي" : "Afternoon Deep Work / Strategic Progress"),
        startTime: "14:15",
        endTime: "16:15",
        type: "deep_work",
        reasoning: isAr ? "فترة النشاط الذهني الثانية." : "Second wind focus block.",
        taskId: pendingTasks[3]?.id
      },
      {
        title: isAr ? "مراجعة اليوم والتخطيط للغد" : "Daily Wrap-up & Tomorrow Prep",
        startTime: "16:45",
        endTime: userPref.workEndHour || "17:30",
        type: "wrap_up",
        reasoning: isAr ? "مراجعة ما تم إنجازه وتحديد أهم 3 أولويات للغد." : "Review completions and plan tomorrow's top 3."
      }
    ]
  };
}

// 1. AI Prioritization Endpoint
app.post('/api/ai/prioritize', async (req, res) => {
  try {
    const { tasks, preferences, currentDate, currentTime, language = 'en' } = req.body;
    const isAr = language === 'ar';

    if (!tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return res.status(400).json({ error: 'No tasks provided for prioritization' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json(getFallbackPrioritization(tasks, language));
    }

    const prompt = `
You are an expert productivity coach and executive time strategist.
Analyze the following list of tasks and the user's schedule constraints:

Current Date/Time: ${currentDate || 'Today'} ${currentTime || 'Morning'}
Target Output Language: ${isAr ? 'ARABIC (العربية) - Please write all output explanations, summaries, and recommendations in clear, natural, professional Arabic.' : 'English'}
User Preferences: ${JSON.stringify(preferences || {})}
Tasks:
${JSON.stringify(tasks.map(t => ({
  id: t.id,
  title: t.title,
  description: t.description || '',
  category: t.category,
  currentPriority: t.priority,
  energyLevel: t.energyLevel,
  estimatedMinutes: t.estimatedMinutes,
  dueDate: t.dueDate || 'None',
  dueTime: t.dueTime || 'None',
  status: t.status,
  subtasksCount: t.subtasks ? t.subtasks.length : 0
})), null, 2)}

Provide an intelligent prioritization strategy that:
1. Determines the optimal execution order of tasks (ordered list of task IDs) considering deadlines, high leverage (Important & Urgent / Important & Not Urgent), energy matching, and quick wins to build momentum.
2. Re-evaluates each task's quadrant in the Eisenhower Matrix ('urgent_important', 'important_not_urgent', 'urgent_not_important', 'neither') with an insightful reason.
3. Identifies genuine Quick Wins (< 15 mins) that the user can knock out immediately.
4. Assesses burnout risk based on total workload vs human focus capacity (typically max 4-5 hours of deep focus/day).
5. Provides 3 sharp, actionable executive coaching recommendations for today.
${isAr ? 'CRITICAL: The rationale, topRecommendations, burnoutRiskAssessment.explanation, and matrixAssignments reason fields MUST be written entirely in Arabic (العربية).' : ''}
`;

    const schemaConfig = {
      type: Type.OBJECT,
      properties: {
        rationale: {
          type: Type.STRING,
          description: 'Clear, motivating summary of the prioritization strategy.'
        },
        topRecommendations: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '3 sharp coaching tips for the user today.'
        },
        quickWins: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'IDs of tasks that take <= 15 minutes and give high momentum.'
        },
        prioritizedTaskIds: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Strict ordered list of task IDs from #1 most important to last.'
        },
        burnoutRiskAssessment: {
          type: Type.OBJECT,
          properties: {
            riskLevel: { type: Type.STRING, enum: ['Low', 'Moderate', 'High'] },
            explanation: { type: Type.STRING },
            totalPlannedHours: { type: Type.NUMBER }
          },
          required: ['riskLevel', 'explanation', 'totalPlannedHours']
        },
        matrixAssignments: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              taskId: { type: Type.STRING },
              suggestedQuadrant: {
                type: Type.STRING,
                enum: ['urgent_important', 'important_not_urgent', 'urgent_not_important', 'neither']
              },
              reason: { type: Type.STRING }
            },
            required: ['taskId', 'suggestedQuadrant', 'reason']
          }
        }
      },
      required: ['rationale', 'topRecommendations', 'quickWins', 'prioritizedTaskIds', 'burnoutRiskAssessment', 'matrixAssignments']
    };

    const text = await generateWithFallback(ai, prompt, schemaConfig);
    if (text) {
      try {
        const parsed = JSON.parse(text);
        return res.json(parsed);
      } catch (parseErr) {
        console.warn('Failed to parse AI prioritization response:', parseErr);
      }
    }

    // Graceful fallback if AI is busy or schema parse failed
    res.json(getFallbackPrioritization(tasks, language));
  } catch (error: any) {
    console.error('Error in /api/ai/prioritize:', error);
    res.json(getFallbackPrioritization(req.body?.tasks || [], req.body?.language || 'en'));
  }
});

// 2. AI Schedule Generation Endpoint
app.post('/api/ai/generate-schedule', async (req, res) => {
  try {
    const { tasks, preferences, scheduleDate, existingBlocks, language = 'en' } = req.body;
    const isAr = language === 'ar';

    const defaultPref = {
      workStartHour: '09:00',
      workEndHour: '17:30',
      peakEnergyTime: 'morning',
      lunchStartHour: '12:30',
      lunchDurationMinutes: 45,
      pomodoroWorkMinutes: 25,
      pomodoroBreakMinutes: 5,
    };
    const userPref = { ...defaultPref, ...(preferences || {}) };

    const ai = getGeminiClient();
    if (!ai) {
      return res.json(getFallbackSchedule(tasks, userPref, scheduleDate, language));
    }

    const prompt = `
You are a master time architect and scheduling assistant.
Create an optimal, realistic, time-blocked daily schedule for: ${scheduleDate || 'Today'}.
Target Output Language: ${isAr ? 'ARABIC (العربية) - Please write summary, energyFlowAdvice, block titles, and reasoning in natural Arabic.' : 'English'}

User Work Hours & Preferences:
- Work Start: ${userPref.workStartHour}
- Work End: ${userPref.workEndHour}
- Peak Energy Period: ${userPref.peakEnergyTime}
- Lunch: ${userPref.lunchStartHour} for ${userPref.lunchDurationMinutes} mins

Available Pending Tasks:
${JSON.stringify((tasks || []).filter((t: any) => t.status !== 'completed').map((t: any) => ({
  id: t.id,
  title: t.title,
  priority: t.priority,
  energyLevel: t.energyLevel,
  estimatedMinutes: t.estimatedMinutes,
  category: t.category,
  dueDate: t.dueDate
})), null, 2)}

Existing Fixed Calendar Blocks (if any):
${JSON.stringify(existingBlocks || [], null, 2)}

Rules for Schedule Construction:
1. Schedule between ${userPref.workStartHour} and ${userPref.workEndHour}.
2. Match High Energy tasks to the user's ${userPref.peakEnergyTime} peak focus window.
3. Include realistic 10-15m cognitive recovery breaks between intense 60-90m deep work sessions.
4. Include Lunch around ${userPref.lunchStartHour}.
5. Batch 'quick_win' and 'admin' items in low energy slots (e.g. early afternoon).
6. End with a 15-20 min 'wrap_up' block to reflect and close open loops.
7. Assign specific taskId to blocks whenever scheduling one of the provided pending tasks.
${isAr ? 'CRITICAL: Write summary, energyFlowAdvice, and block title/reasoning in Arabic.' : ''}
`;

    const schemaConfig = {
      type: Type.OBJECT,
      properties: {
        scheduleDate: { type: Type.STRING },
        summary: { type: Type.STRING, description: 'Overview of the strategy for this schedule' },
        energyFlowAdvice: { type: Type.STRING, description: 'Advice on pacing and energy rhythm' },
        blocks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              taskId: { type: Type.STRING, description: 'ID of the task if linked, else omit' },
              title: { type: Type.STRING },
              startTime: { type: Type.STRING, description: 'HH:MM format, 24-hr e.g. 09:00' },
              endTime: { type: Type.STRING, description: 'HH:MM format, 24-hr e.g. 10:30' },
              type: {
                type: Type.STRING,
                enum: ['deep_work', 'quick_win', 'meeting', 'break', 'admin', 'wrap_up', 'personal']
              },
              reasoning: { type: Type.STRING }
            },
            required: ['title', 'startTime', 'endTime', 'type']
          }
        }
      },
      required: ['scheduleDate', 'summary', 'energyFlowAdvice', 'blocks']
    };

    const text = await generateWithFallback(ai, prompt, schemaConfig);
    if (text) {
      try {
        const parsed = JSON.parse(text);
        return res.json(parsed);
      } catch (parseErr) {
        console.warn('Failed to parse AI schedule response:', parseErr);
      }
    }

    res.json(getFallbackSchedule(tasks, userPref, scheduleDate, language));
  } catch (error: any) {
    console.error('Error in /api/ai/generate-schedule:', error);
    res.json(getFallbackSchedule(req.body?.tasks || [], req.body?.preferences || {}, req.body?.scheduleDate, req.body?.language || 'en'));
  }
});

// 3. AI Task Breakdown Endpoint
app.post('/api/ai/breakdown-task', async (req, res) => {
  const { taskTitle, taskDescription, estimatedTotalMinutes, language = 'en' } = req.body;
  const isAr = language === 'ar';

  const fallbackBreakdown = {
    subtasks: isAr ? [
      { title: `توضيح المعايير والمخرجات الأساسية لـ "${taskTitle || 'المهمة'}"`, estimatedMinutes: 10 },
      { title: `جمع المصادر والسياق والملفات المطلوبة`, estimatedMinutes: 15 },
      { title: `البدء في المسودة الأولى / التنفيذ الجوهري`, estimatedMinutes: Math.max(20, Math.round((estimatedTotalMinutes || 45) * 0.5)) },
      { title: `مراجعة وتدقيق الجودة والتحسين`, estimatedMinutes: 15 },
      { title: `الاعتماد النهائي وتأكيد الإنجاز`, estimatedMinutes: 5 }
    ] : [
      { title: `Clarify core criteria and deliverables for ${taskTitle || 'task'}`, estimatedMinutes: 10 },
      { title: `Gather key resources, context, and dependencies`, estimatedMinutes: 15 },
      { title: `Draft initial pass / core implementation`, estimatedMinutes: Math.max(20, Math.round((estimatedTotalMinutes || 45) * 0.5)) },
      { title: `Review, refine, and quality check`, estimatedMinutes: 15 },
      { title: `Finalize and log completion`, estimatedMinutes: 5 }
    ],
    advice: isAr
      ? "ابدأ بأبسط خطوة لا تتجاوز 5 دقائق لكسر حاجز التردد وبدء التدفق فوراً."
      : "Start with the smallest 5-minute activation step to immediately overcome resistance."
  };

  try {
    if (!taskTitle) {
      return res.status(400).json({ error: 'Task title is required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json(fallbackBreakdown);
    }

    const prompt = `
You are an expert productivity coach specializing in overcoming procrastination and task inertia.
Break down this complex or daunting task into 3 to 6 atomic, actionable micro-steps (10-30 minutes each):
Target Output Language: ${isAr ? 'ARABIC (العربية)' : 'English'}

Task Title: "${taskTitle}"
Details: "${taskDescription || 'None provided'}"
Total Target Duration: ${estimatedTotalMinutes || 60} minutes

Guidelines:
- Step 1 MUST be a very low-friction "activation step" (e.g. open the doc and write 3 bullet points, or list 3 items).
- Each subtask must start with a crisp action verb (e.g. صياغة, مراجعة, تجميع, إعداد or Draft, Outline, Review).
- Provide estimated minutes for each subtask so the sum roughly matches the scope.
${isAr ? 'CRITICAL: Output all subtask titles and advice strictly in Arabic.' : ''}
`;

    const schemaConfig = {
      type: Type.OBJECT,
      properties: {
        subtasks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              estimatedMinutes: { type: Type.INTEGER }
            },
            required: ['title', 'estimatedMinutes']
          }
        },
        advice: {
          type: Type.STRING,
          description: 'Quick mental cue or tip for getting started.'
        }
      },
      required: ['subtasks', 'advice']
    };

    const text = await generateWithFallback(ai, prompt, schemaConfig);
    if (text) {
      try {
        const parsed = JSON.parse(text);
        return res.json(parsed);
      } catch (parseErr) {
        console.warn('Failed to parse AI breakdown response:', parseErr);
      }
    }

    res.json(fallbackBreakdown);
  } catch (error: any) {
    console.error('Error in /api/ai/breakdown-task:', error);
    res.json(fallbackBreakdown);
  }
});

// 4. AI Quick Capture Brain-Dump Parser
app.post('/api/ai/quick-capture', async (req, res) => {
  const { rawText, language = 'en' } = req.body;
  const isAr = language === 'ar';

  const parseFallback = () => {
    const lines = (rawText || '').split('\n').map((l: string) => l.trim()).filter(Boolean);
    return {
      tasks: lines.map((line: string) => ({
        title: line.replace(/^[-*•\d.]+\s*/, ''),
        category: isAr ? 'العمل' : 'Work',
        priority: 'important_not_urgent',
        energyLevel: 'medium',
        estimatedMinutes: 30,
        tags: isAr ? ['تم_استخراجه'] : ['captured'],
        subtasks: []
      }))
    };
  };

  try {
    if (!rawText || !rawText.trim()) {
      return res.status(400).json({ error: 'Raw text is required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json(parseFallback());
    }

    const prompt = `
You are an intelligent task parser and organizer.
Parse the following unstructured brain-dump into one or more structured task items:
Target Output Language: ${isAr ? 'ARABIC (العربية) - Ensure titles, descriptions, and tags are in Arabic.' : 'English'}

Text:
"""
${rawText}
"""

For each distinct task identified:
1. Extract a clear, actionable title.
2. Extract any notes/description.
3. Categorize into one of these exact English category names: 'Work', 'Personal', 'Study', 'Health', 'Finance', 'Creative', 'Admin', or 'Other'.
4. Estimate realistic duration in minutes (e.g., 15, 30, 45, 60, 90).
5. Infer Eisenhower priority quadrant:
   - 'urgent_important' (Do First / Crisis / Hard Deadlines)
   - 'important_not_urgent' (Schedule / Deep Work / High ROI)
   - 'urgent_not_important' (Delegate / Quick interruptions / Rapid admin)
   - 'neither' (Eliminate / Low value)
6. Infer required energy level: 'high', 'medium', or 'low'.
7. Extract tags (e.g. ['email', 'finance', 'client', 'health'] or in Arabic ['مراسلات', 'مالية']).
8. If due date is mentioned (e.g. "by tomorrow", "Friday 3pm"), format as YYYY-MM-DD and HH:MM if detectable.
`;

    const schemaConfig = {
      type: Type.OBJECT,
      properties: {
        tasks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              category: {
                type: Type.STRING,
                enum: ['Work', 'Personal', 'Study', 'Health', 'Finance', 'Creative', 'Admin', 'Other']
              },
              priority: {
                type: Type.STRING,
                enum: ['urgent_important', 'important_not_urgent', 'urgent_not_important', 'neither']
              },
              energyLevel: {
                type: Type.STRING,
                enum: ['high', 'medium', 'low']
              },
              estimatedMinutes: { type: Type.INTEGER },
              dueDate: { type: Type.STRING, description: 'Optional YYYY-MM-DD' },
              dueTime: { type: Type.STRING, description: 'Optional HH:MM' },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['title', 'category', 'priority', 'energyLevel', 'estimatedMinutes', 'tags']
          }
        }
      },
      required: ['tasks']
    };

    const text = await generateWithFallback(ai, prompt, schemaConfig);
    if (text) {
      try {
        const parsed = JSON.parse(text);
        return res.json(parsed);
      } catch (parseErr) {
        console.warn('Failed to parse AI quick-capture response:', parseErr);
      }
    }

    res.json(parseFallback());
  } catch (error: any) {
    console.error('Error in /api/ai/quick-capture:', error);
    res.json(parseFallback());
  }
});

// 5. AI Productivity Coach Chat / Guidance Endpoint
app.post('/api/ai/coach', async (req, res) => {
  const { question, currentTasks, completedToday, currentEnergy, currentTime, language = 'en' } = req.body;
  const isAr = language === 'ar';

  const fallbackAdvice = {
    advice: isAr
      ? `🎯 **توجيه استراتيجي سريع**:
1. **حدّد عنق الزجاجة**: اختر المهمة الواحدة الأكثر إثارة للتردد والمقاومة الذهنية لديك الآن.
2. **قاعدة الـ 5 دقائق**: التزم بالعمل عليها لمدة 5 دقائق فقط مع كتم جميع الإشعارات. الإنجاز الفعلي هو الذي يولد الحماس وليس العكس.
3. **احمِ طاقتك الذهنية**: خذ استراحة قصيرة لتمديد العضلات وشرب الماء كل 50 دقيقة للحفاظ على صفاء الذهن والإنتاجية.`
      : `🎯 **Quick Strategic Pivot**:
1. **Identify the Bottleneck**: Pick your single highest-friction task causing mental resistance.
2. **The 5-Minute Rule**: Commit to doing just 5 minutes of work on it right now with all notifications silenced. Action produces momentum, not the other way around.
3. **Protect Your Energy**: Remember to take a 5-minute stretch or hydration break every 50 minutes to maintain sharp cognitive output.`
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json(fallbackAdvice);
    }

    const prompt = `
You are a warm, pragmatic, world-class executive productivity coach (combining methods from Getting Things Done, Eisenhower Matrix, Time Blocking, and Behavioral Science).
Target Output Language: ${isAr ? 'ARABIC (العربية) - Respond entirely in natural, inspiring, highly practical Arabic.' : 'English'}

Context:
- Current Time: ${currentTime || 'Now'}
- User Energy Level: ${currentEnergy || 'medium'}
- Tasks in backlog: ${currentTasks?.length || 0} tasks (${(currentTasks || []).filter((t: any) => t.priority === 'urgent_important').length} urgent & important)
- Completed today: ${completedToday || 0} tasks
- User Question / Situation: "${question || 'What should I focus on next to make the biggest impact today?'}"

Provide concise (2-3 punchy paragraphs or bullet points), highly actionable, compassionate yet rigorous guidance. Give them a clear 1st step to take in the next 2 minutes.
`;

    const text = await generateWithFallback(ai, prompt);
    if (text) {
      return res.json({ advice: text });
    }

    res.json(fallbackAdvice);
  } catch (error: any) {
    console.error('Error in /api/ai/coach:', error);
    res.json(fallbackAdvice);
  }
});

// Vite middleware in development / static serve in production
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // When bundled to dist/server.cjs or executed in root, ensure dist folder is properly resolved
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Task & Time Prioritizer server running on http://0.0.0.0:${PORT} (NODE_ENV=${process.env.NODE_ENV || 'development'})`);
  });

  // Handle process termination signals gracefully in container environments
  process.on('SIGTERM', () => {
    console.log('SIGTERM signal received. Closing HTTP server gracefully...');
    server.close(() => {
      console.log('HTTP server closed.');
      process.exit(0);
    });
  });

  process.on('SIGINT', () => {
    console.log('SIGINT signal received. Closing HTTP server gracefully...');
    server.close(() => {
      console.log('HTTP server closed.');
      process.exit(0);
    });
  });
}

startServer();

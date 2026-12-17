import { StudySession } from '../types/study';
import { daysAgoDateString } from './studyLogic';

const SESSIONS_KEY = 'studysprint_sessions_v2';
const GOAL_KEY = 'studysprint_weekly_goal_v2';

export const DEFAULT_WEEKLY_GOAL_HOURS = 10;

/**
 * Fictional sample sessions anchored to today so the dashboard, chart,
 * and both smart alerts work immediately on first load (no login needed).
 * Last 7 days total = 45 + 45 + 45 + 45 = 180 min (3 hrs) out of 10 hrs -> 7 hrs short.
 * Science was last studied 3 days ago with confidence 2 -> triggers revision + weakest subject alert.
 */
export function createSampleSessions(): StudySession[] {
  const baseTime = Date.now() - 10_000;
  return [
    {
      id: 'sample-1',
      date: daysAgoDateString(0),
      subject: 'Maths – Algebra',
      minutes: 45,
      confidence: 3,
      createdAt: baseTime + 4000,
    },
    {
      id: 'sample-2',
      date: daysAgoDateString(1),
      subject: 'English',
      minutes: 45,
      confidence: 4,
      createdAt: baseTime + 3000,
    },
    {
      id: 'sample-3',
      date: daysAgoDateString(2),
      subject: 'History',
      minutes: 45,
      confidence: 4,
      createdAt: baseTime + 2000,
    },
    {
      id: 'sample-4',
      date: daysAgoDateString(3),
      subject: 'Science',
      minutes: 45,
      confidence: 2,
      createdAt: baseTime + 1000,
    },
  ];
}

export function loadSessions(): StudySession[] {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    if (!raw) {
      const sample = createSampleSessions();
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(sample));
      return sample;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StudySession =>
        item &&
        typeof item.id === 'string' &&
        typeof item.date === 'string' &&
        typeof item.subject === 'string' &&
        typeof item.minutes === 'number' &&
        typeof item.confidence === 'number'
    );
  } catch {
    return createSampleSessions();
  }
}

export function saveSessions(sessions: StudySession[]): void {
  try {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadWeeklyGoal(): number {
  try {
    const raw = localStorage.getItem(GOAL_KEY);
    if (!raw) return DEFAULT_WEEKLY_GOAL_HOURS;
    const val = Number(raw);
    return Number.isFinite(val) && val > 0 ? val : DEFAULT_WEEKLY_GOAL_HOURS;
  } catch {
    return DEFAULT_WEEKLY_GOAL_HOURS;
  }
}

export function saveWeeklyGoal(hours: number): void {
  try {
    localStorage.setItem(GOAL_KEY, String(hours));
  } catch {
    // Ignore storage quota errors
  }
}

const THEME_KEY = 'studysprint_theme_v2';

export type ThemeMode = 'dark' | 'light';

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage quota errors
  }
}

import { StudySession } from '../types/study.ts';
import { sanitizeSessionsList } from './studentProgressSanitizer.ts';

const SESSIONS_KEY = 'studysprint_sessions_v2';
const GOAL_KEY = 'studysprint_weekly_goal_v2';

export const DEFAULT_WEEKLY_GOAL_HOURS = 10;

export function loadSessions(): StudySession[] {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    const { sessions, changed } = sanitizeSessionsList(parsed);
    if (changed) {
      saveSessions(sessions);
    }
    return sessions;
  } catch {
    return [];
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

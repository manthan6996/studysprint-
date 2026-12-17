import { SscStudentProgress, StudentDailyGoal, UpcomingExamItem } from '../types/ssc';
import { daysAgoDateString } from './studyLogic';

const SSC_PROGRESS_KEY = 'studysprint_ssc_progress_v1';

function offsetFutureDate(daysAhead: number): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + daysAhead);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createInitialStudentProgress(): SscStudentProgress {
  return {
    completedChapterIds: ['m1-1', 's1-1', 'eng-1'],
    completedVideoIds: [],
    recentVideoIds: [],
    favoriteVideoIds: [],
    videoLastPosition: {},
    dailyGoals: [
      {
        id: 'dg-1',
        title: 'Revise Science 1 — Gravitation & Kepler’s Laws',
        subjectId: 'science-1',
        done: false,
      },
      {
        id: 'dg-2',
        title: 'Solve 5 Quadratic Equations using formula method',
        subjectId: 'maths-1',
        done: true,
      },
      {
        id: 'dg-3',
        title: 'Complete today’s 4-question SSC Daily Quiz',
        done: false,
      },
    ],
    upcomingExams: [
      {
        id: 'ex-1',
        title: 'Unit Test — Algebra & Geometry',
        subjectName: 'Mathematics Part 1 & 2',
        date: offsetFutureDate(6),
      },
      {
        id: 'ex-2',
        title: 'Prelim Revision — Science & Tech',
        subjectName: 'Science Part 1 & 2',
        date: offsetFutureDate(14),
      },
    ],
    testAttempts: [],
  };
}

export function loadStudentProgress(): SscStudentProgress {
  try {
    const raw = localStorage.getItem(SSC_PROGRESS_KEY);
    if (!raw) {
      const initial = createInitialStudentProgress();
      localStorage.setItem(SSC_PROGRESS_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<SscStudentProgress>;
    const fallback = createInitialStudentProgress();
    return {
      completedChapterIds: Array.isArray(parsed.completedChapterIds)
        ? parsed.completedChapterIds
        : fallback.completedChapterIds,
      completedVideoIds: Array.isArray(parsed.completedVideoIds)
        ? parsed.completedVideoIds
        : [],
      recentVideoIds: Array.isArray(parsed.recentVideoIds) ? parsed.recentVideoIds : [],
      favoriteVideoIds: Array.isArray(parsed.favoriteVideoIds) ? parsed.favoriteVideoIds : [],
      videoLastPosition:
        parsed.videoLastPosition && typeof parsed.videoLastPosition === 'object'
          ? parsed.videoLastPosition
          : {},
      dailyGoals: Array.isArray(parsed.dailyGoals) ? parsed.dailyGoals : fallback.dailyGoals,
      upcomingExams: Array.isArray(parsed.upcomingExams)
        ? parsed.upcomingExams
        : fallback.upcomingExams,
      testAttempts: Array.isArray(parsed.testAttempts) ? parsed.testAttempts : [],
    };
  } catch {
    return createInitialStudentProgress();
  }
}

export function saveStudentProgress(progress: SscStudentProgress): void {
  try {
    localStorage.setItem(SSC_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function daysUntilExam(examDate: string): number {
  const [y, m, d] = examDate.split('-').map(Number);
  if (!y || !m || !d) return 0;
  const target = new Date(y, m - 1, d);
  target.setHours(0, 0, 0, 0);
  const todayStr = daysAgoDateString(0);
  const [ty, tm, td] = todayStr.split('-').map(Number);
  const today = new Date(ty, tm - 1, td);
  today.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

export type { StudentDailyGoal, UpcomingExamItem };

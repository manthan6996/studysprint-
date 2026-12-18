import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  BookCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flame,
  GraduationCap,
  HelpCircle,
  Info,
  Layers,
  Pencil,
  Play,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DashboardMetrics, SmartAlert, StudySession } from '../types/study';
import type { StudentStatsSummary } from '../types/ssc';
import { ThemeMode } from '../utils/storage';
import {
  CONFIDENCE_LABELS,
  formatDuration,
  formatHours,
  formatHoursMinutes,
} from '../utils/studyLogic';
import {
  AnimatedCounter,
  AnimatedProgressBar,
  EASE_PREMIUM,
} from './MotionPrimitives';
import { MiniTutorialButton } from './MiniTutorialButton';
import { SampleDashboardShowcase } from './SampleDashboardShowcase';

export interface LiveStudentStats {
  studyTimeHours: number;
  totalStudyMinutes: number;
  totalScore: number;
  totalPossibleScore: number;
  completedChapters: number;
  totalChapters: number;
  learningProgressPct: number;
  quizzesCompleted: number;
  examsAttempted: number;
  averageMarksPct: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  totalIncorrectAnswers: number;
  totalXp: number;
  levelNumber: number;
  levelName: string;
  levelProgressPct: number;
  achievementsUnlocked: number;
  totalAchievementsAvailable: number;
}

interface DashboardSectionProps {
  sessions: StudySession[];
  metrics: DashboardMetrics;
  alerts: SmartAlert[];
  liveStats: LiveStudentStats;
  serverStats?: StudentStatsSummary;
  theme: ThemeMode;
  onOpenChallenges?: () => void;
  onOpenAnalytics?: () => void;
  onOpenSubjects?: () => void;
  onOpenTests?: () => void;
  onUpdateGoal: (newGoalHours: number) => void;
  onStartFullTour: (startIndex?: number) => void;
  onStartMiniTour: () => void;
  pausedTourStep?: number;
}

const BAR_COLORS = [
  '#2563EB',
  '#7C3AED',
  '#0EA5E9',
  '#4F46E5',
  '#0284C7',
  '#8B5CF6',
];

export function DashboardSection({
  sessions,
  metrics,
  alerts,
  liveStats,
  serverStats,
  theme,
  onOpenChallenges,
  onOpenAnalytics,
  onOpenSubjects,
  onOpenTests,
  onUpdateGoal,
  onStartFullTour,
  onStartMiniTour,
  pausedTourStep = 0,
}: DashboardSectionProps) {
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(String(metrics.weeklyGoalHours));
  const [goalError, setGoalError] = useState('');

  const isDark = theme === 'dark';

  const openGoalEdit = () => {
    setGoalInput(String(metrics.weeklyGoalHours));
    setGoalError('');
    setEditingGoal(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(goalInput.trim());
    if (!goalInput.trim() || !Number.isFinite(num) || num <= 0) {
      setGoalError('Enter a positive number of hours.');
      return;
    }
    if (num > 168) {
      setGoalError('Weekly goal cannot exceed 168 hours.');
      return;
    }
    const rounded = Math.round(num * 10) / 10;
    onUpdateGoal(rounded);
    setEditingGoal(false);
    setGoalError('');
  };

  // Real achievement badges derived strictly from actual student learning activity
  const badges = useMemo(() => {
    const distinctSubjects = new Set(sessions.map((s) => s.subject.trim())).size;
    const hasHighConf = sessions.some((s) => s.confidence === 5);
    const goalMet = metrics.remainingHours <= 0 && metrics.last7DaysMinutes > 0;
    return [
      {
        id: 'first-session',
        label: 'First Session',
        unlocked: sessions.length >= 1,
        icon: Sparkles,
      },
      {
        id: 'first-chapter',
        label: 'First Chapter',
        unlocked: liveStats.completedChapters >= 1,
        icon: CheckCircle2,
      },
      {
        id: 'first-exam',
        label: 'First Mock Exam',
        unlocked: liveStats.examsAttempted >= 1,
        icon: Target,
      },
      {
        id: 'multi-subject',
        label: '3+ Subjects',
        unlocked: distinctSubjects >= 3,
        icon: Layers,
      },
      {
        id: 'goal-met',
        label: 'Weekly Goal',
        unlocked: goalMet,
        icon: Award,
      },
      {
        id: 'mastery',
        label: '5/5 Confidence',
        unlocked: hasHighConf,
        icon: Flame,
      },
    ];
  }, [
    sessions,
    metrics.remainingHours,
    metrics.last7DaysMinutes,
    liveStats.completedChapters,
    liveStats.examsAttempted,
  ]);

  const unlockedAchievementsCount = useMemo(() => {
    const localCount = badges.filter((b) => b.unlocked).length;
    if (serverStats) {
      return Math.max(serverStats.achievements, localCount);
    }
    return Math.max(liveStats.achievementsUnlocked, localCount);
  }, [badges, serverStats, liveStats.achievementsUnlocked]);

  const maxSubjectMinutes = useMemo(
    () =>
      metrics.subjectChartData.reduce((max, item) => Math.max(max, item.minutes), 0) || 1,
    [metrics.subjectChartData]
  );

  return (
    <section
      aria-label="Study dashboard"
      data-tour="study-dashboard"
      className="space-y-6"
    >
      {/* Student Dashboard Header & Quick Tutorial Controls */}
      <div className="glass-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5 sm:px-5">
        <div>
          <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white">
            Student Study Dashboard
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Live activity starts at 0 and saves automatically in this browser. No login required.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {pausedTourStep > 0 && (
            <button
              type="button"
              onClick={() => onStartFullTour(pausedTourStep)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold text-white electric-cta"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Continue Tour</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onStartFullTour(0)}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-indigo-200/90 bg-indigo-50/75 px-3.5 text-xs font-semibold text-[#1E3A8A] transition-all hover:border-sky-400 hover:bg-sky-50 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-sky-200 dark:hover:border-sky-400/60"
          >
            <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>How to Use This Website</span>
          </button>
          <MiniTutorialButton onClick={onStartMiniTour} />
        </div>
      </div>

      {/* 12 Detailed Live Zero-Start Student Statistics Cards */}
      {(() => {
        const weeklyGoalMinutes = Math.max(60, Math.round(metrics.weeklyGoalHours * 60));
        const studyTimeProgressPct = Math.min(
          100,
          Math.round((liveStats.totalStudyMinutes / weeklyGoalMinutes) * 100)
        );
        const totalAnswered = liveStats.totalQuestionsAnswered;
        const correctPct =
          totalAnswered > 0
            ? Math.round((liveStats.totalCorrectAnswers / totalAnswered) * 100)
            : 0;
        const incorrectPct =
          totalAnswered > 0
            ? Math.round((liveStats.totalIncorrectAnswers / totalAnswered) * 100)
            : 0;
        const totalScorePct =
          liveStats.totalPossibleScore > 0
            ? Math.round((liveStats.totalScore / liveStats.totalPossibleScore) * 100)
            : 0;
        const achievementsTotal = Math.max(liveStats.totalAchievementsAvailable, badges.length);
        const achievementsPct =
          achievementsTotal > 0
            ? Math.min(100, Math.round((unlockedAchievementsCount / achievementsTotal) * 100))
            : 0;
        const chaptersPct =
          liveStats.totalChapters > 0
            ? Math.min(100, Math.round((liveStats.completedChapters / liveStats.totalChapters) * 100))
            : 0;

        const statCards = [
          {
            id: 'total-study-time',
            title: 'Total Study Time',
            icon: Clock,
            iconTone: 'bg-sky-100/80 text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300',
            valueTone: 'text-[#1E3A8A] dark:text-sky-300',
            renderValue: () => (
              <span className="text-lg leading-tight sm:text-xl">
                {formatHoursMinutes(liveStats.totalStudyMinutes)}
              </span>
            ),
            subtitle: `${sessions.length} ${sessions.length === 1 ? 'session' : 'sessions'} logged`,
            progressPct: studyTimeProgressPct,
            progressLabel: `${studyTimeProgressPct}% of ${formatHours(metrics.weeklyGoalHours)}h weekly goal`,
            barColor: 'from-[#1E3A8A] via-[#0EA5E9] to-[#38BDF8]',
            onClick: () => {
              const el = document.getElementById('log-session');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            },
          },
          {
            id: 'total-quizzes-completed',
            title: 'Total Quizzes Completed',
            icon: Target,
            iconTone: 'bg-indigo-100/80 text-[#4F46E5] dark:bg-indigo-500/15 dark:text-indigo-300',
            valueTone: 'text-slate-900 dark:text-white',
            renderValue: () => <AnimatedCounter value={liveStats.quizzesCompleted} />,
            subtitle: 'Daily & quick quizzes finished',
            progressPct: Math.min(100, Math.round((liveStats.quizzesCompleted / 10) * 100)),
            progressLabel: `${Math.min(liveStats.quizzesCompleted, 10)}/10 milestone`,
            barColor: 'from-[#4F46E5] to-[#7C3AED]',
            onClick: onOpenChallenges,
          },
          {
            id: 'total-exams-attempted',
            title: 'Total Exams Attempted',
            icon: ClipboardCheck,
            iconTone: 'bg-purple-100/80 text-[#6D28D9] dark:bg-violet-500/15 dark:text-violet-300',
            valueTone: 'text-slate-900 dark:text-white',
            renderValue: () => <AnimatedCounter value={liveStats.examsAttempted} />,
            subtitle: 'Timed practice exams taken',
            progressPct: Math.min(100, Math.round((liveStats.examsAttempted / 5) * 100)),
            progressLabel: `${Math.min(liveStats.examsAttempted, 5)}/5 milestone`,
            barColor: 'from-[#6D28D9] to-[#0EA5E9]',
            onClick: onOpenTests,
          },
          {
            id: 'total-score',
            title: 'Total Score',
            icon: Trophy,
            iconTone: 'bg-violet-100/80 text-[#6D28D9] dark:bg-violet-500/15 dark:text-violet-300',
            valueTone: 'text-[#6D28D9] dark:text-violet-300',
            renderValue: () => (
              <span>
                <AnimatedCounter value={liveStats.totalScore} />
                <span className="ml-1 text-sm font-semibold text-slate-400">
                  / {liveStats.totalPossibleScore}
                </span>
              </span>
            ),
            subtitle: `${totalScorePct}% overall marks`,
            progressPct: totalScorePct,
            progressLabel: `${totalScorePct}% scored`,
            barColor: 'from-[#6D28D9] via-[#4F46E5] to-[#0EA5E9]',
            onClick: onOpenAnalytics,
          },
          {
            id: 'total-achievements',
            title: 'Total Achievements',
            icon: Award,
            iconTone: 'bg-amber-100/80 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
            valueTone: 'text-amber-600 dark:text-amber-400',
            renderValue: () => (
              <span>
                <AnimatedCounter value={unlockedAchievementsCount} />
                <span className="ml-1 text-sm font-semibold text-slate-400">
                  / {achievementsTotal}
                </span>
              </span>
            ),
            subtitle: 'Unlocked badges & milestones',
            progressPct: achievementsPct,
            progressLabel: `${achievementsPct}% unlocked`,
            barColor: 'from-amber-500 to-violet-500',
            onClick: onOpenAnalytics,
          },
          {
            id: 'total-questions-answered',
            title: 'Total Questions Answered',
            icon: HelpCircle,
            iconTone: 'bg-blue-100/80 text-[#2563EB] dark:bg-blue-500/15 dark:text-sky-300',
            valueTone: 'text-slate-900 dark:text-white',
            renderValue: () => <AnimatedCounter value={totalAnswered} />,
            subtitle: 'Questions attempted across SSC',
            progressPct: Math.min(100, Math.round((totalAnswered / 50) * 100)),
            progressLabel: `${Math.min(totalAnswered, 50)}/50 milestone`,
            barColor: 'from-[#2563EB] to-[#0EA5E9]',
            onClick: onOpenChallenges,
          },
          {
            id: 'correct-answers',
            title: 'Correct Answers',
            icon: CheckCircle2,
            iconTone: 'bg-emerald-100/80 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
            valueTone: 'text-emerald-600 dark:text-emerald-400',
            renderValue: () => <AnimatedCounter value={liveStats.totalCorrectAnswers} />,
            subtitle: `${correctPct}% answer accuracy`,
            progressPct: correctPct,
            progressLabel: `${correctPct}% correct`,
            barColor: 'from-emerald-500 to-sky-500',
            onClick: onOpenAnalytics,
          },
          {
            id: 'incorrect-answers',
            title: 'Incorrect Answers',
            icon: XCircle,
            iconTone: 'bg-rose-100/80 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
            valueTone: 'text-rose-600 dark:text-rose-400',
            renderValue: () => <AnimatedCounter value={liveStats.totalIncorrectAnswers} />,
            subtitle: `${incorrectPct}% to revise`,
            progressPct: incorrectPct,
            progressLabel: `${incorrectPct}% error rate`,
            barColor: 'from-rose-500 to-amber-500',
            onClick: onOpenAnalytics,
          },
          {
            id: 'average-score',
            title: 'Average Score',
            icon: TrendingUp,
            iconTone: 'bg-sky-100/80 text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300',
            valueTone: 'text-[#0284C7] dark:text-sky-300',
            renderValue: () => (
              <span>
                <AnimatedCounter value={liveStats.averageMarksPct} />%
              </span>
            ),
            subtitle: 'Across quizzes & mock exams',
            progressPct: liveStats.averageMarksPct,
            progressLabel: `${liveStats.averageMarksPct}% average`,
            barColor: 'from-[#0284C7] via-[#4F46E5] to-[#7C3AED]',
            onClick: onOpenAnalytics,
          },
          {
            id: 'learning-progress',
            title: 'Learning Progress',
            icon: Layers,
            iconTone: 'bg-emerald-100/80 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
            valueTone: 'text-emerald-600 dark:text-emerald-400',
            renderValue: () => (
              <span>
                <AnimatedCounter value={liveStats.learningProgressPct} />%
              </span>
            ),
            subtitle: 'Overall SSC syllabus coverage',
            progressPct: liveStats.learningProgressPct,
            progressLabel: `${liveStats.learningProgressPct}% complete`,
            barColor: 'from-emerald-500 via-[#0EA5E9] to-[#6D28D9]',
            onClick: onOpenSubjects,
          },
          {
            id: 'total-xp-level',
            title: 'Total XP & Current Level',
            icon: Zap,
            iconTone: 'bg-violet-100/80 text-[#6D28D9] dark:bg-violet-500/15 dark:text-violet-300',
            valueTone: 'text-[#6D28D9] dark:text-violet-300',
            renderValue: () => (
              <span>
                <AnimatedCounter value={liveStats.totalXp} />{' '}
                <span className="text-sm font-semibold text-slate-400">XP</span>
              </span>
            ),
            subtitle: `Level ${liveStats.levelNumber} · ${liveStats.levelName}`,
            progressPct: liveStats.levelProgressPct,
            progressLabel: `${liveStats.levelProgressPct}% to next level`,
            barColor: 'from-[#6D28D9] via-[#7C3AED] to-[#0EA5E9]',
            onClick: onOpenAnalytics,
          },
          {
            id: 'completed-chapters',
            title: 'Completed Chapters',
            icon: BookCheck,
            iconTone: 'bg-indigo-100/80 text-[#1E3A8A] dark:bg-indigo-500/15 dark:text-sky-300',
            valueTone: 'text-[#1E3A8A] dark:text-sky-300',
            renderValue: () => (
              <span>
                <AnimatedCounter value={liveStats.completedChapters} />
                <span className="ml-1 text-sm font-semibold text-slate-400">
                  / {liveStats.totalChapters}
                </span>
              </span>
            ),
            subtitle: 'Checked off across 9 subjects',
            progressPct: chaptersPct,
            progressLabel: `${chaptersPct}% chapters done`,
            barColor: 'from-[#1E3A8A] via-[#6D28D9] to-[#0EA5E9]',
            onClick: onOpenSubjects,
          },
        ];

        return (
          <div
            aria-label="Live student statistics"
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={card.onClick}
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ duration: 0.2, ease: EASE_PREMIUM }}
                  className="glass-card group flex cursor-pointer flex-col justify-between gap-3 rounded-2xl p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {card.title}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${card.iconTone}`}
                        aria-hidden="true"
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                    </div>

                    <div
                      className={`font-mono text-2xl font-extrabold tracking-tight tabular-nums ${card.valueTone}`}
                    >
                      {card.renderValue()}
                    </div>

                    <div className="text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                      {card.subtitle}
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <AnimatedProgressBar
                      percentage={card.progressPct}
                      trackClassName="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-[#0A1328]"
                      fillClassName={`bg-gradient-to-r ${card.barColor}`}
                      ariaLabel={`${card.title} progress`}
                    />
                    <div className="font-mono text-[10px] font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                      {card.progressLabel}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        );
      })()}

      {/* Smart Alerts (F6) */}
      <div className="space-y-2.5" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {alerts.map((alert) => {
            const style =
              alert.tone === 'danger'
                ? 'border-rose-300/80 bg-rose-50 text-rose-950 dark:border-rose-500/35 dark:bg-rose-950/35 dark:text-rose-100'
                : alert.tone === 'warning'
                  ? 'border-amber-300/80 bg-amber-50 text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/30 dark:text-amber-100'
                  : alert.tone === 'success'
                    ? 'border-emerald-300/80 bg-emerald-50 text-emerald-950 dark:border-emerald-500/35 dark:bg-emerald-950/30 dark:text-emerald-100'
                    : 'border-sky-300/80 bg-sky-50 text-sky-950 dark:border-sky-500/35 dark:bg-sky-950/35 dark:text-sky-100';

            const Icon =
              alert.tone === 'success'
                ? CheckCircle2
                : alert.tone === 'info'
                  ? Info
                  : AlertTriangle;

            const iconColor =
              alert.tone === 'danger'
                ? 'text-rose-600 dark:text-rose-400'
                : alert.tone === 'warning'
                  ? 'text-amber-600 dark:text-amber-400'
                  : alert.tone === 'success'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-sky-600 dark:text-sky-400';

            return (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, y: -8, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.99 }}
                transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm shadow-xs ${style}`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-semibold">{alert.title}: </span>
                  <span className="opacity-95">{alert.message}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* KPI Cards (F5) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Card 1: Total hours in last 7 days */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.22, ease: EASE_PREMIUM }}
          className="glass-card group rounded-2xl p-5"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Last 7 Days Studied</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 dark:bg-sky-500/15 dark:text-sky-300">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
            <AnimatedCounter
              value={metrics.last7DaysHours}
              decimals={Number.isInteger(metrics.last7DaysHours) ? 0 : 1}
            />{' '}
            <span className="text-base font-medium text-slate-400">hrs</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {formatDuration(metrics.last7DaysMinutes)} across{' '}
            {metrics.last7DaysSessionCount}{' '}
            {metrics.last7DaysSessionCount === 1 ? 'session' : 'sessions'}
          </p>
        </motion.div>

        {/* Card 2: Weekly goal (editable) */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.22, ease: EASE_PREMIUM }}
          className="glass-card group rounded-2xl p-5"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Weekly Study Goal</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-50 text-[#6D28D9] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 dark:bg-violet-500/15 dark:text-violet-300">
              <Target className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {!editingGoal ? (
              <motion.div
                key="goal-view"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_PREMIUM }}
              >
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <div className="font-mono text-3xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
                    <AnimatedCounter
                      value={metrics.weeklyGoalHours}
                      decimals={Number.isInteger(metrics.weeklyGoalHours) ? 0 : 1}
                    />{' '}
                    <span className="text-base font-medium text-slate-400">hrs</span>
                  </div>
                  <button
                    type="button"
                    onClick={openGoalEdit}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#1E3A8A] transition-colors hover:border-sky-300 hover:bg-sky-50 dark:border-[#1E325C] dark:bg-[#0E1A33] dark:text-sky-300 dark:hover:border-sky-400/60 dark:hover:bg-[#132242]"
                  >
                    <Pencil className="h-3 w-3" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>
                <p className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {metrics.remainingHours > 0
                    ? `${formatHours(metrics.remainingHours)} hrs remaining this week`
                    : 'Target reached for the last 7 days'}
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="goal-edit"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_PREMIUM }}
                onSubmit={handleSaveGoal}
                className="mt-2 space-y-2"
                noValidate
              >
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="168"
                    value={goalInput}
                    onChange={(e) => {
                      setGoalInput(e.target.value);
                      setGoalError('');
                    }}
                    aria-label="Weekly goal hours"
                    autoFocus
                    className="h-9 w-24 rounded-lg border border-slate-300 bg-slate-50 px-2.5 font-mono text-sm text-slate-900 focus:border-[#0284C7] focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-[#243B6B] dark:bg-[#050A17] dark:text-white"
                  />
                  <span className="text-xs text-slate-500 dark:text-slate-400">hrs/wk</span>
                  <button
                    type="submit"
                    aria-label="Save weekly goal"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#1E3A8A] text-white transition-colors hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingGoal(false);
                      setGoalError('');
                    }}
                    aria-label="Cancel goal edit"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-[#1E325C] dark:text-slate-300 dark:hover:bg-[#132242]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                {goalError && (
                  <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                    {goalError}
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Card 3: Weakest subject (lowest recorded confidence) */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.22, ease: EASE_PREMIUM }}
          className="glass-card group rounded-2xl p-5 sm:col-span-2 lg:col-span-1"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Weakest Subject</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-rose-600 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 dark:bg-rose-500/15 dark:text-rose-400">
              <TrendingDown className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          {metrics.weakestSubject ? (
            <>
              <div className="mt-2 truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {metrics.weakestSubject.subject}
              </div>
              <p className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Lowest confidence:{' '}
                <span className="font-semibold text-rose-600 dark:text-rose-300">
                  {metrics.weakestSubject.minConfidence}/5
                </span>{' '}
                ({CONFIDENCE_LABELS[metrics.weakestSubject.minConfidence]})
              </p>
            </>
          ) : (
            <>
              <div className="mt-2 text-2xl font-bold text-slate-400 dark:text-slate-500">—</div>
              <p className="mt-1 text-xs text-slate-500">
                Log a session to detect weakest subject.
              </p>
            </>
          )}
        </motion.div>
      </div>

      {/* Achievement Milestones Strip & Live XP Bar */}
      <div className="glass-surface space-y-3 rounded-2xl px-4 py-3.5">
        {serverStats && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-[#172544]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-extrabold text-[#1E3A8A] dark:text-sky-300">
                Level {serverStats.level.level} · {serverStats.level.name}
              </span>
              <span className="font-mono text-xs font-bold text-[#6D28D9] tabular-nums dark:text-violet-300">
                {serverStats.totalXp} XP
              </span>
              <span className="font-mono text-xs text-emerald-600 tabular-nums dark:text-emerald-400">
                +{serverStats.xpToday} Today
              </span>
              <span className="font-mono text-xs text-amber-600 tabular-nums dark:text-amber-300">
                {serverStats.streakDays}d Streak
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {onOpenChallenges && (
                <button
                  type="button"
                  onClick={onOpenChallenges}
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl px-3 text-xs font-semibold text-white electric-cta"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Daily Quiz & Challenges</span>
                </button>
              )}
              {onOpenAnalytics && (
                <button
                  type="button"
                  onClick={onOpenAnalytics}
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-[#1E3A8A] hover:border-sky-300 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-sky-300"
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>Analytics & Ranks</span>
                </button>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
            Achievements ({unlockedAchievementsCount}):
          </span>
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <motion.span
                key={badge.id}
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.16, ease: EASE_PREMIUM }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  badge.unlocked
                    ? 'border-purple-200 bg-gradient-to-r from-indigo-50 via-purple-50 to-sky-50 text-[#1E3A8A] dark:border-violet-400/35 dark:bg-gradient-to-r dark:from-blue-950/60 dark:via-violet-950/60 dark:to-sky-950/60 dark:text-sky-200'
                    : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-[#1B2B4B] dark:bg-[#060D1E] dark:text-slate-500'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    badge.unlocked
                      ? 'text-[#6D28D9] dark:text-violet-300'
                      : 'text-slate-400 dark:text-slate-600'
                  }`}
                  aria-hidden="true"
                />
                <span>{badge.label}</span>
              </motion.span>
            );
          })}
        </div>
      </div>

      {/* Progress Bar + Chart */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Weekly Goal Progress Card + Subject Progress Indicators */}
        <div className="glass-surface flex flex-col justify-between gap-5 rounded-2xl p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Weekly Goal Progress
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Includes today and the 6 days before it.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2 tabular-nums">
                <span className="font-mono text-3xl font-bold text-slate-900 dark:text-white">
                  <AnimatedCounter value={Math.round(metrics.goalProgressPct)} />%
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-300">
                  {formatHours(metrics.last7DaysHours)} /{' '}
                  {formatHours(metrics.weeklyGoalHours)} hrs
                </span>
              </div>

              <AnimatedProgressBar
                percentage={metrics.goalProgressPct}
                completed={metrics.goalProgressPct >= 100}
                ariaLabel="Weekly study goal progress"
              />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {metrics.remainingHours > 0
                ? `Need ${formatDuration(metrics.remainingHours * 60)} more to hit your target.`
                : 'Great work! Goal completed for this 7-day window.'}
            </p>
          </div>

          {/* Interactive Subject Progress Indicators */}
          {metrics.subjectChartData.length > 0 && (
            <div className="space-y-2.5 border-t border-slate-100 pt-4 dark:border-[#172544]">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Subject breakdown (last 7 days)
              </h3>
              <div className="space-y-2">
                {metrics.subjectChartData.slice(0, 4).map((item) => (
                  <div key={item.subject} className="space-y-1">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="truncate font-semibold text-slate-700 dark:text-slate-200">
                        {item.subject}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {formatDuration(item.minutes)} · min {item.minConfidence}/5
                      </span>
                    </div>
                    <AnimatedProgressBar
                      percentage={(item.minutes / maxSubjectMinutes) * 100}
                      trackClassName="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#050A17]"
                      ariaLabel={`${item.subject} relative study time`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Study Time per Subject Chart */}
        <div className="glass-surface rounded-2xl p-5 lg:col-span-7">
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Study Time per Subject
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Minutes studied in the last 7 days
              </p>
            </div>
          </div>

          {metrics.subjectChartData.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 text-center text-sm text-slate-500 dark:border-[#1E325C] dark:bg-[#050A17]/60 dark:text-slate-400">
              <Clock className="h-6 w-6 text-slate-400" aria-hidden="true" />
              <p>No sessions in the last 7 days yet. Add a session below to see your chart.</p>
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metrics.subjectChartData}
                  margin={{ top: 10, right: 12, left: -10, bottom: 4 }}
                >
                  <CartesianGrid
                    stroke={isDark ? '#172544' : '#E2E8F0'}
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="subject"
                    tick={{ fill: isDark ? '#94A3B8' : '#475569', fontSize: 11 }}
                    axisLine={{ stroke: isDark ? '#1E325C' : '#CBD5E1' }}
                    tickLine={false}
                    interval={0}
                    tickFormatter={(val: string) =>
                      val.length > 12 ? `${val.slice(0, 11)}…` : val
                    }
                  />
                  <YAxis
                    tick={{ fill: isDark ? '#94A3B8' : '#475569', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip
                    cursor={{
                      fill: isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(14, 165, 233, 0.08)',
                    }}
                    contentStyle={{
                      backgroundColor: isDark ? '#060D1E' : '#FFFFFF',
                      border: `1px solid ${isDark ? '#1E325C' : '#CBD5E1'}`,
                      borderRadius: '12px',
                      color: isDark ? '#F8FAFC' : '#0F172A',
                      fontSize: '12px',
                      boxShadow: '0 8px 24px rgba(15, 23, 42, 0.16)',
                    }}
                    formatter={(value: unknown) => [
                      `${Number(value)} min (${formatHours(Number(value) / 60)} hrs)`,
                      'Studied',
                    ]}
                  />
                  <Bar
                    dataKey="minutes"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={54}
                    animationDuration={480}
                  >
                    {metrics.subjectChartData.map((entry, idx) => (
                      <Cell
                        key={entry.subject}
                        fill={BAR_COLORS[idx % BAR_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Complete Sample Data Showcase Directly Inside Existing Dashboard */}
      <SampleDashboardShowcase theme={theme} />
    </section>
  );
}

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';
export type StudyMedium = 'english' | 'marathi';
export type QuestionKind = 'mcq' | 'short' | 'long';

export type SscSubjectId =
  | 'english'
  | 'marathi'
  | 'hindi'
  | 'maths-1'
  | 'maths-2'
  | 'science-1'
  | 'science-2'
  | 'history-polsci'
  | 'geography';

export interface ChapterQA {
  question: string;
  answer: string;
  marks?: number;
}

export interface SscChapter {
  id: string;
  subjectId: SscSubjectId;
  number: number;
  title: string;
  titleMr: string;
  difficulty: DifficultyLevel;
  unit?: string;
  summary: string;
  summaryMr: string;
  keyPoints: string[];
  keyPointsMr: string[];
  textbookQA: ChapterQA[];
  importantQuestions: string[];
}

export interface SscSubject {
  id: SscSubjectId;
  name: string;
  nameMr: string;
  shortName: string;
  mediumNote: string;
  boardCode: string;
  totalMarks: number;
  writtenMarks: number;
  internalMarks: number;
  accentColor: string;
  description: string;
  chapters: SscChapter[];
}

export interface QuestionBankItem {
  id: string;
  subjectId: SscSubjectId;
  chapterId?: string;
  chapterTitle: string;
  difficulty: DifficultyLevel;
  kind: QuestionKind;
  marks: number;
  question: string;
  options?: string[]; // 4 options when kind === 'mcq'
  correctOptionIndex?: number; // 0..3 when kind === 'mcq'
  solution: string;
}

export interface SamplePaper {
  id: string;
  title: string;
  subjectId: SscSubjectId;
  chapterId?: string;
  difficulty: DifficultyLevel;
  durationMinutes: number;
  totalMarks: number;
  yearLabel: string;
  description: string;
  pdfUrl?: string; // Optional server-uploaded PDF URL (/api/uploads/...)
  questionIds: string[];
  createdAt: number;
}

export interface VideoTutorial {
  id: string;
  subjectId: SscSubjectId;
  chapterId?: string;
  chapterTitle: string;
  title: string;
  youtubeUrl: string;
  youtubeId: string;
  duration: string;
  description: string;
  createdAt: number;
}

export interface DailyQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subjectLabel: string;
}

export interface DailyEducationalUpdates {
  dateLabel: string;
  wordOfTheDay: {
    word: string;
    partOfSpeech: string;
    pronunciation: string;
    meaning: string;
    marathiMeaning: string;
    example: string;
  };
  scienceFact: {
    title: string;
    detail: string;
    sscLink: string;
  };
  generalKnowledge: {
    title: string;
    detail: string;
  };
  studyTip: {
    title: string;
    detail: string;
  };
  currentAffairs: {
    id: string;
    title: string;
    summary: string;
    category: string;
    date: string;
  }[];
  dailyQuiz: DailyQuizItem[];
}

export interface PlatformAnnouncement {
  id: string;
  title: string;
  body: string;
  tag: 'Exam Alert' | 'Study Resource' | 'Platform Update';
  date: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface PlatformContent {
  subjects: SscSubject[];
  questions: QuestionBankItem[];
  samplePapers: SamplePaper[];
  tutorials: VideoTutorial[];
  dailyUpdates: DailyEducationalUpdates;
  announcements: PlatformAnnouncement[];
  updatedAt: number;
}

export interface StudentDailyGoal {
  id: string;
  title: string;
  subjectId?: SscSubjectId;
  done: boolean;
}

export interface UpcomingExamItem {
  id: string;
  title: string;
  subjectName: string;
  date: string; // YYYY-MM-DD
}

export interface SscStudentProgress {
  completedChapterIds: string[];
  completedVideoIds: string[];
  recentVideoIds: string[];
  favoriteVideoIds: string[];
  videoLastPosition: Record<string, number>; // timestamp watched
  dailyGoals: StudentDailyGoal[];
  upcomingExams: UpcomingExamItem[];
  testAttempts: {
    id: string;
    title: string;
    subjectId: string;
    score: number;
    total: number;
    percentage: number;
    completedAt: number;
  }[];
}

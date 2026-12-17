export type AppTabId =
  | 'dashboard'
  | 'subjects'
  | 'papers'
  | 'tutorials'
  | 'test'
  | 'updates'
  | 'help'
  | 'admin';

export type MiniTourId =
  | 'getting-started'
  | 'subjects'
  | 'papers'
  | 'tutorials'
  | 'test'
  | 'tutor'
  | 'progress';

export interface TourStepConfig {
  id: string;
  tab: AppTabId;
  selector: string;
  title: string;
  description: string;
  instruction?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  moduleId?: string;
  /** Optional callback key handled by GuidedTourEngine (e.g. open AI Tutor drawer) */
  prepareAction?: 'open-tutor' | 'close-tutor';
}

export interface TutorialLibraryModule {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  tourType: 'full' | 'mini';
  miniTourId?: MiniTourId;
  targetTab: AppTabId;
  stepsSummary: string[];
  animationTheme: 'dashboard' | 'subjects' | 'papers' | 'videos' | 'ai' | 'exam' | 'progress';
}

export interface ComingSoonFeatureInfo {
  id: string;
  title: string;
  status: 'Coming Soon';
  description: string;
  currentAlternative: string;
}

/**
 * Complete 13-step guided tour covering every live, working feature on StudySprint.
 * Steps navigate smoothly across tabs before highlighting each target element.
 */
export const FULL_WEBSITE_TOUR_STEPS: TourStepConfig[] = [
  {
    id: 'step-hero',
    tab: 'dashboard',
    selector: '[data-tour="hero-overview"]',
    title: 'Welcome to StudySprint (Homepage & Overview)',
    description:
      'Your command centre for Maharashtra SSC Class 10 preparation. See your 7-day study hours, weekly goal progress, and overall SSC syllabus coverage at a glance.',
    instruction: 'Use the quick buttons here anytime to log a study session or open your 9 subjects.',
    side: 'bottom',
    align: 'start',
    moduleId: 'getting-started',
  },
  {
    id: 'step-daily-plan',
    tab: 'dashboard',
    selector: '[data-tour="ssc-daily-overview"]',
    title: 'My Progress, Daily Goals & Exam Countdowns',
    description:
      'Track completed SSC chapters across all 9 subjects, manage your daily study checklist, add upcoming school or prelim exam dates, and resume recently watched video lessons.',
    instruction: 'Type a daily target and click Add, or add an upcoming exam countdown date.',
    side: 'top',
    align: 'start',
    moduleId: 'track-progress',
  },
  {
    id: 'step-analytics-form',
    tab: 'dashboard',
    selector: '[data-tour="study-dashboard"]',
    title: 'Study Analytics, Smart Alerts & Session Log',
    description:
      'View smart alerts (such as subjects you haven’t revised recently), edit your weekly study hours goal, inspect your 7-day subject bar chart, and log or edit sessions below.',
    instruction: 'Click Edit next to Weekly Study Goal or scroll down to Log a Study Session.',
    side: 'top',
    align: 'center',
    moduleId: 'track-progress',
  },
  {
    id: 'step-subjects-grid',
    tab: 'subjects',
    selector: '[data-tour="ssc-subjects-grid"]',
    title: 'All 9 Maharashtra SSC Class 10 Subjects',
    description:
      'Browse English, Marathi, Hindi, Maths Part 1 & 2, Science Part 1 & 2, History & Political Science, and Geography. Switch between English and Marathi medium anytime.',
    instruction: 'Click any subject card to load its official Balbharati chapter syllabus.',
    side: 'bottom',
    align: 'center',
    moduleId: 'getting-started',
  },
  {
    id: 'step-chapters-list',
    tab: 'subjects',
    selector: '[data-tour="ssc-chapters-list"]',
    title: 'Chapters, Search & Completion Tracking',
    description:
      'Search chapters by title, filter by Easy, Medium, or Hard difficulty, click a chapter to study it, and tick the circle icon when you master that chapter.',
    instruction: 'Click any chapter row to open its notes and textbook answers on the right.',
    side: 'right',
    align: 'start',
    moduleId: 'getting-started',
  },
  {
    id: 'step-study-materials',
    tab: 'subjects',
    selector: '[data-tour="ssc-study-materials"]',
    title: 'Study Materials, Q&A & Notes PDF Download',
    description:
      'Read simplified chapter explanations, key formulas, textbook question-answers, and important board questions. Click Notes PDF to download an offline study sheet, or Ask AI Tutor for extra help.',
    instruction: 'Click Notes PDF for offline revision or Mark Complete to update your progress.',
    side: 'left',
    align: 'start',
    moduleId: 'getting-started',
  },
  {
    id: 'step-sample-papers',
    tab: 'papers',
    selector: '[data-tour="sample-papers-grid"]',
    title: 'Sample Papers, Answer Keys & PDF Downloads',
    description:
      'Filter sample papers by subject, chapter, or difficulty. Download formatted PDF papers, reveal complete answer keys & solutions, start a timed mock exam directly, or add your own paper.',
    instruction: 'Click Download PDF, Answer Key, or Start Online Mock Exam on any paper card.',
    side: 'top',
    align: 'center',
    moduleId: 'sample-papers',
  },
  {
    id: 'step-previous-papers',
    tab: 'papers',
    selector: '[data-tour="previous-year-papers"]',
    title: 'Previous Year Board Papers & Question Bank',
    description:
      'Scroll through chapter-wise MCQs, short answers, and long answers above, plus open official Maharashtra State Board (MSBSHSE / SCERT / Balbharati) portals directly here.',
    instruction: 'Click any official portal button to open Balbharati or MSBSHSE board archives.',
    side: 'top',
    align: 'center',
    moduleId: 'sample-papers',
  },
  {
    id: 'step-video-tutorials',
    tab: 'tutorials',
    selector: '[data-tour="video-tutorials-header"]',
    title: 'Chapter-Wise Video Tutorials',
    description:
      'Load verified SSC Class 10 sample lectures in one click or paste any YouTube lesson link. Watch inside the embedded player, save favourites, and track completed lessons.',
    instruction: 'Click Add Sample Tutorials or Add Tutorial to start building your lesson playlist.',
    side: 'bottom',
    align: 'start',
    moduleId: 'video-tutorials',
  },
  {
    id: 'step-online-exam',
    tab: 'test',
    selector: '[data-tour="practice-test-setup"]',
    title: 'Practice Tests & Timed Online Examination',
    description:
      'Choose a subject, difficulty, and timer (10–30 minutes) to start an online MCQ mock exam. Track questions in the Question Navigator, auto-calculate marks & percentage, and review explanations.',
    instruction: 'Pick your subject & time limit, then click Start Practice Test.',
    side: 'bottom',
    align: 'center',
    moduleId: 'online-exams',
  },
  {
    id: 'step-daily-updates',
    tab: 'updates',
    selector: '[data-tour="daily-updates-header"]',
    title: 'Daily Educational Updates & Quick Quiz',
    description:
      'Learn something new every day with Word of the Day (with Marathi meaning), Science facts, General Knowledge, smart study tips, current affairs, and an interactive daily SSC quiz.',
    instruction: 'Test yourself daily on the Quick SSC Quiz cards right below.',
    side: 'bottom',
    align: 'start',
    moduleId: 'getting-started',
  },
  {
    id: 'step-ai-tutor',
    tab: 'dashboard',
    selector: '[data-tour="ai-tutor-fab"]',
    title: 'SSC AI Tutor (Available on Every Page)',
    description:
      'Click the floating SSC AI Tutor button anytime to ask doubts in English, Marathi, or Hindi. Receive clear step-by-step SSC syllabus explanations, solved numericals, and practice MCQs.',
    instruction: 'Click SSC AI Tutor in the bottom-right corner whenever you get stuck.',
    side: 'left',
    align: 'end',
    moduleId: 'ai-tutor',
    prepareAction: 'close-tutor',
  },
  {
    id: 'step-settings-admin',
    tab: 'dashboard',
    selector: '[data-tour="theme-settings"]',
    title: 'Theme, Local Progress & Content Settings',
    description:
      'Switch between futuristic Dark Navy and Light mode, manage syllabus content in the open Admin Dashboard, or revisit Help & Tutorials anytime. Your study progress is saved automatically in your browser.',
    instruction: 'Click Finish Tour below — you are ready to master Class 10 SSC!',
    side: 'bottom',
    align: 'end',
    moduleId: 'complete-tour',
  },
];

/** Targeted feature-specific mini-tours triggered by "? How does this work?" buttons */
export const MINI_TOURS: Record<MiniTourId, { title: string; moduleId: string; steps: TourStepConfig[] }> = {
  'getting-started': {
    title: 'Getting Started on StudySprint',
    moduleId: 'getting-started',
    steps: [
      {
        id: 'gs-1',
        tab: 'dashboard',
        selector: '[data-tour="hero-overview"]',
        title: '1. Start From Your Overview',
        description:
          'Check your weekly study hours, weekly target completion percentage, and overall SSC syllabus coverage right at the top.',
        side: 'bottom',
        align: 'start',
      },
      {
        id: 'gs-2',
        tab: 'dashboard',
        selector: '[data-tour="ssc-daily-overview"]',
        title: '2. Plan Today & Track Exams',
        description:
          'Add daily study goals, set countdown dates for prelim or board exams, and track chapters across all 9 Class 10 subjects.',
        side: 'top',
        align: 'center',
      },
      {
        id: 'gs-3',
        tab: 'dashboard',
        selector: '[data-tour="theme-settings"]',
        title: '3. Theme & Open Navigation',
        description:
          'No login or password is required. Everything saves locally in your browser, and you can switch Dark/Light themes or open Help & Tutorials anytime.',
        side: 'bottom',
        align: 'end',
      },
    ],
  },
  subjects: {
    title: 'How SSC Subjects & Notes Work',
    moduleId: 'getting-started',
    steps: [
      {
        id: 'sub-1',
        tab: 'subjects',
        selector: '[data-tour="ssc-subjects-grid"]',
        title: '1. Pick Subject & Medium',
        description:
          'Select any of the 9 Maharashtra SSC Class 10 subjects and toggle between English and Marathi medium in the header.',
        side: 'bottom',
        align: 'center',
      },
      {
        id: 'sub-2',
        tab: 'subjects',
        selector: '[data-tour="ssc-chapters-list"]',
        title: '2. Choose & Mark Chapters',
        description:
          'Search or filter chapters by difficulty, click a chapter to open it, and click the circle check button once completed.',
        side: 'right',
        align: 'start',
      },
      {
        id: 'sub-3',
        tab: 'subjects',
        selector: '[data-tour="ssc-study-materials"]',
        title: '3. Read Notes, Download PDF or Ask AI',
        description:
          'Study simple explanations, formulas, textbook Q&A, download Notes PDF for offline revision, or ask the AI Tutor about the active chapter.',
        side: 'left',
        align: 'start',
      },
    ],
  },
  papers: {
    title: 'How to Use Sample Papers',
    moduleId: 'sample-papers',
    steps: [
      {
        id: 'pap-1',
        tab: 'papers',
        selector: '[data-tour="sample-papers-filters"]',
        title: '1. Filter or Add Sample Papers',
        description:
          'Filter papers and questions by SSC subject, chapter, difficulty level, or search keywords. You can also click Add Sample Paper to create your own.',
        side: 'bottom',
        align: 'center',
      },
      {
        id: 'pap-2',
        tab: 'papers',
        selector: '[data-tour="sample-papers-grid"]',
        title: '2. Download PDF, View Keys or Start Mock Exam',
        description:
          'Each paper card lets you download a PDF copy, toggle its step-by-step Answer Key, or launch its MCQs in a timed online mock test.',
        side: 'top',
        align: 'center',
      },
      {
        id: 'pap-3',
        tab: 'papers',
        selector: '[data-tour="previous-year-papers"]',
        title: '3. Official Board Archives',
        description:
          'Use the verified links at the bottom to open official MSBSHSE, Balbharati, and SCERT Prashnapedhi archives.',
        side: 'top',
        align: 'center',
      },
    ],
  },
  tutorials: {
    title: 'How to Watch Video Tutorials',
    moduleId: 'video-tutorials',
    steps: [
      {
        id: 'vid-1',
        tab: 'tutorials',
        selector: '[data-tour="video-tutorials-header"]',
        title: '1. Load Sample Lectures or Add Any YouTube Lesson',
        description:
          'Click Add Sample Tutorials to load curated Class 10 Algebra, Geometry, and Science lessons, or click Add Tutorial to paste any YouTube URL.',
        side: 'bottom',
        align: 'start',
      },
      {
        id: 'vid-2',
        tab: 'tutorials',
        selector: '[data-tour="video-tutorials-body"]',
        title: '2. Watch, Mark Complete & Save Favourites',
        description:
          'Click any video card to play it right inside StudySprint, toggle Complete to track syllabus progress, and tap the heart icon to save favourites.',
        side: 'top',
        align: 'center',
      },
    ],
  },
  test: {
    title: 'How to Take Online Mock Exams',
    moduleId: 'online-exams',
    steps: [
      {
        id: 'tst-1',
        tab: 'test',
        selector: '[data-tour="practice-test-setup"]',
        title: '1. Configure Subject, Difficulty & Timer',
        description:
          'Pick all subjects or a specific SSC subject, choose difficulty, and select your exam countdown duration (10 to 30 minutes).',
        side: 'bottom',
        align: 'center',
      },
      {
        id: 'tst-2',
        tab: 'test',
        selector: '[data-tour="practice-test-start"]',
        title: '2. Attempt MCQs & Review Instant Explanations',
        description:
          'Click Start Practice Test to enter the timed exam room with a Question Navigator. After submitting, view your exact score, percentage, and every solution.',
        side: 'top',
        align: 'start',
      },
    ],
  },
  tutor: {
    title: 'How to Use SSC AI Tutor',
    moduleId: 'ai-tutor',
    steps: [
      {
        id: 'tut-1',
        tab: 'dashboard',
        selector: '[data-tour="ai-tutor-dialog"]',
        title: '1. Choose Explanation Language & Ask Any Doubt',
        description:
          'Select English, Marathi, or Hindi at the top, pick a suggested prompt or type any Class 10 question, and press Send for a clear step-by-step reply.',
        side: 'left',
        align: 'center',
        prepareAction: 'open-tutor',
      },
    ],
  },
  progress: {
    title: 'How to Track Study Progress',
    moduleId: 'track-progress',
    steps: [
      {
        id: 'prg-1',
        tab: 'dashboard',
        selector: '[data-tour="ssc-daily-overview"]',
        title: '1. Syllabus Coverage & Daily Checklist',
        description:
          'See how many Balbharati chapters are completed vs pending, and check off daily study goals as you finish them.',
        side: 'top',
        align: 'center',
      },
      {
        id: 'prg-2',
        tab: 'dashboard',
        selector: '[data-tour="study-dashboard"]',
        title: '2. Weekly Goal, Alerts & Subject Chart',
        description:
          'Edit your weekly study-hours goal, read smart alerts when a subject needs revision, and compare minutes studied per subject in the last 7 days.',
        side: 'top',
        align: 'center',
      },
      {
        id: 'prg-3',
        tab: 'dashboard',
        selector: '[data-tour="log-session-form"]',
        title: '3. Log or Edit Study Sessions',
        description:
          'Record date, subject, minutes studied, and confidence (1–5). Everything updates your charts and alerts immediately and saves in your browser.',
        side: 'top',
        align: 'center',
      },
    ],
  },
};

export const TUTORIAL_LIBRARY_MODULES: TutorialLibraryModule[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    subtitle: 'Navigate your SSC Class 10 workspace, choose English/Marathi medium, and open chapters & notes.',
    durationLabel: '2 min walkthrough',
    tourType: 'mini',
    miniTourId: 'getting-started',
    targetTab: 'dashboard',
    stepsSummary: [
      'Explore Hero stats & quick launch buttons',
      'Browse all 9 Balbharati Class 10 subjects',
      'Toggle Dark/Light theme with zero login required',
    ],
    animationTheme: 'dashboard',
  },
  {
    id: 'complete-tour',
    title: 'Complete Website Tour',
    subtitle: 'Interactive 13-step spotlight walkthrough across every live feature on StudySprint.',
    durationLabel: '5 min full tour',
    tourType: 'full',
    targetTab: 'dashboard',
    stepsSummary: [
      'Guided multi-page spotlight from Dashboard to Daily Updates',
      'Interactive Next, Previous, Skip, Restart & Finish controls',
      'Automatically saves your place so you can Continue anytime',
    ],
    animationTheme: 'subjects',
  },
  {
    id: 'sample-papers',
    title: 'How to Use Sample Papers',
    subtitle: 'Filter papers by chapter & difficulty, download PDFs, inspect answer keys, and open board archives.',
    durationLabel: '2 min walkthrough',
    tourType: 'mini',
    miniTourId: 'papers',
    targetTab: 'papers',
    stepsSummary: [
      'Filter sample papers & question bank items',
      'Download printable PDF sets or inspect answer keys',
      'Access official MSBSHSE & SCERT portals',
    ],
    animationTheme: 'papers',
  },
  {
    id: 'video-tutorials',
    title: 'How to Watch Tutorials',
    subtitle: 'Load verified Class 10 sample video lessons, add custom YouTube URLs, and save favourites.',
    durationLabel: '2 min walkthrough',
    tourType: 'mini',
    miniTourId: 'tutorials',
    targetTab: 'tutorials',
    stepsSummary: [
      'Load 1-click sample lectures or paste YouTube links',
      'Watch lessons inside the built-in distraction-free player',
      'Mark videos complete & resume from Continue Watching',
    ],
    animationTheme: 'videos',
  },
  {
    id: 'ai-tutor',
    title: 'How to Use SSC AI Tutor',
    subtitle: 'Ask Class 10 syllabus questions anytime in English, Marathi, or Hindi with instant explanations.',
    durationLabel: '1 min walkthrough',
    tourType: 'mini',
    miniTourId: 'tutor',
    targetTab: 'dashboard',
    stepsSummary: [
      'Open the floating SSC AI Tutor from any screen',
      'Choose English, Marathi, or Hindi explanation language',
      'Launch topic-specific doubts directly from Chapters & Papers',
    ],
    animationTheme: 'ai',
  },
  {
    id: 'online-exams',
    title: 'How to Take Online Exams',
    subtitle: 'Configure timed MCQ mock exams with countdown timer, question navigator, and auto marking.',
    durationLabel: '2 min walkthrough',
    tourType: 'mini',
    miniTourId: 'test',
    targetTab: 'test',
    stepsSummary: [
      'Select subject, difficulty & countdown minutes',
      'Navigate questions & monitor remaining time',
      'Get instant marks, percentage & step-by-step solutions',
    ],
    animationTheme: 'exam',
  },
  {
    id: 'track-progress',
    title: 'How to Track Study Progress',
    subtitle: 'Log daily study sessions, monitor weakest subjects, set weekly hour goals, and view smart alerts.',
    durationLabel: '2 min walkthrough',
    tourType: 'mini',
    miniTourId: 'progress',
    targetTab: 'dashboard',
    stepsSummary: [
      'Log study minutes & confidence (1–5) per subject',
      'Track 7-day hours chart & weakest subject alert',
      'Manage daily checklist & upcoming exam countdowns',
    ],
    animationTheme: 'progress',
  },
];

export const COMING_SOON_FEATURES: ComingSoonFeatureInfo[] = [
  {
    id: 'cs-ai-notes',
    title: 'AI Notes Generator',
    status: 'Coming Soon',
    description:
      'Dedicated 1-click AI chapter summary & downloadable study sheet builder (planned in upcoming AI Studio upgrade).',
    currentAlternative:
      'Available today: Ask the SSC AI Tutor to summarize any chapter or download curated chapter Notes PDFs.',
  },
  {
    id: 'cs-ai-quiz',
    title: 'AI Quiz Generator',
    status: 'Coming Soon',
    description:
      'Automated custom MCQ & board paper generator powered by syllabus prompts.',
    currentAlternative:
      'Available today: Ask the SSC AI Tutor for practice MCQs or take timed tests in Practice Test.',
  },
  {
    id: 'cs-ai-planner',
    title: 'AI Study Planner & Timetable',
    status: 'Coming Soon',
    description:
      'Automated personalized daily timetable generator synced to exam dates.',
    currentAlternative:
      'Available today: Use Today’s Study Plan goals, Exam Countdowns, and Smart Alerts on your Dashboard.',
  },
  {
    id: 'cs-voice',
    title: 'Voice-Based Learning',
    status: 'Coming Soon',
    description:
      'Hands-free voice Q&A and audio explanation playback mode.',
    currentAlternative:
      'Available today: Type or paste questions into SSC AI Tutor for instant structured answers.',
  },
];

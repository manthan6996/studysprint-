import { useState } from 'react';
import {
  AlertCircle,
  BookPlus,
  CheckCircle2,
  FileUp,
  HelpCircle,
  Megaphone,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Trash2,
  Video,
} from 'lucide-react';
import {
  DifficultyLevel,
  PlatformContent,
  QuestionKind,
  SscSubjectId,
} from '../types/ssc';

interface AdminDashboardSectionProps {
  content: PlatformContent;
  onContentUpdated: (next: PlatformContent) => void;
}

type AdminTab = 'papers' | 'tutorials' | 'chapters' | 'questions' | 'updates';

export function AdminDashboardSection({
  content,
  onContentUpdated,
}: AdminDashboardSectionProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('papers');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Sample Paper Form State
  const [paperTitle, setPaperTitle] = useState('');
  const [paperSubject, setPaperSubject] = useState<SscSubjectId>('maths-1');
  const [paperDifficulty, setPaperDifficulty] = useState<DifficultyLevel>('Medium');
  const [paperDuration, setPaperDuration] = useState('30');
  const [paperMarks, setPaperMarks] = useState('20');
  const [paperYear, setPaperYear] = useState('SSC Practice Set');
  const [paperDesc, setPaperDesc] = useState('');
  const [paperPdfUrl, setPaperPdfUrl] = useState('');
  const [uploadingPdf, setUploadingPdf] = useState(false);

  // Tutorial Form State
  const [vidTitle, setVidTitle] = useState('');
  const [vidSubject, setVidSubject] = useState<SscSubjectId>('science-1');
  const [vidChapter, setVidChapter] = useState('');
  const [vidUrl, setVidUrl] = useState('');
  const [vidDuration, setVidDuration] = useState('15:00');
  const [vidDesc, setVidDesc] = useState('');
  const [loadingSamples, setLoadingSamples] = useState(false);

  // Chapter Form State
  const [chapSubject, setChapSubject] = useState<SscSubjectId>('english');
  const [chapTitle, setChapTitle] = useState('');
  const [chapTitleMr, setChapTitleMr] = useState('');
  const [chapDifficulty, setChapDifficulty] = useState<DifficultyLevel>('Medium');
  const [chapSummary, setChapSummary] = useState('');

  // Question Form State
  const [qSubject, setQSubject] = useState<SscSubjectId>('science-1');
  const [qChapter, setQChapter] = useState('');
  const [qKind, setQKind] = useState<QuestionKind>('mcq');
  const [qDifficulty, setQDifficulty] = useState<DifficultyLevel>('Medium');
  const [qMarks, setQMarks] = useState('1');
  const [qText, setQText] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrectIdx, setQCorrectIdx] = useState('0');
  const [qSolution, setQSolution] = useState('');

  // Daily Updates & Announcement Form State
  const [wordText, setWordText] = useState(content.dailyUpdates.wordOfTheDay.word);
  const [wordMeaning, setWordMeaning] = useState(content.dailyUpdates.wordOfTheDay.meaning);
  const [wordMarathi, setWordMarathi] = useState(content.dailyUpdates.wordOfTheDay.marathiMeaning);
  const [factTitle, setFactTitle] = useState(content.dailyUpdates.scienceFact.title);
  const [factDetail, setFactDetail] = useState(content.dailyUpdates.scienceFact.detail);
  const [tipTitle, setTipTitle] = useState(content.dailyUpdates.studyTip.title);
  const [tipDetail, setTipDetail] = useState(content.dailyUpdates.studyTip.detail);

  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annTag, setAnnTag] = useState<'Exam Alert' | 'Study Resource' | 'Platform Update'>(
    'Exam Alert'
  );
  const [annUrl, setAnnUrl] = useState('');

  const refreshContent = async () => {
    const res = await fetch('/api/content');
    if (res.ok) {
      const updated = (await res.json()) as PlatformContent;
      onContentUpdated(updated);
    }
  };

  const apiRequest = async (url: string, options: RequestInit = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
    const raw = await res.text();
    let data: Record<string, unknown> = {};
    try {
      data = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    } catch {
      throw new Error('Unexpected response from server.');
    }
    if (!res.ok) {
      throw new Error(typeof data.error === 'string' ? data.error : 'Request failed.');
    }
    return data;
  };

  const handlePdfUpload = async (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      setFeedback({ type: 'err', text: 'PDF file must be 10 MB or smaller.' });
      return;
    }
    setUploadingPdf(true);
    setFeedback(null);
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read PDF file.'));
        reader.readAsDataURL(file);
      });
      const data = (await apiRequest('/api/admin/upload-pdf', {
        method: 'POST',
        body: JSON.stringify({ filename: file.name, base64Data }),
      })) as { url: string; filename: string };
      setPaperPdfUrl(data.url);
      setFeedback({ type: 'ok', text: `Uploaded PDF safely: ${data.filename}` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'PDF upload failed.',
      });
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleLoadSampleTutorials = async () => {
    setLoadingSamples(true);
    setFeedback(null);
    try {
      const res = (await apiRequest('/api/admin/tutorials/load-samples', {
        method: 'POST',
      })) as { addedCount?: number };
      await refreshContent();
      setFeedback({
        type: 'ok',
        text:
          res.addedCount && res.addedCount > 0
            ? `Added ${res.addedCount} verified Maharashtra SSC sample video tutorials!`
            : 'All sample SSC video tutorials are already loaded.',
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to load sample tutorials.',
      });
    } finally {
      setLoadingSamples(false);
    }
  };

  const totalChapters = content.subjects.reduce((s, subj) => s + subj.chapters.length, 0);

  return (
    <section aria-label="Content Management Dashboard" className="space-y-6">
      {/* Admin Header & Live Site Stats */}
      <div className="glass-surface rounded-3xl p-5 space-y-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-sky-500/15 dark:text-sky-300">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Admin Dashboard
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-300/80">
                Open access: add sample papers, upload PDF study materials, add YouTube lessons, chapters, quizzes, and announcements.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={loadingSamples}
            onClick={() => void handleLoadSampleTutorials()}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold text-white electric-cta disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{loadingSamples ? 'Loading…' : 'Add Sample Tutorials'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 tabular-nums">
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-[#172544] dark:bg-[#050A17]">
            <div className="text-[11px] text-slate-500">Subjects</div>
            <div className="font-mono text-xl font-bold text-slate-900 dark:text-white">
              {content.subjects.length}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-[#172544] dark:bg-[#050A17]">
            <div className="text-[11px] text-slate-500">Chapters</div>
            <div className="font-mono text-xl font-bold text-[#1E3A8A] dark:text-sky-300">
              {totalChapters}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-[#172544] dark:bg-[#050A17]">
            <div className="text-[11px] text-slate-500">Sample Papers</div>
            <div className="font-mono text-xl font-bold text-[#6D28D9] dark:text-violet-300">
              {content.samplePapers.length}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-[#172544] dark:bg-[#050A17]">
            <div className="text-[11px] text-slate-500">Question Bank</div>
            <div className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">
              {content.questions.length}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-[#172544] dark:bg-[#050A17]">
            <div className="text-[11px] text-slate-500">Tutorials</div>
            <div className="font-mono text-xl font-bold text-[#0284C7] dark:text-sky-300">
              {content.tutorials.length}
            </div>
          </div>
        </div>

        {/* Management Tabs */}
        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-[#172544]">
          {(
            [
              { id: 'papers', label: 'Sample Papers & PDFs', icon: FileUp },
              { id: 'tutorials', label: 'Video Tutorials', icon: Video },
              { id: 'chapters', label: 'Chapters', icon: BookPlus },
              { id: 'questions', label: 'Quiz & Questions', icon: HelpCircle },
              { id: 'updates', label: 'Daily Updates & Alerts', icon: Megaphone },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTab(t.id);
                  setFeedback(null);
                }}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#1E3A8A] text-white dark:bg-blue-600'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
              feedback.type === 'ok'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/35 dark:bg-emerald-950/35 dark:text-emerald-200'
                : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/35 dark:bg-rose-950/35 dark:text-rose-200'
            }`}
          >
            {feedback.type === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>

      {/* Tab 1: Sample Papers & PDF Upload */}
      {activeTab === 'papers' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setFeedback(null);
              try {
                await apiRequest('/api/admin/sample-papers', {
                  method: 'POST',
                  body: JSON.stringify({
                    title: paperTitle,
                    subjectId: paperSubject,
                    difficulty: paperDifficulty,
                    durationMinutes: Number(paperDuration),
                    totalMarks: Number(paperMarks),
                    yearLabel: paperYear,
                    description: paperDesc,
                    pdfUrl: paperPdfUrl || undefined,
                  }),
                });
                await refreshContent();
                setPaperTitle('');
                setPaperDesc('');
                setPaperPdfUrl('');
                setFeedback({ type: 'ok', text: 'Sample paper published successfully.' });
              } catch (err) {
                setFeedback({
                  type: 'err',
                  text: err instanceof Error ? err.message : 'Failed to save sample paper.',
                });
              }
            }}
            className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-[#1B2B4B] dark:bg-[#0A1328]"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Add Sample Paper / Upload PDF Material
            </h3>
            <input
              type="text"
              placeholder="Paper title (e.g. Science Part 1 Prelim Paper 2026)"
              value={paperTitle}
              onChange={(e) => setPaperTitle(e.target.value)}
              required
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={paperSubject}
                onChange={(e) => setPaperSubject(e.target.value as SscSubjectId)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              >
                {content.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <select
                value={paperDifficulty}
                onChange={(e) => setPaperDifficulty(e.target.value as DifficultyLevel)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <input
                type="number"
                min="5"
                max="180"
                placeholder="Minutes"
                value={paperDuration}
                onChange={(e) => setPaperDuration(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
              <input
                type="number"
                min="5"
                max="100"
                placeholder="Max marks"
                value={paperMarks}
                onChange={(e) => setPaperMarks(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
              <input
                type="text"
                placeholder="Label / Year"
                value={paperYear}
                onChange={(e) => setPaperYear(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Paper description & covered chapters…"
              value={paperDesc}
              onChange={(e) => setPaperDesc(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3 space-y-2 dark:border-[#1E325C] dark:bg-[#050A17]">
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                Optional PDF Upload (max 10 MB, saved safely on server):
              </label>
              <input
                type="file"
                accept="application/pdf,.pdf"
                disabled={uploadingPdf}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handlePdfUpload(file);
                }}
                className="block w-full text-xs text-slate-600 dark:text-slate-300"
              />
              {paperPdfUrl && (
                <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  Attached: {paperPdfUrl}
                </div>
              )}
            </div>
            <button
              type="submit"
              className="h-10 w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-xs font-semibold text-white"
            >
              Publish Sample Paper
            </button>
          </form>

          <div className="space-y-2.5 rounded-3xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-[#1B2B4B] dark:bg-[#0A1328]">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Published Sample Papers ({content.samplePapers.length})
            </h3>
            <ul className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {content.samplePapers.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 dark:border-[#172544] dark:bg-[#050A17]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {p.title}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {p.subjectId} · {p.difficulty} · {p.totalMarks}M
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await apiRequest(`/api/admin/sample-papers/${p.id}`, {
                        method: 'DELETE',
                      });
                      await refreshContent();
                    }}
                    aria-label="Delete sample paper"
                    className="cursor-pointer p-1.5 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 2: Video Tutorials */}
      {activeTab === 'tutorials' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setFeedback(null);
              try {
                await apiRequest('/api/admin/tutorials', {
                  method: 'POST',
                  body: JSON.stringify({
                    title: vidTitle,
                    subjectId: vidSubject,
                    chapterTitle: vidChapter,
                    youtubeUrl: vidUrl,
                    duration: vidDuration,
                    description: vidDesc,
                  }),
                });
                await refreshContent();
                setVidTitle('');
                setVidUrl('');
                setVidDesc('');
                setFeedback({ type: 'ok', text: 'YouTube tutorial added and verified.' });
              } catch (err) {
                setFeedback({
                  type: 'err',
                  text: err instanceof Error ? err.message : 'Failed to add tutorial.',
                });
              }
            }}
            className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-[#1B2B4B] dark:bg-[#0A1328]"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Add YouTube Tutorial
              </h3>
              <button
                type="button"
                disabled={loadingSamples}
                onClick={() => void handleLoadSampleTutorials()}
                className="cursor-pointer text-xs font-semibold text-[#6D28D9] hover:underline dark:text-violet-300"
              >
                + Load Sample Tutorials
              </button>
            </div>
            <input
              type="text"
              placeholder="Video lesson title"
              value={vidTitle}
              onChange={(e) => setVidTitle(e.target.value)}
              required
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={vidSubject}
                onChange={(e) => setVidSubject(e.target.value as SscSubjectId)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              >
                {content.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Chapter name"
                value={vidChapter}
                onChange={(e) => setVidChapter(e.target.value)}
                required
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <input
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={vidUrl}
                onChange={(e) => setVidUrl(e.target.value)}
                required
                className="col-span-2 h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
              <input
                type="text"
                placeholder="Duration (e.g. 18:40)"
                value={vidDuration}
                onChange={(e) => setVidDuration(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Short lesson description…"
              value={vidDesc}
              onChange={(e) => setVidDesc(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <button
              type="submit"
              className="h-10 w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-xs font-semibold text-white"
            >
              Save Video Tutorial
            </button>
          </form>

          <div className="space-y-2.5 rounded-3xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-[#1B2B4B] dark:bg-[#0A1328]">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Published Tutorials ({content.tutorials.length})
            </h3>
            {content.tutorials.length === 0 ? (
              <p className="py-10 text-center text-xs text-slate-400">
                No tutorials yet. Click "+ Load Sample Tutorials" or paste a YouTube link on the left.
              </p>
            ) : (
              <ul className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {content.tutorials.map((t) => (
                  <li
                    key={t.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 dark:border-[#172544] dark:bg-[#050A17]"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {t.title}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {t.subjectId} · {t.chapterTitle} · {t.duration}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/api/admin/tutorials/${t.id}`, {
                          method: 'DELETE',
                        });
                        await refreshContent();
                      }}
                      className="cursor-pointer p-1.5 text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Chapters */}
      {activeTab === 'chapters' && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setFeedback(null);
            try {
              await apiRequest('/api/admin/chapters', {
                method: 'POST',
                body: JSON.stringify({
                  subjectId: chapSubject,
                  title: chapTitle,
                  titleMr: chapTitleMr || chapTitle,
                  difficulty: chapDifficulty,
                  summary: chapSummary,
                  summaryMr: chapSummary,
                }),
              });
              await refreshContent();
              setChapTitle('');
              setChapTitleMr('');
              setChapSummary('');
              setFeedback({ type: 'ok', text: 'Chapter added to SSC subject.' });
            } catch (err) {
              setFeedback({
                type: 'err',
                text: err instanceof Error ? err.message : 'Failed to add chapter.',
              });
            }
          }}
          className="max-w-2xl space-y-3 rounded-3xl border border-slate-200 bg-white p-5 dark:border-[#1B2B4B] dark:bg-[#0A1328]"
        >
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Add Chapter to SSC Subject
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            <select
              value={chapSubject}
              onChange={(e) => setChapSubject(e.target.value as SscSubjectId)}
              className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            >
              {content.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <select
              value={chapDifficulty}
              onChange={(e) => setChapDifficulty(e.target.value as DifficultyLevel)}
              className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="Chapter title (English)"
            value={chapTitle}
            onChange={(e) => setChapTitle(e.target.value)}
            required
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
          />
          <input
            type="text"
            placeholder="Chapter title (Marathi, optional)"
            value={chapTitleMr}
            onChange={(e) => setChapTitleMr(e.target.value)}
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
          />
          <textarea
            rows={3}
            placeholder="Chapter summary & key notes…"
            value={chapSummary}
            onChange={(e) => setChapSummary(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
          />
          <button
            type="submit"
            className="h-10 cursor-pointer rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] px-5 text-xs font-semibold text-white"
          >
            Add Chapter
          </button>
        </form>
      )}

      {/* Tab 4: Quiz & Questions */}
      {activeTab === 'questions' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setFeedback(null);
              try {
                await apiRequest('/api/admin/questions', {
                  method: 'POST',
                  body: JSON.stringify({
                    subjectId: qSubject,
                    chapterTitle: qChapter || 'General',
                    kind: qKind,
                    difficulty: qDifficulty,
                    marks: Number(qMarks),
                    question: qText,
                    options: qKind === 'mcq' ? [qOptA, qOptB, qOptC, qOptD] : undefined,
                    correctOptionIndex: qKind === 'mcq' ? Number(qCorrectIdx) : undefined,
                    solution: qSolution,
                  }),
                });
                await refreshContent();
                setQText('');
                setQOptA('');
                setQOptB('');
                setQOptC('');
                setQOptD('');
                setQSolution('');
                setFeedback({ type: 'ok', text: 'Question added to Question Bank & Practice Tests.' });
              } catch (err) {
                setFeedback({
                  type: 'err',
                  text: err instanceof Error ? err.message : 'Failed to save question.',
                });
              }
            }}
            className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-[#1B2B4B] dark:bg-[#0A1328]"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Add Practice Question / MCQ
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={qSubject}
                onChange={(e) => setQSubject(e.target.value as SscSubjectId)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              >
                {content.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Chapter title"
                value={qChapter}
                onChange={(e) => setQChapter(e.target.value)}
                required
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <select
                value={qKind}
                onChange={(e) => setQKind(e.target.value as QuestionKind)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              >
                <option value="mcq">MCQ</option>
                <option value="short">Short Answer</option>
                <option value="long">Long Answer</option>
              </select>
              <select
                value={qDifficulty}
                onChange={(e) => setQDifficulty(e.target.value as DifficultyLevel)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
              <input
                type="number"
                min="1"
                max="10"
                value={qMarks}
                onChange={(e) => setQMarks(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Enter question…"
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            {qKind === 'mcq' && (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Option A"
                    value={qOptA}
                    onChange={(e) => setQOptA(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
                  />
                  <input
                    type="text"
                    placeholder="Option B"
                    value={qOptB}
                    onChange={(e) => setQOptB(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
                  />
                  <input
                    type="text"
                    placeholder="Option C"
                    value={qOptC}
                    onChange={(e) => setQOptC(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
                  />
                  <input
                    type="text"
                    placeholder="Option D"
                    value={qOptD}
                    onChange={(e) => setQOptD(e.target.value)}
                    required
                    className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
                  />
                </div>
                <select
                  value={qCorrectIdx}
                  onChange={(e) => setQCorrectIdx(e.target.value)}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
                >
                  <option value="0">Correct Option: A</option>
                  <option value="1">Correct Option: B</option>
                  <option value="2">Correct Option: C</option>
                  <option value="3">Correct Option: D</option>
                </select>
              </div>
            )}
            <textarea
              rows={2}
              placeholder="Step-by-step solution / explanation…"
              value={qSolution}
              onChange={(e) => setQSolution(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <button
              type="submit"
              className="h-10 w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-xs font-semibold text-white"
            >
              Add Question
            </button>
          </form>

          <div className="space-y-2.5 rounded-3xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-[#1B2B4B] dark:bg-[#0A1328]">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Question Bank ({content.questions.length})
            </h3>
            <ul className="space-y-2 max-h-[430px] overflow-y-auto pr-1">
              {content.questions.slice(0, 25).map((q) => (
                <li
                  key={q.id}
                  className="flex items-start justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 dark:border-[#172544] dark:bg-[#050A17]"
                >
                  <div className="min-w-0">
                    <div className="line-clamp-1 text-xs font-bold text-slate-900 dark:text-white">
                      {q.question}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {q.subjectId} · {q.kind.toUpperCase()} · {q.difficulty}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await apiRequest(`/api/admin/questions/${q.id}`, {
                        method: 'DELETE',
                      });
                      await refreshContent();
                    }}
                    className="cursor-pointer p-1 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 5: Daily Updates & Announcements */}
      {activeTab === 'updates' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setFeedback(null);
              try {
                await apiRequest('/api/admin/daily-updates', {
                  method: 'PUT',
                  body: JSON.stringify({
                    wordOfTheDay: {
                      ...content.dailyUpdates.wordOfTheDay,
                      word: wordText,
                      meaning: wordMeaning,
                      marathiMeaning: wordMarathi,
                    },
                    scienceFact: {
                      ...content.dailyUpdates.scienceFact,
                      title: factTitle,
                      detail: factDetail,
                    },
                    studyTip: {
                      title: tipTitle,
                      detail: tipDetail,
                    },
                  }),
                });
                await refreshContent();
                setFeedback({ type: 'ok', text: 'Daily educational updates saved.' });
              } catch (err) {
                setFeedback({
                  type: 'err',
                  text: err instanceof Error ? err.message : 'Failed to update daily feed.',
                });
              }
            }}
            className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 dark:border-[#1B2B4B] dark:bg-[#0A1328]"
          >
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Newspaper className="h-4 w-4 text-[#0284C7]" />
              <span>Edit Daily Educational Content</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Word of the Day"
                value={wordText}
                onChange={(e) => setWordText(e.target.value)}
                className="h-9 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
              <input
                type="text"
                placeholder="Marathi meaning"
                value={wordMarathi}
                onChange={(e) => setWordMarathi(e.target.value)}
                className="h-9 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
            </div>
            <input
              type="text"
              placeholder="Word meaning"
              value={wordMeaning}
              onChange={(e) => setWordMeaning(e.target.value)}
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <input
              type="text"
              placeholder="Science fact title"
              value={factTitle}
              onChange={(e) => setFactTitle(e.target.value)}
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <textarea
              rows={2}
              placeholder="Science fact detail"
              value={factDetail}
              onChange={(e) => setFactDetail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <input
              type="text"
              placeholder="Study tip title"
              value={tipTitle}
              onChange={(e) => setTipTitle(e.target.value)}
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <textarea
              rows={2}
              placeholder="Study tip detail"
              value={tipDetail}
              onChange={(e) => setTipDetail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
            />
            <button
              type="submit"
              className="h-10 w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-xs font-semibold text-white"
            >
              Update Daily Feed
            </button>
          </form>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 dark:border-[#1B2B4B] dark:bg-[#0A1328]">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setFeedback(null);
                try {
                  await apiRequest('/api/admin/announcements', {
                    method: 'POST',
                    body: JSON.stringify({
                      title: annTitle,
                      body: annBody,
                      tag: annTag,
                      linkUrl: annUrl || undefined,
                      linkLabel: annUrl ? 'Open Link' : undefined,
                    }),
                  });
                  await refreshContent();
                  setAnnTitle('');
                  setAnnBody('');
                  setAnnUrl('');
                  setFeedback({ type: 'ok', text: 'Announcement published.' });
                } catch (err) {
                  setFeedback({
                    type: 'err',
                    text: err instanceof Error ? err.message : 'Failed to publish announcement.',
                  });
                }
              }}
              className="space-y-2.5"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Manage Announcements
              </h3>
              <input
                type="text"
                placeholder="Announcement headline"
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                required
                className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
              <textarea
                rows={2}
                placeholder="Announcement details"
                value={annBody}
                onChange={(e) => setAnnBody(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={annTag}
                  onChange={(e) =>
                    setAnnTag(
                      e.target.value as 'Exam Alert' | 'Study Resource' | 'Platform Update'
                    )
                  }
                  className="h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
                >
                  <option value="Exam Alert">Exam Alert</option>
                  <option value="Study Resource">Study Resource</option>
                  <option value="Platform Update">Platform Update</option>
                </select>
                <input
                  type="url"
                  placeholder="Optional reference URL"
                  value={annUrl}
                  onChange={(e) => setAnnUrl(e.target.value)}
                  className="h-9 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="h-9 w-full cursor-pointer rounded-xl bg-[#1E3A8A] text-xs font-semibold text-white"
              >
                Publish Announcement
              </button>
            </form>

            <ul className="space-y-2 border-t border-slate-100 pt-3 dark:border-[#172544]">
              {content.announcements.map((a) => (
                <li
                  key={a.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-[#172544] dark:bg-[#050A17]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {a.title}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {a.tag} · {a.date}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await apiRequest(`/api/admin/announcements/${a.id}`, {
                        method: 'DELETE',
                      });
                      await refreshContent();
                    }}
                    className="cursor-pointer p-1 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

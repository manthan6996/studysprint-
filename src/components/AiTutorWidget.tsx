import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}

export interface TutorContextPayload {
  subject?: string;
  chapter?: string;
  prefillPrompt?: string;
  nonce: number;
}

interface AiTutorWidgetProps {
  externalContext: TutorContextPayload | null;
  forceOpenNonce?: number;
  forceCloseNonce?: number;
  onStartMiniTour?: () => void;
  showDetails?: boolean;
  onToggleDetails?: () => void;
  demoDataEnabled: boolean;
  onToggleDemoData: () => void;
}

const SUGGESTED_PROMPTS = [
  'Explain Pythagoras Theorem step-by-step for SSC Geometry',
  'Solve x² − 5x + 6 = 0 by formula method with steps',
  'Explain Anomalous Behaviour of Water in simple Marathi',
  'Give 3 SSC Science MCQs on Gravitation with explanations',
];

const TUTOR_HISTORY_KEY = 'studysprint_ai_tutor_history_v1';
const TUTOR_LANG_KEY = 'studysprint_ai_tutor_lang_v1';

function loadTutorMessages(): TutorMessage[] {
  try {
    const raw = localStorage.getItem(TUTOR_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (m): m is TutorMessage =>
          Boolean(m) &&
          typeof m.id === 'string' &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string'
      )
      .slice(-40);
  } catch {
    return [];
  }
}

function loadTutorLanguage(): 'English' | 'Marathi' | 'Hindi' {
  try {
    const val = localStorage.getItem(TUTOR_LANG_KEY);
    if (val === 'Marathi' || val === 'Hindi' || val === 'English') return val;
  } catch {
    // ignore
  }
  return 'English';
}

export function AiTutorWidget({
  externalContext,
  forceOpenNonce = 0,
  forceCloseNonce = 0,
  onStartMiniTour,
  demoDataEnabled,
  onToggleDemoData,
}: AiTutorWidgetProps) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<'English' | 'Marathi' | 'Hindi'>(() =>
    loadTutorLanguage()
  );
  const [subject, setSubject] = useState<string>('');
  const [chapter, setChapter] = useState<string>('');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<TutorMessage[]>(() => loadTutorMessages());
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TUTOR_HISTORY_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem(TUTOR_LANG_KEY, language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('.driver-popover')) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!externalContext) return;
    setOpen(true);
    if (externalContext.subject) setSubject(externalContext.subject);
    if (externalContext.chapter) setChapter(externalContext.chapter);
    if (externalContext.prefillPrompt) setInput(externalContext.prefillPrompt);
  }, [externalContext]);

  useEffect(() => {
    if (forceOpenNonce > 0) setOpen(true);
  }, [forceOpenNonce]);

  useEffect(() => {
    if (forceCloseNonce > 0) setOpen(false);
  }, [forceCloseNonce]);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    setErrorMsg('');
    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 35_000);

      const response = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          messages: messages.slice(-8).map((m) => ({ role: m.role, text: m.text })),
          language,
          subject: subject || undefined,
          chapter: chapter || undefined,
        }),
      });
      window.clearTimeout(timeoutId);

      const raw = await response.text();
      let data: { reply?: string; error?: string } = {};
      try {
        data = raw ? (JSON.parse(raw) as { reply?: string; error?: string }) : {};
      } catch {
        throw new Error(
          response.ok
            ? 'Received an invalid response format from the server.'
            : `Server returned status ${response.status}. Please try again.`
        );
      }

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Failed to get an answer from SSC AI Tutor.');
      }

      const assistantMsg: TutorMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorMsg('The request timed out. Please try a shorter question or try again.');
      } else {
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to connect to the AI Tutor service.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      {/* Floating Action Row: SSC AI Tutor + Hide/Show Details Toggle (Bottom-Right across every page) */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-nowrap items-center gap-2 sm:bottom-6 sm:right-6 sm:gap-2.5">
        <AnimatePresence>
          {!open && (
            <motion.div
              key="ai-tutor-action-row"
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_PREMIUM }}
              className="flex flex-nowrap items-center gap-2 sm:gap-2.5"
            >
              <button
                type="button"
                data-tour="ai-tutor-fab"
                onClick={() => setOpen(true)}
                aria-label="Open SSC AI Tutor"
                className="group inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-3.5 text-xs font-bold text-white shadow-xl shadow-sky-950/35 electric-cta sm:h-13 sm:gap-2.5 sm:px-4.5 sm:text-sm"
              >
                <Bot className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                <span>SSC AI Tutor</span>
              </button>

              <button
                type="button"
                onClick={onToggleDemoData}
                aria-pressed={demoDataEnabled}
                aria-label={demoDataEnabled ? 'DEMO DATA: ON. Click to hide sample data.' : 'DEMO DATA: OFF. Click to show sample data.'}
                data-testid="toggle-demo-data-button"
                className={`glass-surface btn-premium inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-xs font-bold shadow-xl sm:h-13 sm:gap-2.5 sm:px-4.5 sm:text-sm ${
                  demoDataEnabled
                    ? 'border-sky-400/70 text-[#1E3A8A] shadow-sky-900/20 hover:border-sky-400 hover:bg-sky-50/90 dark:border-sky-400/55 dark:text-sky-200 dark:shadow-sky-950/50 dark:hover:border-sky-300/80 dark:hover:bg-[#0E1E44]'
                    : 'border-slate-300/90 text-slate-600 shadow-slate-900/15 hover:border-sky-400/60 hover:text-[#1E3A8A] dark:border-slate-600/60 dark:text-slate-300 dark:shadow-slate-950/50 dark:hover:border-sky-400/50 dark:hover:text-sky-200'
                }`}
              >
                {demoDataEnabled ? (
                  <Eye className="h-4 w-4 shrink-0 text-[#0284C7] sm:h-5 sm:w-5 dark:text-sky-300" aria-hidden="true" />
                ) : (
                  <EyeOff className="h-4 w-4 shrink-0 text-slate-400 sm:h-5 sm:w-5 dark:text-slate-400" aria-hidden="true" />
                )}
                <span>{demoDataEnabled ? 'DEMO DATA: ON' : 'DEMO DATA: OFF'}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Drawer / Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            data-tour="ai-tutor-dialog"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE_PREMIUM }}
            role="dialog"
            aria-label="SSC AI Tutor Chat"
            className="glass-surface fixed bottom-3 right-3 left-3 z-50 flex max-h-[82vh] flex-col overflow-hidden rounded-3xl shadow-2xl sm:left-auto sm:bottom-5 sm:right-5 sm:w-[430px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#1E3A8A] via-[#5B21B6] to-[#0284C7] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
                  <Bot className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold leading-tight">SSC AI Tutor</h3>
                  <p className="text-[11px] text-sky-100">
                    English · मराठी · हिंदी Explanations
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {onStartMiniTour && (
                  <button
                    type="button"
                    onClick={onStartMiniTour}
                    title="How does SSC AI Tutor work?"
                    aria-label="How does SSC AI Tutor work?"
                    className="cursor-pointer rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
                  >
                    <HelpCircle className="h-4 w-4" />
                  </button>
                )}
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([]);
                      setErrorMsg('');
                      try {
                        localStorage.removeItem(TUTOR_HISTORY_KEY);
                      } catch {
                        // ignore
                      }
                    }}
                    title="Clear conversation"
                    aria-label="Clear conversation"
                    className="cursor-pointer rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close SSC AI Tutor"
                  className="cursor-pointer rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Language + Active Context Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-3.5 py-2 dark:border-[#172544] dark:bg-[#050A17]">
              <div className="flex items-center gap-1">
                {(['English', 'Marathi', 'Hindi'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      language === lang
                        ? 'bg-[#1E3A8A] text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-[#132242]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {subject && (
                <button
                  type="button"
                  onClick={() => {
                    setSubject('');
                    setChapter('');
                  }}
                  title="Clear chapter focus"
                  className="inline-flex max-w-[170px] cursor-pointer items-center gap-1 truncate rounded-lg border border-purple-200 bg-purple-50 px-2 py-0.5 text-[10px] font-semibold text-[#6D28D9] dark:border-violet-500/35 dark:bg-violet-950/40 dark:text-violet-300"
                >
                  <span className="truncate">{subject}</span>
                  <X className="h-3 w-3 shrink-0" />
                </button>
              )}
            </div>

            {/* Message Thread */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 min-h-[260px]">
              {messages.length === 0 ? (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-[#172544] dark:bg-[#050A17] dark:text-slate-300">
                    <span className="inline-flex items-center gap-1 font-bold text-[#1E3A8A] dark:text-sky-300">
                      <Sparkles className="h-3.5 w-3.5" /> Ask any Class 10 SSC doubt!
                    </span>
                    <p className="mt-1">
                      Get step-by-step Maths solutions, Science concepts, Grammar rules, chapter summaries, or practice MCQs in English, Marathi, or Hindi.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Suggested questions:
                    </div>
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="block w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50/60 dark:border-[#172544] dark:bg-[#070F24] dark:text-slate-200 dark:hover:border-sky-500/40"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-[#1E3A8A] to-[#4F46E5] text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-800 dark:border-[#172544] dark:bg-[#050A17] dark:text-slate-100'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.role === 'assistant' && (
                      <button
                        type="button"
                        onClick={() => void handleCopy(msg.id, msg.text)}
                        className="mt-1 inline-flex cursor-pointer items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy answer</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                ))
              )}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-500" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-500 [animation-delay:300ms]" />
                  </span>
                  <span>SSC AI Tutor is preparing step-by-step explanation…</span>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-500/35 dark:bg-rose-950/40 dark:text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
              <div ref={listEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage();
              }}
              className="flex items-center gap-2 border-t border-slate-100 bg-white p-3 dark:border-[#172544] dark:bg-[#0A1328]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask in ${language} (Maths, Science, English…)…`}
                aria-label="Ask SSC AI Tutor"
                className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none dark:border-[#1E325C] dark:bg-[#050A17] dark:text-white"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-white disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_PLATFORM_CONTENT } from './src/data/sscSeedData.ts';
import type {
  DailyEducationalUpdates,
  PlatformAnnouncement,
  PlatformContent,
  QuestionBankItem,
  SamplePaper,
  SscChapter,
  SscSubject,
  VideoTutorial,
} from './src/types/ssc.ts';
import { extractYouTubeId, sanitizeExternalHttpUrl } from './src/utils/youtube.ts';

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const STORE_PATH = path.resolve(DATA_DIR, 'platform-store.json');

interface PersistedStore {
  content: PlatformContent;
}

const VERIFIED_SAMPLE_TUTORIALS: Omit<VideoTutorial, 'createdAt'>[] = [
  {
    id: 'sample-vid-maths1-ch1',
    subjectId: 'maths-1',
    chapterId: 'm1-1',
    chapterTitle: '1. Linear Equations in Two Variables',
    title: 'Linear Equations in Two Variables — Practice Set 1.1 (Class 10 Algebra)',
    youtubeUrl: 'https://www.youtube.com/watch?v=cHrQRqN5s9o',
    youtubeId: 'cHrQRqN5s9o',
    duration: '42:15',
    description:
      'Step-by-step Maharashtra SSC Class 10 Algebra walkthrough covering Practice Set 1.1 simultaneous linear equations.',
  },
  {
    id: 'sample-vid-maths2-ch2',
    subjectId: 'maths-2',
    chapterId: 'm2-2',
    chapterTitle: '2. Pythagoras Theorem',
    title: 'Pythagoras Theorem One-Shot Revision (Class 10 Geometry)',
    youtubeUrl: 'https://www.youtube.com/watch?v=ReaXS5I9PB0',
    youtubeId: 'ReaXS5I9PB0',
    duration: '55:00',
    description:
      'Complete Class 10 SSC Geometry revision covering Pythagorean triplets, similarity of right triangles, and board proofs.',
  },
  {
    id: 'sample-vid-sci1-ch1',
    subjectId: 'science-1',
    chapterId: 's1-1',
    chapterTitle: '1. Gravitation',
    title: 'Gravitation One-Shot Class 10 Science Part 1 (Maharashtra Board)',
    youtubeUrl: 'https://www.youtube.com/watch?v=V50bHyqxqPE',
    youtubeId: 'V50bHyqxqPE',
    duration: '48:30',
    description:
      'Kepler’s laws, Newton’s universal law of gravitation, acceleration due to gravity (g), and escape velocity explained clearly.',
  },
];

function ensureStorageDirs(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function cloneInitialContent(): PlatformContent {
  return JSON.parse(JSON.stringify(INITIAL_PLATFORM_CONTENT)) as PlatformContent;
}

function loadStore(): PersistedStore {
  ensureStorageDirs();
  if (!fs.existsSync(STORE_PATH)) {
    const initial: PersistedStore = { content: cloneInitialContent() };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as PersistedStore;
    if (!parsed || !parsed.content || !Array.isArray(parsed.content.subjects)) {
      return { content: cloneInitialContent() };
    }
    return { content: parsed.content };
  } catch {
    return { content: cloneInitialContent() };
  }
}

function saveStore(nextStore: PersistedStore): void {
  ensureStorageDirs();
  const tmpPath = `${STORE_PATH}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(nextStore, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

const store: PersistedStore = loadStore();

function asNonEmptyString(val: unknown, maxLen = 4000): string | null {
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  if (!trimmed || trimmed.length > maxLen) return null;
  return trimmed;
}

function extractInteractionText(interaction: unknown): string {
  if (!interaction || typeof interaction !== 'object') return '';
  const obj = interaction as {
    output_text?: unknown;
    outputs?: unknown;
  };
  if (typeof obj.output_text === 'string' && obj.output_text.trim()) {
    return obj.output_text.trim();
  }
  if (Array.isArray(obj.outputs)) {
    const parts: string[] = [];
    for (const item of obj.outputs) {
      if (item && typeof item === 'object') {
        const record = item as { text?: unknown; content?: unknown };
        if (typeof record.text === 'string' && record.text.trim()) {
          parts.push(record.text.trim());
        } else if (Array.isArray(record.content)) {
          for (const block of record.content) {
            if (block && typeof block === 'object' && typeof (block as { text?: unknown }).text === 'string') {
              parts.push(((block as { text: string }).text).trim());
            }
          }
        }
      }
    }
    return parts.join('\n').trim();
  }
  return '';
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '16mb' }));

  // Public content endpoint
  app.get('/api/content', (_req: Request, res: Response) => {
    res.json(store.content);
  });

  // Serve validated uploaded PDFs safely
  app.get('/api/uploads/:filename', (req: Request, res: Response) => {
    const rawName = String(req.params.filename || '');
    const safeName = path.basename(rawName);
    if (!/^[a-zA-Z0-9._-]+\.pdf$/i.test(safeName)) {
      res.status(400).json({ error: 'Invalid PDF filename.' });
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, safeName);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'PDF file not found.' });
      return;
    }
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${safeName}"`);
    res.sendFile(resolved);
  });

  // Gemini AI Tutor endpoint via Interactions API (server-side only)
  app.post('/api/tutor/chat', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured in server secrets. Add GEMINI_API_KEY in Settings > Secrets to enable the SSC AI Tutor.',
      });
      return;
    }

    const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const userMessage = asNonEmptyString(req.body?.message, 4000);
    if (!userMessage) {
      res.status(400).json({ error: 'Please enter a study question.' });
      return;
    }

    const language =
      req.body?.language === 'Marathi' || req.body?.language === 'Hindi'
        ? req.body.language
        : 'English';
    const subjectContext = asNonEmptyString(req.body?.subject, 120);
    const chapterContext = asNonEmptyString(req.body?.chapter, 180);

    const historyLines = rawMessages
      .slice(-8)
      .filter(
        (m: unknown): m is { role: string; text: string } =>
          Boolean(m) &&
          typeof (m as { role?: unknown }).role === 'string' &&
          typeof (m as { text?: unknown }).text === 'string'
      )
      .map(
        (m: { role: string; text: string }) =>
          `${m.role === 'assistant' ? 'Tutor' : 'Student'}: ${m.text.slice(0, 1200)}`
      );

    const contextHeader = [
      subjectContext ? `Selected Subject: ${subjectContext}` : null,
      chapterContext ? `Selected Chapter: ${chapterContext}` : null,
      `Preferred Explanation Language: ${language}`,
    ]
      .filter(Boolean)
      .join('\n');

    const promptInput = [
      contextHeader ? `[Study Context]\n${contextHeader}` : null,
      historyLines.length > 0 ? `[Recent Conversation]\n${historyLines.join('\n')}` : null,
      `[Current Student Question]\n${userMessage}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    const systemInstruction = `You are "SSC AI Tutor", a helpful, accurate study assistant for Maharashtra State Board Class 10 (SSC) students in StudySprint.
Subjects: English, Marathi (Aksharbharati), Hindi (Lokbharati), Mathematics Part 1 (Algebra), Mathematics Part 2 (Geometry), Science & Technology Part 1, Science & Technology Part 2, History & Political Science, and Geography.

Response rules:
1. Explain concepts clearly step-by-step in ${language} (use Devanagari script for Marathi/Hindi along with key English board terms).
2. Write clean plain text with numbered steps and normal Unicode math symbols (like x², √, °, Δ, ±, π) instead of raw LaTeX dollar-sign markup.
3. Keep answers focused, accurate to Balbharati Class 10 syllabus, and practical for SSC board exams.
4. Never invent fake official MSBSHSE dates, circular numbers, or external URLs.`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: promptInput,
        system_instruction: systemInstruction,
        store: false,
      });

      const replyText = extractInteractionText(interaction);
      if (!replyText) {
        res.status(502).json({
          error: 'The AI Tutor returned an empty response. Please try asking again.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach Gemini AI Tutor right now.';
      res.status(502).json({ error: message });
    }
  });

  // --- Content Management Endpoints (No password gate) ---

  app.post('/api/admin/upload-pdf', (req: Request, res: Response) => {
    const filenameRaw = asNonEmptyString(req.body?.filename, 140) || 'study-material.pdf';
    const base64Raw = typeof req.body?.base64Data === 'string' ? req.body.base64Data : '';
    const cleanedBase64 = base64Raw.replace(/^data:application\/pdf;base64,/, '').trim();
    if (!cleanedBase64) {
      res.status(400).json({ error: 'PDF file data is missing.' });
      return;
    }

    const buffer = Buffer.from(cleanedBase64, 'base64');
    if (buffer.length === 0 || buffer.length > 10 * 1024 * 1024) {
      res.status(400).json({ error: 'PDF size must be between 1 byte and 10 MB.' });
      return;
    }

    if (buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      res.status(400).json({ error: 'Uploaded file is not a valid PDF document.' });
      return;
    }

    const baseSlug =
      filenameRaw
        .replace(/\.pdf$/i, '')
        .replace(/[^a-zA-Z0-9_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48) || 'ssc-material';
    const safeFilename = `${baseSlug}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}.pdf`;
    const targetPath = path.resolve(UPLOADS_DIR, safeFilename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid upload destination.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    res.status(201).json({ url: `/api/uploads/${safeFilename}`, filename: safeFilename });
  });

  app.post('/api/admin/sample-papers', (req: Request, res: Response) => {
    const title = asNonEmptyString(req.body?.title, 160);
    const subjectId = asNonEmptyString(req.body?.subjectId, 40) as SamplePaper['subjectId'] | null;
    const difficulty =
      req.body?.difficulty === 'Easy' || req.body?.difficulty === 'Hard'
        ? req.body.difficulty
        : 'Medium';
    const durationMinutes = Math.min(180, Math.max(5, Number(req.body?.durationMinutes) || 30));
    const totalMarks = Math.min(100, Math.max(5, Number(req.body?.totalMarks) || 20));
    const yearLabel = asNonEmptyString(req.body?.yearLabel, 60) || 'Practice Paper';
    const description = asNonEmptyString(req.body?.description, 600) || '';
    const pdfUrlRaw = asNonEmptyString(req.body?.pdfUrl, 300);

    if (!title || !subjectId || !store.content.subjects.some((s) => s.id === subjectId)) {
      res.status(400).json({ error: 'Valid title and SSC subject are required.' });
      return;
    }

    let safePdfUrl: string | undefined;
    if (pdfUrlRaw) {
      if (
        pdfUrlRaw.startsWith('/api/uploads/') &&
        /^\/api\/uploads\/[a-zA-Z0-9._-]+\.pdf$/i.test(pdfUrlRaw)
      ) {
        safePdfUrl = pdfUrlRaw;
      } else {
        const sanitized = sanitizeExternalHttpUrl(pdfUrlRaw);
        if (!sanitized) {
          res.status(400).json({
            error: 'PDF URL must be an uploaded PDF path or valid http/https URL.',
          });
          return;
        }
        safePdfUrl = sanitized;
      }
    }

    const subjectQuestionIds = store.content.questions
      .filter((q) => q.subjectId === subjectId)
      .map((q) => q.id);

    const paper: SamplePaper = {
      id: `sp-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      title,
      subjectId,
      difficulty,
      durationMinutes,
      totalMarks,
      yearLabel,
      description,
      pdfUrl: safePdfUrl,
      questionIds: Array.isArray(req.body?.questionIds)
        ? req.body.questionIds.filter((id: unknown): id is string => typeof id === 'string')
        : subjectQuestionIds,
      createdAt: Date.now(),
    };

    store.content.samplePapers.unshift(paper);
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.status(201).json(paper);
  });

  app.delete('/api/admin/sample-papers/:id', (req: Request, res: Response) => {
    const id = req.params.id;
    const before = store.content.samplePapers.length;
    store.content.samplePapers = store.content.samplePapers.filter((p) => p.id !== id);
    if (store.content.samplePapers.length === before) {
      res.status(404).json({ error: 'Sample paper not found.' });
      return;
    }
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/tutorials/load-samples', (_req: Request, res: Response) => {
    const existingIds = new Set(store.content.tutorials.map((t) => t.youtubeId));
    let addedCount = 0;
    for (const sample of VERIFIED_SAMPLE_TUTORIALS) {
      if (!existingIds.has(sample.youtubeId)) {
        store.content.tutorials.push({
          ...sample,
          createdAt: Date.now(),
        });
        addedCount += 1;
      }
    }
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.status(201).json({ addedCount, tutorials: store.content.tutorials });
  });

  app.post('/api/admin/tutorials', (req: Request, res: Response) => {
    const title = asNonEmptyString(req.body?.title, 180);
    const subjectId = asNonEmptyString(req.body?.subjectId, 40) as VideoTutorial['subjectId'] | null;
    const chapterTitle = asNonEmptyString(req.body?.chapterTitle, 160) || 'General Concept';
    const youtubeInput = asNonEmptyString(req.body?.youtubeUrl, 300);
    const duration = asNonEmptyString(req.body?.duration, 30) || '15:00';
    const description = asNonEmptyString(req.body?.description, 600) || '';

    if (!title || !subjectId || !store.content.subjects.some((s) => s.id === subjectId)) {
      res.status(400).json({ error: 'Valid title and subject are required.' });
      return;
    }
    if (!youtubeInput) {
      res.status(400).json({ error: 'A genuine YouTube URL or 11-character video ID is required.' });
      return;
    }
    const youtubeId = extractYouTubeId(youtubeInput);
    if (!youtubeId) {
      res.status(400).json({
        error: 'Invalid YouTube link. Please enter a valid youtube.com or youtu.be URL.',
      });
      return;
    }

    const tutorial: VideoTutorial = {
      id: `vid-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      subjectId,
      chapterId: asNonEmptyString(req.body?.chapterId, 80) || undefined,
      chapterTitle,
      title,
      youtubeUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
      youtubeId,
      duration,
      description,
      createdAt: Date.now(),
    };

    store.content.tutorials.unshift(tutorial);
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.status(201).json(tutorial);
  });

  app.delete('/api/admin/tutorials/:id', (req: Request, res: Response) => {
    const id = req.params.id;
    const before = store.content.tutorials.length;
    store.content.tutorials = store.content.tutorials.filter((t) => t.id !== id);
    if (store.content.tutorials.length === before) {
      res.status(404).json({ error: 'Tutorial not found.' });
      return;
    }
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/chapters', (req: Request, res: Response) => {
    const subjectId = asNonEmptyString(req.body?.subjectId, 40);
    const title = asNonEmptyString(req.body?.title, 180);
    const titleMr = asNonEmptyString(req.body?.titleMr, 180) || title || '';
    const summary = asNonEmptyString(req.body?.summary, 1500);
    const summaryMr = asNonEmptyString(req.body?.summaryMr, 1500) || summary || '';
    const difficulty =
      req.body?.difficulty === 'Easy' || req.body?.difficulty === 'Hard'
        ? req.body.difficulty
        : 'Medium';

    const subject = store.content.subjects.find((s) => s.id === subjectId);
    if (!subject || !title || !summary) {
      res.status(400).json({ error: 'Subject, chapter title, and summary are required.' });
      return;
    }

    const keyPoints = Array.isArray(req.body?.keyPoints)
      ? req.body.keyPoints.filter((k: unknown): k is string => typeof k === 'string' && k.trim().length > 0)
      : [];

    const newChapter: SscChapter = {
      id: `${subject.id}-ch-${Date.now()}`,
      subjectId: subject.id,
      number: subject.chapters.length + 1,
      title,
      titleMr,
      difficulty,
      summary,
      summaryMr,
      keyPoints: keyPoints.length > 0 ? keyPoints : [summary],
      keyPointsMr: keyPoints.length > 0 ? keyPoints : [summaryMr],
      textbookQA: [],
      importantQuestions: [],
    };

    subject.chapters.push(newChapter);
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.status(201).json(newChapter);
  });

  app.post('/api/admin/subjects', (req: Request, res: Response) => {
    const name = asNonEmptyString(req.body?.name, 100);
    const nameMr = asNonEmptyString(req.body?.nameMr, 100) || name || '';
    const shortName = asNonEmptyString(req.body?.shortName, 40) || name || '';
    const description = asNonEmptyString(req.body?.description, 400) || '';
    if (!name) {
      res.status(400).json({ error: 'Subject name is required.' });
      return;
    }
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') as SscSubject['id'];
    if (store.content.subjects.some((s) => s.id === slug)) {
      res.status(409).json({ error: 'A subject with that identifier already exists.' });
      return;
    }

    const newSubj: SscSubject = {
      id: slug,
      name,
      nameMr,
      shortName,
      mediumNote: 'Custom SSC Resource',
      boardCode: 'SSC',
      totalMarks: Number(req.body?.totalMarks) || 100,
      writtenMarks: Number(req.body?.writtenMarks) || 80,
      internalMarks: Number(req.body?.internalMarks) || 20,
      accentColor: '#4F46E5',
      description,
      chapters: [],
    };
    store.content.subjects.push(newSubj);
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.status(201).json(newSubj);
  });

  app.post('/api/admin/questions', (req: Request, res: Response) => {
    const subjectId = asNonEmptyString(req.body?.subjectId, 40) as QuestionBankItem['subjectId'] | null;
    const chapterTitle = asNonEmptyString(req.body?.chapterTitle, 140) || 'General';
    const question = asNonEmptyString(req.body?.question, 800);
    const solution = asNonEmptyString(req.body?.solution, 1200);
    const kind =
      req.body?.kind === 'short' || req.body?.kind === 'long' ? req.body.kind : 'mcq';
    const difficulty =
      req.body?.difficulty === 'Easy' || req.body?.difficulty === 'Hard'
        ? req.body.difficulty
        : 'Medium';
    const marks = Math.min(10, Math.max(1, Number(req.body?.marks) || 1));

    if (!subjectId || !question || !solution) {
      res.status(400).json({ error: 'Subject, question text, and solution are required.' });
      return;
    }

    let options: string[] | undefined;
    let correctOptionIndex: number | undefined;
    if (kind === 'mcq') {
      const rawOpts = Array.isArray(req.body?.options)
        ? req.body.options.map((o: unknown) => (typeof o === 'string' ? o.trim() : ''))
        : [];
      if (rawOpts.length !== 4 || rawOpts.some((o: string) => !o)) {
        res.status(400).json({ error: 'MCQ questions require 4 non-empty options.' });
        return;
      }
      const idx = Number(req.body?.correctOptionIndex);
      if (!Number.isInteger(idx) || idx < 0 || idx > 3) {
        res.status(400).json({ error: 'Correct option index must be between 0 and 3.' });
        return;
      }
      options = rawOpts;
      correctOptionIndex = idx;
    }

    const item: QuestionBankItem = {
      id: `q-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      subjectId,
      chapterTitle,
      difficulty,
      kind,
      marks,
      question,
      options,
      correctOptionIndex,
      solution,
    };

    store.content.questions.unshift(item);
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.status(201).json(item);
  });

  app.delete('/api/admin/questions/:id', (req: Request, res: Response) => {
    const id = req.params.id;
    const before = store.content.questions.length;
    store.content.questions = store.content.questions.filter((q) => q.id !== id);
    if (store.content.questions.length === before) {
      res.status(404).json({ error: 'Question not found.' });
      return;
    }
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.json({ ok: true });
  });

  app.put('/api/admin/daily-updates', (req: Request, res: Response) => {
    const body = req.body as Partial<DailyEducationalUpdates>;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid daily updates payload.' });
      return;
    }
    store.content.dailyUpdates = {
      ...store.content.dailyUpdates,
      ...body,
    };
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.json(store.content.dailyUpdates);
  });

  app.post('/api/admin/announcements', (req: Request, res: Response) => {
    const title = asNonEmptyString(req.body?.title, 180);
    const body = asNonEmptyString(req.body?.body, 800);
    const tag =
      req.body?.tag === 'Study Resource' || req.body?.tag === 'Platform Update'
        ? req.body.tag
        : 'Exam Alert';
    const linkRaw = asNonEmptyString(req.body?.linkUrl, 300);
    const linkUrl = linkRaw ? sanitizeExternalHttpUrl(linkRaw) ?? undefined : undefined;
    const linkLabel = asNonEmptyString(req.body?.linkLabel, 80) || undefined;

    if (!title || !body) {
      res.status(400).json({ error: 'Announcement title and description are required.' });
      return;
    }

    const item: PlatformAnnouncement = {
      id: `ann-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      title,
      body,
      tag,
      date: new Date().toISOString().slice(0, 10),
      linkUrl,
      linkLabel,
    };

    store.content.announcements.unshift(item);
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.status(201).json(item);
  });

  app.delete('/api/admin/announcements/:id', (req: Request, res: Response) => {
    const id = req.params.id;
    const before = store.content.announcements.length;
    store.content.announcements = store.content.announcements.filter((a) => a.id !== id);
    if (store.content.announcements.length === before) {
      res.status(404).json({ error: 'Announcement not found.' });
      return;
    }
    store.content.updatedAt = Date.now();
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/reset-defaults', (_req: Request, res: Response) => {
    store.content = cloneInitialContent();
    saveStore(store);
    res.json(store.content);
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await import('vite');
    const viteServer = await vite.createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(viteServer.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StudySprint server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start StudySprint server:', err);
  process.exit(1);
});

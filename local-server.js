"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");
const { SEED_QUESTIONS } = require("./data/seed_questions");
const { EXTRA_VVI_QUESTIONS } = require("./data/extra_vvi_questions");
const { generateMathV2, generateReasoningV2 } = require("./data/procedural_engine");
const {
  detectSubject,
  detectLanguageStyle,
  solveDoubtFromBank,
  generateStudyNotes
} = require("./data/notes_and_doubt");

// Load .env file if present (zero-dependency parser)
const ENV_PATH = path.join(__dirname, ".env");
if (fs.existsSync(ENV_PATH)) {
  const lines = fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (key && process.env[key] === undefined) process.env[key] = val;
  }
}

const PORT = parseInt(process.env.PORT || "3000", 10);
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = path.join(__dirname, "data");
const DB_PATH = path.join(DATA_DIR, "abhyas.db");
const STARTED_AT = Date.now();

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ==================== SQLITE SETUP ====================
const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA synchronous = NORMAL;");
db.exec("PRAGMA busy_timeout = 5000;");

db.exec(`
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hash TEXT UNIQUE NOT NULL,
    subject TEXT NOT NULL,
    difficulty TEXT NOT NULL DEFAULT 'Medium',
    exam_tags TEXT NOT NULL DEFAULT '',
    q_en TEXT NOT NULL,
    q_hi TEXT NOT NULL,
    opts_en TEXT NOT NULL,
    opts_hi TEXT NOT NULL,
    answer INTEGER NOT NULL,
    exp_en TEXT NOT NULL,
    exp_hi TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT 'Smart Bank',
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS seen_questions (
    hash TEXT PRIMARY KEY,
    subject TEXT NOT NULL,
    seen_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exam TEXT NOT NULL,
    subject TEXT NOT NULL,
    language TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    negative_marking REAL NOT NULL DEFAULT 0,
    source TEXT NOT NULL,
    total INTEGER NOT NULL,
    correct INTEGER NOT NULL,
    wrong INTEGER NOT NULL,
    skipped INTEGER NOT NULL,
    marks REAL NOT NULL,
    max_marks REAL NOT NULL,
    accuracy INTEGER NOT NULL,
    time_taken_sec INTEGER NOT NULL DEFAULT 0,
    total_sec INTEGER NOT NULL DEFAULT 0,
    questions_json TEXT NOT NULL,
    answers_json TEXT NOT NULL,
    marked_json TEXT NOT NULL,
    subject_stats_json TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS active_session (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    payload_json TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS preferences (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS bookmarks (
    hash TEXT PRIMARY KEY,
    subject TEXT NOT NULL,
    difficulty TEXT NOT NULL DEFAULT 'Medium',
    question_json TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS doubts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    query TEXT NOT NULL,
    detected_subject TEXT NOT NULL,
    answer TEXT NOT NULL,
    explanation TEXT NOT NULL,
    tip TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );
`);

function safeJsonParse(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function stripDangerousKeys(obj, depth = 0) {
  if (depth > 8 || !obj || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) {
    return obj.map((v) => stripDangerousKeys(v, depth + 1));
  }
  const clean = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    clean[k] = stripDangerousKeys(v, depth + 1);
  }
  return clean;
}

function questionHash(qEn) {
  return crypto.createHash("sha256").update(String(qEn || "").trim().toLowerCase()).digest("hex").slice(0, 24);
}

const insertQuestionStmt = db.prepare(`
  INSERT OR IGNORE INTO questions
    (hash, subject, difficulty, exam_tags, q_en, q_hi, opts_en, opts_hi, answer, exp_en, exp_hi, source, created_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const markSeenStmt = db.prepare(`
  INSERT OR REPLACE INTO seen_questions (hash, subject, seen_at)
  VALUES (?, ?, ?)
`);

const updateQuestionSubjectStmt = db.prepare(`
  UPDATE questions SET subject = ?, difficulty = ?, exam_tags = ? WHERE hash = ? AND subject != ?
`);

function seedDatabase() {
  const now = Date.now();
  let inserted = 0;
  const allSeeds = [...SEED_QUESTIONS, ...EXTRA_VVI_QUESTIONS];
  for (const q of allSeeds) {
    const h = questionHash(q.en.question);
    const info = insertQuestionStmt.run(
      h,
      q.subject,
      q.difficulty || "Medium",
      q.examTags || "",
      q.en.question,
      q.hi.question,
      JSON.stringify(q.en.options),
      JSON.stringify(q.hi.options),
      q.answer,
      q.en.explanation,
      q.hi.explanation,
      "Verified VVI Bank",
      now
    );
    if (info.changes > 0) inserted++;
    else updateQuestionSubjectStmt.run(q.subject, q.difficulty || "Medium", q.examTags || "", h, q.subject);
  }
  return inserted;
}

const newlySeeded = seedDatabase();
const totalQuestionsRow = db.prepare("SELECT COUNT(*) AS cnt FROM questions").get();
console.log(`[Abhyas AI] Database ready (${totalQuestionsRow.cnt} questions, ${newlySeeded} newly seeded).`);

// ==================== AI PROVIDER DETECTION ====================
function getAIProvider() {
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()) return "gemini";
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim()) return "openai";
  return null;
}

// ==================== QUESTION HELPERS ====================
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function dbRowToItem(row) {
  return {
    id: row.id,
    subject: row.subject,
    difficulty: row.difficulty,
    source: row.source,
    en: {
      question: row.q_en,
      options: JSON.parse(row.opts_en),
      explanation: row.exp_en
    },
    hi: {
      question: row.q_hi,
      options: JSON.parse(row.opts_hi),
      explanation: row.exp_hi
    },
    answer: row.answer
  };
}

function formatQuestionForLanguage(item, language) {
  const en = item.en;
  const hi = item.hi;
  let question, options, explanation;
  if (language === "Hindi") {
    question = hi.question;
    options = hi.options.slice();
    explanation = hi.explanation;
  } else if (language === "English") {
    question = en.question;
    options = en.options.slice();
    explanation = en.explanation;
  } else {
    question = `${hi.question}\n${en.question}`;
    options = hi.options.map((h, i) => (h === en.options[i] ? h : `${h} / ${en.options[i]}`));
    explanation = `${hi.explanation}\n\n${en.explanation}`;
  }
  return {
    id: item.id || null,
    subject: item.subject || "General Knowledge",
    difficulty: item.difficulty || "Medium",
    question,
    options,
    answer: item.answer,
    explanation,
    en,
    hi
  };
}

function sanitizeAIQuestion(raw, fallbackSubject, fallbackDifficulty) {
  if (!raw || typeof raw !== "object") return null;
  const answer = Number(raw.answer);
  if (!Number.isInteger(answer) || answer < 0 || answer > 3) return null;

  const en = raw.en && typeof raw.en === "object" ? raw.en : null;
  const hi = raw.hi && typeof raw.hi === "object" ? raw.hi : null;
  if (!en || !hi) return null;
  if (typeof en.question !== "string" || typeof hi.question !== "string") return null;
  if (!Array.isArray(en.options) || en.options.length !== 4) return null;
  if (!Array.isArray(hi.options) || hi.options.length !== 4) return null;
  if (typeof en.explanation !== "string" || typeof hi.explanation !== "string") return null;

  return {
    subject: typeof raw.subject === "string" && raw.subject.trim() ? raw.subject.trim() : fallbackSubject,
    difficulty: typeof raw.difficulty === "string" ? raw.difficulty : fallbackDifficulty,
    source: "Live AI",
    en: {
      question: en.question.trim(),
      options: en.options.map((o) => String(o).trim()),
      explanation: en.explanation.trim()
    },
    hi: {
      question: hi.question.trim(),
      options: hi.options.map((o) => String(o).trim()),
      explanation: hi.explanation.trim()
    },
    answer
  };
}

function extractJSON(text) {
  if (!text) return null;
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {}
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) {
    try {
      return JSON.parse(fenced[1].trim());
    } catch {}
  }
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    try {
      return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
    } catch {}
  }
  return null;
}

async function generateWithAI(params) {
  const provider = getAIProvider();
  if (!provider) return null;

  const prompt = `You are an expert Indian competitive exam question setter.
Generate exactly ${params.count} unique, factually accurate multiple-choice questions for the exam "${params.exam}".
Subject: "${params.subject}" (${params.subject === "Mixed Mock" ? "mix General Knowledge, Mathematics, Reasoning, and General Science evenly" : "all questions strictly from this subject"}).
Difficulty: "${params.difficulty}".

Return ONLY valid JSON with this exact schema (no markdown, no commentary):
{
  "questions": [
    {
      "subject": "General Knowledge | Mathematics | Reasoning | General Science",
      "difficulty": "${params.difficulty}",
      "en": {
        "question": "Question text in English",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "explanation": "Clear concise explanation in English"
      },
      "hi": {
        "question": "Question text in Hindi (Devanagari)",
        "options": ["विकल्प A", "विकल्प B", "विकल्प C", "विकल्प D"],
        "explanation": "Clear concise explanation in Hindi"
      },
      "answer": 0
    }
  ]
}
"answer" must be an integer 0, 1, 2, or 3.`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 18000);
  try {
    let rawText = "";
    if (provider === "gemini") {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, responseMimeType: "application/json" }
        })
      });
      if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
      const data = await resp.json();
      rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } else {
      const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        signal: controller.signal,
        body: JSON.stringify({
          model,
          temperature: 0.7,
          response_format: { type: "json_object" },
          messages: [{ role: "user", content: prompt }]
        })
      });
      if (!resp.ok) throw new Error(`OpenAI HTTP ${resp.status}`);
      const data = await resp.json();
      rawText = data?.choices?.[0]?.message?.content || "";
    }

    const parsed = extractJSON(rawText);
    const list = Array.isArray(parsed?.questions) ? parsed.questions : [];
    const fallbackSubj = params.subject === "Mixed Mock" ? "General Knowledge" : params.subject;
    const valid = [];
    const now = Date.now();
    for (const item of list) {
      const clean = sanitizeAIQuestion(item, fallbackSubj, params.difficulty);
      if (!clean) continue;
      // Save generated AI questions into SQLite so the bank grows over time
      try {
        const res = insertQuestionStmt.run(
          questionHash(clean.en.question),
          clean.subject,
          clean.difficulty,
          params.exam,
          clean.en.question,
          clean.hi.question,
          JSON.stringify(clean.en.options),
          JSON.stringify(clean.hi.options),
          clean.answer,
          clean.en.explanation,
          clean.hi.explanation,
          "Live AI",
          now
        );
        if (res.lastInsertRowid) clean.id = Number(res.lastInsertRowid);
      } catch {}
      valid.push(clean);
    }
    return valid.length >= Math.min(3, params.count) ? valid.slice(0, params.count) : null;
  } catch (err) {
    console.warn("[Abhyas AI] Live AI fallback triggered:", err.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function callLLMText(prompt, expectJson = false) {
  const provider = getAIProvider();
  if (!provider) return null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    if (provider === "gemini") {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
      const body = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.5 }
      };
      if (expectJson) body.generationConfig.responseMimeType = "application/json";
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify(body)
      });
      if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
      const data = await resp.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    }
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const payload = {
      model,
      temperature: 0.5,
      messages: [{ role: "user", content: prompt }]
    };
    if (expectJson) payload.response_format = { type: "json_object" };
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      signal: controller.signal,
      body: JSON.stringify(payload)
    });
    if (!resp.ok) throw new Error(`OpenAI HTTP ${resp.status}`);
    const data = await resp.json();
    return data?.choices?.[0]?.message?.content || null;
  } catch (err) {
    console.warn("[Abhyas AI] Live AI helper fallback:", err.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

const SUBJECT_ORDER = [
  "Indian Polity",
  "History",
  "Geography",
  "Economy",
  "Current Affairs & Static GK",
  "General Knowledge",
  "General Science",
  "Mathematics",
  "Reasoning",
  "Computer Awareness",
  "English Language",
  "Hindi Grammar"
];

const GS_SUBJECTS = [
  "Indian Polity",
  "History",
  "Geography",
  "Economy",
  "Current Affairs & Static GK"
];

function subjectRank(s) {
  const idx = SUBJECT_ORDER.indexOf(s);
  return idx === -1 ? SUBJECT_ORDER.length : idx;
}

function sortSubjectWise(items) {
  return items
    .map((item, idx) => ({ item, idx, rank: subjectRank(item.subject || "General Knowledge") }))
    .sort((a, b) => a.rank - b.rank || a.idx - b.idx)
    .map((x) => x.item);
}

function buildSections(items) {
  const sections = [];
  for (let i = 0; i < items.length; i++) {
    const subj = items[i].subject || "General Knowledge";
    const last = sections[sections.length - 1];
    if (last && last.subject === subj) {
      last.end = i;
      last.count += 1;
    } else {
      sections.push({ subject: subj, start: i, end: i, count: 1 });
    }
  }
  return sections;
}

function selectQuestionsFromBank(params) {
  const { exam, subject, difficulty, count } = params;
  const allRows = db.prepare("SELECT * FROM questions").all();
  const seenRows = db.prepare("SELECT hash FROM seen_questions").all();
  const globalSeen = new Set(seenRows.map((r) => r.hash));

  const pickedHashes = new Set();
  const picked = [];
  let poolCycled = false;

  const isSubjectMatch = (r) => {
    if (subject === "Mixed Mock") return true;
    if (subject === "General Knowledge") return GS_SUBJECTS.includes(r.subject);
    return r.subject === subject;
  };
  const matchDiff = (r) => r.difficulty === difficulty;
  const matchExam = (r) => !exam || r.exam_tags.toLowerCase().includes(exam.toLowerCase());

  const subjectPool = allRows.filter(isSubjectMatch);
  const unseenCountBefore = subjectPool.filter((r) => !globalSeen.has(r.hash)).length;

  const addIfNew = (row) => {
    if (picked.length >= count) return false;
    const h = row.hash || questionHash(row.en?.question || row.q_en);
    if (pickedHashes.has(h)) return false;
    pickedHashes.add(h);
    picked.push(row.en ? row : dbRowToItem(row));
    return true;
  };

  const getRankedPool = (subjName) => {
    const base = allRows.filter((r) => r.subject === subjName && !globalSeen.has(r.hash));
    const exact = shuffle(base.filter((r) => matchDiff(r) && matchExam(r)));
    const diffOnly = shuffle(base.filter((r) => matchDiff(r) && !matchExam(r)));
    const rest = shuffle(base.filter((r) => !matchDiff(r)));
    return [...exact, ...diffOnly, ...rest];
  };

  const pickSectioned = (orderedSubjects, perSectionTarget) => {
    const pools = {};
    for (const s of orderedSubjects) pools[s] = getRankedPool(s);
    for (const s of orderedSubjects) {
      let taken = 0;
      for (const c of pools[s]) {
        if (taken >= perSectionTarget || picked.length >= count) break;
        if (addIfNew(c)) taken++;
      }
    }
    if (picked.length < count) {
      for (const s of orderedSubjects) {
        for (const c of pools[s]) {
          if (picked.length >= count) break;
          addIfNew(c);
        }
      }
    }
  };

  if (subject === "Mixed Mock") {
    const allGs = shuffle(GS_SUBJECTS);
    const extras = shuffle(["English Language", "Hindi Grammar", "Computer Awareness"]);
    const sectionCount = count <= 6 ? Math.min(3, Math.max(2, Math.ceil(count / 2))) : 5;
    const chosenSubjects = [];
    if (sectionCount === 2) {
      chosenSubjects.push(allGs[0], "Mathematics");
    } else if (sectionCount === 3) {
      chosenSubjects.push(allGs[0], "General Science", Math.random() < 0.5 ? "Mathematics" : "Reasoning");
    } else {
      chosenSubjects.push(allGs[0], "General Science", "Mathematics", "Reasoning", Math.random() < 0.65 ? allGs[1] : extras[0]);
    }
    const uniqueChosen = Array.from(new Set(chosenSubjects));
    const remainingPool = shuffle(SUBJECT_ORDER.filter((s) => s !== "General Knowledge" && !uniqueChosen.includes(s)));
    const orderedSections = [...uniqueChosen, ...remainingPool];
    const perSec = Math.max(2, Math.floor(count / uniqueChosen.length));
    const pools = {};
    for (const s of orderedSections) pools[s] = getRankedPool(s);

    uniqueChosen.forEach((s, idx) => {
      const target = idx === uniqueChosen.length - 1 ? Math.max(perSec, count - picked.length) : perSec;
      let taken = 0;
      for (const c of pools[s]) {
        if (taken >= target || picked.length >= count) break;
        if (addIfNew(c)) taken++;
      }
      if (taken < target && picked.length < count && (s === "Mathematics" || s === "Reasoning")) {
        let safety = 0;
        while (taken < target && picked.length < count && safety < 40) {
          safety++;
          const gen = s === "Mathematics" ? generateMathV2(difficulty) : generateReasoningV2(difficulty);
          const h = questionHash(gen.en.question);
          if (!globalSeen.has(h) && !pickedHashes.has(h)) {
            addIfNew({ ...gen, hash: h });
            taken++;
          }
        }
      }
    });

    if (picked.length < count) {
      for (const s of remainingPool) {
        for (const c of pools[s]) {
          if (picked.length >= count) break;
          addIfNew(c);
        }
      }
    }
  } else if (subject === "General Knowledge") {
    const shuffledGs = shuffle(GS_SUBJECTS);
    const perSec = Math.max(2, Math.ceil(count / Math.min(shuffledGs.length, Math.max(2, Math.ceil(count / 2)))));
    pickSectioned(shuffledGs, perSec);
  } else {
    // STRICT single-subject match — UNSEEN first, ranked by exact diff + exam tag
    const u1 = shuffle(subjectPool.filter((r) => !globalSeen.has(r.hash) && matchDiff(r) && matchExam(r)));
    const u2 = shuffle(subjectPool.filter((r) => !globalSeen.has(r.hash) && matchDiff(r) && !matchExam(r)));
    const u3 = shuffle(subjectPool.filter((r) => !globalSeen.has(r.hash) && !matchDiff(r)));
    [...u1, ...u2, ...u3].forEach(addIfNew);
  }

  // Synthesize fresh UNSEEN procedural questions for Mathematics, Reasoning, or Mixed Mock
  const textSeen = new Set([...globalSeen]);
  const pickedTextSeen = new Set(picked.map((p) => p.en.question.toLowerCase()));
  let safety = 0;
  while (picked.length < count && safety < 120) {
    safety++;
    let gen = null;
    if (subject === "Mathematics") gen = generateMathV2(difficulty);
    else if (subject === "Reasoning") gen = generateReasoningV2(difficulty);
    else if (subject === "Mixed Mock") gen = Math.random() < 0.5 ? generateMathV2(difficulty) : generateReasoningV2(difficulty);
    else break;
    const h = questionHash(gen.en.question);
    const low = gen.en.question.toLowerCase();
    if (!textSeen.has(h) && !pickedTextSeen.has(low)) {
      textSeen.add(h);
      pickedTextSeen.add(low);
      picked.push(gen);
    }
  }

  // Only if a non-procedural subject's ENTIRE unseen bank is exhausted, cycle least-recently-seen in THAT same subject
  if (picked.length < count && subjectPool.length > 0) {
    poolCycled = true;
    const seenTimeMap = new Map(
      db.prepare("SELECT hash, seen_at FROM seen_questions").all().map((r) => [r.hash, r.seen_at])
    );
    const ordered = subjectPool
      .filter((r) => !pickedHashes.has(r.hash))
      .sort((a, b) => (seenTimeMap.get(a.hash) || 0) - (seenTimeMap.get(b.hash) || 0));
    ordered.forEach(addIfNew);
  }

  // CRITICAL: NEVER scramble across subjects! Keep questions grouped strictly subject-wise.
  const orderedItems = sortSubjectWise(picked.slice(0, count));
  const sections = buildSections(orderedItems);

  // Persist every selected question hash as SEEN so it NEVER repeats next test!
  const now = Date.now();
  for (const item of orderedItems) {
    const h = questionHash(item.en.question);
    try { markSeenStmt.run(h, item.subject || subject, now); } catch {}
  }

  return {
    items: orderedItems,
    sections,
    meta: {
      totalInPool: subjectPool.length,
      unseenRemaining: Math.max(0, unseenCountBefore - orderedItems.filter((p) => p.source !== "Dynamic Engine").length),
      poolCycled,
      sectionCount: sections.length
    }
  };
}

// ==================== HTTP HELPERS ====================
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Permissions-Policy": "camera=(self), microphone=(), geolocation=(), payment=()",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' https://cdn.jsdelivr.net; worker-src 'self' blob: https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://cdn.jsdelivr.net https://tessdata.projectnaptha.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
};

// Sliding-window in-memory rate limiter (zero dependencies, bounded memory)
const rateBuckets = new Map();
function checkRateLimit(ip, bucket, maxReq, windowMs) {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  let arr = rateBuckets.get(key);
  if (!arr) {
    arr = [];
    rateBuckets.set(key, arr);
  }
  while (arr.length > 0 && now - arr[0] > windowMs) arr.shift();
  if (arr.length >= maxReq) {
    const retryAfter = Math.max(1, Math.ceil((windowMs - (now - arr[0])) / 1000));
    return { allowed: false, retryAfter };
  }
  arr.push(now);
  return { allowed: true, retryAfter: 0 };
}
// Clean stale rate limit buckets every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [k, arr] of rateBuckets.entries()) {
    while (arr.length > 0 && now - arr[0] > 120000) arr.shift();
    if (arr.length === 0) rateBuckets.delete(k);
  }
}, 300000).unref();

function getClientIp(req) {
  const raw = String(req.socket?.remoteAddress || "local");
  return raw.slice(0, 64);
}

function isSameOrigin(req) {
  const origin = req.headers["origin"];
  if (!origin) return true; // Non-browser / same-origin clients without Origin header
  try {
    const originHost = new URL(origin).host;
    const reqHost = String(req.headers["host"] || "");
    return originHost === reqHost;
  } catch {
    return false;
  }
}

function sendJSON(req, res, statusCode, data, extraHeaders = {}) {
  const payload = Buffer.from(JSON.stringify(data), "utf8");
  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  const headers = {
    ...SECURITY_HEADERS,
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  };
  if (payload.length > 1024 && acceptEncoding.includes("gzip")) {
    const compressed = zlib.gzipSync(payload);
    headers["Content-Encoding"] = "gzip";
    headers["Content-Length"] = compressed.length;
    res.writeHead(statusCode, headers);
    res.end(compressed);
  } else {
    headers["Content-Length"] = payload.length;
    res.writeHead(statusCode, headers);
    res.end(payload);
  }
}

function readBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let aborted = false;
    req.on("data", (chunk) => {
      if (aborted) return;
      size += chunk.length;
      if (size > maxBytes) {
        aborted = true;
        req.destroy();
        const err = new Error("Payload too large");
        err.statusCode = 413;
        reject(err);
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (aborted) return;
      if (chunks.length === 0) return resolve({});
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        resolve(stripDangerousKeys(parsed));
      } catch {
        const err = new Error("Invalid JSON body");
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

const PUBLIC_ROOT = path.resolve(PUBLIC_DIR);
function serveStatic(req, res, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400, SECURITY_HEADERS);
    res.end("Bad Request");
    return;
  }
  if (decoded.includes("\0")) {
    res.writeHead(400, SECURITY_HEADERS);
    res.end("Bad Request");
    return;
  }
  const rel = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const safePath = path.resolve(PUBLIC_ROOT, rel);
  if (safePath !== PUBLIC_ROOT && !safePath.startsWith(PUBLIC_ROOT + path.sep)) {
    res.writeHead(403, SECURITY_HEADERS);
    res.end("Forbidden");
    return;
  }

  let filePath = safePath;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // SPA fallback for extensionless paths
    if (!path.extname(rel)) {
      filePath = path.join(PUBLIC_ROOT, "index.html");
    } else {
      res.writeHead(404, SECURITY_HEADERS);
      res.end("Not Found");
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || "application/octet-stream";
  const content = fs.readFileSync(filePath);
  const etag = `"${crypto.createHash("md5").update(content).digest("hex").slice(0, 16)}"`;

  if (req.headers["if-none-match"] === etag) {
    res.writeHead(304, SECURITY_HEADERS);
    res.end();
    return;
  }

  const headers = {
    ...SECURITY_HEADERS,
    "Content-Type": mime,
    "ETag": etag,
    "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600"
  };

  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  if (content.length > 1024 && /\b(html|css|js|json|svg)\b/.test(mime) && acceptEncoding.includes("gzip")) {
    const gz = zlib.gzipSync(content);
    headers["Content-Encoding"] = "gzip";
    headers["Content-Length"] = gz.length;
    res.writeHead(200, headers);
    res.end(gz);
  } else {
    headers["Content-Length"] = content.length;
    res.writeHead(200, headers);
    res.end(content);
  }
}

// ==================== API ROUTER ====================
function getHistorySummary() {
  const rows = db.prepare(`
    SELECT id, exam, subject, language, difficulty, negative_marking, source,
           total, correct, wrong, skipped, marks, max_marks, accuracy,
           time_taken_sec, total_sec, subject_stats_json, created_at
    FROM attempts
    ORDER BY created_at DESC
    LIMIT 100
  `).all();

  let totalCorrect = 0;
  let totalWrong = 0;
  let totalSkipped = 0;
  let bestAcc = 0;
  const subjectAgg = {};

  const items = rows.map((r) => {
    totalCorrect += r.correct;
    totalWrong += r.wrong;
    totalSkipped += r.skipped;
    if (r.accuracy > bestAcc) bestAcc = r.accuracy;

    let sStats = {};
    try { sStats = JSON.parse(r.subject_stats_json || "{}"); } catch {}
    for (const [subj, st] of Object.entries(sStats)) {
      if (!subjectAgg[subj]) subjectAgg[subj] = { correct: 0, wrong: 0, skipped: 0, total: 0 };
      subjectAgg[subj].correct += st.correct || 0;
      subjectAgg[subj].wrong += st.wrong || 0;
      subjectAgg[subj].skipped += st.skipped || 0;
      subjectAgg[subj].total += st.total || 0;
    }

    return {
      id: r.id,
      exam: r.exam,
      subject: r.subject,
      language: r.language,
      difficulty: r.difficulty,
      negativeMarking: r.negative_marking,
      source: r.source,
      total: r.total,
      correct: r.correct,
      wrong: r.wrong,
      skipped: r.skipped,
      marks: r.marks,
      maxMarks: r.max_marks,
      accuracy: r.accuracy,
      timeTakenSec: r.time_taken_sec,
      totalSec: r.total_sec,
      createdAt: r.created_at,
      date: new Date(r.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
    };
  });

  const attempted = totalCorrect + totalWrong;
  const lifetimeAccuracy = attempted > 0 ? Math.round((totalCorrect / attempted) * 100) : 0;

  // Subject mastery list
  const subjectMastery = Object.entries(subjectAgg).map(([name, st]) => {
    const att = st.correct + st.wrong;
    return {
      subject: name,
      correct: st.correct,
      wrong: st.wrong,
      skipped: st.skipped,
      total: st.total,
      accuracy: att > 0 ? Math.round((st.correct / att) * 100) : 0
    };
  }).sort((a, b) => b.total - a.total);

  // Compute today's questions solved, study streak, and weak subject
  const todayKey = new Date().toLocaleDateString("en-CA");
  const activeDays = new Set();
  let todayQuestions = 0;
  for (const r of rows) {
    const dk = new Date(r.created_at).toLocaleDateString("en-CA");
    activeDays.add(dk);
    if (dk === todayKey) todayQuestions += r.total;
  }
  let streakDays = 0;
  const cursor = new Date();
  if (!activeDays.has(cursor.toLocaleDateString("en-CA"))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (activeDays.has(cursor.toLocaleDateString("en-CA"))) {
    streakDays++;
    cursor.setDate(cursor.getDate() - 1);
  }
  const weakSubject = subjectMastery
    .filter((s) => s.correct + s.wrong >= 2)
    .sort((a, b) => a.accuracy - b.accuracy)[0] || null;
  const bookmarksCount = db.prepare("SELECT COUNT(*) AS cnt FROM bookmarks").get().cnt;

  return {
    stats: {
      testsTaken: items.length,
      lifetimeAccuracy,
      totalCorrect,
      totalWrong,
      totalSkipped,
      bestAccuracy: bestAcc,
      todayQuestions,
      dailyGoal: 20,
      streakDays,
      bookmarksCount
    },
    weakSubject,
    subjectMastery,
    trend: items.slice(0, 12).reverse().map((i) => ({
      id: i.id,
      label: i.date,
      accuracy: i.accuracy,
      score: `${i.correct}/${i.total}`
    })),
    attempts: items
  };
}

const server = http.createServer(async (req, res) => {
  let url;
  try {
    url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  } catch {
    res.writeHead(400, SECURITY_HEADERS);
    res.end("Bad Request");
    return;
  }
  const pathname = url.pathname;
  const method = req.method || "GET";

  if (pathname === "/favicon.ico") {
    res.writeHead(204, SECURITY_HEADERS);
    res.end();
    return;
  }

  // Only allow safe HTTP methods
  if (!["GET", "POST", "PUT", "DELETE", "HEAD", "OPTIONS"].includes(method)) {
    return sendJSON(req, res, 405, { error: "Method not allowed" });
  }

  // Security: Rate limiting + CSRF Same-Origin guard for API routes
  if (pathname.startsWith("/api/")) {
    const ip = getClientIp(req);
    const generalLimit = checkRateLimit(ip, "api", 120, 60000);
    if (!generalLimit.allowed) {
      return sendJSON(req, res, 429, { error: "Bahut zyada requests. Kripya thodi der baad try karein." }, { "Retry-After": String(generalLimit.retryAfter) });
    }
    if (pathname === "/api/generate" && method === "POST") {
      const genLimit = checkRateLimit(ip, "gen", 20, 60000);
      if (!genLimit.allowed) {
        return sendJSON(req, res, 429, { error: "Rate limit: 1 minute mein max 20 tests generate kar sakte hain." }, { "Retry-After": String(genLimit.retryAfter) });
      }
    }
    if (method === "DELETE") {
      const delLimit = checkRateLimit(ip, "del", 30, 60000);
      if (!delLimit.allowed) {
        return sendJSON(req, res, 429, { error: "Too many delete requests." }, { "Retry-After": String(delLimit.retryAfter) });
      }
    }
    if (["POST", "PUT", "DELETE"].includes(method) && !isSameOrigin(req)) {
      return sendJSON(req, res, 403, { error: "Cross-origin request blocked." });
    }
  }

  res.on("finish", () => {
    if (res.statusCode >= 400) {
      console.warn(`[Abhyas AI] ${method} ${pathname} -> ${res.statusCode}`);
    }
  });

  try {
    // Health & AI Status
    if (pathname === "/api/health" && method === "GET") {
      const qCount = db.prepare("SELECT COUNT(*) AS cnt FROM questions").get().cnt;
      const aCount = db.prepare("SELECT COUNT(*) AS cnt FROM attempts").get().cnt;
      const aiProvider = getAIProvider();
      return sendJSON(req, res, 200, {
        status: "ok",
        app: "Abhyas AI",
        version: "2.0.0",
        uptimeSec: Math.floor((Date.now() - STARTED_AT) / 1000),
        questionsInBank: qCount,
        attemptsSaved: aCount,
        aiMode: aiProvider ? "live_ai" : "smart_bank",
        aiProvider: aiProvider || null
      });
    }

    // Question bank breakdown stats
    if (pathname === "/api/questions/stats" && method === "GET") {
      const rows = db.prepare("SELECT subject, difficulty, COUNT(*) AS cnt FROM questions GROUP BY subject, difficulty").all();
      const bySubject = {};
      let total = 0;
      for (const r of rows) {
        total += r.cnt;
        if (!bySubject[r.subject]) bySubject[r.subject] = { total: 0, Easy: 0, Medium: 0, Hard: 0 };
        bySubject[r.subject].total += r.cnt;
        bySubject[r.subject][r.difficulty] = (bySubject[r.subject][r.difficulty] || 0) + r.cnt;
      }
      return sendJSON(req, res, 200, { total, bySubject, aiMode: getAIProvider() ? "live_ai" : "smart_bank" });
    }

    // Generate mock test (zero-repeat SQLite tracking + strict subject filtering + dynamic 1000+ engine)
    if (pathname === "/api/generate" && method === "POST") {
      const body = await readBody(req);
      const exam = String(body.exam || "SSC GD").trim().slice(0, 80) || "SSC GD";
      const subject = String(body.subject || "Mixed Mock").trim().slice(0, 60);
      const language = ["Bilingual", "Hindi", "English"].includes(body.language) ? body.language : "Bilingual";
      const difficulty = ["Easy", "Medium", "Hard"].includes(body.difficulty) ? body.difficulty : "Medium";
      const count = Math.min(25, Math.max(3, parseInt(body.count, 10) || 10));
      const negativeMarking = [0, 0.25, 0.33, 0.5].includes(Number(body.negativeMarking)) ? Number(body.negativeMarking) : 0;

      let picked = null;
      let source = "Smart Bank";
      let meta = { totalInPool: 0, unseenRemaining: 0, poolCycled: false };

      let sections = [];
      const aiResult = await generateWithAI({ exam, subject, language, difficulty, count });
      if (aiResult && aiResult.length > 0) {
        picked = sortSubjectWise(
          aiResult.map((q) => ({
            ...q,
            subject: (subject !== "Mixed Mock" && subject !== "General Knowledge") ? subject : (q.subject || "General Knowledge")
          }))
        );
        sections = buildSections(picked);
        source = "Live AI";
        const now = Date.now();
        for (const item of picked) {
          try { markSeenStmt.run(questionHash(item.en.question), item.subject || subject, now); } catch {}
        }
      } else {
        const res = selectQuestionsFromBank({ exam, subject, difficulty, count });
        picked = res.items;
        sections = res.sections;
        meta = res.meta;
        const hasDynamic = picked.some((p) => p.source === "Dynamic Engine");
        source = hasDynamic ? "Smart VVI Bank + 1000+ Engine" : "Verified VVI Bank";
      }

      const formatted = picked.map((item) => formatQuestionForLanguage(item, language));

      return sendJSON(req, res, 200, {
        source,
        exam,
        subject,
        language,
        difficulty,
        negativeMarking,
        count: formatted.length,
        sections,
        meta,
        questions: formatted
      });
    }

    // Reset seen-question history (if a student wants to practice all questions fresh again)
    if (pathname === "/api/seen/reset" && method === "POST") {
      db.prepare("DELETE FROM seen_questions").run();
      return sendJSON(req, res, 200, { ok: true });
    }

    // Study Notes Generator (Printable Hindi / English / Bilingual revision notes)
    if (pathname === "/api/notes" && method === "POST") {
      const body = await readBody(req, 32 * 1024);
      const exam = String(body.exam || "UPSC / SSC / Competitive Exams").trim().slice(0, 80);
      const subject = String(body.subject || "General Knowledge").trim().slice(0, 60);
      const topic = String(body.topic || "").trim().slice(0, 120);
      const language = ["Bilingual", "Hindi", "English"].includes(body.language) ? body.language : "Bilingual";

      // Try Live AI first when API key is configured
      if (getAIProvider()) {
        const prompt = `Create high-yield, crisp, exam-oriented VVI study revision notes for Indian competitive exam "${exam}".
Subject: "${subject}". Topic: "${topic || "Most Important VVI Topics"}". Language: "${language}" (use clean Devanagari for Hindi, or both Hindi & English for Bilingual).
Return ONLY valid JSON:
{
  "title": "Concise title",
  "keyPoints": ["6 to 10 crisp bullet points with dates, articles, formulas, or exam tricks"],
  "flashcards": [
    { "question": "VVI question", "answer": "Exact answer", "explanation": "Short why/trick" }
  ]
}`;
        const raw = await callLLMText(prompt, true);
        const parsed = extractJSON(raw);
        if (parsed && Array.isArray(parsed.keyPoints) && parsed.keyPoints.length > 0) {
          return sendJSON(req, res, 200, {
            source: "Live AI Notes",
            title: String(parsed.title || `${subject} Notes`).slice(0, 140),
            exam,
            subject,
            topic,
            language,
            generatedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
            keyPoints: parsed.keyPoints.slice(0, 14).map((p) => String(p)),
            flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards.slice(0, 10) : []
          });
        }
      }

      const dbRows = db.prepare("SELECT * FROM questions").all();
      const notes = generateStudyNotes({ exam, subject, topic, language, dbRows });
      return sendJSON(req, res, 200, notes);
    }

    // Auto-Detect AI Doubt Solver (Text + Photo/Camera)
    if (pathname === "/api/doubt" && method === "POST") {
      const body = await readBody(req, 3 * 1024 * 1024);
      const query = String(body.query || "").trim().slice(0, 800);
      const ALLOWED_MIMES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
      let image = null;
      if (body.imageBase64 && typeof body.imageBase64 === "string") {
        const mime = String(body.imageMime || "image/jpeg").toLowerCase();
        if (!ALLOWED_MIMES.has(mime)) {
          return sendJSON(req, res, 400, { error: "Only JPG, PNG, or WEBP photos are supported." });
        }
        const cleaned = body.imageBase64.replace(/^data:image\/[a-z]+;base64,/i, "").replace(/\s+/g, "");
        if (cleaned.length > 2.6 * 1024 * 1024) {
          return sendJSON(req, res, 413, { error: "Photo is too large. Please upload a smaller image." });
        }
        image = { mime: mime === "image/jpg" ? "image/jpeg" : mime, base64: cleaned };
      }

      if (!image && query.length < 2) {
        return sendJSON(req, res, 400, { error: "Please type your question or upload a photo." });
      }

      if (image && !getAIProvider() && query.length < 2) {
        return sendJSON(req, res, 200, { needsOcr: true, message: "Reading text from your photo…" });
      }

      const detectedSubject = query.length >= 2 ? detectSubject(query) : "General Knowledge";
      const detectedLang = query.length >= 2 ? detectLanguageStyle(query) : "Bilingual (Hindi + English)";
      let result = null;
      let resolvedQuery = query;

      if (getAIProvider()) {
        const prompt = `You are Abhyas AI, an expert Indian competitive exam tutor (UPSC, SSC, Railways, Banking, Police).
The student asked this question WITHOUT selecting any subject. Auto-detect the subject and answer clearly in ${detectedLang}.
Question: "${query || "See attached image"}"
Return ONLY valid JSON:
{
  "detectedSubject": "Indian Polity | History | Geography | Economy | Mathematics | Reasoning | General Science | Computer Awareness | English Language | Hindi Grammar | Current Affairs & Static GK",
  "answer": "Clear direct answer",
  "explanation": "Step-by-step clear explanation",
  "tip": "Short exam shortcut or VVI fact"
}`;
        const raw = await callLLMText(prompt, true);
        const parsed = extractJSON(raw);
        if (parsed && parsed.answer) {
          result = {
            source: "Live AI Tutor",
            detectedSubject: String(parsed.detectedSubject || detectedSubject),
            answer: String(parsed.answer),
            explanation: String(parsed.explanation || ""),
            tip: String(parsed.tip || ""),
            related: []
          };
        }
      }

      if (!result) {
        const dbRows = db.prepare("SELECT * FROM questions").all();
        result = solveDoubtFromBank(resolvedQuery, dbRows);
      }

      // Save to SQLite doubt history
      try {
        const ins = db.prepare(`
          INSERT INTO doubts (query, detected_subject, answer, explanation, tip, source, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `).run(
          resolvedQuery,
          result.detectedSubject,
          result.answer,
          result.explanation,
          result.tip || "",
          result.source,
          Date.now()
        );
        result.id = Number(ins.lastInsertRowid);
      } catch {}

      return sendJSON(req, res, 200, { query: resolvedQuery, ...result });
    }

    // Recent Doubts History
    if (pathname === "/api/doubts" && method === "GET") {
      const rows = db.prepare("SELECT id, query, detected_subject, answer, explanation, tip, source, created_at FROM doubts ORDER BY created_at DESC LIMIT 30").all();
      return sendJSON(req, res, 200, {
        doubts: rows.map((r) => ({
          id: r.id,
          query: r.query,
          detectedSubject: r.detected_subject,
          answer: r.answer,
          explanation: r.explanation,
          tip: r.tip,
          source: r.source,
          date: new Date(r.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
        }))
      });
    }
    const doubtDelMatch = pathname.match(/^\/api\/doubts\/(\d+)$/);
    if (doubtDelMatch && method === "DELETE") {
      db.prepare("DELETE FROM doubts WHERE id = ?").run(parseInt(doubtDelMatch[1], 10));
      return sendJSON(req, res, 200, { ok: true });
    }

    // Server-verified exam submission & grading
    if (pathname === "/api/submit" && method === "POST") {
      const body = await readBody(req);
      const questions = Array.isArray(body.questions) ? body.questions : [];
      const answers = Array.isArray(body.answers) ? body.answers : [];
      const marked = Array.isArray(body.marked) ? body.marked : [];
      if (questions.length === 0 || questions.length > 50) {
        return sendJSON(req, res, 400, { error: "Invalid question count (must be 1–50)." });
      }

      const negativeMarking = [0, 0.25, 0.33, 0.5].includes(Number(body.negativeMarking)) ? Number(body.negativeMarking) : 0;
      const lookupAnswerStmt = db.prepare("SELECT answer FROM questions WHERE id = ?");
      let correct = 0;
      let wrong = 0;
      let skipped = 0;
      const subjectStats = {};
      const verifiedQuestions = [];

      questions.forEach((q, i) => {
        if (!q || typeof q !== "object") return;
        const subj = String(q.subject || "General Knowledge").slice(0, 50);
        if (!subjectStats[subj]) subjectStats[subj] = { correct: 0, wrong: 0, skipped: 0, total: 0 };
        subjectStats[subj].total += 1;

        // Verify correct answer from SQLite when question id is present (prevents client score tampering)
        let trueAnswer = Number.isInteger(Number(q.answer)) && Number(q.answer) >= 0 && Number(q.answer) <= 3
          ? Number(q.answer)
          : 0;
        if (q.id && Number.isInteger(Number(q.id))) {
          const row = lookupAnswerStmt.get(Number(q.id));
          if (row && Number.isInteger(row.answer)) {
            trueAnswer = row.answer;
          }
        }
        verifiedQuestions.push({ ...q, subject: subj, answer: trueAnswer });

        const ans = answers[i];
        if (ans === null || ans === undefined) {
          skipped += 1;
          subjectStats[subj].skipped += 1;
        } else if (Number(ans) === trueAnswer) {
          correct += 1;
          subjectStats[subj].correct += 1;
        } else {
          wrong += 1;
          subjectStats[subj].wrong += 1;
        }
      });

      const totalQ = verifiedQuestions.length;
      if (totalQ === 0) {
        return sendJSON(req, res, 400, { error: "No valid questions submitted." });
      }

      const attempted = correct + wrong;
      const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      const rawMarks = correct - wrong * negativeMarking;
      const marks = Math.round(rawMarks * 100) / 100;
      const maxMarks = totalQ;
      const now = Date.now();
      const totalSec = Math.max(0, Math.min(7200, parseInt(body.totalSec, 10) || totalQ * 60));
      const remainingSec = Math.max(0, parseInt(body.remainingSec, 10) || 0);
      const timeTakenSec = Math.max(0, Math.min(totalSec, totalSec - remainingSec));
      const examName = String(body.exam || "SSC GD").trim().slice(0, 60) || "SSC GD";
      const subjName = String(body.subject || "Mixed Mock").trim().slice(0, 60) || "Mixed Mock";
      const langName = ["Bilingual", "Hindi", "English"].includes(body.language) ? body.language : "Bilingual";
      const diffName = ["Easy", "Medium", "Hard"].includes(body.difficulty) ? body.difficulty : "Medium";
      const sourceName = String(body.source || "Smart Bank").slice(0, 40);

      const insertAttempt = db.prepare(`
        INSERT INTO attempts
          (exam, subject, language, difficulty, negative_marking, source, total, correct, wrong, skipped,
           marks, max_marks, accuracy, time_taken_sec, total_sec, questions_json, answers_json, marked_json,
           subject_stats_json, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        examName,
        subjName,
        langName,
        diffName,
        negativeMarking,
        sourceName,
        totalQ,
        correct,
        wrong,
        skipped,
        marks,
        maxMarks,
        accuracy,
        timeTakenSec,
        totalSec,
        JSON.stringify(verifiedQuestions),
        JSON.stringify(answers.slice(0, totalQ)),
        JSON.stringify(marked.slice(0, totalQ)),
        JSON.stringify(subjectStats),
        now
      );

      // Clear active session atomically
      db.prepare("DELETE FROM active_session WHERE id = 1").run();

      const record = {
        id: Number(insertAttempt.lastInsertRowid),
        exam: examName,
        subject: subjName,
        language: langName,
        difficulty: diffName,
        negativeMarking,
        source: sourceName,
        total: totalQ,
        correct,
        wrong,
        skipped,
        marks,
        maxMarks,
        accuracy,
        timeTakenSec,
        totalSec,
        subjectStats,
        createdAt: now,
        date: new Date(now).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      };

      return sendJSON(req, res, 200, { record });
    }

    // History list + lifetime analytics
    if (pathname === "/api/history" && method === "GET") {
      return sendJSON(req, res, 200, getHistorySummary());
    }

    // Clear all history
    if (pathname === "/api/history" && method === "DELETE") {
      db.prepare("DELETE FROM attempts").run();
      return sendJSON(req, res, 200, { ok: true });
    }

    // Single attempt detail for review
    const histMatch = pathname.match(/^\/api\/history\/(\d+)$/);
    if (histMatch) {
      const id = parseInt(histMatch[1], 10);
      if (method === "GET") {
        const row = db.prepare("SELECT * FROM attempts WHERE id = ?").get(id);
        if (!row) return sendJSON(req, res, 404, { error: "Attempt not found" });
        return sendJSON(req, res, 200, {
          record: {
            id: row.id,
            exam: row.exam,
            subject: row.subject,
            language: row.language,
            difficulty: row.difficulty,
            negativeMarking: row.negative_marking,
            source: row.source,
            total: row.total,
            correct: row.correct,
            wrong: row.wrong,
            skipped: row.skipped,
            marks: row.marks,
            maxMarks: row.max_marks,
            accuracy: row.accuracy,
            timeTakenSec: row.time_taken_sec,
            totalSec: row.total_sec,
            subjectStats: safeJsonParse(row.subject_stats_json, {}),
            createdAt: row.created_at,
            date: new Date(row.created_at).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            })
          },
          questions: safeJsonParse(row.questions_json, []),
          answers: safeJsonParse(row.answers_json, []),
          marked: safeJsonParse(row.marked_json, [])
        });
      }
      if (method === "DELETE") {
        db.prepare("DELETE FROM attempts WHERE id = ?").run(id);
        return sendJSON(req, res, 200, { ok: true });
      }
    }

    // Student Revision Notebook (Bookmarked Questions)
    if (pathname === "/api/bookmarks") {
      if (method === "GET") {
        const rows = db.prepare("SELECT hash, subject, difficulty, question_json, note, created_at FROM bookmarks ORDER BY created_at DESC LIMIT 200").all();
        const items = rows.map((r) => ({
          hash: r.hash,
          subject: r.subject,
          difficulty: r.difficulty,
          question: safeJsonParse(r.question_json, null),
          note: r.note || "",
          createdAt: r.created_at
        })).filter((i) => i.question !== null);
        return sendJSON(req, res, 200, { bookmarks: items });
      }
      if (method === "POST") {
        const body = await readBody(req, 64 * 1024);
        const q = body && body.question;
        if (!q || typeof q !== "object" || (!q.question && !q.en?.question)) {
          return sendJSON(req, res, 400, { error: "Invalid question object." });
        }
        const keyText = q.en?.question || q.question || "";
        const hash = questionHash(keyText);
        const subject = String(q.subject || "General Knowledge").slice(0, 50);
        const difficulty = String(q.difficulty || "Medium").slice(0, 20);
        const note = String(body.note || "").slice(0, 300);
        db.prepare(`
          INSERT INTO bookmarks (hash, subject, difficulty, question_json, note, created_at)
          VALUES (?, ?, ?, ?, ?, ?)
          ON CONFLICT(hash) DO UPDATE SET note = excluded.note, question_json = excluded.question_json
        `).run(hash, subject, difficulty, JSON.stringify(q), note, Date.now());
        return sendJSON(req, res, 200, { ok: true, hash });
      }
    }
    const bmMatch = pathname.match(/^\/api\/bookmarks\/([a-f0-9]{8,32})$/i);
    if (bmMatch && method === "DELETE") {
      db.prepare("DELETE FROM bookmarks WHERE hash = ?").run(bmMatch[1]);
      return sendJSON(req, res, 200, { ok: true });
    }

    // Active unfinished test session (resume across reloads)
    if (pathname === "/api/session") {
      if (method === "GET") {
        const row = db.prepare("SELECT payload_json, updated_at FROM active_session WHERE id = 1").get();
        if (!row) return sendJSON(req, res, 200, { session: null });
        const parsed = safeJsonParse(row.payload_json, null);
        return sendJSON(req, res, 200, {
          session: parsed,
          updatedAt: parsed ? row.updated_at : undefined
        });
      }
      if (method === "PUT" || method === "POST") {
        const body = await readBody(req);
        if (!body || !Array.isArray(body.questions) || body.questions.length === 0 || body.questions.length > 50) {
          return sendJSON(req, res, 400, { error: "Invalid session payload" });
        }
        const now = Date.now();
        db.prepare(`
          INSERT INTO active_session (id, payload_json, updated_at)
          VALUES (1, ?, ?)
          ON CONFLICT(id) DO UPDATE SET payload_json = excluded.payload_json, updated_at = excluded.updated_at
        `).run(JSON.stringify(body), now);
        return sendJSON(req, res, 200, { ok: true, updatedAt: now });
      }
      if (method === "DELETE") {
        db.prepare("DELETE FROM active_session WHERE id = 1").run();
        return sendJSON(req, res, 200, { ok: true });
      }
    }

    // Preferences
    if (pathname === "/api/preferences") {
      if (method === "GET") {
        const rows = db.prepare("SELECT key, value FROM preferences").all();
        const prefs = {};
        for (const r of rows) prefs[r.key] = r.value;
        return sendJSON(req, res, 200, { prefs });
      }
      if (method === "PUT") {
        const body = await readBody(req, 16 * 1024);
        const stmt = db.prepare(`
          INSERT INTO preferences (key, value) VALUES (?, ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value
        `);
        const allowedKeys = new Set(["theme", "fontSize", "dailyGoal"]);
        for (const [k, v] of Object.entries(body || {})) {
          if (allowedKeys.has(k)) {
            stmt.run(k, String(v).slice(0, 40));
          }
        }
        return sendJSON(req, res, 200, { ok: true });
      }
    }

    // Unknown API endpoint
    if (pathname.startsWith("/api/")) {
      return sendJSON(req, res, 404, { error: "API route not found" });
    }

    // Static assets
    return serveStatic(req, res, pathname);
  } catch (err) {
    const code = Number(err && err.statusCode) || 500;
    if (code >= 500) console.error("[Abhyas AI] Request error:", err);
    if (!res.headersSent) {
      return sendJSON(req, res, code, {
        error: code >= 500 ? "Internal server error" : (err.message || "Bad request")
      });
    }
  }
});

// Defensive HTTP timeouts against slowloris / stuck sockets
server.headersTimeout = 15000;
server.requestTimeout = 30000;
server.keepAliveTimeout = 5000;

server.listen(PORT, HOST, () => {
  const mode = getAIProvider() ? `Live AI (${getAIProvider()})` : "Smart Bank + Dynamic Math/Reasoning Engine";
  console.log(`[Abhyas AI] Server running at http://localhost:${PORT}  |  Mode: ${mode}  |  Security: Hardened`);
});

function gracefulShutdown() {
  server.close(() => {
    try { db.close(); } catch {}
    process.exit(0);
  });
}
process.on("SIGINT", gracefulShutdown);
process.on("SIGTERM", gracefulShutdown);
process.on("unhandledRejection", (reason) => {
  console.error("[Abhyas AI] Unhandled rejection prevented crash:", reason);
});
process.on("uncaughtException", (err) => {
  console.error("[Abhyas AI] Uncaught exception prevented crash:", err);
});

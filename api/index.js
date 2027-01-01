"use strict";

const crypto = require("crypto");

let PYQ_BANK = [];
let SEED_QUESTIONS = [];
let EXTRA_VVI_QUESTIONS = [];
let EXPANDED_VVI_QUESTIONS = [];
let generateMathV2 = null;
let generateReasoningV2 = null;
let detectSubject = () => "General Knowledge";
let detectLanguageStyle = () => "Bilingual";
let solveDoubtFromBank = () => ({ detectedSubject: "General Knowledge", answer: "Unavailable", explanation: "", tip: "", related: [] });
let generateStudyNotes = () => ({ keyPoints: [], flashcards: [] });
let INIT_ERROR = null;

try {
  ({ PYQ_BANK } = require("../data/pyq_bank"));
  ({ SEED_QUESTIONS } = require("../data/seed_questions"));
  ({ EXTRA_VVI_QUESTIONS } = require("../data/extra_vvi_questions"));
  ({ EXPANDED_VVI_QUESTIONS } = require("../data/vvi_expanded_bank"));
  ({ generateMathV2, generateReasoningV2 } = require("../data/procedural_engine"));
  ({
    detectSubject,
    detectLanguageStyle,
    solveDoubtFromBank,
    generateStudyNotes
  } = require("../data/notes_and_doubt"));
} catch (err) {
  INIT_ERROR = err && err.message ? String(err.message) : String(err);
  console.error("[Abhyas Vercel API] Module init error:", err);
}

// ==================== IN-MEMORY READ-ONLY VVI BANK ====================
function questionHash(qEn) {
  return crypto.createHash("sha256").update(String(qEn || "").trim().toLowerCase()).digest("hex").slice(0, 24);
}

const BANK_ITEMS = [];
const BANK_HASHES = new Set();
const BANK_BY_ID = new Map();

// PYQ_BANK goes FIRST so competition-grade exam questions always take priority over generic entries
[...PYQ_BANK, ...SEED_QUESTIONS, ...EXTRA_VVI_QUESTIONS, ...EXPANDED_VVI_QUESTIONS].forEach((q) => {
  const hash = questionHash(q.en.question);
  if (BANK_HASHES.has(hash)) return;
  BANK_HASHES.add(hash);
  const id = BANK_ITEMS.length + 1;
  const item = {
    id,
    hash,
    subject: q.subject,
    difficulty: q.difficulty || "Medium",
    examTags: q.examTags || "",
    pyqTag: q.pyqTag || "",
    source: q.pyqTag ? "PYQ Level Bank" : "Verified VVI Bank",
    en: q.en,
    hi: q.hi,
    answer: q.answer
  };
  BANK_ITEMS.push(item);
  BANK_BY_ID.set(id, item);
});

// Row-compatible shape for notes_and_doubt.js
const BANK_ROWS = BANK_ITEMS.map((item) => ({
  id: item.id,
  hash: item.hash,
  subject: item.subject,
  difficulty: item.difficulty,
  exam_tags: item.examTags,
  pyq_tag: item.pyqTag,
  q_en: item.en.question,
  q_hi: item.hi.question,
  opts_en: JSON.stringify(item.en.options),
  opts_hi: JSON.stringify(item.hi.options),
  answer: item.answer,
  exp_en: item.en.explanation,
  exp_hi: item.hi.explanation,
  source: item.source
}));

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Cache-Control": "no-store"
};

// Best-effort per-instance rate limiter
const rateBuckets = new Map();
function checkRateLimit(ip, bucket, maxReq, windowMs) {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  let arr = rateBuckets.get(key) || [];
  arr = arr.filter((t) => now - t < windowMs);
  if (arr.length >= maxReq) {
    rateBuckets.set(key, arr);
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((windowMs - (now - arr[0])) / 1000)) };
  }
  arr.push(now);
  rateBuckets.set(key, arr);
  if (rateBuckets.size > 2000) rateBuckets.clear();
  return { allowed: true, retryAfter: 0 };
}

function getAIProvider() {
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()) return "gemini";
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim()) return "openai";
  return null;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function stripDangerousKeys(obj, depth = 0) {
  if (depth > 8 || !obj || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map((v) => stripDangerousKeys(v, depth + 1));
  const clean = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    clean[k] = stripDangerousKeys(v, depth + 1);
  }
  return clean;
}

function extractJSON(text) {
  if (!text) return null;
  const trimmed = text.trim();
  try { return JSON.parse(trimmed); } catch {}
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) { try { return JSON.parse(fenced[1].trim()); } catch {} }
  const first = trimmed.indexOf("{");
  const last = trimmed.lastIndexOf("}");
  if (first !== -1 && last > first) {
    try { return JSON.parse(trimmed.slice(first, last + 1)); } catch {}
  }
  return null;
}

async function callLLMText(prompt, expectJson = false, image = null) {
  const provider = getAIProvider();
  if (!provider) return null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 22000);
  try {
    if (provider === "gemini") {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
      const parts = [{ text: prompt }];
      if (image && image.base64 && image.mime) {
        parts.push({ inlineData: { mimeType: image.mime, data: image.base64 } });
      }
      const body = { contents: [{ parts }], generationConfig: { temperature: 0.4 } };
      if (expectJson) body.generationConfig.responseMimeType = "application/json";
      const resp = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal, body: JSON.stringify(body) });
      if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
      const data = await resp.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    }
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const userContent = image && image.base64 && image.mime
      ? [
          { type: "text", text: prompt },
          { type: "image_url", image_url: { url: `data:${image.mime};base64,${image.base64}` } }
        ]
      : prompt;
    const payload = { model, temperature: 0.4, messages: [{ role: "user", content: userContent }] };
    if (expectJson) payload.response_format = { type: "json_object" };
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      signal: controller.signal,
      body: JSON.stringify(payload)
    });
    if (!resp.ok) throw new Error(`OpenAI HTTP ${resp.status}`);
    const data = await resp.json();
    return data?.choices?.[0]?.message?.content || null;
  } catch (err) {
    console.warn("[Abhyas Vercel API] AI fallback:", err.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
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
    options = hi.options.map((h, i) => {
      const hs = String(h || "").trim();
      const es = String(en.options[i] || "").trim();
      const hl = hs.toLowerCase();
      const el = es.toLowerCase();
      if (!es || hl === el || hl.includes(`(${el})`) || hl.includes(el)) return hs;
      if (el.includes(hl)) return es;
      return `${hs} / ${es}`;
    });
    explanation = `${hi.explanation}\n\n${en.explanation}`;
  }
  return {
    id: item.id || null,
    hash: item.hash || questionHash(en.question),
    subject: item.subject || "General Knowledge",
    difficulty: item.difficulty || "Medium",
    pyqTag: item.pyqTag || "",
    question,
    options,
    answer: item.answer,
    explanation,
    en,
    hi
  };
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

function getExamProfile(examName) {
  const e = String(examName || "").toLowerCase();
  if (/\bdelhi police\b/.test(e)) {
    return { family: "police", core: ["Computer Awareness", "Indian Polity", "Current Affairs & Static GK", "Mathematics", "Reasoning"] };
  }
  if (/\b(up police|bihar police|state police|daroga|constable|police)\b/.test(e)) {
    return { family: "police", core: ["Hindi Grammar", "Indian Polity", "History", "Mathematics", "Reasoning"] };
  }
  if (/\b(upsc cse|ias|ips|bpsc|uppsc|mppsc|rpsc|ras|jpsc|ukpsc|wbcs)\b/.test(e)) {
    return { family: "psc", core: ["Indian Polity", "History", "Geography", "Economy", "Current Affairs & Static GK"] };
  }
  if (/\b(ibps|sbi|rbi|lic|bank|banking)\b/.test(e)) {
    return { family: "bank", core: ["Economy", "Computer Awareness", "English Language", "Mathematics", "Reasoning"] };
  }
  if (/\b(rrb|rpf|railway|ntpc|group d|alp)\b/.test(e)) {
    return { family: "rrb", core: ["General Science", "Current Affairs & Static GK", "Mathematics", "Reasoning", "Indian Polity"] };
  }
  if (/\b(ctet|uptet|tet|teaching)\b/.test(e)) {
    return { family: "tet", core: ["Hindi Grammar", "English Language", "General Science", "Indian Polity", "Mathematics"] };
  }
  if (/\bneet\b/.test(e)) {
    return { family: "neet", core: ["General Science", "Current Affairs & Static GK", "English Language"] };
  }
  if (/\bjee\b/.test(e)) {
    return { family: "jee", core: ["General Science", "Mathematics", "Reasoning"] };
  }
  if (/\bcuet\b/.test(e)) {
    return { family: "cuet", core: ["English Language", "Current Affairs & Static GK", "Indian Polity", "Mathematics", "Reasoning"] };
  }
  if (/\b(nda|cds|capf|army|agniveer|airforce|navy)\b/.test(e)) {
    return { family: "defence", core: ["History", "Geography", "Indian Polity", "General Science", "English Language"] };
  }
  if (/\bssc gd\b/.test(e)) {
    return { family: "ssc", core: ["Hindi Grammar", "Current Affairs & Static GK", "General Science", "Mathematics", "Reasoning"] };
  }
  return { family: "ssc", core: ["Indian Polity", "General Science", "Mathematics", "Reasoning", "English Language"] };
}

function selectQuestions(params, excludeHashes = []) {
  const { exam, subject, difficulty, count } = params;
  const globalSeen = new Set(Array.isArray(excludeHashes) ? excludeHashes.slice(-5000) : []);
  const pickedHashes = new Set();
  const picked = [];
  let poolCycled = false;

  const isSubjectMatch = (r) => {
    if (subject === "Mixed Mock") return true;
    if (subject === "General Knowledge") return GS_SUBJECTS.includes(r.subject);
    return r.subject === subject;
  };
  const matchDiff = (r) => r.difficulty === difficulty;
  const examLow = String(exam || "").toLowerCase();
  const profile = getExamProfile(exam);
  const matchExamExact = (r) => examLow && r.examTags.toLowerCase().includes(examLow);
  const matchExamFamily = (r) => {
    const t = r.examTags.toLowerCase();
    if (profile.family === "psc") return /upsc|psc|bpsc|ras/.test(t);
    if (profile.family === "bank") return /ibps|sbi|rbi|lic/.test(t);
    if (profile.family === "rrb") return /rrb|rpf/.test(t);
    if (profile.family === "police") return /police|ssc gd/.test(t);
    if (profile.family === "tet") return /tet|ctet/.test(t);
    if (profile.family === "defence") return /nda|cds|army|airforce|navy|capf/.test(t);
    if (profile.family === "neet" || profile.family === "jee") return /neet|jee|rrb/.test(t);
    return /ssc/.test(t);
  };

  const subjectPool = BANK_ITEMS.filter(isSubjectMatch);
  const unseenCountBefore = subjectPool.filter((r) => !globalSeen.has(r.hash)).length;

  const addIfNew = (item) => {
    if (picked.length >= count) return false;
    if (pickedHashes.has(item.hash)) return false;
    pickedHashes.add(item.hash);
    picked.push(item);
    return true;
  };

  const getRankedPool = (subjName, includeSeen = false) => {
    const base = BANK_ITEMS.filter((r) => r.subject === subjName && (includeSeen || !globalSeen.has(r.hash)));
    const isEasyReq = difficulty === "Easy";
    const isHighLevel = (r) => r.difficulty === "Medium" || r.difficulty === "Hard";
    const isPyq = (r) => Boolean(r.pyqTag);

    if (isEasyReq) {
      const exact = shuffle(base.filter((r) => matchDiff(r) && matchExamExact(r)));
      const fam = shuffle(base.filter((r) => matchDiff(r) && !matchExamExact(r) && matchExamFamily(r)));
      const rest = shuffle(base.filter((r) => !matchDiff(r)));
      return [...exact, ...fam, ...rest];
    }
    // For Medium / Hard competitive exams: NEVER send Easy 10th-level textbook Qs ahead of PYQ / Medium / Hard!
    const pyqExact = shuffle(base.filter((r) => isPyq(r) && matchExamExact(r)));
    const pyqFam = shuffle(base.filter((r) => isPyq(r) && !matchExamExact(r) && matchExamFamily(r)));
    const exactMatchDiff = shuffle(base.filter((r) => !isPyq(r) && matchDiff(r) && matchExamExact(r)));
    const exactOtherHigh = shuffle(base.filter((r) => !isPyq(r) && !matchDiff(r) && isHighLevel(r) && matchExamExact(r)));
    const famHigh = shuffle(base.filter((r) => !isPyq(r) && isHighLevel(r) && !matchExamExact(r) && matchExamFamily(r)));
    const otherHigh = shuffle(base.filter((r) => !isPyq(r) && isHighLevel(r) && !matchExamExact(r) && !matchExamFamily(r)));
    const pyqOther = shuffle(base.filter((r) => isPyq(r) && !matchExamExact(r) && !matchExamFamily(r)));
    const easyFallback = shuffle(base.filter((r) => !isPyq(r) && r.difficulty === "Easy"));
    return [...pyqExact, ...pyqFam, ...exactMatchDiff, ...exactOtherHigh, ...famHigh, ...pyqOther, ...otherHigh, ...easyFallback];
  };

  const pickSectioned = (orderedSubjects, perSectionTarget) => {
    const pools = {};
    for (const s of orderedSubjects) pools[s] = getRankedPool(s, false);

    // First pass: take contiguous blocks of unseen questions per subject
    for (const s of orderedSubjects) {
      let taken = 0;
      for (const c of pools[s]) {
        if (taken >= perSectionTarget || picked.length >= count) break;
        if (addIfNew(c)) taken++;
      }
    }

    // Second pass: fill remaining slots from unseen questions in the same allowed subjects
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
    // Use authentic syllabus sections for the chosen exam!
    const coreList = profile.core.slice();
    const maxSec = count <= 6 ? Math.min(3, Math.max(2, Math.ceil(count / 2))) : coreList.length;
    const uniqueChosen = coreList.slice(0, maxSec);
    // Fill extra subjects only if needed
    const remainingPool = shuffle(SUBJECT_ORDER.filter((s) => s !== "General Knowledge" && !uniqueChosen.includes(s)));
    const orderedSections = [...uniqueChosen, ...remainingPool];
    const perSec = Math.max(1, Math.floor(count / uniqueChosen.length));

    // Allocate core sections in clean blocks matching the selected exam
    const activeSections = orderedSections.slice(0, uniqueChosen.length);
    const pools = {};
    for (const s of orderedSections) pools[s] = getRankedPool(s, false);

    activeSections.forEach((s, idx) => {
      const target = idx === activeSections.length - 1 ? Math.max(perSec, count - picked.length) : perSec;
      let taken = 0;
      for (const c of pools[s]) {
        if (taken >= target || picked.length >= count) break;
        if (addIfNew(c)) taken++;
      }
      // Top up Math/Reasoning blocks dynamically if unseen bank runs short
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

    // Fallback: fill any shortfall from remaining allowed subjects
    if (picked.length < count) {
      for (const s of remainingPool) {
        for (const c of pools[s]) {
          if (picked.length >= count) break;
          addIfNew(c);
        }
      }
    }
  } else if (subject === "General Knowledge") {
    // Full GS: group cleanly into Polity, History, Geography, Economy, Static GK blocks
    const shuffledGs = shuffle(GS_SUBJECTS);
    const perSec = Math.max(2, Math.ceil(count / Math.min(shuffledGs.length, Math.max(2, Math.ceil(count / 2)))));
    pickSectioned(shuffledGs, perSec);
  } else {
    // STRICT single-subject mode — 100% ONLY the chosen subject
    // STRICT single-subject mode — 100% ONLY the chosen subject, prioritized by exact exam then exam family
    getRankedPool(subject, false).forEach(addIfNew);
  }

  // Synthesize fresh UNSEEN procedural questions for Mathematics / Reasoning / Mixed Mock shortfall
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
      picked.push({ ...gen, hash: h });
    }
  }

  // Only if a non-procedural subject's ENTIRE unseen bank is exhausted, cycle within THAT same subject
  if (picked.length < count && subjectPool.length > 0) {
    poolCycled = true;
    shuffle(subjectPool).forEach(addIfNew);
  }

  // CRITICAL: NEVER scramble across subjects! Always keep questions grouped strictly subject-wise.
  const orderedItems = sortSubjectWise(picked.slice(0, count));
  const sections = buildSections(orderedItems);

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

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === "object") return resolve(stripDangerousKeys(req.body));
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      const buf = typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk;
      size += buf.length;
      if (size > 3 * 1024 * 1024) {
        const err = new Error("Image/payload too large (max 3MB)");
        err.statusCode = 413;
        reject(err);
        return;
      }
      chunks.push(buf);
    });
    req.on("end", () => {
      if (chunks.length === 0) return resolve({});
      try {
        resolve(stripDangerousKeys(JSON.parse(Buffer.concat(chunks).toString("utf8"))));
      } catch {
        const err = new Error("Invalid JSON");
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJSON(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.statusCode = status;
  const allHeaders = {
    ...SECURITY_HEADERS,
    "Content-Type": "application/json; charset=utf-8",
    ...extraHeaders
  };
  if (typeof res.setHeader === "function") {
    for (const [k, v] of Object.entries(allHeaders)) res.setHeader(k, v);
  } else if (typeof res.writeHead === "function") {
    res.writeHead(status, allHeaders);
  }
  res.end(body);
}

function isSameOrigin(req) {
  const origin = req.headers["origin"];
  if (!origin) return true;
  try {
    return new URL(origin).host === String(req.headers["host"] || "");
  } catch {
    return false;
  }
}

module.exports = async function handler(req, res) {
  try {
    if (INIT_ERROR) {
      return sendJSON(res, 500, { error: "API init failed: " + INIT_ERROR });
    }
    const url = new URL(req.url || "/", `https://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;
    const method = req.method || "GET";
    const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "anon").split(",")[0].trim().slice(0, 64);

    if (!["GET", "POST", "PUT", "DELETE", "HEAD", "OPTIONS"].includes(method)) {
      return sendJSON(res, 405, { error: "Method not allowed" });
    }
    if (["POST", "PUT", "DELETE"].includes(method) && !isSameOrigin(req)) {
      return sendJSON(res, 403, { error: "Cross-origin request blocked." });
    }
    const rl = checkRateLimit(ip, pathname === "/api/generate" ? "gen" : "api", pathname === "/api/generate" ? 25 : 120, 60000);
    if (!rl.allowed) {
      return sendJSON(res, 429, { error: "Rate limit exceeded. Please try again shortly." }, { "Retry-After": String(rl.retryAfter) });
    }

    // 1. Health
    if (pathname === "/api/health" && method === "GET") {
      const aiProvider = getAIProvider();
      return sendJSON(res, 200, {
        status: "ok",
        app: "Abhyas AI",
        version: "2.1 Final",
        runtime: "vercel-serverless",
        storage: "client",
        questionsInBank: BANK_ITEMS.length,
        aiMode: aiProvider ? "live_ai" : "smart_bank",
        aiProvider: aiProvider || null
      });
    }

    // 2. Question stats
    if (pathname === "/api/questions/stats" && method === "GET") {
      const bySubject = {};
      for (const q of BANK_ITEMS) {
        if (!bySubject[q.subject]) bySubject[q.subject] = { total: 0, Easy: 0, Medium: 0, Hard: 0 };
        bySubject[q.subject].total += 1;
        bySubject[q.subject][q.difficulty] = (bySubject[q.subject][q.difficulty] || 0) + 1;
      }
      return sendJSON(res, 200, { total: BANK_ITEMS.length, bySubject, aiMode: getAIProvider() ? "live_ai" : "smart_bank" });
    }

    // 3. Generate Mock Test (zero-repeat via client-sent excludeHashes!)
    if (pathname === "/api/generate" && method === "POST") {
      const body = await readJsonBody(req);
      const exam = String(body.exam || "SSC CGL").trim().slice(0, 80) || "SSC CGL";
      const subject = String(body.subject || "Mixed Mock").trim().slice(0, 60);
      const language = ["Bilingual", "Hindi", "English"].includes(body.language) ? body.language : "Bilingual";
      const difficulty = ["Easy", "Medium", "Hard"].includes(body.difficulty) ? body.difficulty : "Medium";
      const count = Math.min(25, Math.max(3, parseInt(body.count, 10) || 10));
      const negativeMarking = [0, 0.25, 0.33, 0.5].includes(Number(body.negativeMarking)) ? Number(body.negativeMarking) : 0;
      const excludeHashes = Array.isArray(body.excludeHashes) ? body.excludeHashes : [];

      let picked = null;
      let source = "Verified VVI Bank";
      let meta = { totalInPool: BANK_ITEMS.length, unseenRemaining: 0, poolCycled: false };

      if (getAIProvider()) {
        const prompt = `You are an expert Indian competitive exam question setter. Generate exactly ${count} unique, factually accurate MCQs for "${exam}". Subject: "${subject}". Difficulty: "${difficulty}". ${subject !== "Mixed Mock" && subject !== "General Knowledge" ? `ALL questions MUST strictly belong to "${subject}" only.` : "Group questions cleanly by subject section."} Return ONLY JSON: {"questions":[{"subject":"${subject === "Mixed Mock" ? "Indian Polity" : subject}","difficulty":"${difficulty}","en":{"question":"...","options":["A","B","C","D"],"explanation":"..."},"hi":{"question":"...","options":["A","B","C","D"],"explanation":"..."},"answer":0}]}`;
        const raw = await callLLMText(prompt, true);
        const parsed = extractJSON(raw);
        const list = Array.isArray(parsed?.questions) ? parsed.questions : [];
        const valid = list.filter((q) => q && q.en && q.hi && Array.isArray(q.en.options) && q.en.options.length === 4 && Array.isArray(q.hi.options) && q.hi.options.length === 4 && Number.isInteger(Number(q.answer)) && Number(q.answer) >= 0 && Number(q.answer) <= 3);
        if (valid.length >= Math.min(3, count)) {
          picked = sortSubjectWise(
            valid.slice(0, count).map((q) => ({
              ...q,
              subject: (subject !== "Mixed Mock" && subject !== "General Knowledge") ? subject : (q.subject || "General Knowledge"),
              hash: questionHash(q.en.question),
              answer: Number(q.answer)
            }))
          );
          source = "Live AI";
        }
      }

      let sections = [];
      if (!picked) {
        const sel = selectQuestions({ exam, subject, difficulty, count }, excludeHashes);
        picked = sel.items;
        sections = sel.sections;
        meta = sel.meta;
        source = picked.some((p) => p.source === "Dynamic Engine") ? "Smart VVI Bank + 1000+ Engine" : "Verified VVI Bank";
      } else {
        sections = buildSections(picked);
      }

      const formatted = picked.map((item) => formatQuestionForLanguage(item, language));
      return sendJSON(res, 200, {
        source, exam, subject, language, difficulty, negativeMarking,
        count: formatted.length, sections, meta, questions: formatted
      });
    }

    // 4. Server-verified Exam Grading
    if (pathname === "/api/submit" && method === "POST") {
      const body = await readJsonBody(req);
      const questions = Array.isArray(body.questions) ? body.questions : [];
      const answers = Array.isArray(body.answers) ? body.answers : [];
      if (questions.length === 0 || questions.length > 50) {
        return sendJSON(res, 400, { error: "Invalid question count." });
      }
      const negativeMarking = [0, 0.25, 0.33, 0.5].includes(Number(body.negativeMarking)) ? Number(body.negativeMarking) : 0;
      let correct = 0, wrong = 0, skipped = 0;
      const subjectStats = {};
      questions.forEach((q, i) => {
        const subj = String(q?.subject || "General Knowledge").slice(0, 50);
        if (!subjectStats[subj]) subjectStats[subj] = { correct: 0, wrong: 0, skipped: 0, total: 0 };
        subjectStats[subj].total += 1;
        const dbItem = q?.id ? BANK_BY_ID.get(Number(q.id)) : null;
        const trueAns = dbItem ? dbItem.answer : (Number.isInteger(Number(q?.answer)) ? Number(q.answer) : 0);
        const ans = answers[i];
        if (ans === null || ans === undefined) { skipped++; subjectStats[subj].skipped++; }
        else if (Number(ans) === trueAns) { correct++; subjectStats[subj].correct++; }
        else { wrong++; subjectStats[subj].wrong++; }
      });
      const attempted = correct + wrong;
      const now = Date.now();
      const totalSec = Math.max(0, Math.min(7200, parseInt(body.totalSec, 10) || questions.length * 60));
      const remainingSec = Math.max(0, parseInt(body.remainingSec, 10) || 0);
      return sendJSON(res, 200, {
        storage: "client",
        record: {
          id: now,
          exam: String(body.exam || "SSC CGL").slice(0, 80),
          subject: String(body.subject || "Mixed Mock").slice(0, 60),
          language: ["Bilingual", "Hindi", "English"].includes(body.language) ? body.language : "Bilingual",
          difficulty: ["Easy", "Medium", "Hard"].includes(body.difficulty) ? body.difficulty : "Medium",
          negativeMarking,
          source: String(body.source || "Verified VVI Bank").slice(0, 50),
          total: questions.length,
          correct, wrong, skipped,
          marks: Math.round((correct - wrong * negativeMarking) * 100) / 100,
          maxMarks: questions.length,
          accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
          timeTakenSec: Math.max(0, Math.min(totalSec, totalSec - remainingSec)),
          totalSec,
          subjectStats,
          createdAt: now,
          date: new Date(now).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
        }
      });
    }

    // 5. Study Notes Generator (Exam-Focused: 10/20/30 zero-repeat VVI Q&A + Key Points)
    if (pathname === "/api/notes" && method === "POST") {
      const body = await readJsonBody(req);
      const exam = String(body.exam || "SSC CGL").trim().slice(0, 80);
      const rawSubj = String(body.subject || "").trim().slice(0, 60);
      const isExamAll = !rawSubj || rawSubj === "__EXAM_ALL__" || rawSubj === "Mixed Mock";
      const subject = isExamAll ? "__EXAM_ALL__" : rawSubj;
      const topic = String(body.topic || "").trim().slice(0, 120);
      const language = ["Bilingual", "Hindi", "English"].includes(body.language) ? body.language : "Bilingual";
      const questionCount = Math.min(30, Math.max(5, parseInt(body.questionCount, 10) || 10));
      const excludeHashes = Array.isArray(body.excludeHashes) ? body.excludeHashes.slice(-5000) : [];

      if (getAIProvider()) {
        const prompt = isExamAll
          ? `Create complete high-yield VVI study revision notes covering the full syllabus of "${exam}". Language: "${language}". Return ONLY JSON: {"title":"...","keyPoints":["8-10 concise bullets"],"flashcards":[exactly ${questionCount} objects of {"question":"...","answer":"...","explanation":"..."}]}`
          : `Create high-yield VVI study revision notes for "${exam}". Subject: "${subject}". Topic: "${topic || "All VVI Topics"}". Language: "${language}". Return ONLY JSON: {"title":"...","keyPoints":["6-10 bullets"],"flashcards":[exactly ${questionCount} objects of {"question":"...","answer":"...","explanation":"..."}]}`;
        const raw = await callLLMText(prompt, true);
        const parsed = extractJSON(raw);
        if (parsed && Array.isArray(parsed.keyPoints) && parsed.keyPoints.length > 0) {
          return sendJSON(res, 200, {
            source: "Live AI Notes",
            title: String(parsed.title || `${exam} – VVI Revision Notes`).slice(0, 140),
            exam, subject: isExamAll ? exam : subject, topic, language, questionCount,
            generatedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
            keyPoints: parsed.keyPoints.slice(0, 14).map(String),
            flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards.slice(0, questionCount) : []
          });
        }
      }

      if (isExamAll) {
        const profile = getExamProfile(exam);
        const coreSubjects = profile.core.slice();
        const perSubj = Math.max(1, Math.floor(questionCount / coreSubjects.length));
        const seenSet = new Set(excludeHashes);
        const pickedHashes = new Set();
        const flashcards = [];
        const keyPoints = [];
        const sections = [];

        const SUBJ_HI = {
          "Indian Polity": "भारतीय राजव्यवस्था",
          "History": "भारतीय इतिहास",
          "Geography": "भूगोल",
          "Economy": "अर्थव्यवस्था एवं बैंकिंग",
          "Current Affairs & Static GK": "समसामयिकी एवं स्टैटिक GK",
          "General Science": "सामान्य विज्ञान",
          "Mathematics": "गणित",
          "Reasoning": "रीजनिंग",
          "Computer Awareness": "कंप्यूटर जागरूकता",
          "English Language": "अंग्रेजी भाषा",
          "Hindi Grammar": "हिन्दी व्याकरण"
        };

        const fmtAns = (hiOpt, enOpt) => {
          const h = String(hiOpt || "").trim();
          const e = String(enOpt || "").trim();
          if (!h) return e;
          if (!e) return h;
          const hl = h.toLowerCase(), el = e.toLowerCase();
          if (hl === el || hl.includes(`(${el})`) || hl.includes(el)) return h;
          if (el.includes(hl)) return e;
          return `${h} / ${e}`;
        };

        const examLow = exam.toLowerCase();
        const isHigh = (r) => r.difficulty === "Medium" || r.difficulty === "Hard";
        const isPyq = (r) => Boolean(r.pyq_tag);

        coreSubjects.forEach((subj, idx) => {
          const target = idx === coreSubjects.length - 1 ? Math.max(perSubj, questionCount - flashcards.length) : perSubj;
          const notePack = generateStudyNotes({ exam, subject: subj, topic: "", language, questionCount: target, excludeHashes: Array.from(seenSet), dbRows: BANK_ROWS });
          const secKeyPoints = Array.isArray(notePack.keyPoints) ? notePack.keyPoints.slice(0, 3) : [];
          secKeyPoints.forEach((pt) => keyPoints.push(`[${subj}] ${pt}`));

          const subjRows = BANK_ROWS.filter((r) => r.subject === subj);
          const rankedUnseen = [
            ...shuffle(subjRows.filter((r) => !seenSet.has(r.hash) && !pickedHashes.has(r.hash) && isPyq(r) && String(r.exam_tags || "").toLowerCase().includes(examLow))),
            ...shuffle(subjRows.filter((r) => !seenSet.has(r.hash) && !pickedHashes.has(r.hash) && isPyq(r) && !String(r.exam_tags || "").toLowerCase().includes(examLow))),
            ...shuffle(subjRows.filter((r) => !seenSet.has(r.hash) && !pickedHashes.has(r.hash) && !isPyq(r) && isHigh(r) && String(r.exam_tags || "").toLowerCase().includes(examLow))),
            ...shuffle(subjRows.filter((r) => !seenSet.has(r.hash) && !pickedHashes.has(r.hash) && !isPyq(r) && isHigh(r))),
            ...shuffle(subjRows.filter((r) => !seenSet.has(r.hash) && !pickedHashes.has(r.hash) && r.difficulty === "Easy"))
          ];
          const rankedFallback = [
            ...shuffle(subjRows.filter((r) => seenSet.has(r.hash) && !pickedHashes.has(r.hash) && (isPyq(r) || isHigh(r)))),
            ...shuffle(subjRows.filter((r) => seenSet.has(r.hash) && !pickedHashes.has(r.hash)))
          ];

          const secCards = [];
          for (const r of [...rankedUnseen, ...rankedFallback]) {
            if (secCards.length >= target || flashcards.length >= questionCount) break;
            if (r.hash && pickedHashes.has(r.hash)) continue;
            if (r.hash) pickedHashes.add(r.hash);
            let oEn = [], oHi = [];
            try { oEn = JSON.parse(r.opts_en); } catch {}
            try { oHi = JSON.parse(r.opts_hi); } catch {}
            const card = {
              hash: r.hash || null,
              subject: r.subject,
              difficulty: r.difficulty,
              pyqTag: r.pyq_tag || "",
              question: language === "Hindi" ? r.q_hi : language === "English" ? r.q_en : `${r.q_hi}\n${r.q_en}`,
              answer: language === "Hindi" ? (oHi[r.answer] || oEn[r.answer]) : language === "English" ? oEn[r.answer] : fmtAns(oHi[r.answer], oEn[r.answer]),
              explanation: language === "Hindi" ? r.exp_hi : language === "English" ? r.exp_en : `${r.exp_hi}\n${r.exp_en}`
            };
            secCards.push(card);
            flashcards.push(card);
          }

          // Top up Math / Reasoning dynamically with PYQ-level problems
          let safety = 0;
          while (secCards.length < target && flashcards.length < questionCount && (subj === "Mathematics" || subj === "Reasoning") && safety < 50) {
            safety++;
            const gen = subj === "Mathematics" ? generateMathV2("Medium") : generateReasoningV2("Medium");
            if (!gen || !gen.en || !gen.hi) continue;
            const h = questionHash(gen.en.question);
            if (seenSet.has(h) || pickedHashes.has(h)) continue;
            pickedHashes.add(h);
            const card = {
              hash: h,
              subject: subj,
              difficulty: gen.difficulty || "Medium",
              pyqTag: gen.pyqTag || "PYQ Pattern",
              question: language === "Hindi" ? gen.hi.question : language === "English" ? gen.en.question : `${gen.hi.question}\n${gen.en.question}`,
              answer: language === "Hindi" ? gen.hi.options[gen.answer] : language === "English" ? gen.en.options[gen.answer] : fmtAns(gen.hi.options[gen.answer], gen.en.options[gen.answer]),
              explanation: language === "Hindi" ? gen.hi.explanation : language === "English" ? gen.en.explanation : `${gen.hi.explanation}\n${gen.en.explanation}`
            };
            secCards.push(card);
            flashcards.push(card);
          }

          sections.push({
            subject: subj,
            title: language === "English" ? subj : `${subj} (${SUBJ_HI[subj] || subj})`,
            keyPoints: secKeyPoints,
            flashcards: secCards
          });
        });

        // Final top-up across core subjects if any slot remains (placed into matching subject section!)
        if (flashcards.length < questionCount) {
          const extraRows = shuffle(BANK_ROWS.filter((r) => coreSubjects.includes(r.subject) && !pickedHashes.has(r.hash) && (isPyq(r) || isHigh(r))));
          for (const r of extraRows) {
            if (flashcards.length >= questionCount) break;
            if (r.hash) pickedHashes.add(r.hash);
            let oEn = [], oHi = [];
            try { oEn = JSON.parse(r.opts_en); } catch {}
            try { oHi = JSON.parse(r.opts_hi); } catch {}
            const card = {
              hash: r.hash || null,
              subject: r.subject,
              difficulty: r.difficulty,
              pyqTag: r.pyq_tag || "",
              question: language === "Hindi" ? r.q_hi : language === "English" ? r.q_en : `${r.q_hi}\n${r.q_en}`,
              answer: language === "Hindi" ? (oHi[r.answer] || oEn[r.answer]) : language === "English" ? oEn[r.answer] : fmtAns(oHi[r.answer], oEn[r.answer]),
              explanation: language === "Hindi" ? r.exp_hi : language === "English" ? r.exp_en : `${r.exp_hi}\n${r.exp_en}`
            };
            flashcards.push(card);
            const targetSec = sections.find((s) => s.subject === r.subject);
            if (targetSec) targetSec.flashcards.push(card);
          }
        }

        const title = language === "English"
          ? `${exam} – Subject-Wise PYQ Revision Notes`
          : `${exam} – विषयवार PYQ रिवीजन नोट्स`;
        return sendJSON(res, 200, {
          source: "PYQ Verified Notes",
          title,
          exam,
          subject: coreSubjects.join(" • "),
          topic: "",
          language,
          questionCount: flashcards.length,
          totalInPool: BANK_ROWS.filter((r) => coreSubjects.includes(r.subject)).length,
          generatedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
          sections,
          keyPoints,
          flashcards
        });
      }

      const notesData = generateStudyNotes({ exam, subject, topic, language, questionCount, excludeHashes, dbRows: BANK_ROWS });
      if ((subject === "Mathematics" || subject === "Reasoning") && Array.isArray(notesData.flashcards) && notesData.flashcards.length < questionCount) {
        const usedQ = new Set(notesData.flashcards.map((f) => String(f.question || "").toLowerCase()));
        let safety = 0;
        while (notesData.flashcards.length < questionCount && safety < 80) {
          safety++;
          const gen = subject === "Mathematics" ? generateMathV2("Medium") : generateReasoningV2("Medium");
          if (!gen || !gen.en || !gen.hi) continue;
          const h = questionHash(gen.en.question);
          const qText = language === "Hindi" ? gen.hi.question : language === "English" ? gen.en.question : `${gen.hi.question}\n${gen.en.question}`;
          if (usedQ.has(qText.toLowerCase())) continue;
          usedQ.add(qText.toLowerCase());
          notesData.flashcards.push({
            hash: h,
            subject,
            difficulty: gen.difficulty || "Medium",
            question: qText,
            answer: language === "Hindi" ? gen.hi.options[gen.answer] : language === "English" ? gen.en.options[gen.answer] : (gen.hi.options[gen.answer] === gen.en.options[gen.answer] ? gen.en.options[gen.answer] : `${gen.hi.options[gen.answer]} / ${gen.en.options[gen.answer]}`),
            explanation: language === "Hindi" ? gen.hi.explanation : language === "English" ? gen.en.explanation : `${gen.hi.explanation}\n${gen.en.explanation}`
          });
        }
        notesData.questionCount = notesData.flashcards.length;
      }
      return sendJSON(res, 200, notesData);
    }

    // 6. Auto-Detect AI Doubt Solver (Text + Photo/Camera)
    if (pathname === "/api/doubt" && method === "POST") {
      const body = await readJsonBody(req);
      const query = String(body.query || "").trim().slice(0, 800);
      const ALLOWED_MIMES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
      let image = null;
      if (body.imageBase64 && typeof body.imageBase64 === "string") {
        const mime = String(body.imageMime || "image/jpeg").toLowerCase();
        if (!ALLOWED_MIMES.has(mime)) {
          return sendJSON(res, 400, { error: "Only JPG, PNG, or WEBP photos are supported." });
        }
        const cleaned = body.imageBase64.replace(/^data:image\/[a-z]+;base64,/i, "").replace(/\s+/g, "");
        if (cleaned.length > 2.6 * 1024 * 1024) {
          return sendJSON(res, 413, { error: "Photo is too large. Please upload a smaller image." });
        }
        image = { mime: mime === "image/jpg" ? "image/jpeg" : mime, base64: cleaned };
      }

      if (!image && query.length < 2) {
        return sendJSON(res, 400, { error: "Please type your question or upload a photo." });
      }

      const detectedSubject = query.length >= 2 ? detectSubject(query) : "General Knowledge";
      const detectedLang = query.length >= 2 ? detectLanguageStyle(query) : "Bilingual (Hindi + English)";

      if (getAIProvider()) {
        const prompt = image
          ? `You are Abhyas AI tutor for Indian competitive exams. Read the question from this image carefully${query ? ` (student note: "${query}")` : ""}, auto-detect its subject, and solve it step-by-step in ${detectedLang}. Return ONLY JSON: {"detectedQuestion":"exact question text read from photo","detectedSubject":"...","answer":"...","explanation":"...","tip":"..."}`
          : `You are Abhyas AI tutor for Indian competitive exams. Auto-detect subject and answer clearly in ${detectedLang}. Question: "${query}". Return ONLY JSON: {"detectedSubject":"...","answer":"...","explanation":"...","tip":"..."}`;
        const raw = await callLLMText(prompt, true, image);
        const parsed = extractJSON(raw);
        if (parsed && parsed.answer) {
          return sendJSON(res, 200, {
            id: Date.now(),
            query: String(parsed.detectedQuestion || query || "Photo Question").slice(0, 300),
            source: image ? "Live Vision AI" : "Live AI Tutor",
            detectedSubject: String(parsed.detectedSubject || detectedSubject),
            answer: String(parsed.answer),
            explanation: String(parsed.explanation || ""),
            tip: String(parsed.tip || ""),
            related: []
          });
        }
      }

      // No Vision AI key active: tell client to run on-device OCR on the photo
      if (image && query.length < 2) {
        return sendJSON(res, 200, {
          needsOcr: true,
          message: "Reading text from your photo…"
        });
      }

      const resData = solveDoubtFromBank(query, BANK_ROWS);
      return sendJSON(res, 200, { id: Date.now(), query, ...resData });
    }

    // Client-side storage acknowledgements for Vercel stateless mode
    if (pathname === "/api/seen/reset" && method === "POST") return sendJSON(res, 200, { ok: true, storage: "client" });
    if (pathname === "/api/history" && method === "GET") return sendJSON(res, 200, { storage: "client", stats: { testsTaken: 0, lifetimeAccuracy: 0, totalCorrect: 0, totalWrong: 0, totalSkipped: 0, bestAccuracy: 0, todayQuestions: 0, dailyGoal: 20, streakDays: 0, bookmarksCount: 0 }, weakSubject: null, subjectMastery: [], trend: [], attempts: [] });
    if (pathname.startsWith("/api/history")) return sendJSON(res, 200, { ok: true, storage: "client" });
    if (pathname === "/api/bookmarks" && method === "GET") return sendJSON(res, 200, { storage: "client", bookmarks: [] });
    if (pathname.startsWith("/api/bookmarks")) return sendJSON(res, 200, { ok: true, storage: "client" });
    if (pathname === "/api/doubts" && method === "GET") return sendJSON(res, 200, { storage: "client", doubts: [] });
    if (pathname.startsWith("/api/doubts")) return sendJSON(res, 200, { ok: true, storage: "client" });
    if (pathname === "/api/session" && method === "GET") return sendJSON(res, 200, { session: null, storage: "client" });
    if (pathname === "/api/session") return sendJSON(res, 200, { ok: true, storage: "client" });
    if (pathname === "/api/preferences" && method === "GET") return sendJSON(res, 200, { prefs: {}, storage: "client" });
    if (pathname === "/api/preferences") return sendJSON(res, 200, { ok: true, storage: "client" });

    return sendJSON(res, 404, { error: "API route not found" });
  } catch (err) {
    const code = Number(err && err.statusCode) || 500;
    if (code >= 500) console.error("[Abhyas Vercel API] Error:", err);
    return sendJSON(res, code, { error: code >= 500 ? "Internal server error" : (err.message || "Bad request") });
  }
};

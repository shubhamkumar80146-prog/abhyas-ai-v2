(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const VIEWS = ["viewHome", "viewSetup", "viewExam", "viewResult", "viewHistory", "viewBookmarks", "viewDoubt", "viewNotes"];
  const VIEW_HASH = {
    viewHome: "home",
    viewSetup: "mock-test",
    viewExam: "exam",
    viewResult: "result",
    viewHistory: "history",
    viewBookmarks: "saved",
    viewDoubt: "ask-ai",
    viewNotes: "notes"
  };
  const HASH_VIEW = Object.fromEntries(Object.entries(VIEW_HASH).map(([v, h]) => [h, v]));
  const KEYS = {
    THEME: "abhyas_ai_theme_v2",
    FONT_SIZE: "abhyas_ai_font_v2",
    SPLASH_SEEN: "abhyas_ai_splash_seen_v2",
    RESUME_CACHE: "abhyas_ai_resume_v2"
  };
  const OPTION_KEYS = ["A", "B", "C", "D"];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 50; // 314.159

  const state = {
    language: "Bilingual",
    negativeMarking: 0,
    lastParams: null,
    exam: null,
    timerId: null,
    saveTimerId: null,
    isGenerating: false,
    isSubmitting: false,
    lastResult: null,
    reviewFilter: "all",
    backendOnline: false,
    questionCount: 0,
    aiMode: "smart_bank",
    modalCallback: null,
    activeView: "viewHome",
    fontSize: "md",
    savedHashes: new Set(),
    savedItems: [],
    weakSubjectName: null,
    tabSwitches: 0,
    doubtPhoto: null
  };

  // Global crash safety: never leave loading overlay stuck on unexpected errors
  window.addEventListener("error", () => {
    try {
      const ov = document.getElementById("loadingOverlay");
      if (ov) ov.classList.add("hidden");
      const btn = document.getElementById("btnStartTest");
      if (btn) btn.disabled = false;
      state.isGenerating = false;
      state.isSubmitting = false;
    } catch {}
  });
  window.addEventListener("unhandledrejection", () => {
    try {
      const ov = document.getElementById("loadingOverlay");
      if (ov) ov.classList.add("hidden");
      state.isGenerating = false;
      state.isSubmitting = false;
    } catch {}
  });

  // ==================== SAFE STORAGE ====================
  function lsGet(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function lsSet(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }
  function lsDel(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {}
  }

  // ==================== VERCEL SERVERLESS PER-STUDENT STORAGE ADAPTER ====================
  const CS = {
    SEEN: "abhyas_v_seen",
    SEEN_EXAM: "abhyas_v_seen_exam",
    SEEN_NOTES: "abhyas_v_seen_notes",
    HISTORY: "abhyas_v_history",
    BOOKMARKS: "abhyas_v_bookmarks",
    DOUBTS: "abhyas_v_doubts",
    SESSION: "abhyas_v_session"
  };

  function buildLocalHistorySummary() {
    const rows = lsGet(CS.HISTORY, []);
    const bookmarks = lsGet(CS.BOOKMARKS, []);
    let totalCorrect = 0, totalWrong = 0, totalSkipped = 0, bestAcc = 0, todayQuestions = 0;
    const todayKey = new Date().toLocaleDateString("en-CA");
    const activeDays = new Set();
    const subjectAgg = {};
    const attempts = rows.map((entry) => {
      const r = entry.record || entry;
      totalCorrect += Number(r.correct) || 0;
      totalWrong += Number(r.wrong) || 0;
      totalSkipped += Number(r.skipped) || 0;
      if ((Number(r.accuracy) || 0) > bestAcc) bestAcc = Number(r.accuracy) || 0;
      const dk = new Date(r.createdAt || Date.now()).toLocaleDateString("en-CA");
      activeDays.add(dk);
      if (dk === todayKey) todayQuestions += Number(r.total) || 0;
      const sStats = r.subjectStats || {};
      for (const [subj, st] of Object.entries(sStats)) {
        if (!subjectAgg[subj]) subjectAgg[subj] = { correct: 0, wrong: 0, skipped: 0, total: 0 };
        subjectAgg[subj].correct += st.correct || 0;
        subjectAgg[subj].wrong += st.wrong || 0;
        subjectAgg[subj].skipped += st.skipped || 0;
        subjectAgg[subj].total += st.total || 0;
      }
      return r;
    });
    let streakDays = 0;
    const cursor = new Date();
    if (!activeDays.has(cursor.toLocaleDateString("en-CA"))) cursor.setDate(cursor.getDate() - 1);
    while (activeDays.has(cursor.toLocaleDateString("en-CA"))) { streakDays++; cursor.setDate(cursor.getDate() - 1); }
    const att = totalCorrect + totalWrong;
    const subjectMastery = Object.entries(subjectAgg).map(([subject, st]) => {
      const a = st.correct + st.wrong;
      return { subject, ...st, accuracy: a > 0 ? Math.round((st.correct / a) * 100) : 0 };
    }).sort((a, b) => b.total - a.total);
    const weakSubject = subjectMastery.filter((s) => s.correct + s.wrong >= 2).sort((a, b) => a.accuracy - b.accuracy)[0] || null;
    return {
      stats: {
        testsTaken: attempts.length,
        lifetimeAccuracy: att > 0 ? Math.round((totalCorrect / att) * 100) : 0,
        totalCorrect, totalWrong, totalSkipped,
        bestAccuracy: bestAcc,
        todayQuestions, dailyGoal: 20, streakDays,
        bookmarksCount: bookmarks.length
      },
      weakSubject, subjectMastery,
      trend: attempts.slice(0, 12).reverse().map((i) => ({ id: i.id, label: i.date, accuracy: i.accuracy, score: `${i.correct}/${i.total}` })),
      attempts
    };
  }

  // ==================== API HELPER ====================
  async function api(path, options = {}) {
    const method = options.method || "GET";
    let body = options.body;

    // On Vercel serverless mode, serve per-student data privately from localStorage
    if (state.clientStorage) {
      if (path === "/api/seen/reset" && method === "POST") { lsDel(CS.SEEN); lsDel(CS.SEEN_EXAM); lsDel(CS.SEEN_NOTES); return { ok: true }; }
      if (path === "/api/history" && method === "GET") return buildLocalHistorySummary();
      if (path === "/api/history" && method === "DELETE") { lsDel(CS.HISTORY); return { ok: true }; }
      const hm = path.match(/^\/api\/history\/(\d+)$/);
      if (hm) {
        const id = Number(hm[1]);
        const rows = lsGet(CS.HISTORY, []);
        if (method === "GET") {
          const found = rows.find((e) => Number((e.record || e).id) === id);
          if (!found) throw new Error("Attempt not found");
          return found;
        }
        if (method === "DELETE") {
          lsSet(CS.HISTORY, rows.filter((e) => Number((e.record || e).id) !== id));
          return { ok: true };
        }
      }
      if (path === "/api/bookmarks" && method === "GET") return { bookmarks: lsGet(CS.BOOKMARKS, []) };
      if (path === "/api/bookmarks" && method === "POST") {
        const q = body && body.question;
        const hash = q?.hash || String(Date.now());
        const list = lsGet(CS.BOOKMARKS, []).filter((b) => b.hash !== hash);
        list.unshift({ hash, subject: q?.subject || "General Knowledge", difficulty: q?.difficulty || "Medium", question: q, note: "", createdAt: Date.now() });
        lsSet(CS.BOOKMARKS, list.slice(0, 200));
        return { ok: true, hash };
      }
      const bmm = path.match(/^\/api\/bookmarks\/([^/]+)$/);
      if (bmm && method === "DELETE") {
        lsSet(CS.BOOKMARKS, lsGet(CS.BOOKMARKS, []).filter((b) => b.hash !== bmm[1]));
        return { ok: true };
      }
      if (path === "/api/doubts" && method === "GET") return { doubts: lsGet(CS.DOUBTS, []) };
      const dm = path.match(/^\/api\/doubts\/(\d+)$/);
      if (dm && method === "DELETE") {
        lsSet(CS.DOUBTS, lsGet(CS.DOUBTS, []).filter((d) => Number(d.id) !== Number(dm[1])));
        return { ok: true };
      }
      if (path === "/api/session") {
        if (method === "GET") return { session: lsGet(CS.SESSION, null) };
        if (method === "PUT" || method === "POST") { lsSet(CS.SESSION, body); return { ok: true }; }
        if (method === "DELETE") { lsDel(CS.SESSION); return { ok: true }; }
      }
      if (path === "/api/preferences") {
        if (method === "GET") return { prefs: { theme: lsGet(KEYS.THEME, "warm"), fontSize: lsGet(KEYS.FONT_SIZE, "md") } };
        return { ok: true };
      }
      if (path === "/api/generate" && method === "POST") {
        body = { ...(body || {}), excludeHashes: lsGet(CS.SEEN_EXAM, lsGet(CS.SEEN, [])) };
      }
      if (path === "/api/notes" && method === "POST") {
        body = { ...(body || {}), excludeHashes: lsGet(CS.SEEN_NOTES, []) };
      }
    }
    // Also attach seen hashes EVEN IF /api/health hasn't resolved yet (eliminates reload race repeats!)
    if (path === "/api/generate" && method === "POST" && !body?.excludeHashes) {
      body = { ...(body || {}), excludeHashes: lsGet(CS.SEEN_EXAM, lsGet(CS.SEEN, [])) };
    }
    if (path === "/api/notes" && method === "POST" && !body?.excludeHashes) {
      body = { ...(body || {}), excludeHashes: lsGet(CS.SEEN_NOTES, []) };
    }

    const controller = new AbortController();
    const timeoutMs = options.timeoutMs || 20000;
    const tid = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(path, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal
      });
      window.clearTimeout(tid);
      if (!res.ok) {
        let msg = `HTTP ${res.status}`;
        try {
          const data = await res.json();
          if (data && data.error) msg = data.error;
        } catch {}
        throw new Error(msg);
      }
      const data = await res.json();

      // Auto-detect Vercel serverless mode on health check
      if (path === "/api/health" && data && data.storage === "client") {
        state.clientStorage = true;
      }
      // ALWAYS persist seen hashes into separate exam & notes pools (cap 5000, zero reload race!)
      if (path === "/api/generate" && Array.isArray(data?.questions)) {
        const seen = new Set(lsGet(CS.SEEN_EXAM, lsGet(CS.SEEN, [])));
        data.questions.forEach((q) => { if (q && q.hash) seen.add(q.hash); });
        lsSet(CS.SEEN_EXAM, Array.from(seen).slice(-5000));
      }
      if (path === "/api/notes" && Array.isArray(data?.flashcards)) {
        const seen = new Set(lsGet(CS.SEEN_NOTES, []));
        data.flashcards.forEach((f) => { if (f && f.hash) seen.add(f.hash); });
        lsSet(CS.SEEN_NOTES, Array.from(seen).slice(-5000));
      }
      // Save server-graded attempt locally on Vercel
      if (state.clientStorage && path === "/api/submit" && data?.record) {
        const rows = lsGet(CS.HISTORY, []);
        rows.unshift({ record: data.record, questions: body.questions || [], answers: body.answers || [], marked: body.marked || [] });
        lsSet(CS.HISTORY, rows.slice(0, 100));
        lsDel(CS.SESSION);
      }
      // Save solved doubt locally on Vercel (deduplicated)
      if (state.clientStorage && path === "/api/doubt" && data?.answer) {
        const qNorm = String(data.query || "").trim().toLowerCase();
        const doubts = lsGet(CS.DOUBTS, []).filter((d) => String(d.query || "").trim().toLowerCase() !== qNorm);
        doubts.unshift({
          id: data.id || Date.now(), query: data.query, detectedSubject: data.detectedSubject,
          answer: data.answer, explanation: data.explanation, tip: data.tip || "", source: data.source,
          date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
        });
        lsSet(CS.DOUBTS, doubts.slice(0, 30));
      }
      return data;
    } catch (err) {
      window.clearTimeout(tid);
      throw err;
    }
  }

  // ==================== TOAST & MODAL ====================
  let toastTid = null;
  function toast(message, isError = false) {
    const wrap = $("toastWrap");
    if (!wrap) return;
    if (toastTid) {
      window.clearTimeout(toastTid);
      toastTid = null;
    }
    wrap.innerHTML = "";
    const el = document.createElement("div");
    el.className = "toast" + (isError ? " err" : "");
    el.textContent = message;
    wrap.appendChild(el);
    toastTid = window.setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      window.setTimeout(() => el.remove(), 220);
      toastTid = null;
    }, 2200);
  }

  function openModal({ title, message, confirmLabel = "Confirm", onConfirm, danger = false, stats = null }) {
    $("modalTitle").textContent = title;
    $("modalMessage").textContent = message;
    const extra = $("modalExtra");
    extra.innerHTML = "";
    if (Array.isArray(stats) && stats.length > 0) {
      stats.forEach((s) => {
        const box = document.createElement("div");
        box.className = "m-stat";
        const strong = document.createElement("strong");
        strong.textContent = String(s.value);
        if (s.color) strong.style.color = s.color;
        const lbl = document.createElement("span");
        lbl.textContent = s.label;
        box.appendChild(strong);
        box.appendChild(lbl);
        extra.appendChild(box);
      });
      extra.classList.remove("hidden");
    } else {
      extra.classList.add("hidden");
    }
    const btn = $("modalConfirmBtn");
    btn.textContent = confirmLabel;
    btn.className = "btn " + (danger ? "btn-danger" : "btn-primary");
    state.modalCallback = onConfirm;
    $("modalOverlay").classList.remove("hidden");
    btn.focus();
  }

  function closeModal() {
    $("modalOverlay").classList.add("hidden");
    state.modalCallback = null;
  }

  // ==================== SPLASH ====================
  let splashDone = false;
  function hideSplash() {
    if (splashDone) return;
    splashDone = true;
    try { window.sessionStorage.setItem(KEYS.SPLASH_SEEN, "1"); } catch {}
    const el = $("splash");
    if (!el) return;
    el.classList.add("fade-out");
    window.setTimeout(() => el.classList.add("hidden"), 380);
  }

  // ==================== VIEW SWITCH + HISTORY API BACK ROUTING ====================
  function showView(viewId, opts = {}) {
    if (!VIEWS.includes(viewId)) viewId = "viewHome";
    const prevView = state.activeView;
    state.activeView = viewId;
    VIEWS.forEach((v) => {
      const el = $(v);
      if (el) el.classList.toggle("hidden", v !== viewId);
    });
    const navMap = { btnNavDoubt: "viewDoubt", btnNavNotes: "viewNotes", btnHistory: "viewHistory" };
    Object.entries(navMap).forEach(([id, v]) => {
      const el = $(id);
      if (el) el.classList.toggle("active", viewId === v);
    });
    if (!opts.fromPopState && window.history && window.history.pushState) {
      const hash = "#" + (VIEW_HASH[viewId] || "home");
      const cleanPath = (window.location.pathname || "/") + hash;
      try {
        if (opts.replace || (prevView === viewId && (window.location.hash !== hash || window.location.search))) {
          window.history.replaceState({ viewId }, "", cleanPath);
        } else if (prevView !== viewId || window.location.hash !== hash || window.location.search) {
          window.history.pushState({ viewId }, "", cleanPath);
        }
      } catch {}
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goHome(opts = {}) {
    if (state.exam) saveSession(true);
    stopTimer();
    checkResumeBanner();
    refreshQuickStats();
    showView("viewHome", opts);
  }

  // ==================== THEME ====================
  function applyTheme(mode) {
    const isDark = mode === "dark";
    document.body.classList.toggle("dark", isDark);
    $("themeIconSun").classList.toggle("hidden", !isDark);
    $("themeIconMoon").classList.toggle("hidden", isDark);
    $("btnTheme").setAttribute("aria-label", isDark ? "Switch to Warm Mode" : "Switch to Dark Mode");
  }

  function toggleTheme() {
    const next = document.body.classList.contains("dark") ? "warm" : "dark";
    lsSet(KEYS.THEME, next);
    applyTheme(next);
    api("/api/preferences", { method: "PUT", body: { theme: next } }).catch(() => {});
  }

  // ==================== FORMATTERS ====================
  function formatTime(sec) {
    const s = Math.max(0, sec | 0);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function resolveText(q, lang) {
    if (q && q.en && q.hi) {
      if (lang === "Hindi") {
        return { question: q.hi.question, options: q.hi.options, explanation: q.hi.explanation };
      }
      if (lang === "English") {
        return { question: q.en.question, options: q.en.options, explanation: q.en.explanation };
      }
      return {
        question: `${q.hi.question}\n${q.en.question}`,
        options: q.hi.options.map((h, i) => {
          const hs = String(h || "").trim();
          const es = String(q.en.options[i] || "").trim();
          const hl = hs.toLowerCase();
          const el = es.toLowerCase();
          if (!es || hl === el || hl.includes(`(${el})`) || hl.includes(el)) return hs;
          if (el.includes(hl)) return es;
          return `${hs} / ${es}`;
        }),
        explanation: `${q.hi.explanation}\n\n${q.en.explanation}`
      };
    }
    return { question: q.question, options: q.options, explanation: q.explanation };
  }

  // ==================== BACKEND SYNC ====================
  async function checkBackendHealth() {
    const dot = $("serverStatusDot");
    const txt = $("serverStatusText");
    try {
      const h = await api("/api/health", { timeoutMs: 4000 });
      state.backendOnline = true;
      state.questionCount = h.questionsInBank || 0;
      state.aiMode = h.aiMode || "smart_bank";
      dot.className = "status-dot online";
      if (h.aiMode === "live_ai") {
        txt.textContent = "Live AI Ready";
      } else if (state.clientStorage) {
        txt.textContent = `Live • ${state.questionCount}Q`;
      } else {
        txt.textContent = `Backend Live • ${state.questionCount}Q`;
      }
    } catch {
      state.backendOnline = false;
      dot.className = "status-dot offline";
      txt.textContent = "Offline";
    }
  }

  function applyFontSize(sz) {
    const valid = ["sm", "md", "lg"].includes(sz) ? sz : "md";
    state.fontSize = valid;
    const qt = $("questionText");
    const ol = $("optionsList");
    if (qt) {
      qt.classList.toggle("font-sm", valid === "sm");
      qt.classList.toggle("font-lg", valid === "lg");
    }
    if (ol) {
      ol.classList.toggle("font-sm", valid === "sm");
      ol.classList.toggle("font-lg", valid === "lg");
    }
  }

  async function loadBookmarksCache() {
    try {
      const data = await api("/api/bookmarks", { timeoutMs: 4000 });
      const items = Array.isArray(data.bookmarks) ? data.bookmarks : [];
      state.savedItems = items;
      state.savedHashes = new Set(items.map((i) => i.hash));
      const el = $("qsBookmarks");
      if (el) el.textContent = String(items.length);
    } catch {}
  }

  async function refreshQuickStats() {
    try {
      const data = await api("/api/history", { timeoutMs: 5000 });
      const st = data.stats;
      const bmCount = st ? (st.bookmarksCount || 0) : 0;
      if (st && (st.testsTaken > 0 || bmCount > 0)) {
        $("qsTests").textContent = String(st.testsTaken || 0);
        $("qsAcc").textContent = `${st.lifetimeAccuracy || 0}%`;
        $("qsToday").textContent = `${st.todayQuestions || 0}/${st.dailyGoal || 20}`;
        $("qsStreak").textContent = `${st.streakDays || 0}d`;
        $("qsBookmarks").textContent = String(bmCount);
        $("quickStatsStrip").classList.remove("hidden");
      } else {
        $("quickStatsStrip").classList.add("hidden");
      }
    } catch {
      // silent
    }
  }

  // Persist active exam to localStorage immediately & backend debounced
  function saveSession(immediate = false) {
    if (!state.exam) return;
    lsSet(KEYS.RESUME_CACHE, state.exam);
    if (state.saveTimerId) {
      window.clearTimeout(state.saveTimerId);
      state.saveTimerId = null;
    }
    const push = () => {
      if (!state.exam) return;
      api("/api/session", { method: "PUT", body: state.exam, timeoutMs: 5000 }).catch(() => {});
    };
    if (immediate) push();
    else state.saveTimerId = window.setTimeout(push, 600);
  }

  function clearSavedSession() {
    lsDel(KEYS.RESUME_CACHE);
    api("/api/session", { method: "DELETE", timeoutMs: 4000 }).catch(() => {});
  }

  async function checkResumeBanner() {
    let saved = null;
    try {
      const data = await api("/api/session", { timeoutMs: 4000 });
      saved = data.session || null;
    } catch {
      saved = lsGet(KEYS.RESUME_CACHE, null);
    }
    if (!saved || !Array.isArray(saved.questions) || saved.questions.length === 0) {
      $("resumeBanner").classList.add("hidden");
      return;
    }
    lsSet(KEYS.RESUME_CACHE, saved);
    const answered = (saved.answers || []).filter((a) => a !== null && a !== undefined).length;
    $("resumeMeta").textContent =
      `${saved.exam} • ${saved.subject} • ${answered}/${saved.questions.length} answered • ${formatTime(saved.remainingSec)} left`;
    $("resumeBanner").classList.remove("hidden");
  }

  // ==================== EXAM TIMER ====================
  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerUI() {
    if (!state.exam) return;
    const el = $("timerDisplay");
    el.textContent = formatTime(state.exam.remainingSec);
    el.classList.toggle("low", state.exam.remainingSec <= 60);
  }

  function startTimer() {
    stopTimer();
    updateTimerUI();
    state.timerId = window.setInterval(() => {
      if (!state.exam) return stopTimer();
      state.exam.remainingSec -= 1;
      updateTimerUI();
      if (state.exam.remainingSec % 5 === 0) {
        saveSession(true);
      }
      if (state.exam.remainingSec <= 0) {
        stopTimer();
        toast("Time up! Submitting your test…");
        submitExam();
      }
    }, 1000);
  }

  // ==================== ACTIVE EXAM RENDERING (ZERO-FLICKER + SECTION-WISE) ====================
  function buildExamSections(questions) {
    const sections = [];
    if (!Array.isArray(questions)) return sections;
    for (let i = 0; i < questions.length; i++) {
      const subj = questions[i]?.subject || "General Knowledge";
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

  function renderSectionTabs() {
    const ex = state.exam;
    const bar = $("examSectionTabs");
    if (!bar || !ex) return;
    const sections = buildExamSections(ex.questions);
    ex._sections = sections;
    if (sections.length <= 1) {
      bar.classList.add("hidden");
      bar.innerHTML = "";
      return;
    }
    bar.innerHTML = "";
    sections.forEach((sec, sIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "sec-tab";
      btn.dataset.start = String(sec.start);
      btn.dataset.end = String(sec.end);
      btn.dataset.sidx = String(sIdx);

      const label = document.createElement("span");
      label.textContent = sec.subject;

      const cnt = document.createElement("span");
      cnt.className = "sec-cnt";
      cnt.textContent = `0/${sec.count}`;

      btn.appendChild(label);
      btn.appendChild(cnt);
      btn.addEventListener("click", () => {
        if (!state.exam) return;
        state.exam.currentIndex = sec.start;
        renderQuestion();
      });
      bar.appendChild(btn);
    });
    bar.classList.remove("hidden");
  }

  function buildPalette() {
    const ex = state.exam;
    if (!ex) return;
    renderSectionTabs();
    const pal = $("questionPalette");
    pal.innerHTML = "";
    let prevSubj = null;
    ex.questions.forEach((q, i) => {
      const subj = q.subject || ex.subject;
      if (prevSubj !== null && subj !== prevSubj) {
        const sep = document.createElement("span");
        sep.className = "pal-sep";
        sep.setAttribute("aria-hidden", "true");
        pal.appendChild(sep);
      }
      prevSubj = subj;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pal-dot";
      btn.dataset.idx = String(i);
      btn.textContent = String(i + 1);
      btn.title = `Q${i + 1} • ${subj}`;
      btn.setAttribute("aria-label", `Go to question ${i + 1}, ${subj}`);
      btn.addEventListener("click", () => {
        if (!state.exam) return;
        state.exam.currentIndex = i;
        renderQuestion();
      });
      pal.appendChild(btn);
    });
    updatePaletteStates();
  }

  function updatePaletteStates() {
    const ex = state.exam;
    if (!ex) return;
    const dots = $("questionPalette").querySelectorAll(".pal-dot");
    let ansCount = 0;
    let markCount = 0;
    dots.forEach((d, i) => {
      const isAns = ex.answers[i] !== null && ex.answers[i] !== undefined;
      const isMark = Boolean(ex.marked && ex.marked[i]);
      if (isAns) ansCount++;
      if (isMark) markCount++;
      d.classList.toggle("answered", isAns);
      d.classList.toggle("marked", isMark);
      d.classList.toggle("current", i === ex.currentIndex);
    });
    $("cntAns").textContent = String(ansCount);
    $("cntMark").textContent = String(markCount);
    $("cntLeft").textContent = String(ex.questions.length - ansCount);

    const bar = $("examSectionTabs");
    if (bar && !bar.classList.contains("hidden") && Array.isArray(ex._sections)) {
      bar.querySelectorAll(".sec-tab").forEach((tab, sIdx) => {
        const sec = ex._sections[sIdx];
        if (!sec) return;
        let secAns = 0;
        for (let k = sec.start; k <= sec.end; k++) {
          if (ex.answers[k] !== null && ex.answers[k] !== undefined) secAns++;
        }
        const isActive = ex.currentIndex >= sec.start && ex.currentIndex <= sec.end;
        tab.classList.toggle("active", isActive);
        tab.classList.toggle("done", secAns === sec.count);
        tab.setAttribute("aria-selected", isActive ? "true" : "false");
        const cntEl = tab.querySelector(".sec-cnt");
        if (cntEl) cntEl.textContent = `${secAns}/${sec.count}`;
        if (isActive) {
          try { tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch {}
        }
      });
    }

    const pct = ex.questions.length > 0 ? Math.round((ansCount / ex.questions.length) * 100) : 0;
    $("examProgressFill").style.width = `${pct}%`;
  }

  function updateOptionSelectionUI() {
    const ex = state.exam;
    if (!ex) return;
    const selected = ex.answers[ex.currentIndex];
    const buttons = $("optionsList").querySelectorAll(".opt-btn");
    buttons.forEach((btn, i) => {
      const isSel = selected === i;
      btn.classList.toggle("selected", isSel);
      btn.setAttribute("aria-checked", isSel ? "true" : "false");
    });
  }

  function updateMarkButtonUI() {
    const ex = state.exam;
    if (!ex) return;
    const isMark = Boolean(ex.marked && ex.marked[ex.currentIndex]);
    const btn = $("btnMarkReview");
    btn.classList.toggle("active", isMark);
    btn.setAttribute("aria-pressed", isMark ? "true" : "false");
    btn.textContent = isMark ? "★ Marked" : "☆ Mark";
  }

  function updateInExamLangToggle() {
    const lang = state.exam?.language || "Bilingual";
    document.querySelectorAll("#inExamLangToggle .il-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
  }

  function renderQuestion() {
    const ex = state.exam;
    if (!ex) return;
    const idx = ex.currentIndex;
    const q = ex.questions[idx];
    const localized = resolveText(q, ex.language);

    const sections = ex._sections || buildExamSections(ex.questions);
    const activeSec = sections.find((s) => idx >= s.start && idx <= s.end);
    const subjLabel = activeSec && sections.length > 1
      ? `${activeSec.subject} • Q${idx - activeSec.start + 1}/${activeSec.count}`
      : (q.subject || ex.subject);
    const fullTag = q.pyqTag ? `${subjLabel} • ${q.pyqTag}` : subjLabel;

    $("examSourceTag").textContent = `${ex.source} • ${ex.exam}`;
    $("questionSubjectTag").textContent = fullTag;
    $("examMetaText").textContent = `Question ${idx + 1} of ${ex.questions.length}`;
    $("examMarksTag").textContent = ex.negativeMarking > 0 ? `+1 / −${ex.negativeMarking}` : "+1 / 0";
    $("questionText").textContent = localized.question;

    const list = $("optionsList");
    list.innerHTML = "";
    localized.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "radio";
      btn.className = "opt-btn";
      btn.dataset.optIdx = String(i);

      const k = document.createElement("span");
      k.className = "opt-key";
      k.textContent = OPTION_KEYS[i];

      const t = document.createElement("span");
      t.className = "opt-label";
      t.textContent = opt;

      btn.appendChild(k);
      btn.appendChild(t);
      btn.addEventListener("click", () => selectOption(i));
      list.appendChild(btn);
    });

    updateOptionSelectionUI();
    updateMarkButtonUI();
    updatePaletteStates();
    updateInExamLangToggle();

    $("btnPrev").disabled = idx === 0;
    $("btnNext").textContent = idx === ex.questions.length - 1 ? "Review & Finish" : "Save & Next →";
  }

  function selectOption(optIdx) {
    if (!state.exam) return;
    state.exam.answers[state.exam.currentIndex] = optIdx;
    updateOptionSelectionUI();
    updatePaletteStates();
    saveSession(false);
  }

  function clearCurrentOption() {
    if (!state.exam) return;
    const idx = state.exam.currentIndex;
    if (state.exam.answers[idx] === null) return;
    state.exam.answers[idx] = null;
    updateOptionSelectionUI();
    updatePaletteStates();
    saveSession(false);
    toast("Selection cleared");
  }

  function toggleMarkCurrent() {
    if (!state.exam) return;
    if (!Array.isArray(state.exam.marked)) {
      state.exam.marked = new Array(state.exam.questions.length).fill(false);
    }
    const idx = state.exam.currentIndex;
    state.exam.marked[idx] = !state.exam.marked[idx];
    updateMarkButtonUI();
    updatePaletteStates();
    saveSession(false);
  }

  function startExamUI() {
    showView("viewExam");
    buildPalette();
    renderQuestion();
    startTimer();
  }

  // ==================== START NEW TEST ====================
  async function startTest(overrideParams = null) {
    if (state.isGenerating) return;

    let params = overrideParams;
    if (!params) {
      let selectedExam = $("selExam").value;
      if (selectedExam === "Other") {
        const customVal = ($("customExamInput").value || "").trim().replace(/\s+/g, " ");
        if (customVal.length < 2) {
          $("customExamError").classList.remove("hidden");
          $("customExamInput").focus();
          return;
        }
        $("customExamError").classList.add("hidden");
        selectedExam = customVal;
      }
      params = {
        exam: selectedExam,
        subject: $("selSubject").value,
        language: state.language,
        count: parseInt($("selCount").value, 10) || 10,
        difficulty: $("selDifficulty").value,
        negativeMarking: state.negativeMarking
      };
    }

    state.lastParams = { ...params };
    state.isGenerating = true;
    $("btnStartTest").disabled = true;
    $("loadingTitle").textContent = "Mock Test Taiyar Ho Raha Hai...";
    $("loadingSub").textContent = `${params.exam} • ${params.subject} (${params.count} sawal) load ho rahe hain.`;
    $("loadingOverlay").classList.remove("hidden");

    try {
      const data = await api("/api/generate", { method: "POST", body: params, timeoutMs: 22000 });
      const questions = Array.isArray(data.questions) ? data.questions : [];
      if (questions.length === 0) throw new Error("No questions returned.");

      const totalSec = questions.length * 60;
      state.exam = {
        exam: params.exam,
        subject: params.subject,
        language: params.language,
        difficulty: params.difficulty,
        negativeMarking: params.negativeMarking,
        source: data.source || "Smart Bank",
        questions,
        answers: new Array(questions.length).fill(null),
        marked: new Array(questions.length).fill(false),
        currentIndex: 0,
        remainingSec: totalSec,
        totalSec
      };
      saveSession(true);
      startExamUI();
      toast(`${questions.length} unique sawal ready (${state.exam.source})`);
    } catch (err) {
      toast("Test start karne mein dikkat aayi: " + err.message, true);
    } finally {
      $("loadingOverlay").classList.add("hidden");
      $("btnStartTest").disabled = false;
      state.isGenerating = false;
    }
  }

  // ==================== SUBMIT & GRADE (SERVER-SIDE) ====================
  function promptSubmitExam() {
    if (!state.exam) return;
    const ex = state.exam;
    const answered = ex.answers.filter((a) => a !== null && a !== undefined).length;
    const marked = (ex.marked || []).filter(Boolean).length;
    const left = ex.questions.length - answered;
    openModal({
      title: "Submit Mock Test?",
      message: "Submit karne ke baad score, accuracy aur sabhi sawalon ke detailed solutions dikhenge.",
      confirmLabel: "Submit Test",
      stats: [
        { label: "Answered", value: answered, color: "var(--ok)" },
        { label: "Marked", value: marked, color: "var(--warn)" },
        { label: "Left", value: left, color: left > 0 ? "var(--bad)" : "var(--muted)" }
      ],
      onConfirm: submitExam
    });
  }

  async function submitExam() {
    if (state.isSubmitting || !state.exam) return;
    stopTimer();
    state.isSubmitting = true;
    const ex = state.exam;

    $("loadingTitle").textContent = "Result Analyze Ho Raha Hai...";
    $("loadingSub").textContent = "Score aur subject-wise breakdown backend par save ho raha hai.";
    $("loadingOverlay").classList.remove("hidden");

    let record = null;
    try {
      const resp = await api("/api/submit", {
        method: "POST",
        body: {
          exam: ex.exam,
          subject: ex.subject,
          language: ex.language,
          difficulty: ex.difficulty,
          negativeMarking: ex.negativeMarking || 0,
          source: ex.source,
          totalSec: ex.totalSec,
          remainingSec: ex.remainingSec,
          questions: ex.questions,
          answers: ex.answers,
          marked: ex.marked || []
        }
      });
      record = resp.record;
      lsDel(KEYS.RESUME_CACHE);
    } catch {
      // Offline fallback calculation
      let correct = 0, wrong = 0, skipped = 0;
      const subjectStats = {};
      ex.questions.forEach((q, i) => {
        const s = q.subject || "General Knowledge";
        if (!subjectStats[s]) subjectStats[s] = { correct: 0, wrong: 0, skipped: 0, total: 0 };
        subjectStats[s].total++;
        const a = ex.answers[i];
        if (a === null || a === undefined) { skipped++; subjectStats[s].skipped++; }
        else if (a === q.answer) { correct++; subjectStats[s].correct++; }
        else { wrong++; subjectStats[s].wrong++; }
      });
      const att = correct + wrong;
      const neg = ex.negativeMarking || 0;
      record = {
        exam: ex.exam,
        subject: ex.subject,
        language: ex.language,
        difficulty: ex.difficulty,
        negativeMarking: neg,
        total: ex.questions.length,
        correct,
        wrong,
        skipped,
        marks: Math.round((correct - wrong * neg) * 100) / 100,
        maxMarks: ex.questions.length,
        accuracy: att > 0 ? Math.round((correct / att) * 100) : 0,
        timeTakenSec: Math.max(0, ex.totalSec - ex.remainingSec),
        totalSec: ex.totalSec,
        subjectStats,
        date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      };
      clearSavedSession();
      toast("Offline graded (server unreachable)", true);
    } finally {
      $("loadingOverlay").classList.add("hidden");
      state.isSubmitting = false;
    }

    state.lastResult = {
      record,
      questions: ex.questions,
      answers: ex.answers,
      marked: ex.marked || [],
      reviewLang: ex.language
    };
    state.exam = null;
    state.reviewFilter = "all";
    renderResult();
    showView("viewResult");
    refreshQuickStats();
  }

  // ==================== RESULT SCREEN ====================
  function renderBreakdownBars(containerId, items) {
    const container = $(containerId);
    container.innerHTML = "";
    items.forEach((it) => {
      const row = document.createElement("div");
      row.className = "bd-row";

      const head = document.createElement("div");
      head.className = "bd-head";
      const name = document.createElement("span");
      name.textContent = it.subject;
      const stat = document.createElement("span");
      stat.textContent = `${it.correct}/${it.total} • ${it.accuracy}%`;
      head.appendChild(name);
      head.appendChild(stat);

      const track = document.createElement("div");
      track.className = "bd-track";
      const fill = document.createElement("div");
      fill.className = "bd-fill " + (it.accuracy >= 75 ? "good" : it.accuracy >= 45 ? "mid" : "low");
      fill.style.width = `${Math.max(4, it.accuracy)}%`;
      track.appendChild(fill);

      row.appendChild(head);
      row.appendChild(track);
      container.appendChild(row);
    });
  }

  function renderResult() {
    if (!state.lastResult) return;
    const { record, questions, answers } = state.lastResult;

    const nameSuffix = state.studentName ? `, ${state.studentName}` : "";
    let headline = `Good Effort${nameSuffix}!`;
    if (record.accuracy >= 85) headline = `Excellent Work${nameSuffix}!`;
    else if (record.accuracy >= 65) headline = `Great Score${nameSuffix}!`;
    else if (record.accuracy >= 40) headline = `Good Progress${nameSuffix}!`;
    else headline = `Keep Practicing${nameSuffix}!`;

    $("resultKicker").textContent = (state.studentName ? `${state.studentName} • ` : "") + `${record.exam} • ${record.difficulty || "Medium"}`;
    $("resultHeadline").textContent = headline;
    $("resultSubtitle").textContent =
      `${record.subject} • ${record.language} • ${record.date}` +
      (record.negativeMarking > 0 ? ` • Negative: −${record.negativeMarking}` : "");

    $("resAcc").textContent = `${record.accuracy}%`;
    $("resMarks").textContent = `${record.marks} / ${record.maxMarks}`;
    $("resCorrect").textContent = String(record.correct);
    $("resWrong").textContent = String(record.wrong);
    $("resSkip").textContent = String(record.skipped);
    $("resTime").textContent = formatTime(record.timeTakenSec || 0);
    const avgSec = record.total > 0 ? Math.round((record.timeTakenSec || 0) / record.total) : 0;
    const speedEl = $("resSpeed");
    if (speedEl) speedEl.textContent = `${avgSec}s/Q`;

    // Set SVG accuracy ring reliably across mobile browsers
    const ring = $("accRingCircle");
    const pct = Math.max(0, Math.min(100, Number(record.accuracy) || 0));
    const targetOffset = RING_CIRCUMFERENCE * (1 - pct / 100);
    ring.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    ring.style.stroke = pct >= 70 ? "var(--ok)" : pct >= 40 ? "var(--gold)" : "var(--bad)";
    ring.style.transition = "none";
    ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    void ring.getBoundingClientRect();
    ring.style.transition = "stroke-dashoffset 0.55s ease, stroke 0.25s ease";
    ring.style.strokeDashoffset = String(targetOffset);

    // Subject breakdown + Weak Area Coach
    const subjEntries = Object.entries(record.subjectStats || {});
    const coachEl = $("weakAreaCoach");
    if (subjEntries.length > 1) {
      const items = subjEntries.map(([subject, st]) => {
        const att = (st.correct || 0) + (st.wrong || 0);
        return {
          subject,
          correct: st.correct || 0,
          wrong: st.wrong || 0,
          total: st.total || 0,
          accuracy: att > 0 ? Math.round((st.correct / att) * 100) : 0
        };
      });
      renderBreakdownBars("subjectBreakdownList", items);
      $("subjectBreakdownWrap").classList.remove("hidden");

      const weak = items.filter((i) => i.wrong > 0).sort((a, b) => a.accuracy - b.accuracy)[0];
      if (weak && weak.accuracy < 75 && coachEl) {
        state.weakSubjectName = weak.subject;
        $("coachTitle").textContent = `Focus Topic: ${weak.subject} (${weak.accuracy}% accuracy)`;
        $("coachText").textContent = `${weak.wrong} incorrect here — try a quick 10-question practice set to strengthen it.`;
        coachEl.classList.remove("hidden");
      } else if (coachEl) {
        coachEl.classList.add("hidden");
      }
    } else {
      $("subjectBreakdownWrap").classList.add("hidden");
      if (coachEl) coachEl.classList.add("hidden");
    }

    // Retry Wrong Questions button
    const wrongCount = questions.filter((q, i) => answers[i] !== null && answers[i] !== undefined && answers[i] !== q.answer).length;
    $("btnRetryWrong").classList.toggle("hidden", wrongCount === 0);
    $("btnRetryWrong").textContent = `Retry Wrong (${wrongCount})`;

    renderReviewList();
  }

  function renderReviewList() {
    if (!state.lastResult) return;
    const { questions, answers, marked, reviewLang } = state.lastResult;

    // Update filter pill counts
    const counts = { all: questions.length, correct: 0, wrong: 0, skip: 0, marked: 0 };
    questions.forEach((q, i) => {
      const a = answers[i];
      if (a === null || a === undefined) counts.skip++;
      else if (a === q.answer) counts.correct++;
      else counts.wrong++;
      if (marked && marked[i]) counts.marked++;
    });

    const labels = {
      all: `All (${counts.all})`,
      correct: `Correct (${counts.correct})`,
      wrong: `Wrong (${counts.wrong})`,
      skip: `Unanswered (${counts.skip})`,
      marked: `Marked (${counts.marked})`
    };
    document.querySelectorAll("#reviewFilters .filter-btn").forEach((b) => {
      const f = b.dataset.filter;
      b.classList.toggle("active", f === state.reviewFilter);
      if (labels[f]) b.textContent = labels[f];
    });

    const container = $("reviewContainer");
    container.innerHTML = "";
    const reviewSections = buildExamSections(questions);
    const showSecHeads = reviewSections.length > 1;
    let lastRevSubj = null;
    let secNum = 0;
    let shown = 0;

    questions.forEach((q, i) => {
      const userAns = answers[i];
      const isSkip = userAns === null || userAns === undefined;
      const isCorrect = !isSkip && userAns === q.answer;
      const isWrong = !isSkip && userAns !== q.answer;
      const isMark = Boolean(marked && marked[i]);

      if (state.reviewFilter === "correct" && !isCorrect) return;
      if (state.reviewFilter === "wrong" && !isWrong) return;
      if (state.reviewFilter === "skip" && !isSkip) return;
      if (state.reviewFilter === "marked" && !isMark) return;
      shown++;

      const curSubj = q.subject || "General Knowledge";
      if (showSecHeads && curSubj !== lastRevSubj) {
        lastRevSubj = curSubj;
        secNum++;
        const secMeta = reviewSections.find((s) => i >= s.start && i <= s.end);
        const head = document.createElement("div");
        head.className = "rev-section-head";
        const leftSpan = document.createElement("span");
        leftSpan.textContent = `Section ${secNum} • ${curSubj}`;
        const rightSpan = document.createElement("span");
        rightSpan.textContent = secMeta && state.reviewFilter === "all" ? `${secMeta.count} Q` : "";
        head.appendChild(leftSpan);
        head.appendChild(rightSpan);
        container.appendChild(head);
      }

      const localized = resolveText(q, reviewLang || "Bilingual");
      const card = document.createElement("article");
      card.className = "rev-item";

      const metaRow = document.createElement("div");
      metaRow.className = "rev-meta-row";

      const badge = document.createElement("span");
      badge.className = "rev-status " + (isCorrect ? "ok" : isWrong ? "bad" : "skip");
      badge.textContent = isCorrect ? "✓ Correct" : isWrong ? "✗ Wrong" : "– Unanswered";
      metaRow.appendChild(badge);

      if (q.subject) {
        const sTag = document.createElement("span");
        sTag.className = "tag-pill tag-subj";
        sTag.textContent = q.subject;
        metaRow.appendChild(sTag);
      }
      if (isMark) {
        const mTag = document.createElement("span");
        mTag.className = "rev-status mark";
        mTag.textContent = "★ Marked";
        metaRow.appendChild(mTag);
      }

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "btn-save-q no-print";
      saveBtn.textContent = q._savedHash && state.savedHashes.has(q._savedHash) ? "★ Saved" : "☆ Save Doubt";
      if (q._savedHash && state.savedHashes.has(q._savedHash)) saveBtn.classList.add("saved");
      saveBtn.addEventListener("click", async () => {
        try {
          if (q._savedHash && state.savedHashes.has(q._savedHash)) {
            await api(`/api/bookmarks/${q._savedHash}`, { method: "DELETE" });
            state.savedHashes.delete(q._savedHash);
            saveBtn.classList.remove("saved");
            saveBtn.textContent = "☆ Save Doubt";
            toast("Removed from notebook");
          } else {
            const res = await api("/api/bookmarks", { method: "POST", body: { question: q } });
            q._savedHash = res.hash;
            state.savedHashes.add(res.hash);
            saveBtn.classList.add("saved");
            saveBtn.textContent = "★ Saved";
            toast("Saved to Revision Notebook!");
          }
          refreshQuickStats();
        } catch (err) {
          toast("Save failed: " + err.message, true);
        }
      });
      metaRow.appendChild(saveBtn);
      card.appendChild(metaRow);

      const qt = document.createElement("div");
      qt.className = "rev-q";
      qt.textContent = `Q${i + 1}. ${localized.question}`;
      card.appendChild(qt);

      localized.options.forEach((opt, oi) => {
        const row = document.createElement("div");
        row.className = "rev-opt";
        const label = document.createElement("span");
        label.textContent = `${OPTION_KEYS[oi]}. ${opt}`;
        row.appendChild(label);

        if (oi === q.answer) {
          row.classList.add("correct");
          const tag = document.createElement("span");
          tag.className = "rev-opt-tag";
          tag.textContent = oi === userAns ? "Your Correct Ans" : "Correct Answer";
          row.appendChild(tag);
        } else if (oi === userAns && isWrong) {
          row.classList.add("wrong");
          const tag = document.createElement("span");
          tag.className = "rev-opt-tag";
          tag.textContent = "Your Answer";
          row.appendChild(tag);
        }
        card.appendChild(row);
      });

      const exp = document.createElement("div");
      exp.className = "rev-exp";
      const expTitle = document.createElement("div");
      expTitle.className = "rev-exp-title";
      expTitle.textContent = "Explanation";
      const expBody = document.createElement("div");
      expBody.textContent = localized.explanation;
      exp.appendChild(expTitle);
      exp.appendChild(expBody);
      card.appendChild(exp);

      container.appendChild(card);
    });

    if (shown === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Is filter mein koi sawal nahi hai.";
      container.appendChild(empty);
    }
  }

  function retryWrongQuestions() {
    if (!state.lastResult) return;
    const { record, questions, answers } = state.lastResult;
    const wrongQs = questions.filter((q, i) => answers[i] !== null && answers[i] !== undefined && answers[i] !== q.answer);
    if (wrongQs.length === 0) return;

    const totalSec = wrongQs.length * 60;
    state.exam = {
      exam: `${record.exam} (Retry)`,
      subject: record.subject,
      language: record.language,
      difficulty: record.difficulty || "Medium",
      negativeMarking: record.negativeMarking || 0,
      source: "Wrong Retry",
      questions: wrongQs,
      answers: new Array(wrongQs.length).fill(null),
      marked: new Array(wrongQs.length).fill(false),
      currentIndex: 0,
      remainingSec: totalSec,
      totalSec
    };
    saveSession(true);
    startExamUI();
  }

  // ==================== HISTORY & ANALYTICS ====================
  function renderTrendChart(trend) {
    const wrap = $("trendWrap");
    const box = $("trendChart");
    if (!Array.isArray(trend) || trend.length < 2) {
      wrap.classList.add("hidden");
      return;
    }
    wrap.classList.remove("hidden");
    const W = 560, H = 88, padX = 16, padY = 12;
    const innerW = W - padX * 2;
    const innerH = H - padY * 2;
    const pts = trend.map((t, i) => {
      const x = padX + (i / (trend.length - 1)) * innerW;
      const y = padY + innerH - (Math.max(0, Math.min(100, t.accuracy)) / 100) * innerH;
      return { x, y, ...t };
    });

    const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${H - padY} L${pts[0].x.toFixed(1)},${H - padY} Z`;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "none");

    const area = document.createElementNS(svgNS, "path");
    area.setAttribute("d", areaPath);
    area.setAttribute("fill", "rgba(30, 122, 70, 0.14)");
    svg.appendChild(area);

    const line = document.createElementNS(svgNS, "path");
    line.setAttribute("d", linePath);
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "var(--ok)");
    line.setAttribute("stroke-width", "2.5");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("stroke-linejoin", "round");
    svg.appendChild(line);

    pts.forEach((p) => {
      const c = document.createElementNS(svgNS, "circle");
      c.setAttribute("cx", p.x.toFixed(1));
      c.setAttribute("cy", p.y.toFixed(1));
      c.setAttribute("r", "3.8");
      c.setAttribute("fill", "var(--surface)");
      c.setAttribute("stroke", "var(--ok)");
      c.setAttribute("stroke-width", "2");
      const title = document.createElementNS(svgNS, "title");
      title.textContent = `${p.label}: ${p.accuracy}% (${p.score})`;
      c.appendChild(title);
      svg.appendChild(c);
    });

    box.innerHTML = "";
    box.appendChild(svg);
  }

  async function renderHistory() {
    const list = $("historyList");
    list.innerHTML = "<div class='empty-state'>Loading history…</div>";
    try {
      const data = await api("/api/history");
      const st = data.stats;
      $("lifeTests").textContent = String(st.testsTaken);
      $("lifeAcc").textContent = `${st.lifetimeAccuracy}%`;
      $("lifeCorrect").textContent = String(st.totalCorrect);
      $("lifeWrong").textContent = String(st.totalWrong);
      $("btnClearHistory").classList.toggle("hidden", data.attempts.length === 0);

      renderTrendChart(data.trend || []);

      if (data.subjectMastery && data.subjectMastery.length > 0) {
        renderBreakdownBars("masteryList", data.subjectMastery);
        $("masteryWrap").classList.remove("hidden");
      } else {
        $("masteryWrap").classList.add("hidden");
      }

      list.innerHTML = "";
      if (data.attempts.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "Abhi tak koi test complete nahi hua hai. Pehla mock test dekar shuruaat karein!";
        list.appendChild(empty);
        return;
      }

      data.attempts.forEach((h) => {
        const item = document.createElement("div");
        item.className = "hist-item";

        const main = document.createElement("div");
        main.className = "hist-main";
        main.tabIndex = 0;
        main.setAttribute("role", "button");
        main.setAttribute("aria-label", `Review ${h.exam} ${h.subject} test from ${h.date}`);

        const t = document.createElement("div");
        t.className = "hist-title";
        t.textContent = `${h.exam} – ${h.subject}`;
        const s = document.createElement("div");
        s.className = "hist-sub";
        s.textContent = `${h.date} • ${h.language} • ${h.difficulty} • ${formatTime(h.timeTakenSec)}`;
        main.appendChild(t);
        main.appendChild(s);

        const right = document.createElement("div");
        right.className = "hist-right";

        const scoreBox = document.createElement("div");
        scoreBox.className = "hist-score";
        const scoreTop = document.createElement("div");
        scoreTop.textContent = `${h.marks}/${h.maxMarks}`;
        const scoreAcc = document.createElement("div");
        scoreAcc.className = "hist-acc";
        scoreAcc.style.color = h.accuracy >= 70 ? "var(--ok)" : h.accuracy >= 40 ? "var(--warn)" : "var(--bad)";
        scoreAcc.textContent = `${h.accuracy}% Acc`;
        scoreBox.appendChild(scoreTop);
        scoreBox.appendChild(scoreAcc);

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "hist-del";
        delBtn.title = "Delete attempt";
        delBtn.setAttribute("aria-label", "Delete this test attempt");
        delBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>`;
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openModal({
            title: "Delete Attempt?",
            message: `Kya aap "${h.exam} – ${h.subject}" (${h.date}) ko history se hatana chahte hain?`,
            confirmLabel: "Delete",
            danger: true,
            onConfirm: async () => {
              try {
                await api(`/api/history/${h.id}`, { method: "DELETE" });
                toast("Attempt deleted");
                renderHistory();
                refreshQuickStats();
              } catch (err) {
                toast("Delete failed: " + err.message, true);
              }
            }
          });
        });

        right.appendChild(scoreBox);
        right.appendChild(delBtn);

        item.appendChild(main);
        item.appendChild(right);

        const openPastReview = async () => {
          try {
            const detail = await api(`/api/history/${h.id}`);
            state.lastResult = {
              record: detail.record,
              questions: detail.questions,
              answers: detail.answers,
              marked: detail.marked || [],
              reviewLang: detail.record.language
            };
            state.reviewFilter = "all";
            renderResult();
            showView("viewResult");
          } catch (err) {
            toast("Could not load review: " + err.message, true);
          }
        };
        main.addEventListener("click", openPastReview);
        main.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPastReview();
          }
        });

        list.appendChild(item);
      });
    } catch (err) {
      list.innerHTML = "";
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Backend se history load nahi ho saki (" + err.message + ").";
      list.appendChild(empty);
    }
  }

  // ==================== REVISION NOTEBOOK (BOOKMARKS) ====================
  async function renderBookmarks() {
    const list = $("bookmarksList");
    list.innerHTML = "<div class='empty-state'>Loading saved doubts…</div>";
    try {
      const data = await api("/api/bookmarks");
      const items = Array.isArray(data.bookmarks) ? data.bookmarks : [];
      state.savedItems = items;
      state.savedHashes = new Set(items.map((i) => i.hash));
      $("btnPracticeSaved").classList.toggle("hidden", items.length === 0);

      list.innerHTML = "";
      if (items.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "Abhi koi sawal saved nahi hai. Test result mein kisi bhi sawal par '☆ Save Doubt' dabakar apni revision notebook banayein!";
        list.appendChild(empty);
        return;
      }

      items.forEach((b, idx) => {
        const q = b.question;
        const localized = resolveText(q, "Bilingual");
        const card = document.createElement("article");
        card.className = "rev-item";

        const metaRow = document.createElement("div");
        metaRow.className = "rev-meta-row";
        const sTag = document.createElement("span");
        sTag.className = "tag-pill tag-subj";
        sTag.textContent = b.subject || q.subject || "General Knowledge";
        metaRow.appendChild(sTag);

        const dTag = document.createElement("span");
        dTag.className = "tag-pill";
        dTag.textContent = b.difficulty || q.difficulty || "Medium";
        metaRow.appendChild(dTag);

        const rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "btn-save-q saved";
        rmBtn.textContent = "Remove";
        rmBtn.addEventListener("click", async () => {
          try {
            await api(`/api/bookmarks/${b.hash}`, { method: "DELETE" });
            toast("Removed from notebook");
            renderBookmarks();
            refreshQuickStats();
          } catch (err) {
            toast("Remove failed: " + err.message, true);
          }
        });
        metaRow.appendChild(rmBtn);
        card.appendChild(metaRow);

        const qt = document.createElement("div");
        qt.className = "rev-q";
        qt.textContent = `${idx + 1}. ${localized.question}`;
        card.appendChild(qt);

        localized.options.forEach((opt, oi) => {
          const row = document.createElement("div");
          row.className = "rev-opt" + (oi === q.answer ? " correct" : "");
          const label = document.createElement("span");
          label.textContent = `${OPTION_KEYS[oi]}. ${opt}`;
          row.appendChild(label);
          if (oi === q.answer) {
            const tag = document.createElement("span");
            tag.className = "rev-opt-tag";
            tag.textContent = "Correct Answer";
            row.appendChild(tag);
          }
          card.appendChild(row);
        });

        const exp = document.createElement("div");
        exp.className = "rev-exp";
        const expTitle = document.createElement("div");
        expTitle.className = "rev-exp-title";
        expTitle.textContent = "Explanation";
        const expBody = document.createElement("div");
        expBody.textContent = localized.explanation;
        exp.appendChild(expTitle);
        exp.appendChild(expBody);
        card.appendChild(exp);

        list.appendChild(card);
      });
    } catch (err) {
      list.innerHTML = "";
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Bookmarks load nahi ho sake (" + err.message + ").";
      list.appendChild(empty);
    }
  }

  // ==================== EVENT WIRING ====================
  function bindEvents() {
    // Splash
    const splashEl = $("splash");
    if (splashEl) {
      let alreadySeen = false;
      try { alreadySeen = window.sessionStorage.getItem(KEYS.SPLASH_SEEN) === "1"; } catch {}
      if (alreadySeen) {
        splashDone = true;
        splashEl.classList.add("hidden");
      } else {
        window.setTimeout(hideSplash, 1450);
        splashEl.addEventListener("click", hideSplash);
        splashEl.addEventListener("touchstart", hideSplash, { passive: true });
      }
    }

    // Modal close
    $("modalCancelBtn").addEventListener("click", closeModal);
    $("modalOverlay").addEventListener("click", (e) => {
      if (e.target === $("modalOverlay")) closeModal();
    });
    $("modalConfirmBtn").addEventListener("click", () => {
      const cb = state.modalCallback;
      closeModal();
      if (typeof cb === "function") cb();
    });

    // Header & Home Dashboard navigation
    $("brandHomeBtn").addEventListener("click", () => goHome());
    const openSetup = () => {
      if (state.exam) saveSession(true);
      stopTimer();
      showView("viewSetup");
    };
    const openHistory = () => {
      if (state.exam) saveSession(true);
      stopTimer();
      renderHistory();
      showView("viewHistory");
    };
    const openBookmarks = () => {
      if (state.exam) saveSession(true);
      stopTimer();
      renderBookmarks();
      showView("viewBookmarks");
    };
    $("homeCardMock")?.addEventListener("click", openSetup);
    $("homeCardHistory")?.addEventListener("click", openHistory);
    $("homeCardSaved")?.addEventListener("click", openBookmarks);
    $("btnSetupBackHome")?.addEventListener("click", () => goHome());
    $("btnHomeFromResult")?.addEventListener("click", () => goHome());
    $("btnHistory").addEventListener("click", openHistory);
    $("btnQuickHistory").addEventListener("click", openHistory);
    $("btnViewHistoryFromResult").addEventListener("click", openHistory);
    $("btnOpenBookmarks").addEventListener("click", openBookmarks);
    $("btnGoBookmarksFromHist").addEventListener("click", openBookmarks);
    $("btnBackToSetup").addEventListener("click", () => goHome());
    $("btnBookmarksBack").addEventListener("click", () => goHome());
    $("btnPracticeSaved").addEventListener("click", () => {
      if (!state.savedItems || state.savedItems.length === 0) return;
      const qs = state.savedItems.slice(0, 25).map((i) => i.question);
      const totalSec = qs.length * 60;
      state.tabSwitches = 0;
      state.exam = {
        exam: "Revision Notebook",
        subject: "Saved Doubts",
        language: state.language || "Bilingual",
        difficulty: "Mixed",
        negativeMarking: 0,
        source: "Saved Doubts",
        questions: qs,
        answers: new Array(qs.length).fill(null),
        marked: new Array(qs.length).fill(false),
        currentIndex: 0,
        remainingSec: totalSec,
        totalSec
      };
      saveSession(true);
      startExamUI();
    });

    // Font size controls inside Exam screen
    const savedFont = lsGet(KEYS.FONT_SIZE, "md");
    applyFontSize(savedFont);
    $("btnFontDec").addEventListener("click", () => {
      const next = state.fontSize === "lg" ? "md" : "sm";
      applyFontSize(next);
      lsSet(KEYS.FONT_SIZE, next);
      api("/api/preferences", { method: "PUT", body: { fontSize: next } }).catch(() => {});
    });
    $("btnFontInc").addEventListener("click", () => {
      const next = state.fontSize === "sm" ? "md" : "lg";
      applyFontSize(next);
      lsSet(KEYS.FONT_SIZE, next);
      api("/api/preferences", { method: "PUT", body: { fontSize: next } }).catch(() => {});
    });

    // Theme
    applyTheme(lsGet(KEYS.THEME, "warm"));
    $("btnTheme").addEventListener("click", toggleTheme);

    // Language selector (Setup)
    $("langButtons").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      document.querySelectorAll("#langButtons .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.language = btn.dataset.lang || "Bilingual";
    });

    // Negative marking selector (Setup)
    $("negButtons").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      document.querySelectorAll("#negButtons .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.negativeMarking = Number(btn.dataset.neg) || 0;
    });

    // Custom exam toggle + suggestion chips
    $("selExam").addEventListener("change", () => {
      const isOther = $("selExam").value === "Other";
      $("customExamWrap").classList.toggle("hidden", !isOther);
      $("customExamError").classList.add("hidden");
      if (isOther) $("customExamInput").focus();
    });
    $("customExamInput").addEventListener("input", () => {
      if ($("customExamInput").value.trim().length >= 2) {
        $("customExamError").classList.add("hidden");
      }
    });
    $("examSuggestions").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      $("customExamInput").value = chip.dataset.exam || "";
      $("customExamError").classList.add("hidden");
    });

    // Resume / Discard
    $("btnResumeTest").addEventListener("click", async () => {
      let saved = lsGet(KEYS.RESUME_CACHE, null);
      try {
        const res = await api("/api/session", { timeoutMs: 4000 });
        if (res.session) saved = res.session;
      } catch {}
      if (!saved || !Array.isArray(saved.questions)) return;
      if (!Array.isArray(saved.marked)) saved.marked = new Array(saved.questions.length).fill(false);
      state.exam = saved;
      startExamUI();
      toast("Test resumed!");
    });
    $("btnDiscardResume").addEventListener("click", () => {
      clearSavedSession();
      $("resumeBanner").classList.add("hidden");
      toast("Saved test discarded");
    });

    // Start test
    $("btnStartTest").addEventListener("click", () => {
      state.tabSwitches = 0;
      startTest();
    });

    // In-exam language switch (instant, zero reload!)
    $("inExamLangToggle").addEventListener("click", (e) => {
      const btn = e.target.closest(".il-btn");
      if (!btn || !state.exam) return;
      state.exam.language = btn.dataset.lang || "Bilingual";
      renderQuestion();
      saveSession(false);
    });

    // Exam navigation buttons
    $("btnPrev").addEventListener("click", () => {
      if (!state.exam || state.exam.currentIndex <= 0) return;
      state.exam.currentIndex -= 1;
      renderQuestion();
      saveSession(false);
    });
    $("btnNext").addEventListener("click", () => {
      if (!state.exam) return;
      if (state.exam.currentIndex < state.exam.questions.length - 1) {
        state.exam.currentIndex += 1;
        renderQuestion();
        saveSession(false);
      } else {
        promptSubmitExam();
      }
    });
    $("btnClearOpt").addEventListener("click", clearCurrentOption);
    $("btnMarkReview").addEventListener("click", toggleMarkCurrent);
    $("btnSubmitExam").addEventListener("click", promptSubmitExam);

    // Result actions
    $("btnNewTest").addEventListener("click", () => {
      checkResumeBanner();
      refreshQuickStats();
      showView("viewSetup");
    });
    $("btnRetryWrong").addEventListener("click", retryWrongQuestions);
    $("btnPracticeWeak").addEventListener("click", () => {
      if (!state.weakSubjectName) return;
      startTest({
        exam: state.lastResult?.record?.exam?.replace(/\s*\(Retry\)$/i, "") || "SSC GD",
        subject: state.weakSubjectName,
        language: state.language || "Bilingual",
        count: 10,
        difficulty: state.lastResult?.record?.difficulty || "Medium",
        negativeMarking: state.negativeMarking || 0
      });
    });
    // btnPrintResult wired once below to printElement()
    $("btnRetakeSame").addEventListener("click", () => {
      if (state.lastParams) startTest(state.lastParams);
      else if (state.lastResult?.record) {
        const r = state.lastResult.record;
        startTest({
          exam: r.exam.replace(/\s*\(Retry\)$/i, ""),
          subject: r.subject,
          language: r.language,
          count: r.total,
          difficulty: r.difficulty || "Medium",
          negativeMarking: r.negativeMarking || 0
        });
      }
    });

    // Review filters
    $("reviewFilters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state.reviewFilter = btn.dataset.filter || "all";
      renderReviewList();
    });

    // Clear history
    $("btnClearHistory").addEventListener("click", () => {
      openModal({
        title: "Clear All History?",
        message: "This will permanently delete all saved test history and analytics.",
        confirmLabel: "Delete All",
        danger: true,
        onConfirm: async () => {
          try {
            await api("/api/history", { method: "DELETE" });
            toast("History cleared");
            renderHistory();
            refreshQuickStats();
          } catch (err) {
            toast("Failed: " + err.message, true);
          }
        }
      });
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("modalOverlay").classList.contains("hidden")) closeModal();
        else if (!splashDone) hideSplash();
        return;
      }
      if (state.activeView !== "viewExam" || !state.exam) return;
      if (!$("modalOverlay").classList.contains("hidden")) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) return;

      const k = e.key.toLowerCase();
      if (k === "a" || k === "1") selectOption(0);
      else if (k === "b" || k === "2") selectOption(1);
      else if (k === "c" && !e.shiftKey) selectOption(2);
      else if (k === "3") selectOption(2);
      else if (k === "d" || k === "4") selectOption(3);
      else if (k === "m") toggleMarkCurrent();
      else if (k === "x") clearCurrentOption();
      else if (e.key === "ArrowRight") $("btnNext").click();
      else if (e.key === "ArrowLeft") $("btnPrev").click();
    });

    // Save progress reliably on tab hide / close + gentle exam focus reminder
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && state.exam && state.activeView === "viewExam") {
        state.tabSwitches++;
        saveSession(true);
      } else if (!document.hidden && state.exam && state.activeView === "viewExam" && state.tabSwitches > 0) {
        toast(`Focus Mode: Test ke dauran tab switch #${state.tabSwitches}`);
      }
    });
    window.addEventListener("beforeunload", () => {
      if (state.exam) {
        lsSet(KEYS.RESUME_CACHE, state.exam);
        try {
          const blob = new Blob([JSON.stringify(state.exam)], { type: "application/json" });
          navigator.sendBeacon && navigator.sendBeacon("/api/session", blob);
        } catch {}
      }
    });

    // Reset Seen Questions (Zero-Repeat Tracker)
    const resetSeenBtn = $("btnResetSeen");
    if (resetSeenBtn) {
      resetSeenBtn.addEventListener("click", () => {
        openModal({
          title: "Reset Seen Questions?",
          message: "Isse seen-questions list clear ho jayegi aur saare VVI sawal phir se fresh practice ke liye milenge.",
          confirmLabel: "Reset",
          onConfirm: async () => {
            try {
              await api("/api/seen/reset", { method: "POST" });
              toast("Seen history reset! Fresh cycle ready.");
            } catch (err) {
              toast("Reset failed: " + err.message, true);
            }
          }
        });
      });
    }

    // ==================== ASK AI DOUBT SOLVER ====================
    async function loadRecentDoubts() {
      const box = $("recentDoubtsList");
      if (!box) return;
      try {
        const data = await api("/api/doubts", { timeoutMs: 4000 });
        const list = Array.isArray(data.doubts) ? data.doubts : [];
        box.innerHTML = "";
        if (list.length === 0) {
          const empty = document.createElement("div");
          empty.className = "empty-state";
          empty.textContent = "Abhi tak koi doubt nahi pucha gaya hai. Upar koi bhi sawal likhkar try karein!";
          box.appendChild(empty);
          return;
        }
        list.forEach((d) => {
          const item = document.createElement("div");
          item.className = "hist-item";
          const left = document.createElement("div");
          const t = document.createElement("div");
          t.className = "hist-title";
          t.textContent = d.query;
          const s = document.createElement("div");
          s.className = "hist-sub";
          s.textContent = `${d.detectedSubject} • ${d.date} • Ans: ${String(d.answer || "").slice(0, 60)}`;
          left.appendChild(t);
          left.appendChild(s);

          const del = document.createElement("button");
          del.type = "button";
          del.className = "hist-del";
          del.title = "Delete doubt";
          del.textContent = "✕";
          del.addEventListener("click", async (e) => {
            e.stopPropagation();
            try {
              await api(`/api/doubts/${d.id}`, { method: "DELETE" });
              loadRecentDoubts();
            } catch {}
          });

          item.addEventListener("click", () => showDoubtResult(d));
          item.appendChild(left);
          item.appendChild(del);
          box.appendChild(item);
        });
      } catch {}
    }

    function showDoubtResult(res) {
      $("doubtDetectedSubj").textContent = `Detected: ${res.detectedSubject || "General Knowledge"}`;
      $("doubtSource").textContent = res.source || "Smart AI";
      $("doubtEcho").textContent = `Q: ${res.query || ""}`;
      $("doubtAnsText").textContent = res.answer || "";
      $("doubtExpText").textContent = res.explanation || "";
      const tipEl = $("doubtTipText");
      if (res.tip) {
        tipEl.textContent = `💡 ${res.tip}`;
        tipEl.classList.remove("hidden");
      } else {
        tipEl.classList.add("hidden");
      }
      const relWrap = $("doubtRelatedWrap");
      const relList = $("doubtRelatedList");
      relList.innerHTML = "";
      if (Array.isArray(res.related) && res.related.length > 0) {
        res.related.forEach((r) => {
          const fc = document.createElement("div");
          fc.className = "flashcard";
          const q = document.createElement("div");
          q.className = "fc-q";
          q.textContent = r.question;
          const a = document.createElement("div");
          a.className = "fc-a";
          a.textContent = `Ans: ${r.answer}`;
          const e = document.createElement("div");
          e.className = "fc-e";
          e.textContent = r.explanation;
          fc.appendChild(q);
          fc.appendChild(a);
          fc.appendChild(e);
          relList.appendChild(fc);
        });
        relWrap.classList.remove("hidden");
      } else {
        relWrap.classList.add("hidden");
      }
      $("doubtAnswerWrap").classList.remove("hidden");
    }

    // Lazy loader for on-device Tesseract.js OCR (only downloaded when user scans a photo)
    let tesseractPromise = null;
    function loadTesseract() {
      if (window.Tesseract) return Promise.resolve(window.Tesseract);
      if (tesseractPromise) return tesseractPromise;
      tesseractPromise = new Promise((resolve, reject) => {
        const timer = window.setTimeout(() => {
          tesseractPromise = null;
          reject(new Error("Photo scanner timed out. Please check internet or type the question below."));
        }, 18000);
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
        s.async = true;
        s.onload = () => {
          window.clearTimeout(timer);
          if (window.Tesseract) resolve(window.Tesseract);
          else { tesseractPromise = null; reject(new Error("OCR library unavailable")); }
        };
        s.onerror = () => {
          window.clearTimeout(timer);
          tesseractPromise = null;
          reject(new Error("Could not load photo scanner. Please check internet or type the question below."));
        };
        document.head.appendChild(s);
      });
      return tesseractPromise;
    }

    function setOcrStatus(msg, isErr = false) {
      const el = $("doubtOcrStatus");
      if (!el) return;
      if (!msg) {
        el.classList.add("hidden");
        el.textContent = "";
        return;
      }
      el.textContent = msg;
      el.style.borderColor = isErr ? "var(--bad)" : "";
      el.style.color = isErr ? "var(--bad)" : "";
      el.style.background = isErr ? "var(--bad-bg)" : "";
      el.classList.remove("hidden");
    }

    function readJpegOrientation(buf) {
      try {
        const view = new DataView(buf);
        if (view.byteLength < 4 || view.getUint16(0, false) !== 0xFFD8) return 1;
        let offset = 2;
        while (offset + 4 < view.byteLength) {
          const marker = view.getUint16(offset, false);
          offset += 2;
          if (marker === 0xFFE1) {
            if (offset + 8 > view.byteLength) return 1;
            const len = view.getUint16(offset, false);
            if (view.getUint32(offset + 2, false) !== 0x45786966) { offset += len; continue; }
            const tiff = offset + 8;
            if (tiff + 8 > view.byteLength) return 1;
            const little = view.getUint16(tiff, false) === 0x4949;
            const ifd = tiff + view.getUint32(tiff + 4, little);
            if (ifd + 2 > view.byteLength) return 1;
            const count = view.getUint16(ifd, little);
            for (let i = 0; i < count; i++) {
              const entry = ifd + 2 + i * 12;
              if (entry + 12 > view.byteLength) break;
              if (view.getUint16(entry, little) === 0x0112) {
                return view.getUint16(entry + 8, little) || 1;
              }
            }
            return 1;
          } else if ((marker & 0xFF00) !== 0xFF00) {
            break;
          } else {
            offset += view.getUint16(offset, false);
          }
        }
      } catch {}
      return 1;
    }

    function compressDoubtImage(file) {
      return new Promise((resolve, reject) => {
        if (!file || !String(file.type || "").startsWith("image/")) {
          return reject(new Error("Please select a valid JPG, PNG, or WEBP image."));
        }
        const bufReader = new FileReader();
        bufReader.onerror = () => reject(new Error("Could not read image file."));
        bufReader.onload = () => {
          const orient = readJpegOrientation(bufReader.result);
          const blobUrl = URL.createObjectURL(file);
          const img = new Image();
          img.onerror = () => { URL.revokeObjectURL(blobUrl); reject(new Error("Invalid or unsupported image.")); };
          img.onload = () => {
            try {
              const maxDim = 1400;
              let w = img.naturalWidth || img.width;
              let h = img.naturalHeight || img.height;
              if (w > maxDim || h > maxDim) {
                if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
                else { w = Math.round((w * maxDim) / h); h = maxDim; }
              }
              const swap = orient >= 5 && orient <= 8;
              const canvas = document.createElement("canvas");
              canvas.width = swap ? h : w;
              canvas.height = swap ? w : h;
              const ctx = canvas.getContext("2d");
              ctx.fillStyle = "#FFFFFF";
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              // Apply EXIF orientation explicitly for older Android WebViews
              if (orient === 3) { ctx.translate(w, h); ctx.rotate(Math.PI); }
              else if (orient === 6) { ctx.translate(h, 0); ctx.rotate(Math.PI / 2); }
              else if (orient === 8) { ctx.translate(0, w); ctx.rotate(-Math.PI / 2); }
              else if (orient === 2) { ctx.translate(w, 0); ctx.scale(-1, 1); }
              else if (orient === 4) { ctx.translate(0, h); ctx.scale(1, -1); }
              else if (orient === 5) { ctx.rotate(Math.PI / 2); ctx.scale(1, -1); }
              else if (orient === 7) { ctx.translate(h, w); ctx.rotate(-Math.PI / 2); ctx.scale(1, -1); }
              ctx.drawImage(img, 0, 0, w, h);
              const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
              const base64 = dataUrl.split(",")[1] || "";
              const kb = Math.max(1, Math.round((base64.length * 0.75) / 1024));
              resolve({ dataUrl, baseDataUrl: dataUrl, rot90: 0, tilt: 0, base64, mime: "image/jpeg", name: file.name || "Camera Photo", kb });
            } finally {
              URL.revokeObjectURL(blobUrl);
            }
          };
          img.src = blobUrl;
        };
        bufReader.readAsArrayBuffer(file);
      });
    }

    function applyDoubtTransform(newRot90, newTilt) {
      const photo = state.doubtPhoto;
      if (!photo || !photo.baseDataUrl) return;
      const rot90 = ((newRot90 % 360) + 360) % 360;
      const tilt = Math.max(-45, Math.min(45, Math.round(newTilt || 0)));
      const totalDeg = rot90 + tilt;
      const img = new Image();
      img.onload = () => {
        const rad = (totalDeg * Math.PI) / 180;
        const absCos = Math.abs(Math.cos(rad));
        const absSin = Math.abs(Math.sin(rad));
        const outW = Math.round(img.naturalWidth * absCos + img.naturalHeight * absSin);
        const outH = Math.round(img.naturalWidth * absSin + img.naturalHeight * absCos);
        const canvas = document.createElement("canvas");
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, outW, outH);
        ctx.translate(outW / 2, outH / 2);
        ctx.rotate(rad);
        ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
        const base64 = dataUrl.split(",")[1] || "";
        const kb = Math.max(1, Math.round((base64.length * 0.75) / 1024));
        state.doubtPhoto = { ...photo, dataUrl, base64, kb, rot90, tilt };
        $("doubtPhotoPreview").src = dataUrl;
        $("doubtPhotoName").textContent = `${photo.name.slice(0, 26)} (${kb} KB)`;
        const slider = $("doubtTiltSlider");
        if (slider) slider.value = String(tilt);
        const valEl = $("doubtTiltVal");
        if (valEl) valEl.textContent = `${tilt}°`;
        setOcrStatus("");
      };
      img.src = photo.baseDataUrl;
    }

    function rotateDoubtPhoto(deltaDeg) {
      const photo = state.doubtPhoto;
      if (!photo) return;
      applyDoubtTransform((photo.rot90 || 0) + deltaDeg, photo.tilt || 0);
    }

    function hasSignificantBlueInk(ctx, w, h) {
      const data = ctx.getImageData(Math.floor(w * 0.12), Math.floor(h * 0.12), Math.floor(w * 0.76), Math.floor(h * 0.76)).data;
      let bluePx = 0;
      const total = data.length / 4;
      for (let i = 0; i < data.length; i += 16) {
        const r = data[i], b = data[i + 2];
        if (b - r > 32 && b > 90) bluePx++;
      }
      return bluePx / Math.max(1, total / 4) > 0.015;
    }

    function detectSkewAngle(img) {
      try {
        const srcW = img.naturalWidth || img.width;
        const srcH = img.naturalHeight || img.height;
        const cropW = Math.max(40, Math.floor(srcW * 0.72));
        const cropH = Math.max(40, Math.floor(srcH * 0.72));
        const sz = 160;
        const work = document.createElement("canvas");
        work.width = sz;
        work.height = sz;
        const wctx = work.getContext("2d");

        const rotCanvas = document.createElement("canvas");
        rotCanvas.width = sz;
        rotCanvas.height = sz;
        const rctx = rotCanvas.getContext("2d");

        wctx.fillStyle = "#FFFFFF";
        wctx.fillRect(0, 0, sz, sz);
        wctx.drawImage(img, Math.floor(srcW * 0.14), Math.floor(srcH * 0.14), cropW, cropH, 0, 0, sz, sz);

        let bestAng = 0;
        let bestSharp = -1;
        for (let ang = -32; ang <= 32; ang += 4) {
          rctx.fillStyle = "#FFFFFF";
          rctx.fillRect(0, 0, sz, sz);
          rctx.save();
          rctx.translate(sz / 2, sz / 2);
          rctx.rotate((ang * Math.PI) / 180);
          rctx.drawImage(work, -sz / 2, -sz / 2);
          rctx.restore();
          const d = rctx.getImageData(0, 0, sz, sz).data;
          const rows = new Float32Array(sz);
          for (let y = 0; y < sz; y++) {
            let cnt = 0;
            const rowOff = y * sz * 4;
            for (let x = 0; x < sz; x += 2) {
              const i = rowOff + x * 4;
              const r = d[i], g = d[i + 1], b = d[i + 2];
              if ((b - r > 32 && b > 88) || (r < 72 && g < 72 && b < 72)) cnt++;
            }
            rows[y] = cnt;
          }
          let sharp = 0;
          for (let y = 1; y < sz; y++) {
            const diff = rows[y] - rows[y - 1];
            sharp += diff * diff;
          }
          if (sharp > bestSharp) { bestSharp = sharp; bestAng = ang; }
        }
        // Fine 1-degree refinement around best coarse angle
        let finalAng = bestAng;
        for (let ang = bestAng - 3; ang <= bestAng + 3; ang += 1) {
          rctx.fillStyle = "#FFFFFF";
          rctx.fillRect(0, 0, sz, sz);
          rctx.save();
          rctx.translate(sz / 2, sz / 2);
          rctx.rotate((ang * Math.PI) / 180);
          rctx.drawImage(work, -sz / 2, -sz / 2);
          rctx.restore();
          const d = rctx.getImageData(0, 0, sz, sz).data;
          const rows = new Float32Array(sz);
          for (let y = 0; y < sz; y++) {
            let cnt = 0;
            const rowOff = y * sz * 4;
            for (let x = 0; x < sz; x += 2) {
              const i = rowOff + x * 4;
              const r = d[i], g = d[i + 1], b = d[i + 2];
              if ((b - r > 32 && b > 88) || (r < 72 && g < 72 && b < 72)) cnt++;
            }
            rows[y] = cnt;
          }
          let sharp = 0;
          for (let y = 1; y < sz; y++) {
            const diff = rows[y] - rows[y - 1];
            sharp += diff * diff;
          }
          if (sharp > bestSharp) { bestSharp = sharp; finalAng = ang; }
        }
        return finalAng;
      } catch {
        return 0;
      }
    }

    function preprocessImageForOcr(dataUrl, rotateDeg = 0, mode = "luma") {
      return new Promise((resolve) => {
        const img = new Image();
        img.onerror = () => resolve({ url: dataUrl, hasBlue: false, detectedSkew: 0 });
        img.onload = () => {
          try {
            const rad = (rotateDeg * Math.PI) / 180;
            const rawW = img.naturalWidth || img.width;
            const rawH = img.naturalHeight || img.height;
            let drawW = rawW;
            let drawH = rawH;
            // Upscale smaller screenshots so digits, colons (::) and '?' stay razor-sharp for OCR
            const maxSide = Math.max(rawW, rawH);
            if (maxSide > 0 && maxSide < 1200) {
              const scale = Math.min(2.4, 1200 / maxSide);
              drawW = Math.round(rawW * scale);
              drawH = Math.round(rawH * scale);
            }
            const absCos = Math.abs(Math.cos(rad));
            const absSin = Math.abs(Math.sin(rad));
            const pad = 28;
            const outW = Math.round(drawW * absCos + drawH * absSin) + pad * 2;
            const outH = Math.round(drawW * absSin + drawH * absCos) + pad * 2;
            const canvas = document.createElement("canvas");
            canvas.width = outW;
            canvas.height = outH;
            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(0, 0, outW, outH);
            ctx.save();
            ctx.translate(outW / 2, outH / 2);
            if (rotateDeg) ctx.rotate(rad);
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
            ctx.restore();

            const hasBlue = hasSignificantBlueInk(ctx, outW, outH);
            const imgData = ctx.getImageData(0, 0, outW, outH);
            const d = imgData.data;
            let minL = 255, maxL = 0;
            const lumArr = new Uint8Array(outW * outH);
            for (let i = 0, p = 0; i < d.length; i += 4, p++) {
              // Red channel turns blue digits jet-black while neutralizing red headings!
              const val = mode === "red"
                ? d[i]
                : Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
              lumArr[p] = val;
              if (val < minL) minL = val;
              if (val > maxL) maxL = val;
            }
            const range = Math.max(40, maxL - minL);
            for (let i = 0, p = 0; i < d.length; i += 4, p++) {
              let v = ((lumArr[p] - minL) * 255) / range;
              v = Math.max(0, Math.min(255, (v - 128) * 1.25 + 128));
              d[i] = d[i + 1] = d[i + 2] = v;
            }
            ctx.putImageData(imgData, 0, 0);
            const detectedSkew = rotateDeg === 0 ? detectSkewAngle(img) : 0;
            resolve({ url: canvas.toDataURL("image/png"), hasBlue, detectedSkew });
          } catch {
            resolve({ url: dataUrl, hasBlue: false, detectedSkew: 0 });
          }
        };
        img.src = dataUrl;
      });
    }

    let ocrWorkerPromise = null;
    async function getOcrWorker(onProgress) {
      if (ocrWorkerPromise) return ocrWorkerPromise;
      ocrWorkerPromise = (async () => {
        const Tesseract = await loadTesseract();
        if (typeof Tesseract.createWorker === "function") {
          const worker = await Tesseract.createWorker("eng", 1, {
            langPath: "https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng/4.0.0_best_int",
            logger: onProgress
          });
          return { worker, mode: "worker", Tesseract };
        }
        return { worker: null, mode: "direct", Tesseract };
      })().catch((err) => {
        ocrWorkerPromise = null;
        throw err;
      });
      return ocrWorkerPromise;
    }

    function withTimeout(promise, ms, label) {
      let tid;
      const timeout = new Promise((_, reject) => {
        tid = window.setTimeout(() => reject(new Error(label || "Timed out")), ms);
      });
      return Promise.race([promise, timeout]).finally(() => window.clearTimeout(tid));
    }

    function clearDoubtPhoto() {
      state.doubtPhoto = null;
      const wrap = $("doubtPhotoPreviewWrap");
      if (wrap) wrap.classList.add("hidden");
      const img = $("doubtPhotoPreview");
      if (img) img.removeAttribute("src");
      const cam = $("doubtCameraInput");
      if (cam) cam.value = "";
      const up = $("doubtPhotoInput");
      if (up) up.value = "";
      const slider = $("doubtTiltSlider");
      if (slider) slider.value = "0";
      const valEl = $("doubtTiltVal");
      if (valEl) valEl.textContent = "0°";
      setOcrStatus("");
      const btn = $("btnAskDoubt");
      if (btn && !btn.disabled) btn.textContent = "Solve Answer →";
    }

    function clearAllDoubt() {
      $("doubtInput").value = "";
      clearDoubtPhoto();
      $("doubtAnswerWrap").classList.add("hidden");
      ["doubtEcho", "doubtAnsText", "doubtExpText", "doubtTipText", "doubtRelatedList"].forEach((id) => {
        const el = $(id);
        if (el) el.innerHTML = "";
      });
      $("doubtTipText")?.classList.add("hidden");
      $("doubtRelatedWrap")?.classList.add("hidden");
      $("doubtInput").focus();
      toast("Doubt cleared!");
    }

    async function handleDoubtPhotoSelected(file) {
      if (!file) return;
      try {
        setOcrStatus("Preparing photo…");
        const photo = await compressDoubtImage(file);
        state.doubtPhoto = photo;
        $("doubtPhotoPreview").src = photo.dataUrl;
        $("doubtPhotoName").textContent = `${photo.name.slice(0, 26)} (${photo.kb} KB)`;
        const slider = $("doubtTiltSlider");
        if (slider) slider.value = "0";
        const valEl = $("doubtTiltVal");
        if (valEl) valEl.textContent = "0°";
        $("doubtPhotoPreviewWrap").classList.remove("hidden");
        setOcrStatus("Tip: Crooked photo ho to ↺/↻ ya Straighten slider se seedha karein, phir 'Scan & Solve Photo →' dabayein.");
        $("btnAskDoubt").textContent = "Scan & Solve Photo →";
        toast("Photo attached! Tap 'Scan & Solve Photo →'");
      } catch (err) {
        clearDoubtPhoto();
        toast(err.message || "Could not load photo", true);
      }
    }

    function cleanExtractedText(raw) {
      return String(raw || "")
        .replace(/\u00a0/g, " ")
        .replace(/[ \t]+/g, " ")
        .replace(/\n{2,}/g, "\n")
        .trim()
        .slice(0, 800);
    }

    function looksLikeMathOrReasoning(text) {
      const t = String(text || "");
      const hasAnalogy = /\d+\s*[:;\-]\s*\d+\s*[:;]\s*[:;=]\s*\d+/.test(t) || /\d+\s*[:;\-]\s*\d+\s+\d+\s*[:;\-]?\s*\?/.test(t);
      const hasPct = /\d+\s*%\s*(?:of|ka)\s*\d+|\d+\s*(?:of|ka)\s*\d+\s*%/i.test(t);
      const hasSeries = (t.match(/\d+/g) || []).length >= 4 && (/\?/.test(t) || /series|missing|next/i.test(t));
      const hasGrid = /[\|\[\]\{\}]/.test(t) && (t.match(/\d+/g) || []).length >= 7;
      return hasAnalogy || hasPct || hasSeries || hasGrid;
    }

    function ocrQualityScore(ocrRes) {
      const text = cleanExtractedText(ocrRes?.data?.text || "");
      const rawConf = Number(ocrRes?.data?.confidence) || 0;
      const alnum = (text.match(/[a-zA-Z0-9]/g) || []).length;
      const words = (text.match(/[a-zA-Z]{2,}|\d+/g) || []).length;
      const solvable = looksLikeMathOrReasoning(text);
      // Never trust high Tesseract confidence on empty or 1-character junk output!
      if (alnum < 3 || words < 1) {
        return { text, conf: 0, alnum, words, solvable: false, score: 0 };
      }
      const adjConf = words < 2 ? Math.min(rawConf, 45) : rawConf;
      const score = adjConf + Math.min(24, words * 2) + (solvable ? 35 : 0);
      return { text, conf: adjConf, alnum, words, solvable, score };
    }

    async function runOcrWithPsm(ocrCtx, imgUrl, psm, onLog) {
      if (ocrCtx.mode === "worker" && ocrCtx.worker) {
        if (typeof ocrCtx.worker.setParameters === "function") {
          await ocrCtx.worker.setParameters({ tessedit_pageseg_mode: String(psm) });
        }
        return withTimeout(
          ocrCtx.worker.recognize(imgUrl),
          30000,
          "Photo scan timed out. Please rotate/crop closer or type the question below."
        );
      }
      return withTimeout(
        ocrCtx.Tesseract.recognize(imgUrl, "eng", { logger: onLog }),
        35000,
        "Photo scan timed out. Please rotate/crop closer or type the question below."
      );
    }

    async function askDoubt() {
      const input = $("doubtInput");
      let q = (input.value || "").trim();
      const photo = state.doubtPhoto;
      if (!photo && q.length < 2) {
        toast("Type a question or upload/capture a photo!", true);
        input.focus();
        return;
      }
      const btn = $("btnAskDoubt");
      btn.disabled = true;
      btn.textContent = photo ? "Scanning & Solving…" : "Solving…";
      setOcrStatus("");
      try {
        const payload = photo
          ? { query: q, imageBase64: photo.base64, imageMime: photo.mime }
          : { query: q };
        let res = await api("/api/doubt", { method: "POST", body: payload, timeoutMs: 28000 });

        // Fast multi-mode on-device OCR (PSM 6 uniform block + PSM 11 sparse grid + Red-channel + Auto-deskew!)
        if (res && res.needsOcr && photo) {
          setOcrStatus("Enhancing photo & starting fast scanner…");
          const onLog = (m) => {
            if (!m) return;
            if (m.status === "loading tesseract core") setOcrStatus("Loading OCR engine…");
            else if (m.status === "loading language traineddata") setOcrStatus("Downloading fast scanner (first time only)…");
            else if (m.status === "recognizing text" && typeof m.progress === "number") {
              setOcrStatus(`Reading question from photo… ${Math.round(m.progress * 100)}%`);
            }
          };
          const ocrCtx = await withTimeout(
            getOcrWorker(onLog),
            30000,
            "Scanner download timed out. Please check internet or type the question below."
          );

          let best = { text: "", conf: 0, alnum: 0, words: 0, solvable: false, score: 0, deg: 0 };
          const tryCandidate = async (deg, mode, psm) => {
            const prep = await preprocessImageForOcr(photo.dataUrl, deg, mode);
            const r = ocrQualityScore(await runOcrWithPsm(ocrCtx, prep.url, psm, onLog));
            if (r.score > best.score) best = { ...r, deg };
            return prep;
          };

          try {
            // Pass 1: PSM 6 (reads screenshots & clean text blocks WAY better than broken default PSM 3!)
            const p0 = await tryCandidate(0, "luma", 6);

            // Pass 2: If blue/colored ink detected or not yet clearly solvable, try Red-channel + PSM 11 (sparse tables/grids)
            if (!best.solvable || best.conf < 72) {
              if (p0.hasBlue) {
                setOcrStatus("Enhancing colored text in photo…");
                await tryCandidate(0, "red", 6);
                await tryCandidate(0, "red", 11);
              } else {
                await tryCandidate(0, "luma", 11);
              }
            }

            // Pass 3: Auto-deskew tilted camera photos (e.g. phone clicked at an angle!)
            if (!best.solvable && best.conf < 68 && Math.abs(p0.detectedSkew) >= 6) {
              setOcrStatus(`Auto-straightening photo (${p0.detectedSkew > 0 ? "+" : ""}${p0.detectedSkew}°)…`);
              await tryCandidate(p0.detectedSkew, p0.hasBlue ? "red" : "luma", 6);
              if (!best.solvable) {
                await tryCandidate(p0.detectedSkew, p0.hasBlue ? "red" : "luma", 11);
              }
            }

            // Pass 4: Auto-check ±90° for completely sideways camera photos
            if (!best.solvable && best.conf < 58) {
              for (const deg of [-90, 90]) {
                setOcrStatus(`Checking rotated photo (${deg > 0 ? "+90°" : "−90°"})…`);
                await tryCandidate(deg, p0.hasBlue ? "red" : "luma", 6);
                if (best.solvable && best.conf >= 65) break;
              }
            }
          } catch (ocrErr) {
            ocrWorkerPromise = null;
            throw ocrErr;
          }

          if (best.deg !== 0) {
            if (Math.abs(best.deg) === 90 || Math.abs(best.deg) === 180) {
              rotateDoubtPhoto(best.deg);
            } else {
              const cur = state.doubtPhoto;
              const rawTilt = (cur?.tilt || 0) + best.deg;
              applyDoubtTransform(cur?.rot90 || 0, rawTilt);
            }
          }

          const extracted = best.text;
          if (extracted.length < 3 || best.alnum < 3) {
            $("doubtAnswerWrap").classList.add("hidden");
            setOcrStatus("Clear text nahi mila — photo ko ↺/↻ ya Straighten slider se seedha karein, bright light me sirf question crop karein, ya text box me likhein.", true);
            toast("Unclear photo — retake or type", true);
            input.focus();
            return;
          }

          input.value = extracted;
          // Honesty gate: NEVER guess wrong answers from low-confidence noisy camera OCR!
          if (!best.solvable && (best.conf < 58 || best.words < 2)) {
            $("doubtAnswerWrap").classList.add("hidden");
            setOcrStatus(`Photo clarity kam hai (${Math.round(best.conf)}%). Galat answer se bachne ke liye upar box me question check/edit karke 'Solve Answer →' dabayein (ya Straighten slider se seedha karein).`, true);
            toast("Check/edit text before solving", true);
            input.focus();
            return;
          }

          q = extracted;
          setOcrStatus("Text read! Solving question…");
          res = await api("/api/doubt", { method: "POST", body: { query: q }, timeoutMs: 22000 });
          setOcrStatus("");
        }

        if (res && res.answer) {
          showDoubtResult(res);
          loadRecentDoubts();
          if (res.source === "Abhyas Guidance Engine") {
            toast("No exact match — straighten photo or edit text", true);
          } else {
            toast(`Solved! (${res.detectedSubject})`);
          }
        }
      } catch (err) {
        setOcrStatus(err.message || "Could not read photo. Please straighten/crop or type the question below.", true);
        toast("Scan issue: " + (err.message || "Try typing question"), true);
      } finally {
        btn.disabled = false;
        btn.textContent = state.doubtPhoto ? "Scan & Solve Photo →" : "Solve Answer →";
      }
    }

    const openDoubtView = () => {
      if (state.exam) saveSession(true);
      stopTimer();
      loadRecentDoubts();
      showView("viewDoubt");
    };
    $("btnNavDoubt").addEventListener("click", openDoubtView);
    $("homeCardDoubt")?.addEventListener("click", openDoubtView);
    $("btnDoubtBack").addEventListener("click", () => goHome());
    $("btnDoubtCamera")?.addEventListener("click", () => $("doubtCameraInput")?.click());
    $("btnDoubtUpload")?.addEventListener("click", () => $("doubtPhotoInput")?.click());
    $("btnRotateDoubtLeft")?.addEventListener("click", () => rotateDoubtPhoto(-90));
    $("btnRotateDoubtRight")?.addEventListener("click", () => rotateDoubtPhoto(90));
    $("doubtTiltSlider")?.addEventListener("input", (e) => {
      const tilt = parseInt(e.target.value, 10) || 0;
      const valEl = $("doubtTiltVal");
      if (valEl) valEl.textContent = `${tilt}°`;
    });
    $("doubtTiltSlider")?.addEventListener("change", (e) => {
      const photo = state.doubtPhoto;
      if (!photo) return;
      const tilt = parseInt(e.target.value, 10) || 0;
      applyDoubtTransform(photo.rot90 || 0, tilt);
    });
    $("doubtCameraInput")?.addEventListener("change", (e) => handleDoubtPhotoSelected(e.target.files?.[0]));
    $("doubtPhotoInput")?.addEventListener("change", (e) => handleDoubtPhotoSelected(e.target.files?.[0]));
    $("btnRemoveDoubtPhoto")?.addEventListener("click", clearDoubtPhoto);
    $("btnAskDoubt").addEventListener("click", askDoubt);
    $("btnClearDoubt").addEventListener("click", clearAllDoubt);
    $("btnClearDoubtResult")?.addEventListener("click", clearAllDoubt);
    // btnPrintDoubt wired once below to printElement()
    $("doubtExamples").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      clearDoubtPhoto();
      $("doubtInput").value = chip.dataset.q || "";
      askDoubt();
    });
    $("doubtInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        askDoubt();
      }
    });

    // ==================== UNIVERSAL PRINT / PDF ENGINE (PUBLICATION GRADE) ====================
    function escHtml(str) {
      return String(str || "").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));
    }

    function splitBilingualLines(text) {
      const parts = String(text || "").split(/\n+/).map((s) => s.trim()).filter(Boolean);
      if (parts.length >= 2) {
        return { primary: parts[0], secondary: parts.slice(1).join("\n") };
      }
      return { primary: parts[0] || "", secondary: "" };
    }

    function buildPrintableHTML(title, sourceEl, forPdf = false) {
      const clone = sourceEl.cloneNode(true);
      clone.querySelectorAll(".no-print, .toast-wrap, .overlay, script").forEach((n) => n.remove());
      clone.classList.remove("hidden");

      // Strip internal DOM ids so exported HTML stays clean
      clone.removeAttribute("id");
      clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));

      // Strip duplicate "Generated: ..." date from subtitle (masthead already shows date)
      clone.querySelectorAll(".page-sub").forEach((el) => {
        el.textContent = el.textContent.replace(/\s*[•·|]\s*Generated:\s*[^•·|]+$/i, "").trim();
      });

      // Replace CSS custom properties on cloned SVG accuracy ring with concrete print hex colors
      clone.querySelectorAll(".ring-fg").forEach((circle) => {
        const s = String(circle.style.stroke || circle.getAttribute("stroke") || "");
        let strokeColor = "#177041";
        if (s.includes("--gold")) strokeColor = "#C29124";
        else if (s.includes("--bad")) strokeColor = "#B42318";
        else if (s.includes("--ok")) strokeColor = "#177041";
        else if (s.startsWith("#") || s.startsWith("rgb")) strokeColor = s;
        circle.style.transition = "none";
        circle.style.stroke = strokeColor;
        circle.style.fill = "none";
        circle.setAttribute("stroke", strokeColor);
        circle.setAttribute("fill", "none");
      });
      clone.querySelectorAll(".ring-bg").forEach((circle) => {
        circle.style.fill = "none";
        circle.style.stroke = "#E6DFD2";
        circle.setAttribute("fill", "none");
        circle.setAttribute("stroke", "#E6DFD2");
      });
      clone.querySelectorAll(".coach-banner").forEach((el) => el.remove());

      // Upgrade Key Exam Points into numbered, cleanly separated bilingual cards
      const pointsList = clone.querySelector(".notes-points");
      if (pointsList) {
        const items = Array.from(pointsList.querySelectorAll("li"));
        const wrap = document.createElement("div");
        wrap.className = "kp-grid";
        items.forEach((li, idx) => {
          const { primary, secondary } = splitBilingualLines(li.textContent);
          const card = document.createElement("div");
          card.className = "kp-card";
          const num = document.createElement("span");
          num.className = "kp-num";
          num.textContent = String(idx + 1).padStart(2, "0");
          const body = document.createElement("div");
          body.className = "kp-body";
          const p1 = document.createElement("div");
          p1.className = "kp-hi";
          p1.textContent = primary;
          body.appendChild(p1);
          if (secondary) {
            const p2 = document.createElement("div");
            p2.className = "kp-en";
            p2.textContent = secondary;
            body.appendChild(p2);
          }
          card.appendChild(num);
          card.appendChild(body);
          wrap.appendChild(card);
        });
        pointsList.replaceWith(wrap);
      }

      // Upgrade Flashcards into structured Q-badge + Answer band + Explanation callout
      clone.querySelectorAll(".flashcard").forEach((fc, idx) => {
        const qEl = fc.querySelector(".fc-q");
        const aEl = fc.querySelector(".fc-a");
        const eEl = fc.querySelector(".fc-e");
        const rawQ = qEl ? qEl.textContent.replace(/^Q\d+\.\s*/i, "").trim() : "";
        const rawA = aEl ? aEl.textContent.replace(/^Ans:\s*/i, "").trim() : "";
        const rawE = eEl ? eEl.textContent.trim() : "";
        const qParts = splitBilingualLines(rawQ);
        const eParts = splitBilingualLines(rawE);

        fc.innerHTML = "";
        const qHead = document.createElement("div");
        qHead.className = "fc-head";
        const badge = document.createElement("span");
        badge.className = "fc-badge";
        badge.textContent = `Q${idx + 1}`;
        const qBody = document.createElement("div");
        qBody.className = "fc-q-body";
        const q1 = document.createElement("div");
        q1.className = "fc-q-hi";
        q1.textContent = qParts.primary;
        qBody.appendChild(q1);
        if (qParts.secondary) {
          const q2 = document.createElement("div");
          q2.className = "fc-q-en";
          q2.textContent = qParts.secondary;
          qBody.appendChild(q2);
        }
        qHead.appendChild(badge);
        qHead.appendChild(qBody);
        fc.appendChild(qHead);

        if (rawA) {
          const ansBar = document.createElement("div");
          ansBar.className = "fc-ans-bar";
          const lbl = document.createElement("span");
          lbl.className = "fc-ans-lbl";
          lbl.textContent = "Answer";
          const val = document.createElement("span");
          val.className = "fc-ans-val";
          val.textContent = rawA;
          ansBar.appendChild(lbl);
          ansBar.appendChild(val);
          fc.appendChild(ansBar);
        }

        if (rawE) {
          const expBox = document.createElement("div");
          expBox.className = "fc-exp-box";
          const eLbl = document.createElement("div");
          eLbl.className = "fc-exp-lbl";
          eLbl.textContent = "Explanation";
          expBox.appendChild(eLbl);
          const e1 = document.createElement("div");
          e1.className = "fc-exp-hi";
          e1.textContent = eParts.primary;
          expBox.appendChild(e1);
          if (eParts.secondary) {
            const e2 = document.createElement("div");
            e2.className = "fc-exp-en";
            e2.textContent = eParts.secondary;
            expBox.appendChild(e2);
          }
          fc.appendChild(expBox);
        }
      });

      const safeTitle = escHtml(title || "Abhyas AI – Study Sheet");
      const safeName = state.studentName ? escHtml(state.studentName) : "";
      const dateStr = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
      return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${safeTitle}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<style>
  @page { size: A4; margin: 13mm 12mm; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #F4F1EA;
    color: #18231E;
    font-family: "Plus Jakarta Sans", "Noto Sans Devanagari", -apple-system, "Segoe UI", Arial, sans-serif;
    line-height: 1.55;
    font-size: 13px;
    -webkit-font-smoothing: antialiased;
  }
  .sheet {
    max-width: 820px;
    margin: 18px auto 32px;
    background: #FFFFFF;
    border: 1px solid #E2D9C7;
    border-radius: 14px;
    padding: 26px 28px 22px;
    box-shadow: 0 8px 28px rgba(30, 63, 53, 0.06);
  }
  .print-bar {
    max-width: 820px;
    margin: 16px auto 0;
    padding: 10px 14px;
    background: #1E3F35;
    color: #FFFDF8;
    border-radius: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    font-size: 12.5px;
  }
  .print-bar button {
    background: #D4AF37;
    color: #16241E;
    border: none;
    padding: 8px 16px;
    border-radius: 8px;
    font-family: inherit;
    font-size: 12.5px;
    font-weight: 800;
    cursor: pointer;
    white-space: nowrap;
  }
  .print-brand {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 16px;
    border-bottom: 2px solid #1E3F35;
    padding-bottom: 12px;
    margin-bottom: 18px;
  }
  .brand-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .brand-monogram {
    width: 34px;
    height: 34px;
    border-radius: 9px;
    background: #1E3F35;
    color: #E7C86B;
    font-weight: 800;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .brand-title { font-size: 16px; font-weight: 800; color: #1E3F35; letter-spacing: 0.03em; line-height: 1.1; }
  .brand-tag { font-size: 11px; color: #6B756F; font-weight: 600; }
  .brand-meta {
    text-align: right;
    font-size: 11.5px;
    color: #4D5B54;
    font-weight: 600;
    line-height: 1.35;
  }
  .brand-meta strong { color: #1E3F35; }
  .hist-top { margin-bottom: 10px; }
  .tag-pill {
    display: inline-block;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    background: #E8F1EC;
    color: #1E3F35;
    padding: 3px 9px;
    border-radius: 99px;
    margin-right: 6px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  h1, h2, h3 { color: #1E3F35; margin: 6px 0; }
  .page-title { font-size: 19px; font-weight: 800; line-height: 1.3; margin: 8px 0 4px; }
  .page-sub { font-size: 12px; color: #5E6C65; margin: 0 0 12px; font-weight: 500; }
  .section-mini-title {
    font-size: 11.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #1E3F35;
    border-bottom: 1.5px solid #E2D9C7;
    padding-bottom: 5px;
    margin: 20px 0 11px;
    break-after: avoid;
  }
  /* Numbered Key Exam Points */
  .kp-grid { display: flex; flex-direction: column; gap: 8px; }
  .kp-card {
    display: flex;
    gap: 11px;
    align-items: flex-start;
    border: 1px solid #E3DCD0;
    border-left: 3px solid #1E3F35;
    border-radius: 8px;
    padding: 9px 12px;
    background: #FCFBF8;
    break-inside: avoid;
    page-break-inside: avoid;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .kp-num {
    flex: 0 0 24px;
    height: 24px;
    border-radius: 6px;
    background: #E8F1EC;
    color: #1E3F35;
    font-size: 11px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 1px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .kp-body { flex: 1; min-width: 0; }
  .kp-hi { font-size: 12.8px; font-weight: 600; color: #16221D; line-height: 1.5; }
  .kp-en {
    font-size: 12px;
    color: #485650;
    line-height: 1.48;
    margin-top: 4px;
    padding-top: 4px;
    border-top: 1px dashed #DFD7C8;
  }
  /* Structured Flashcards */
  .flashcard, .rev-item, .doubt-answer {
    border: 1px solid #DDD6C9;
    border-radius: 10px;
    padding: 12px 13px;
    margin-bottom: 10px;
    background: #FFFFFF;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .fc-head { display: flex; gap: 9px; align-items: flex-start; margin-bottom: 8px; }
  .fc-badge {
    flex-shrink: 0;
    background: #1E3F35;
    color: #FFFDF8;
    font-size: 10.5px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 6px;
    margin-top: 2px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .fc-q-body { flex: 1; min-width: 0; }
  .fc-q-hi { font-size: 13px; font-weight: 700; color: #14201B; line-height: 1.45; }
  .fc-q-en { font-size: 12.2px; font-weight: 600; color: #404E48; line-height: 1.4; margin-top: 2px; }
  .fc-ans-bar {
    display: flex;
    align-items: baseline;
    gap: 8px;
    background: #EBF7F0;
    border: 1px solid #B7DEC8;
    border-radius: 7px;
    padding: 6px 10px;
    margin-bottom: 7px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .fc-ans-lbl {
    font-size: 10px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #146338;
    flex-shrink: 0;
  }
  .fc-ans-val { font-size: 12.6px; font-weight: 700; color: #0E4D2B; }
  .fc-exp-box {
    background: #FCF7E8;
    border: 1px solid #E8D08B;
    border-radius: 7px;
    padding: 7px 10px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .fc-exp-lbl {
    font-size: 9.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #8A6514;
    margin-bottom: 3px;
  }
  .fc-exp-hi { font-size: 12px; color: #2B3630; line-height: 1.45; }
  .fc-exp-en { font-size: 11.5px; color: #55615B; line-height: 1.42; margin-top: 3px; padding-top: 3px; border-top: 1px dashed #E5D3A0; }
  /* Result & Review support */
  .rev-section-head {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    background: #F1ECE1;
    border-left: 3px solid #1E3F35;
    color: #1E3F35;
    padding: 6px 10px;
    border-radius: 6px;
    margin: 12px 0 8px;
    break-after: avoid;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .rev-meta-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; margin-bottom: 6px; }
  .rev-status { font-size: 10.5px; font-weight: 700; padding: 2px 8px; border-radius: 99px; background: #F1ECE1; color: #5E6C65; }
  .rev-status.ok { background: #EBF7F0; color: #146338; }
  .rev-status.bad { background: #FDEEEC; color: #B42318; }
  .rev-q { font-weight: 700; white-space: pre-line; margin-bottom: 6px; line-height: 1.45; }
  .rev-opt { border: 1px solid #E2DDD2; padding: 5px 9px; border-radius: 6px; margin: 4px 0; font-size: 12.2px; display: flex; justify-content: space-between; gap: 8px; }
  .rev-opt.correct { background: #EBF7F0; border-color: #177041; color: #0F5E34; font-weight: 700; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .rev-opt.wrong { background: #FDEEEC; border-color: #B42318; color: #9E1C13; font-weight: 700; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .rev-opt-tag { font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.05em; white-space: nowrap; }
  .rev-exp, .doubt-ans-box { background: #FCF7E8; border: 1px solid #E8D08B; border-radius: 7px; padding: 8px 10px; margin-top: 7px; font-size: 12px; white-space: pre-line; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .rev-exp-title { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.07em; color: #8A6514; margin-bottom: 3px; }
  .doubt-ans-box { background: #EBF7F0; border-color: #B7DEC8; }
  .doubt-ans-text { font-weight: 800; font-size: 15px; color: #0E4D2B; }
  .result-hero { display: flex; gap: 18px; align-items: center; margin-bottom: 14px; border: 1px solid #DDD6C9; border-radius: 10px; padding: 14px 16px; break-inside: avoid; background: #FCFBF8; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ring-wrap { width: 96px; height: 96px; position: relative; flex-shrink: 0; }
  .ring-wrap svg { width: 96px; height: 96px; transform: rotate(-90deg); display: block; }
  .ring-bg { fill: none !important; stroke: #E6DFD2; stroke-width: 10; }
  .ring-fg { fill: none !important; stroke-width: 10; stroke-linecap: round; }
  .ring-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
  .ring-val { font-size: 20px; font-weight: 800; color: #18231E; line-height: 1.05; }
  .ring-lbl { font-size: 9.5px; font-weight: 700; color: #5E6C65; margin-top: 2px; }
  .result-summary-copy { flex: 1; min-width: 0; }
  .result-kicker { font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #8A6514; margin-bottom: 2px; }
  .result-kpis { display: flex; flex-wrap: wrap; gap: 8px; }
  .kpi-chip { border: 1px solid #E2DDD2; border-radius: 7px; padding: 5px 10px; background: #FFFFFF; }
  .kpi-val { display: block; font-weight: 800; font-size: 13.5px; color: #18231E; }
  .kpi-ok .kpi-val { color: #146338; }
  .kpi-bad .kpi-val { color: #B42318; }
  .kpi-warn .kpi-val { color: #8A6514; }
  .kpi-lbl { font-size: 10px; color: #5E6C65; }
  .breakdown-wrap { margin: 14px 0 18px; break-inside: avoid; }
  .breakdown-list { display: flex; flex-direction: column; gap: 8px; }
  .bd-head { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; margin-bottom: 3px; }
  .bd-track { height: 7px; border-radius: 99px; background: #EFEAE0; overflow: hidden; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .bd-fill { height: 100%; background: #1E3F35; border-radius: 99px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .bd-fill.good { background: #177041; }
  .bd-fill.mid { background: #C29124; }
  .bd-fill.low { background: #B42318; }
  .coach-banner { display: none !important; }
  .print-foot {
    margin-top: 22px;
    padding-top: 10px;
    border-top: 1px solid #E2D9C7;
    font-size: 11px;
    color: #5E6C65;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }
  .print-foot strong { color: #1E3F35; }
  p, li, div { orphans: 3; widows: 3; }
  @media (max-width: 600px) {
    .print-bar { margin: 10px 10px 0; }
    .sheet { margin: 10px 10px 24px; padding: 18px 14px 16px; border-radius: 10px; }
    .brand-meta { text-align: left; }
    .page-title { font-size: 17px; }
    .fc-ans-bar { flex-direction: column; gap: 2px; }
  }
  @media print {
    html, body { background: #FFFFFF; }
    .sheet {
      max-width: none;
      margin: 0;
      padding: 0;
      border: none;
      border-radius: 0;
      box-shadow: none;
    }
  }
  body.pdf-mode { background: #FFFFFF; }
  body.pdf-mode .sheet {
    max-width: none;
    margin: 0;
    padding: 18px 24px 16px;
    border: none;
    border-radius: 0;
    box-shadow: none;
  }
  .notes-sec-block { border: 1px solid #DDD6C9; border-radius: 10px; padding: 12px 14px; margin-bottom: 14px; background: #FCFBF8; page-break-inside: auto; }
  .notes-sec-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 6px; margin-bottom: 8px; border-bottom: 2px solid #1E3F35; break-after: avoid; page-break-after: avoid; }
  .notes-sec-title { margin: 0; font-size: 14px; font-weight: 800; color: #1E3F35; }
  .notes-sec-count { font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 99px; background: #EFEAE0; color: #4A5751; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .notes-sec-sub { margin: 8px 0 5px; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #5E6C65; break-after: avoid; page-break-after: avoid; }
  .fc-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 5px; }
  .pyq-pill { display: inline-block; font-size: 9.5px; font-weight: 800; padding: 1.5px 7px; border-radius: 99px; background: #FBF3DF; color: #8A6514; border: 1px solid #E3C982; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .notes-points { margin: 0 0 8px; padding-left: 18px; }
  .notes-points li { margin-bottom: 4px; font-size: 12px; line-height: 1.45; break-inside: avoid; }
</style>
</head>
<body${forPdf ? ' class="pdf-mode"' : ""}>
  <main class="sheet">
    <header class="print-brand">
      <div class="brand-left">
        <div class="brand-monogram" aria-hidden="true">A</div>
        <div>
          <div class="brand-title">ABHYAS AI</div>
          <div class="brand-tag">सफलता का अभ्यास</div>
        </div>
      </div>
      <div class="brand-meta">
        ${safeName ? `<div>Student: <strong>${safeName}</strong></div>` : ""}
        <div>${dateStr}</div>
      </div>
    </header>
    ${clone.innerHTML}
    <footer class="print-foot">
      <span>Abhyas AI v2.1 Final</span>
      <span>Designed &amp; Developed by <strong>Shubham Sharma</strong></span>
    </footer>
  </main>
</body>
</html>`;
    }

    function printElement(elementId, title) {
      const target = $(elementId);
      if (!target || target.classList.contains("hidden")) {
        toast("Generate content first before printing!", true);
        return;
      }
      const html = buildPrintableHTML(title, target, false);

      // Inside Abhyas AI Android APK: use native Android PrintManager (supports Save as PDF & Printers)
      if (window.AbhyasNative && typeof window.AbhyasNative.printHtml === "function") {
        try {
          window.AbhyasNative.printHtml(html, String(title || "Abhyas AI"));
          toast("Opening Print / Save PDF…");
          return;
        } catch {}
      }

      try {
        const oldFrame = document.getElementById("abhyasPrintFrame");
        if (oldFrame) oldFrame.remove();

        const iframe = document.createElement("iframe");
        iframe.id = "abhyasPrintFrame";
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "0";
        iframe.setAttribute("aria-hidden", "true");
        document.body.appendChild(iframe);

        const doc = iframe.contentWindow.document;
        doc.open();
        doc.write(html);
        doc.close();

        let printed = false;
        const trigger = () => {
          if (printed) return;
          printed = true;
          try {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
          } catch {
            window.print();
          }
          window.setTimeout(() => { try { iframe.remove(); } catch {} }, 1500);
        };
        iframe.onload = trigger;
        window.setTimeout(trigger, 350);
        toast("Opening Print / Save PDF…");
      } catch {
        try { window.print(); } catch {
          toast("Print unavailable on this browser.", true);
        }
      }
    }

    function downloadPrintableHTML(elementId, filename, title) {
      const target = $(elementId);
      if (!target || target.classList.contains("hidden")) {
        toast("Generate notes first!", true);
        return;
      }
      const pdfName = String(filename || "abhyas-ai-notes.pdf").replace(/\.html?$/i, ".pdf");
      const pdfHtml = buildPrintableHTML(title, target, true);

      // Inside Abhyas AI Android APK v2.2+: generate a REAL multi-page A4 .pdf file directly in Downloads/AbhyasAI/
      if (window.AbhyasNative && typeof window.AbhyasNative.savePdf === "function") {
        try {
          toast("Generating PDF…");
          window.AbhyasNative.savePdf(pdfHtml, pdfName);
          return;
        } catch {}
      }

      // On web browsers / older APK: open clean print sheet so user can save directly as PDF (no confusing .html file)
      printElement(elementId, title);
      toast("Select 'Save as PDF' to download");
    }

    // ==================== STUDY NOTES GENERATOR (Exam-Focused) ====================
    let pendingNotesSubject = null;
    $("notesExam").addEventListener("change", () => {
      pendingNotesSubject = null;
      const isOther = $("notesExam").value === "Other";
      $("notesCustomExamWrap").classList.toggle("hidden", !isOther);
      $("notesCustomExamError").classList.add("hidden");
      if (isOther) $("notesCustomExamInput").focus();
    });
    const hideStaleNotes = () => {
      const card = $("notesOutputCard");
      if (card && !card.classList.contains("hidden")) {
        card.classList.add("hidden");
      }
    };
    ["notesExam", "notesLang", "notesCount"].forEach((id) => {
      $(id)?.addEventListener("change", hideStaleNotes);
    });

    let lastNotesText = "";
    async function generateNotes(overrideSubject = null) {
      let chosenExam = $("notesExam").value || "SSC CGL";
      if (chosenExam === "Other") {
        const custom = ($("notesCustomExamInput").value || "").trim();
        if (custom.length < 2) {
          $("notesCustomExamError").classList.remove("hidden");
          $("notesCustomExamInput").focus();
          return;
        }
        $("notesCustomExamError").classList.add("hidden");
        chosenExam = custom;
      }

      const activeSubject = overrideSubject || pendingNotesSubject || "__EXAM_ALL__";
      pendingNotesSubject = null;
      const payload = {
        exam: chosenExam,
        subject: activeSubject,
        topic: "",
        language: $("notesLang").value,
        questionCount: parseInt($("notesCount")?.value, 10) || 10
      };
      const btn = $("btnGenerateNotes");
      btn.disabled = true;
      btn.textContent = "Generating VVI Notes…";
      try {
        const res = await api("/api/notes", { method: "POST", body: payload, timeoutMs: 24000 });
        if (!res || !Array.isArray(res.keyPoints)) throw new Error("Invalid notes response");

        $("notesSourceTag").textContent = res.source || "PYQ Verified Notes";
        $("notesOutputTitle").textContent = res.title || `${res.subject} Notes`;
        $("notesOutputMeta").textContent = `${res.exam} • ${res.language} • ${res.questionCount || (res.flashcards || []).length} Q&A • ${res.generatedAt}`;

        const ul = $("notesKeyPoints");
        const kpSection = ul.closest(".notes-section");
        const fcWrap = $("notesCardsWrap");
        const fcBox = $("notesFlashcards");
        ul.innerHTML = "";
        fcBox.innerHTML = "";

        const makeFlashcardEl = (f, num) => {
          const card = document.createElement("div");
          card.className = "flashcard";
          if (f.pyqTag || f.difficulty) {
            const meta = document.createElement("div");
            meta.className = "fc-meta";
            if (f.pyqTag) {
              const p = document.createElement("span");
              p.className = "pyq-pill";
              p.textContent = f.pyqTag;
              meta.appendChild(p);
            }
            if (f.difficulty) {
              const d = document.createElement("span");
              d.className = "tag-pill";
              d.textContent = f.difficulty;
              meta.appendChild(d);
            }
            card.appendChild(meta);
          }
          const q = document.createElement("div");
          q.className = "fc-q";
          q.textContent = `Q${num}. ${f.question}`;
          const a = document.createElement("div");
          a.className = "fc-a";
          a.textContent = `Ans: ${f.answer}`;
          const e = document.createElement("div");
          e.className = "fc-e";
          e.textContent = f.explanation || "";
          card.appendChild(q);
          card.appendChild(a);
          card.appendChild(e);
          return card;
        };

        if (Array.isArray(res.sections) && res.sections.length > 0) {
          // Subject-wise clean layout (ZERO mixing across subjects!)
          if (kpSection) kpSection.classList.add("hidden");
          const fcTitle = fcWrap.querySelector(".section-mini-title");
          if (fcTitle) fcTitle.textContent = `Subject-Wise VVI & PYQ Notes (${res.sections.length} Sections)`;
          let qCounter = 1;
          const textParts = [`${res.title}\n${res.exam} | ${res.language} | ${res.generatedAt}\n${"=".repeat(50)}`];

          res.sections.forEach((sec, sIdx) => {
            const block = document.createElement("div");
            block.className = "notes-sec-block";

            const head = document.createElement("div");
            head.className = "notes-sec-head";
            const hTitle = document.createElement("h4");
            hTitle.className = "notes-sec-title";
            hTitle.textContent = `${sIdx + 1}. ${sec.title || sec.subject}`;
            const cnt = document.createElement("span");
            cnt.className = "notes-sec-count";
            cnt.textContent = `${(sec.flashcards || []).length} Q`;
            head.appendChild(hTitle);
            head.appendChild(cnt);
            block.appendChild(head);

            textParts.push(`\n\n### ${sIdx + 1}. ${sec.title || sec.subject}`);

            if (Array.isArray(sec.keyPoints) && sec.keyPoints.length > 0) {
              const sub1 = document.createElement("div");
              sub1.className = "notes-sec-sub";
              sub1.textContent = "Key Exam Points & Formulas";
              block.appendChild(sub1);
              const sul = document.createElement("ul");
              sul.className = "notes-points";
              sec.keyPoints.forEach((pt) => {
                const li = document.createElement("li");
                li.textContent = pt;
                sul.appendChild(li);
                textParts.push(`• ${pt}`);
              });
              block.appendChild(sul);
            }

            if (Array.isArray(sec.flashcards) && sec.flashcards.length > 0) {
              const sub2 = document.createElement("div");
              sub2.className = "notes-sec-sub";
              sub2.textContent = "Previous-Year Level Q&A";
              block.appendChild(sub2);
              sec.flashcards.forEach((f) => {
                block.appendChild(makeFlashcardEl(f, qCounter));
                textParts.push(`Q${qCounter}${f.pyqTag ? ` [${f.pyqTag}]` : ""}. ${f.question}\nAns: ${f.answer}\nNote: ${f.explanation}`);
                qCounter++;
              });
            }
            fcBox.appendChild(block);
          });
          fcWrap.classList.remove("hidden");
          textParts.push("\n-- Abhyas AI (Designed & Developed by Shubham Sharma)");
          lastNotesText = textParts.join("\n");
        } else {
          // Single-subject fallback (e.g. from Weak Area Coach button)
          if (kpSection) kpSection.classList.remove("hidden");
          const fcTitle = fcWrap.querySelector(".section-mini-title");
          if (fcTitle) fcTitle.textContent = "VVI Quick-Revision Flashcards";
          res.keyPoints.forEach((pt) => {
            const li = document.createElement("li");
            li.textContent = pt;
            ul.appendChild(li);
          });
          if (Array.isArray(res.flashcards) && res.flashcards.length > 0) {
            res.flashcards.forEach((f, idx) => fcBox.appendChild(makeFlashcardEl(f, idx + 1)));
            fcWrap.classList.remove("hidden");
          } else {
            fcWrap.classList.add("hidden");
          }
          lastNotesText =
            `${res.title}\n${res.exam} | ${res.language} | ${res.generatedAt}\n` +
            `${"=".repeat(50)}\n\nKEY POINTS & FORMULAS:\n` +
            res.keyPoints.map((p, i) => `${i + 1}. ${p}`).join("\n\n") +
            (Array.isArray(res.flashcards) && res.flashcards.length > 0
              ? "\n\nVVI FLASHCARDS:\n" + res.flashcards.map((f, i) => `Q${i + 1}. ${f.question}\nAns: ${f.answer}\nNote: ${f.explanation}`).join("\n\n")
              : "") +
            "\n\n-- Abhyas AI (Designed & Developed by Shubham Sharma)";
        }

        $("notesOutputCard").classList.remove("hidden");
        window.requestAnimationFrame(() => {
          $("notesOutputCard").scrollIntoView({ behavior: "smooth", block: "start" });
        });
        toast(`PYQ Notes ready! (${(res.sections || []).length ? `${res.sections.length} sections, ` : ""}${(res.flashcards || []).length} Q&A)`);
      } catch (err) {
        toast("Notes generate nahi ho sake: " + err.message, true);
      } finally {
        btn.disabled = false;
        btn.textContent = "Generate Printable VVI Notes";
      }
    }

    const openNotesView = (prefillSubject = null, prefillExam = null) => {
      if (state.exam) saveSession(true);
      stopTimer();
      pendingNotesSubject = null;
      if (prefillExam) {
        const examSel = $("notesExam");
        const cleanExam = String(prefillExam).replace(/\s*\(Retry\)$/i, "");
        const exists = Array.from(examSel.options).some((o) => o.value === cleanExam);
        if (exists) {
          examSel.value = cleanExam;
          $("notesCustomExamWrap").classList.add("hidden");
        } else {
          examSel.value = "Other";
          $("notesCustomExamInput").value = cleanExam;
          $("notesCustomExamWrap").classList.remove("hidden");
        }
      }
      showView("viewNotes");
      if (prefillSubject) {
        pendingNotesSubject = prefillSubject;
        generateNotes(prefillSubject);
      }
    };
    $("btnNavNotes").addEventListener("click", () => openNotesView());
    $("homeCardNotes")?.addEventListener("click", () => openNotesView());
    $("btnNotesBack").addEventListener("click", () => goHome());
    const coachNotesBtn = $("btnCoachNotes");
    if (coachNotesBtn) {
      coachNotesBtn.addEventListener("click", () => {
        openNotesView(state.weakSubjectName, state.lastResult?.record?.exam || "SSC CGL");
      });
    }
    $("btnGenerateNotes").addEventListener("click", () => generateNotes());
    $("btnPrintNotes").addEventListener("click", () => {
      printElement("notesOutputCard", $("notesOutputTitle").textContent || "Abhyas AI Study Notes");
    });
    // Wire Result & Doubt print buttons to universal iframe printer too
    const origPrintResult = $("btnPrintResult");
    if (origPrintResult) {
      origPrintResult.replaceWith(origPrintResult.cloneNode(true));
      $("btnPrintResult").addEventListener("click", () => {
        printElement("viewResult", `Abhyas AI Result – ${state.lastResult?.record?.exam || "Mock Test"}`);
      });
    }
    const origPrintDoubt = $("btnPrintDoubt");
    if (origPrintDoubt) {
      origPrintDoubt.replaceWith(origPrintDoubt.cloneNode(true));
      $("btnPrintDoubt").addEventListener("click", () => {
        printElement("doubtAnswerWrap", "Abhyas AI – Solved Doubt");
      });
    }
    $("btnCopyNotes").addEventListener("click", async () => {
      if (!lastNotesText) return;
      try {
        await navigator.clipboard.writeText(lastNotesText);
        toast("Notes copied!");
      } catch {
        toast("Copy not supported here — use Save / Print PDF", true);
      }
    });
    const clearAllNotes = () => {
      lastNotesText = "";
      $("notesKeyPoints").innerHTML = "";
      $("notesFlashcards").innerHTML = "";
      $("notesOutputTitle").textContent = "Study Notes";
      $("notesOutputMeta").textContent = "";
      $("notesOutputCard").classList.add("hidden");
      $("notesExam")?.scrollIntoView({ behavior: "smooth", block: "center" });
      toast("Notes cleared!");
    };
    $("btnClearNotes")?.addEventListener("click", clearAllNotes);
    $("btnClearNotesBottom")?.addEventListener("click", clearAllNotes);
    $("btnPrintNotesBottom")?.addEventListener("click", () => {
      printElement("notesOutputCard", $("notesOutputTitle").textContent || "Abhyas AI Study Notes");
    });
    $("btnNotesTop")?.addEventListener("click", () => {
      $("viewNotes")?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Browser / Android Hardware Back Button Handling (never accidentally close the site!)
    window.addEventListener("popstate", (e) => {
      const hashKey = (window.location.hash || "").replace(/^#/, "");
      let target = (e.state && e.state.viewId) || HASH_VIEW[hashKey] || "viewHome";

      if (state.activeView === "viewExam" && state.exam && target !== "viewExam") {
        saveSession(true);
        stopTimer();
        toast("Test saved — tap Resume on Home anytime");
      }
      if (target === "viewExam" && !state.exam) target = "viewHome";
      if (target === "viewResult" && !state.lastResult) target = "viewHome";

      if (target === "viewHome") {
        checkResumeBanner();
        refreshQuickStats();
      } else if (target === "viewHistory") {
        renderHistory();
      } else if (target === "viewBookmarks") {
        renderBookmarks();
      } else if (target === "viewDoubt") {
        loadRecentDoubts();
      }
      showView(target, { fromPopState: true });
    });

    // One-Time Welcome Name Popup Modal (cannot be dismissed or changed after saving)
    const nameForm = $("nameModalForm");
    const nameInput = $("nameModalInput");
    const nameErr = $("nameModalError");
    const nameOverlay = $("nameModalOverlay");
    if (nameForm && nameInput) {
      nameForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const cleaned = (nameInput.value || "").trim().replace(/\s+/g, " ").slice(0, 40);
        if (cleaned.length < 2) {
          if (nameErr) nameErr.classList.remove("hidden");
          nameInput.focus();
          return;
        }
        if (nameErr) nameErr.classList.add("hidden");
        state.studentName = cleaned;
        lsSet(KEYS.STUDENT_NAME, cleaned);
        applyStudentName(cleaned);
        toast(`Welcome, ${cleaned}!`);
      });
      nameInput.addEventListener("input", () => {
        if ((nameInput.value || "").trim().length >= 2 && nameErr) {
          nameErr.classList.add("hidden");
        }
      });
    }
    if (nameOverlay) {
      // Block Esc from closing the mandatory one-time name popup
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !nameOverlay.classList.contains("hidden")) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
    }
  }

  function applyStudentName(rawName) {
    const clean = String(rawName || "").trim().replace(/\s+/g, " ").slice(0, 40);
    state.studentName = clean;
    const greetEl = $("homeGreeting");
    const overlay = $("nameModalOverlay");
    if (clean) {
      if (greetEl) greetEl.textContent = `Welcome, ${clean}`;
      if (overlay) overlay.classList.add("hidden");
    } else {
      if (greetEl) greetEl.textContent = "Welcome to Abhyas AI";
      if (overlay) {
        overlay.classList.remove("hidden");
        if (splashDone) {
          try { $("nameModalInput")?.focus(); } catch {}
        }
      }
    }
  }

  // ==================== BOOT ====================
  async function boot() {
    bindEvents();
    applyStudentName(lsGet(KEYS.STUDENT_NAME, ""));
    const initialHash = (window.location.hash || "").replace(/^#/, "");
    const mapped = HASH_VIEW[initialHash];
    const startView = (mapped && mapped !== "viewExam" && mapped !== "viewResult") ? mapped : "viewHome";
    const basePath = window.location.pathname || "/";
    if (startView !== "viewHome" && window.history && window.history.replaceState) {
      // Seed #home as the base history entry so pressing Back from a deep-linked tab goes to Home instead of closing
      try {
        window.history.replaceState({ viewId: "viewHome" }, "", basePath + "#home");
        window.history.pushState({ viewId: startView }, "", basePath + "#" + (VIEW_HASH[startView] || "home"));
      } catch {}
    } else if (window.history && window.history.replaceState) {
      try { window.history.replaceState({ viewId: "viewHome" }, "", basePath + "#home"); } catch {}
    }
    if (startView === "viewHistory") renderHistory();
    else if (startView === "viewBookmarks") renderBookmarks();
    else if (startView === "viewDoubt") loadRecentDoubts();
    showView(startView, { fromPopState: true });

    checkBackendHealth();
    checkResumeBanner();
    refreshQuickStats();
    loadBookmarksCache();
    // Sync theme & fontSize preferences from server if set
    api("/api/preferences", { timeoutMs: 3000 })
      .then((res) => {
        if (res?.prefs?.theme) {
          lsSet(KEYS.THEME, res.prefs.theme);
          applyTheme(res.prefs.theme);
        }
        if (res?.prefs?.fontSize) {
          lsSet(KEYS.FONT_SIZE, res.prefs.fontSize);
          applyFontSize(res.prefs.fontSize);
        }
      })
      .catch(() => {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

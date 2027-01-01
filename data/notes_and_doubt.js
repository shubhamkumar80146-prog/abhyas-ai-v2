"use strict";

/**
 * Smart Study Notes Generator + Auto-Detect AI Doubt Solver (Zero eval / Zero external deps)
 * Used as a rock-solid, instant engine whenever no external LLM API key is configured,
 * and as a structured fallback if an external LLM call fails.
 */

const HINGLISH_ALIASES = {
  samvidhan: "constitution",
  anuchchhed: "article",
  anuchhed: "article",
  rashtrapati: "president",
  pradhanmantri: "prime minister",
  vidyut: "electric",
  bijli: "electric",
  chumbak: "magnet",
  dhamni: "artery",
  rakta: "blood",
  khoon: "blood",
  dava: "medicine",
  rog: "disease",
  bimari: "disease",
  suraj: "sunlight",
  surya: "sunlight",
  sona: "gold",
  pittai: "brass",
  pital: "brass",
  nadi: "river",
  jheel: "lake",
  mitti: "soil",
  kapas: "cotton",
  parvat: "mountain",
  darra: "pass",
  kark: "cancer tropic",
  bharat: "india",
  swatantra: "independent",
  yuddh: "battle",
  ladai: "battle",
  andolan: "movement",
  shilalekh: "edict inscription",
  maurya: "maurya",
  brahmo: "brahmo",
  sarkar: "government",
  byaj: "interest",
  chal: "speed",
  duri: "distance",
  samay: "time",
  ausat: "average",
  pratishat: "percent",
  anupat: "ratio",
  labh: "profit",
  hani: "loss",
  karya: "work",
  kam: "work",
  ghadi: "clock",
  kon: "angle",
  shreni: "series",
  paryayvachi: "synonym",
  vilom: "antonym",
  sandhi: "sandhi",
  samas: "samas",
  kamal: "कमल",
  vidyalay: "विद्यालय",
  akash: "आकाश",
  yathashakti: "यथाशक्ति",
  shatak: "century",
  budget: "economy",
  mehngai: "inflation",
  mudrasfiti: "inflation"
};

const SUBJECT_KEYWORDS = {
  "Mathematics": ["percent", "%", "ratio", "speed", "distance", "train", "interest", "si", "ci", "profit", "loss", "average", "lcm", "hcf", "work", "days", "pipe", "tank", "circle", "area", "radius", "algebra", "equation", "solve", "calculate", "sum", "minus", "multiply", "divide", "byaj", "ausat", "chal", "pratishat", "labh", "anupat"],
  "Reasoning": ["series", "next number", "missing", "coded", "code", "odd one", "analogy", "clock", "angle", "rank", "row", "north", "south", "east", "west", "blood", "grandfather", "photograph", "syllogism", "statement", "conclusion", "shreni", "ghadi", "direction", "calendar", "monday", "sunday"],
  "Indian Polity": ["article", "constitution", "amendment", "parliament", "president", "prime minister", "rajya sabha", "lok sabha", "supreme court", "high court", "writ", "fundamental", "dpsp", "panchayat", "finance commission", "election", "emergency", "anti-defection", "schedule", "samvidhan", "anuchchhed", "rashtrapati", "sansad", "kesavananda", "basic structure"],
  "History": ["battle", "war", "empire", "dynasty", "mughal", "maurya", "indus", "harappa", "lothal", "ashoka", "akbar", "babur", "panipat", "plassey", "dandi", "quit india", "gandhi", "nehru", "congress", "session", "permanent settlement", "cornwallis", "brahmo", "yuddh", "andolan", "history"],
  "Geography": ["river", "lake", "soil", "cotton", "mountain", "peak", "pass", "strait", "tropic", "latitude", "ozone", "stratosphere", "atmosphere", "coastline", "planet", "mars", "national park", "kaziranga", "amarkantak", "narmada", "kosi", "wular", "nanda devi", "nadi", "jheel", "mitti", "darra"],
  "Economy": ["rbi", "repo", "crr", "gst", "vat", "tax", "cpi", "inflation", "stagflation", "gdp", "niti aayog", "planning commission", "five-year", "mahalanobis", "bank", "economy", "fiscal", "monetary", "mehngai"],
  "General Science": ["si unit", "current", "ampere", "ohm", "volt", "watt", "pressure", "pascal", "vitamin", "scurvy", "disease", "acid", "hcl", "ph", "baking soda", "lens", "myopia", "sound", "vacuum", "hormone", "insulin", "blood group", "mitochondria", "cell", "enzyme", "saliva", "cobalt", "isotope", "brain", "cerebellum", "escape velocity", "brass", "alloy", "gold", "mercury", "scattering", "sky blue", "nitrogen", "chemistry", "physics", "biology"],
  "Computer Awareness": ["cpu", "ram", "rom", "ssd", "gb", "mb", "kb", "https", "http", "ftp", "smtp", "protocol", "port", "shortcut", "delete", "windows", "volatile", "memory", "computer", "software", "hardware", "internet", "browser", "operating system", "binary"],
  "English Language": ["synonym", "antonym", "idiom", "passive", "active", "voice", "grammar", "one word", "polyglot", "abundant", "break the ice", "tense", "noun", "verb", "adjective", "preposition", "narration"],
  "Hindi Grammar": ["समास", "संधि", "विलोम", "पर्यायवाची", "मुहावरा", "कमल", "विद्यालय", "आकाश", "यथाशक्ति", "अव्ययीभाव", "दीर्घ", "अलंकार", "रस", "छंद", "तत्सम", "तद्भव", "व्याकरण", "sandhi", "samas", "vilom", "paryayvachi"],
  "Current Affairs & Static GK": ["isro", "sriharikota", "science day", "icj", "hague", "un", "headquarters", "book", "author", "discovery of india", "bharat ratna", "award", "dance", "kuchipudi", "national aquatic", "dolphin", "anthem", "tagore"]
};

function detectSubject(text) {
  const lower = String(text || "").toLowerCase();
  // Pure arithmetic expression check
  if (/^[\d\s+\-*/().^]+$/.test(lower.trim()) && /[\d]/.test(lower) && /[+\-*/^]/.test(lower)) {
    return "Mathematics";
  }
  if (/^\s*\d+(\s*,\s*\d+){2,}(\s*,\s*\?)?\s*$/.test(lower)) {
    return "Reasoning";
  }
  let bestSubj = "General Knowledge";
  let bestScore = 0;
  for (const [subj, keywords] of Object.entries(SUBJECT_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) score += kw.length > 5 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestSubj = subj;
    }
  }
  return bestSubj;
}

function detectLanguageStyle(text) {
  if (/[\u0900-\u097F]/.test(text)) return "Hindi";
  if (/\b(kya|hai|kaise|kitna|kitne|kaun|kaha|kab|ki|ke|ka|hota|btao|batao|samjhao)\b/i.test(text)) {
    return "Bilingual";
  }
  return "Bilingual";
}

// Safe arithmetic evaluator (shunting-yard — NO eval()!)
function safeEvalMath(expr) {
  const cleaned = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").trim();
  if (!/^[\d\s+\-*/().^]+$/.test(cleaned)) return null;
  const tokens = cleaned.match(/(\d+(?:\.\d+)?|[+\-*/()^])/g);
  if (!tokens || tokens.length > 40) return null;

  const prec = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
  const rightAssoc = { "^": true };
  const output = [];
  const ops = [];

  for (const t of tokens) {
    if (/^\d/.test(t)) {
      output.push(parseFloat(t));
    } else if (t === "(") {
      ops.push(t);
    } else if (t === ")") {
      while (ops.length && ops[ops.length - 1] !== "(") output.push(ops.pop());
      if (!ops.length) return null;
      ops.pop();
    } else if (prec[t]) {
      while (
        ops.length &&
        prec[ops[ops.length - 1]] &&
        (prec[ops[ops.length - 1]] > prec[t] || (prec[ops[ops.length - 1]] === prec[t] && !rightAssoc[t]))
      ) {
        output.push(ops.pop());
      }
      ops.push(t);
    }
  }
  while (ops.length) {
    const op = ops.pop();
    if (op === "(") return null;
    output.push(op);
  }

  const stack = [];
  for (const tok of output) {
    if (typeof tok === "number") {
      stack.push(tok);
    } else {
      if (stack.length < 2) return null;
      const b = stack.pop();
      const a = stack.pop();
      let r;
      if (tok === "+") r = a + b;
      else if (tok === "-") r = a - b;
      else if (tok === "*") r = a * b;
      else if (tok === "/") {
        if (b === 0) return { error: "Division by zero is undefined (0 se bhaag nahi de sakte)." };
        r = a / b;
      } else if (tok === "^") r = Math.pow(a, b);
      if (!Number.isFinite(r)) return null;
      stack.push(r);
    }
  }
  if (stack.length !== 1) return null;
  return { value: Math.round(stack[0] * 10000) / 10000, expr: cleaned };
}

function trySolveMathWordProblem(text) {
  const q = String(text || "").trim();

  // Direct expression
  const direct = safeEvalMath(q);
  if (direct && !direct.error) {
    return {
      subject: "Mathematics",
      answer: String(direct.value),
      explanation: `Step-by-step calculation:\n${direct.expr} = ${direct.value}\n\nBODMAS rule follow kiya gaya: Brackets → Orders (^) → Divide/Multiply → Add/Subtract.`,
      tip: "Exam mein hamesha BODMAS order yaad rakho taaki silly calculation mistakes na hon."
    };
  }
  if (direct && direct.error) {
    return {
      subject: "Mathematics",
      answer: "Undefined",
      explanation: direct.error,
      tip: "Kisi bhi number ko 0 se divide karna math mein undefined hota hai."
    };
  }

  // Percentage: "25% of 480" OR "480 ka 25%"
  let m = q.match(/(\d+(?:\.\d+)?)\s*%\s*(?:of|ka)\s*(\d+(?:\.\d+)?)/i);
  if (m) {
    const pct = parseFloat(m[1]), base = parseFloat(m[2]);
    const ans = Math.round(((pct * base) / 100) * 1000) / 1000;
    return {
      subject: "Mathematics",
      answer: String(ans),
      explanation: `Formula: (Percentage / 100) × Base\n= (${pct} / 100) × ${base}\n= ${ans}`,
      tip: "Shortcut: 25% = 1/4, 20% = 1/5, 12.5% = 1/8, 33.33% = 1/3 yaad rakhne se calculation 3× fast ho jati hai!"
    };
  }
  m = q.match(/(\d+(?:\.\d+)?)\s*(?:ka|of)\s*(\d+(?:\.\d+)?)\s*%/i);
  if (m) {
    const base = parseFloat(m[1]), pct = parseFloat(m[2]);
    const ans = Math.round(((pct * base) / 100) * 1000) / 1000;
    return {
      subject: "Mathematics",
      answer: String(ans),
      explanation: `${base} ka ${pct}% = (${pct} / 100) × ${base} = ${ans}`,
      tip: "Trick: A% of B hamesha B% of A ke barabar hota hai!"
    };
  }

  // Speed = Distance / Time: "180 km in 3 hours"
  m = q.match(/(\d+(?:\.\d+)?)\s*(?:km|कीमी|किमी).*?(\d+(?:\.\d+)?)\s*(?:hour|hr|hrs|घंटे|घंटा)/i);
  if (m) {
    const d = parseFloat(m[1]), t = parseFloat(m[2]);
    if (t > 0) {
      const s = Math.round((d / t) * 100) / 100;
      return {
        subject: "Mathematics",
        answer: `${s} km/h (${Math.round(s * (5 / 18) * 100) / 100} m/s)`,
        explanation: `Speed = Distance ÷ Time\n= ${d} ÷ ${t} = ${s} km/h\nm/s mein badalne ke liye × (5/18) karein.`,
        tip: "km/h → m/s: × 5/18 | m/s → km/h: × 18/5 (SSC & RRB mein har saal aata hai!)."
      };
    }
  }

  // Simple Interest
  m = q.match(/(\d+(?:\.\d+)?)\s*(?:rs|₹|rupee|rupees)?.*?(\d+(?:\.\d+)?)\s*%.*?(\d+(?:\.\d+)?)\s*(?:year|yr|years|sal|varsh|वर्ष)/i);
  if (m && /interest|si|ब्याज|byaj/i.test(q)) {
    const P = parseFloat(m[1]), R = parseFloat(m[2]), T = parseFloat(m[3]);
    const si = Math.round(((P * R * T) / 100) * 100) / 100;
    return {
      subject: "Mathematics",
      answer: `SI = ₹${si} (Total Amount = ₹${P + si})`,
      explanation: `Formula: SI = (P × R × T) / 100\n= (${P} × ${R} × ${T}) / 100 = ₹${si}\nAmount (मिश्रधन) = P + SI = ₹${P + si}`,
      tip: "CI − SI for 2 years = P × (R/100)²."
    };
  }

  // Average of comma-separated numbers
  if (/average|ausat|औसत/i.test(q)) {
    const nums = (q.match(/\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length >= 2 && nums.length <= 20) {
      const sum = nums.reduce((a, b) => a + b, 0);
      const avg = Math.round((sum / nums.length) * 1000) / 1000;
      return {
        subject: "Mathematics",
        answer: String(avg),
        explanation: `Sum = ${nums.join(" + ")} = ${sum}\nCount = ${nums.length}\nAverage = ${sum} ÷ ${nums.length} = ${avg}`,
        tip: "Agar numbers समान अंतर (AP) mein hon, to Average = (First + Last) ÷ 2."
      };
    }
  }

  // Number series detection
  const seriesNums = q.match(/\d+(?:\.\d+)?/g);
  if (seriesNums && seriesNums.length >= 4 && (/\?/.test(q) || /series|next|missing|shreni|अगली/i.test(q))) {
    const a = seriesNums.map(Number);
    const diffs = [];
    for (let i = 1; i < a.length; i++) diffs.push(a[i] - a[i - 1]);
    if (diffs.every((d) => d === diffs[0])) {
      const next = a[a.length - 1] + diffs[0];
      return {
        subject: "Reasoning",
        answer: String(next),
        explanation: `Constant difference pattern: har term mein +${diffs[0]} add ho raha hai.\nNext = ${a[a.length - 1]} + ${diffs[0]} = ${next}`,
        tip: "Number series mein sabse pehle consecutive differences nikalo!"
      };
    }
    const diffs2 = [];
    for (let i = 1; i < diffs.length; i++) diffs2.push(diffs[i] - diffs[i - 1]);
    if (diffs2.length >= 2 && diffs2.every((d) => d === diffs2[0])) {
      const nextDiff = diffs[diffs.length - 1] + diffs2[0];
      const next = a[a.length - 1] + nextDiff;
      return {
        subject: "Reasoning",
        answer: String(next),
        explanation: `Double-difference pattern detected!\n1st diffs: ${diffs.join(", ")}\n2nd diff constant: +${diffs2[0]}\nNext diff = ${nextDiff}\nNext term = ${a[a.length - 1]} + ${nextDiff} = ${next}`,
        tip: "Jab 1st difference alag ho, hamesha 2nd difference check karo (SSC/RRB favorite pattern!)."
      };
    }
    // Geometric ratio check
    const ratios = [];
    let allNonZero = true;
    for (let i = 1; i < a.length; i++) {
      if (a[i - 1] === 0) { allNonZero = false; break; }
      ratios.push(a[i] / a[i - 1]);
    }
    if (allNonZero && ratios.every((r) => Math.abs(r - ratios[0]) < 1e-6)) {
      const next = Math.round(a[a.length - 1] * ratios[0] * 100) / 100;
      return {
        subject: "Reasoning",
        answer: String(next),
        explanation: `Geometric series: har term ×${ratios[0]} ho raha hai.\nNext = ${a[a.length - 1]} × ${ratios[0]} = ${next}`,
        tip: "Agar numbers tezi se badh rahe hon to × ratio ya squares/cubes check karo."
      };
    }
  }

  return null;
}

function solveDoubtFromBank(query, dbRows) {
  const detectedSubject = detectSubject(query);
  const direct = trySolveMathWordProblem(query);
  if (direct) {
    return {
      source: "Smart AI Solver",
      detectedSubject: direct.subject,
      answer: direct.answer,
      explanation: direct.explanation,
      tip: direct.tip,
      related: []
    };
  }

  // Normalize query + expand Hinglish aliases
  let expanded = String(query || "").toLowerCase();
  for (const [k, v] of Object.entries(HINGLISH_ALIASES)) {
    if (expanded.includes(k)) expanded += ` ${v}`;
  }
  const stopWords = new Set(["what", "which", "who", "when", "where", "how", "is", "are", "the", "of", "in", "to", "a", "an", "for", "on", "and", "or", "kya", "hai", "hain", "ka", "ki", "ke", "ko", "se", "me", "mein", "kaun", "kab", "kaha", "kitna", "kaise", "batao", "btao", "tell", "me", "explain", "answer", "question"]);
  const tokens = Array.from(new Set(
    expanded
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter((t) => t.length >= 2 && !stopWords.has(t))
  ));

  const scored = dbRows.map((row) => {
    const hay = `${row.q_en} ${row.q_hi} ${row.exp_en} ${row.exp_hi} ${row.opts_en} ${row.opts_hi} ${row.subject}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) {
        score += row.q_en.toLowerCase().includes(tok) || row.q_hi.toLowerCase().includes(tok) ? 4 : 2;
      }
    }
    if (row.subject === detectedSubject) score += 1.5;
    return { row, score };
  }).filter((x) => x.score >= 4).sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    const best = scored[0].row;
    const optsEn = JSON.parse(best.opts_en);
    const optsHi = JSON.parse(best.opts_hi);
    const ansEn = optsEn[best.answer];
    const ansHi = optsHi[best.answer];
    const answerText = ansHi && ansHi !== ansEn ? `${ansHi} (${ansEn})` : ansEn;
    const related = scored.slice(1, 4).map((x) => {
      const rOpts = JSON.parse(x.row.opts_en);
      return {
        subject: x.row.subject,
        question: x.row.q_hi + "\n" + x.row.q_en,
        answer: rOpts[x.row.answer],
        explanation: x.row.exp_hi
      };
    });
    return {
      source: "Abhyas Smart Bank",
      detectedSubject: best.subject,
      answer: answerText,
      explanation: `${best.exp_hi}\n\n${best.exp_en}`,
      tip: `Exam Relevance: ${best.exam_tags || "Competitive Exams"} • Difficulty: ${best.difficulty}`,
      matchedQuestion: `${best.q_hi}\n${best.q_en}`,
      related
    };
  }

  return {
    source: "Abhyas Guidance Engine",
    detectedSubject,
    answer: "Exact match offline bank mein nahi mila — par topic detect ho gaya!",
    explanation:
      `Detected Subject: **${detectedSubject}**.\n` +
      `Live AI answer ke liye server ki .env file mein GEMINI_API_KEY (free tier available) add kar dein — phir duniya ka koi bhi doubt step-by-step solve hoga!\n\n` +
      `Abhi ke liye aap: \n• Math calculation seedhe likh sakte hain (e.g. "480 ka 25%", "SI on 5000 at 8% for 3 years", "180 km in 3 hours")\n• Series puch sakte hain (e.g. "2, 6, 12, 20, 30, ?")\n• GK/Science/Polity/History/Computer ke sawal keyword ke saath puch sakte hain (e.g. "Article 21", "SI unit current", "Basic Structure", "CRR").`,
    tip: `"${detectedSubject}" par mock test ya Study Notes generate karke is topic ko strong kar sakte hain.`,
    related: []
  };
}

// ==================== CURATED VVI STUDY NOTES ====================
const SUBJECT_NOTES = {
  "Indian Polity": {
    en: {
      title: "Indian Polity – High-Yield VVI Revision Notes",
      keyPoints: [
        "Fundamental Rights (Part III, Articles 12–35): Equality (14–18), Freedom (19–22), Exploitation (23–24), Religion (25–28), Culture/Education (29–30), Constitutional Remedies (Art. 32 – Heart & Soul).",
        "DPSP (Part IV, Articles 36–51): Borrowed from Ireland; non-justiciable guiding principles for welfare state.",
        "Basic Structure Doctrine: Established in Kesavananda Bharati v. State of Kerala (1973, 13-judge bench).",
        "Emergency Articles: Art. 352 (National), Art. 356 (President's Rule), Art. 360 (Financial – never declared).",
        "Key Amendments: 42nd (Mini Constitution, 1976), 52nd (Anti-Defection, 10th Schedule, 1985), 61st (Voting age 21→18, 1988), 73rd (Panchayati Raj, 11th Schedule), 74th (Municipalities, 12th Schedule).",
        "Minimum Ages: Panchayat (21), Lok Sabha (25), Rajya Sabha (30), President/Governor (35). Finance Commission: Art. 280."
      ]
    },
    hi: {
      title: "भारतीय राजव्यवस्था (Indian Polity) – VVI रिवीजन नोट्स",
      keyPoints: [
        "मौलिक अधिकार (भाग III, अनुच्छेद 12–35): समानता (14–18), स्वतंत्रता (19–22), शोषण विरुद्ध (23–24), धर्म (25–28), संस्कृति व शिक्षा (29–30), संवैधानिक उपचार (अनु. 32 – संविधान की आत्मा)।",
        "राज्य के नीति निदेशक तत्व (भाग IV, अनुच्छेद 36–51): आयरलैंड से लिए गए; न्यायालय में प्रवर्तनीय नहीं।",
        "मूल ढाँचे का सिद्धांत (Basic Structure): केशवानंद भारती मामला (1973) में स्थापित।",
        "आपातकाल अनुच्छेद: 352 (राष्ट्रीय), 356 (राष्ट्रपति शासन), 360 (वित्तीय – अभी तक नहीं लगा)।",
        "महत्वपूर्ण संशोधन: 42वाँ (लघु संविधान), 52वाँ (दलबदल/10वीं अनुसूची), 61वाँ (मतदान आयु 21→18), 73वाँ (पंचायती राज/11वीं अनुसूची), 74वाँ (नगर पालिका/12वीं अनुसूची)।",
        "न्यूनतम आयु: पंचायत (21), लोकसभा (25), राज्यसभा (30), राष्ट्रपति/राज्यपाल (35)। वित्त आयोग: अनुच्छेद 280।"
      ]
    }
  },
  "Mathematics": {
    en: {
      title: "Quantitative Aptitude – Must-Know VVI Formulas",
      keyPoints: [
        "Percentage Fractions: 25% = 1/4, 20% = 1/5, 12.5% = 1/8, 16.67% = 1/6, 33.33% = 1/3. Price ↑ r% → Consumption ↓ = [r/(100+r)] × 100%.",
        "Profit & Loss: Profit% = (SP−CP)/CP × 100. Discount is always calculated on Marked Price (MP).",
        "Simple & Compound Interest: SI = (P×R×T)/100. For 2 yrs, CI − SI = P × (R/100)².",
        "Time & Work: If A takes a days and B takes b days, together = (a×b)/(a+b) days.",
        "Speed, Distance & Time: km/h → m/s multiply by 5/18; m/s → km/h multiply by 18/5.",
        "Algebra Quick Identity: If x + 1/x = n, then x² + 1/x² = n² − 2, and x³ + 1/x³ = n³ − 3n."
      ]
    },
    hi: {
      title: "गणित (Mathematics) – सबसे महत्वपूर्ण VVI सूत्र",
      keyPoints: [
        "प्रतिशत भिन्न: 25% = 1/4, 20% = 1/5, 12.5% = 1/8, 33.33% = 1/3। मूल्य r% बढ़े तो खपत कमी% = [r/(100+r)] × 100।",
        "लाभ और हानि: लाभ% = (विक्रय−क्रय)/क्रय × 100। छूट हमेशा अंकित मूल्य (MP) पर दी जाती है।",
        "ब्याज: SI = (P×R×T)/100। 2 वर्षों के लिए CI − SI = P × (R/100)²।",
        "कार्य और समय: A=a दिन, B=b दिन → मिलकर = (a×b)/(a+b) दिन।",
        "चाल-दूरी-समय: km/h को m/s में बदलने के लिए × 5/18, और m/s को km/h में × 18/5।",
        "बीजगणित शॉर्टकट: यदि x + 1/x = n, तो x² + 1/x² = n² − 2 और x³ + 1/x³ = n³ − 3n।"
      ]
    }
  },
  "General Science": {
    en: {
      title: "General Science – High-Frequency Exam Cheat Sheet",
      keyPoints: [
        "Key SI Units: Current = Ampere, Potential = Volt, Resistance = Ohm, Power = Watt, Force = Newton, Pressure = Pascal, Work/Energy = Joule.",
        "Vitamins & Deficiency: A → Night Blindness, B1 → Beriberi, C → Scurvy, D → Rickets (sunlight synthesis).",
        "Human Body: Powerhouse of cell = Mitochondria; Insulin regulates blood sugar (Pancreas); O− is Universal Donor; Cerebellum controls balance.",
        "Chemistry Essentials: Pure water pH = 7; Baking Soda = NaHCO3; Gold = Au, Silver = Ag, Liquid metal = Mercury (Hg); Brass = Cu + Zn, Bronze = Cu + Sn.",
        "Physics Shortcuts: Ohm's Law V = IR; Myopia → Concave lens, Hypermetropia → Convex lens; Sky blue → Rayleigh Scattering; Earth Escape Velocity = 11.2 km/s."
      ]
    },
    hi: {
      title: "सामान्य विज्ञान – VVI परीक्षा रिवीजन शीट",
      keyPoints: [
        "प्रमुख SI मात्रक: धारा = एम्पियर, विभवांतर = वोल्ट, प्रतिरोध = ओम, शक्ति = वाट, बल = न्यूटन, दाब = पास्कल, कार्य/ऊर्जा = जूल।",
        "विटामिन और कमी: A → रतौंधी, B1 → बेरी-बेरी, C → स्कर्वी, D → रिकेट्स (धूप से बनता है)।",
        "मानव शरीर: पावरहाउस = माइटोकॉन्ड्रिया; इंसुलिन शुगर नियंत्रित करता है; O− सर्वदाता; सेरेबेलम संतुलन नियंत्रित करता है।",
        "रसायन: शुद्ध जल pH = 7; बेकिंग सोडा = NaHCO3; सोना = Au; द्रव धातु = पारा (Hg); पीतल = Cu + Zn, काँसा = Cu + Sn।",
        "भौतिकी: ओम नियम V = IR; निकट दृष्टि दोष → अवतल लेंस; नीला आकाश → प्रकीर्णन; पलायन वेग = 11.2 किमी/से।"
      ]
    }
  }
};

const { ALL_SUBJECT_NOTES } = require("./subject_notes");

function generateStudyNotes({ exam, subject, topic, language, dbRows }) {
  const cleanSubj = subject && subject !== "Mixed Mock" ? subject : "General Knowledge";
  const matchedNote = ALL_SUBJECT_NOTES[cleanSubj] || ALL_SUBJECT_NOTES["General Knowledge"];
  const topicRaw = String(topic || "").trim();
  const topicClean = topicRaw.toLowerCase();

  // Pull relevant VVI Q&A flashcards straight from SQLite
  let pool = subject && subject !== "Mixed Mock"
    ? dbRows.filter((r) => r.subject === subject)
    : dbRows;
  if (topicClean) {
    const topicWords = topicClean.split(/\s+/).filter((w) => w.length >= 2);
    const allMatch = dbRows.filter((r) => {
      const hay = `${r.q_en} ${r.q_hi} ${r.exp_en} ${r.exp_hi} ${r.subject}`.toLowerCase();
      return topicWords.some((w) => hay.includes(w));
    });
    const subjMatch = allMatch.filter((r) => subject === "Mixed Mock" || r.subject === subject);
    if (subjMatch.length > 0) pool = subjMatch;
    else if (allMatch.length > 0) pool = allMatch;
  }

  const formatBilingualAnswer = (hiOpt, enOpt) => {
    const h = String(hiOpt || "").trim();
    const e = String(enOpt || "").trim();
    if (!h) return e;
    if (!e) return h;
    const hLow = h.toLowerCase();
    const eLow = e.toLowerCase();
    if (hLow === eLow || hLow.includes(`(${eLow})`) || hLow.includes(eLow)) return h;
    if (eLow.includes(hLow)) return e;
    return `${h} / ${e}`;
  };

  const flashcards = pool.slice(0, 12).map((r) => {
    let oEn = [], oHi = [];
    try { oEn = JSON.parse(r.opts_en); } catch {}
    try { oHi = JSON.parse(r.opts_hi); } catch {}
    return {
      subject: r.subject,
      difficulty: r.difficulty,
      question: language === "Hindi" ? r.q_hi : language === "English" ? r.q_en : `${r.q_hi}\n${r.q_en}`,
      answer: language === "Hindi" ? (oHi[r.answer] || oEn[r.answer]) : language === "English" ? oEn[r.answer] : formatBilingualAnswer(oHi[r.answer], oEn[r.answer]),
      explanation: language === "Hindi" ? r.exp_hi : language === "English" ? r.exp_en : `${r.exp_hi}\n${r.exp_en}`
    };
  });

  const pack = language === "English" ? matchedNote.en : matchedNote.hi;
  const title = `${pack.title}${topicRaw ? ` — ${topicRaw}` : ""} (${exam})`;

  const pairs = matchedNote.hi.keyPoints.map((h, i) => {
    const e = matchedNote.en.keyPoints[i] || "";
    const text = language === "English" ? e : language === "Hindi" ? h : `${h}\n${e}`;
    return { text, searchHay: `${h} ${e}`.toLowerCase() };
  });

  // If user typed a specific topic, move matching key points to the very top (works across Hindi/English/Hinglish!)
  if (topicClean) {
    const words = topicClean.split(/\s+/).filter((w) => w.length >= 2);
    pairs.sort((a, b) => {
      const sa = words.reduce((acc, w) => acc + (a.searchHay.includes(w) ? 1 : 0), 0);
      const sb = words.reduce((acc, w) => acc + (b.searchHay.includes(w) ? 1 : 0), 0);
      return sb - sa;
    });
  }
  const keyPoints = pairs.map((p) => p.text);

  return {
    source: "Verified VVI Notes",
    title,
    exam,
    subject: cleanSubj,
    topic: topicRaw,
    language,
    generatedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    keyPoints,
    flashcards
  };
}

module.exports = {
  detectSubject,
  detectLanguageStyle,
  solveDoubtFromBank,
  generateStudyNotes
};

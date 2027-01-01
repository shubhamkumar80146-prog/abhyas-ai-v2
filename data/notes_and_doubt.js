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

// Clean common screenshot watermarks & split out MCQ options if present
function cleanOcrText(raw) {
  let s = String(raw || "").replace(/\u00a0/g, " ").replace(/[\r\n]+/g, " ").trim();
  s = s.replace(/\b(reasoning\s*questions?|only[_\s-]*reasoning|top\s*\d+\s*reasoning|always\s*asked|follow\s*for\s*more)\b/gi, " ");
  s = s.replace(/[:：]{2}/g, "::").replace(/[—–]/g, "-").replace(/×/g, "*").replace(/÷/g, "/");
  return s.replace(/\s+/g, " ").trim();
}

function extractMcqOptions(text) {
  const opts = [];
  const re = /(?:^|\s)[(\[]?([a-dA-D])[)\].:]\s*(-?\d+(?:\.\d+)?)/g;
  let m;
  while ((m = re.exec(text)) !== null) opts.push(Number(m[2]));
  return opts;
}

function squareDigitsConcat(n) {
  const s = String(Math.abs(Math.trunc(n)));
  return Number(s.split("").map((d) => String(Number(d) * Number(d))).join(""));
}

function cubeDigitsConcat(n) {
  const s = String(Math.abs(Math.trunc(n)));
  return Number(s.split("").map((d) => String(Math.pow(Number(d), 3))).join(""));
}

function sumDigits(n) {
  return String(Math.abs(Math.trunc(n))).split("").reduce((a, d) => a + Number(d), 0);
}

function prodDigits(n) {
  return String(Math.abs(Math.trunc(n))).split("").reduce((a, d) => a * Number(d), 1);
}

function reverseNum(n) {
  return Number(String(Math.abs(Math.trunc(n))).split("").reverse().join(""));
}

function trySolveNumberAnalogy(rawText) {
  const cleaned = cleanOcrText(rawText);
  // Matches: 24 : 416 :: 42 : ?  |  24:416::42: 27  |  24 - 416 42 : ?  |  24: 416: 42: 7
  const m =
    cleaned.match(/(\d+)\s*[:;\-]\s*(\d+)\s*[:;]\s*[:;=]\s*(\d+)\s*[:;\-]?\s*(?:\?|27|7|2)?(?:\s|$|[a-dA-D][)\].])/i) ||
    cleaned.match(/(\d+)\s*[:;\-]\s*(\d+)\s+as\s+(\d+)\s*[:;\-]?\s*\??/i) ||
    cleaned.match(/(\d+)\s*[:;\-]\s*(\d+)\s*[:;\-]\s*(\d+)\s*[:;\-]\s*(?:\?|27|7|2)\b/i) ||
    cleaned.match(/(\d+)\s*[:;\-]\s*(\d+)\s+(\d+)\s*[:;\-]?\s*\?/i);
  if (!m) return null;
  const A = Number(m[1]), B = Number(m[2]), C = Number(m[3]);
  const mcqOpts = extractMcqOptions(cleaned);

  const candidates = [];
  const push = (val, rule, expl) => {
    if (!Number.isFinite(val) || !Number.isInteger(val) || val < 0) return;
    candidates.push({ val, rule, expl });
  };

  // 1. Digit-wise square concatenation: 24 -> 2^2=4, 4^2=16 -> 416 ; 42 -> 164
  if (A >= 10 && squareDigitsConcat(A) === B) {
    const ans = squareDigitsConcat(C);
    const exA = String(A).split("").map((d) => `${d}²=${d * d}`).join(", ");
    const exC = String(C).split("").map((d) => `${d}²=${d * d}`).join(", ");
    push(ans, "Square of each digit concatenated",
      `${A} → (${exA}) → ${B}\nUsi tarah ${C} → (${exC}) → ${ans}`);
  }
  // 2. Digit-wise reversed square concatenation
  if (A >= 10 && squareDigitsConcat(reverseNum(A)) === B) {
    const ans = squareDigitsConcat(reverseNum(C));
    push(ans, "Reverse digits then square & join",
      `${A} reversed = ${reverseNum(A)} → squares join = ${B}\n${C} reversed = ${reverseNum(C)} → squares join = ${ans}`);
  }
  // 3. Digit-wise cube concatenation
  if (A >= 10 && cubeDigitsConcat(A) === B) {
    const ans = cubeDigitsConcat(C);
    push(ans, "Cube of each digit concatenated",
      `${A} → cubes joined = ${B}\n${C} → cubes joined = ${ans}`);
  }
  // 4. Square ± constant: n² + k
  if (B - A * A >= -50 && B - A * A <= 50 && Math.abs(B - A * A) !== 0) {
    const k = B - A * A;
    push(C * C + k, `n² ${k > 0 ? "+" : "−"} ${Math.abs(k)}`,
      `${A}² ${k > 0 ? "+" : "−"} ${Math.abs(k)} = ${B}\n${C}² ${k > 0 ? "+" : "−"} ${Math.abs(k)} = ${C * C + k}`);
  } else if (A * A === B) {
    push(C * C, "n²", `${A}² = ${B}\n${C}² = ${C * C}`);
  }
  // 5. n² ± n
  if (A * A + A === B) push(C * C + C, "n² + n", `${A}×(${A}+1) = ${B}\n${C}×(${C}+1) = ${C * C + C}`);
  if (A * A - A === B) push(C * C - C, "n² − n", `${A}×(${A}-1) = ${B}\n${C}×(${C}-1) = ${C * C - C}`);
  // 6. Cube ± constant
  if (Math.abs(B - A * A * A) <= 30) {
    const k = B - A * A * A;
    push(C * C * C + k, `n³ ${k === 0 ? "" : (k > 0 ? `+ ${k}` : `− ${Math.abs(k)}`)}`,
      `${A}³ ${k === 0 ? "" : (k > 0 ? `+ ${k}` : `− ${Math.abs(k)}`)} = ${B}\n${C}³ ${k === 0 ? "" : (k > 0 ? `+ ${k}` : `− ${Math.abs(k)}`)} = ${C * C * C + k}`);
  }
  // 7. Multiplication / linear: n × k ± m
  if (A > 0 && B % A === 0) {
    const r = B / A;
    push(C * r, `× ${r}`, `${A} × ${r} = ${B}\n${C} × ${r} = ${C * r}`);
  }
  for (let k = 2; k <= 12; k++) {
    const diff = B - A * k;
    if (diff !== 0 && Math.abs(diff) <= 15) {
      push(C * k + diff, `n × ${k} ${diff > 0 ? "+" : "−"} ${Math.abs(diff)}`,
        `${A} × ${k} ${diff > 0 ? "+" : "−"} ${Math.abs(diff)} = ${B}\n${C} × ${k} ${diff > 0 ? "+" : "−"} ${Math.abs(diff)} = ${C * k + diff}`);
    }
  }
  // 8. (Sum of digits)² / × k
  const sdA = sumDigits(A), sdC = sumDigits(C);
  if (sdA > 0 && sdA * sdA === B) push(sdC * sdC, "(Sum of digits)²", `(${sdA})² = ${B}\n(${sdC})² = ${sdC * sdC}`);
  if (sdA > 0 && B % sdA === 0 && B / sdA >= 2 && B / sdA <= 20) {
    const f = B / sdA;
    push(sdC * f, `(Sum of digits) × ${f}`, `${sdA} × ${f} = ${B}\n${sdC} × ${f} = ${sdC * f}`);
  }
  // 9. Product of digits
  const pdA = prodDigits(A), pdC = prodDigits(C);
  if (pdA > 0 && pdA === B) push(pdC, "Product of digits", `Product of digits of ${A} = ${B}\nProduct of digits of ${C} = ${pdC}`);
  if (pdA > 0 && pdA * pdA === B) push(pdC * pdC, "(Product of digits)²", `(${pdA})² = ${B}\n(${pdC})² = ${pdC * pdC}`);
  // 10. Reverse difference
  if (A >= 10 && B === A + Math.abs(A - reverseNum(A))) {
    push(C + Math.abs(C - reverseNum(C)), "n + |n − reverse(n)|", `${A} + ${Math.abs(A - reverseNum(A))} = ${B}`);
  }
  if (A >= 10 && reverseNum(A) === B) {
    push(reverseNum(C), "Reversed digits", `reverse(${A}) = ${B}\nreverse(${C}) = ${reverseNum(C)}`);
  }
  // 11. Constant difference fallback
  const d = B - A;
  if (candidates.length === 0) {
    push(C + d, d >= 0 ? `+ ${d}` : `− ${Math.abs(d)}`, `${A} ${d >= 0 ? "+" : "−"} ${Math.abs(d)} = ${B}\n${C} ${d >= 0 ? "+" : "−"} ${Math.abs(d)} = ${C + d}`);
  }

  if (candidates.length === 0) return null;
  // Prefer a candidate that matches one of the extracted MCQ options!
  let chosen = candidates[0];
  if (mcqOpts.length >= 2) {
    const optMatch = candidates.find((c) => mcqOpts.includes(c.val));
    if (optMatch) chosen = optMatch;
  }
  const optNote = mcqOpts.includes(chosen.val) ? ` (matches option ${chosen.val})` : "";
  return {
    subject: "Reasoning",
    answer: `${chosen.val}${optNote}`,
    explanation: `Analogy Pattern (${chosen.rule}):\nQuestion: ${A} : ${B} :: ${C} : ?\n\n${chosen.expl}\n\nAnswer = ${chosen.val}`,
    tip: "Number analogy mein hamesha digit-square/cube join, n²±k, n³±k, n×k±m aur digit sum/product check karein!"
  };
}

function trySolveMatrixGrid(rawText) {
  let cleaned = cleanOcrText(rawText);
  const hasGridMarkers = /[\|\[\]\{\}]|\?|missing|grid|matrix/i.test(cleaned);
  if (!hasGridMarkers) return null;
  // Normalize OCR-glitched pipe characters between digits (e.g., "12] 8", "6|713", "9} 12")
  cleaned = cleaned.replace(/[\[\]\{\}]/g, "|");
  // Ignore common header digits like "Top 5 Reasoning"
  cleaned = cleaned.replace(/\btop\s*\d+\b/gi, " ");
  const numsRaw = cleaned.match(/-?\d+/g) || [];
  let nums = numsRaw.map(Number);

  // If OCR fused a pipe into '1' (e.g., '7|3' -> '713' yielding 7 numbers instead of 8), try splitting 3-digit tokens with middle '1'
  if (nums.length === 7) {
    const fixed = [];
    let splitUsed = false;
    for (const s of numsRaw) {
      if (!splitUsed && /^\d1\d$/.test(s)) {
        fixed.push(Number(s[0]), Number(s[2]));
        splitUsed = true;
      } else {
        fixed.push(Number(s));
      }
    }
    if (fixed.length === 8) nums = fixed;
  }
  if (nums.length !== 8) return null;
  const [a1, a2, a3, b1, b2, b3, c1, c2] = nums;

  // Test column-wise rules (Row1, Row2 -> Row3)
  const rules = [
    { name: "r1² − r2²", fn: (x, y) => x * x - y * y },
    { name: "r1² + r2²", fn: (x, y) => x * x + y * y },
    { name: "r2² − r1²", fn: (x, y) => y * y - x * x },
    { name: "r1 × r2", fn: (x, y) => x * y },
    { name: "(r1 × r2) + r1", fn: (x, y) => x * y + x },
    { name: "(r1 × r2) + r2", fn: (x, y) => x * y + y },
    { name: "(r1 × r2) − r1", fn: (x, y) => x * y - x },
    { name: "r1 + r2", fn: (x, y) => x + y },
    { name: "(r1 + r2) × 2", fn: (x, y) => (x + y) * 2 },
    { name: "r1³ − r2³", fn: (x, y) => x * x * x - y * y * y },
    { name: "r1³ + r2", fn: (x, y) => x * x * x + y }
  ];
  for (const r of rules) {
    if (r.fn(a1, b1) === c1 && r.fn(a2, b2) === c2) {
      const ans = r.fn(a3, b3);
      return {
        subject: "Reasoning",
        answer: String(ans),
        explanation: `3×3 Missing Number Grid (Column rule: ${r.name}):\n• Col 1: (${a1}, ${b1}) → ${c1}\n• Col 2: (${a2}, ${b2}) → ${c2}\n• Col 3: (${a3}, ${b3}) → ${ans}`,
        tip: "Matrix puzzles mein column-wise aur row-wise squares (a²±b²), products (a×b±c) aur sums sabse zyada SSC/RRB mein aate hain!"
      };
    }
  }
  // Test (r1 × r2) + k constant column rule
  const k1 = c1 - a1 * b1;
  const k2 = c2 - a2 * b2;
  if (k1 === k2 && Math.abs(k1) <= 50) {
    const ans = a3 * b3 + k1;
    return {
      subject: "Reasoning",
      answer: String(ans),
      explanation: `3×3 Grid Pattern (r1 × r2 ${k1 >= 0 ? "+" : "−"} ${Math.abs(k1)}):\n• Col 1: ${a1}×${b1} ${k1 >= 0 ? "+" : "−"} ${Math.abs(k1)} = ${c1}\n• Col 2: ${a2}×${b2} ${k1 >= 0 ? "+" : "−"} ${Math.abs(k1)} = ${c2}\n• Col 3: ${a3}×${b3} ${k1 >= 0 ? "+" : "−"} ${Math.abs(k1)} = ${ans}`,
      tip: "Jab do chhote numbers se bada teesra number bane, to multiply ya square/cube rule try karein."
    };
  }
  return null;
}

function trySolveMathWordProblem(text) {
  const q = cleanOcrText(text);

  // Analogy check (e.g. "24 : 416 :: 42 : ? a) 164 b) 192 c) 240 d) 416")
  const analogy = trySolveNumberAnalogy(q);
  if (analogy) return analogy;

  // 3x3 Missing Number Matrix check (e.g. "9 12 8 | 6 7 3 | 45 95 ?")
  const grid = trySolveMatrixGrid(q);
  if (grid) return grid;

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
    // Multiplicative recurrence: a[i] = a[i-1] * r + c
    for (const r of [2, 3]) {
      const cs = [];
      for (let i = 1; i < a.length; i++) cs.push(a[i] - a[i - 1] * r);
      if (cs.every((c) => c === cs[0])) {
        const next = a[a.length - 1] * r + cs[0];
        return {
          subject: "Reasoning",
          answer: String(next),
          explanation: `Pattern: previous × ${r} ${cs[0] >= 0 ? "+" : "−"} ${Math.abs(cs[0])}\nNext = ${a[a.length - 1]} × ${r} ${cs[0] >= 0 ? "+" : "−"} ${Math.abs(cs[0])} = ${next}`,
          tip: "Double ya triple growth wale series mein ×2±c ya ×3±c turant check karo."
        };
      }
    }
    // Square difference pattern: diffs are 1, 4, 9, 16... or n^2
    if (diffs.every((d) => d > 0 && Number.isInteger(Math.sqrt(d)))) {
      const roots = diffs.map((d) => Math.sqrt(d));
      const rDiff = roots.length >= 2 ? roots[1] - roots[0] : 0;
      if (rDiff > 0 && roots.every((rv, idx) => idx === 0 || rv - roots[idx - 1] === rDiff)) {
        const nextRoot = roots[roots.length - 1] + rDiff;
        const next = a[a.length - 1] + nextRoot * nextRoot;
        return {
          subject: "Reasoning",
          answer: String(next),
          explanation: `Square-difference pattern: diffs are ${diffs.join(", ")} (${roots.map((x) => `${x}²`).join(", ")}).\nNext diff = ${nextRoot}² = ${nextRoot * nextRoot}\nNext = ${a[a.length - 1]} + ${nextRoot * nextRoot} = ${next}`,
          tip: "1, 4, 9, 16, 25, 36 ka difference SSC/RRB mein bahut common hai!"
        };
      }
    }
  }

  return null;
}

function solveDoubtFromBank(query, dbRows) {
  const cleanedQuery = cleanOcrText(query);
  const detectedSubject = detectSubject(cleanedQuery);
  const direct = trySolveMathWordProblem(cleanedQuery);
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
  let expanded = cleanedQuery.toLowerCase();
  for (const [k, v] of Object.entries(HINGLISH_ALIASES)) {
    if (expanded.includes(k)) expanded += ` ${v}`;
  }
  const stopWords = new Set([
    "what", "which", "who", "when", "where", "how", "is", "are", "the", "of", "in", "to", "a", "an", "for", "on", "and", "or", "by", "from", "with", "that", "this", "was", "were", "will", "not", "be",
    "kya", "hai", "hain", "ka", "ki", "ke", "ko", "se", "me", "mein", "kaun", "kab", "kaha", "kitna", "kaise", "batao", "btao", "tell", "explain", "answer", "question", "questions",
    "reasoning", "math", "maths", "top", "only", "types", "always", "asked", "follow", "like", "share", "subscribe", "option", "options", "correct", "find", "select", "choose", "missing", "number", "numbers", "value", "related", "given",
    "abhyas", "camera", "upload", "photo", "scan", "notes", "history", "home", "clear", "remove", "solve", "doubt", "type"
  ]);
  const tokens = Array.from(new Set(
    expanded
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter((t) => t.length >= 2 && !stopWords.has(t))
  ));

  const scored = dbRows.map((row) => {
    const qHay = `${row.q_en} ${row.q_hi}`.toLowerCase();
    const fullHay = `${qHay} ${row.exp_en} ${row.exp_hi} ${row.opts_en} ${row.opts_hi}`.toLowerCase();
    let score = 0;
    let qMatches = 0;
    let fullMatches = 0;
    let strongSingle = false;
    for (const tok of tokens) {
      if (qHay.includes(tok)) {
        score += tok.length >= 6 ? 5 : 4;
        qMatches += 1;
        fullMatches += 1;
        if (tok.length >= 8 && !/^\d+$/.test(tok)) strongSingle = true;
      } else if (fullHay.includes(tok)) {
        score += 2;
        fullMatches += 1;
      }
    }
    if (row.subject === detectedSubject && qMatches > 0) score += 1.5;
    const isGenuine = (qMatches >= 2 && score >= 8) || (qMatches >= 1 && fullMatches >= 2 && score >= 8.5) || (strongSingle && score >= 6.5) || (tokens.length === 1 && qMatches === 1 && tokens[0].length >= 7);
    return { row, score, isGenuine };
  }).filter((x) => x.isGenuine).sort((a, b) => b.score - a.score);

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
    answer: "Exact match offline bank mein nahi mila — par aap niche se seedhe format mein solve kar sakte hain!",
    explanation:
      `Detected Subject: **${detectedSubject}**.\n` +
      `Abhyas Smart Solver yeh formats turant step-by-step solve karta hai:\n` +
      `• **Number Analogy**: \`24 : 416 :: 42 : ?\`\n` +
      `• **3×3 Missing Grid**: \`9 12 8 | 6 7 3 | 45 95 ?\`\n` +
      `• **Number Series**: \`2, 6, 12, 20, 30, ?\`\n` +
      `• **Math**: \`480 ka 25%\`, \`SI on 5000 at 8% for 3 years\`, \`180 km in 3 hours\`, \`(12+8)*5\`\n` +
      `• **GK / Polity / Science / History / Computer**: keyword likhein (e.g. \`Article 21\`, \`Basic Structure\`, \`SI unit current\`, \`CRR\`).`,
    tip: `Photo se agar text poora nahi padha gaya to Rotate (↺/↻) dabayein ya question text box mein edit karke Solve dabayein.`,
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

function generateStudyNotes({ exam, subject, topic, language, questionCount, excludeHashes, dbRows }) {
  const cleanSubj = subject && subject !== "Mixed Mock" ? subject : "General Knowledge";
  const matchedNote = ALL_SUBJECT_NOTES[cleanSubj] || ALL_SUBJECT_NOTES["General Knowledge"];
  const topicRaw = String(topic || "").trim();
  const topicClean = topicRaw.toLowerCase();
  const targetCount = Math.min(30, Math.max(5, parseInt(questionCount, 10) || 10));
  const seenSet = new Set(Array.isArray(excludeHashes) ? excludeHashes : []);
  const examLow = String(exam || "").toLowerCase();

  // STRICT subject pool matching (never silently swap subjects!)
  let pool = subject && subject !== "Mixed Mock"
    ? dbRows.filter((r) => r.subject === subject)
    : dbRows;
  if (topicClean) {
    const topicWords = topicClean.split(/\s+/).filter((w) => w.length >= 2);
    const subjMatch = pool.filter((r) => {
      const hay = `${r.q_en} ${r.q_hi} ${r.exp_en} ${r.exp_hi}`.toLowerCase();
      return topicWords.some((w) => hay.includes(w));
    });
    if (subjMatch.length > 0) pool = subjMatch;
  }

  // Prioritize unseen questions first, then matching exam tags, with random shuffle inside buckets
  const shuffleLocal = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const matchesExam = (r) => examLow && String(r.exam_tags || "").toLowerCase().includes(examLow);
  const unseenExam = shuffleLocal(pool.filter((r) => !seenSet.has(r.hash) && matchesExam(r)));
  const unseenOther = shuffleLocal(pool.filter((r) => !seenSet.has(r.hash) && !matchesExam(r)));
  const seenExam = shuffleLocal(pool.filter((r) => seenSet.has(r.hash) && matchesExam(r)));
  const seenOther = shuffleLocal(pool.filter((r) => seenSet.has(r.hash) && !matchesExam(r)));

  const orderedPool = [];
  const addedHashes = new Set();
  for (const r of [...unseenExam, ...unseenOther, ...seenExam, ...seenOther]) {
    if (orderedPool.length >= targetCount) break;
    if (r.hash && addedHashes.has(r.hash)) continue;
    if (r.hash) addedHashes.add(r.hash);
    orderedPool.push(r);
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

  const flashcards = orderedPool.map((r) => {
    let oEn = [], oHi = [];
    try { oEn = JSON.parse(r.opts_en); } catch {}
    try { oHi = JSON.parse(r.opts_hi); } catch {}
    return {
      hash: r.hash || null,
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
    questionCount: flashcards.length,
    totalInPool: pool.length,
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

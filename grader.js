// B1 GRADER ENGINE — Chấm điểm Viết & Nói cho trang Thi thử & Ôn tập
// Công cụ mã nguồn mở sử dụng:
// 1. LanguageTool Public API (https://github.com/languagetool-org/languagetool) + bộ kiểm tra offline dự phòng
// 2. Web Speech API (SpeechRecognition) + MediaRecorder API
// 3. Tùy chọn: Google Gemini API (BYOK - Bring Your Own Key)

(function (global) {
  "use strict";

  const GEMINI_KEY_STORAGE = "b1_gemini_api_key";

  // ==================== 1. TIỆN ÍCH CƠ BẢN ====================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function countWords(text) {
    const trimmed = String(text || "").trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function tokenizeWords(text) {
    return (String(text || "").toLowerCase().match(/[a-z0-9']+/g) || [])
      .map(w => w.replace(/^'+|'+$/g, ""))
      .filter(Boolean);
  }

  function normalizeWord(w) {
    return String(w || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  function levenshtein(a, b) {
    a = String(a || "");
    b = String(b || "");
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  }

  function roundQuarter(val) {
    return Math.round(val * 4) / 4;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function getGeminiKey() {
    try {
      return localStorage.getItem(GEMINI_KEY_STORAGE) || "";
    } catch (_) {
      return "";
    }
  }

  function setGeminiKey(key) {
    try {
      const k = String(key || "").trim();
      if (k) localStorage.setItem(GEMINI_KEY_STORAGE, k);
      else localStorage.removeItem(GEMINI_KEY_STORAGE);
    } catch (_) {
      // Bỏ qua nếu trình duyệt chặn storage
    }
  }

  // ==================== 2. KIỂM TRA NGỮ PHÁP & CHÍNH TẢ ====================
  const COMMON_TYPOS = {
    teh: "the",
    recieve: "receive",
    beleive: "believe",
    freind: "friend",
    becuase: "because",
    beacuse: "because",
    wich: "which",
    whith: "with",
    writting: "writing",
    studing: "studying",
    swiming: "swimming",
    runing: "running",
    stoped: "stopped",
    planed: "planned",
    happend: "happened",
    diferent: "different",
    diffrent: "different",
    importent: "important",
    intresting: "interesting",
    beautifull: "beautiful",
    wonderfull: "wonderful",
    usefull: "useful",
    helth: "health",
    helthy: "healthy",
    exersice: "exercise",
    exercize: "exercise",
    enviroment: "environment",
    goverment: "government",
    tommorow: "tomorrow",
    tomorow: "tomorrow",
    alot: "a lot",
    definately: "definitely",
    seperate: "separate",
    occured: "occurred",
    untill: "until",
    thier: "their",
    peaple: "people",
    peopel: "people",
    langauge: "language",
    englsh: "English",
    vietnamse: "Vietnamese"
  };

  function offlineGrammarCheck(text) {
    const src = String(text || "");
    const matches = [];
    if (!src.trim()) return { source: "offline", matches };

    const addMatch = (offset, length, message, shortMessage, category, replacements) => {
      if (offset < 0 || length <= 0 || offset + length > src.length) return;
      matches.push({
        offset,
        length,
        message,
        shortMessage: shortMessage || "Lỗi ngữ pháp / chính tả",
        category: category || "GRAMMAR",
        replacements: replacements || [],
        badText: src.slice(offset, offset + length)
      });
    };

    // 1. Chữ "i" đứng một mình không viết hoa
    let m;
    const loneIRe = /(^|[^A-Za-z0-9'])i([^A-Za-z0-9']|$)/g;
    while ((m = loneIRe.exec(src)) !== null) {
      const idx = m.index + m[1].length;
      addMatch(idx, 1, 'Đại từ "I" phải luôn viết hoa.', 'Viết hoa "I"', "TYPOS", ["I"]);
    }

    // 2. Đầu đoạn hoặc sau dấu chấm/hỏi/than không viết hoa
    const capStartRe = /(^|[.!?]\s+)([a-z])/g;
    while ((m = capStartRe.exec(src)) !== null) {
      const idx = m.index + m[1].length;
      addMatch(
        idx,
        1,
        "Chữ cái đầu câu cần viết hoa.",
        "Viết hoa đầu câu",
        "CASING",
        [m[2].toUpperCase()]
      );
    }

    // 3. Lặp từ liên tiếp (ví dụ: "the the", "is is")
    const repeatRe = /\b([A-Za-z]+)\s+\1\b/gi;
    while ((m = repeatRe.exec(src)) !== null) {
      addMatch(
        m.index,
        m[0].length,
        `Lặp từ "${m[1]}" hai lần liên tiếp.`,
        "Lặp từ",
        "DUPLICATION",
        [m[1]]
      );
    }

    // 4. Lỗi mạo từ a / an cơ bản
    const aVowelRe = /\b(a)\s+([aeiou][a-z]{1,})\b/gi;
    while ((m = aVowelRe.exec(src)) !== null) {
      const word = m[2].toLowerCase();
      // Ngoại lệ đọc như phụ âm /j/ hoặc /w/: university, uniform, useful, European, one
      if (/^(uni|use|eu|one)/.test(word)) continue;
      const fixed = (m[1] === "A" ? "An " : "an ") + m[2];
      addMatch(
        m.index,
        m[0].length,
        `Trước nguyên âm "${m[2]}" nên dùng "an" thay vì "${m[1]}".`,
        'Dùng "an"',
        "GRAMMAR",
        [fixed]
      );
    }

    const anConsonantRe = /\b(an)\s+([bcdfghjklmnpqrstvwxyz][a-z]{1,})\b/gi;
    while ((m = anConsonantRe.exec(src)) !== null) {
      const word = m[2].toLowerCase();
      // Ngoại lệ âm h câm: hour, honest, honor
      if (/^(hour|honest|honor|honour)/.test(word)) continue;
      const fixed = (m[1] === "An" ? "A " : "a ") + m[2];
      addMatch(
        m.index,
        m[0].length,
        `Trước phụ âm "${m[2]}" nên dùng "a" thay vì "${m[1]}".`,
        'Dùng "a"',
        "GRAMMAR",
        [fixed]
      );
    }

    // 5. Lỗi chia động từ phổ biến bậc B1
    const svRules = [
      { re: /\bI\s+(is|are|has)\b/g, msg: 'Chủ ngữ "I" đi với "am" hoặc "have".', rep: s => s.replace(/\bis\b/, "am").replace(/\bare\b/, "am").replace(/\bhas\b/, "have") },
      { re: /\b(he|she|it)\s+(are|were|have)\b/gi, msg: 'Chủ ngữ ngôi 3 số ít cần dùng "is / was / has".', rep: s => s.replace(/\bare\b/i, "is").replace(/\bwere\b/i, "was").replace(/\bhave\b/i, "has") },
      { re: /\b(they|we|you)\s+(is|was|has)\b/gi, msg: 'Chủ ngữ số nhiều / "you" đi với "are / were / have".', rep: s => s.replace(/\bis\b/i, "are").replace(/\bwas\b/i, "were").replace(/\bhas\b/i, "have") },
      { re: /\b(does|did|do)\s+not\s+([a-z]+?(?:s|es|ed))\b/gi, msg: "Sau trợ động từ do/does/did + not phải dùng động từ nguyên thể.", rep: () => null },
      { re: /\b(can|should|must|will|would|could)\s+to\s+([a-z]+)\b/gi, msg: "Sau động từ khuyết thiếu (can/should/will/must...) không dùng 'to'.", rep: s => s.replace(/\s+to\s+/i, " ") },
      { re: /\bthere\s+is\s+(many|several|lots of|a lot of|two|three|four|five)\b/gi, msg: 'Với danh từ số nhiều nên dùng "There are".', rep: s => s.replace(/there\s+is/i, "There are") }
    ];
    for (const rule of svRules) {
      while ((m = rule.re.exec(src)) !== null) {
        if (rule.re.source.includes("does|did|do")) {
          const verb = m[2].toLowerCase();
          if (["need", "used", "feed", "bleed", "speed", "guess", "less", "bless", "dress", "press", "pass", "miss", "kiss", "cross"].includes(verb)) {
            continue;
          }
        }
        const suggestion = rule.rep(m[0]);
        addMatch(m.index, m[0].length, rule.msg, "Lỗi chia động từ", "GRAMMAR", suggestion ? [suggestion] : []);
      }
    }

    // 6. Kiểm tra từ viết sai phổ biến
    const wordRe = /\b([A-Za-z]+)\b/g;
    while ((m = wordRe.exec(src)) !== null) {
      const low = m[1].toLowerCase();
      if (COMMON_TYPOS[low]) {
        addMatch(
          m.index,
          m[0].length,
          `Có thể sai chính tả "${m[0]}". Gợi ý: "${COMMON_TYPOS[low]}".`,
          "Chính tả",
          "TYPOS",
          [COMMON_TYPOS[low]]
        );
      }
    }

    // 7. Thiếu dấu kết câu ở cuối bài nếu viết từ 5 từ trở lên
    const trimmedRight = src.replace(/\s+$/, "");
    if (countWords(trimmedRight) >= 5 && !/[.!?]$/.test(trimmedRight)) {
      const lastSpace = Math.max(0, trimmedRight.length - 1);
      addMatch(lastSpace, 1, "Cuối câu/cuối bài nên có dấu chấm (.) hoặc chấm hỏi (?).", "Thiếu dấu kết câu", "PUNCTUATION", [trimmedRight[lastSpace] + "."]);
    }

    matches.sort((a, b) => a.offset - b.offset);
    return { source: "offline", matches };
  }

  async function checkGrammar(text, accent = "us") {
    const clean = String(text || "");
    if (!clean.trim()) return { source: "offline", matches: [] };

    if (typeof fetch !== "function") {
      return offlineGrammarCheck(clean);
    }

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;

    try {
      const params = new URLSearchParams();
      params.append("text", clean);
      params.append("language", accent === "gb" ? "en-GB" : "en-US");

      const res = await fetch("https://api.languagetool.org/v2/check", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
        signal: controller ? controller.signal : undefined
      });
      if (timer) clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);

      const data = await res.json();
      const matches = (data.matches || []).map(m => ({
        offset: m.offset,
        length: m.length,
        message: m.message,
        shortMessage: m.shortMessage || (m.rule && m.rule.description) || "Gợi ý sửa",
        category: (m.rule && m.rule.category && m.rule.category.id) || "GRAMMAR",
        replacements: (m.replacements || []).slice(0, 4).map(r => r.value),
        badText: clean.slice(m.offset, m.offset + m.length)
      }));
      return { source: "languagetool", matches };
    } catch (_) {
      if (timer) clearTimeout(timer);
      return offlineGrammarCheck(clean);
    }
  }

  function highlightErrorsHtml(text, matches) {
    const src = String(text || "");
    if (!src) return "<i>(Chưa có nội dung)</i>";
    const sorted = [...(matches || [])]
      .filter(m => typeof m.offset === "number" && m.length > 0 && m.offset + m.length <= src.length)
      .sort((a, b) => a.offset - b.offset);

    let html = "";
    let cursor = 0;
    for (const m of sorted) {
      if (m.offset < cursor) continue; // Bỏ qua lỗi chồng lấn
      html += escapeHtml(src.slice(cursor, m.offset));
      const repText = m.replacements && m.replacements.length ? ` -> Gợi ý: ${m.replacements.join(", ")}` : "";
      const tip = escapeHtml(`${m.message}${repText}`);
      html += `<mark class="lt-err" title="${tip}">${escapeHtml(src.slice(m.offset, m.offset + m.length))}</mark>`;
      cursor = m.offset + m.length;
    }
    html += escapeHtml(src.slice(cursor));
    return html.replace(/\n/g, "<br>");
  }

  // ==================== 3. CHẤM WRITING PART 2 (EMAIL - 5 ĐIỂM) ====================
  function matchPhraseInText(textLower, textWords, phrase) {
    const cleanPhrase = String(phrase || "").toLowerCase().trim();
    if (!cleanPhrase) return false;
    if (textLower.includes(cleanPhrase)) return true;
    const pWords = tokenizeWords(cleanPhrase).filter(w => w.length >= 3);
    if (!pWords.length) return false;
    let hits = 0;
    for (const pw of pWords) {
      if (textWords.some(tw => tw === pw || tw.startsWith(pw) || pw.startsWith(tw) || levenshtein(tw, pw) <= 1)) {
        hits++;
      }
    }
    return hits / pWords.length >= 0.6;
  }

  async function gradeWritingPart2(text, test, accent = "us") {
    const src = String(text || "").trim();
    const wc = countWords(src);
    const minW = (test && test.minWords) || 80;
    if (wc === 0) {
      return {
        score: 0,
        maxScore: 5,
        wordCount: 0,
        grammarResult: { source: "offline", matches: [] },
        matchedKeywords: [],
        missingKeywords: [...(test.keywords || [])],
        criteria: [
          { name: "Hoàn thành ý & Từ khóa", score: 0, max: 1.5, note: "Chưa viết nội dung" },
          { name: `Độ dài (≥ ${minW}–90 từ)`, score: 0, max: 1.0, note: "0 từ" },
          { name: "Ngữ pháp & Chính tả", score: 0, max: 1.5, note: "Chưa có bài làm" },
          { name: "Văn phong & Bố cục thư", score: 0, max: 1.0, note: "Thiếu lời chào / kết thư" }
        ],
        suggestions: [`Hãy viết đủ lời chào (Dear ...), trả lời các ý trong đề và lời kết thư (Best wishes, ...) từ ${minW}–90 từ trở lên.`]
      };
    }

    const grammarResult = await checkGrammar(src, accent);
    const lower = src.toLowerCase();
    const words = tokenizeWords(src);

    // 1. Hoàn thành yêu cầu & Từ khóa (1.5đ)
    const keywords = test.keywords || [];
    const matchedKeywords = [];
    const missingKeywords = [];
    keywords.forEach(kw => {
      if (matchPhraseInText(lower, words, kw)) matchedKeywords.push(kw);
      else missingKeywords.push(kw);
    });
    const kwRatio = keywords.length ? matchedKeywords.length / keywords.length : 1;
    const hasGreeting = /\b(dear|hi|hello)\b/i.test(src);
    const hasClosing = /\b(best wishes|best regards|kind regards|regards|sincerely|yours|love|write back|see you|look forward)\b/i.test(src);
    const taskScore = roundQuarter(clamp((kwRatio * 1.1) + (hasGreeting ? 0.2 : 0) + (hasClosing ? 0.2 : 0), 0, 1.5));

    // 2. Độ dài chuẩn 80–90+ từ (1.0đ)
    let lenScore = 0.25;
    let lenNote = `${wc} từ`;
    if (wc >= minW && wc <= 145) {
      lenScore = 1.0;
      lenNote = `${wc} từ (Đạt chuẩn ≥ ${minW} từ)`;
    } else if ((wc >= 65 && wc < minW) || (wc > 145 && wc <= 175)) {
      lenScore = 0.75;
      lenNote = `${wc} từ (Hơi ${wc < minW ? "ngắn" : "dài"} nhẹ)`;
    } else if ((wc >= 45 && wc < 65) || wc > 175) {
      lenScore = 0.5;
      lenNote = `${wc} từ (${wc < 65 ? "Thiếu từ" : "Quá dài"})`;
    } else {
      lenScore = 0.25;
      lenNote = `${wc} từ (Quá ngắn)`;
    }

    // 3. Ngữ pháp & Chính tả (1.5đ)
    const errCount = grammarResult.matches.length;
    const errDensity = errCount / Math.max(wc, 1);
    let gramScore = 1.5;
    if (errCount === 0) gramScore = 1.5;
    else if (errCount <= 2 && errDensity <= 0.06) gramScore = 1.25;
    else if (errCount <= 4 && errDensity <= 0.12) gramScore = 1.0;
    else if (errDensity <= 0.2) gramScore = 0.75;
    else gramScore = 0.5;
    if (wc < 10) gramScore = Math.min(gramScore, 0.5);

    // 4. Văn phong & Liên kết (1.0đ)
    const sentences = src.split(/[.!?]+/).filter(s => countWords(s) >= 2).length;
    const uniqueWords = new Set(words).size;
    const ttr = words.length ? uniqueWords / words.length : 0;
    const isFormalPrompt = /formal/i.test(test.type || "") && !/informal/i.test(test.type || "");
    const hasFormalTone = /\b(dear (mr|mrs|ms|sir|madam|professor|teacher)|could you|would you|sincerely|regards|thank you)\b/i.test(src);
    const hasInformalTone = /\b(hi|hello|dear|how are you|best wishes|love|write back)\b/i.test(src);
    let styleScore = 0;
    if (sentences >= 3) styleScore += 0.4;
    else if (sentences >= 2) styleScore += 0.25;
    if (ttr >= 0.55) styleScore += 0.3;
    else if (ttr >= 0.4) styleScore += 0.15;
    if ((isFormalPrompt && hasFormalTone) || (!isFormalPrompt && hasInformalTone)) styleScore += 0.3;
    else styleScore += 0.15;
    styleScore = roundQuarter(clamp(styleScore, 0, 1.0));

    const total = roundQuarter(clamp(taskScore + lenScore + gramScore + styleScore, 0, 5));

    const suggestions = [];
    if (!hasGreeting) suggestions.push("Nên mở đầu thư bằng 'Dear ...,' hoặc 'Hi ...,'.");
    if (!hasClosing) suggestions.push("Nên kết thư bằng 'Best wishes,' / 'Best regards,' và ký tên.");
    if (missingKeywords.length) suggestions.push(`Cần bổ sung ý liên quan đến: ${missingKeywords.join(", ")}.`);
    if (wc < minW) suggestions.push(`Bài hiện có ${wc} từ, cần viết thêm khoảng ${minW - wc} từ để đạt mốc 80–90+ từ.`);
    if (wc > 160) suggestions.push(`Bài hơi dài (${wc} từ), nên viết gọn trong khoảng 85–130 từ để tránh mất thời gian.`);
    if (errCount > 0) suggestions.push(`Phát hiện ${errCount} lỗi ngữ pháp/chính tả, xem gạch đỏ để sửa.`);

    return {
      score: total,
      maxScore: 5,
      wordCount: wc,
      grammarResult,
      matchedKeywords,
      missingKeywords,
      criteria: [
        { name: "Hoàn thành ý & Từ khóa", score: taskScore, max: 1.5, note: `${matchedKeywords.length}/${keywords.length} từ khóa` },
        { name: `Độ dài (≥ ${minW}–90 từ)`, score: lenScore, max: 1.0, note: lenNote },
        { name: "Ngữ pháp & Chính tả", score: gramScore, max: 1.5, note: `${errCount} lỗi (${grammarResult.source === "languagetool" ? "LanguageTool" : "Offline"})` },
        { name: "Văn phong & Liên kết", score: styleScore, max: 1.0, note: `${sentences} câu · TTR ${(ttr * 100).toFixed(0)}%` }
      ],
      suggestions: suggestions.length ? suggestions : ["Email rất tốt! Đủ ý, đúng độ dài và ít lỗi."]
    };
  }

  // ==================== 4. CHẤM WRITING PART 3 (ĐOẠN VĂN - 15 ĐIỂM) ====================
  const B1_CONNECTORS = [
    "firstly", "secondly", "thirdly", "first of all", "finally",
    "in conclusion", "to sum up", "for example", "for instance",
    "however", "moreover", "in addition", "besides", "therefore",
    "because", "although", "also", "so", "furthermore", "on the other hand"
  ];

  function extractEnglishVocabList(vocabArr) {
    return (vocabArr || []).map(v => String(v).split(":")[0].trim()).filter(Boolean);
  }

  async function gradeWritingPart3(text, test, accent = "us") {
    const src = String(text || "").trim();
    const wc = countWords(src);
    const vocabList = extractEnglishVocabList(test.vocab);
    const minW = (test && test.minWords) || 180;
    const rangeLabel = (test && test.id === "w_p3_t1") ? "150–200 từ" : `≥ ${minW} từ`;

    if (wc === 0) {
      return {
        score: 0,
        maxScore: 15,
        wordCount: 0,
        paragraphCount: 0,
        grammarResult: { source: "offline", matches: [] },
        matchedVocab: [],
        missingVocab: vocabList,
        connectorsFound: [],
        lexicalDiversity: 0,
        criteria: [
          { name: `Nội dung & Độ dài (${rangeLabel})`, score: 0, max: 3.5, note: "0 từ" },
          { name: "Mạch lạc & Từ nối", score: 0, max: 3.5, note: "Chưa có bài làm" },
          { name: "Từ vựng & Chủ đề", score: 0, max: 3.5, note: "0 cụm chủ đề" },
          { name: "Ngữ pháp & Chính tả", score: 0, max: 4.5, note: "Chưa có bài làm" }
        ],
        suggestions: [`Hãy viết 1 đoạn văn liền mạch dài ${rangeLabel} (không xuống dòng tách đoạn).`]
      };
    }

    const grammarResult = await checkGrammar(src, accent);
    const lower = src.toLowerCase();
    const words = tokenizeWords(src);
    const paragraphCount = src.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;

    // Từ vựng chủ đề khớp
    const matchedVocab = [];
    const missingVocab = [];
    vocabList.forEach(v => {
      if (matchPhraseInText(lower, words, v)) matchedVocab.push(v);
      else missingVocab.push(v);
    });

    // Từ nối B1
    const connectorsFound = B1_CONNECTORS.filter(c => new RegExp(`\\b${c.replace(/\s+/g, "\\s+")}\\b`, "i").test(lower));

    // Độ đa dạng từ vựng
    const uniqueCount = new Set(words).size;
    const lexicalDiversity = words.length ? uniqueCount / words.length : 0;
    const longWordsRatio = words.length ? words.filter(w => w.length >= 6).length / words.length : 0;
    const sentences = src.split(/[.!?]+/).filter(s => countWords(s) >= 3).length;

    // 1. Nội dung & Độ dài theo yêu cầu đề (3.5đ)
    let lenPts = 0.5;
    if (wc >= minW && wc <= minW + 100) lenPts = 2.5;
    else if ((wc >= Math.round(minW * 0.85) && wc < minW) || wc > minW + 100) lenPts = 2.0;
    else if (wc >= Math.round(minW * 0.65)) lenPts = 1.25;
    else if (wc >= 50) lenPts = 0.75;
    else lenPts = 0.25;

    // Bám chủ đề dựa trên từ nội dung trong prompt & sampleEasy
    const topicWords = Array.from(new Set(tokenizeWords((test.prompt || "") + " " + (test.title || "")).filter(w => w.length >= 4)));
    const topicHits = topicWords.filter(tw => words.includes(tw)).length;
    const topicPts = topicWords.length ? Math.min(1.0, (topicHits / Math.min(topicWords.length, 5)) * 1.0) : 0.75;
    const paraPenalty = paragraphCount > 1 ? 0.25 : 0;
    const contentScore = roundQuarter(clamp(lenPts + topicPts - paraPenalty, 0, 3.5));

    // 2. Mạch lạc & Từ nối (3.5đ)
    let cohScore = 0;
    if (connectorsFound.length >= 4) cohScore += 2.0;
    else if (connectorsFound.length >= 2) cohScore += 1.5;
    else if (connectorsFound.length === 1) cohScore += 0.75;
    if (sentences >= 6) cohScore += 1.5;
    else if (sentences >= 4) cohScore += 1.0;
    else if (sentences >= 2) cohScore += 0.5;
    cohScore = roundQuarter(clamp(cohScore, 0, 3.5));

    // 3. Từ vựng & Chủ đề (3.5đ)
    const vocabHitRatio = vocabList.length ? matchedVocab.length / vocabList.length : 0.5;
    let lexScore = vocabHitRatio * 1.75;
    if (lexicalDiversity >= 0.52) lexScore += 1.0;
    else if (lexicalDiversity >= 0.42) lexScore += 0.75;
    else lexScore += 0.4;
    if (longWordsRatio >= 0.25) lexScore += 0.75;
    else if (longWordsRatio >= 0.16) lexScore += 0.5;
    else lexScore += 0.25;
    if (wc < 40) lexScore = Math.min(lexScore, 1.25);
    lexScore = roundQuarter(clamp(lexScore, 0, 3.5));

    // 4. Ngữ pháp & Chính tả (4.5đ)
    const errCount = grammarResult.matches.length;
    const errDensity = errCount / Math.max(wc, 1);
    let gramScore = 4.5;
    if (errCount === 0) gramScore = 4.5;
    else if (errCount <= 2 && errDensity <= 0.025) gramScore = 4.0;
    else if (errCount <= 4 && errDensity <= 0.045) gramScore = 3.5;
    else if (errDensity <= 0.08) gramScore = 2.75;
    else if (errDensity <= 0.14) gramScore = 2.0;
    else gramScore = 1.25;
    if (wc < 30) gramScore = Math.min(gramScore, 1.5);
    if (sentences >= 3) gramScore = Math.max(gramScore, 0.5);

    const total = roundQuarter(clamp(contentScore + cohScore + lexScore + gramScore, 0, 15));

    const suggestions = [];
    if (wc < minW) suggestions.push(`Đoạn văn mới có ${wc} từ, nên viết thêm ${minW - wc} từ để đạt chuẩn ${rangeLabel}.`);
    if (paragraphCount > 1) suggestions.push(`Bạn đang chia thành ${paragraphCount} đoạn. Lưu ý bài thi yêu cầu viết liền 1 đoạn văn duy nhất.`);
    if (connectorsFound.length < 3) suggestions.push("Nên dùng thêm từ nối như Firstly, Secondly, Thirdly, For example, In conclusion để ăn điểm mạch lạc.");
    if (missingVocab.length) suggestions.push(`Gợi ý chèn thêm từ vựng ăn điểm: ${missingVocab.slice(0, 4).join(", ")}.`);
    if (errCount > 0) suggestions.push(`Có ${errCount} lỗi ngữ pháp/chính tả được đánh dấu gạch đỏ bên dưới.`);

    return {
      score: total,
      maxScore: 15,
      wordCount: wc,
      paragraphCount,
      grammarResult,
      matchedVocab,
      missingVocab,
      connectorsFound,
      lexicalDiversity,
      criteria: [
        { name: `Nội dung & Độ dài (${rangeLabel})`, score: contentScore, max: 3.5, note: `${wc} từ · ${paragraphCount} đoạn` },
        { name: "Mạch lạc & Từ nối", score: cohScore, max: 3.5, note: `${connectorsFound.length} từ nối · ${sentences} câu` },
        { name: "Từ vựng & Chủ đề", score: lexScore, max: 3.5, note: `${matchedVocab.length}/${vocabList.length} từ chủ đề` },
        { name: "Ngữ pháp & Chính tả", score: gramScore, max: 4.5, note: `${errCount} lỗi (${grammarResult.source === "languagetool" ? "LanguageTool" : "Offline"})` }
      ],
      suggestions: suggestions.length ? suggestions : ["Đoạn văn rất tốt! Đủ độ dài, mạch lạc và đúng cấu trúc B1."]
    };
  }

  // ==================== 5. BỘ GHI ÂM & NHẬN DIỆN GIỌNG NÓI ====================
  function isSpeechRecognitionSupported() {
    return typeof window !== "undefined" && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  class SpeakingRecorder {
    constructor(options = {}) {
      this.accent = options.accent || "us";
      this.onInterim = options.onInterim || (() => {});
      this.onFinal = options.onFinal || (() => {});
      this.onStatus = options.onStatus || (() => {});
      this.onError = options.onError || (() => {});
      this.onStop = options.onStop || (() => {});

      this.recognition = null;
      this.mediaRecorder = null;
      this.stream = null;
      this.chunks = [];
      this.isRecording = false;
      this.startTime = 0;
      this.finalText = "";
      this.interimText = "";
      this.confidences = [];
      this._stopping = false;
    }

    async start(initialText = "") {
      if (this.isRecording) return;
      this._stopping = false;
      this.finalText = String(initialText || "").trim();
      this.interimText = "";
      this.confidences = [];
      this.chunks = [];
      this.startTime = Date.now();
      this.isRecording = true;

      // 1. Khởi tạo MediaRecorder độc lập để phát lại giọng nói
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (typeof MediaRecorder !== "undefined") {
            this.mediaRecorder = new MediaRecorder(this.stream);
            this.mediaRecorder.ondataavailable = e => {
              if (e.data && e.data.size > 0) this.chunks.push(e.data);
            };
            this.mediaRecorder.start(250);
          }
        } catch (err) {
          this.onStatus("Không truy cập được micro ghi âm (" + (err.message || "permission denied") + ").");
        }
      }

      // 2. Khởi tạo Web Speech API SpeechRecognition
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        this.onStatus("Trình duyệt không hỗ trợ nhận diện giọng nói tự động. Bạn vẫn có thể thu âm hoặc gõ nội dung nói bên dưới.");
        if (!this.mediaRecorder) {
          this.isRecording = false;
          this.onError("Trình duyệt không hỗ trợ SpeechRecognition và không mở được micro.");
        }
        return;
      }

      const rec = new SR();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = this.accent === "gb" ? "en-GB" : "en-US";
      this.recognition = rec;

      rec.onresult = event => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const alt = res[0];
          if (res.isFinal) {
            const chunk = (alt.transcript || "").trim();
            if (chunk) {
              this.finalText = this.finalText ? `${this.finalText} ${chunk}` : chunk;
            }
            if (typeof alt.confidence === "number" && alt.confidence > 0) {
              this.confidences.push(alt.confidence);
            }
            this.onFinal(this.finalText, this.confidences);
          } else {
            interim += alt.transcript || "";
          }
        }
        this.interimText = interim;
        this.onInterim(this.finalText, interim);
      };

      rec.onerror = event => {
        if (event.error === "no-speech" || event.error === "aborted") return;
        this.onError("Lỗi nhận diện giọng nói: " + event.error);
      };

      rec.onend = () => {
        // Trên một số trình duyệt Chrome, continuous vẫn có thể tự ngắt sau ~60s im lặng
        if (this.isRecording && !this._stopping) {
          try {
            rec.start();
          } catch (_) {
            // Bỏ qua nếu không restart được
          }
        }
      };

      try {
        rec.start();
        this.onStatus("Đang nghe & ghi âm... Hãy nói rõ ràng bằng tiếng Anh.");
      } catch (err) {
        this.onError("Không khởi động được nhận diện giọng nói: " + err.message);
      }
    }

    stop() {
      return new Promise(resolve => {
        if (!this.isRecording) {
          return resolve({
            transcript: this.finalText,
            durationSec: 0,
            confidences: this.confidences,
            avgConfidence: null,
            audioUrl: null
          });
        }
        this._stopping = true;
        this.isRecording = false;
        const durationSec = Math.max(1, Math.round((Date.now() - this.startTime) / 1000));

        if (this.interimText && this.interimText.trim()) {
          const tail = this.interimText.trim();
          this.finalText = this.finalText ? `${this.finalText} ${tail}` : tail;
          this.interimText = "";
        }

        if (this.recognition) {
          try {
            this.recognition.onend = null;
            this.recognition.stop();
          } catch (_) {}
          this.recognition = null;
        }

        const finish = audioUrl => {
          if (this.stream) {
            this.stream.getTracks().forEach(t => t.stop());
            this.stream = null;
          }
          const avgConfidence = this.confidences.length
            ? this.confidences.reduce((a, b) => a + b, 0) / this.confidences.length
            : null;
          const payload = {
            transcript: this.finalText.trim(),
            durationSec,
            confidences: [...this.confidences],
            avgConfidence,
            audioUrl
          };
          this.onStop(payload);
          resolve(payload);
        };

        if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") {
          this.mediaRecorder.onstop = () => {
            let url = null;
            if (this.chunks.length) {
              const blob = new Blob(this.chunks, { type: this.mediaRecorder.mimeType || "audio/webm" });
              url = URL.createObjectURL(blob);
            }
            this.mediaRecorder = null;
            finish(url);
          };
          try {
            this.mediaRecorder.stop();
          } catch (_) {
            this.mediaRecorder = null;
            finish(null);
          }
        } else {
          this.mediaRecorder = null;
          finish(null);
        }
      });
    }
  }

  // ==================== 6. CHẤM SPEAKING (20 ĐIỂM: P1=6, P2=8, P3=6) ====================
  function countFillersAndRepeats(text) {
    const words = tokenizeWords(text);
    let fillers = 0;
    for (let i = 0; i < words.length; i++) {
      if (/^(um|uh|er|ah|hmm|umm|uhh)$/.test(words[i])) fillers++;
      if (i > 0 && words[i] === words[i - 1] && words[i].length > 1) fillers++;
    }
    return fillers;
  }

  function scoreSpeakingUnit(transcript, sampleAnswer, minWordsTarget, durationSec, confidences, usedMic, topicVocab = []) {
    const words = tokenizeWords(transcript);
    const wc = words.length;
    if (wc === 0) return { ratio: 0, wc: 0, kwRatio: 0, wpm: null, fillers: 0 };

    const sampleWords = Array.from(new Set(tokenizeWords(sampleAnswer).filter(w => w.length >= 4)));
    let kwHits = 0;
    sampleWords.forEach(sw => {
      if (words.some(w => w === sw || levenshtein(w, sw) <= 1)) kwHits++;
    });
    const lower = String(transcript || "").toLowerCase();
    let vocabBonus = 0;
    topicVocab.forEach(v => {
      if (matchPhraseInText(lower, words, v)) vocabBonus++;
    });

    const kwRatio = sampleWords.length
      ? Math.min(1, (kwHits + vocabBonus * 1.5) / Math.max(Math.min(sampleWords.length, 8), 1))
      : 0.7;

    const lenRatio = Math.min(1, wc / minWordsTarget);
    const wpm = durationSec > 0 ? Math.round((wc / durationSec) * 60) : null;
    const fillers = countFillersAndRepeats(transcript);

    // 4 thành phần: Nội dung (0.3), Độ dài/Trôi chảy (0.3), Độ rõ/Confidence (0.2), Đa dạng từ (0.2)
    let fluencyScore = lenRatio * 0.7;
    if (wpm !== null) {
      if (wpm >= 85 && wpm <= 165) fluencyScore += 0.3;
      else if (wpm >= 55 && wpm < 85) fluencyScore += 0.2;
      else fluencyScore += 0.1;
    } else {
      fluencyScore += lenRatio * 0.25;
    }
    fluencyScore = Math.max(0, fluencyScore - fillers * 0.05);

    let pronRatio = 0.6; // Mặc định tối đa 60% nếu chỉ gõ tay chưa thu âm
    if (usedMic) {
      if (confidences && confidences.length) {
        const avgC = confidences.reduce((a, b) => a + b, 0) / confidences.length;
        pronRatio = clamp(avgC, 0.35, 1);
      } else {
        pronRatio = 0.75; // Có ghi âm nhưng trình duyệt không trả confidence
      }
    }

    const ttr = wc ? new Set(words).size / wc : 0;
    const lexRatio = clamp((ttr * 0.7) + (lenRatio * 0.3), 0, 1);
    const contentRatio = clamp((lenRatio * 0.55) + (kwRatio * 0.45), 0, 1);

    const totalRatio = clamp(
      contentRatio * 0.30 +
      fluencyScore * 0.30 +
      pronRatio * 0.20 +
      lexRatio * 0.20,
      0,
      1
    );

    return { ratio: totalRatio, wc, kwRatio, wpm, fillers, pronRatio, contentRatio, fluencyScore, lexRatio };
  }

  async function gradeSpeakingTest(responses, test, writingP3Test = null, accent = "us") {
    const p1Resps = (test.part1 || []).map((_, idx) => (responses.p1 && responses.p1[idx]) || { transcript: "", durationSec: 0, confidences: [], usedMic: false });
    const p2Resp = responses.p2 || { transcript: "", durationSec: 0, confidences: [], usedMic: false };
    const p3Resps = (test.part3 || []).map((_, idx) => (responses.p3 && responses.p3[idx]) || { transcript: "", durationSec: 0, confidences: [], usedMic: false });

    const allItems = [...p1Resps, p2Resp, ...p3Resps];
    const spokenTexts = allItems.map(r => (r.transcript || "").trim()).filter(Boolean);
    const combinedText = spokenTexts.join("\n\n");

    const grammarResult = combinedText ? await checkGrammar(combinedText, accent) : { source: "offline", matches: [] };
    const totalWords = countWords(combinedText);
    const totalDurationSec = allItems.reduce((s, r) => s + (Number(r.durationSec) || 0), 0);
    const allConf = allItems.flatMap(r => r.confidences || []);
    const avgConfidence = allConf.length ? allConf.reduce((a, b) => a + b, 0) / allConf.length : null;
    const usedMicCount = allItems.filter(r => r.usedMic).length;
    const fillerCount = countFillersAndRepeats(combinedText);
    const avgWpm = totalDurationSec > 0 && totalWords > 0 ? Math.round((totalWords / totalDurationSec) * 60) : null;

    const topicVocab = writingP3Test ? extractEnglishVocabList(writingP3Test.vocab) : [];

    // Chấm Part 1 (6 điểm)
    const p1Units = (test.part1 || []).map((q, idx) => {
      const r = p1Resps[idx];
      return scoreSpeakingUnit(r.transcript, q.a, 10, r.durationSec, r.confidences, r.usedMic, []);
    });
    const p1Raw = p1Units.length ? (p1Units.reduce((s, u) => s + u.ratio, 0) / p1Units.length) * 6 : 0;

    // Chấm Part 2 (8 điểm)
    const p2Unit = scoreSpeakingUnit(
      p2Resp.transcript,
      (test.part2 && test.part2.sampleSpeech) || "",
      85,
      p2Resp.durationSec,
      p2Resp.confidences,
      p2Resp.usedMic,
      topicVocab
    );
    const p2Connectors = B1_CONNECTORS.filter(c => new RegExp(`\\b${c.replace(/\s+/g, "\\s+")}\\b`, "i").test((p2Resp.transcript || "").toLowerCase()));
    const p2ConnBonus = Math.min(0.6, p2Connectors.length * 0.15);
    const p2Raw = p2Unit.wc > 0 ? Math.min(8, p2Unit.ratio * 7.6 + p2ConnBonus) : 0;

    // Chấm Part 3 (6 điểm)
    const p3Units = (test.part3 || []).map((q, idx) => {
      const r = p3Resps[idx];
      const u = scoreSpeakingUnit(r.transcript, q.a, 18, r.durationSec, r.confidences, r.usedMic, []);
      const hasReason = /\b(because|for example|i think|in my opinion|so|therefore)\b/i.test(r.transcript || "");
      return { ...u, ratio: Math.min(1, u.ratio + (hasReason && u.wc >= 8 ? 0.08 : 0)) };
    });
    const p3Raw = p3Units.length ? (p3Units.reduce((s, u) => s + u.ratio, 0) / p3Units.length) * 6 : 0;

    // Trừ nhẹ theo mật độ lỗi ngữ pháp toàn bài nói
    const errDensity = totalWords > 0 ? grammarResult.matches.length / totalWords : 0;
    const gramFactor = totalWords === 0 ? 0 : (errDensity <= 0.04 ? 1 : (errDensity <= 0.1 ? 0.92 : 0.82));

    const part1Score = roundQuarter(clamp(p1Raw * gramFactor, 0, 6));
    const part2Score = roundQuarter(clamp(p2Raw * gramFactor, 0, 8));
    const part3Score = roundQuarter(clamp(p3Raw * gramFactor, 0, 6));
    const totalScore = roundQuarter(clamp(part1Score + part2Score + part3Score, 0, 20));

    // Phân bổ 4 tiêu chí B1 (mỗi tiêu chí tối đa 5.0đ -> tổng 20đ)
    const answeredCount = spokenTexts.length;
    const totalItemsCount = allItems.length;
    const contentCrit = roundQuarter(clamp((totalScore / 20) * 5, 0, 5));
    const fluencyCrit = roundQuarter(clamp(
      totalWords === 0 ? 0 : ((avgWpm ? (avgWpm >= 85 && avgWpm <= 165 ? 4.5 : 3.5) : 3.5) - fillerCount * 0.25) * (answeredCount / Math.max(totalItemsCount, 1)),
      0, 5
    ));
    const pronCrit = roundQuarter(clamp(
      totalWords === 0 ? 0 : (usedMicCount === 0 ? 3.0 : (avgConfidence ? avgConfidence * 5 : 3.75)) * (answeredCount / Math.max(totalItemsCount, 1)),
      0, 5
    ));
    const gramCrit = roundQuarter(clamp(
      totalWords === 0 ? 0 : (4.5 - Math.min(3, grammarResult.matches.length * 0.4)) * (answeredCount / Math.max(totalItemsCount, 1)),
      0, 5
    ));

    const suggestions = [];
    if (totalWords === 0) {
      suggestions.push("Bạn chưa thu âm hoặc nhập câu trả lời nói nào.");
    } else {
      if (usedMicCount === 0) suggestions.push("Lưu ý: Điểm Phát âm hiện đang ước lượng từ văn bản (giới hạn tối đa 60%) vì bạn chưa bật micro thu âm.");
      if (p1Resps.filter(r => countWords(r.transcript) > 0).length < (test.part1 || []).length) {
        suggestions.push(`Bạn mới trả lời ${p1Resps.filter(r => countWords(r.transcript) > 0).length}/${(test.part1 || []).length} câu ở Phần 1.`);
      }
      if (p2Unit.wc < 80) suggestions.push(`Phần 2 (Long Turn) nên nói khoảng 100–150 từ (~1.5–2 phút). Hiện tại mới có ${p2Unit.wc} từ.`);
      if (p2Connectors.length < 2) suggestions.push("Phần 2 nên thêm các từ nối (Firstly, Secondly, In conclusion) để bài nói mạch lạc hơn.");
      if (fillerCount >= 3) suggestions.push(`Phát hiện ${fillerCount} từ đệm/lặp từ (um, uh, lặp từ). Hãy nói chậm và dứt khoát hơn.`);
      if (avgWpm !== null && avgWpm < 75) suggestions.push(`Tốc độ nói hiện khoảng ${avgWpm} từ/phút, hơi chậm; mục tiêu B1 là 90–140 từ/phút.`);
      if (grammarResult.matches.length > 0) suggestions.push(`Có ${grammarResult.matches.length} lỗi ngữ pháp trong bản ghi âm, xem gợi ý sửa bên dưới.`);
    }

    return {
      score: totalScore,
      maxScore: 20,
      part1Score,
      part2Score,
      part3Score,
      totalWords,
      totalDurationSec,
      avgWpm,
      avgConfidence,
      usedMicCount,
      fillerCount,
      combinedText,
      grammarResult,
      p2Connectors,
      criteria: [
        { name: "Nội dung & Độ đầy đủ", score: contentCrit, max: 5, note: `${answeredCount}/${totalItemsCount} câu đã trả lời` },
        { name: "Độ trôi chảy & Tốc độ", score: fluencyCrit, max: 5, note: avgWpm ? `${avgWpm} từ/phút · ${fillerCount} từ đệm` : `${totalWords} từ` },
        { name: usedMicCount === 0 ? "Phát âm (Ước lượng văn bản)" : "Phát âm & Độ rõ tiếng", score: pronCrit, max: 5, note: usedMicCount === 0 ? "Chưa thu âm micro" : (avgConfidence ? `Độ rõ ${(avgConfidence * 100).toFixed(0)}%` : "Đã thu âm") },
        { name: "Ngữ pháp & Từ vựng", score: gramCrit, max: 5, note: `${grammarResult.matches.length} lỗi (${grammarResult.source === "languagetool" ? "LanguageTool" : "Offline"})` }
      ],
      suggestions: suggestions.length ? suggestions : ["Bài nói tốt! Phát âm rõ ràng, trả lời đủ ý và trôi chảy."]
    };
  }

  // ==================== 7. TÙY CHỌN CHẤM BẰNG GEMINI AI (BYOK) ====================
  async function gradeWithGeminiAI(taskType, promptText, userText, sampleText, maxScore) {
    const key = getGeminiKey();
    if (!key) {
      throw new Error("Chưa nhập Gemini API Key. Hãy nhập API Key miễn phí của bạn trong mục Cài đặt chấm AI.");
    }
    if (!String(userText || "").trim()) {
      throw new Error("Chưa có nội dung bài làm để gửi cho Gemini AI.");
    }

    const systemPrompt = `Bạn là giám khảo chấm thi Tiếng Anh B1 (CEFR B1 / PET). Hãy chấm bài ${taskType} dưới đây trên thang điểm ${maxScore}, trả lời ngắn gọn bằng Tiếng Việt theo cấu trúc:
1. Điểm ước lượng: X/${maxScore}
2. Điểm mạnh (2 ý)
3. Lỗi ngữ pháp / từ vựng cần sửa (liệt kê câu sai -> câu đúng)
4. Bài sửa nâng cấp ngắn gọn giữ đúng ý học viên (phù hợp B1).`;

    const userMessage = `ĐỀ BÀI:\n${promptText}\n\nBÀI LÀM CỦA HỌC VIÊN:\n${userText}\n\nBÀI MẪU THAM KHẢO:\n${sampleText || "(Không có)"}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt + "\n\n" + userMessage }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 700 }
        })
      }
    );
    const data = await res.json();
    if (!res.ok) {
      throw new Error((data.error && data.error.message) || "Không gọi được Gemini API");
    }
    const reply = data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts
      ? data.candidates[0].content.parts.map(p => p.text).join("\n")
      : "";
    return reply || "Không nhận được phản hồi từ Gemini.";
  }

  // ==================== 8. RENDER GIAO DIỆN KẾT QUẢ CHẤM ====================
  function renderCriteriaBars(criteria) {
    return (criteria || []).map(c => {
      const pct = c.max ? Math.round((c.score / c.max) * 100) : 0;
      const color = pct >= 70 ? "#16a34a" : pct >= 45 ? "#d97706" : "#dc2626";
      return `
        <div class="rubric-row">
          <div class="rubric-head">
            <span><b>${escapeHtml(c.name)}</b> <small style="color:#64748b;">(${escapeHtml(c.note || "")})</small></span>
            <span style="font-weight:800; color:${color};">${c.score} / ${c.max}</span>
          </div>
          <div class="rubric-track"><div class="rubric-fill" style="width:${pct}%; background:${color};"></div></div>
        </div>
      `;
    }).join("");
  }

  function renderGrammarDetail(text, grammarResult) {
    const matches = (grammarResult && grammarResult.matches) || [];
    const srcLabel = grammarResult && grammarResult.source === "languagetool"
      ? 'LanguageTool API (<a href="https://github.com/languagetool-org/languagetool" target="_blank" rel="noopener">github.com/languagetool-org/languagetool</a>)'
      : "Bộ kiểm tra ngoại tuyến (Offline fallback)";

    const listHtml = matches.length
      ? `<ul class="lt-err-list">` + matches.slice(0, 12).map(m => `
          <li class="lt-err-item">
            <span class="lt-bad">"${escapeHtml(m.badText)}"</span> — ${escapeHtml(m.message)}
            ${m.replacements && m.replacements.length ? `<span class="lt-fix">Gợi ý: <b>${m.replacements.map(escapeHtml).join(" / ")}</b></span>` : ""}
          </li>
        `).join("") + `</ul>`
      : `<div style="color:#15803d; font-weight:700; margin-top:6px;">✅ Không phát hiện lỗi ngữ pháp / chính tả nào!</div>`;

    return `
      <div class="lt-box">
        <div class="lt-box-head">
          <b>🔍 Phân tích câu chữ (${matches.length} gợi ý sửa)</b>
          <span class="lt-source">${srcLabel}</span>
        </div>
        <div class="lt-highlighted">${highlightErrorsHtml(text, matches)}</div>
        ${listHtml}
      </div>
    `;
  }

  function renderWritingFeedbackHTML(result, title, userText, sampleEn = "", sampleVi = "", aiSlotId = "") {
    const kwChips = (result.matchedKeywords || result.matchedVocab || []).map(k => `<span class="kw-chip hit">✓ ${escapeHtml(k)}</span>`).join("") +
      (result.missingKeywords || result.missingVocab || []).map(k => `<span class="kw-chip miss">✗ ${escapeHtml(k)}</span>`).join("");

    const aiBtnHtml = aiSlotId ? `
      <div class="ai-trigger-row">
        <button class="action-btn outline" onclick="${aiSlotId}Trigger()">🤖 Nhờ Gemini AI chấm & sửa câu chi tiết (BYOK)</button>
        <div id="${aiSlotId}"></div>
      </div>
    ` : "";

    return `
      <div class="grade-card">
        <div class="grade-card-head">
          <div>
            <h4 style="margin:0; font-size:1.05rem;">${escapeHtml(title)}</h4>
            <div style="font-size:0.86rem; color:#475569;">Số từ: <b>${result.wordCount}</b>${result.connectorsFound ? ` · Từ nối: <b>${result.connectorsFound.length}</b>` : ""}</div>
          </div>
          <div class="score-pill">${result.score} / ${result.maxScore} điểm</div>
        </div>

        <div class="rubric-list">${renderCriteriaBars(result.criteria)}</div>

        ${kwChips ? `<div class="kw-wrap"><div style="font-size:0.85rem; font-weight:700; margin-bottom:6px; color:#334155;">Từ khóa / Từ vựng trọng tâm:</div>${kwChips}</div>` : ""}

        ${userText ? renderGrammarDetail(userText, result.grammarResult) : ""}

        <div class="grade-suggestions">
          <b>💡 Nhận xét & Cách tăng điểm:</b>
          <ul>${(result.suggestions || []).map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
        </div>

        ${sampleEn ? `
          <details class="sample-compare">
            <summary>📖 Xem bài mẫu chuẩn B1 để đối chiếu</summary>
            <div class="bilingual-passage" style="margin-top:10px;">
              <div class="passage-col" style="background:#eff6ff; border-color:#93c5fd;"><h4>🇬🇧 Bài mẫu</h4>${escapeHtml(sampleEn)}</div>
              ${sampleVi ? `<div class="passage-col vi-col"><h4>🇻🇳 Dịch nghĩa</h4>${escapeHtml(sampleVi)}</div>` : ""}
            </div>
          </details>
        ` : ""}
        ${aiBtnHtml}
      </div>
    `;
  }

  function renderSpeakingFeedbackHTML(result, test, audioUrlsMap = {}, aiSlotId = "") {
    const audioChips = Object.entries(audioUrlsMap || {})
      .filter(([, url]) => Boolean(url))
      .map(([label, url]) => `
        <div class="audio-playback-item">
          <span>🎧 ${escapeHtml(label)}</span>
          <audio controls src="${url}"></audio>
        </div>
      `).join("");

    const aiBtnHtml = aiSlotId ? `
      <div class="ai-trigger-row">
        <button class="action-btn outline" onclick="${aiSlotId}Trigger()">🤖 Nhờ Gemini AI chấm & sửa bài nói (BYOK)</button>
        <div id="${aiSlotId}"></div>
      </div>
    ` : "";

    return `
      <div class="grade-card">
        <div class="grade-card-head">
          <div>
            <h4 style="margin:0; font-size:1.05rem;">🗣️ Kết quả chấm Nói — ${escapeHtml(test.title || "")}</h4>
            <div style="font-size:0.86rem; color:#475569;">
              Part 1: <b>${result.part1Score}/6</b> · Part 2: <b>${result.part2Score}/8</b> · Part 3: <b>${result.part3Score}/6</b>
              ${result.avgWpm ? ` · Tốc độ: <b>${result.avgWpm} từ/phút</b>` : ""}
              ${result.usedMicCount === 0 ? ` · <span style="color:#b45309; font-weight:700;">Ước lượng từ văn bản</span>` : ""}
            </div>
          </div>
          <div class="score-pill">${result.score} / ${result.maxScore} điểm</div>
        </div>

        <div class="rubric-list">${renderCriteriaBars(result.criteria)}</div>

        ${audioChips ? `<div class="audio-playback-list"><b>🔊 Nghe lại bản thu âm của bạn:</b>${audioChips}</div>` : ""}

        ${result.combinedText ? renderGrammarDetail(result.combinedText, result.grammarResult) : ""}

        <div class="grade-suggestions">
          <b>💡 Nhận xét & Lời khuyên phòng thi:</b>
          <ul>${(result.suggestions || []).map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
        </div>

        <div class="lt-footer-note">
          Công cụ chấm mã nguồn mở: <a href="https://github.com/languagetool-org/languagetool" target="_blank" rel="noopener">LanguageTool</a> &amp; Web Speech API
        </div>
        ${aiBtnHtml}
      </div>
    `;
  }

  global.B1Grader = {
    escapeHtml,
    countWords,
    tokenizeWords,
    normalizeWord,
    levenshtein,
    getGeminiKey,
    setGeminiKey,
    checkGrammar,
    offlineGrammarCheck,
    highlightErrorsHtml,
    gradeWritingPart2,
    gradeWritingPart3,
    isSpeechRecognitionSupported,
    SpeakingRecorder,
    gradeSpeakingTest,
    gradeWithGeminiAI,
    renderWritingFeedbackHTML,
    renderSpeakingFeedbackHTML
  };
})(window);

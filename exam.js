// PHÒNG THI THỬ B1 — TÍNH GIỜ, ĐẦY ĐỦ 10 BỘ ĐỀ + CHẤM ĐIỂM TỰ ĐỘNG NÓI & VIẾT

(function (global) {
  "use strict";

  const HISTORY_KEY = "b1_mock_history_v1";
  const MAX_VIOLATIONS = 5;

  const MODE_CONFIG = {
    full: { id: "full", label: "Thi thử Full 4 kỹ năng", skills: ["listening", "reading", "writing", "speaking"], minutes: 147, maxScore: 100, desc: "Nghe (45p) + Đọc (45p) + Viết (45p) + Nói (12p)" },
    listening: { id: "listening", label: "Chỉ thi Nghe (Listening)", skills: ["listening"], minutes: 45, maxScore: 25, desc: "25 câu (Part 1, 2, 3) · 45 phút" },
    reading: { id: "reading", label: "Chỉ thi Đọc (Reading)", skills: ["reading"], minutes: 45, maxScore: 30, desc: "35 câu (Part 1–5) · 45 phút" },
    writing: { id: "writing", label: "Chỉ thi Viết (Writing)", skills: ["writing"], minutes: 45, maxScore: 25, desc: "Viết lại câu + Email + Đoạn văn · 45 phút" },
    speaking: { id: "speaking", label: "Chỉ thi Nói (Speaking)", skills: ["speaking"], minutes: 12, maxScore: 20, desc: "3 phần thu âm & chấm tự động · 12 phút" }
  };

  const TIME_MULTIPLIER = {
    standard: { id: "standard", label: "Chuẩn phòng thi (1x)", mult: 1 },
    relaxed: { id: "relaxed", label: "Thư giãn (1.5x)", mult: 1.5 },
    unlimited: { id: "unlimited", label: "Không giới hạn (đếm tăng dần)", mult: 0 }
  };

  const SKILL_LABEL = {
    listening: "🎧 Nghe",
    reading: "📖 Đọc",
    writing: "✍️ Viết",
    speaking: "🗣️ Nói"
  };

  const EXAM_STATE = {
    phase: "setup", // setup | active | grading | review
    selectedExamKey: "de1", // de1..de10 | random
    selectedMode: "full",
    timeMode: "standard",
    limitListening2x: true,
    shuffleQuestions: true,
    customReadP1Idx: null,
    customReadP2Idx: null,
    accent: "us",
    voiceMode: "female",
    speechRate: 1,

    examData: null,
    activeSkill: "listening",
    answers: {},
    flagged: {},
    playCounts: {},
    speakingResponses: { p1: [], p2: null, p3: [] },
    audioUrls: {},

    // Timer
    timerInterval: null,
    isPaused: false,
    remainingSec: 0,
    totalLimitSec: 0,
    totalElapsedSec: 0,
    skillElapsedSec: { listening: 0, reading: 0, writing: 0, speaking: 0 },

    // Part 2 Speaking prep countdown
    prepTimerInterval: null,
    prepSecondsLeft: 0,

    // Active recorder state
    activeRecorder: null,
    activeRecKey: null,
    recLiveStatus: "",
    recInterimText: "",

    // Results & Review
    gradeResult: null,
    reviewFilter: "all", // all | wrong
    reviewSkillFilter: "all", // all | listening | reading | writing
    aiFeedbacks: {},

    // Split-pane layout & Anti-cheat proctoring
    splitLayout: true,
    activePart: { listening: "p1", reading: "p1", writing: "p1", speaking: "p1" },
    violationCount: 0,
    violationLog: [],
    proctorWarningOpen: false,
    lastViolationReason: "",
    lastViolationTs: 0,
    hiddenAt: 0,
    awayCheckTimer: null,
    blurConfirmTimer: null,
    isWindowAway: false,
    enteredFullscreen: false,
    ignoreGuardUntil: 0,
    kickedMeta: null
  };

  const EXAM_MOBILE_STIM = {};

  function isTouchMobileDevice() {
    try {
      const nav = typeof navigator !== "undefined" ? navigator : null;
      const ua = nav ? String(nav.userAgent || "") : "";
      const maxTP = nav ? (nav.maxTouchPoints || 0) : 0;
      if (/iPhone|iPad|iPod|Android|Mobile|Tablet/i.test(ua)) return true;
      if (/Macintosh/i.test(ua) && maxTP > 1) return true;
      if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
        if (window.matchMedia("(pointer: coarse)").matches) return true;
      }
    } catch (_) {}
    return false;
  }

  function clearProctorDebounceTimers() {
    if (EXAM_STATE.awayCheckTimer) {
      clearTimeout(EXAM_STATE.awayCheckTimer);
      EXAM_STATE.awayCheckTimer = null;
    }
    if (EXAM_STATE.blurConfirmTimer) {
      clearTimeout(EXAM_STATE.blurConfirmTimer);
      EXAM_STATE.blurConfirmTimer = null;
    }
  }

  function syncExamHeaderHeightVar() {
    if (typeof document === "undefined" || typeof document.querySelector !== "function") return;
    const bar = document.querySelector(".bar");
    if (bar && document.documentElement && document.documentElement.style && bar.offsetHeight) {
      document.documentElement.style.setProperty("--header-h", `${bar.offsetHeight}px`);
    }
  }

  // ==================== 1. ÂM THANH (DÙNG CHUNG AUDIO_FILES + TTS_COMMON) ====================
  let currentAudio = null;
  let playQueueToken = 0;

  function setExamAudioStatus(msg) {
    const el = document.getElementById("audioStatus");
    if (el) el.textContent = msg || "";
  }

  function stopExamSpeech() {
    playQueueToken++;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function playOneSegment(text, lang, male, token) {
    return new Promise(resolve => {
      if (token !== playQueueToken) return resolve();
      const n = normText(text);
      const prefix = lang === "en" && EXAM_STATE.accent === "gb" ? "gb" : lang;
      const key = `${prefix}${male ? "M" : "F"}_${hashText(n)}`;
      if (typeof AUDIO_FILES !== "undefined" && AUDIO_FILES.has(key)) {
        setExamAudioStatus("");
        const a = new Audio(`audio/${key}.mp3`);
        a.playbackRate = EXAM_STATE.speechRate;
        a.preservesPitch = true;
        currentAudio = a;
        a.onended = () => resolve();
        a.onerror = () => {
          setExamAudioStatus("Không tải được file âm thanh.");
          resolve();
        };
        a.play().catch(() => {
          setExamAudioStatus("Hãy bấm Nghe lại để phát âm thanh.");
          resolve();
        });
      } else if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(n);
        u.lang = lang === "vi" ? "vi-VN" : EXAM_STATE.accent === "gb" ? "en-GB" : "en-US";
        const voices = window.speechSynthesis.getVoices().filter(v => v.lang === u.lang);
        u.voice = voices.find(v => /Natural|Neural|Premium|Enhanced/i.test(v.name)) || voices[0] || null;
        u.rate = EXAM_STATE.speechRate;
        setExamAudioStatus("Đang dùng giọng của thiết bị cho câu này.");
        u.onend = u.onerror = () => resolve();
        window.speechSynthesis.speak(u);
      } else {
        resolve();
      }
    });
  }

  async function speakExamText(text) {
    stopExamSpeech();
    const token = playQueueToken;
    const male = EXAM_STATE.voiceMode === "male";
    const turns = splitDialogue(text);
    if (turns.length) {
      for (const t of turns) {
        if (token !== playQueueToken) break;
        await playOneSegment(t.text, "en", t.male, token);
      }
    } else {
      await playOneSegment(text, "en", male, token);
    }
  }

  function buildListeningP3AudioText(p3) {
    let txt = String(p3.textWithBlanks || "");
    for (const b of p3.blanks || []) {
      const reBlank = new RegExp(`\\(${b.qNum}\\)\\s*[_…\\.]+`);
      if (reBlank.test(txt)) {
        txt = txt.replace(reBlank, b.answer);
      } else {
        txt = txt.replace(new RegExp(`\\(${b.qNum}\\)`), b.answer);
      }
    }
    return txt;
  }

  global.setExamAccent = v => {
    stopExamSpeech();
    EXAM_STATE.accent = v;
  };
  global.setExamVoiceMode = v => {
    stopExamSpeech();
    EXAM_STATE.voiceMode = v;
  };
  global.setExamSpeechRate = v => {
    EXAM_STATE.speechRate = parseFloat(v) || 1;
    if (currentAudio) currentAudio.playbackRate = EXAM_STATE.speechRate;
  };
  global.previewExamVoice = () => {
    speakExamText("Good morning. Listen carefully to the instructions before you start your exam.");
  };
  global.stopExamSpeech = stopExamSpeech;

  // ==================== 2. LỌC GỢI Ý ĐÁP ÁN KHI ĐANG THI ====================
  const VI_CHAR_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

  function stripViHints(text) {
    const src = String(text || "").trim();
    // Gỡ phần dịch/mẹo tiếng Việt trong dấu ngoặc đơn ở cuối đáp án (vd: "(Năm 1970... - SAI!)")
    return src.replace(/\s*\(([^()]*)\)\s*$/g, (full, inner) => {
      return VI_CHAR_RE.test(inner) ? "" : full;
    }).trim();
  }

  function cleanPictureOption(opt) {
    const key = typeof opt === "string" ? opt.trim().charAt(0) : opt.key;
    return { key, text: `Tranh ${key}` };
  }

  function cleanMCQOption(opt) {
    const key = typeof opt === "string" ? opt.trim().charAt(0) : opt.key;
    const rawText = typeof opt === "string" ? opt : opt.text;
    return { key, text: stripViHints(rawText) };
  }

  // ==================== 3. GHÉP ĐỀ THI (10 BỘ ĐỀ + NGẪU NHIÊN) ====================
  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function cloneJson(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function shuffleArray(arr, rng = Math.random) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function renumberTextPrefix(str, newNum) {
    if (!str) return str;
    const s = String(str);
    if (/^\d+\.\s+/.test(s)) return s.replace(/^\d+\.\s+/, `${newNum}. `);
    if (/^Câu\s+\d+\s*:/i.test(s)) return s.replace(/^Câu\s+\d+\s*:/i, `Câu ${newNum}:`);
    return s;
  }

  function rewriteAnswerLetterHint(str, newKey) {
    if (!str) return str;
    return String(str)
      .replace(/(->\s*Chọn\s+)[A-E](\b\.?)/gi, `$1${newKey}$2`)
      .replace(/(\bchọn\s+)[A-E](\s*\()/gi, `$1${newKey}$2`);
  }

  function shuffleMCQOptions(q, letters, rng) {
    const parsed = (q.options || []).map(raw => {
      const origKey = typeof raw === "string" ? raw.trim().charAt(0) : raw.key;
      const fullText = typeof raw === "string" ? raw.trim() : String(raw.text || "").trim();
      const body = fullText.replace(/^[A-E]\.\s*/, "").trim();
      return { origKey, body };
    });
    const shuffled = shuffleArray(parsed, rng);
    let newAnswer = q.answer;
    q.options = shuffled.map((item, idx) => {
      const newKey = letters[idx] || item.origKey;
      if (item.origKey === q.answer) newAnswer = newKey;
      return {
        key: newKey,
        origKey: item.origKey,
        text: `${newKey}. ${item.body}`
      };
    });
    q.origAnswer = q.answer;
    q.answer = newAnswer;
    if (q.explanation) q.explanation = rewriteAnswerLetterHint(q.explanation, newAnswer);
    if (q.tip) q.tip = rewriteAnswerLetterHint(q.tip, newAnswer);
    return q;
  }

  function applyExamShuffling(examData, rng = Math.random) {
    // 1. Listening: trộn thứ tự câu Part 1 (giữ nguyên A/B/C trong tranh) + trộn câu & đáp án Part 2
    if (examData.listening) {
      const l = examData.listening;
      if (Array.isArray(l.part1)) {
        l.part1 = shuffleArray(l.part1, rng).map((q, idx) => {
          const newNum = idx + 1;
          q.origQNum = q.qNum;
          q.qNum = newNum;
          q.question = renumberTextPrefix(q.question, newNum);
          q.questionVi = renumberTextPrefix(q.questionVi, newNum);
          return q;
        });
      }
      if (Array.isArray(l.part2)) {
        l.part2 = shuffleArray(l.part2, rng).map((q, idx) => {
          const newNum = 8 + idx;
          q.origQNum = q.qNum;
          q.qNum = newNum;
          q.question = renumberTextPrefix(q.question, newNum);
          q.questionVi = renumberTextPrefix(q.questionVi, newNum);
          return shuffleMCQOptions(q, ["A", "B", "C"], rng);
        });
      }
    }

    // 2. Reading: trộn câu & đáp án Part 1–5 (giữ nguyên đánh số ô trống (1)–(10) Part 5 để khớp đoạn văn)
    if (examData.reading) {
      const r = examData.reading;
      if (r.p1 && Array.isArray(r.p1.questions)) {
        r.p1.questions = shuffleArray(r.p1.questions, rng).map((q, idx) => {
          const newNum = idx + 1;
          q.origQNum = q.qNum;
          q.qNum = newNum;
          return shuffleMCQOptions(q, ["A", "B", "C"], rng);
        });
      }
      if (r.p2 && Array.isArray(r.p2.passages) && Array.isArray(r.p2.questions)) {
        const letters = ["A", "B", "C", "D", "E"];
        const oldToNew = {};
        r.p2.passages = shuffleArray(r.p2.passages, rng).map((p, idx) => {
          const newKey = letters[idx] || p.key;
          oldToNew[p.key] = newKey;
          p.origKey = p.key;
          p.key = newKey;
          p.title = String(p.title || "").replace(/^[A-E]\.\s*/, `${newKey}. `);
          return p;
        });
        r.p2.questions = shuffleArray(r.p2.questions, rng).map((q, idx) => {
          const newNum = idx + 1;
          q.origQNum = q.qNum;
          q.qNum = newNum;
          q.text = renumberTextPrefix(q.text, newNum);
          q.textVi = renumberTextPrefix(q.textVi, newNum);
          q.origAnswer = q.answer;
          q.answer = oldToNew[q.answer] || q.answer;
          if (q.explanation) q.explanation = rewriteAnswerLetterHint(q.explanation, q.answer);
          return q;
        });
      }
      if (r.p3 && Array.isArray(r.p3.questions)) {
        r.p3.questions = shuffleArray(r.p3.questions, rng).map((q, idx) => {
          const newNum = idx + 1;
          q.origQNum = q.qNum;
          q.qNum = newNum;
          q.text = renumberTextPrefix(q.text, newNum);
          q.textVi = renumberTextPrefix(q.textVi, newNum);
          return q;
        });
      }
      if (r.p4 && Array.isArray(r.p4.questions)) {
        r.p4.questions = shuffleArray(r.p4.questions, rng).map((q, idx) => {
          const newNum = idx + 1;
          q.origQNum = q.qNum;
          q.qNum = newNum;
          q.question = renumberTextPrefix(q.question, newNum);
          q.questionVi = renumberTextPrefix(q.questionVi, newNum);
          return shuffleMCQOptions(q, ["A", "B", "C", "D"], rng);
        });
      }
      if (r.p5 && Array.isArray(r.p5.questions)) {
        r.p5.questions = r.p5.questions.map(q => {
          q.origQNum = q.qNum;
          return shuffleMCQOptions(q, ["A", "B", "C", "D"], rng);
        });
      }
    }

    // 3. Writing Part 1: trộn thứ tự 5 câu viết lại câu
    if (examData.writing && examData.writing.p1 && Array.isArray(examData.writing.p1.questions)) {
      examData.writing.p1.questions = shuffleArray(examData.writing.p1.questions, rng).map((q, idx) => {
        const newNum = idx + 1;
        q.origQNum = q.qNum;
        q.qNum = newNum;
        q.original = renumberTextPrefix(q.original, newNum);
        q.originalVi = renumberTextPrefix(q.originalVi, newNum);
        return q;
      });
    }

    // 4. Speaking Part 1 (giữ câu 1 làm quen, trộn câu 2–7) & Part 3 (trộn 2 câu thảo luận)
    if (examData.speaking) {
      const s = examData.speaking;
      if (Array.isArray(s.part1) && s.part1.length > 1) {
        const first = s.part1[0];
        const rest = shuffleArray(s.part1.slice(1), rng).map((item, idx) => {
          const newNum = idx + 2;
          return {
            ...item,
            q: renumberTextPrefix(item.q, newNum),
            qVi: renumberTextPrefix(item.qVi, newNum)
          };
        });
        s.part1 = [first, ...rest];
      }
      if (Array.isArray(s.part3) && s.part3.length > 1) {
        s.part3 = shuffleArray(s.part3, rng).map((item, idx) => {
          const newNum = idx + 1;
          return {
            ...item,
            q: renumberTextPrefix(item.q, newNum),
            qVi: renumberTextPrefix(item.qVi, newNum)
          };
        });
      }
    }

    examData.isShuffled = true;
    return examData;
  }

  function assembleExam(examKey, mode, opts = {}) {
    const isRandom = examKey === "random";
    let idx = 0;
    if (!isRandom) {
      const m = /^de(\d+)$/.exec(examKey);
      idx = m ? Math.max(0, Math.min(9, parseInt(m[1], 10) - 1)) : 0;
    }

    const listening = cloneJson(isRandom ? pickRandom(LISTENING_TESTS) : LISTENING_TESTS[idx]);
    const p1Idx = opts.customReadP1Idx !== null && opts.customReadP1Idx !== undefined
      ? opts.customReadP1Idx
      : (isRandom ? Math.floor(Math.random() * READING_PART1_TESTS.length) : idx % READING_PART1_TESTS.length);
    const p2Idx = opts.customReadP2Idx !== null && opts.customReadP2Idx !== undefined
      ? opts.customReadP2Idx
      : (isRandom ? Math.floor(Math.random() * READING_PART2_TESTS.length) : idx % READING_PART2_TESTS.length);

    const reading = {
      p1: cloneJson(READING_PART1_TESTS[p1Idx % READING_PART1_TESTS.length]),
      p2: cloneJson(READING_PART2_TESTS[p2Idx % READING_PART2_TESTS.length]),
      p3: cloneJson(isRandom ? pickRandom(READING_PART3_TESTS) : READING_PART3_TESTS[idx]),
      p4: cloneJson(isRandom ? pickRandom(READING_PART4_TESTS) : READING_PART4_TESTS[idx]),
      p5: cloneJson(isRandom ? pickRandom(READING_PART5_TESTS) : READING_PART5_TESTS[idx])
    };

    const writing = {
      p1: cloneJson(isRandom ? pickRandom(WRITING_PART1_TESTS) : WRITING_PART1_TESTS[idx]),
      p2: cloneJson(isRandom ? pickRandom(WRITING_PART2_TESTS) : WRITING_PART2_TESTS[idx]),
      p3: cloneJson(isRandom ? pickRandom(WRITING_PART3_TESTS) : WRITING_PART3_TESTS[idx])
    };

    const speaking = cloneJson(isRandom ? pickRandom(SPEAKING_TESTS) : SPEAKING_TESTS[idx]);
    // Tìm bài Writing P3 khớp chủ đề với Speaking để lấy danh sách vocab chấm Speaking Part 2
    const speakIdx = isRandom
      ? SPEAKING_TESTS.findIndex(st => st.id === speaking.id)
      : idx;
    const matchingWritingP3ForSpeaking = speakIdx >= 0 ? cloneJson(WRITING_PART3_TESTS[speakIdx]) : cloneJson(writing.p3);

    const modeCfg = MODE_CONFIG[mode] || MODE_CONFIG.full;

    const examData = {
      examKey,
      title: isRandom ? "Đề Trộn Ngẫu Nhiên" : `Bộ Đề Thi Thử Số ${idx + 1 < 10 ? "0" + (idx + 1) : idx + 1}`,
      mode: modeCfg.id,
      skills: [...modeCfg.skills],
      maxScore: modeCfg.maxScore,
      baseMinutes: modeCfg.minutes,
      isShuffled: false,
      listening,
      reading,
      writing,
      speaking,
      matchingWritingP3ForSpeaking
    };

    if (opts.shuffleQuestions) {
      applyExamShuffling(examData, opts.rng || Math.random);
    }
    return examData;
  }

  // ==================== 4. LỊCH SỬ LÀM BÀI (LOCALSTORAGE) ====================
  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function saveHistoryEntry(entry) {
    try {
      const list = loadHistory();
      list.unshift(entry);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 30)));
    } catch (_) {
      // Bỏ qua nếu full storage
    }
  }

  function getBestScoreMap() {
    const best = {};
    for (const h of loadHistory()) {
      const key = `${h.examKey}_${h.mode}`;
      if (!best[key] || h.pct > best[key].pct) {
        best[key] = h;
      }
    }
    return best;
  }

  global.clearExamHistory = function () {
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch (_) {}
    renderExam();
  };

  // ==================== 5. ĐẾM THỜI GIAN & TRẠNG THÁI ====================
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    const pad = n => (n < 10 ? "0" + n : String(n));
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(rem)}` : `${pad(mins)}:${pad(rem)}`;
  }

  function stopTimers() {
    if (EXAM_STATE.timerInterval) {
      clearInterval(EXAM_STATE.timerInterval);
      EXAM_STATE.timerInterval = null;
    }
    if (EXAM_STATE.prepTimerInterval) {
      clearInterval(EXAM_STATE.prepTimerInterval);
      EXAM_STATE.prepTimerInterval = null;
    }
  }

  function startTimerLoop() {
    stopTimers();
    EXAM_STATE.timerInterval = setInterval(() => {
      if (EXAM_STATE.phase !== "active" || EXAM_STATE.isPaused) return;
      EXAM_STATE.totalElapsedSec++;
      if (EXAM_STATE.activeSkill && EXAM_STATE.skillElapsedSec[EXAM_STATE.activeSkill] !== undefined) {
        EXAM_STATE.skillElapsedSec[EXAM_STATE.activeSkill]++;
      }

      if (EXAM_STATE.timeMode !== "unlimited") {
        EXAM_STATE.remainingSec = Math.max(0, EXAM_STATE.remainingSec - 1);
        updateTimerDom();
        if (EXAM_STATE.remainingSec === 0) {
          stopTimers();
          submitExam(true);
        }
      } else {
        updateTimerDom();
      }
    }, 1000);
  }

  function updateTimerDom() {
    const pill = document.getElementById("timerPill");
    const disp = document.getElementById("timerDisplay");
    if (!pill || !disp) return;

    if (EXAM_STATE.timeMode === "unlimited") {
      disp.textContent = formatTime(EXAM_STATE.totalElapsedSec);
      pill.className = "timer-pill" + (EXAM_STATE.isPaused ? " paused" : "");
    } else {
      disp.textContent = formatTime(EXAM_STATE.remainingSec);
      let cls = "timer-pill";
      if (EXAM_STATE.isPaused) cls += " paused";
      else if (EXAM_STATE.remainingSec <= 60) cls += " danger";
      else if (EXAM_STATE.remainingSec <= 300) cls += " warn";
      pill.className = cls;
    }
  }

  global.togglePauseExam = function () {
    if (EXAM_STATE.phase !== "active") return;
    EXAM_STATE.isPaused = !EXAM_STATE.isPaused;
    if (EXAM_STATE.isPaused) stopExamSpeech();
    renderHeaderControls();
    const mask = document.getElementById("pauseMask");
    if (mask) mask.style.display = EXAM_STATE.isPaused ? "block" : "none";
  };

  // ==================== 6. TÍNH TIẾN ĐỘ CÂU HỎI ====================
  function getSkillProgress(skill) {
    const ed = EXAM_STATE.examData;
    if (!ed) return { done: 0, total: 0 };
    if (skill === "listening") {
      const l = ed.listening;
      let done = 0;
      l.part1.forEach(q => { if (EXAM_STATE.answers[`l_p1_${q.qNum}`]) done++; });
      l.part2.forEach(q => { if (EXAM_STATE.answers[`l_p2_${q.qNum}`]) done++; });
      l.part3.blanks.forEach(b => { if ((EXAM_STATE.answers[`l_p3_${b.qNum}`] || "").trim()) done++; });
      return { done, total: l.part1.length + l.part2.length + l.part3.blanks.length };
    }
    if (skill === "reading") {
      const r = ed.reading;
      let done = 0;
      r.p1.questions.forEach(q => { if (EXAM_STATE.answers[`r_p1_${q.qNum}`]) done++; });
      r.p2.questions.forEach(q => { if (EXAM_STATE.answers[`r_p2_${q.qNum}`]) done++; });
      r.p3.questions.forEach(q => { if (EXAM_STATE.answers[`r_p3_${q.qNum}`]) done++; });
      r.p4.questions.forEach(q => { if (EXAM_STATE.answers[`r_p4_${q.qNum}`]) done++; });
      r.p5.questions.forEach(q => { if (EXAM_STATE.answers[`r_p5_${q.qNum}`]) done++; });
      return {
        done,
        total: r.p1.questions.length + r.p2.questions.length + r.p3.questions.length + r.p4.questions.length + r.p5.questions.length
      };
    }
    if (skill === "writing") {
      const w = ed.writing;
      let done = 0;
      w.p1.questions.forEach(q => { if ((EXAM_STATE.answers[`w_p1_${q.qNum}`] || "").trim()) done++; });
      if ((EXAM_STATE.answers["w_p2"] || "").trim()) done++;
      if ((EXAM_STATE.answers["w_p3"] || "").trim()) done++;
      return { done, total: w.p1.questions.length + 2 };
    }
    if (skill === "speaking") {
      const s = ed.speaking;
      const sr = EXAM_STATE.speakingResponses;
      let done = 0;
      s.part1.forEach((_, idx) => { if (sr.p1[idx] && (sr.p1[idx].transcript || "").trim()) done++; });
      if (sr.p2 && (sr.p2.transcript || "").trim()) done++;
      s.part3.forEach((_, idx) => { if (sr.p3[idx] && (sr.p3[idx].transcript || "").trim()) done++; });
      return { done, total: s.part1.length + 1 + s.part3.length };
    }
    return { done: 0, total: 0 };
  }

  function getTotalProgress() {
    if (!EXAM_STATE.examData) return { done: 0, total: 0 };
    return EXAM_STATE.examData.skills.reduce((acc, sk) => {
      const p = getSkillProgress(sk);
      return { done: acc.done + p.done, total: acc.total + p.total };
    }, { done: 0, total: 0 });
  }

  function updateProgressDom() {
    const tot = getTotalProgress();
    const progEl = document.getElementById("headerProgressText");
    if (progEl) progEl.textContent = `${tot.done}/${tot.total} mục`;

    if (EXAM_STATE.examData) {
      EXAM_STATE.examData.skills.forEach(sk => {
        const sp = getSkillProgress(sk);
        const stepEl = document.getElementById(`stepper_prog_${sk}`);
        if (stepEl) stepEl.textContent = `${sp.done}/${sp.total} đã làm`;
      });
    }
  }

  // ==================== 7. CHẤM ĐIỂM KHÁCH QUAN & NỘP BÀI ====================
  function normalizeBlankAnswer(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/[.!?]+$/, "");
  }

  function gradeObjectiveParts(ed) {
    const res = {
      listening: null,
      reading: null,
      writingP1: null,
      itemsReview: []
    };

    if (ed.skills.includes("listening")) {
      const l = ed.listening;
      let p1Score = 0, p2Score = 0, p3Score = 0;
      l.part1.forEach(q => {
        const key = `l_p1_${q.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const ok = u === q.answer;
        if (ok) p1Score++;
        res.itemsReview.push({ skill: "listening", part: "Part 1", key, q, userAns: u, isCorrect: ok, qType: "mcq_pic" });
      });
      l.part2.forEach(q => {
        const key = `l_p2_${q.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const ok = u === q.answer;
        if (ok) p2Score++;
        res.itemsReview.push({ skill: "listening", part: "Part 2", key, q, userAns: u, isCorrect: ok, qType: "mcq" });
      });
      l.part3.blanks.forEach(b => {
        const key = `l_p3_${b.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const normU = normalizeBlankAnswer(u);
        const valid = [b.answer, ...(b.altAnswers || [])].map(normalizeBlankAnswer);
        const ok = Boolean(normU) && valid.includes(normU);
        if (ok) p3Score++;
        res.itemsReview.push({
          skill: "listening",
          part: "Nghe Part 3",
          key,
          q: b,
          userAns: u,
          isCorrect: ok,
          qType: "blank",
          audioText: buildListeningP3AudioText(l.part3)
        });
      });
      res.listening = {
        p1: p1Score,
        p2: p2Score,
        p3: p3Score,
        total: p1Score + p2Score + p3Score,
        max: 25
      };
    }

    if (ed.skills.includes("reading")) {
      const r = ed.reading;
      let p1 = 0, p2 = 0, p3 = 0, p4 = 0, p5 = 0;
      r.p1.questions.forEach(q => {
        const key = `r_p1_${q.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const ok = u === q.answer;
        if (ok) p1++;
        res.itemsReview.push({
          skill: "reading",
          part: "Đọc Part 1 · Biển báo",
          key,
          q,
          userAns: u,
          isCorrect: ok,
          qType: "mcq",
          feedbackKey: `${r.p1.id}_${q.origQNum || q.qNum}`
        });
      });
      r.p2.questions.forEach(q => {
        const key = `r_p2_${q.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const ok = u === q.answer;
        if (ok) p2++;
        res.itemsReview.push({
          skill: "reading",
          part: "Đọc Part 2 · Ghép người",
          key,
          q,
          userAns: u,
          isCorrect: ok,
          qType: "match",
          passages: r.p2.passages,
          allQuestions: r.p2.questions
        });
      });
      r.p3.questions.forEach(q => {
        const key = `r_p3_${q.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const ok = u === q.answer;
        if (ok) p3 += 0.5; // Part 3: 10 câu = 5 điểm (0.5đ/câu)
        res.itemsReview.push({
          skill: "reading",
          part: "Đọc Part 3 · Đúng/Sai",
          key,
          q,
          userAns: u,
          isCorrect: ok,
          qType: "tf",
          passage: r.p3.passage,
          passageVi: r.p3.passageVi
        });
      });
      r.p4.questions.forEach(q => {
        const key = `r_p4_${q.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const ok = u === q.answer;
        if (ok) p4++;
        res.itemsReview.push({
          skill: "reading",
          part: "Đọc Part 4 · Đọc hiểu",
          key,
          q,
          userAns: u,
          isCorrect: ok,
          qType: "mcq",
          feedbackKey: `${r.p4.id}_${q.origQNum || q.qNum}`,
          passage: r.p4.passage,
          passageVi: r.p4.passageVi
        });
      });
      r.p5.questions.forEach(q => {
        const key = `r_p5_${q.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const ok = u === q.answer;
        if (ok) p5++;
        res.itemsReview.push({
          skill: "reading",
          part: "Đọc Part 5 · Điền từ",
          key,
          q,
          userAns: u,
          isCorrect: ok,
          qType: "cloze",
          feedbackKey: `${r.p5.id}_${q.origQNum || q.qNum}`,
          passage: r.p5.passage,
          passageVi: r.p5.passageVi
        });
      });
      res.reading = {
        p1,
        p2,
        p3,
        p4,
        p5,
        total: p1 + p2 + p3 + p4 + p5,
        max: 30
      };
    }

    if (ed.skills.includes("writing")) {
      const w1 = ed.writing.p1;
      let p1Score = 0;
      w1.questions.forEach(q => {
        const key = `w_p1_${q.qNum}`;
        const u = EXAM_STATE.answers[key] || "";
        const normU = normalizeBlankAnswer(u);
        const valid = [q.answer, ...(q.altAnswers || [])].map(normalizeBlankAnswer);
        const ok = Boolean(normU) && valid.includes(normU);
        if (ok) p1Score++;
        res.itemsReview.push({ skill: "writing", part: "Writing Part 1", key, q, userAns: u, isCorrect: ok, qType: "rewrite" });
      });
      res.writingP1 = { total: p1Score, max: 5 };
    }

    return res;
  }

  async function stopActiveRecorderIfAny() {
    if (EXAM_STATE.activeRecorder && EXAM_STATE.activeRecKey) {
      const recKey = EXAM_STATE.activeRecKey;
      const payload = await EXAM_STATE.activeRecorder.stop();
      saveSpeakingPayload(recKey, payload);
      EXAM_STATE.activeRecorder = null;
      EXAM_STATE.activeRecKey = null;
    }
  }

  async function submitExam(autoTriggered = false) {
    if (EXAM_STATE.phase !== "active") return;
    if (!autoTriggered) {
      const prog = getTotalProgress();
      if (prog.done < prog.total) {
        EXAM_STATE.ignoreGuardUntil = Date.now() + 10000;
        const ok = confirm(`Bạn mới hoàn thành ${prog.done}/${prog.total} mục. Bạn có chắc muốn nộp bài ngay không?`);
        EXAM_STATE.ignoreGuardUntil = Date.now() + 600;
        if (!ok) return;
      }
    }

    stopExamSpeech();
    stopTimers();
    await stopActiveRecorderIfAny();

    EXAM_STATE.phase = "grading";
    EXAM_STATE.isPaused = false;
    renderHeaderControls();
    renderExam();

    const ed = EXAM_STATE.examData;
    const obj = gradeObjectiveParts(ed);

    let w2Res = null;
    let w3Res = null;
    let speakRes = null;

    if (ed.skills.includes("writing")) {
      w2Res = await B1Grader.gradeWritingPart2(EXAM_STATE.answers["w_p2"] || "", ed.writing.p2, EXAM_STATE.accent);
      w3Res = await B1Grader.gradeWritingPart3(EXAM_STATE.answers["w_p3"] || "", ed.writing.p3, EXAM_STATE.accent);
    }

    if (ed.skills.includes("speaking")) {
      speakRes = await B1Grader.gradeSpeakingTest(
        EXAM_STATE.speakingResponses,
        ed.speaking,
        ed.matchingWritingP3ForSpeaking,
        EXAM_STATE.accent
      );
    }

    const totalScore =
      (obj.listening ? obj.listening.total : 0) +
      (obj.reading ? obj.reading.total : 0) +
      (obj.writingP1 ? obj.writingP1.total : 0) +
      (w2Res ? w2Res.score : 0) +
      (w3Res ? w3Res.score : 0) +
      (speakRes ? speakRes.score : 0);

    const maxScore = ed.maxScore;
    const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    const scale10 = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) / 10 : 0;

    EXAM_STATE.gradeResult = {
      autoTriggered,
      totalScore: Math.round(totalScore * 100) / 100,
      maxScore,
      pct,
      scale10,
      passed: pct >= 50,
      objective: obj,
      writingP2: w2Res,
      writingP3: w3Res,
      speaking: speakRes
    };

    saveHistoryEntry({
      ts: Date.now(),
      examKey: ed.examKey,
      title: ed.title,
      mode: ed.mode,
      modeLabel: MODE_CONFIG[ed.mode].label,
      score: EXAM_STATE.gradeResult.totalScore,
      maxScore,
      pct,
      scale10,
      durationSec: EXAM_STATE.totalElapsedSec
    });

    EXAM_STATE.phase = "review";
    renderHeaderControls();
    renderExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  global.submitExam = submitExam;

  // ==================== 8. BẮT ĐẦU / THOÁT BÀI THI ====================
  global.selectSetupExam = function (key) {
    EXAM_STATE.selectedExamKey = key;
    renderExam();
  };

  global.selectSetupMode = function (mode) {
    EXAM_STATE.selectedMode = mode;
    renderExam();
  };

  global.setTimeMode = function (tm) {
    EXAM_STATE.timeMode = tm;
    renderExam();
  };

  global.toggleListen2x = function (checked) {
    EXAM_STATE.limitListening2x = Boolean(checked);
  };

  global.toggleShuffleQuestions = function (checked) {
    EXAM_STATE.shuffleQuestions = Boolean(checked);
  };

  global.setCustomReadP1 = function (val) {
    EXAM_STATE.customReadP1Idx = val === "" ? null : parseInt(val, 10);
  };

  global.setCustomReadP2 = function (val) {
    EXAM_STATE.customReadP2Idx = val === "" ? null : parseInt(val, 10);
  };

  global.saveGeminiApiKeyFromUI = function () {
    const inp = document.getElementById("geminiKeyInput");
    if (!inp) return;
    B1Grader.setGeminiKey(inp.value);
    const msg = document.getElementById("geminiKeyMsg");
    if (msg) msg.textContent = inp.value.trim() ? "✅ Đã lưu API Key vào trình duyệt." : "Đã xóa API Key.";
  };

  global.startExam = function () {
    stopExamSpeech();
    stopTimers();

    const ed = assembleExam(EXAM_STATE.selectedExamKey, EXAM_STATE.selectedMode, {
      customReadP1Idx: EXAM_STATE.customReadP1Idx,
      customReadP2Idx: EXAM_STATE.customReadP2Idx,
      shuffleQuestions: EXAM_STATE.shuffleQuestions
    });

    const mult = TIME_MULTIPLIER[EXAM_STATE.timeMode].mult;
    const totalSec = mult > 0 ? Math.round(ed.baseMinutes * 60 * mult) : 0;

    EXAM_STATE.examData = ed;
    EXAM_STATE.phase = "active";
    EXAM_STATE.activeSkill = ed.skills[0];
    EXAM_STATE.activePart = { listening: "p1", reading: "p1", writing: "p1", speaking: "p1" };
    EXAM_STATE.answers = {};
    EXAM_STATE.flagged = {};
    EXAM_STATE.playCounts = {};
    EXAM_STATE.speakingResponses = {
      p1: ed.speaking.part1.map(() => ({ transcript: "", durationSec: 0, confidences: [], usedMic: false })),
      p2: { transcript: "", durationSec: 0, confidences: [], usedMic: false },
      p3: ed.speaking.part3.map(() => ({ transcript: "", durationSec: 0, confidences: [], usedMic: false }))
    };
    EXAM_STATE.audioUrls = {};
    EXAM_STATE.isPaused = false;
    EXAM_STATE.remainingSec = totalSec;
    EXAM_STATE.totalLimitSec = totalSec;
    EXAM_STATE.totalElapsedSec = 0;
    EXAM_STATE.skillElapsedSec = { listening: 0, reading: 0, writing: 0, speaking: 0 };
    EXAM_STATE.prepSecondsLeft = 0;
    EXAM_STATE.gradeResult = null;
    EXAM_STATE.reviewFilter = "all";
    EXAM_STATE.reviewSkillFilter = "all";
    EXAM_STATE.aiFeedbacks = {};
    EXAM_STATE.violationCount = 0;
    EXAM_STATE.violationLog = [];
    EXAM_STATE.proctorWarningOpen = false;
    EXAM_STATE.lastViolationReason = "";
    EXAM_STATE.lastViolationTs = 0;
    EXAM_STATE.hiddenAt = 0;
    clearProctorDebounceTimers();
    EXAM_STATE.isWindowAway = false;
    EXAM_STATE.enteredFullscreen = false;
    EXAM_STATE.ignoreGuardUntil = Date.now() + 1500;
    EXAM_STATE.kickedMeta = null;

    if (!isTouchMobileDevice()) {
      requestExamFullscreen();
    }
    startTimerLoop();
    renderHeaderControls();
    renderProctorModal();
    renderExam();
    syncExamHeaderHeightVar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  global.backToExamSetup = function () {
    if (EXAM_STATE.phase === "active") {
      EXAM_STATE.ignoreGuardUntil = Date.now() + 10000;
      const ok = confirm("Bạn đang làm bài thi, quay về sẽ mất bài đang làm. Tiếp tục?");
      EXAM_STATE.ignoreGuardUntil = Date.now() + 600;
      if (!ok) return;
    }
    clearProctorDebounceTimers();
    stopExamSpeech();
    stopTimers();
    exitExamFullscreen();
    EXAM_STATE.phase = "setup";
    EXAM_STATE.proctorWarningOpen = false;
    renderProctorModal();
    renderHeaderControls();
    renderExam();
  };

  global.switchExamSkill = function (skill) {
    stopExamSpeech();
    EXAM_STATE.activeSkill = skill;
    renderExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ==================== 9. TƯƠNG TÁC TRẢ LỜI TRONG KHI THI (CẬP NHẬT TẠI CHỖ KHÔNG NHẢY TRANG) ====================
  function getExamPartList(skill) {
    const ed = EXAM_STATE.examData;
    if (!ed) return [];
    if (skill === "listening") {
      const l = ed.listening;
      let d1 = 0, d2 = 0, d3 = 0;
      l.part1.forEach(q => { if (EXAM_STATE.answers[`l_p1_${q.qNum}`]) d1++; });
      l.part2.forEach(q => { if (EXAM_STATE.answers[`l_p2_${q.qNum}`]) d2++; });
      l.part3.blanks.forEach(b => { if ((EXAM_STATE.answers[`l_p3_${b.qNum}`] || "").trim()) d3++; });
      return [
        { id: "p1", label: "Phần 1 · Tranh", done: d1, total: l.part1.length },
        { id: "p2", label: "Phần 2 · Hội thoại", done: d2, total: l.part2.length },
        { id: "p3", label: "Phần 3 · Điền từ", done: d3, total: l.part3.blanks.length }
      ];
    }
    if (skill === "reading") {
      const r = ed.reading;
      let d1 = 0, d2 = 0, d3 = 0, d4 = 0, d5 = 0;
      r.p1.questions.forEach(q => { if (EXAM_STATE.answers[`r_p1_${q.qNum}`]) d1++; });
      r.p2.questions.forEach(q => { if (EXAM_STATE.answers[`r_p2_${q.qNum}`]) d2++; });
      r.p3.questions.forEach(q => { if (EXAM_STATE.answers[`r_p3_${q.qNum}`]) d3++; });
      r.p4.questions.forEach(q => { if (EXAM_STATE.answers[`r_p4_${q.qNum}`]) d4++; });
      r.p5.questions.forEach(q => { if (EXAM_STATE.answers[`r_p5_${q.qNum}`]) d5++; });
      return [
        { id: "p1", label: "Phần 1 · Biển báo", done: d1, total: r.p1.questions.length },
        { id: "p2", label: "Phần 2 · Ghép người", done: d2, total: r.p2.questions.length },
        { id: "p3", label: "Phần 3 · Đúng/Sai", done: d3, total: r.p3.questions.length },
        { id: "p4", label: "Phần 4 · Đọc hiểu", done: d4, total: r.p4.questions.length },
        { id: "p5", label: "Phần 5 · Điền từ", done: d5, total: r.p5.questions.length }
      ];
    }
    if (skill === "writing") {
      const w = ed.writing;
      let d1 = 0;
      w.p1.questions.forEach(q => { if ((EXAM_STATE.answers[`w_p1_${q.qNum}`] || "").trim()) d1++; });
      const d2 = (EXAM_STATE.answers["w_p2"] || "").trim() ? 1 : 0;
      const d3 = (EXAM_STATE.answers["w_p3"] || "").trim() ? 1 : 0;
      return [
        { id: "p1", label: "Phần 1 · Viết lại câu", done: d1, total: w.p1.questions.length },
        { id: "p2", label: "Phần 2 · Email", done: d2, total: 1 },
        { id: "p3", label: "Phần 3 · Đoạn văn", done: d3, total: 1 }
      ];
    }
    if (skill === "speaking") {
      const s = ed.speaking;
      const sr = EXAM_STATE.speakingResponses;
      let d1 = 0, d3 = 0;
      s.part1.forEach((_, idx) => { if (sr.p1[idx] && (sr.p1[idx].transcript || "").trim()) d1++; });
      const d2 = (sr.p2 && (sr.p2.transcript || "").trim()) ? 1 : 0;
      s.part3.forEach((_, idx) => { if (sr.p3[idx] && (sr.p3[idx].transcript || "").trim()) d3++; });
      return [
        { id: "p1", label: "Phần 1 · Phỏng vấn", done: d1, total: s.part1.length },
        { id: "p2", label: "Phần 2 · Nói chủ đề", done: d2, total: 1 },
        { id: "p3", label: "Phần 3 · Thảo luận", done: d3, total: s.part3.length }
      ];
    }
    return [];
  }

  function updatePartTabBadges() {
    if (!EXAM_STATE.examData || typeof document === "undefined") return;
    const sk = EXAM_STATE.activeSkill;
    getExamPartList(sk).forEach(p => {
      const cntEl = document.getElementById(`partcnt_${sk}_${p.id}`);
      if (cntEl) cntEl.textContent = `(${p.done}/${p.total})`;
      const tabEl = document.getElementById(`parttab_${sk}_${p.id}`);
      if (tabEl) tabEl.classList.toggle("done", p.done === p.total && p.total > 0);
    });
  }

  function renderExamPartTabs(skill) {
    const parts = getExamPartList(skill);
    const active = EXAM_STATE.activePart[skill] || (parts[0] ? parts[0].id : "p1");
    return `
      <div class="exam-part-tabs">
        ${parts.map(p => `
          <button type="button" id="parttab_${skill}_${p.id}"
            class="exam-part-tab ${active === p.id ? "active" : ""} ${p.done === p.total && p.total > 0 ? "done" : ""}"
            onclick="switchExamPart('${skill}', '${p.id}')">
            <span>${p.label}</span>
            <small id="partcnt_${skill}_${p.id}">(${p.done}/${p.total})</small>
          </button>
        `).join("")}
      </div>
    `;
  }

  function renderExamPartFooter(skill) {
    const parts = getExamPartList(skill);
    const active = EXAM_STATE.activePart[skill] || (parts[0] ? parts[0].id : "p1");
    const idx = parts.findIndex(p => p.id === active);
    const prev = idx > 0 ? parts[idx - 1] : null;
    const next = idx >= 0 && idx < parts.length - 1 ? parts[idx + 1] : null;
    if (!prev && !next) return "";
    return `
      <div class="exam-part-footer">
        <div>${prev ? `<button type="button" class="action-btn outline" onclick="switchExamPart('${skill}', '${prev.id}')">← ${prev.label}</button>` : ""}</div>
        <div>${next ? `<button type="button" class="action-btn" onclick="switchExamPart('${skill}', '${next.id}')">${next.label} →</button>` : ""}</div>
      </div>
    `;
  }

  global.switchExamPart = function (skill, partId) {
    stopExamSpeech();
    EXAM_STATE.activePart[skill] = partId;
    renderExam();
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  global.pickExamOption = function (key, val) {
    if (EXAM_STATE.phase !== "active") return;
    EXAM_STATE.answers[key] = val;

    const qBox = typeof document !== "undefined" ? document.getElementById(`qbox_${key}`) : null;
    if (qBox && typeof qBox.querySelectorAll === "function") {
      qBox.querySelectorAll(".opt-btn").forEach(btn => {
        const opt = btn.getAttribute ? btn.getAttribute("data-opt") : "";
        if (btn.classList && typeof btn.classList.toggle === "function") {
          btn.classList.toggle("exam-selected", opt === val);
        }
      });
    }

    const navBtn = typeof document !== "undefined" ? document.getElementById(`navbtn_${key}`) : null;
    if (navBtn && navBtn.classList) navBtn.classList.add("done");

    if (key.startsWith("r_p5_") && typeof document !== "undefined") {
      const qNum = key.slice(5);
      const slotEl = document.getElementById(`exam_rp5_slot_${qNum}`);
      if (slotEl) {
        let word = val;
        if (qBox && typeof qBox.querySelector === "function") {
          const selBtn = qBox.querySelector(".opt-btn.exam-selected");
          if (selBtn && selBtn.textContent) {
            word = selBtn.textContent.trim().replace(/^[A-D]\.\s*/, "").trim();
          }
        }
        slotEl.textContent = `(${qNum}) ${word}`;
        if (slotEl.classList) slotEl.classList.add("answered");
      }
    }

    updateProgressDom();
    updatePartTabBadges();
  };

  global.inputExamBlank = function (key, val) {
    if (EXAM_STATE.phase !== "active") return;
    EXAM_STATE.answers[key] = val;
    const navBtn = document.getElementById(`navbtn_${key}`);
    if (navBtn) navBtn.classList.toggle("done", Boolean(val.trim()));
    if (key.startsWith("l_p3_")) {
      const qNum = key.slice(5);
      const slotEl = document.getElementById(`exam_lp3_slot_${qNum}`);
      if (slotEl) {
        const trimmed = String(val || "").trim();
        slotEl.textContent = `(${qNum}) ${trimmed || "____"}`;
        slotEl.classList.toggle("answered", Boolean(trimmed));
      }
    }
    updateProgressDom();
    updatePartTabBadges();
  };

  global.inputExamDraft = function (key, val, counterId, minWords, maxWords) {
    if (EXAM_STATE.phase !== "active") return;
    EXAM_STATE.answers[key] = val;
    const wc = B1Grader.countWords(val);
    const el = document.getElementById(counterId);
    if (el) {
      el.innerHTML = `<span>Số từ: <b>${wc}</b> (Mục tiêu: ${minWords}–${maxWords} từ)</span>` +
        `<span style="color:${wc >= minWords ? "#15803d" : "#b45309"};">${wc >= minWords ? "✅ Đủ số từ tối thiểu" : `Còn thiếu ${minWords - wc} từ`}</span>`;
    }
    updateProgressDom();
    updatePartTabBadges();
  };

  global.toggleFlagQuestion = function (key) {
    if (EXAM_STATE.phase !== "active") return;
    const nextFlag = !EXAM_STATE.flagged[key];
    EXAM_STATE.flagged[key] = nextFlag;

    const btn = typeof document !== "undefined" ? document.getElementById(`flagbtn_${key}`) : null;
    if (btn) {
      if (btn.classList) btn.classList.toggle("flagged", nextFlag);
      const compact = btn.textContent && btn.textContent.trim().length <= 2;
      btn.textContent = compact ? (nextFlag ? "⚑" : "⚐") : (nextFlag ? "⚑ Đã đánh dấu" : "⚐ Đánh dấu");
    }

    const navBtn = typeof document !== "undefined" ? document.getElementById(`navbtn_${key}`) : null;
    if (navBtn && navBtn.classList) navBtn.classList.toggle("flagged", nextFlag);
  };

  function resolvePartFromKey(key) {
    const m = /^[lr]_p([1-5])_/.exec(key) || /^w_p([1-3])/.exec(key);
    return m ? `p${m[1]}` : null;
  }

  global.scrollToExamQuestion = function (key) {
    const targetPart = resolvePartFromKey(key);
    const sk = EXAM_STATE.activeSkill;
    if (targetPart && EXAM_STATE.activePart[sk] !== targetPart) {
      EXAM_STATE.activePart[sk] = targetPart;
      renderExam();
    }
    const el = typeof document !== "undefined" ? document.getElementById(`qbox_${key}`) : null;
    if (el) {
      if (typeof el.scrollIntoView === "function") {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (el.classList) {
        el.classList.remove("pulse-highlight");
        void el.offsetWidth;
        el.classList.add("pulse-highlight");
      }
    }
  };

  global.playListeningWithLimit = function (playKey, encodedText) {
    const isActive = EXAM_STATE.phase === "active";
    if (isActive && EXAM_STATE.limitListening2x) {
      const used = EXAM_STATE.playCounts[playKey] || 0;
      if (used >= 2) {
        alert("Bạn đã nghe hết 2 lượt cho phần này theo quy định phòng thi.");
        return;
      }
      EXAM_STATE.playCounts[playKey] = used + 1;
      const badge = document.getElementById(`playcount_${playKey}`);
      const btn = document.getElementById(`playbtn_${playKey}`);
      if (badge) badge.textContent = `Đã nghe ${used + 1}/2`;
      if (btn && used + 1 >= 2) btn.disabled = true;
    }
    speakExamText(decodeURIComponent(encodedText));
  };

  global.playSpeakingPrompt = function (encodedText) {
    speakExamText(decodeURIComponent(encodedText));
  };

  // ==================== 10. GHI ÂM SPEAKING TRONG PHÒNG THI ====================
  function parseSpeakKey(recKey) {
    if (recKey === "p2") return { part: "p2", idx: 0 };
    const m = /^(p1|p3)_(\d+)$/.exec(recKey);
    return m ? { part: m[1], idx: parseInt(m[2], 10) } : null;
  }

  function getSpeakingEntry(recKey) {
    const p = parseSpeakKey(recKey);
    if (!p) return null;
    if (p.part === "p2") return EXAM_STATE.speakingResponses.p2;
    return EXAM_STATE.speakingResponses[p.part][p.idx];
  }

  function saveSpeakingPayload(recKey, payload) {
    const entry = getSpeakingEntry(recKey);
    if (!entry) return;
    entry.transcript = payload.transcript || entry.transcript;
    entry.durationSec = (entry.durationSec || 0) + (payload.durationSec || 0);
    entry.confidences = [...(entry.confidences || []), ...(payload.confidences || [])];
    entry.usedMic = true;
    if (payload.audioUrl) {
      EXAM_STATE.audioUrls[recKey] = payload.audioUrl;
    }
  }

  global.toggleSpeakingRecord = async function (recKey) {
    if (EXAM_STATE.phase !== "active") return;

    if (EXAM_STATE.activeRecorder && EXAM_STATE.activeRecKey === recKey) {
      const payload = await EXAM_STATE.activeRecorder.stop();
      saveSpeakingPayload(recKey, payload);
      EXAM_STATE.activeRecorder = null;
      EXAM_STATE.activeRecKey = null;
      EXAM_STATE.recLiveStatus = "";
      EXAM_STATE.recInterimText = "";
      renderExam();
      updateProgressDom();
      return;
    }

    if (EXAM_STATE.activeRecorder) {
      await stopActiveRecorderIfAny();
    }

    stopExamSpeech();
    EXAM_STATE.ignoreGuardUntil = Date.now() + 5000;
    const entry = getSpeakingEntry(recKey);
    const existingText = entry ? entry.transcript : "";

    const recorder = new B1Grader.SpeakingRecorder({
      accent: EXAM_STATE.accent,
      onInterim: (finalText, interim) => {
        const ta = document.getElementById(`speak_ta_${recKey}`);
        if (ta) ta.value = finalText + (interim ? " " + interim : "");
        const st = document.getElementById(`speak_st_${recKey}`);
        if (st) st.textContent = interim ? `Đang nghe: "${interim}"` : "Đang nghe...";
      },
      onFinal: finalText => {
        if (entry) entry.transcript = finalText;
        updateProgressDom();
      },
      onStatus: msg => {
        const st = document.getElementById(`speak_st_${recKey}`);
        if (st) st.textContent = msg;
      },
      onError: errMsg => {
        const st = document.getElementById(`speak_st_${recKey}`);
        if (st) st.textContent = "⚠️ " + errMsg;
      }
    });

    EXAM_STATE.activeRecorder = recorder;
    EXAM_STATE.activeRecKey = recKey;
    renderExam();
    await recorder.start(existingText);
  };

  global.inputSpeakingTranscript = function (recKey, val) {
    const entry = getSpeakingEntry(recKey);
    if (!entry) return;
    entry.transcript = val;
    const wcEl = document.getElementById(`speak_wc_${recKey}`);
    if (wcEl) wcEl.textContent = `${B1Grader.countWords(val)} từ`;
    updateProgressDom();
  };

  global.startSpeakingPrepTimer = function () {
    if (EXAM_STATE.prepTimerInterval) {
      clearInterval(EXAM_STATE.prepTimerInterval);
      EXAM_STATE.prepTimerInterval = null;
      EXAM_STATE.prepSecondsLeft = 0;
      renderExam();
      return;
    }
    EXAM_STATE.prepSecondsLeft = 60;
    EXAM_STATE.prepTimerInterval = setInterval(() => {
      EXAM_STATE.prepSecondsLeft--;
      const el = document.getElementById("prepCountdownText");
      if (el) el.textContent = EXAM_STATE.prepSecondsLeft > 0 ? `Còn ${EXAM_STATE.prepSecondsLeft} giây chuẩn bị...` : "⏰ Hết 1 phút chuẩn bị! Hãy bấm Ghi âm để nói.";
      if (EXAM_STATE.prepSecondsLeft <= 0) {
        clearInterval(EXAM_STATE.prepTimerInterval);
        EXAM_STATE.prepTimerInterval = null;
      }
    }, 1000);
    renderExam();
  };

  // ==================== 11. RENDER HEADER CONTROLS ====================
  function renderHeaderControls() {
    const box = document.getElementById("examHeaderStatus");
    if (!box) return;

    if (EXAM_STATE.phase === "setup") {
      box.innerHTML = `<span class="exam-badge">10 Bộ Đề Chuẩn B1 · Chấm Nói & Viết</span>`;
      return;
    }

    if (EXAM_STATE.phase === "active") {
      const prog = getTotalProgress();
      const icon = EXAM_STATE.timeMode === "unlimited" ? "⏱" : "⏳";
      const vc = EXAM_STATE.violationCount;
      const vCls = vc === 0 ? "ok" : (vc <= 3 ? "warn" : "danger");
      const shuffledTag = EXAM_STATE.examData && EXAM_STATE.examData.isShuffled ? `<span class="exam-badge purple">🔀 Đã trộn câu</span>` : "";
      box.innerHTML = `
        <span id="timerPill" class="timer-pill">${icon} <span id="timerDisplay">${EXAM_STATE.timeMode === "unlimited" ? formatTime(EXAM_STATE.totalElapsedSec) : formatTime(EXAM_STATE.remainingSec)}</span></span>
        <span id="headerProgressText" class="exam-badge">${prog.done}/${prog.total} mục</span>
        ${shuffledTag}
        <span id="proctorBadge" class="proctor-badge ${vCls}">🛡️ Cảnh báo: ${vc}/${MAX_VIOLATIONS}</span>
        <button class="action-btn" style="padding:5px 12px; font-size:0.82rem; background:#dc2626;" onclick="submitExam(false)">Nộp bài</button>
      `;
      updateTimerDom();
      return;
    }

    if (EXAM_STATE.phase === "kicked") {
      box.innerHTML = `
        <span class="proctor-badge danger">🚫 Đã thoát bài thi (${EXAM_STATE.violationCount}/${MAX_VIOLATIONS}+ vi phạm)</span>
        <a class="action-btn outline" style="padding:5px 12px; font-size:0.82rem; text-decoration:none;" href="index.html">📚 Về ôn tập</a>
      `;
      return;
    }

    if (EXAM_STATE.phase === "grading") {
      box.innerHTML = `<span class="exam-badge amber">⏳ Đang chấm điểm Viết & Nói...</span>`;
      return;
    }

    if (EXAM_STATE.phase === "review" && EXAM_STATE.gradeResult) {
      box.innerHTML = `
        <span class="exam-badge green">🏆 ${EXAM_STATE.gradeResult.totalScore} / ${EXAM_STATE.gradeResult.maxScore} điểm (${EXAM_STATE.gradeResult.scale10}/10)</span>
        <button class="action-btn outline" style="padding:5px 12px; font-size:0.82rem;" onclick="backToExamSetup()">Đổi đề / Thi lại</button>
      `;
    }
  }

  // ==================== 12. RENDER MÀN HÌNH CHỌN ĐỀ (SETUP) ====================
  function renderSetupView() {
    const bestMap = getBestScoreMap();
    const history = loadHistory();
    const savedKey = B1Grader.getGeminiKey();

    const examCards = LISTENING_TESTS.map((lt, idx) => {
      const key = `de${idx + 1}`;
      const selected = EXAM_STATE.selectedExamKey === key ? "selected" : "";
      const best = bestMap[`${key}_${EXAM_STATE.selectedMode}`];
      const topic = SPEAKING_TESTS[idx] ? SPEAKING_TESTS[idx].title.replace(/^ĐỀ NÓI \d+:\s*/i, "") : lt.subtitle;
      return `
        <button class="exam-card ${selected}" onclick="selectSetupExam('${key}')">
          <div class="exam-card-top">
            <span class="exam-card-title">Đề ${idx + 1 < 10 ? "0" + (idx + 1) : idx + 1}</span>
            ${best ? `<span class="exam-best-badge">Cao nhất: ${best.scale10}/10</span>` : ""}
          </div>
          <div class="exam-card-sub">
            <div>🎧 ${lt.part3.title.replace(/^PHẦN 3.*?:\s*/i, "")}</div>
            <div>🗣️ ${B1Grader.escapeHtml(topic)}</div>
          </div>
        </button>
      `;
    }).join("") + `
      <button class="exam-card ${EXAM_STATE.selectedExamKey === "random" ? "selected" : ""}" onclick="selectSetupExam('random')">
        <div class="exam-card-top">
          <span class="exam-card-title">🎲 Đề Trộn Ngẫu Nhiên</span>
          <span class="exam-badge purple">Mix</span>
        </div>
        <div class="exam-card-sub">Bốc ngẫu nhiên từng phần từ kho 10 đề để luyện phản xạ như đi thi thật.</div>
      </button>
    `;

    const modeCards = Object.values(MODE_CONFIG).map(m => `
      <button class="mode-card ${EXAM_STATE.selectedMode === m.id ? "selected" : ""}" onclick="selectSetupMode('${m.id}')">
        <b>${m.label}</b>
        <span>${m.desc}</span>
      </button>
    `).join("");

    const timeCards = Object.values(TIME_MULTIPLIER).map(tm => `
      <button class="sub-pill ${EXAM_STATE.timeMode === tm.id ? "active" : ""}" onclick="setTimeMode('${tm.id}')">${tm.label}</button>
    `).join("");

    const curMode = MODE_CONFIG[EXAM_STATE.selectedMode];
    const mult = TIME_MULTIPLIER[EXAM_STATE.timeMode].mult;
    const estMinutes = mult > 0 ? Math.round(curMode.minutes * mult) : null;

    const historyHtml = history.length
      ? `
        <div style="overflow-x:auto;">
          <table class="history-table">
            <thead>
              <tr><th>Đề thi</th><th>Chế độ</th><th>Điểm</th><th>Thang 10</th><th>Thời gian</th><th>Ngày làm</th></tr>
            </thead>
            <tbody>
              ${history.slice(0, 10).map(h => `
                <tr>
                  <td><b>${B1Grader.escapeHtml(h.title)}</b></td>
                  <td>${B1Grader.escapeHtml(h.modeLabel)}</td>
                  <td><b>${h.score}/${h.maxScore}</b> (${h.pct}%)</td>
                  <td><b>${h.scale10}/10</b></td>
                  <td>${formatTime(h.durationSec)}</td>
                  <td>${new Date(h.ts).toLocaleString("vi-VN")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <button class="action-btn outline" style="margin-top:10px;" onclick="clearExamHistory()">🗑 Xóa lịch sử</button>
      `
      : `<p style="color:#64748b; font-size:0.9rem;">Chưa có bài thi thử nào được lưu trên thiết bị này.</p>`;

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">1. Chọn bộ đề thi thử (10 đề chuẩn B1 + Đề ngẫu nhiên)</h2>
            <p style="font-size:0.88rem; color:#475569; margin-top:4px;">Khi thi sẽ <b>ẩn toàn bộ đáp án, bản dịch và gợi ý tiếng Việt</b> để đánh giá đúng thực lực.</p>
          </div>
          <span class="exam-badge green">LanguageTool + Web Speech API</span>
        </div>
        <div class="exam-grid">${examCards}</div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">2. Chọn kỹ năng & Quy định thời gian</h2>
        </div>
        <div class="mode-grid">${modeCards}</div>

        <div style="margin-top:14px;">
          <div style="font-weight:700; font-size:0.9rem; margin-bottom:8px;">⏱ Chế độ đếm thời gian:</div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">${timeCards}</div>
        </div>

        <div class="rule-toggles">
          <label class="rule-toggle-item">
            <input type="checkbox" ${EXAM_STATE.shuffleQuestions ? "checked" : ""} onchange="toggleShuffleQuestions(this.checked)" />
            <div>
              <b>🔀 Trộn câu hỏi &amp; đáp án (chống học vẹt)</b>
              <div style="font-size:0.8rem; color:#64748b;">Tự động đảo thứ tự câu hỏi và vị trí A/B/C/D ở Nghe P1–P2, Đọc P1–P5, Viết P1, Nói P1/P3 mỗi lần thi.</div>
            </div>
          </label>
          <label class="rule-toggle-item">
            <input type="checkbox" ${EXAM_STATE.limitListening2x ? "checked" : ""} onchange="toggleListen2x(this.checked)" />
            <div>
              <b>Giới hạn nghe tối đa 2 lần/câu</b>
              <div style="font-size:0.8rem; color:#64748b;">Mô phỏng đúng quy định phòng thi B1.</div>
            </div>
          </label>
          <div class="rule-toggle-item" style="flex-direction:column; gap:6px;">
            <b>Tùy chỉnh Đọc Part 1 & Part 2 (tùy chọn)</b>
            <div style="display:flex; gap:8px; flex-wrap:wrap; width:100%;">
              <select aria-label="Chọn Đọc Part 1" onchange="setCustomReadP1(this.value)" style="padding:4px 8px; border:1px solid #cbd5e1; border-radius:6px;">
                <option value="">P1 tự động theo đề (1–6)</option>
                ${READING_PART1_TESTS.map((t, i) => `<option value="${i}" ${EXAM_STATE.customReadP1Idx === i ? "selected" : ""}>Part 1 - Đề 0${i + 1}</option>`).join("")}
              </select>
              <select aria-label="Chọn Đọc Part 2" onchange="setCustomReadP2(this.value)" style="padding:4px 8px; border:1px solid #cbd5e1; border-radius:6px;">
                <option value="">P2 tự động theo đề (1–5)</option>
                ${READING_PART2_TESTS.map((t, i) => `<option value="${i}" ${EXAM_STATE.customReadP2Idx === i ? "selected" : ""}>Part 2 - Đề 0${i + 1}</option>`).join("")}
              </select>
            </div>
          </div>
        </div>

        <div class="proctor-rules-box">
          <b>🛡️ Quy chế giám sát phòng thi thử:</b>
          <ul style="margin:6px 0 0 18px; padding:0;">
            <li>Trên <b>máy tính</b>: tự động bật <b>Toàn màn hình</b> (nhấn ESC sẽ nhận cảnh báo) và theo dõi khi rời tab hoặc chuyển ứng dụng.</li>
            <li>Trên <b>iPad / Điện thoại</b>: bạn có thể xoay dọc/ngang và dùng bàn phím thoải mái; chỉ tính cảnh báo khi bạn <b>chuyển sang tab/ứng dụng khác</b> hoặc bấm nút thoát trang.</li>
            <li>Vi phạm <b>1–5 lần</b> sẽ nhận hộp cảnh báo; nếu vi phạm <b>quá 5 lần (lần thứ 6)</b> bài thi sẽ bị <b>thoát ngay lập tức</b> và yêu cầu bạn quay về <b>ôn tập thêm</b>.</li>
          </ul>
        </div>

        <div class="setup-start-row">
          <div style="font-size:0.92rem; color:#334155;">
            Đã chọn: <b>${EXAM_STATE.selectedExamKey === "random" ? "Đề Trộn Ngẫu Nhiên" : EXAM_STATE.selectedExamKey.toUpperCase()}</b> ·
            <b>${curMode.label}</b> ·
            ${estMinutes ? `Thời gian: <b>${estMinutes} phút</b>` : "<b>Không giới hạn giờ</b>"} ·
            Tổng điểm: <b>${curMode.maxScore} điểm</b>
          </div>
          <button class="start-exam-btn" onclick="startExam()">▶ Bắt đầu làm bài thi</button>
        </div>
      </div>

      <details class="card">
        <summary>🤖 Cài đặt chấm Nói & Viết nâng cao (LanguageTool miễn phí mặc định + Tùy chọn Gemini AI)</summary>
        <div style="margin-top:10px; font-size:0.9rem; color:#334155; line-height:1.6;">
          <p>• Mặc định hệ thống tự chấm Viết &amp; Nói bằng bộ tiêu chí B1 kết hợp <b>LanguageTool</b> (<a href="https://github.com/languagetool-org/languagetool" target="_blank" rel="noopener">github.com/languagetool-org/languagetool</a>) và <b>Web Speech API</b>, hoàn toàn miễn phí không cần đăng nhập.</p>
          <p>• Ngoài ra bạn có thể dán <b>Gemini API Key</b> cá nhân (lưu cục bộ trên trình duyệt) để nhận thêm nhận xét chi tiết từng câu bằng AI sau khi nộp bài:</p>
          <div class="gemini-key-bar">
            <input id="geminiKeyInput" type="password" placeholder="Dán Gemini API Key (tùy chọn)..." value="${B1Grader.escapeHtml(savedKey)}" />
            <button class="action-btn outline" onclick="saveGeminiApiKeyFromUI()">Lưu Key</button>
            <span id="geminiKeyMsg" style="font-size:0.84rem; color:#047857;"></span>
          </div>
        </div>
      </details>

      <details class="card">
        <summary>📊 Lịch sử thi thử gần đây (${history.length} lượt)</summary>
        <div style="margin-top:10px;">${historyHtml}</div>
      </details>
    `;
  }

  // ==================== 12B. GIÁM SÁT THI & SPLIT-PANE HELPERS ====================
  function requestExamFullscreen() {
    try {
      const docEl = typeof document !== "undefined" ? document.documentElement : null;
      if (docEl && typeof docEl.requestFullscreen === "function") {
        const res = docEl.requestFullscreen();
        if (res && typeof res.catch === "function") res.catch(() => {});
      }
    } catch (_) {}
  }

  function exitExamFullscreen() {
    try {
      if (typeof document !== "undefined" && document.fullscreenElement && typeof document.exitFullscreen === "function") {
        const res = document.exitFullscreen();
        if (res && typeof res.catch === "function") res.catch(() => {});
      }
    } catch (_) {}
  }

  function showProctorToast(msg) {
    if (typeof document === "undefined" || !document.body) return;
    let el = document.getElementById("proctorToastEl");
    if (!el && document.createElement) {
      el = document.createElement("div");
      el.id = "proctorToastEl";
      el.className = "proctor-toast";
      document.body.appendChild(el);
    }
    if (!el) return;
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => { el.style.display = "none"; }, 2600);
  }

  function updateProctorBadgeDom() {
    const badge = document.getElementById("proctorBadge");
    if (!badge) return;
    const vc = EXAM_STATE.violationCount;
    badge.className = "proctor-badge " + (vc === 0 ? "ok" : (vc <= 3 ? "warn" : "danger"));
    badge.textContent = `🛡️ Cảnh báo: ${vc}/${MAX_VIOLATIONS}`;
  }

  function renderProctorModal() {
    if (typeof document === "undefined") return;
    const root = document.getElementById("proctorModalRoot");
    if (!root) return;
    if (!EXAM_STATE.proctorWarningOpen || EXAM_STATE.phase !== "active") {
      root.innerHTML = "";
      return;
    }
    const vc = EXAM_STATE.violationCount;
    const remaining = Math.max(0, MAX_VIOLATIONS - vc);
    root.innerHTML = `
      <div class="proctor-modal-backdrop">
        <div class="proctor-modal" role="alertdialog" aria-modal="true">
          <div style="font-size:2rem; line-height:1;">⚠️</div>
          <h3 style="color:#b91c1c; margin:8px 0 4px;">CẢNH BÁO VI PHẠM QUY CHẾ THI</h3>
          <div class="proctor-count-big">Lần ${vc} / ${MAX_VIOLATIONS}</div>
          <p style="font-size:0.95rem; color:#1e293b; background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:10px 12px; margin-bottom:12px;">
            <b>Hành vi vừa phát hiện:</b> ${B1Grader.escapeHtml(EXAM_STATE.lastViolationReason || "Rời khỏi màn hình phòng thi")}
          </p>
          <p style="font-size:0.9rem; color:${vc >= MAX_VIOLATIONS ? "#b91c1c" : "#475569"}; font-weight:${vc >= MAX_VIOLATIONS ? "800" : "600"}; margin-bottom:16px;">
            ${vc >= MAX_VIOLATIONS
              ? "🚨 ĐÂY LÀ CẢNH BÁO CUỐI CÙNG (5/5)! Nếu tiếp tục rời màn hình hoặc thoát thêm 1 lần nữa, bài thi sẽ bị thoát ngay và bạn cần ôn tập thêm!"
              : `Bạn còn <b>${remaining}</b> lần cảnh báo. Nếu vi phạm quá ${MAX_VIOLATIONS} lần, hệ thống sẽ tự động thoát bài thi!`}
          </p>
          <button type="button" class="start-exam-btn" style="background:#dc2626;" onclick="dismissProctorWarning()">${isTouchMobileDevice() ? "↩ Quay lại làm bài" : "↩ Quay lại làm bài (Toàn màn hình)"}</button>
        </div>
      </div>
    `;
  }

  function terminateExamForViolations(reason) {
    clearProctorDebounceTimers();
    stopExamSpeech();
    stopTimers();
    stopActiveRecorderIfAny();
    exitExamFullscreen();

    const prog = getTotalProgress();
    EXAM_STATE.proctorWarningOpen = false;
    EXAM_STATE.phase = "kicked";
    EXAM_STATE.kickedMeta = {
      reason,
      totalViolations: EXAM_STATE.violationCount,
      elapsedSec: EXAM_STATE.totalElapsedSec,
      answeredDone: prog.done,
      answeredTotal: prog.total
    };
    renderProctorModal();
    renderHeaderControls();
    renderExam();
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function recordExamViolation(reason, options = {}) {
    if (EXAM_STATE.phase !== "active") return false;
    const now = typeof options.now === "number" ? options.now : Date.now();
    if (!options.force && now < EXAM_STATE.ignoreGuardUntil) return false;
    if (now - EXAM_STATE.lastViolationTs < 1500) return false;

    EXAM_STATE.lastViolationTs = now;
    EXAM_STATE.violationCount += 1;
    EXAM_STATE.lastViolationReason = reason;
    EXAM_STATE.violationLog.push({
      count: EXAM_STATE.violationCount,
      time: new Date(now).toLocaleTimeString("vi-VN"),
      elapsedSec: EXAM_STATE.totalElapsedSec,
      reason
    });

    stopExamSpeech();
    updateProctorBadgeDom();

    if (EXAM_STATE.violationCount > MAX_VIOLATIONS) {
      terminateExamForViolations(reason);
      return true;
    }

    EXAM_STATE.proctorWarningOpen = true;
    renderProctorModal();
    return true;
  }

  global.dismissProctorWarning = function () {
    EXAM_STATE.proctorWarningOpen = false;
    EXAM_STATE.isWindowAway = false;
    EXAM_STATE.hiddenAt = 0;
    EXAM_STATE.ignoreGuardUntil = Date.now() + 900;
    renderProctorModal();
    if (!isTouchMobileDevice()) {
      requestExamFullscreen();
    }
  };

  function renderKickedView() {
    const meta = EXAM_STATE.kickedMeta || {
      reason: EXAM_STATE.lastViolationReason,
      totalViolations: EXAM_STATE.violationCount,
      elapsedSec: EXAM_STATE.totalElapsedSec,
      answeredDone: 0,
      answeredTotal: 0
    };
    const rows = EXAM_STATE.violationLog.map(v => `
      <tr>
        <td><b>Lần ${v.count}</b></td>
        <td>${B1Grader.escapeHtml(v.time)}</td>
        <td>${formatTime(v.elapsedSec)}</td>
        <td>${B1Grader.escapeHtml(v.reason)}</td>
      </tr>
    `).join("");

    return `
      <div class="card kicked-card">
        <div style="font-size:2.6rem; line-height:1;">🚫</div>
        <h2 style="color:#991b1b; margin:10px 0 8px;">BÀI THI ĐÃ BỊ THOÁT DO VI PHẠM QUÁ ${MAX_VIOLATIONS} LẦN</h2>
        <p style="font-size:1rem; color:#7f1d1d; max-width:660px; margin:0 auto 14px; line-height:1.6;">
          Bạn đã thoát phòng thi hoặc thao tác bên ngoài màn hình quá ${MAX_VIOLATIONS} lần cho phép (<b>${meta.totalViolations} lần</b>).
          Hệ thống đã kết thúc lượt thi này — <b>bạn cần ôn tập thêm</b> trước khi quay lại thi thử!
        </p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-bottom:16px;">
          <span class="exam-badge">⏱ Đã làm: ${formatTime(meta.elapsedSec)}</span>
          <span class="exam-badge">📝 Hoàn thành: ${meta.answeredDone}/${meta.answeredTotal} mục</span>
          <span class="proctor-badge danger">⚠️ Tổng vi phạm: ${meta.totalViolations} lần</span>
        </div>

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-bottom:18px;">
          <a class="start-exam-btn" href="index.html" style="text-decoration:none; background:#16a34a;">📚 Quay về trang Ôn tập thêm</a>
          <button type="button" class="action-btn outline" style="padding:10px 18px;" onclick="backToExamSetup()">🔄 Chọn đề thi thử lại</button>
        </div>

        ${rows ? `
          <div style="text-align:left; margin-top:12px;">
            <b style="color:#991b1b;">📋 Nhật ký cảnh báo vi phạm:</b>
            <div style="overflow-x:auto;">
              <table class="violation-log-table">
                <thead><tr><th>Lần</th><th>Thời điểm</th><th>Thời gian thi</th><th>Lý do ghi nhận</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderExamSplit({ id, leftTitle, leftTools = "", leftBody, rightTitle, rightTools = "", rightBody, mobileLabel = "📖 Xem đề / bài đọc" }) {
    EXAM_MOBILE_STIM[id] = { title: leftTitle, body: leftBody };
    return `
      <div class="split-workspace ${EXAM_STATE.splitLayout ? "" : "stacked"}">
        <section class="split-pane sticky-pane" data-pane-id="${id}_left">
          <div class="split-pane-head">
            <div class="split-pane-title">${leftTitle}</div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">${leftTools}</div>
          </div>
          <div class="split-pane-body">${leftBody}</div>
        </section>
        <section class="split-pane" data-pane-id="${id}_right">
          <div class="split-pane-head">
            <div class="split-pane-title">${rightTitle}</div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">${rightTools}</div>
          </div>
          <div class="split-pane-body">${rightBody}</div>
        </section>
      </div>
      <button type="button" class="mobile-stim-fab" onclick="openExamMobileStim('${id}')">${mobileLabel}</button>
    `;
  }

  function renderExamLayoutBtn() {
    return `<button type="button" class="action-btn outline" style="padding:4px 10px; font-size:0.8rem;" onclick="toggleExamSplitLayout()">${EXAM_STATE.splitLayout ? "◫ Chia 2 cột" : "☰ Xếp dọc"}</button>`;
  }

  global.toggleExamSplitLayout = function () {
    EXAM_STATE.splitLayout = !EXAM_STATE.splitLayout;
    renderExam();
  };

  global.openExamMobileStim = function (id) {
    if (typeof document === "undefined") return;
    const entry = EXAM_MOBILE_STIM[id];
    if (!entry) return;
    let root = document.getElementById("mobileStimRoot");
    if (!root && document.body && document.createElement) {
      root = document.createElement("div");
      root.id = "mobileStimRoot";
      document.body.appendChild(root);
    }
    if (!root) return;
    root.innerHTML = `
      <div class="mobile-stim-modal-backdrop" onclick="if(event.target===this) closeExamMobileStim()">
        <div class="mobile-stim-modal">
          <div class="mobile-stim-modal-head">
            <b>${entry.title}</b>
            <button type="button" class="action-btn outline" style="padding:4px 10px;" onclick="closeExamMobileStim()">✕ Đóng</button>
          </div>
          <div>${entry.body}</div>
        </div>
      </div>
    `;
  };

  global.closeExamMobileStim = function () {
    if (typeof document === "undefined") return;
    const root = document.getElementById("mobileStimRoot");
    if (root) root.innerHTML = "";
  };

  // ==================== 13. RENDER PHÒNG THI ĐANG LÀM BÀI ====================
  function renderSkillStepper() {
    const ed = EXAM_STATE.examData;
    return `
      <div class="exam-stepper">
        ${ed.skills.map(sk => {
          const p = getSkillProgress(sk);
          return `
            <button class="stepper-btn ${EXAM_STATE.activeSkill === sk ? "active" : ""}" onclick="switchExamSkill('${sk}')">
              <b>${SKILL_LABEL[sk]}</b>
              <small id="stepper_prog_${sk}">${p.done}/${p.total} đã làm</small>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderQuestionNav(items) {
    return `
      <div class="q-nav-panel">
        <div class="q-nav-head">
          <b>Danh sách câu hỏi (${items.length} câu)</b>
          <span style="color:#64748b;">Đen: đã làm · Viền vàng: đánh dấu xem lại</span>
        </div>
        <div class="q-nav-grid">
          ${items.map(it => {
            const done = Boolean((EXAM_STATE.answers[it.key] || "").trim());
            const flagged = Boolean(EXAM_STATE.flagged[it.key]);
            return `<button id="navbtn_${it.key}" class="q-nav-btn ${done ? "done" : ""} ${flagged ? "flagged" : ""}" onclick="scrollToExamQuestion('${it.key}')">${it.label}</button>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderExamMCQBox(key, q, opts, audioSource, isPictureCols = false) {
    const uAns = EXAM_STATE.answers[key] || "";
    const flagged = Boolean(EXAM_STATE.flagged[key]);
    const playCount = EXAM_STATE.playCounts[key] || 0;
    const lockedAudio = EXAM_STATE.limitListening2x && playCount >= 2;
    const encodedAudio = encodeURIComponent(audioSource || "").replace(/'/g, "%27");

    const optsHtml = opts.map(o => `
      <button type="button" data-opt="${o.key}" class="opt-btn ${uAns === o.key ? "exam-selected" : ""}" onclick="pickExamOption('${key}', '${o.key}')">
        <span>${B1Grader.escapeHtml(o.text)}</span>
      </button>
    `).join("");

    return `
      <div id="qbox_${key}" class="question-box">
        <div class="q-header">
          <div class="q-title-en">${B1Grader.escapeHtml(q.question || `Question ${q.qNum}`)}</div>
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            ${audioSource ? `
              <button id="playbtn_${key}" class="tts-btn" ${lockedAudio ? "disabled" : ""} onclick="playListeningWithLimit('${key}', '${encodedAudio}')">▶ Nghe</button>
              ${EXAM_STATE.limitListening2x ? `<span id="playcount_${key}" class="play-limit-badge">Đã nghe ${playCount}/2</span>` : ""}
            ` : ""}
            <button id="flagbtn_${key}" class="flag-btn ${flagged ? "flagged" : ""}" onclick="toggleFlagQuestion('${key}')">${flagged ? "⚑ Đã đánh dấu" : "⚐ Đánh dấu"}</button>
          </div>
        </div>

        ${q.image ? `<div class="q-image-wrap"><img src="${q.image}" alt="Question ${q.qNum}" /></div>` : ""}

        ${q.signText ? `
          <div class="transcript-box" style="margin-bottom:10px; background:#f8fafc;">
            <div class="transcript-en"><b>📌 Nội dung biển báo / tin nhắn:</b>\n${B1Grader.escapeHtml(q.signText)}</div>
          </div>
        ` : ""}

        <div class="options-grid ${isPictureCols ? "cols-3" : ""}">${optsHtml}</div>
      </div>
    `;
  }

  function renderActiveListening() {
    const l = EXAM_STATE.examData.listening;
    const navItems = [
      ...l.part1.map(q => ({ key: `l_p1_${q.qNum}`, label: String(q.qNum) })),
      ...l.part2.map(q => ({ key: `l_p2_${q.qNum}`, label: String(q.qNum) })),
      ...l.part3.blanks.map(b => ({ key: `l_p3_${b.qNum}`, label: String(b.qNum) }))
    ];

    const p1Html = l.part1.map(q =>
      renderExamMCQBox(`l_p1_${q.qNum}`, q, q.options.map(cleanPictureOption), q.transcript || "", true)
    ).join("");

    const p2Html = l.part2.map(q =>
      renderExamMCQBox(`l_p2_${q.qNum}`, q, q.options.map(cleanMCQOption), q.transcript || "", false)
    ).join("");

    const p3 = l.part3;
    const p3Key = "l_p3_full";
    const p3Count = EXAM_STATE.playCounts[p3Key] || 0;
    const p3Locked = EXAM_STATE.limitListening2x && p3Count >= 2;
    const p3AudioText = buildListeningP3AudioText(p3);
    const encodedP3 = encodeURIComponent(p3AudioText).replace(/'/g, "%27");

    const p3LivePassage = B1Grader.escapeHtml(p3.textWithBlanks).replace(/\((\d+)\)\s*[_…\.]+/g, (full, numStr) => {
      const qNum = Number(numStr);
      const val = (EXAM_STATE.answers[`l_p3_${qNum}`] || "").trim();
      return `<button type="button" id="exam_lp3_slot_${qNum}" class="cloze-slot-btn ${val ? "answered" : ""}" onclick="scrollToExamQuestion('l_p3_${qNum}')">(${qNum}) ${val ? B1Grader.escapeHtml(val) : "____"}</button>`;
    }).replace(/\n/g, "<br>");

    const blanksHtml = p3.blanks.map(b => {
      const k = `l_p3_${b.qNum}`;
      const val = EXAM_STATE.answers[k] || "";
      const flagged = Boolean(EXAM_STATE.flagged[k]);
      return `
        <div id="qbox_${k}" class="question-box" style="padding:11px 12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
            <span class="exam-badge">Câu ${b.qNum}</span>
            <span style="font-size:0.86rem; color:#334155; flex:1;">${B1Grader.escapeHtml(b.context.replace(/\[.*?\]/, "[ ... ]"))}</span>
            <button id="flagbtn_${k}" class="flag-btn ${flagged ? "flagged" : ""}" onclick="toggleFlagQuestion('${k}')">${flagged ? "⚑" : "⚐"}</button>
          </div>
          <input type="text" class="blank-input" style="max-width:260px;" placeholder="Nhập từ (${b.qNum})..."
            value="${B1Grader.escapeHtml(val)}"
            oninput="inputExamBlank('${k}', this.value)" />
        </div>
      `;
    }).join("");

    const p3SplitHtml = renderExamSplit({
      id: "exam_listening_p3",
      leftTitle: `🎧 ${B1Grader.escapeHtml(p3.title)} (12 điểm)`,
      leftTools: `
        <button id="playbtn_${p3Key}" class="tts-btn" ${p3Locked ? "disabled" : ""} onclick="playListeningWithLimit('${p3Key}', '${encodedP3}')">▶ Nghe bài nói</button>
        ${EXAM_STATE.limitListening2x ? `<span id="playcount_${p3Key}" class="play-limit-badge">Đã nghe ${p3Count}/2</span>` : ""}
      `,
      leftBody: `
        <p style="font-size:0.86rem; color:#475569; margin-bottom:10px;">${B1Grader.escapeHtml(p3.instruction)}</p>
        <div class="passage-col">${p3LivePassage}</div>
      `,
      rightTitle: "⌨️ Điền 12 từ vào chỗ trống (14–25)",
      rightTools: renderExamLayoutBtn(),
      rightBody: blanksHtml,
      mobileLabel: "🎧 Xem đoạn nghe"
    });

    const curPart = EXAM_STATE.activePart.listening || "p1";
    let partContent = "";
    if (curPart === "p1") {
      partContent = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">PHẦN 1 (Câu 1–7): Nghe &amp; Chọn tranh A, B, C (7 điểm)</h3>
          </div>
          ${p1Html}
        </div>
      `;
    } else if (curPart === "p2") {
      partContent = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">PHẦN 2 (Câu 8–13): Nghe hội thoại &amp; Chọn A, B, C (6 điểm)</h3>
          </div>
          ${p2Html}
        </div>
      `;
    } else {
      partContent = p3SplitHtml;
    }

    return `
      ${renderQuestionNav(navItems)}
      ${renderExamPartTabs("listening")}
      ${partContent}
      ${renderExamPartFooter("listening")}
    `;
  }

  function renderActiveReading() {
    const r = EXAM_STATE.examData.reading;
    const navItems = [
      ...r.p1.questions.map(q => ({ key: `r_p1_${q.qNum}`, label: `1.${q.qNum}` })),
      ...r.p2.questions.map(q => ({ key: `r_p2_${q.qNum}`, label: `2.${q.qNum}` })),
      ...r.p3.questions.map(q => ({ key: `r_p3_${q.qNum}`, label: `3.${q.qNum}` })),
      ...r.p4.questions.map(q => ({ key: `r_p4_${q.qNum}`, label: `4.${q.qNum}` })),
      ...r.p5.questions.map(q => ({ key: `r_p5_${q.qNum}`, label: `5.${q.qNum}` }))
    ];

    const p1Html = r.p1.questions.map(q =>
      renderExamMCQBox(`r_p1_${q.qNum}`, q, q.options.map(cleanMCQOption), "", false)
    ).join("");

    const p2Passages = r.p2.passages.map(p => `
      <div class="question-box" style="border-left:4px solid #2563eb;">
        <b style="color:#1e3a8a;">${B1Grader.escapeHtml(p.title)}</b>
        <div style="margin-top:6px; font-size:0.93rem;">${B1Grader.escapeHtml(p.text)}</div>
      </div>
    `).join("");

    const p2Questions = r.p2.questions.map(q => {
      const key = `r_p2_${q.qNum}`;
      const uAns = EXAM_STATE.answers[key] || "";
      const flagged = Boolean(EXAM_STATE.flagged[key]);
      const btns = ["A", "B", "C", "D", "E"].map(letter => `
        <button type="button" data-opt="${letter}" class="opt-btn ${uAns === letter ? "exam-selected" : ""}" style="justify-content:center;" onclick="pickExamOption('${key}', '${letter}')">Đoạn ${letter}</button>
      `).join("");
      return `
        <div id="qbox_${key}" class="question-box">
          <div class="q-header">
            <div class="q-title-en">${B1Grader.escapeHtml(q.text)}</div>
            <button id="flagbtn_${key}" class="flag-btn ${flagged ? "flagged" : ""}" onclick="toggleFlagQuestion('${key}')">${flagged ? "⚑ Đã đánh dấu" : "⚐ Đánh dấu"}</button>
          </div>
          <div class="options-grid cols-5">${btns}</div>
        </div>
      `;
    }).join("");

    const p3Questions = r.p3.questions.map(q => {
      const key = `r_p3_${q.qNum}`;
      const uAns = EXAM_STATE.answers[key] || "";
      const flagged = Boolean(EXAM_STATE.flagged[key]);
      return `
        <div id="qbox_${key}" class="question-box">
          <div class="q-header">
            <div class="q-title-en">${B1Grader.escapeHtml(q.text)}</div>
            <button id="flagbtn_${key}" class="flag-btn ${flagged ? "flagged" : ""}" onclick="toggleFlagQuestion('${key}')">${flagged ? "⚑ Đã đánh dấu" : "⚐ Đánh dấu"}</button>
          </div>
          <div class="options-grid cols-3">
            <button type="button" data-opt="T" class="opt-btn ${uAns === "T" ? "exam-selected" : ""}" onclick="pickExamOption('${key}', 'T')">T - TRUE</button>
            <button type="button" data-opt="F" class="opt-btn ${uAns === "F" ? "exam-selected" : ""}" onclick="pickExamOption('${key}', 'F')">F - FALSE</button>
          </div>
        </div>
      `;
    }).join("");

    const p4Questions = r.p4.questions.map(q =>
      renderExamMCQBox(`r_p4_${q.qNum}`, q, q.options.map(cleanMCQOption), "", false)
    ).join("");

    const p5Questions = r.p5.questions.map(q =>
      renderExamMCQBox(
        `r_p5_${q.qNum}`,
        { qNum: q.qNum, question: `Chỗ trống (${q.qNum})` },
        q.options.map(cleanMCQOption),
        "",
        true
      )
    ).join("");

    const p5OptWordMap = {};
    r.p5.questions.forEach(q => {
      const m = {};
      q.options.map(cleanMCQOption).forEach(o => {
        m[o.key] = o.text.replace(/^[A-D]\.\s*/, "").trim();
      });
      p5OptWordMap[q.qNum] = m;
    });

    const p5InteractivePassage = B1Grader.escapeHtml(r.p5.passage).replace(/\((\d+)\)\s*[.…]+/g, (full, numStr) => {
      const qNum = Number(numStr);
      const uAns = EXAM_STATE.answers[`r_p5_${qNum}`] || "";
      const word = uAns && p5OptWordMap[qNum] ? (p5OptWordMap[qNum][uAns] || uAns) : "";
      return `<button type="button" id="exam_rp5_slot_${qNum}" class="cloze-slot-btn ${word ? "answered" : ""}" onclick="scrollToExamQuestion('r_p5_${qNum}')">(${qNum}) ${word ? B1Grader.escapeHtml(word) : "____"}</button>`;
    }).replace(/\n/g, "<br>");

    const p2LeftJump = `<div class="quick-jump-bar">` + r.p2.passages.map(p =>
      `<button type="button" class="q-jump-pill" onclick="const el=document.getElementById('exam_p2_p_${p.key}'); if(el) el.scrollIntoView({behavior:'smooth',block:'nearest'});">Đoạn ${p.key}</button>`
    ).join("") + `</div>`;

    const p2PassagesWithIds = r.p2.passages.map(p => `
      <div id="exam_p2_p_${p.key}" class="question-box" style="border-left:4px solid #2563eb;">
        <b style="color:#1e3a8a;">${B1Grader.escapeHtml(p.title)}</b>
        <div style="margin-top:6px; font-size:0.93rem;">${B1Grader.escapeHtml(p.text)}</div>
      </div>
    `).join("");

    const curPart = EXAM_STATE.activePart.reading || "p1";
    let partContent = "";
    if (curPart === "p1") {
      partContent = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">PHẦN 1 (5 điểm): Đọc biển báo / tin nhắn — ${B1Grader.escapeHtml(r.p1.title)}</h3>
          </div>
          ${p1Html}
        </div>
      `;
    } else if (curPart === "p2") {
      partContent = renderExamSplit({
        id: "exam_read_p2",
        leftTitle: `PHẦN 2 (5 điểm): 5 đoạn văn A–E`,
        leftBody: `${p2LeftJump}${p2PassagesWithIds}`,
        rightTitle: `Ghép 5 người (${B1Grader.escapeHtml(r.p2.title)})`,
        rightTools: renderExamLayoutBtn(),
        rightBody: p2Questions,
        mobileLabel: "📄 Xem 5 đoạn A–E"
      });
    } else if (curPart === "p3") {
      partContent = renderExamSplit({
        id: "exam_read_p3",
        leftTitle: `PHẦN 3 (5 điểm): Bài đọc Đúng/Sai`,
        leftBody: `<div class="passage-col">${B1Grader.escapeHtml(r.p3.passage).replace(/\n/g, "<br>")}</div>`,
        rightTitle: `10 câu True/False (${B1Grader.escapeHtml(r.p3.title)})`,
        rightTools: renderExamLayoutBtn(),
        rightBody: p3Questions,
        mobileLabel: "📖 Xem bài đọc Part 3"
      });
    } else if (curPart === "p4") {
      partContent = renderExamSplit({
        id: "exam_read_p4",
        leftTitle: `PHẦN 4 (5 điểm): Bài đọc hiểu`,
        leftBody: `<div class="passage-col">${B1Grader.escapeHtml(r.p4.passage).replace(/\n/g, "<br>")}</div>`,
        rightTitle: `5 câu trắc nghiệm (${B1Grader.escapeHtml(r.p4.title)})`,
        rightTools: renderExamLayoutBtn(),
        rightBody: p4Questions,
        mobileLabel: "📖 Xem bài đọc Part 4"
      });
    } else {
      partContent = renderExamSplit({
        id: "exam_read_p5",
        leftTitle: `PHẦN 5 (10 điểm): Đoạn điền từ 1–10`,
        leftBody: `<div class="passage-col"><div style="font-size:0.82rem; color:#475569; margin-bottom:8px;">💡 Bấm số (N) để nhảy nhanh tới câu tương ứng:</div>${p5InteractivePassage}</div>`,
        rightTitle: `Chọn từ 1–10 (${B1Grader.escapeHtml(r.p5.title)})`,
        rightTools: renderExamLayoutBtn(),
        rightBody: p5Questions,
        mobileLabel: "📄 Xem đoạn điền từ"
      });
    }

    return `
      ${renderQuestionNav(navItems)}
      ${renderExamPartTabs("reading")}
      ${partContent}
      ${renderExamPartFooter("reading")}
    `;
  }

  function renderActiveWriting() {
    const w = EXAM_STATE.examData.writing;
    const w2Val = EXAM_STATE.answers["w_p2"] || "";
    const w3Val = EXAM_STATE.answers["w_p3"] || "";
    const wc2 = B1Grader.countWords(w2Val);
    const wc3 = B1Grader.countWords(w3Val);

    const p1Html = w.p1.questions.map(q => {
      const k = `w_p1_${q.qNum}`;
      const val = EXAM_STATE.answers[k] || "";
      return `
        <div id="qbox_${k}" class="question-box">
          <div class="q-title-en">${B1Grader.escapeHtml(q.original)}</div>
          <div style="margin:8px 0; padding:10px 12px; background:#fff; border:1px solid #cbd5e1; border-radius:8px; font-weight:700; color:#1e3a8a;">
            👉 ${B1Grader.escapeHtml(q.rewritePrefix)}
            <input type="text" class="blank-input" style="display:inline-block; width:210px; margin:0 6px; padding:4px 8px;"
              placeholder="Gõ tối đa 3 từ..."
              value="${B1Grader.escapeHtml(val)}"
              oninput="inputExamBlank('${k}', this.value)" />
            ${B1Grader.escapeHtml(q.rewriteSuffix)}
          </div>
        </div>
      `;
    }).join("");

    const minW2 = w.p2.minWords || 80;
    const minW3 = w.p3.minWords || 180;
    const maxW3 = Math.max(minW3 + 40, 200);
    const label3 = w.p3.id === "w_p3_t1" ? "150–200 từ" : `≥ ${minW3} từ`;

    const w2Split = renderExamSplit({
      id: "exam_write_p2",
      leftTitle: `PHẦN 2 (5 điểm): Đề bài Email`,
      leftTools: `<span class="exam-badge">${B1Grader.escapeHtml(w.p2.type)} · ≥ 80–90 từ</span>`,
      leftBody: `
        <div style="font-weight:700; margin-bottom:8px;">${B1Grader.escapeHtml(w.p2.title)}</div>
        <div class="passage-col">${B1Grader.escapeHtml(w.p2.prompt)}</div>
      `,
      rightTitle: "✉️ Soạn Email trả lời",
      rightTools: renderExamLayoutBtn(),
      rightBody: `
        <textarea class="practice-textarea" style="min-height:220px;" placeholder="Write your email here (Dear ...,)..."
          oninput="inputExamDraft('w_p2', this.value, 'exam_wc_p2', ${minW2}, 120)">${B1Grader.escapeHtml(w2Val)}</textarea>
        <div class="word-count-bar" id="exam_wc_p2">
          <span>Số từ: <b>${wc2}</b> (Mục tiêu: ≥ ${minW2}–90 từ)</span>
          <span style="color:${wc2 >= minW2 ? "#15803d" : "#b45309"};">${wc2 >= minW2 ? "✅ Đủ số từ tối thiểu" : `Còn thiếu ${minW2 - wc2} từ`}</span>
        </div>
      `,
      mobileLabel: "✉️ Xem đề Email"
    });

    const w3Split = renderExamSplit({
      id: "exam_write_p3",
      leftTitle: `PHẦN 3 (15 điểm): Đề bài Đoạn văn`,
      leftTools: `<span class="exam-badge green">${B1Grader.escapeHtml(w.p3.title)}</span>`,
      leftBody: `
        <div style="font-size:0.86rem; color:#475569; margin-bottom:8px;">Yêu cầu: Viết liền 1 đoạn văn (${label3}, không xuống dòng).</div>
        <div class="passage-col">${B1Grader.escapeHtml(w.p3.prompt)}</div>
      `,
      rightTitle: `📝 Soạn Đoạn văn (${label3})`,
      rightTools: renderExamLayoutBtn(),
      rightBody: `
        <textarea class="practice-textarea" style="min-height:250px;" placeholder="Write a single paragraph (${label3})..."
          oninput="inputExamDraft('w_p3', this.value, 'exam_wc_p3', ${minW3}, ${maxW3})">${B1Grader.escapeHtml(w3Val)}</textarea>
        <div class="word-count-bar" id="exam_wc_p3">
          <span>Số từ: <b>${wc3}</b> (Mục tiêu: ${label3})</span>
          <span style="color:${wc3 >= minW3 ? "#15803d" : "#b45309"};">${wc3 >= minW3 ? "✅ Đủ số từ tối thiểu" : `Còn thiếu ${minW3 - wc3} từ`}</span>
        </div>
      `,
      mobileLabel: "📝 Xem đề Đoạn văn"
    });

    const curPart = EXAM_STATE.activePart.writing || "p1";
    let partContent = "";
    if (curPart === "p1") {
      partContent = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">PHẦN 1 (5 điểm): Viết lại câu (No more than 3 words)</h3>
          </div>
          ${p1Html}
        </div>
      `;
    } else if (curPart === "p2") {
      partContent = w2Split;
    } else {
      partContent = w3Split;
    }

    return `
      ${renderExamPartTabs("writing")}
      ${partContent}
      ${renderExamPartFooter("writing")}
    `;
  }

  function renderSpeakRecUnit(recKey, titleEn, audioText, minWordsHint) {
    const entry = getSpeakingEntry(recKey) || { transcript: "", durationSec: 0, usedMic: false };
    const isRec = EXAM_STATE.activeRecKey === recKey;
    const audioUrl = EXAM_STATE.audioUrls[recKey];
    const encodedQ = encodeURIComponent(audioText || "").replace(/'/g, "%27");
    const wc = B1Grader.countWords(entry.transcript);

    return `
      <div class="question-box">
        <div class="q-header">
          <div class="q-title-en">${B1Grader.escapeHtml(titleEn)}</div>
          ${audioText ? `<button class="tts-btn" onclick="playSpeakingPrompt('${encodedQ}')">🔊 Nghe giám khảo</button>` : ""}
        </div>

        <div class="rec-box">
          <div class="rec-controls">
            <button class="rec-btn ${isRec ? "recording" : ""}" onclick="toggleSpeakingRecord('${recKey}')">
              ${isRec ? "⏹ Dừng nói" : "🎤 Bắt đầu nói"}
            </button>
            <span id="speak_st_${recKey}" class="rec-status">
              ${isRec ? "Đang thu âm..." : (entry.durationSec ? `Đã thu ${entry.durationSec}s` : "Bấm Ghi âm hoặc gõ câu trả lời bên dưới")}
            </span>
            <span id="speak_wc_${recKey}" class="exam-badge">${wc} từ · ${minWordsHint}</span>
          </div>

          <textarea id="speak_ta_${recKey}" class="live-transcript"
            placeholder="Nội dung nhận diện giọng nói sẽ hiện ở đây (bạn có thể sửa chính tả hoặc tự gõ nếu không có micro)..."
            oninput="inputSpeakingTranscript('${recKey}', this.value)">${B1Grader.escapeHtml(entry.transcript)}</textarea>

          ${audioUrl ? `<div style="margin-top:8px;"><audio controls src="${audioUrl}" style="width:100%; height:34px;"></audio></div>` : ""}
        </div>
      </div>
    `;
  }

  function renderActiveSpeaking() {
    const s = EXAM_STATE.examData.speaking;
    const srSupported = B1Grader.isSpeechRecognitionSupported();

    const p1Html = s.part1.map((q, idx) =>
      renderSpeakRecUnit(`p1_${idx}`, `Câu ${idx + 1}: ${q.q}`, q.q, "Gợi ý >= 10 từ")
    ).join("");

    const p2Html = renderSpeakRecUnit("p2", "Bài nói chủ đề (Long Turn)", s.part2.prompt, "Mục tiêu 100–150 từ");

    const p3Html = s.part3.map((q, idx) =>
      renderSpeakRecUnit(`p3_${idx}`, `Thảo luận ${idx + 1}: ${q.q}`, q.q, "Gợi ý >= 18 từ")
    ).join("");

    const p2SpeakSplit = renderExamSplit({
      id: "exam_speak_p2",
      leftTitle: "PHẦN 2 (8 điểm): Nói chủ đề (Long Turn)",
      leftBody: `
        <div class="passage-col" style="margin-bottom:10px;">${B1Grader.escapeHtml(s.part2.prompt)}</div>
        <div class="prep-timer-box">
          <button class="action-btn outline" onclick="startSpeakingPrepTimer()">
            ${EXAM_STATE.prepTimerInterval ? "⏹ Dừng đếm 1 phút chuẩn bị" : "⏱ Đếm ngược 1 phút chuẩn bị"}
          </button>
          <span id="prepCountdownText" style="font-weight:700; color:#92400e;">
            ${EXAM_STATE.prepSecondsLeft > 0 ? `Còn ${EXAM_STATE.prepSecondsLeft} giây chuẩn bị...` : "Phòng thi thật cho 1 phút chuẩn bị trước khi nói 2 phút."}
          </span>
        </div>
      `,
      rightTitle: "🎤 Ghi âm / Trả lời Phần 2",
      rightTools: renderExamLayoutBtn(),
      rightBody: p2Html,
      mobileLabel: "🗣️ Xem đề nói Phần 2"
    });

    const curPart = EXAM_STATE.activePart.speaking || "p1";
    let partContent = "";
    if (curPart === "p1") {
      partContent = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">PHẦN 1 (6 điểm): Phỏng vấn cá nhân — 7 câu hỏi</h3>
          </div>
          ${p1Html}
        </div>
      `;
    } else if (curPart === "p2") {
      partContent = p2SpeakSplit;
    } else {
      partContent = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">PHẦN 3 (6 điểm): Thảo luận mở rộng — 2 câu hỏi</h3>
          </div>
          ${p3Html}
        </div>
      `;
    }

    return `
      ${!srSupported ? `
        <div class="card" style="background:#fffbeb; border-color:#f59e0b;">
          <b>⚠️ Trình duyệt hiện tại không hỗ trợ Web Speech API (nhận diện giọng nói trực tiếp).</b>
          <div style="font-size:0.88rem; margin-top:4px;">Bạn nên dùng Chrome / Edge / Safari để thu âm tự động, hoặc gõ nội dung câu trả lời vào ô bên dưới để hệ thống chấm điểm.</div>
        </div>
      ` : ""}

      ${renderExamPartTabs("speaking")}
      ${partContent}
      ${renderExamPartFooter("speaking")}
    `;
  }

  function renderActiveView() {
    const ed = EXAM_STATE.examData;
    const sk = EXAM_STATE.activeSkill;
    let body = "";
    if (sk === "listening") body = renderActiveListening();
    else if (sk === "reading") body = renderActiveReading();
    else if (sk === "writing") body = renderActiveWriting();
    else if (sk === "speaking") body = renderActiveSpeaking();

    const curIdx = ed.skills.indexOf(sk);
    const nextSkill = curIdx >= 0 && curIdx < ed.skills.length - 1 ? ed.skills[curIdx + 1] : null;

    return `
      <div id="pauseMask" class="card" style="display:${EXAM_STATE.isPaused ? "block" : "none"}; text-align:center; padding:32px;">
        <h3>⏸ Bài thi đang tạm dừng</h3>
        <p style="color:#64748b; margin:8px 0 14px;">Đồng hồ đã dừng lại. Bấm Tiếp tục để làm tiếp.</p>
        <button class="start-exam-btn" onclick="togglePauseExam()">▶ Tiếp tục làm bài</button>
      </div>

      <div style="display:${EXAM_STATE.isPaused ? "none" : "block"};">
        ${ed.skills.length > 1 ? renderSkillStepper() : ""}
        ${body}
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <button class="action-btn outline" onclick="backToExamSetup()">← Thoát ra chọn đề khác</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${nextSkill ? `<button class="action-btn" onclick="switchExamSkill('${nextSkill}')">Chuyển sang ${SKILL_LABEL[nextSkill]} →</button>` : ""}
            <button class="action-btn" style="background:#dc2626;" onclick="submitExam(false)">✅ Nộp bài & Chấm điểm</button>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 14. RENDER MÀN HÌNH KẾT QUẢ & XEM LẠI ====================
  global.setReviewFilter = function (f) {
    EXAM_STATE.reviewFilter = f;
    renderExam();
  };

  global.setReviewSkillFilter = function (sk) {
    EXAM_STATE.reviewSkillFilter = sk;
    renderExam();
  };

  const REVIEW_STOPWORDS = new Set([
    "the", "and", "for", "that", "this", "with", "from", "have", "has", "had",
    "are", "was", "were", "will", "would", "could", "should", "they", "them",
    "their", "there", "about", "what", "which", "when", "where", "who", "how",
    "true", "false", "following", "statements", "according", "passage", "does",
    "not", "paragraph", "more", "than", "into", "some", "many", "very", "also"
  ]);

  function parseReviewOption(raw) {
    const key = typeof raw === "string" ? raw.trim().charAt(0) : raw.key;
    const origKey = (raw && typeof raw === "object" && raw.origKey) ? raw.origKey : key;
    const full = typeof raw === "string" ? raw.trim() : String(raw.text || "").trim();
    let en = full;
    let vi = "";
    const match = full.match(/\s*\(([^()]*)\)\s*$/);
    if (match && (VI_CHAR_RE.test(match[1]) || /^(ĐÚNG|SAI)!?$/i.test(match[1].trim()))) {
      en = full.slice(0, match.index).trim();
      vi = match[1].replace(/\s*-?\s*(ĐÚNG|SAI)!?$/i, "").trim();
    }
    return { key, origKey, en, vi };
  }

  function splitReviewSentences(passage) {
    const normalized = String(passage || "").replace(/\r\n/g, "\n");
    const lines = normalized.split(/\n+/).map(l => l.trim()).filter(Boolean);
    const sentences = [];
    for (const line of lines) {
      const parts = line.split(/(?<=[.!?])\s+(?=[A-Z0-9"“‘•(])/);
      for (const p of parts) {
        const cleaned = p.trim();
        if (cleaned) sentences.push(cleaned);
      }
    }
    return sentences;
  }

  function highlightReviewFragments(sentence, rawFragments) {
    let html = B1Grader.escapeHtml(sentence);
    const frags = rawFragments
      .map(f => f.trim().replace(/^[,.;:\s]+|[,.;:\s]+$/g, ""))
      .filter(f => f.length >= 6)
      .sort((a, b) => b.length - a.length);
    for (const frag of frags) {
      const escapedFrag = B1Grader.escapeHtml(frag).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${escapedFrag})`, "i");
      if (re.test(html)) {
        html = html.replace(re, `<mark class="evidence-mark">$1</mark>`);
        break;
      }
    }
    return html;
  }

  function extractReviewEvidence(passage, q, correctEn = "") {
    const sentences = splitReviewSentences(passage);
    if (!sentences.length) return "";
    const normalize = s => String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9'\s]/g, " ").replace(/\s+/g, " ").trim();

    const quotes = [];
    const quoteRe = /'([^']{4,})'/g;
    let m;
    while ((m = quoteRe.exec(String(q.explanation || ""))) !== null) {
      quotes.push(m[1]);
    }
    quotes.sort((a, b) => b.length - a.length);

    for (const rawQuote of quotes) {
      const fragments = rawQuote.split(/\.{2,}|\//).map(f => normalize(f)).filter(f => f.length >= 6);
      if (!fragments.length) continue;
      for (const sent of sentences) {
        const normSent = normalize(sent);
        if (fragments.some(frag => normSent.includes(frag))) {
          return highlightReviewFragments(sent, rawQuote.split(/\.{2,}|\//));
        }
      }
    }

    const qSource = `${q.text || q.question || ""} ${correctEn} ${quotes.join(" ")}`;
    const tokens = Array.from(new Set(
      normalize(qSource)
        .split(/\s+/)
        .filter(w => w.length >= 4 && !REVIEW_STOPWORDS.has(w))
    ));
    if (!tokens.length) return "";

    let bestSent = "";
    let bestScore = 0;
    for (const sent of sentences) {
      const normSent = ` ${normalize(sent)} `;
      let score = 0;
      for (const tok of tokens) {
        if (normSent.includes(` ${tok} `) || normSent.includes(tok)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        bestSent = sent;
      }
    }
    return bestScore >= 2 ? B1Grader.escapeHtml(bestSent) : "";
  }

  function extractReviewClozeSentence(passage, qNum, chosenWord = "", correctWord = "", isCorrect = true) {
    const sentences = splitReviewSentences(passage);
    const blankRe = new RegExp(`\\(${qNum}\\)\\s*[.…]+`);
    const found = sentences.find(s => blankRe.test(s));
    if (!found) return "";
    let html = B1Grader.escapeHtml(found);
    const replaceRe = new RegExp(`\\(${qNum}\\)\\s*[.…]+`);
    if (chosenWord && !isCorrect) {
      html = html.replace(
        replaceRe,
        `<span class="cloze-slot wrong">(${qNum}) <s class="cloze-wrong-word">${B1Grader.escapeHtml(chosenWord)}</s> <span class="cloze-right-word">${B1Grader.escapeHtml(correctWord)}</span></span>`
      );
    } else {
      html = html.replace(
        replaceRe,
        `<span class="cloze-slot correct">(${qNum}) ${B1Grader.escapeHtml(correctWord)}</span>`
      );
    }
    return html;
  }

  function renderReviewPassagesDrawer(ed) {
    const sections = [];
    if (ed.skills.includes("listening") && ed.listening && ed.listening.part3) {
      const p3 = ed.listening.part3;
      const enc = encodeURIComponent(buildListeningP3AudioText(p3)).replace(/'/g, "%27");
      sections.push(`
        <div style="margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <b>🎧 ${B1Grader.escapeHtml(p3.title)}</b>
            <button type="button" class="tts-btn" onclick="speakExamReviewAudio('${enc}')">▶ Nghe toàn bài</button>
          </div>
          <div class="bilingual-passage">
            <div class="passage-col"><h4>🇬🇧 Transcript (có chỗ trống)</h4>${B1Grader.escapeHtml(p3.textWithBlanks).replace(/\n/g, "<br>")}</div>
            ${p3.translationVi ? `<div class="passage-col vi-col"><h4>🇻🇳 Dịch Tiếng Việt</h4>${p3.translationVi}</div>` : ""}
          </div>
        </div>
      `);
    }
    if (ed.skills.includes("reading") && ed.reading) {
      const r = ed.reading;
      sections.push(`
        <div style="margin-bottom:14px;">
          <b style="display:block; margin-bottom:8px;">📖 Đọc Part 2 — ${B1Grader.escapeHtml(r.p2.title)}</b>
          ${r.p2.passages.map(p => `
            <div class="bilingual-passage" style="margin-bottom:8px;">
              <div class="passage-col"><b>${B1Grader.escapeHtml(p.title)}</b><br>${B1Grader.escapeHtml(p.text)}</div>
              <div class="passage-col vi-col"><b>🇻🇳 Tóm tắt / Dịch:</b><br>${p.textVi || ""}</div>
            </div>
          `).join("")}
        </div>
        <div style="margin-bottom:14px;">
          <b style="display:block; margin-bottom:8px;">📖 Đọc Part 3 — ${B1Grader.escapeHtml(r.p3.title)}</b>
          <div class="bilingual-passage">
            <div class="passage-col"><h4>🇬🇧 Văn bản gốc</h4>${B1Grader.escapeHtml(r.p3.passage).replace(/\n/g, "<br>")}</div>
            <div class="passage-col vi-col"><h4>🇻🇳 Dịch nghĩa</h4>${r.p3.passageVi || ""}</div>
          </div>
        </div>
        <div style="margin-bottom:14px;">
          <b style="display:block; margin-bottom:8px;">📖 Đọc Part 4 — ${B1Grader.escapeHtml(r.p4.title)}</b>
          <div class="bilingual-passage">
            <div class="passage-col"><h4>🇬🇧 Văn bản gốc</h4>${B1Grader.escapeHtml(r.p4.passage).replace(/\n/g, "<br>")}</div>
            <div class="passage-col vi-col"><h4>🇻🇳 Dịch nghĩa</h4>${r.p4.passageVi || ""}</div>
          </div>
        </div>
        <div>
          <b style="display:block; margin-bottom:8px;">📖 Đọc Part 5 — ${B1Grader.escapeHtml(r.p5.title)}</b>
          <div class="bilingual-passage">
            <div class="passage-col"><h4>🇬🇧 Đoạn văn 10 chỗ trống</h4>${B1Grader.escapeHtml(r.p5.passage).replace(/\n/g, "<br>")}</div>
            <div class="passage-col vi-col"><h4>🇻🇳 Dịch &amp; Đáp án</h4>${r.p5.passageVi || ""}</div>
          </div>
        </div>
      `);
    }
    if (!sections.length) return "";
    return `
      <details class="card review-passages-details">
        <summary>📚 Xem lại toàn bộ bài đọc, lời thoại &amp; bản dịch Anh - Việt của đề thi này</summary>
        <div>${sections.join("")}</div>
      </details>
    `;
  }

  function setupAITriggers(ed, gr) {
    if (gr.writingP2) {
      global.examAiW2Trigger = async () => {
        const slot = document.getElementById("examAiW2");
        if (!slot) return;
        slot.innerHTML = `<div class="ai-feedback-box">⏳ Đang gửi bài Email sang Gemini AI...</div>`;
        try {
          const reply = await B1Grader.gradeWithGeminiAI(
            "Writing Part 2 (Email 80-90+ từ)",
            ed.writing.p2.prompt,
            EXAM_STATE.answers["w_p2"] || "",
            ed.writing.p2.sampleEasy,
            5
          );
          slot.innerHTML = `<div class="ai-feedback-box">${B1Grader.escapeHtml(reply)}</div>`;
        } catch (err) {
          slot.innerHTML = `<div class="ai-feedback-box" style="color:#b91c1c;">⚠️ ${B1Grader.escapeHtml(err.message)}</div>`;
        }
      };
    }

    if (gr.writingP3) {
      global.examAiW3Trigger = async () => {
        const slot = document.getElementById("examAiW3");
        if (!slot) return;
        slot.innerHTML = `<div class="ai-feedback-box">⏳ Đang gửi đoạn văn sang Gemini AI...</div>`;
        try {
          const reply = await B1Grader.gradeWithGeminiAI(
            `Writing Part 3 (Paragraph ≥ ${ed.writing.p3.minWords || 180} từ)`,
            ed.writing.p3.prompt,
            EXAM_STATE.answers["w_p3"] || "",
            ed.writing.p3.sampleEasy,
            15
          );
          slot.innerHTML = `<div class="ai-feedback-box">${B1Grader.escapeHtml(reply)}</div>`;
        } catch (err) {
          slot.innerHTML = `<div class="ai-feedback-box" style="color:#b91c1c;">⚠️ ${B1Grader.escapeHtml(err.message)}</div>`;
        }
      };
    }

    if (gr.speaking) {
      global.examAiSpeakTrigger = async () => {
        const slot = document.getElementById("examAiSpeak");
        if (!slot) return;
        slot.innerHTML = `<div class="ai-feedback-box">⏳ Đang gửi bài Nói sang Gemini AI...</div>`;
        try {
          const promptFull = `Part 1: ${ed.speaking.part1.map(x => x.q).join(" | ")}\nPart 2: ${ed.speaking.part2.prompt}\nPart 3: ${ed.speaking.part3.map(x => x.q).join(" | ")}`;
          const sampleFull = `Part 2 sample: ${ed.speaking.part2.sampleSpeech}`;
          const reply = await B1Grader.gradeWithGeminiAI(
            "Speaking B1 (3 parts)",
            promptFull,
            gr.speaking.combinedText,
            sampleFull,
            20
          );
          slot.innerHTML = `<div class="ai-feedback-box">${B1Grader.escapeHtml(reply)}</div>`;
        } catch (err) {
          slot.innerHTML = `<div class="ai-feedback-box" style="color:#b91c1c;">⚠️ ${B1Grader.escapeHtml(err.message)}</div>`;
        }
      };
    }
  }

  function renderReviewObjectiveItems(items) {
    let filtered = EXAM_STATE.reviewSkillFilter === "all"
      ? items
      : items.filter(it => it.skill === EXAM_STATE.reviewSkillFilter);
    if (EXAM_STATE.reviewFilter === "wrong") {
      filtered = filtered.filter(it => !it.isCorrect);
    }
    if (!filtered.length) {
      return `<div style="padding:14px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; color:#15803d; font-weight:700;">🎉 Không có câu nào làm sai trong bộ lọc này!</div>`;
    }

    return filtered.map(it => {
      const boxCls = it.isCorrect ? "question-box correct-box" : "question-box wrong-box";
      const explainCls = it.isCorrect ? "explain-box explain-correct" : "explain-box explain-wrong";
      const hasAnswered = Boolean((it.userAns || "").trim());

      // 1. LISTENING PART 3: Điền từ
      if (it.qType === "blank") {
        const b = it.q;
        const encFull = encodeURIComponent(it.audioText || "").replace(/'/g, "%27");
        const slotDiff = it.isCorrect
          ? `<span class="cloze-slot correct">${B1Grader.escapeHtml(b.answer)}</span>`
          : (hasAnswered
            ? `<span class="cloze-slot wrong"><s class="cloze-wrong-word">${B1Grader.escapeHtml(it.userAns)}</s> <span class="cloze-right-word">${B1Grader.escapeHtml(b.answer)}</span></span>`
            : `<span class="cloze-slot wrong"><s class="cloze-wrong-word">Bỏ trống</s> <span class="cloze-right-word">${B1Grader.escapeHtml(b.answer)}</span></span>`);
        const ctxHtml = B1Grader.escapeHtml(b.context).replace(/\[.*?\]/, slotDiff);

        return `
          <div class="${boxCls}">
            <div class="q-header">
              <div class="q-title-en"><span class="exam-badge" style="margin-right:6px;">${B1Grader.escapeHtml(it.part)}</span>Câu (${b.qNum}): ${ctxHtml}</div>
              ${it.audioText ? `<button type="button" class="tts-btn" onclick="speakExamReviewAudio('${encFull}')">▶ Nghe lại bài nói</button>` : ""}
            </div>
            <div class="${explainCls}">
              ${it.isCorrect ? `
                <div class="verdict-line correct">✅ Chính xác! Bạn đã điền đúng: "${B1Grader.escapeHtml(b.answer)}"</div>
              ` : `
                <div class="verdict-line wrong">❌ ${hasAnswered ? `Bạn điền "${B1Grader.escapeHtml(it.userAns)}" — CHƯA ĐÚNG` : "Bạn đã bỏ trống câu này"}</div>
                <div class="wrong-diagnosis">
                  <b>🔍 Sai ở đâu &amp; sai như thế nào:</b> ${hasAnswered
                    ? `Từ bạn điền (<b>${B1Grader.escapeHtml(it.userAns)}</b>) chưa đúng chính tả hoặc không khớp với từ trong bài nghe là <b>${B1Grader.escapeHtml(b.answer)}</b>.`
                    : `Bạn chưa nhập từ còn thiếu vào ô trống (${b.qNum}).`}
                </div>
              `}
              <div class="correct-reason">
                <b>✅ Đáp án chuẩn:</b> <b>${B1Grader.escapeHtml(b.answer)}</b>${b.altAnswers && b.altAnswers.length > 1 ? ` (hoặc ${B1Grader.escapeHtml(b.altAnswers.join(" / "))})` : ""}
                <div style="margin-top:4px;">💡 <b>Giải thích / Mẹo nghe:</b> ${B1Grader.escapeHtml(b.hint || "")}</div>
              </div>
            </div>
          </div>
        `;
      }

      // 2. WRITING PART 1: Viết lại câu
      if (it.qType === "rewrite") {
        const q = it.q;
        const diffHtml = it.isCorrect
          ? `<span class="cloze-slot correct">${B1Grader.escapeHtml(q.answer)}</span>`
          : `<span class="cloze-slot wrong"><s class="cloze-wrong-word">${B1Grader.escapeHtml(hasAnswered ? it.userAns : "Bỏ trống")}</s> <span class="cloze-right-word">${B1Grader.escapeHtml(q.answer)}</span></span>`;

        return `
          <div class="${boxCls}">
            <div class="q-header">
              <div>
                <div class="q-title-en"><span class="exam-badge" style="margin-right:6px;">${B1Grader.escapeHtml(it.part)}</span>${B1Grader.escapeHtml(q.original)}</div>
                ${q.originalVi ? `<div class="q-title-vi">🇻🇳 Dịch câu gốc: ${B1Grader.escapeHtml(q.originalVi)}</div>` : ""}
              </div>
            </div>
            <div style="margin:8px 0; padding:10px 12px; background:#fff; border:1px solid #cbd5e1; border-radius:8px; font-weight:700; color:#1e3a8a;">
              👉 Viết lại: ${B1Grader.escapeHtml(q.rewritePrefix)} ${diffHtml} ${B1Grader.escapeHtml(q.rewriteSuffix)}
            </div>
            <div class="${explainCls}">
              ${it.isCorrect ? `
                <div class="verdict-line correct">✅ Chính xác! Cụm từ điền đúng: "${B1Grader.escapeHtml(q.answer)}"</div>
              ` : `
                <div class="verdict-line wrong">❌ ${hasAnswered ? `Bạn viết "${B1Grader.escapeHtml(it.userAns)}" — CHƯA ĐÚNG` : "Bạn đã bỏ trống câu viết lại này"}</div>
                <div class="wrong-diagnosis">
                  <b>🔍 Sai ở đâu &amp; sai như thế nào:</b> ${hasAnswered
                    ? `Cụm bạn viết (<b>${B1Grader.escapeHtml(it.userAns)}</b>) chưa đúng cấu trúc hoặc quá 3 từ quy định; cụm đúng để nối giữa "${B1Grader.escapeHtml(q.rewritePrefix)}" và "${B1Grader.escapeHtml(q.rewriteSuffix)}" phải là <b>${B1Grader.escapeHtml(q.answer)}</b>.`
                    : `Bạn chưa điền cụm từ chuyển đổi (tối đa 3 từ) cho câu này.`}
                </div>
              `}
              <div class="correct-reason">
                <b>✅ Từ cần điền: "${B1Grader.escapeHtml(q.answer)}"</b> ${q.altAnswers && q.altAnswers.length > 1 ? `(Chấp nhận cả: ${B1Grader.escapeHtml(q.altAnswers.join(" / "))})` : ""}
                <div style="color:#0f766e; font-weight:600; margin-top:4px;">🇻🇳 Dịch câu viết lại: ${B1Grader.escapeHtml(q.rewriteVi)}</div>
                <div style="margin-top:4px;">💡 <b>Công thức:</b> ${B1Grader.escapeHtml(q.explanation)}</div>
              </div>
            </div>
          </div>
        `;
      }

      // 3. READING PART 2: Ghép người với đoạn văn A-E
      if (it.qType === "match") {
        const q = it.q;
        const passages = it.passages || [];
        const allQs = it.allQuestions || [];
        const rightPassage = passages.find(p => p.key === q.answer);
        const wrongPassage = hasAnswered && !it.isCorrect ? passages.find(p => p.key === it.userAns) : null;
        const ownerQ = hasAnswered && !it.isCorrect ? allQs.find(other => other.answer === it.userAns && other.qNum !== q.qNum) : null;
        const enc = encodeURIComponent(q.text || "").replace(/'/g, "%27");

        const btns = ["A", "B", "C", "D", "E"].map(letter => {
          let cls = "opt-btn review-opt-static";
          if (hasAnswered) {
            if (letter === it.userAns && it.isCorrect) cls += " selected-correct";
            else if (letter === it.userAns && !it.isCorrect) cls += " selected-wrong";
            else if (letter === q.answer) cls += " reveal-correct";
          } else if (letter === q.answer) {
            cls += " reveal-correct";
          }
          return `<div class="${cls}" style="justify-content:center;">Đoạn ${letter}${letter === q.answer ? " ✅" : (hasAnswered && letter === it.userAns ? " ❌" : "")}</div>`;
        }).join("");

        return `
          <div class="${boxCls}">
            <div class="q-header">
              <div>
                <div class="q-title-en"><span class="exam-badge" style="margin-right:6px;">${B1Grader.escapeHtml(it.part)}</span>${B1Grader.escapeHtml(q.text)}</div>
                ${q.textVi ? `<div class="q-title-vi">🇻🇳 ${B1Grader.escapeHtml(q.textVi)}</div>` : ""}
              </div>
              <button type="button" class="tts-btn" onclick="speakExamReviewAudio('${enc}')">▶ Nghe</button>
            </div>
            <div class="options-grid cols-5">${btns}</div>
            <div class="${explainCls}">
              ${it.isCorrect ? `
                <div class="verdict-line correct">✅ Chính xác! Đoạn ${B1Grader.escapeHtml(q.answer)}${rightPassage ? ` (${B1Grader.escapeHtml(rightPassage.title)})` : ""}</div>
                <div class="correct-reason">
                  <b>💡 Giải thích:</b> ${B1Grader.escapeHtml(q.explanation)}
                  ${rightPassage && rightPassage.textVi ? `<div class="opt-vi-sub">🇻🇳 Tóm tắt đoạn ${q.answer}: ${rightPassage.textVi}</div>` : ""}
                </div>
              ` : `
                <div class="verdict-line wrong">❌ ${hasAnswered ? `Bạn chọn Đoạn ${B1Grader.escapeHtml(it.userAns)}${wrongPassage ? ` (${B1Grader.escapeHtml(wrongPassage.title)})` : ""} — CHƯA ĐÚNG` : "Bạn đã bỏ trống câu này"}</div>
                <div class="wrong-diagnosis">
                  <b>🔍 Sai ở đâu &amp; sai như thế nào:</b> ${wrongPassage
                    ? `Nội dung của <b>${B1Grader.escapeHtml(wrongPassage.title)}</b> là: <i>"${wrongPassage.textVi}"</i>`
                    : "Bạn chưa chọn đoạn văn ghép cho nhân vật này."}
                  ${ownerQ ? `<div style="margin-top:4px;">👉 Thực tế đoạn <b>${B1Grader.escapeHtml(it.userAns)}</b> khớp với <b>Người ${ownerQ.qNum}</b> (${B1Grader.escapeHtml(ownerQ.explanation)}), không khớp với nhu cầu của Người ${q.qNum} (<i>${B1Grader.escapeHtml(q.textVi)}</i>).</div>` : ""}
                </div>
                <div class="correct-reason">
                  <b>✅ Đoạn đúng là ${B1Grader.escapeHtml(q.answer)}${rightPassage ? ` (${B1Grader.escapeHtml(rightPassage.title)})` : ""}:</b> ${B1Grader.escapeHtml(q.explanation)}
                  ${rightPassage && rightPassage.textVi ? `<div class="opt-vi-sub">🇻🇳 Tóm tắt đoạn ${q.answer}: ${rightPassage.textVi}</div>` : ""}
                </div>
              `}
            </div>
          </div>
        `;
      }

      // 4. READING PART 3: True / False
      if (it.qType === "tf") {
        const q = it.q;
        const enc = encodeURIComponent(q.text || "").replace(/'/g, "%27");
        const evHtml = it.passage ? extractReviewEvidence(it.passage, q) : "";
        const tfBtns = [
          { k: "T", label: "T - TRUE (Đúng với bài đọc)" },
          { k: "F", label: "F - FALSE (Sai / Không đúng với bài đọc)" }
        ].map(item => {
          let cls = "opt-btn review-opt-static";
          if (hasAnswered) {
            if (item.k === it.userAns && it.isCorrect) cls += " selected-correct";
            else if (item.k === it.userAns && !it.isCorrect) cls += " selected-wrong";
            else if (item.k === q.answer) cls += " reveal-correct";
          } else if (item.k === q.answer) {
            cls += " reveal-correct";
          }
          return `<div class="${cls}"><span>${item.label}</span>${item.k === q.answer ? "<span>✅ Đúng</span>" : (hasAnswered && item.k === it.userAns ? "<span>❌ Sai</span>" : "")}</div>`;
        }).join("");

        const whyWrong = !hasAnswered
          ? "Bạn chưa chọn T hay F cho câu nhận định này."
          : (q.answer === "F"
            ? `Bạn chọn <b>T (Đúng)</b>, nhưng thông tin trong câu này <b>SAI / TRÁI NGƯỢC</b> với nội dung bài đọc.`
            : `Bạn chọn <b>F (Sai)</b>, nhưng thực tế câu này <b>HOÀN TOÀN ĐÚNG</b> với bài đọc (được diễn đạt bằng từ đồng nghĩa/cấu trúc tương đương).`);

        return `
          <div class="${boxCls}">
            <div class="q-header">
              <div>
                <div class="q-title-en"><span class="exam-badge" style="margin-right:6px;">${B1Grader.escapeHtml(it.part)}</span>${B1Grader.escapeHtml(q.text)}</div>
                ${q.textVi ? `<div class="q-title-vi">🇻🇳 ${B1Grader.escapeHtml(q.textVi)}</div>` : ""}
              </div>
              <button type="button" class="tts-btn" onclick="speakExamReviewAudio('${enc}')">▶ Nghe</button>
            </div>
            <div class="options-grid cols-3">${tfBtns}</div>
            <div class="${explainCls}">
              ${it.isCorrect ? `
                <div class="verdict-line correct">✅ Chính xác! Đáp án ${q.answer === "T" ? "T (TRUE)" : "F (FALSE)"}</div>
                <div class="correct-reason"><b>💡 Giải thích:</b> ${B1Grader.escapeHtml(q.explanation)}</div>
              ` : `
                <div class="verdict-line wrong">❌ ${hasAnswered ? `Bạn chọn ${it.userAns === "T" ? "T (TRUE)" : "F (FALSE)"} — CHƯA ĐÚNG` : "Bạn đã bỏ trống câu này"}</div>
                <div class="wrong-diagnosis"><b>🔍 Sai ở đâu &amp; sai như thế nào:</b> ${whyWrong}</div>
                <div class="correct-reason"><b>✅ Đáp án đúng là ${q.answer === "T" ? "T (TRUE)" : "F (FALSE)"}:</b> ${B1Grader.escapeHtml(q.explanation)}</div>
              `}
              ${evHtml ? `<div class="evidence-box"><b>📌 Dẫn chứng trong bài đọc:</b> ${evHtml}</div>` : ""}
            </div>
          </div>
        `;
      }

      // 5. MCQ (Listening Part 1/2, Reading Part 1/4/5)
      const q = it.q;
      const isCloze = it.qType === "cloze";
      const isCols3 = it.qType === "mcq_pic" || isCloze;
      const parsedOpts = (q.options || []).map(parseReviewOption);
      const userOpt = parsedOpts.find(o => o.key === it.userAns) || null;
      const correctOpt = parsedOpts.find(o => o.key === q.answer) || parsedOpts[0];
      const wrongReasonMap = (it.feedbackKey && typeof READING_WRONG_REASONS !== "undefined" && READING_WRONG_REASONS[it.feedbackKey]) || null;

      const qTitle = isCloze ? `Chỗ trống (${q.qNum})` : (q.question || q.text || `Question ${q.qNum}`);
      const qTitleVi = q.questionVi || q.textVi || "";
      const audioSrc = q.transcript || q.signText || q.question || "";
      const encodedAudio = encodeURIComponent(audioSrc).replace(/'/g, "%27");

      const optsHtml = parsedOpts.map(opt => {
        let cls = "opt-btn review-opt-static";
        if (hasAnswered) {
          if (opt.key === it.userAns && it.isCorrect) cls += " selected-correct";
          else if (opt.key === it.userAns && !it.isCorrect) cls += " selected-wrong";
          else if (opt.key === q.answer) cls += " reveal-correct";
        } else if (opt.key === q.answer) {
          cls += " reveal-correct";
        }
        const badge = opt.key === q.answer ? `<span>✅ Đúng</span>` : (hasAnswered && opt.key === it.userAns && !it.isCorrect ? `<span>❌ Sai</span>` : "");
        return `<div class="${cls}"><span>${B1Grader.escapeHtml(opt.en)}</span>${badge}</div>`;
      }).join("");

      let evidenceHtml = "";
      if (isCloze && it.passage) {
        const chosenWord = userOpt ? userOpt.en.replace(/^[A-D]\.\s*/, "").trim() : "";
        const rightWord = correctOpt ? correctOpt.en.replace(/^[A-D]\.\s*/, "").trim() : q.answer;
        const clozeSent = extractReviewClozeSentence(it.passage, q.qNum, hasAnswered ? chosenWord : "Bỏ trống", rightWord, it.isCorrect);
        if (clozeSent) {
          evidenceHtml = `<div class="evidence-box"><b>📌 Câu chứa chỗ trống (${q.qNum}):</b> ${clozeSent}</div>`;
        }
      } else if (it.passage) {
        const ev = extractReviewEvidence(it.passage, q, correctOpt ? correctOpt.en.replace(/^[A-D]\.\s*/, "") : "");
        if (ev) {
          evidenceHtml = `<div class="evidence-box"><b>📌 Dẫn chứng trong bài đọc:</b> ${ev}</div>`;
        }
      }

      let verdictBlock = "";
      if (it.isCorrect && correctOpt) {
        verdictBlock = `
          <div class="verdict-line correct">✅ Chính xác! Đáp án ${B1Grader.escapeHtml(correctOpt.key)} (${B1Grader.escapeHtml(correctOpt.en)})</div>
          <div class="correct-reason">
            <b>💡 Giải thích:</b> ${B1Grader.escapeHtml(q.tip || q.explanation || "")}
            ${correctOpt.vi ? `<div class="opt-vi-sub">🇻🇳 Nghĩa đáp án: ${B1Grader.escapeHtml(correctOpt.vi)}</div>` : ""}
          </div>
        `;
      } else {
        const wrongText = hasAnswered && userOpt
          ? (wrongReasonMap && wrongReasonMap[userOpt.origKey]
              ? wrongReasonMap[userOpt.origKey]
              : (it.skill === "listening"
                  ? `Phương án bạn chọn (${B1Grader.escapeHtml(userOpt.en)}) là bẫy nghe lướt / không khớp lời thoại thực tế bên dưới.`
                  : `Phương án bạn chọn không khớp thông tin trong bài.`))
          : "Bạn đã bỏ trống câu hỏi này (chưa chọn đáp án).";

        verdictBlock = `
          <div class="verdict-line wrong">❌ ${hasAnswered && userOpt ? `Bạn chọn ${B1Grader.escapeHtml(userOpt.key)} (${B1Grader.escapeHtml(userOpt.en)}) — CHƯA ĐÚNG` : "Bạn đã bỏ trống câu này"}</div>
          <div class="wrong-diagnosis">
            <b>🔍 Sai ở đâu &amp; sai như thế nào:</b> ${wrongText}
            ${userOpt && userOpt.vi ? `<div class="opt-vi-sub">🇻🇳 Nghĩa phương án bạn chọn: ${B1Grader.escapeHtml(userOpt.vi)}</div>` : ""}
          </div>
          ${correctOpt ? `
            <div class="correct-reason">
              <b>✅ Vì sao đáp án ${B1Grader.escapeHtml(correctOpt.key)} đúng:</b> <b>${B1Grader.escapeHtml(correctOpt.en)}</b>${correctOpt.vi ? ` (${B1Grader.escapeHtml(correctOpt.vi)})` : ""}
              <div style="margin-top:4px;">${B1Grader.escapeHtml(q.tip || q.explanation || "")}</div>
            </div>
          ` : ""}
        `;
      }

      const otherWrongItems = wrongReasonMap
        ? parsedOpts
            .filter(o => o.key !== q.answer && (!hasAnswered || o.key !== it.userAns))
            .map(o => `<li><b>${B1Grader.escapeHtml(o.en)}</b>: ${wrongReasonMap[o.origKey] || "Không khớp nội dung bài đọc."}</li>`)
            .join("")
        : "";

      return `
        <div class="${boxCls}">
          <div class="q-header">
            <div>
              <div class="q-title-en"><span class="exam-badge" style="margin-right:6px;">${B1Grader.escapeHtml(it.part)}</span>${B1Grader.escapeHtml(qTitle)}</div>
              ${qTitleVi ? `<div class="q-title-vi">🇻🇳 ${B1Grader.escapeHtml(qTitleVi)}</div>` : ""}
            </div>
            ${audioSrc && !isCloze ? `<button type="button" class="tts-btn" onclick="speakExamReviewAudio('${encodedAudio}')">▶ Nghe lại</button>` : ""}
          </div>

          ${q.image ? `<div class="q-image-wrap"><img src="${q.image}" alt="" /></div>` : ""}

          ${q.signText ? `
            <div class="transcript-box" style="margin-bottom:10px; background:#f8fafc;">
              <div class="transcript-en"><b>📌 Nội dung biển báo / tin nhắn:</b> ${B1Grader.escapeHtml(q.signText)}</div>
              ${q.signVi ? `<div class="transcript-vi"><b>🇻🇳 Dịch nghĩa:</b> ${B1Grader.escapeHtml(q.signVi)}</div>` : ""}
            </div>
          ` : ""}

          <div class="options-grid ${isCols3 ? "cols-3" : ""}">${optsHtml}</div>

          <div class="${explainCls}">
            ${verdictBlock}
            ${evidenceHtml}
            ${otherWrongItems ? `
              <details class="other-distractors">
                <summary>🔎 Xem vì sao các phương án còn lại sai</summary>
                <ul>${otherWrongItems}</ul>
              </details>
            ` : ""}
            ${q.transcript ? `
              <div class="transcript-box" style="margin-top:8px;">
                <div class="transcript-en"><b>🎙️ Lời thoại tiếng Anh (Tapescript):</b>\n${B1Grader.escapeHtml(q.transcript)}</div>
                ${q.transcriptVi ? `<div class="transcript-vi"><b>🇻🇳 Dịch lời thoại sang Tiếng Việt:</b>\n${B1Grader.escapeHtml(q.transcriptVi)}</div>` : ""}
              </div>
            ` : ""}
          </div>
        </div>
      `;
    }).join("");
  }

  global.speakExamReviewAudio = function (encoded) {
    speakExamText(decodeURIComponent(encoded));
  };

  function renderReviewView() {
    const ed = EXAM_STATE.examData;
    const gr = EXAM_STATE.gradeResult;
    if (!gr) return "";

    setupAITriggers(ed, gr);

    const breakdownRows = [];
    if (gr.objective.listening) {
      const l = gr.objective.listening;
      breakdownRows.push(`<tr><td><b>🎧 Nghe (Listening)</b></td><td>P1: ${l.p1}/7 · P2: ${l.p2}/6 · P3: ${l.p3}/12</td><td><b>${l.total} / 25</b></td><td>${formatTime(EXAM_STATE.skillElapsedSec.listening)}</td></tr>`);
    }
    if (gr.objective.reading) {
      const r = gr.objective.reading;
      breakdownRows.push(`<tr><td><b>📖 Đọc (Reading)</b></td><td>P1: ${r.p1}/5 · P2: ${r.p2}/5 · P3: ${r.p3}/5 · P4: ${r.p4}/5 · P5: ${r.p5}/10</td><td><b>${r.total} / 30</b></td><td>${formatTime(EXAM_STATE.skillElapsedSec.reading)}</td></tr>`);
    }
    if (ed.skills.includes("writing")) {
      const wTotal = Math.round((gr.objective.writingP1.total + gr.writingP2.score + gr.writingP3.score) * 100) / 100;
      breakdownRows.push(`<tr><td><b>✍️ Viết (Writing)</b></td><td>P1: ${gr.objective.writingP1.total}/5 · Email: ${gr.writingP2.score}/5 · Đoạn văn: ${gr.writingP3.score}/15</td><td><b>${wTotal} / 25</b></td><td>${formatTime(EXAM_STATE.skillElapsedSec.writing)}</td></tr>`);
    }
    if (gr.speaking) {
      const s = gr.speaking;
      breakdownRows.push(`<tr><td><b>🗣️ Nói (Speaking)</b></td><td>P1: ${s.part1Score}/6 · P2: ${s.part2Score}/8 · P3: ${s.part3Score}/6</td><td><b>${s.score} / 20</b></td><td>${formatTime(EXAM_STATE.skillElapsedSec.speaking)}</td></tr>`);
    }

    const audioMap = {};
    if (ed.skills.includes("speaking")) {
      ed.speaking.part1.forEach((_, i) => {
        if (EXAM_STATE.audioUrls[`p1_${i}`]) audioMap[`Part 1 - Câu ${i + 1}`] = EXAM_STATE.audioUrls[`p1_${i}`];
      });
      if (EXAM_STATE.audioUrls["p2"]) audioMap["Part 2 - Long Turn"] = EXAM_STATE.audioUrls["p2"];
      ed.speaking.part3.forEach((_, i) => {
        if (EXAM_STATE.audioUrls[`p3_${i}`]) audioMap[`Part 3 - Câu ${i + 1}`] = EXAM_STATE.audioUrls[`p3_${i}`];
      });
    }

    return `
      <div class="score-hero">
        <div>
          <div style="font-size:0.9rem; color:#475569; font-weight:700;">${B1Grader.escapeHtml(ed.title)} · ${B1Grader.escapeHtml(MODE_CONFIG[ed.mode].label)}</div>
          <div class="score-big">${gr.totalScore} / ${gr.maxScore} điểm <span style="font-size:1.15rem; color:#475569;">(${gr.scale10}/10 · ${gr.pct}%)</span></div>
          <span class="score-status-tag ${gr.passed ? "pass" : "fail"}">
            ${gr.passed ? "✅ ĐẠT MỐC B1 (>= 50%)" : "⚠️ CHƯA ĐẠT MỐC B1 (< 50%) — Cần ôn thêm câu sai"}
          </span>
          ${gr.autoTriggered ? `<div style="margin-top:6px; font-size:0.84rem; color:#b45309;">⏰ Đã tự động nộp bài khi hết giờ.</div>` : ""}
        </div>
        <div style="text-align:right;">
          <div style="font-size:0.9rem; color:#475569;">⏱ Tổng thời gian làm bài</div>
          <div style="font-size:1.4rem; font-weight:900;">${formatTime(EXAM_STATE.totalElapsedSec)}</div>
          <div style="margin-top:8px; display:flex; gap:8px; justify-content:flex-end;">
            <button class="action-btn outline" onclick="backToExamSetup()">Chọn đề khác</button>
            <button class="action-btn" onclick="startExam()">🔄 Thi lại đề này</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">📊 Bảng tổng hợp điểm & thời gian từng kỹ năng</h3></div>
        <div style="overflow-x:auto;">
          <table class="history-table">
            <thead><tr><th>Kỹ năng</th><th>Chi tiết từng phần</th><th>Điểm</th><th>Thời gian</th></tr></thead>
            <tbody>${breakdownRows.join("")}</tbody>
          </table>
        </div>
      </div>

      ${gr.writingP2 ? B1Grader.renderWritingFeedbackHTML(gr.writingP2, "✍️ Writing Part 2 — Chấm Email", EXAM_STATE.answers["w_p2"] || "", ed.writing.p2.sampleEasy, ed.writing.p2.sampleEasyVi, "examAiW2") : ""}

      ${gr.writingP3 ? B1Grader.renderWritingFeedbackHTML(gr.writingP3, "✍️ Writing Part 3 — Chấm Đoạn Văn", EXAM_STATE.answers["w_p3"] || "", ed.writing.p3.sampleEasy, ed.writing.p3.sampleEasyVi, "examAiW3") : ""}

      ${gr.speaking ? B1Grader.renderSpeakingFeedbackHTML(gr.speaking, ed.speaking, audioMap, "examAiSpeak") : ""}

      ${renderReviewPassagesDrawer(ed)}

      ${gr.objective.itemsReview.length ? (() => {
        const items = gr.objective.itemsReview;
        const skillCounts = {};
        items.forEach(i => { skillCounts[i.skill] = (skillCounts[i.skill] || 0) + 1; });
        const presentSkills = Object.keys(skillCounts);
        const curSkillItems = EXAM_STATE.reviewSkillFilter === "all" ? items : items.filter(i => i.skill === EXAM_STATE.reviewSkillFilter);
        const curWrongCount = curSkillItems.filter(i => !i.isCorrect).length;
        return `
        <div class="card">
          <div class="review-filter-bar">
            <div>
              <h3 class="card-title">📝 Xem lại chi tiết từng câu &amp; Giải thích lỗi sai (${curSkillItems.length} câu)</h3>
              <div style="font-size:0.86rem; color:#475569; margin-top:2px;">Hiển thị đầy đủ lựa chọn đúng/sai, giải thích sai ở đâu &amp; dẫn chứng giống hệt chế độ ôn tập.</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="sub-pill ${EXAM_STATE.reviewFilter === "all" ? "active" : ""}" onclick="setReviewFilter('all')">Tất cả (${curSkillItems.length})</button>
              <button class="sub-pill ${EXAM_STATE.reviewFilter === "wrong" ? "active" : ""}" onclick="setReviewFilter('wrong')">Chỉ câu sai (${curWrongCount})</button>
            </div>
          </div>
          ${presentSkills.length > 1 ? `
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px;">
              <button class="sub-pill ${EXAM_STATE.reviewSkillFilter === "all" ? "active" : ""}" onclick="setReviewSkillFilter('all')">Tất cả kỹ năng (${items.length})</button>
              ${presentSkills.map(sk => `<button class="sub-pill ${EXAM_STATE.reviewSkillFilter === sk ? "active" : ""}" onclick="setReviewSkillFilter('${sk}')">${SKILL_LABEL[sk] || sk} (${skillCounts[sk]})</button>`).join("")}
            </div>
          ` : ""}
          ${renderReviewObjectiveItems(items)}
        </div>
      `;
      })() : ""}
    `;
  }

  // ==================== 15. RENDER CHÍNH & SỰ KIỆN GIÁM SÁT ====================
  function renderExam() {
    const root = document.getElementById("examRoot");
    if (!root) return;

    const winY = typeof window !== "undefined" ? (window.scrollY || window.pageYOffset || 0) : 0;
    const paneScrolls = {};
    if (typeof root.querySelectorAll === "function") {
      root.querySelectorAll("[data-pane-id]").forEach(el => {
        const pid = el.getAttribute && el.getAttribute("data-pane-id");
        if (pid) paneScrolls[pid] = el.scrollTop || 0;
      });
    }

    if (root.classList && typeof root.classList.toggle === "function") {
      root.classList.toggle("wide-mode", EXAM_STATE.phase === "active" && EXAM_STATE.splitLayout);
    }

    if (EXAM_STATE.phase === "setup") {
      root.innerHTML = renderSetupView();
    } else if (EXAM_STATE.phase === "active") {
      root.innerHTML = renderActiveView();
    } else if (EXAM_STATE.phase === "grading") {
      root.innerHTML = `
        <div class="card" style="text-align:center; padding:36px;">
          <h3>⏳ Đang chấm điểm tự động...</h3>
          <p style="color:#64748b; margin-top:6px;">Đang kiểm tra ngữ pháp bằng LanguageTool và tổng hợp kết quả Nói / Viết.</p>
        </div>
      `;
    } else if (EXAM_STATE.phase === "review") {
      root.innerHTML = renderReviewView();
    } else if (EXAM_STATE.phase === "kicked") {
      root.innerHTML = renderKickedView();
    }

    if (typeof root.querySelectorAll === "function") {
      root.querySelectorAll("[data-pane-id]").forEach(el => {
        const pid = el.getAttribute && el.getAttribute("data-pane-id");
        if (pid && paneScrolls[pid] !== undefined) el.scrollTop = paneScrolls[pid];
      });
    }
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo(0, winY);
    }
  }

  function setupProctoringListeners() {
    if (typeof document === "undefined" || typeof window === "undefined") return;

    document.addEventListener("visibilitychange", () => {
      if (EXAM_STATE.phase !== "active") return;
      const now = Date.now();
      if (document.hidden) {
        if (now < EXAM_STATE.ignoreGuardUntil) return;
        if (isTouchMobileDevice()) {
          EXAM_STATE.hiddenAt = now;
          clearTimeout(EXAM_STATE.awayCheckTimer);
          EXAM_STATE.awayCheckTimer = setTimeout(() => {
            if (document.hidden && EXAM_STATE.phase === "active" && Date.now() >= EXAM_STATE.ignoreGuardUntil) {
              recordExamViolation("Chuyển tab hoặc rời khỏi trình duyệt khi đang làm bài");
            }
          }, 900);
        } else {
          recordExamViolation("Chuyển tab hoặc thu nhỏ cửa sổ trình duyệt khi đang thi");
        }
      } else {
        clearTimeout(EXAM_STATE.awayCheckTimer);
        EXAM_STATE.awayCheckTimer = null;
        if (isTouchMobileDevice() && EXAM_STATE.hiddenAt) {
          const awayMs = now - EXAM_STATE.hiddenAt;
          const alreadyLogged = EXAM_STATE.lastViolationTs >= EXAM_STATE.hiddenAt;
          EXAM_STATE.hiddenAt = 0;
          if (awayMs >= 700 && !alreadyLogged && now >= EXAM_STATE.ignoreGuardUntil) {
            recordExamViolation("Chuyển tab hoặc rời khỏi trình duyệt khi đang làm bài", { now });
          }
        }
      }
    });

    window.addEventListener("blur", () => {
      if (EXAM_STATE.phase !== "active" || isTouchMobileDevice() || EXAM_STATE.isWindowAway) return;
      clearTimeout(EXAM_STATE.blurConfirmTimer);
      EXAM_STATE.blurConfirmTimer = setTimeout(() => {
        if (EXAM_STATE.phase !== "active" || isTouchMobileDevice()) return;
        if (typeof document.hasFocus === "function" && document.hasFocus()) return;
        const aeTag = document.activeElement && document.activeElement.tagName ? document.activeElement.tagName.toUpperCase() : "";
        if (aeTag === "SELECT") return;
        EXAM_STATE.isWindowAway = true;
        recordExamViolation("Rời khỏi cửa sổ phòng thi / chuyển sang ứng dụng khác trên máy tính");
      }, 600);
    });

    window.addEventListener("focus", () => {
      clearTimeout(EXAM_STATE.blurConfirmTimer);
      EXAM_STATE.blurConfirmTimer = null;
      EXAM_STATE.isWindowAway = false;
    });

    document.addEventListener("fullscreenchange", () => {
      if (isTouchMobileDevice()) return;
      if (document.fullscreenElement) {
        EXAM_STATE.enteredFullscreen = true;
      } else if (EXAM_STATE.phase === "active" && EXAM_STATE.enteredFullscreen) {
        EXAM_STATE.enteredFullscreen = false;
        const aeTag = document.activeElement && document.activeElement.tagName ? document.activeElement.tagName.toUpperCase() : "";
        if (aeTag === "INPUT" || aeTag === "TEXTAREA") return;
        recordExamViolation("Thoát chế độ toàn màn hình phòng thi (nhấn ESC)");
      }
    });

    const onOrient = () => {
      EXAM_STATE.ignoreGuardUntil = Date.now() + 2000;
      EXAM_STATE.hiddenAt = 0;
      clearProctorDebounceTimers();
      setTimeout(syncExamHeaderHeightVar, 120);
    };
    if (typeof window.addEventListener === "function") {
      window.addEventListener("orientationchange", onOrient);
      window.addEventListener("resize", syncExamHeaderHeightVar);
    }
    if (typeof screen !== "undefined" && screen.orientation && typeof screen.orientation.addEventListener === "function") {
      screen.orientation.addEventListener("change", onOrient);
    }

    const backLink = document.getElementById("examBackHomeLink");
    if (backLink && typeof backLink.addEventListener === "function") {
      backLink.addEventListener("click", e => {
        if (EXAM_STATE.phase === "active") {
          e.preventDefault();
          recordExamViolation("Cố gắng thoát khỏi phòng thi để quay về trang ôn tập", { force: true });
        }
      });
    }

    document.addEventListener("keydown", e => {
      if (EXAM_STATE.phase !== "active" || isTouchMobileDevice()) return;
      const key = String(e.key || "").toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const forbiddenDevtools = e.key === "F12" || (mod && e.shiftKey && (key === "i" || key === "j" || key === "c")) || (mod && key === "u");
      if (forbiddenDevtools) {
        e.preventDefault();
        recordExamViolation(`Sử dụng phím tắt không hợp lệ trong phòng thi (${e.key})`, { force: true });
      }
    });

    ["copy", "cut", "contextmenu"].forEach(evtName => {
      document.addEventListener(evtName, e => {
        if (EXAM_STATE.phase !== "active") return;
        const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
        if (tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable)) return;
        e.preventDefault();
        showProctorToast("🚫 Không được sao chép hoặc mở menu chuột phải khi đang thi!");
      });
    });
  }

  window.addEventListener("beforeunload", e => {
    if (EXAM_STATE.phase === "active") {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    setupProctoringListeners();
    syncExamHeaderHeightVar();
    renderHeaderControls();
    renderExam();
  });

  // Expose phục vụ test kiểm chứng
  global.__EXAM_INTERNALS = {
    MODE_CONFIG,
    MAX_VIOLATIONS,
    EXAM_STATE,
    isTouchMobileDevice,
    stripViHints,
    assembleExam,
    applyExamShuffling,
    buildListeningP3AudioText,
    normalizeBlankAnswer,
    recordExamViolation,
    terminateExamForViolations,
    pickExamOption: global.pickExamOption,
    toggleFlagQuestion: global.toggleFlagQuestion,
    switchExamPart: global.switchExamPart,
    scrollToExamQuestion: global.scrollToExamQuestion,
    gradeObjectiveParts,
    setReviewFilter: global.setReviewFilter,
    setReviewSkillFilter: global.setReviewSkillFilter,
    renderReviewObjectiveItems,
    renderExam
  };
})(window);

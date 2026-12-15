// ỨNG DỤNG WEB ÔN THI B1 CẤP TỐC 4 KỸ NĂNG (NGHE - NÓI - ĐỌC - VIẾT) CHO NGƯỜI MẤT GỐC

const STATE = {
  currentSkill: "dashboard", // dashboard | listening | reading | writing | speaking
  listeningTab: "de1",  // overview | de1..de10
  readingPart: "p1",   // overview | p1 | p2 | p3 | p4 | p5
  readingTestIdx: 0,
  writingTab: "p1",    // overview | p1 | p2 | p3
  writingTestIdx: 0,
  writingP1Mode: "quiz",     // quiz (trắc nghiệm cho người mất gốc) | type (tự gõ như thi thật)
  speakingTab: "s_de1",   // overview | s_de1..s_de10
  voiceMode: "female",       // female | male
  accent: "us",
  speechRate: 1,            // Nhịp tự nhiên; có thể giảm tốc trong Giọng đọc
  showBilingual: false,      // Chỉ hiện dịch và đáp án khi cần (Nghe/Viết/Nói)
  splitLayout: true,         // Chia 2 cột cố định bài đọc/đề bên trái để không phải lướt lên xuống
  paneTabs: {},              // Lưu tab phụ của từng khung (vd: prompt | sample | both)
  activeEvidence: null,      // { testId, sentence } tô sáng dẫn chứng ở khung trái
  readingShowTrans: {},      // { [testId]: boolean } bật/tắt dịch bài đọc
  readingReviewAll: {},      // { [testId]: boolean } xem đáp án cả đề
  userAnswers: {}            // Lưu đáp án người dùng đã chọn để tính điểm
};

const MOBILE_STIM_REGISTRY = {};

// ==================== GIỌNG ĐỌC NEURAL (file MP3 tạo sẵn bằng edge-tts) ====================
let currentAudio = null;
let playQueueToken = 0;

function stopSpeech() {
  playQueueToken++;
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function playOne(text, lang, male, token) {
  return new Promise(resolve => {
    if (token !== playQueueToken) return resolve();
    const n = normText(text);
    const prefix = lang === "en" && STATE.accent === "gb" ? "gb" : lang;
    const key = `${prefix}${male ? "M" : "F"}_${hashText(n)}`;
    if (typeof AUDIO_FILES !== "undefined" && AUDIO_FILES.has(key)) {
      setAudioStatus("");
      const a = new Audio(`audio/${key}.mp3`);
      a.playbackRate = STATE.speechRate;
      a.preservesPitch = true;
      currentAudio = a;
      a.onended = () => resolve();
      a.onerror = () => { setAudioStatus("Không tải được âm thanh. Hãy thử lại."); resolve(); };
      a.play().catch(() => { setAudioStatus("Chưa phát được âm thanh. Hãy bấm Nghe lại."); resolve(); });
    } else if ("speechSynthesis" in window) {
      // Dự phòng: giọng có sẵn của trình duyệt
      const u = new SpeechSynthesisUtterance(n);
      u.lang = lang === "vi" ? "vi-VN" : STATE.accent === "gb" ? "en-GB" : "en-US";
      const voices = window.speechSynthesis.getVoices().filter(v => v.lang === u.lang);
      u.voice = voices.find(v => /Natural|Neural|Premium|Enhanced/i.test(v.name)) || voices[0] || null;
      setAudioStatus("Đang dùng giọng của thiết bị (chưa có bản thu câu này).");
      u.rate = STATE.speechRate;
      u.onend = u.onerror = () => resolve();
      window.speechSynthesis.speak(u);
    } else resolve();
  });
}

async function speakText(text, gender = null, isVi = false) {
  stopSpeech();
  const token = playQueueToken;
  const male = (gender || STATE.voiceMode) === "male";
  const turns = isVi ? [] : splitDialogue(text);
  if (turns.length) {
    // Hội thoại: tự phân vai giọng Nam / Nữ theo nhân vật
    for (const t of turns) await playOne(t.text, "en", t.male, token);
  } else {
    await playOne(text, isVi ? "vi" : "en", male, token);
  }
}

// Nút nghe tối giản: ▶ Nghe (giọng đang chọn) + 🇻🇳 Nghe dịch
function renderTTSButtons(enText, viText = "", _unused = false, readingShowVi = false) {
  const e = encodeURIComponent(enText || "").replace(/'/g, "%27");
  const v = encodeURIComponent(viText || "").replace(/'/g, "%27");
  const canShowVi = Boolean(viText) && (STATE.currentSkill === "reading" ? Boolean(readingShowVi) : STATE.showBilingual);
  return `<div class="tts-btn-group">
    <button class="tts-btn" onclick="speakDecoded('${e}', false)">▶ Nghe</button>
    ${canShowVi ? `<button class="tts-btn tts-vi" onclick="speakDecoded('${v}', true)">🇻🇳 Dịch</button>` : ""}
  </div>`;
}

window.speakDecoded = function(encoded, isVi) {
  speakText(decodeURIComponent(encoded), null, isVi);
};

// ==================== ĐIỀU HƯỚNG & ĐIỀU KHIỂN CHUNG ====================
function setAudioStatus(message) {
  const el = document.getElementById("audioStatus");
  if (el) el.textContent = message;
}

function setAccent(accent) {
  stopSpeech();
  STATE.accent = accent;
}

function previewVoice() {
  speakText("Hello! Let's practise English together. Listen carefully, then repeat after me.");
}

function setVoiceMode(mode) {
  stopSpeech();
  STATE.voiceMode = mode;
  document.querySelectorAll(".voice-gender-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.voice === mode));
}

function setSpeechRate(val) {
  STATE.speechRate = parseFloat(val);
  if (currentAudio) currentAudio.playbackRate = STATE.speechRate;
}

function toggleBilingualMode() {
  STATE.showBilingual = !STATE.showBilingual;
  const btn = document.getElementById("bilingualToggleBtn");
  if (btn) {
    btn.classList.toggle("active", STATE.showBilingual);
    btn.textContent = STATE.showBilingual ? "Ẩn dịch & đáp án" : "Hiện dịch & đáp án";
  }
  renderMainContent();
}

function switchSkill(skill) {
  stopSpeech();
  STATE.currentSkill = skill;
  document.querySelectorAll(".skill-tab").forEach(t => {
    t.classList.toggle("active", t.dataset.skill === skill);
  });
  const biBtn = document.getElementById("bilingualToggleBtn");
  if (biBtn) biBtn.style.display = (skill === "reading") ? "none" : "";
  renderMainContent();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== RENDER TRANG CHÍNH ====================
function doesCurrentViewUseSplit() {
  if (!STATE.splitLayout) return false;
  if (STATE.currentSkill === "reading") return ["p2", "p3", "p4", "p5"].includes(STATE.readingPart);
  if (STATE.currentSkill === "listening") return STATE.listeningTab !== "overview";
  if (STATE.currentSkill === "writing") return ["p2", "p3"].includes(STATE.writingTab);
  if (STATE.currentSkill === "speaking") return STATE.speakingTab !== "overview";
  return false;
}

function renderSplitWorkspace({ id, leftTitle, leftTools = "", leftBody, rightTitle, rightTools = "", rightBody, mobileLabel = "📖 Xem đề / bài đọc" }) {
  MOBILE_STIM_REGISTRY[id] = { title: leftTitle, body: leftBody };
  return `
    <div class="split-workspace ${STATE.splitLayout ? "" : "stacked"}">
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
    <button type="button" class="mobile-stim-fab" onclick="openMobileStimModal('${id}')">${mobileLabel}</button>
  `;
}

function renderLayoutToggleBtn() {
  return `<button type="button" class="action-btn outline" onclick="toggleSplitLayout()">${STATE.splitLayout ? "◫ Chia 2 cột" : "☰ Xếp dọc"}</button>`;
}

window.toggleSplitLayout = function() {
  STATE.splitLayout = !STATE.splitLayout;
  renderMainContent();
};

window.setPaneTab = function(key, val) {
  STATE.paneTabs[key] = val;
  renderMainContent();
};

window.jumpToPaneTarget = function(targetId) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(targetId);
  if (!el) return;
  if (typeof el.scrollIntoView === "function") {
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  el.classList.remove("pulse-highlight");
  void el.offsetWidth;
  el.classList.add("pulse-highlight");
};

window.openMobileStimModal = function(id) {
  if (typeof document === "undefined") return;
  const entry = MOBILE_STIM_REGISTRY[id];
  if (!entry) return;
  let root = document.getElementById("mobileStimRoot");
  if (!root && document.body && document.createElement) {
    root = document.createElement("div");
    root.id = "mobileStimRoot";
    document.body.appendChild(root);
  }
  if (!root) return;
  root.innerHTML = `
    <div class="mobile-stim-modal-backdrop" onclick="if(event.target===this) closeMobileStimModal()">
      <div class="mobile-stim-modal">
        <div class="mobile-stim-modal-head">
          <b>${entry.title}</b>
          <button type="button" class="action-btn outline" style="padding:4px 10px;" onclick="closeMobileStimModal()">✕ Đóng</button>
        </div>
        <div>${entry.body}</div>
      </div>
    </div>
  `;
};

window.closeMobileStimModal = function() {
  if (typeof document === "undefined") return;
  const root = document.getElementById("mobileStimRoot");
  if (root) root.innerHTML = "";
};

function syncHeaderHeightVar() {
  if (typeof document === "undefined") return;
  const bar = document.querySelector(".bar");
  if (bar && document.documentElement && document.documentElement.style && bar.offsetHeight) {
    document.documentElement.style.setProperty("--header-h", `${bar.offsetHeight}px`);
  }
}

function renderMainContent(anchorElId = null) {
  const root = document.getElementById("appContent");
  if (!root) return;

  const winY = typeof window !== "undefined" ? (window.scrollY || window.pageYOffset || 0) : 0;
  let anchorTop = null;
  if (anchorElId && typeof document !== "undefined") {
    const prevAnchor = document.getElementById(anchorElId);
    if (prevAnchor && typeof prevAnchor.getBoundingClientRect === "function") {
      anchorTop = prevAnchor.getBoundingClientRect().top;
    }
  }

  const paneScrolls = {};
  if (typeof root.querySelectorAll === "function") {
    root.querySelectorAll("[data-pane-id]").forEach(el => {
      const pid = el.getAttribute && el.getAttribute("data-pane-id");
      if (pid) paneScrolls[pid] = el.scrollTop || 0;
    });
  }

  if (root.classList && typeof root.classList.toggle === "function") {
    root.classList.toggle("wide-mode", doesCurrentViewUseSplit());
  }

  if (STATE.currentSkill === "dashboard") {
    root.innerHTML = renderDashboard();
  } else if (STATE.currentSkill === "listening") {
    root.innerHTML = renderListeningSection();
  } else if (STATE.currentSkill === "reading") {
    root.innerHTML = renderReadingSection();
  } else if (STATE.currentSkill === "writing") {
    root.innerHTML = renderWritingSection();
  } else if (STATE.currentSkill === "speaking") {
    root.innerHTML = renderSpeakingSection();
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

  if (anchorElId && anchorTop !== null && typeof document !== "undefined") {
    const nextAnchor = document.getElementById(anchorElId);
    if (nextAnchor && typeof nextAnchor.getBoundingClientRect === "function") {
      const delta = nextAnchor.getBoundingClientRect().top - anchorTop;
      if (Math.abs(delta) > 1) {
        const scrollPane = typeof nextAnchor.closest === "function" ? nextAnchor.closest("[data-pane-id]") : null;
        if (scrollPane && scrollPane.scrollHeight > scrollPane.clientHeight + 2) {
          scrollPane.scrollTop += delta;
        } else if (typeof window !== "undefined" && typeof window.scrollBy === "function") {
          window.scrollBy(0, delta);
        }
      }
    }
  }
}

// ==================== 1. DASHBOARD: LỘ TRÌNH CẤP TỐC 6/12 & BẢNG MÃ ĐÁP ÁN ====================
function renderDashboard() {
  return `
    <div class="card">
      <h2 class="card-title" style="margin-bottom:6px;">Học theo thứ tự này</h2>
      <p style="color:#6b7280; margin-bottom:14px;">Chọn một phần để bắt đầu. Bấm Nghe để nghe mẫu, bật Dịch khi cần trợ giúp.</p>
      <div class="steps">
        <div class="step" onclick="window.location.href='exam.html'" style="border-color:#111827; background:#f8fafc;"><b>🎯 Thi thử tính giờ (10 đề Full 4 kỹ năng + Chấm Nói & Viết)</b><span>Làm bài theo thời gian chuẩn phòng thi, ẩn đáp án, tự động chấm điểm bằng LanguageTool & Web Speech API.</span></div>
        <div class="step" onclick="switchSkill('reading'); selectReadingPart('p5')"><b>1. Đọc – Phần 5 (10 điểm)</b><span>10 đoạn điền từ. Làm 2–3 lượt là thuộc.</span></div>
        <div class="step" onclick="switchSkill('listening'); selectListeningTab('de1')"><b>2. Nghe – Phần 3 (12 điểm)</b><span>Điền 12 từ mỗi đề, có hộp gợi ý từ.</span></div>
        <div class="step" onclick="switchSkill('writing'); selectWritingTab('p3')"><b>3. Viết đoạn văn = Nói phần 2</b><span>10 chủ đề giống nhau. Học 1 bài dùng cho cả 2.</span></div>
        <div class="step" onclick="switchSkill('writing'); selectWritingTab('p1')"><b>4. Viết lại câu (50 câu)</b><span>Làm trắc nghiệm cho quen, rồi tự gõ.</span></div>
        <div class="step" onclick="switchSkill('speaking')"><b>5. Nói – giới thiệu bản thân</b><span>4 câu đầu giống nhau ở cả 10 đề.</span></div>
      </div>
    </div>
    <details class="card">
      <summary>Bảng đáp án nhanh (xem trước giờ thi)</summary>
      <div style="margin-top:12px;">
<h3 style="font-size:1.05rem; color:var(--primary-dark); margin:10px 0 6px;">1. Bảng Đáp Án Nhanh 10 Đề NGHE (Listening Key 01 - 10)</h3>
      <div style="overflow-x:auto;">
        <table class="quick-table">
          <thead>
            <tr>
              <th>Đề Nghe</th>
              <th>Part 1 (7 câu tranh)</th>
              <th>Part 2 (6 câu hội thoại)</th>
              <th>Part 3 (12 từ điền vào chỗ trống - câu 14 đến 25)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Đề 01</b></td>
              <td>1.B - 2.C - 3.B - 4.A - 5.B - 6.B - 7.C</td>
              <td>8.B - 9.C - 10.C - 11.A - 12.C - 13.B</td>
              <td><b>Steven Adams:</b> 14.English | 15.youngest | 16.when | 17.missing | 18.days | 19.get | 20.action | 21.school | 22.hard | 23.from | 24.professional | 25.paid</td>
            </tr>
            <tr>
              <td><b>Đề 02</b></td>
              <td>1.A - 2.C - 3.B - 4.B - 5.C - 6.C - 7.B</td>
              <td>8.C - 9.C - 10.B - 11.A - 12.B - 13.C</td>
              <td><b>Selena Gomez:</b> 14.charity | 15.childhood | 16.five | 17.hard | 18.for | 19.money | 20.inspiration | 21.but | 22.got | 23.busy | 24.time | 25.rich</td>
            </tr>
            <tr>
              <td><b>Đề 03</b></td>
              <td>1.A - 2.C - 3.A - 4.B - 5.C - 6.C - 7.A</td>
              <td>8.A - 9.B - 10.C - 11.A - 12.C - 13.B</td>
              <td><b>Michael (Hội thoại):</b> 14.get | 15.feeling | 16.fan | 17.local | 18.know | 19.else | 20.paid | 21.back | 22.before | 23.time | 24.right | 25.break</td>
            </tr>
            <tr>
              <td><b>Đề 04</b></td>
              <td><i>Giống Đề 01:</i> 1.B - 2.C - 3.B - 4.A - 5.B - 6.B - 7.C</td>
              <td><i>Giống Đề 01:</i> 8.B - 9.C - 10.C - 11.A - 12.C - 13.B</td>
              <td><b>3 Cuốn sách:</b> 14.reading | 15.work | 16.exactly | 17.However | 18.way | 19.called | 20.main | 21.before | 22.just | 23.crime | 24.six (6) | 25.believe</td>
            </tr>
            <tr>
              <td><b>Đề 05</b></td>
              <td><i>Giống Đề 02:</i> 1.A - 2.C - 3.B - 4.B - 5.C - 6.C - 7.B</td>
              <td><i>Giống Đề 02:</i> 8.C - 9.C - 10.B - 11.A - 12.B - 13.C</td>
              <td><b>Học Online:</b> 14.information | 15.done | 16.mind | 17.classes | 18.people | 19.hand | 20.marks | 21.meeting | 22.make | 23.profile | 24.different | 25.skills</td>
            </tr>
            <tr>
              <td><b>Đề 06</b></td>
              <td>1.C - 2.B - 3.C - 4.A - 5.B - 6.A - 7.C</td>
              <td>8.C - 9.A - 10.A - 11.B - 12.C - 13.B</td>
              <td><b>Kelly (Sam Kerr):</b> 14.university | 15.2019 | 16.Australia | 17.four (4) | 18.skillful | 19.watch | 20.nice/modest | 21.younger players | 22.parents | 23.teammates | 24.12 | 25.basketball</td>
            </tr>
            <tr>
              <td><b>Đề 07</b></td>
              <td>1.B - 2.A - 3.B - 4.C - 5.C - 6.A - 7.B</td>
              <td>8.A - 9.C - 10.C - 11.B - 12.A - 13.C</td>
              <td><b>Michael (Bảng):</b> 14.20 years | 15.10 years | 16.energetic | 17.pitch | 18.win | 19.Scotland | 20.money | 21.hard | 22.Liverpool | 23.charity | 24.Celtic | 25.ticket</td>
            </tr>
            <tr>
              <td><b>Đề 08</b></td>
              <td>1.B - 2.C - 3.B - 4.B - 5.C - 6.A - 7.A</td>
              <td>8.A - 9.C - 10.C - 11.A - 12.A - 13.B</td>
              <td><b>Karen (Jakarta):</b> 14.fantastic | 15.holidays | 16.letters | 17.booked | 18.first | 19.traffic | 20.hot | 21.a month | 22.camera | 23.suitcase | 24.smaller | 25.dry</td>
            </tr>
            <tr>
              <td><b>Đề 09</b></td>
              <td>1.C - 2.B - 3.C - 4.A - 5.B - 6.A - 7.C</td>
              <td>8.A - 9.B - 10.C - 11.A - 12.A - 13.B</td>
              <td><b>Bán bánh (Cake Sale):</b> 14.charity | 15.money | 16.enjoyable | 17.June | 18.baking | 19.outside | 20.3:15 | 21.left | 22.neighbours | 23.450 | 24.garden | 25.stuck</td>
            </tr>
            <tr>
              <td><b>Đề 10</b></td>
              <td>1.A - 2.C - 3.C - 4.B - 5.C - 6.A - 7.B</td>
              <td><i>Giống Đề 06:</i> 8.C - 9.A - 10.A - 11.B - 12.C - 13.B</td>
              <td><b>Vẹt Willie:</b> 14.save | 15.morning | 16.strange | 17.words | 18.heard | 19.blue | 20.throat | 21.Luckily | 22.started | 23.prize | 24.animal | 25.both</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="font-size:1.05rem; color:var(--primary-dark); margin:20px 0 6px;">2. Bảng Đáp Án Nhanh ĐỌC (Reading Parts 1, 2, 3, 4, 5)</h3>
      <div style="overflow-x:auto;">
        <table class="quick-table">
          <thead>
            <tr>
              <th>Phần Đọc</th>
              <th>Mã Đáp Án Nhớ Nhanh Theo Từng Đề</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Phần 1 (Biển báo - 6 Đề)</b></td>
              <td>
                <b>Đề 1:</b> 1.A - 2.C - 3.C - 4.B - 5.A &nbsp;|&nbsp;
                <b>Đề 2:</b> 1.C - 2.A - 3.B - 4.C - 5.A &nbsp;|&nbsp;
                <b>Đề 3:</b> 1.B - 2.B - 3.A - 4.C - 5.C <br>
                <b>Đề 4:</b> 1.A - 2.B - 3.B - 4.C - 5.C &nbsp;|&nbsp;
                <b>Đề 5:</b> 1.B - 2.C - 3.A - 4.C - 5.B &nbsp;|&nbsp;
                <b>Đề 6:</b> 1.C - 2.B - 3.C - 4.B - 5.A
              </td>
            </tr>
            <tr>
              <td><b>Phần 2 (Ghép đoạn - 5 Đề)</b></td>
              <td>
                <b>Đề 1 (Beaches):</b> 1.D - 2.C - 3.A - 4.E - 5.B &nbsp;|&nbsp;
                <b>Đề 2 (Studios):</b> 1.C - 2.E - 3.B - 4.D - 5.A &nbsp;|&nbsp;
                <b>Đề 3 (Films):</b> 1.A - 2.D - 3.B - 4.C - 5.E <br>
                <b>Đề 4 (Websites):</b> 1.C - 2.A - 3.D - 4.B - 5.E &nbsp;|&nbsp;
                <b>Đề 5 (Stores):</b> 1.B - 2.A - 3.E - 4.C - 5.D
              </td>
            </tr>
            <tr>
              <td><b>Phần 3 (True/False - 10 Đề)</b></td>
              <td>
                <b>Đề 1 (Não teen):</b> F-F-T-F-T-F-T-F-T-F &nbsp;|&nbsp;
                <b>Đề 2 (Game):</b> T-F-F-T-T-T-F-F-T-T &nbsp;|&nbsp;
                <b>Đề 3 (Chaplin):</b> T-T-F-F-T-T-T-T-F-F <br>
                <b>Đề 4 (Galina):</b> F-F-T-F-T-F-T-T-T-F &nbsp;|&nbsp;
                <b>Đề 5 (3 Emails):</b> T-F-T-T-F-F-F-T-T-F &nbsp;|&nbsp;
                <b>Đề 6 (Study UK):</b> T-F-F-F-T-T-F-F-T-T <br>
                <b>Đề 7 (Trại bò):</b> F-F-T-F-T-F-T-F-T-F &nbsp;|&nbsp;
                <b>Đề 8 (Steve):</b> F-F-T-F-T-F-T-T-F-T &nbsp;|&nbsp;
                <b>Đề 9 (Ocean):</b> F-F-T-F-T-T-F-T-F-F &nbsp;|&nbsp;
                <b>Đề 10 (Sally):</b> F-T-F-F-F-T-F-T-T-F
              </td>
            </tr>
            <tr>
              <td><b>Phần 4 (Đọc A/B/C/D - 10 Đề)</b></td>
              <td>
                <b>Test 1 (Health 1970s):</b> 1.C-2.C-3.D-4.D-5.A &nbsp;|&nbsp;
                <b>Test 2 (Kieran):</b> 1.B-2.C-3.C-4.A-5.B &nbsp;|&nbsp;
                <b>Test 3 (Book reviews):</b> 1.C-2.A-3.A-4.C-5.D <br>
                <b>Test 4 (Galina):</b> 1.C-2.C-3.B-4.D-5.B &nbsp;|&nbsp;
                <b>Test 5 (Pleasure reading):</b> 1.D-2.C-3.B-4.A-5.C &nbsp;|&nbsp;
                <b>Test 6 (Successful students):</b> 1.D-2.B-3.A-4.B-5.C <br>
                <b>Test 7 (Apollo 11):</b> 1.B-2.C-3.C-4.B-5.C &nbsp;|&nbsp;
                <b>Test 8 (Marianne Moore):</b> 1.C-2.D-3.D-4.B-5.B &nbsp;|&nbsp;
                <b>Test 9 (Bought a Zoo):</b> 1.B-2.C-3.B-4.D-5.A &nbsp;|&nbsp;
                <b>Test 10 (Fathers):</b> 1.B-2.B-3.C-4.A-5.D
              </td>
            </tr>
            <tr>
              <td><b>Phần 5 (Điền từ 10đ - 10 Đề)</b></td>
              <td>
                <b>Test 1 (Daniel 11 tuổi):</b> 1.B(an) - 2.B(where) - 3.C(since) - 4.A(at) - 5.B(special) - 6.C(attention) - 7.C(sale) - 8.A(amounts) - 9.C(make) - 10.A(childhood)<br>
                <b>Test 2 (Michelle Obama):</b> 1.A(in) - 2.C(lived) - 3.D(use to) - 4.A(However) - 5.B(second) - 6.D(earn) - 7.C(place) - 8.B(where) - 9.A(got) - 10.B(famous)<br>
                <b>Test 3 (Hi Lee):</b> 1.C(sorry) - 2.C(revising) - 3.B(get) - 4.A(fancy) - 5.B(imagine) - 6.A(useful) - 7.A(exciting) - 8.B(pleased) - 9.C(if) - 10.D(able)<br>
                <b>Test 4 (Tập bơi):</b> 1.B(slipped) - 2.C(felt) - 3.C(begin) - 4.D(into) - 5.D(easier) - 6.B(exercises) - 7.D(bit) - 8.B(how) - 9.D(progress) - 10.B(careful)<br>
                <b>Test 5 (Studio Ghibli):</b> 1.A(well-known) - 2.B(produce) - 3.C(directed) - 4.A(for) - 5.D(modern) - 6.C(by) - 7.B(film) - 8.C(written) - 9.D(well) - 10.C(together)<br>
                <b>Test 6 (Hi Phil):</b> 1.C(for) - 2.D(same) - 3.A(were) - 4.A(but) - 5.B(eat) - 6.A(would) - 7.C(drinks) - 8.C(honestly) - 9.B(good) - 10.D(book)<br>
                <b>Test 7 (Cá Coelacanth):</b> 1.A(which) - 2.D(used) - 3.A(in) - 4.C(worked) - 5.C(unexpected) - 6.B(back) - 7.D(at) - 8.B(famous) - 9.C(name) - 10.C(as)<br>
                <b>Test 8 (Cá voi Mila):</b> 1.A(competition) - 2.B(was) - 3.C(confident) - 4.D(water) - 5.D(few) - 6.B(at) - 7.C(help) - 8.A(understood) - 9.B(up) - 10.C(life)<br>
                <b>Test 9 (Star Trek):</b> 1.B(as) - 2.A(in) - 3.C(different) - 4.D(danger) - 5.A(the) - 6.C(was) - 7.B(make) - 8.A(called) - 9.C(directly) - 10.B(made)<br>
                <b>Test 10 (Thằn lằn VN):</b> 1.C(at) - 2.D(cooking) - 3.D(sent) - 4.A(biologist) - 5.B(discovery) - 6.B(But) - 7.C(served) - 8.A(arrived) - 9.C(same) - 10.A(species)
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      </div>
    </details>
  `;
}

// ==================== 2. KỸ NĂNG NGHE (LISTENING B1) ====================
function selectListeningTab(tabId) {
  stopSpeech();
  STATE.listeningTab = tabId;
  renderMainContent();
}

function renderListeningSection() {
  const pills = `<label class="test-picker">Chọn bài <select aria-label="Chọn đề listening" onchange="selectListeningTab(this.value)">
    <option value="overview" ${STATE.listeningTab === 'overview' ? 'selected' : ''}>Hướng dẫn</option>
    ${LISTENING_TESTS.map((t, idx) => `<option value="${t.id}" ${STATE.listeningTab === t.id ? 'selected' : ''}>Đề ${idx + 1}</option>`).join('')}
  </select></label>`;

  let bodyHtml = "";
  if (STATE.listeningTab === "overview") {
    bodyHtml = renderListeningOverview();
  } else {
    const test = LISTENING_TESTS.find(t => t.id === STATE.listeningTab) || LISTENING_TESTS[0];
    bodyHtml = renderListeningTest(test);
  }

  return `<div class="sub-nav">${pills}</div>${bodyHtml}`;
}

function renderListeningOverview() {
  let structHtml = LISTENING_OVERVIEW.structure.map(s => `
    <div class="question-box" style="border-left:4px solid var(--primary);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <b style="font-size:1.05rem; color:var(--primary-dark);">${s.part}</b>
        <span class="badge badge-blue">${s.points}</span>
      </div>
      <p style="margin-bottom:6px;"><b>Định dạng:</b> ${s.format}</p>
      <p style="color:#b45309; background:#fffbeb; padding:8px 12px; border-radius:8px; font-weight:600;">💡 ${s.tip}</p>
    </div>
  `).join("");

  let exHtml = LISTENING_OVERVIEW.examples.map(ex => renderMCQQuestionBox("listen_ex_" + ex.id, {
    qNum: ex.id.toUpperCase(),
    question: ex.question,
    questionVi: ex.questionVi,
    image: ex.image,
    options: ex.options,
    answer: ex.answer,
    transcript: ex.transcript,
    transcriptVi: ex.transcriptVi,
    tip: ex.explanation
  }, true)).join("");

  return `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">${LISTENING_OVERVIEW.title}</h2>
        <span class="badge badge-purple">25 câu / 45 phút</span>
      </div>
      ${structHtml}
    </div>
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">🎯 2 VÍ DỤ PHÂN TÍCH MẪU TRONG ĐỀ CƯƠNG (Có xuất hiện lại ở Đề 06, 09, 10!)</h2>
      </div>
      ${exHtml}
    </div>
  `;
}

function renderListeningTest(test) {
  // Tính điểm Part 1 + Part 2 đã làm
  const prefix = `listen_${test.id}_`;
  let correctCount = 0;
  let answeredCount = 0;
  [...test.part1, ...test.part2].forEach(q => {
    const uAns = STATE.userAnswers[prefix + q.qNum];
    if (uAns) {
      answeredCount++;
      if (uAns === q.answer) correctCount++;
    }
  });
  test.part3.blanks.forEach(b => {
    const uAns = (STATE.userAnswers[prefix + "b" + b.qNum] || "").trim().toLowerCase();
    if (uAns) {
      answeredCount++;
      const valid = [b.answer, ...(b.altAnswers || [])].map(x => x.toLowerCase());
      if (valid.includes(uAns)) correctCount++;
    }
  });

  const p1Html = test.part1.map(q => renderMCQQuestionBox(prefix + q.qNum, q, true)).join("");
  const p2Html = test.part2.map(q => renderMCQQuestionBox(prefix + q.qNum, q, false)).join("");

  // Part 3: Điền từ vào chỗ trống + Word Bank chia 2 cột cố định bên trái
  const p3 = test.part3;
  const wordBankChips = p3.blanks.map(b => `
    <span class="word-chip" onclick="fillNextEmptyListeningBlank('${test.id}', '${b.answer.replace(/'/g, "\\'")}')" title="Bấm để điền nhanh từ này vào ô trống">
      ${b.answer}
    </span>
  `).join("");

  const liveBlanksText = escapeReadingHtml(p3.textWithBlanks).replace(/\((\d+)\)\s*[_…\.]+/g, (full, numStr) => {
    const qNum = Number(numStr);
    const val = (STATE.userAnswers[prefix + "b" + qNum] || "").trim();
    return `<button type="button" id="listen_lp3_slot_${test.id}_${qNum}" class="cloze-slot-btn ${val ? "answered" : ""}" onclick="jumpToPaneTarget('qbox_${prefix}b${qNum}')">(${qNum}) ${val ? escapeReadingHtml(val) : "____"}</button>`;
  }).replace(/\n/g, "<br>");

  const blanksHtml = p3.blanks.map(b => {
    const key = prefix + "b" + b.qNum;
    const val = STATE.userAnswers[key] || "";
    const valid = [b.answer, ...(b.altAnswers || [])].map(x => x.toLowerCase());
    const isAnswered = val.trim().length > 0;
    const isCorrect = isAnswered && valid.includes(val.trim().toLowerCase());
    const inputClass = isAnswered ? (isCorrect ? "blank-input correct" : "blank-input wrong") : "blank-input";

    return `
      <div id="qbox_${key}" class="question-box ${isAnswered ? (isCorrect ? "correct-box" : "wrong-box") : ""}" style="padding:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
          <span class="badge badge-blue">Câu (${b.qNum})</span>
          <span style="font-size:0.86rem; color:var(--text-muted); flex:1;">${b.context.replace(/\[.*?\]/, "<b>[ ... ]</b>")}</span>
        </div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <input type="text" class="${inputClass}" style="max-width:240px;" placeholder="Nhập từ (${b.qNum})..." value="${val.replace(/"/g, '&quot;')}"
            oninput="liveUpdateListeningSlot('${test.id}', ${b.qNum}, this.value)"
            onchange="handleBlankInput('${key}', this.value)" />
          <div style="font-size:0.86rem; flex:1; min-width:180px;">
            ${(STATE.showBilingual || isAnswered) ? `<span style="color:#15803d; font-weight:700;">Đáp án: ${b.answer}</span><br><span style="color:#b45309;">💡 ${b.hint}</span>` : `<span style="color:#94a3b8;">Bấm chữ trong Hộp từ gợi ý hoặc tự gõ</span>`}
          </div>
        </div>
      </div>
    `;
  }).join("");

  const p3LeftBody = `
    <div style="font-size:0.9rem; color:var(--text-muted); margin-bottom:10px;">${p3.instruction}</div>
    <div class="passage-col" style="margin-bottom:12px;">
      <h4>🇬🇧 Bài Nghe Điền Từ (Bấm vào số để nhảy tới ô nhập)</h4>
      ${liveBlanksText}
    </div>
    ${STATE.showBilingual ? `
      <div class="passage-col vi-col" style="margin-bottom:12px;">
        <h4>🇻🇳 Bản Dịch Tiếng Việt &amp; Giải Thích 12 Từ Điền</h4>
        ${p3.translationVi}
      </div>
    ` : ``}
    <div class="word-bank" style="margin-bottom:0;">
      <div class="word-bank-title">🎁 HỘP TỪ GỢI Ý (Bấm từ để tự điền vào ô trống kế tiếp):</div>
      <div class="word-chips">${wordBankChips}</div>
    </div>
  `;

  const p3RightJump = `<div class="quick-jump-bar">` + p3.blanks.map(b => {
    const val = (STATE.userAnswers[prefix + "b" + b.qNum] || "").trim();
    const valid = [b.answer, ...(b.altAnswers || [])].map(x => x.toLowerCase());
    const cls = val ? (valid.includes(val.toLowerCase()) ? "correct" : "wrong") : "";
    return `<button type="button" class="q-jump-pill ${cls}" onclick="jumpToPaneTarget('qbox_${prefix}b${b.qNum}')">${b.qNum}</button>`;
  }).join("") + `</div>`;

  const p3SplitHtml = renderSplitWorkspace({
    id: `listen_${test.id}_p3`,
    leftTitle: `🎧 ${p3.title} (12 điểm)`,
    leftTools: renderTTSButtons(p3.textWithBlanks, p3.translationVi, true),
    leftBody: p3LeftBody,
    rightTitle: "⌨️ Điền 12 từ vào ô trống (Câu 14–25)",
    rightTools: renderLayoutToggleBtn(),
    rightBody: `${p3RightJump}${blanksHtml}`,
    mobileLabel: "🎧 Xem đoạn nghe & Hộp từ"
  });

  return `
    <div class="score-banner">
      <div>
        <div class="score-text">🎧 ${test.title}: Đúng ${correctCount} / 25 câu (Đã làm: ${answeredCount}/25)</div>
        <div style="font-size:0.86rem; color:#047857;">${test.subtitle}</div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${renderLayoutToggleBtn()}
        <button class="action-btn outline" onclick="fillAllListeningPart3('${test.id}')">✨ Điền mẫu 12 từ Part 3</button>
        <button class="action-btn" style="background:#dc2626;" onclick="resetTestAnswers('${prefix}')">🔄 Làm lại đề này</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">PHẦN 1 (Câu 1 - 7): Nghe hội thoại ngắn & Chọn tranh đúng A, B, C (7 điểm)</h3>
        <span class="badge badge-blue">7 câu trắc nghiệm tranh</span>
      </div>
      ${p1Html}
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">PHẦN 2 (Câu 8 - 13): Nghe 6 đoạn hội thoại & Chọn đáp án A, B, C (6 điểm)</h3>
        <span class="badge badge-purple">6 câu trắc nghiệm</span>
      </div>
      ${p2Html}
    </div>

    ${p3SplitHtml}
  `;
}

// Component dùng chung để render 1 câu trắc nghiệm (Nghe Part 1, Part 2, Đọc Part 1, Part 4)
function renderMCQQuestionBox(stateKey, q, isPictureCols = false) {
  const userAns = STATE.userAnswers[stateKey];
  const isAnswered = Boolean(userAns);
  const isCorrect = userAns === q.answer;
  const boxClass = isAnswered ? (isCorrect ? "question-box correct-box" : "question-box wrong-box") : "question-box";

  const audioSource = q.transcript || q.signText || q.question || "";
  const audioVi = q.transcriptVi || q.signVi || q.questionVi || "";

  const optsHtml = q.options.map(opt => {
    const optKey = typeof opt === "string" ? opt.trim().charAt(0) : opt.key;
    const optText = typeof opt === "string" ? opt : opt.text;
    let btnClass = "opt-btn";
    if (isAnswered) {
      if (optKey === userAns && isCorrect) btnClass += " selected-correct";
      else if (optKey === userAns && !isCorrect) btnClass += " selected-wrong";
      else if (optKey === q.answer) btnClass += " reveal-correct";
    }
    return `
      <button class="${btnClass}" onclick="selectMCQAnswer('${stateKey}', '${optKey}')">
        <span>${optText}</span>
        ${isAnswered && optKey === q.answer ? `<span>✅ Đúng</span>` : (isAnswered && optKey === userAns && !isCorrect ? `<span>❌ Sai</span>` : ``)}
      </button>
    `;
  }).join("");

  const showExplain = STATE.showBilingual || isAnswered;

  return `
    <div id="qbox_${stateKey}" class="${boxClass}">
      <div class="q-header">
        <div>
          <div class="q-title-en">${q.question || `Question ${q.qNum}`}</div>
          ${(STATE.showBilingual || isAnswered) && q.questionVi ? `<div class="q-title-vi">🇻🇳 ${q.questionVi}</div>` : ``}
        </div>
        ${q.noAudio ? "" : renderTTSButtons(audioSource, audioVi, true)}
      </div>

      ${q.image ? `<div class="q-image-wrap"><img src="${q.image}" alt="Question ${q.qNum}" /></div>` : ``}

      ${q.signText ? `
        <div class="transcript-box" style="margin-bottom:10px; background:#f8fafc;">
          <div class="transcript-en"><b>📌 Nội dung biển báo/tin nhắn:</b> ${q.signText}</div>
          ${(STATE.showBilingual || isAnswered) && q.signVi ? `<div class="transcript-vi"><b>🇻🇳 Dịch nghĩa:</b> ${q.signVi}</div>` : ``}
        </div>
      ` : ``}

      <div class="options-grid ${isPictureCols ? 'cols-3' : ''}">
        ${optsHtml}
      </div>

      ${showExplain ? `
        <div class="explain-box">
          <div class="tip-line">🎯 Đáp án đúng: ${q.answer} — ${q.tip || q.explanation || ""}</div>
          ${q.transcript ? `
            <div class="transcript-box">
              <div class="transcript-en"><b>🎙️ Lời thoại tiếng Anh (Tapescript):</b>\n${q.transcript}</div>
              ${q.transcriptVi ? `<div class="transcript-vi"><b>🇻🇳 Dịch lời thoại sang Tiếng Việt:</b>\n${q.transcriptVi}</div>` : ``}
            </div>
          ` : ``}
        </div>
      ` : ``}
    </div>
  `;
}

window.selectMCQAnswer = function(stateKey, optKey) {
  STATE.userAnswers[stateKey] = optKey;
  renderMainContent(`qbox_${stateKey}`);
};

window.handleBlankInput = function(stateKey, value) {
  STATE.userAnswers[stateKey] = value;
  renderMainContent();
};

window.liveUpdateListeningSlot = function(testId, qNum, val) {
  const el = document.getElementById(`listen_lp3_slot_${testId}_${qNum}`);
  if (!el) return;
  const trimmed = String(val || "").trim();
  el.textContent = `(${qNum}) ${trimmed || "____"}`;
  el.classList.toggle("answered", Boolean(trimmed));
};

window.fillNextEmptyListeningBlank = function(testId, word) {
  const test = LISTENING_TESTS.find(t => t.id === testId);
  if (!test) return;
  const prefix = `listen_${test.id}_b`;
  for (const b of test.part3.blanks) {
    if (!STATE.userAnswers[prefix + b.qNum]) {
      STATE.userAnswers[prefix + b.qNum] = word;
      break;
    }
  }
  renderMainContent();
};

window.fillAllListeningPart3 = function(testId) {
  const test = LISTENING_TESTS.find(t => t.id === testId);
  if (!test) return;
  const prefix = `listen_${test.id}_b`;
  test.part3.blanks.forEach(b => {
    STATE.userAnswers[prefix + b.qNum] = b.answer;
  });
  renderMainContent();
};

window.resetTestAnswers = function(prefix, readingTestId = null) {
  Object.keys(STATE.userAnswers).forEach(k => {
    if (k.startsWith(prefix)) delete STATE.userAnswers[k];
  });
  if (readingTestId) {
    delete STATE.readingReviewAll[readingTestId];
  }
  renderMainContent();
};

// ==================== HELPER CHẨN ĐOÁN & CHẾ ĐỘ LUYỆN ĐỌC HIỂU ====================
const READING_VI_CHAR_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const READING_STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "have", "has", "had",
  "are", "was", "were", "will", "would", "could", "should", "they", "them",
  "their", "there", "about", "what", "which", "when", "where", "who", "how",
  "true", "false", "following", "statements", "according", "passage", "does",
  "not", "paragraph", "more", "than", "into", "some", "many", "very", "also"
]);

function escapeReadingHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseOptionText(raw) {
  const optKey = typeof raw === "string" ? raw.trim().charAt(0) : raw.key;
  const full = typeof raw === "string" ? raw.trim() : String(raw.text || "").trim();
  let en = full;
  let vi = "";
  const match = full.match(/\s*\(([^()]*)\)\s*$/);
  if (match && (READING_VI_CHAR_RE.test(match[1]) || /^(ĐÚNG|SAI)!?$/i.test(match[1].trim()))) {
    en = full.slice(0, match.index).trim();
    vi = match[1]
      .replace(/\s*-?\s*(ĐÚNG|SAI)!?$/i, "")
      .trim();
  }
  return { key: optKey, en, vi };
}

function splitPassageSentences(passage) {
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

function extractEvidenceDetails(passage, q, correctEn = "") {
  const sentences = splitPassageSentences(passage);
  if (!sentences.length) return null;
  const normalize = s => String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9'\s]/g, " ").replace(/\s+/g, " ").trim();

  // 1. Ưu tiên khớp cụm trích dẫn tiếng Anh trong explanation ('...')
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
      const matched = fragments.some(frag => normSent.includes(frag));
      if (matched) {
        return {
          raw: sent,
          html: highlightFragmentsInSentence(sent, rawQuote.split(/\.{2,}|\//))
        };
      }
    }
  }

  // 2. Dự phòng: chấm điểm trùng từ khóa nội dung giữa câu hỏi + đáp án đúng với từng câu trong bài
  const qSource = `${q.text || q.question || ""} ${correctEn} ${quotes.join(" ")}`;
  const tokens = Array.from(new Set(
    normalize(qSource)
      .split(/\s+/)
      .filter(w => w.length >= 4 && !READING_STOPWORDS.has(w))
  ));
  if (!tokens.length) return null;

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
  return bestScore >= 2 ? { raw: bestSent, html: escapeReadingHtml(bestSent) } : null;
}

function extractEvidenceSentence(passage, q, correctEn = "") {
  const res = extractEvidenceDetails(passage, q, correctEn);
  return res ? res.html : "";
}

function highlightFragmentsInSentence(sentence, rawFragments) {
  let html = escapeReadingHtml(sentence);
  const frags = rawFragments
    .map(f => f.trim().replace(/^[,.;:\s]+|[,.;:\s]+$/g, ""))
    .filter(f => f.length >= 6)
    .sort((a, b) => b.length - a.length);
  for (const frag of frags) {
    const escapedFrag = escapeReadingHtml(frag).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${escapedFrag})`, "i");
    if (re.test(html)) {
      html = html.replace(re, `<mark class="evidence-mark">$1</mark>`);
      break;
    }
  }
  return html;
}

function extractClozeSentence(passage, qNum, chosenWord = "", correctWord = "", isCorrect = true) {
  const sentences = splitPassageSentences(passage);
  const blankRe = new RegExp(`\\(${qNum}\\)\\s*[.…]+`);
  const found = sentences.find(s => blankRe.test(s));
  if (!found) return "";
  let html = escapeReadingHtml(found);
  const replaceRe = new RegExp(`\\(${qNum}\\)\\s*[.…]+`);
  if (chosenWord && !isCorrect) {
    html = html.replace(
      replaceRe,
      `<span class="cloze-slot wrong">(${qNum}) <s class="cloze-wrong-word">${escapeReadingHtml(chosenWord)}</s> <span class="cloze-right-word">${escapeReadingHtml(correctWord)}</span></span>`
    );
  } else {
    html = html.replace(
      replaceRe,
      `<span class="cloze-slot correct">(${qNum}) ${escapeReadingHtml(correctWord)}</span>`
    );
  }
  return html;
}

function renderInteractiveClozePassage(test, prefix, isReviewAll) {
  const optMap = {};
  test.questions.forEach(q => {
    const opts = {};
    q.options.forEach(raw => {
      const p = parseOptionText(raw);
      opts[p.key] = p.en.replace(/^[A-D]\.\s*/, "").trim();
    });
    optMap[q.qNum] = { answer: q.answer, opts };
  });

  return escapeReadingHtml(test.passage)
    .replace(/\((\d+)\)\s*[.…]+/g, (full, numStr) => {
      const qNum = Number(numStr);
      const qInfo = optMap[qNum];
      if (!qInfo) return full;
      const qBoxId = `qbox_${prefix}${qNum}`;
      const uAns = STATE.userAnswers[prefix + qNum];
      const rightWord = escapeReadingHtml(qInfo.opts[qInfo.answer] || qInfo.answer);
      if (!uAns) {
        if (isReviewAll) {
          return `<button type="button" class="cloze-slot-btn correct" onclick="jumpToPaneTarget('${qBoxId}')">(${qNum}) ${rightWord}</button>`;
        }
        return `<button type="button" class="cloze-slot-btn" onclick="jumpToPaneTarget('${qBoxId}')">(${qNum}) ____</button>`;
      }
      if (uAns === qInfo.answer) {
        return `<button type="button" class="cloze-slot-btn correct" onclick="jumpToPaneTarget('${qBoxId}')">(${qNum}) ${rightWord}</button>`;
      }
      const wrongWord = escapeReadingHtml(qInfo.opts[uAns] || uAns);
      return `<button type="button" class="cloze-slot-btn wrong" onclick="jumpToPaneTarget('${qBoxId}')">(${qNum}) <s class="cloze-wrong-word">${wrongWord}</s> <span class="cloze-right-word">${rightWord}</span></button>`;
    })
    .replace(/\n/g, "<br>");
}

function maskPart5PassageVi(passageVi, prefix, isReviewAll) {
  return String(passageVi || "").replace(/\((\d+)\.\s*[^)]+\)/g, (full, numStr) => {
    const num = Number(numStr);
    if (isReviewAll || Boolean(STATE.userAnswers[prefix + num])) return full;
    return `<b>(${num}. ___)</b>`;
  });
}

window.toggleReadingTranslation = function(testId) {
  STATE.readingShowTrans[testId] = !STATE.readingShowTrans[testId];
  renderMainContent();
};

window.toggleReadingReviewAll = function(testId) {
  STATE.readingReviewAll[testId] = !STATE.readingReviewAll[testId];
  renderMainContent();
};

window.selectReadingAnswer = function(stateKey, optKey) {
  if (STATE.userAnswers[stateKey]) return;
  STATE.userAnswers[stateKey] = optKey;
  renderMainContent(`qbox_${stateKey}`);
};

window.retrySingleQuestion = function(stateKey) {
  delete STATE.userAnswers[stateKey];
  renderMainContent(`qbox_${stateKey}`);
};

window.focusReadingEvidence = function(testId, encodedSentence) {
  const sentence = decodeURIComponent(encodedSentence || "");
  if (!sentence) return;
  STATE.activeEvidence = { testId, sentence };
  renderMainContent();
  setTimeout(() => jumpToPaneTarget(`evTarget_${testId}`), 30);
};

function renderPassageWithHighlightedEvidence(test) {
  const rawHtml = escapeReadingHtml(test.passage).replace(/\n/g, "<br>");
  if (!STATE.activeEvidence || STATE.activeEvidence.testId !== test.id || !STATE.activeEvidence.sentence) {
    return rawHtml;
  }
  const targetEsc = escapeReadingHtml(STATE.activeEvidence.sentence);
  const idx = rawHtml.indexOf(targetEsc);
  if (idx < 0) return rawHtml;
  return (
    rawHtml.slice(0, idx) +
    `<mark id="evTarget_${test.id}" class="evidence-mark">${targetEsc}</mark>` +
    rawHtml.slice(idx + targetEsc.length)
  );
}

function renderReadingQuickJumpBar(questions, prefix) {
  return `<div class="quick-jump-bar">` + questions.map(q => {
    const u = STATE.userAnswers[prefix + q.qNum];
    const cls = u ? (u === q.answer ? "correct" : "wrong") : "";
    return `<button type="button" class="q-jump-pill ${cls}" onclick="jumpToPaneTarget('qbox_${prefix}${q.qNum}')">${q.qNum}</button>`;
  }).join("") + `</div>`;
}

function renderReadingToolbar(testId, prefix, answered, total, allowPassageTrans = true) {
  const showTrans = Boolean(STATE.readingShowTrans[testId]);
  const isReviewAll = Boolean(STATE.readingReviewAll[testId]);
  const guidePart = /^p[1-5]$/.test(STATE.readingPart) ? STATE.readingPart : "p1";
  return `
    <div class="reading-toolbar">
      ${allowPassageTrans ? renderLayoutToggleBtn() : ``}
      ${allowPassageTrans ? `
        <button class="action-btn outline ${showTrans ? "active-trans" : ""}" onclick="toggleReadingTranslation('${testId}')">
          ${showTrans ? "🙈 Ẩn bản dịch bài đọc" : "📖 Hiện bản dịch bài đọc"}
        </button>
      ` : ``}
      <button class="action-btn outline ${isReviewAll ? "active-trans" : ""}" onclick="toggleReadingReviewAll('${testId}')">
        ${isReviewAll ? "🙈 Ẩn đáp án xem trước" : "👁️ Xem đáp án cả đề"}
      </button>
      <button class="action-btn outline" onclick="openReadingGuide('${guidePart}')">💡 Mẹo phần này</button>
      <button class="action-btn" style="background:#dc2626;" onclick="resetTestAnswers('${prefix}', '${testId}')">🔄 Làm lại đề này</button>
    </div>
  `;
}

function renderReadingCompletionBanner(test, prefix, correct, answered, total) {
  if (answered < total) return "";
  return `
    <div class="reading-completion-banner">
      <div>
        <div style="font-weight:800; color:#065f46; font-size:1rem;">🎉 Hoàn thành đề: Đúng ${correct}/${total} câu!</div>
        ${test.quickKey ? `<div style="font-size:0.88rem; color:#047857; margin-top:4px;">⚡ Mã nhớ nhanh: <b>${test.quickKey}</b></div>` : ``}
      </div>
      <button class="action-btn" onclick="resetTestAnswers('${prefix}', '${test.id}')">🔁 Làm lại để ôn tập</button>
    </div>
  `;
}

function renderReadingMCQBox(stateKey, feedbackKey, q, options = {}) {
  const {
    passage = "",
    testId = "",
    isPictureCols = false,
    isReviewAll = false,
    isCloze = false
  } = options;

  const userAns = STATE.userAnswers[stateKey];
  const isAnswered = Boolean(userAns);
  const isCorrect = userAns === q.answer;
  const showFeedback = isAnswered || isReviewAll;
  const boxClass = isAnswered
    ? (isCorrect ? "question-box correct-box" : "question-box wrong-box")
    : "question-box";

  const parsedOpts = q.options.map(parseOptionText);
  const userOpt = parsedOpts.find(o => o.key === userAns) || null;
  const correctOpt = parsedOpts.find(o => o.key === q.answer) || parsedOpts[0];
  const wrongReasonMap = (typeof READING_WRONG_REASONS !== "undefined" && READING_WRONG_REASONS[feedbackKey]) || {};

  const optsHtml = parsedOpts.map(opt => {
    let btnClass = "opt-btn";
    if (isAnswered) {
      if (opt.key === userAns && isCorrect) btnClass += " selected-correct";
      else if (opt.key === userAns && !isCorrect) btnClass += " selected-wrong";
      else if (opt.key === q.answer) btnClass += " reveal-correct";
    } else if (isReviewAll && opt.key === q.answer) {
      btnClass += " reveal-correct";
    }
    return `
      <button class="${btnClass}" onclick="selectReadingAnswer('${stateKey}', '${opt.key}')">
        <span>${opt.en}</span>
        ${showFeedback && opt.key === q.answer ? `<span>✅ Đúng</span>` : (isAnswered && opt.key === userAns && !isCorrect ? `<span>❌ Sai</span>` : ``)}
      </button>
    `;
  }).join("");

  let feedbackHtml = "";
  if (showFeedback) {
    const explainClass = isAnswered
      ? (isCorrect ? "explain-box explain-correct" : "explain-box explain-wrong")
      : "explain-box";

    let evidenceHtml = "";
    if (isCloze && passage) {
      const chosenWord = userOpt ? userOpt.en.replace(/^[A-D]\.\s*/, "").trim() : "";
      const rightWord = correctOpt ? correctOpt.en.replace(/^[A-D]\.\s*/, "").trim() : q.answer;
      const clozeSent = extractClozeSentence(passage, q.qNum, chosenWord, rightWord, !isAnswered || isCorrect);
      if (clozeSent) {
        evidenceHtml = `<div class="evidence-box"><b>📌 Câu chứa chỗ trống (${q.qNum}):</b> ${clozeSent}</div>`;
      }
    } else if (passage) {
      const ev = extractEvidenceDetails(passage, q, correctOpt ? correctOpt.en.replace(/^[A-D]\.\s*/, "") : "");
      if (ev && ev.html) {
        const jumpBtn = testId
          ? `<button type="button" class="evidence-jump-btn" onclick="focusReadingEvidence('${testId}', '${encodeURIComponent(ev.raw)}')">📍 Chỉ trong bài</button>`
          : "";
        evidenceHtml = `<div class="evidence-box"><b>📌 Dẫn chứng trong bài đọc:</b> ${ev.html} ${jumpBtn}</div>`;
      }
    }

    const otherWrongItems = parsedOpts
      .filter(o => o.key !== q.answer && (!isAnswered || o.key !== userAns))
      .map(o => {
        const reason = wrongReasonMap[o.key] || "Không khớp nội dung bài đọc.";
        return `<li><b>${o.en}</b>: ${reason}</li>`;
      }).join("");

    let verdictBlock = "";
    if (isAnswered && !isCorrect && userOpt) {
      const wrongReason = wrongReasonMap[userOpt.key] || "Phương án bạn chọn không khớp thông tin trong bài.";
      verdictBlock = `
        <div class="verdict-line wrong">❌ Bạn chọn ${userOpt.key} (${userOpt.en}) — CHƯA ĐÚNG</div>
        <div class="wrong-diagnosis">
          <b>🔍 Sai ở đâu &amp; sai như thế nào:</b> ${wrongReason}
          ${userOpt.vi ? `<div class="opt-vi-sub">🇻🇳 Nghĩa phương án bạn chọn: ${userOpt.vi}</div>` : ``}
        </div>
        <div class="correct-reason">
          <b>✅ Vì sao đáp án ${correctOpt.key} đúng:</b> <b>${correctOpt.en}</b>${correctOpt.vi ? ` (${correctOpt.vi})` : ``}
          <div style="margin-top:4px;">${q.explanation || ""}</div>
        </div>
      `;
    } else if (isAnswered && isCorrect) {
      verdictBlock = `
        <div class="verdict-line correct">✅ Chính xác! Đáp án ${correctOpt.key} (${correctOpt.en})</div>
        <div class="correct-reason">
          <b>💡 Giải thích:</b> ${q.explanation || ""}
          ${correctOpt.vi ? `<div class="opt-vi-sub">🇻🇳 Nghĩa đáp án: ${correctOpt.vi}</div>` : ``}
        </div>
      `;
    } else {
      verdictBlock = `
        <div class="correct-reason">
          <b>🎯 Đáp án đúng: ${correctOpt.key}</b> — ${correctOpt.en}${correctOpt.vi ? ` (${correctOpt.vi})` : ``}
          <div style="margin-top:4px;">${q.explanation || ""}</div>
        </div>
      `;
    }

    feedbackHtml = `
      <div class="${explainClass}">
        ${verdictBlock}
        ${evidenceHtml}
        ${otherWrongItems ? `
          <details class="other-distractors">
            <summary>🔎 Xem vì sao các phương án còn lại sai</summary>
            <ul>${otherWrongItems}</ul>
          </details>
        ` : ``}
        ${isAnswered && !isCorrect ? `<button class="retry-q-btn" onclick="retrySingleQuestion('${stateKey}')">↺ Làm lại câu này</button>` : ``}
      </div>
    `;
  }

  const audioSource = q.signText || q.question || "";
  const audioVi = q.signVi || q.questionVi || "";

  return `
    <div id="qbox_${stateKey}" class="${boxClass}">
      <div class="q-header">
        <div>
          <div class="q-title-en">${q.question || `Question ${q.qNum}`}</div>
          ${showFeedback && q.questionVi ? `<div class="q-title-vi">🇻🇳 ${q.questionVi}</div>` : ``}
        </div>
        ${q.noAudio ? "" : renderTTSButtons(audioSource, audioVi, false, showFeedback)}
      </div>

      ${q.image ? `<div class="q-image-wrap"><img src="${q.image}" alt="Question ${q.qNum}" /></div>` : ``}

      ${q.signText ? `
        <div class="transcript-box" style="margin-bottom:10px; background:#f8fafc;">
          <div class="transcript-en"><b>📌 Nội dung biển báo/tin nhắn:</b> ${q.signText}</div>
          ${showFeedback && q.signVi ? `<div class="transcript-vi"><b>🇻🇳 Dịch nghĩa:</b> ${q.signVi}</div>` : ``}
        </div>
      ` : ``}

      <div class="options-grid ${isPictureCols ? "cols-3" : ""}">
        ${optsHtml}
      </div>

      ${feedbackHtml}
    </div>
  `;
}

// ==================== 3. KỸ NĂNG ĐỌC (READING B1 - 5 PHẦN) ====================
window.selectReadingPart = function(part) {
  stopSpeech();
  STATE.readingPart = part;
  STATE.readingTestIdx = 0;
  renderMainContent();
};

window.scrollToReadingGuideSection = function(sectionId) {
  const el = document.getElementById(sectionId);
  if (el && typeof el.scrollIntoView === "function") {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

window.openReadingGuide = function(partId) {
  stopSpeech();
  STATE.readingPart = "overview";
  renderMainContent();
  setTimeout(() => {
    const targetId = partId && /^p[1-5]$/.test(partId) ? `rg_section_${partId}` : "rg_timeplan";
    const sectionEl = document.getElementById(targetId);
    if (sectionEl) {
      if (typeof sectionEl.scrollIntoView === "function") {
        sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const exBox = sectionEl.querySelector("details.rg-example-box");
      if (exBox) exBox.open = true;
    }
  }, 40);
};

window.selectReadingTestIdx = function(idx) {
  stopSpeech();
  STATE.readingTestIdx = idx;
  renderMainContent();
};

function renderReadingSection() {
  const parts = [
    { id: "overview", label: "Hướng dẫn" },
    { id: "p1", label: "Phần 1 · Biển báo" },
    { id: "p2", label: "Phần 2 · Ghép người" },
    { id: "p3", label: "Phần 3 · Đúng / Sai" },
    { id: "p4", label: "Phần 4 · Đọc hiểu" },
    { id: "p5", label: "Phần 5 · Điền từ" }
  ];

  const partNav = parts.map(p => `
    <button class="sub-pill ${STATE.readingPart === p.id ? 'active' : ''}" onclick="selectReadingPart('${p.id}')">${p.label}</button>
  `).join("");

  let content = "";
  if (STATE.readingPart === "overview") {
    content = renderReadingOverview();
  } else if (STATE.readingPart === "p1") {
    content = renderReadingPart1();
  } else if (STATE.readingPart === "p2") {
    content = renderReadingPart2();
  } else if (STATE.readingPart === "p3") {
    content = renderReadingPart3();
  } else if (STATE.readingPart === "p4") {
    content = renderReadingPart4();
  } else if (STATE.readingPart === "p5") {
    content = renderReadingPart5();
  }

  return `<div class="sub-nav">${partNav}</div>${content}`;
}

function escapeGuideHtml(str) {
  if (typeof B1Grader !== "undefined" && typeof B1Grader.escapeHtml === "function") {
    return B1Grader.escapeHtml(String(str ?? ""));
  }
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderReadingOverview() {
  const esc = escapeGuideHtml;
  const timePlan = Array.isArray(READING_OVERVIEW.timePlan) ? READING_OVERVIEW.timePlan : [];
  const goldenRules = Array.isArray(READING_OVERVIEW.goldenRules) ? READING_OVERVIEW.goldenRules : [];
  const structure = Array.isArray(READING_OVERVIEW.structure) ? READING_OVERVIEW.structure : [];
  const synonymTable = Array.isArray(READING_OVERVIEW.synonymTable) ? READING_OVERVIEW.synonymTable : [];
  const part5Patterns = Array.isArray(READING_OVERVIEW.part5Patterns) ? READING_OVERVIEW.part5Patterns : [];

  const timePlanHtml = timePlan.map(item => `
    <div class="rg-priority-item">
      <div class="rg-priority-top">
        <span class="rg-priority-num">Ưu tiên #${item.order}</span>
        <span class="rg-meta-chip green">${esc(item.points)}</span>
        <span class="rg-meta-chip blue">${esc(item.time)}</span>
      </div>
      <div class="rg-priority-title">${esc(item.label)}</div>
      <div class="rg-priority-reason">${esc(item.reason)}</div>
      <div class="rg-priority-actions rg-no-print">
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_section_${esc(item.partId)}')">📖 Xem cách làm</button>
        <button type="button" class="q-jump-pill" onclick="selectReadingPart('${esc(item.partId)}')">👉 Luyện ngay</button>
      </div>
    </div>
  `).join("");

  const rulesHtml = goldenRules.map(rule => `
    <div class="rg-rule-card">
      <div class="rg-rule-title">${esc(rule.title)}</div>
      <p class="rg-rule-desc">${esc(rule.desc)}</p>
    </div>
  `).join("");

  const partCardsHtml = structure.map(s => {
    const partId = s.id || "";
    const stepsList = Array.isArray(s.steps) && s.steps.length
      ? `<div class="rg-subblock-title">🪜 Quy trình làm bài từng bước:</div>
         <ol class="rg-steps-list">${s.steps.map(st => `<li>${esc(st)}</li>`).join("")}</ol>`
      : "";
    const trapsList = Array.isArray(s.traps) && s.traps.length
      ? `<div class="rg-traps-box">
           <div class="rg-subblock-title danger">⚠️ Bẫy hay gặp (phải né):</div>
           <ul>${s.traps.map(tr => `<li>${esc(tr)}</li>`).join("")}</ul>
         </div>`
      : "";
    const ex = s.example;
    const exampleHtml = ex ? `
      <details class="rg-example-box" ${partId === "p1" ? "open" : ""}>
        <summary>🎯 Ví dụ thực chiến từ đề cương (${esc(ex.source)}) — bấm để xem phân tích từng bước</summary>
        <div class="rg-example-body">
          <div class="rg-example-quote">
            <div><b>Đề bài:</b> ${esc(ex.prompt)}</div>
            ${ex.promptVi ? `<div class="rg-example-vi">🇻🇳 <b>Hiểu nhanh:</b> ${esc(ex.promptVi)}</div>` : ""}
          </div>
          ${Array.isArray(ex.walkthrough) && ex.walkthrough.length ? `
            <div class="rg-example-steps">
              <b>🔍 Cách suy luận:</b>
              <ul>${ex.walkthrough.map(w => `<li>${esc(w)}</li>`).join("")}</ul>
            </div>` : ""}
          ${Array.isArray(ex.wrongElimination) && ex.wrongElimination.length ? `
            <div class="rg-example-elim">
              <b>🚫 Loại đáp án bẫy:</b>
              <ul>${ex.wrongElimination.map(e => `<li>${esc(e)}</li>`).join("")}</ul>
            </div>` : ""}
          <div class="rg-example-answer">✅ <b>Chốt đáp án:</b> ${esc(ex.answer)}</div>
        </div>
      </details>
    ` : "";

    return `
      <div id="${partId ? `rg_section_${esc(partId)}` : ""}" class="rg-part-card">
        <div class="rg-part-head">
          <div>
            <h3 class="rg-part-title">${esc(s.part)}</h3>
            <div class="rg-meta-row">
              <span class="rg-meta-chip purple">${esc(s.points)}</span>
              ${s.time ? `<span class="rg-meta-chip blue">⏱️ ${esc(s.time)}</span>` : ""}
              ${s.priority ? `<span class="rg-meta-chip amber">⭐ ${esc(s.priority)}</span>` : ""}
            </div>
          </div>
          ${partId ? `<button type="button" class="action-btn outline rg-no-print" onclick="selectReadingPart('${esc(partId)}')">👉 Luyện phần này</button>` : ""}
        </div>
        <p class="rg-part-format"><b>Định dạng:</b> ${esc(s.format)}</p>
        <div class="rg-tip-banner">💡 ${esc(s.tip)}</div>
        ${stepsList}
        ${trapsList}
        ${exampleHtml}
      </div>
    `;
  }).join("");

  const synonymsRowsHtml = synonymTable.map(row => `
    <tr>
      <td><b>${esc(row.part)}</b></td>
      <td><code>${esc(row.inText)}</code></td>
      <td><b style="color:#047857;">${esc(row.inOption)}</b></td>
      <td>${esc(row.meaning)}</td>
    </tr>
  `).join("");

  const part5RowsHtml = part5Patterns.map(p => `
    <tr>
      <td><b style="color:var(--primary-dark);">${esc(p.category)}</b></td>
      <td>${esc(p.rule)}</td>
      <td style="color:#0f766e;">${esc(p.examples)}</td>
    </tr>
  `).join("");

  return `
    <div class="card rg-hero-card">
      <div class="rg-hero-top">
        <div>
          <h2 class="card-title">${esc(READING_OVERVIEW.title)}</h2>
          ${READING_OVERVIEW.subtitle ? `<p class="rg-subtitle">${esc(READING_OVERVIEW.subtitle)}</p>` : ""}
          <div class="rg-meta-row">
            <span class="rg-meta-chip blue">📝 35 câu hỏi</span>
            <span class="rg-meta-chip green">🎯 30 điểm</span>
            <span class="rg-meta-chip amber">⏱️ 45 phút</span>
            <span class="rg-meta-chip purple">📚 Bám sát 100% đề cương</span>
          </div>
        </div>
        <button type="button" class="action-btn outline rg-no-print" onclick="window.print()">🖨️ In / Lưu PDF</button>
      </div>
      <div class="quick-jump-bar rg-no-print" style="margin-top:14px; margin-bottom:0;">
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_timeplan')">⏱️ Thứ tự làm 45p</button>
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_section_p1')">Phần 1 · Biển báo</button>
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_section_p2')">Phần 2 · Ghép người</button>
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_section_p3')">Phần 3 · Đúng/Sai</button>
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_section_p4')">Phần 4 · Đọc hiểu</button>
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_section_p5')">Phần 5 · Điền từ (10đ)</button>
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_synonyms')">🔁 Bảng từ đồng nghĩa</button>
        <button type="button" class="q-jump-pill" onclick="scrollToReadingGuideSection('rg_part5_cheatsheet')">🏆 9 Quy luật Phần 5</button>
      </div>
    </div>

    <div id="rg_timeplan" class="card">
      <div class="card-header">
        <h2 class="card-title">⏱️ Lộ trình 45 phút: Làm phần nào trước để lấy điểm cao nhất?</h2>
      </div>
      <p style="color:#475569; margin-bottom:12px;">Đừng làm máy móc từ Phần 1 → Phần 5. Hãy làm theo thứ tự từ <b>dễ &amp; nhiều điểm nhất</b> trước để chắc chắn gom đủ 15–20 điểm ngay trong 20 phút đầu!</p>
      <div class="rg-priority-grid">${timePlanHtml}</div>
      <h3 style="margin:18px 0 10px; font-size:1.02rem; color:#0f172a;">🧭 4 Nguyên tắc sống còn cho người mất gốc</h3>
      <div class="rg-rules-grid">${rulesHtml}</div>
    </div>

    <div id="rg_parts" class="card">
      <div class="card-header">
        <h2 class="card-title">🪜 Hướng dẫn cầm tay chỉ việc từng phần (Phần 1 → Phần 5)</h2>
      </div>
      ${partCardsHtml}
    </div>

    <div id="rg_synonyms" class="card">
      <div class="card-header">
        <h2 class="card-title">🔁 Bảng 12 Cặp Từ Đồng Nghĩa (Paraphrase) Hay Gặp Nhất Trong Đề Cương</h2>
      </div>
      <p style="color:#475569; margin-bottom:8px;">Đề thi B1 ít khi lặp lại nguyên xi chữ trong bài đọc — đáp án đúng thường đổi sang cụm từ tương đương dưới đây:</p>
      <div style="overflow-x:auto;">
        <table class="quick-table">
          <thead>
            <tr>
              <th>Phần</th>
              <th>Trong biển báo / bài đọc</th>
              <th>Trong đáp án đúng</th>
              <th>Nghĩa tiếng Việt</th>
            </tr>
          </thead>
          <tbody>${synonymsRowsHtml}</tbody>
        </table>
      </div>
    </div>

    <div id="rg_part5_cheatsheet" class="card">
      <div class="card-header">
        <h2 class="card-title">🏆 9 Quy Luật Ngữ Pháp &amp; Cụm Từ Ăn Trọn 10 Điểm Phần 5</h2>
        <button type="button" class="action-btn rg-no-print" onclick="selectReadingPart('p5')">🚀 Vào luyện Phần 5 ngay (10 điểm)</button>
      </div>
      <p style="color:#475569; margin-bottom:8px;">Phần 5 chiếm tới <b>1/3 tổng điểm bài Đọc</b> nhưng lại có quy luật cực rõ ràng. Học chắc 9 quy luật dưới đây từ 10 đề cương là khoanh cực nhanh:</p>
      <div style="overflow-x:auto;">
        <table class="quick-table">
          <thead>
            <tr>
              <th>Nhóm quy luật</th>
              <th>Dấu hiệu nhận biết nhanh</th>
              <th>Ví dụ thực tế trong 10 bài Phần 5</th>
            </tr>
          </thead>
          <tbody>${part5RowsHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderTestSelectorPills(testsArray) {
  return `<div class="sub-nav" style="background:#f8fafc;">` + testsArray.map((t, idx) => `
    <button class="sub-pill ${STATE.readingTestIdx === idx ? 'active' : ''}" onclick="selectReadingTestIdx(${idx})">${t.title.split(':')[0]}</button>
  `).join("") + `</div>`;
}

function renderReadingPart1() {
  const test = READING_PART1_TESTS[STATE.readingTestIdx] || READING_PART1_TESTS[0];
  const prefix = `read_p1_${test.id}_`;
  const isReviewAll = Boolean(STATE.readingReviewAll[test.id]);
  let correct = 0, answered = 0;
  test.questions.forEach(q => {
    const u = STATE.userAnswers[prefix + q.qNum];
    if (u) { answered++; if (u === q.answer) correct++; }
  });

  const qHtml = test.questions.map(q => renderReadingMCQBox(prefix + q.qNum, `${test.id}_${q.qNum}`, q, {
    isReviewAll
  })).join("");

  return `
    ${renderTestSelectorPills(READING_PART1_TESTS)}
    <div class="score-banner">
      <div>
        <div class="score-text">📖 ${test.title}: Đúng ${correct} / 5 câu (Đã làm: ${answered}/5)</div>
        <div style="font-size:0.86rem; color:#475569; margin-top:2px;">Chọn A, B hoặc C để chấm ngay và xem chi tiết câu sai ở đâu.</div>
      </div>
      ${renderReadingToolbar(test.id, prefix, answered, 5, false)}
    </div>
    ${renderReadingCompletionBanner(test, prefix, correct, answered, 5)}
    <div class="card">${qHtml}</div>
  `;
}

function renderReadingPart2() {
  const test = READING_PART2_TESTS[STATE.readingTestIdx] || READING_PART2_TESTS[0];
  const prefix = `read_p2_${test.id}_`;
  const showTrans = Boolean(STATE.readingShowTrans[test.id]);
  const isReviewAll = Boolean(STATE.readingReviewAll[test.id]);
  let correct = 0, answered = 0;
  test.questions.forEach(q => {
    const u = STATE.userAnswers[prefix + q.qNum];
    if (u) { answered++; if (u === q.answer) correct++; }
  });

  const p2LeftJump = `<div class="quick-jump-bar">` + test.passages.map(p =>
    `<button type="button" class="q-jump-pill" onclick="jumpToPaneTarget('p2_passage_${test.id}_${p.key}')">Đoạn ${p.key}</button>`
  ).join("") + `</div>`;

  const passagesHtml = p2LeftJump + test.passages.map(p => `
    <div id="p2_passage_${test.id}_${p.key}" class="question-box" style="background:#fff; border-left:4px solid var(--primary);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <b style="color:var(--primary-dark); font-size:1.02rem;">${p.title}</b>
        ${renderTTSButtons(p.text, p.textVi, false, showTrans)}
      </div>
      <div style="font-size:0.93rem; margin-bottom:6px;">${p.text}</div>
      ${showTrans ? `<div style="font-size:0.9rem; color:#0f766e; background:#f0fdf4; padding:8px 10px; border-radius:8px;">🇻🇳 <b>Dịch:</b> ${p.textVi}</div>` : ``}
    </div>
  `).join("");

  const qHtml = test.questions.map(q => {
    const key = prefix + q.qNum;
    const uAns = STATE.userAnswers[key];
    const isAnswered = Boolean(uAns);
    const isCorrect = uAns === q.answer;
    const showFeedback = isAnswered || isReviewAll;
    const boxClass = isAnswered ? (isCorrect ? "question-box correct-box" : "question-box wrong-box") : "question-box";

    const btns = ["A", "B", "C", "D", "E"].map(letter => {
      let c = "opt-btn";
      if (isAnswered) {
        if (letter === uAns && isCorrect) c += " selected-correct";
        else if (letter === uAns && !isCorrect) c += " selected-wrong";
        else if (letter === q.answer) c += " reveal-correct";
      } else if (isReviewAll && letter === q.answer) {
        c += " reveal-correct";
      }
      return `<button class="${c}" style="justify-content:center;" onclick="selectReadingAnswer('${key}', '${letter}')">Ghép ${letter}</button>`;
    }).join("");

    let feedbackHtml = "";
    if (showFeedback) {
      const explainClass = isAnswered
        ? (isCorrect ? "explain-box explain-correct" : "explain-box explain-wrong")
        : "explain-box";
      const rightPassage = test.passages.find(p => p.key === q.answer);
      const wrongPassage = isAnswered && !isCorrect ? test.passages.find(p => p.key === uAns) : null;
      const ownerQ = isAnswered && !isCorrect ? test.questions.find(other => other.answer === uAns && other.qNum !== q.qNum) : null;

      let detailHtml = "";
      if (isAnswered && !isCorrect && wrongPassage) {
        detailHtml = `
          <div class="verdict-line wrong">❌ Bạn chọn Đoạn ${uAns} (${wrongPassage.title}) — CHƯA ĐÚNG</div>
          <div class="wrong-diagnosis">
            <b>🔍 Sai ở đâu &amp; sai như thế nào:</b> Nội dung của <b>${wrongPassage.title}</b> là: <i>"${wrongPassage.textVi}"</i>
            ${ownerQ ? `<div style="margin-top:4px;">👉 Thực tế đoạn <b>${uAns}</b> khớp với <b>Người ${ownerQ.qNum}</b> (${ownerQ.explanation}), không khớp với nhu cầu của Người ${q.qNum} (<i>${q.textVi}</i>).</div>` : ``}
          </div>
          <div class="correct-reason">
            <b>✅ Đoạn đúng là ${q.answer}${rightPassage ? ` (${rightPassage.title})` : ""}:</b> ${q.explanation}
            ${rightPassage ? `<div class="opt-vi-sub">🇻🇳 Tóm tắt đoạn ${q.answer}: ${rightPassage.textVi}</div>` : ``}
          </div>
        `;
      } else if (isAnswered && isCorrect) {
        detailHtml = `
          <div class="verdict-line correct">✅ Chính xác! Đoạn ${q.answer}${rightPassage ? ` (${rightPassage.title})` : ""}</div>
          <div class="correct-reason">
            <b>💡 Giải thích:</b> ${q.explanation}
            ${rightPassage ? `<div class="opt-vi-sub">🇻🇳 Tóm tắt đoạn ${q.answer}: ${rightPassage.textVi}</div>` : ``}
          </div>
        `;
      } else {
        detailHtml = `
          <div class="correct-reason">
            <b>🎯 Đáp án đúng: Đoạn ${q.answer}${rightPassage ? ` (${rightPassage.title})` : ""}</b> — ${q.explanation}
          </div>
        `;
      }

      feedbackHtml = `
        <div class="${explainClass}">
          ${detailHtml}
          ${isAnswered && !isCorrect ? `<button class="retry-q-btn" onclick="retrySingleQuestion('${key}')">↺ Làm lại câu này</button>` : ``}
        </div>
      `;
    }

    return `
      <div id="qbox_${key}" class="${boxClass}">
        <div class="q-header">
          <div>
            <div class="q-title-en">${q.text}</div>
            ${showFeedback ? `<div class="q-title-vi">🇻🇳 ${q.textVi}</div>` : ``}
          </div>
          ${renderTTSButtons(q.text, q.textVi, false, showFeedback)}
        </div>
        <div class="options-grid cols-5">${btns}</div>
        ${feedbackHtml}
      </div>
    `;
  }).join("");

  const splitHtml = renderSplitWorkspace({
    id: `read_${test.id}`,
    leftTitle: "📄 5 ĐOẠN VĂN LỰA CHỌN (A - E)",
    leftBody: passagesHtml,
    rightTitle: "👤 5 NGƯỜI CẦN GHÉP (1 - 5)",
    rightBody: `${renderReadingQuickJumpBar(test.questions, prefix)}${qHtml}`,
    mobileLabel: "📄 Xem 5 đoạn văn A–E"
  });

  return `
    ${renderTestSelectorPills(READING_PART2_TESTS)}
    <div class="score-banner">
      <div>
        <div class="score-text">📖 ${test.title}: Đúng ${correct} / 5 câu (Đã làm: ${answered}/5)</div>
        <div style="font-size:0.88rem; color:#047857;">${test.topicVi}</div>
      </div>
      ${renderReadingToolbar(test.id, prefix, answered, 5, true)}
    </div>
    ${renderReadingCompletionBanner(test, prefix, correct, answered, 5)}
    ${splitHtml}
  `;
}

function renderReadingPart3() {
  const test = READING_PART3_TESTS[STATE.readingTestIdx] || READING_PART3_TESTS[0];
  const prefix = `read_p3_${test.id}_`;
  const showTrans = Boolean(STATE.readingShowTrans[test.id]);
  const isReviewAll = Boolean(STATE.readingReviewAll[test.id]);
  const paneTab = STATE.paneTabs[`read_${test.id}`] || "en";
  let correct = 0, answered = 0;
  test.questions.forEach(q => {
    const u = STATE.userAnswers[prefix + q.qNum];
    if (u) { answered++; if (u === q.answer) correct++; }
  });

  const qHtml = test.questions.map(q => {
    const key = prefix + q.qNum;
    const uAns = STATE.userAnswers[key];
    const isAnswered = Boolean(uAns);
    const isCorrect = uAns === q.answer;
    const showFeedback = isAnswered || isReviewAll;
    const boxClass = isAnswered ? (isCorrect ? "question-box correct-box" : "question-box wrong-box") : "question-box";

    const btns = [
      { k: "T", label: "T - TRUE (Đúng với bài đọc)" },
      { k: "F", label: "F - FALSE (Sai / Không đúng với bài đọc)" }
    ].map(item => {
      let c = "opt-btn";
      if (isAnswered) {
        if (item.k === uAns && isCorrect) c += " selected-correct";
        else if (item.k === uAns && !isCorrect) c += " selected-wrong";
        else if (item.k === q.answer) c += " reveal-correct";
      } else if (isReviewAll && item.k === q.answer) {
        c += " reveal-correct";
      }
      return `<button class="${c}" onclick="selectReadingAnswer('${key}', '${item.k}')"><span>${item.label}</span></button>`;
    }).join("");

    let feedbackHtml = "";
    if (showFeedback) {
      const explainClass = isAnswered
        ? (isCorrect ? "explain-box explain-correct" : "explain-box explain-wrong")
        : "explain-box";
      const ev = extractEvidenceDetails(test.passage, q);
      let detailHtml = "";
      if (isAnswered && !isCorrect) {
        const whyWrong = q.answer === "F"
          ? `Bạn chọn <b>T (Đúng)</b>, nhưng thông tin trong câu này <b>SAI / TRÁI NGƯỢC</b> với nội dung bài đọc.`
          : `Bạn chọn <b>F (Sai)</b>, nhưng thực tế câu này <b>HOÀN TOÀN ĐÚNG</b> với bài đọc (được diễn đạt lại bằng từ đồng nghĩa/cấu trúc tương đương).`;
        detailHtml = `
          <div class="verdict-line wrong">❌ Bạn chọn ${uAns === "T" ? "T (TRUE)" : "F (FALSE)"} — CHƯA ĐÚNG</div>
          <div class="wrong-diagnosis"><b>🔍 Sai ở đâu &amp; sai như thế nào:</b> ${whyWrong}</div>
          <div class="correct-reason"><b>✅ Đáp án đúng là ${q.answer === "T" ? "T (TRUE)" : "F (FALSE)"}:</b> ${q.explanation}</div>
        `;
      } else if (isAnswered && isCorrect) {
        detailHtml = `
          <div class="verdict-line correct">✅ Chính xác! Đáp án ${q.answer === "T" ? "T (TRUE)" : "F (FALSE)"}</div>
          <div class="correct-reason"><b>💡 Giải thích:</b> ${q.explanation}</div>
        `;
      } else {
        detailHtml = `
          <div class="correct-reason"><b>🎯 Đáp án: ${q.answer === "T" ? "T (TRUE)" : "F (FALSE)"}</b> — ${q.explanation}</div>
        `;
      }

      const evBlock = ev && ev.html
        ? `<div class="evidence-box"><b>📌 Dẫn chứng trong bài đọc:</b> ${ev.html} <button type="button" class="evidence-jump-btn" onclick="focusReadingEvidence('${test.id}', '${encodeURIComponent(ev.raw)}')">📍 Chỉ trong bài</button></div>`
        : "";

      feedbackHtml = `
        <div class="${explainClass}">
          ${detailHtml}
          ${evBlock}
          ${isAnswered && !isCorrect ? `<button class="retry-q-btn" onclick="retrySingleQuestion('${key}')">↺ Làm lại câu này</button>` : ``}
        </div>
      `;
    }

    return `
      <div id="qbox_${key}" class="${boxClass}">
        <div class="q-header">
          <div>
            <div class="q-title-en">${q.text}</div>
            ${showFeedback ? `<div class="q-title-vi">🇻🇳 ${q.textVi}</div>` : ``}
          </div>
          ${renderTTSButtons(q.text, q.textVi, false, showFeedback)}
        </div>
        <div class="options-grid cols-3">${btns}</div>
        ${feedbackHtml}
      </div>
    `;
  }).join("");

  const highlightedPassage = renderPassageWithHighlightedEvidence(test);
  const leftTabs = showTrans ? `
    <div class="pane-tabs">
      <button type="button" class="pane-tab ${paneTab === "en" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'en')">🇬🇧 Tiếng Anh</button>
      <button type="button" class="pane-tab ${paneTab === "vi" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'vi')">🇻🇳 Dịch Việt</button>
      <button type="button" class="pane-tab ${paneTab === "both" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'both')">📖 Song ngữ</button>
    </div>
  ` : "";

  let leftBody = "";
  if (!showTrans || paneTab === "en") {
    leftBody = `<div class="passage-col">${highlightedPassage}</div>`;
  } else if (paneTab === "vi") {
    leftBody = `<div class="passage-col vi-col">${test.passageVi}</div>`;
  } else {
    leftBody = `
      <div class="passage-col" style="margin-bottom:10px;"><h4>🇬🇧 Văn bản gốc Tiếng Anh</h4>${highlightedPassage}</div>
      <div class="passage-col vi-col"><h4>🇻🇳 Tóm tắt &amp; Dịch nghĩa Tiếng Việt</h4>${test.passageVi}</div>
    `;
  }

  const splitHtml = renderSplitWorkspace({
    id: `read_${test.id}`,
    leftTitle: "📖 BÀI ĐỌC TIẾNG ANH",
    leftTools: `${leftTabs}${renderTTSButtons(test.passage, test.passageVi, false, showTrans)}`,
    leftBody,
    rightTitle: "✅ 10 CÂU HỎI ĐÚNG / SAI (TRUE / FALSE)",
    rightBody: `${renderReadingQuickJumpBar(test.questions, prefix)}${qHtml}`,
    mobileLabel: "📖 Xem bài đọc"
  });

  return `
    ${renderTestSelectorPills(READING_PART3_TESTS)}
    <div class="score-banner">
      <div>
        <div class="score-text">📖 ${test.title}: Đúng ${correct} / 10 câu (Đã làm: ${answered}/10)</div>
        <div style="font-size:0.86rem; color:#475569; margin-top:2px;">Bài đọc cố định bên trái, chọn T hoặc F ở bên phải — bấm 📍 Chỉ trong bài để tô sáng câu dẫn chứng.</div>
      </div>
      ${renderReadingToolbar(test.id, prefix, answered, 10, true)}
    </div>
    ${renderReadingCompletionBanner(test, prefix, correct, answered, 10)}
    ${splitHtml}
  `;
}

function renderReadingPart4() {
  const test = READING_PART4_TESTS[STATE.readingTestIdx] || READING_PART4_TESTS[0];
  const prefix = `read_p4_${test.id}_`;
  const showTrans = Boolean(STATE.readingShowTrans[test.id]);
  const isReviewAll = Boolean(STATE.readingReviewAll[test.id]);
  const paneTab = STATE.paneTabs[`read_${test.id}`] || "en";
  let correct = 0, answered = 0;
  test.questions.forEach(q => {
    const u = STATE.userAnswers[prefix + q.qNum];
    if (u) { answered++; if (u === q.answer) correct++; }
  });

  const qHtml = test.questions.map(q => renderReadingMCQBox(prefix + q.qNum, `${test.id}_${q.qNum}`, q, {
    passage: test.passage,
    testId: test.id,
    isReviewAll
  })).join("");

  const highlightedPassage = renderPassageWithHighlightedEvidence(test);
  const leftTabs = showTrans ? `
    <div class="pane-tabs">
      <button type="button" class="pane-tab ${paneTab === "en" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'en')">🇬🇧 Tiếng Anh</button>
      <button type="button" class="pane-tab ${paneTab === "vi" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'vi')">🇻🇳 Dịch Việt</button>
      <button type="button" class="pane-tab ${paneTab === "both" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'both')">📖 Song ngữ</button>
    </div>
  ` : "";

  let leftBody = "";
  if (!showTrans || paneTab === "en") {
    leftBody = `<div class="passage-col">${highlightedPassage}</div>`;
  } else if (paneTab === "vi") {
    leftBody = `<div class="passage-col vi-col">${test.passageVi}</div>`;
  } else {
    leftBody = `
      <div class="passage-col" style="margin-bottom:10px;"><h4>🇬🇧 Văn bản Tiếng Anh</h4>${highlightedPassage}</div>
      <div class="passage-col vi-col"><h4>🇻🇳 Bản dịch &amp; Ý chính Tiếng Việt</h4>${test.passageVi}</div>
    `;
  }

  const splitHtml = renderSplitWorkspace({
    id: `read_${test.id}`,
    leftTitle: "📖 BÀI ĐỌC HIỂU",
    leftTools: `${leftTabs}${renderTTSButtons(test.passage, test.passageVi, false, showTrans)}`,
    leftBody,
    rightTitle: "📝 5 CÂU HỎI TRẮC NGHIỆM (A, B, C, D)",
    rightBody: `${renderReadingQuickJumpBar(test.questions, prefix)}${qHtml}`,
    mobileLabel: "📖 Xem bài đọc"
  });

  return `
    ${renderTestSelectorPills(READING_PART4_TESTS)}
    <div class="score-banner">
      <div>
        <div class="score-text">📖 ${test.title}: Đúng ${correct} / 5 câu (Đã làm: ${answered}/5)</div>
        <div style="font-size:0.86rem; color:#475569; margin-top:2px;">Đọc văn bản bên trái, chọn A, B, C hoặc D ở bên phải để xem chẩn đoán lỗi sai &amp; dẫn chứng ngay lập tức.</div>
      </div>
      ${renderReadingToolbar(test.id, prefix, answered, 5, true)}
    </div>
    ${renderReadingCompletionBanner(test, prefix, correct, answered, 5)}
    ${splitHtml}
  `;
}

function renderReadingPart5() {
  const test = READING_PART5_TESTS[STATE.readingTestIdx] || READING_PART5_TESTS[0];
  const prefix = `read_p5_${test.id}_`;
  const showTrans = Boolean(STATE.readingShowTrans[test.id]);
  const isReviewAll = Boolean(STATE.readingReviewAll[test.id]);
  const paneTab = STATE.paneTabs[`read_${test.id}`] || "en";
  let correct = 0, answered = 0;
  test.questions.forEach(q => {
    const u = STATE.userAnswers[prefix + q.qNum];
    if (u) { answered++; if (u === q.answer) correct++; }
  });

  const qHtml = test.questions.map(q => renderReadingMCQBox(prefix + q.qNum, `${test.id}_${q.qNum}`, {
    qNum: q.qNum,
    question: `Chỗ trống (${q.qNum})`,
    noAudio: true,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation
  }, {
    passage: test.passage,
    isPictureCols: true,
    isReviewAll,
    isCloze: true
  })).join("");

  const interactiveEn = renderInteractiveClozePassage(test, prefix, isReviewAll);
  const safeVi = maskPart5PassageVi(test.passageVi, prefix, isReviewAll);
  const leftTabs = showTrans ? `
    <div class="pane-tabs">
      <button type="button" class="pane-tab ${paneTab === "en" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'en')">🇬🇧 Đoạn văn</button>
      <button type="button" class="pane-tab ${paneTab === "vi" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'vi')">🇻🇳 Dịch Việt</button>
      <button type="button" class="pane-tab ${paneTab === "both" ? "active" : ""}" onclick="setPaneTab('read_${test.id}', 'both')">📖 Song ngữ</button>
    </div>
  ` : "";

  let leftBody = "";
  if (!showTrans || paneTab === "en") {
    leftBody = `<div class="passage-col"><div style="font-size:0.82rem; color:#475569; margin-bottom:8px;">💡 Bấm trực tiếp vào ô <b>(N)</b> trong đoạn văn để nhảy ngay tới câu hỏi bên phải:</div>${interactiveEn}</div>`;
  } else if (paneTab === "vi") {
    leftBody = `<div class="passage-col vi-col">${safeVi}</div>`;
  } else {
    leftBody = `
      <div class="passage-col" style="margin-bottom:10px;"><h4>🇬🇧 Đoạn văn có 10 chỗ trống</h4>${interactiveEn}</div>
      <div class="passage-col vi-col"><h4>🇻🇳 Dịch nghĩa (ẩn đáp án câu chưa làm)</h4>${safeVi}</div>
    `;
  }

  const splitHtml = renderSplitWorkspace({
    id: `read_${test.id}`,
    leftTitle: "📄 ĐOẠN VĂN ĐIỀN TỪ (1 - 10)",
    leftTools: `${leftTabs}${renderTTSButtons(test.passage, test.passageVi, false, showTrans)}`,
    leftBody,
    rightTitle: "✏️ CHỌN ĐÁP ÁN 10 CHỖ TRỐNG",
    rightBody: `${renderReadingQuickJumpBar(test.questions, prefix)}${qHtml}`,
    mobileLabel: "📄 Xem đoạn điền từ"
  });

  return `
    ${renderTestSelectorPills(READING_PART5_TESTS)}
    <div class="score-banner">
      <div>
        <div class="score-text">🔥 ${test.title}: Đúng ${correct} / 10 câu (Đã làm: ${answered}/10 - Chiếm 10 điểm!)</div>
        <div style="font-size:0.86rem; color:#475569; margin-top:2px;">Đoạn văn cố định bên trái và tự điền ngay khi bạn chọn đáp án bên phải.</div>
      </div>
      ${renderReadingToolbar(test.id, prefix, answered, 10, true)}
    </div>
    ${renderReadingCompletionBanner(test, prefix, correct, answered, 10)}
    ${splitHtml}
  `;
}

// ==================== 4. KỸ NĂNG VIẾT (WRITING B1 - 3 PHẦN) ====================
window.selectWritingTab = function(tab) {
  stopSpeech();
  STATE.writingTab = tab;
  STATE.writingTestIdx = 0;
  renderMainContent();
};

window.selectWritingTestIdx = function(idx) {
  stopSpeech();
  STATE.writingTestIdx = idx;
  renderMainContent();
};

window.setWritingP1Mode = function(mode) {
  STATE.writingP1Mode = mode;
  renderMainContent();
};

function renderWritingSection() {
  const tabs = [
    { id: "overview", label: "Hướng dẫn" },
    { id: "p1", label: "Phần 1 · Viết lại câu" },
    { id: "p2", label: "Phần 2 · Email" },
    { id: "p3", label: "Phần 3 · Đoạn văn" }
  ];

  const nav = tabs.map(t => `
    <button class="sub-pill ${STATE.writingTab === t.id ? 'active' : ''}" onclick="selectWritingTab('${t.id}')">${t.label}</button>
  `).join("");

  let body = "";
  if (STATE.writingTab === "overview") body = renderWritingOverview();
  else if (STATE.writingTab === "p1") body = renderWritingPart1();
  else if (STATE.writingTab === "p2") body = renderWritingPart2();
  else if (STATE.writingTab === "p3") body = renderWritingPart3();

  return `<div class="sub-nav">${nav}</div>${body}`;
}

function renderWritingOverview() {
  const structHtml = WRITING_OVERVIEW.structure.map(s => `
    <div class="question-box" style="border-left:4px solid #16a34a;">
      <b style="color:#15803d; font-size:1.03rem;">${s.part}</b>
      <p style="margin:4px 0;"><b>Yêu cầu:</b> ${s.format}</p>
      <p style="color:#b45309; background:#fffbeb; padding:8px 10px; border-radius:8px; font-weight:600;">💡 ${s.tip}</p>
    </div>
  `).join("");

  const formulasHtml = WRITING_OVERVIEW.formulas.map(f => `
    <tr>
      <td><b>#${f.id}</b></td>
      <td><b style="color:var(--primary-dark);">${f.rule}</b><br><span style="color:#0f766e; font-size:0.86rem;">Ý nghĩa: ${f.mean}</span></td>
      <td>${f.ex}</td>
    </tr>
  `).join("");

  return `
    <div class="card">
      <div class="card-header"><h2 class="card-title">${WRITING_OVERVIEW.title}</h2></div>
      ${structHtml}
    </div>

    <div class="card">
      <div class="card-header"><h2 class="card-title">🛠️ 2 KHUNG SƯỜN VIẾT EMAIL VẠN NĂNG (HỌC THUỘC ĐỂ LẮP VÀO MỌI ĐỀ THI!)</h2></div>
      <div class="bilingual-passage">
        <div class="passage-col">
          <h4>${WRITING_OVERVIEW.emailTemplates.informal.title}</h4>
          ${renderTTSButtons(WRITING_OVERVIEW.emailTemplates.informal.template, WRITING_OVERVIEW.emailTemplates.informal.templateVi)}
          <div style="margin-top:8px; font-weight:700; color:#1e3a8a;">${WRITING_OVERVIEW.emailTemplates.informal.template}</div>
          <div style="margin-top:8px; color:#0f766e; font-size:0.9rem;">🇻🇳 ${WRITING_OVERVIEW.emailTemplates.informal.templateVi}</div>
        </div>
        <div class="passage-col">
          <h4>${WRITING_OVERVIEW.emailTemplates.formal.title}</h4>
          ${renderTTSButtons(WRITING_OVERVIEW.emailTemplates.formal.template, WRITING_OVERVIEW.emailTemplates.formal.templateVi)}
          <div style="margin-top:8px; font-weight:700; color:#1e3a8a;">${WRITING_OVERVIEW.emailTemplates.formal.template}</div>
          <div style="margin-top:8px; color:#0f766e; font-size:0.9rem;">🇻🇳 ${WRITING_OVERVIEW.emailTemplates.formal.templateVi}</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h2 class="card-title">📐 BẢNG 13 NHÓM CÔNG THỨC VIẾT LẠI CÂU TRONG ĐỀ CƯƠNG</h2></div>
      <div style="overflow-x:auto;">
        <table class="quick-table">
          <thead><tr><th>STT</th><th>Công thức chuyển đổi</th><th>Ví dụ trong đề cương</th></tr></thead>
          <tbody>${formulasHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderWritingPart1() {
  const testPills = `<div class="sub-nav" style="background:#f8fafc;">` +
    `<button class="sub-pill ${STATE.writingTestIdx === -1 ? 'active' : ''}" onclick="selectWritingTestIdx(-1)">🔥 Tất cả 50 câu (10 Đề)</button>` +
    WRITING_PART1_TESTS.map((t, idx) => `
      <button class="sub-pill ${STATE.writingTestIdx === idx ? 'active' : ''}" onclick="selectWritingTestIdx(${idx})">Test ${idx + 1 < 10 ? '0' + (idx + 1) : idx + 1}</button>
    `).join("") + `</div>`;

  const selectedTests = STATE.writingTestIdx === -1 ? WRITING_PART1_TESTS : [WRITING_PART1_TESTS[STATE.writingTestIdx] || WRITING_PART1_TESTS[0]];

  let totalQ = 0, correct = 0, answered = 0;
  selectedTests.forEach(t => {
    t.questions.forEach(q => {
      totalQ++;
      const k = `write_p1_${t.id}_${q.qNum}`;
      const u = (STATE.userAnswers[k] || "").trim().toLowerCase();
      if (u) {
        answered++;
        const valid = [q.answer, ...(q.altAnswers || [])].map(x => x.toLowerCase());
        if (valid.includes(u)) correct++;
      }
    });
  });

  const testsHtml = selectedTests.map(t => {
    const qList = t.questions.map(q => {
      const k = `write_p1_${t.id}_${q.qNum}`;
      const uVal = STATE.userAnswers[k] || "";
      const valid = [q.answer, ...(q.altAnswers || [])].map(x => x.toLowerCase());
      const isAnswered = uVal.trim().length > 0;
      const isCorrect = isAnswered && valid.includes(uVal.trim().toLowerCase());
      const boxClass = isAnswered ? (isCorrect ? "question-box correct-box" : "question-box wrong-box") : "question-box";

      let interactionHtml = "";
      if (STATE.writingP1Mode === "quiz") {
        interactionHtml = `<div class="options-grid cols-3">` + q.options.map(opt => {
          let c = "opt-btn";
          if (isAnswered) {
            if (opt.toLowerCase() === uVal.toLowerCase() && isCorrect) c += " selected-correct";
            else if (opt.toLowerCase() === uVal.toLowerCase() && !isCorrect) c += " selected-wrong";
            else if (valid.includes(opt.toLowerCase())) c += " reveal-correct";
          }
          return `<button class="${c}" onclick="selectMCQAnswer('${k}', '${opt.replace(/'/g, "\\'")}')"><span>${opt}</span></button>`;
        }).join("") + `</div>`;
      } else {
        const inpClass = isAnswered ? (isCorrect ? "blank-input correct" : "blank-input wrong") : "blank-input";
        interactionHtml = `
          <div style="margin-top:10px; display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
            <input type="text" class="${inpClass}" style="max-width:320px;" placeholder="Gõ tối đa 3 từ vào đây..."
              value="${uVal.replace(/"/g, '&quot;')}" onchange="handleBlankInput('${k}', this.value)" />
            <span style="font-size:0.85rem; color:var(--text-muted);">(Nhấn Enter hoặc bấm ra ngoài để chấm)</span>
          </div>
        `;
      }

      const fullCompletedSentence = `${q.rewritePrefix} ${q.answer} ${q.rewriteSuffix}`;

      return `
        <div class="${boxClass}">
          <div class="q-header">
            <div>
              <div class="q-title-en">Câu gốc: ${q.original}</div>
              ${(STATE.showBilingual || isAnswered) ? `<div class="q-title-vi">🇻🇳 Dịch câu gốc: ${q.originalVi}</div>` : ``}
            </div>
            ${renderTTSButtons(fullCompletedSentence, q.rewriteVi, false)}
          </div>

          <div style="background:#fff; padding:12px 14px; border-radius:10px; border:1px solid #cbd5e1; font-size:1rem; font-weight:700; color:#1e3a8a;">
            👉 Viết lại: ${q.rewritePrefix} <span style="color:#dc2626; text-decoration:underline;">&nbsp;&nbsp;(${isAnswered ? uVal : "............."})&nbsp;&nbsp;</span> ${q.rewriteSuffix}
          </div>

          ${interactionHtml}

          ${(STATE.showBilingual || isAnswered) ? `
            <div class="explain-box">
              <div class="tip-line">✅ Từ cần điền: "${q.answer}" ${q.altAnswers && q.altAnswers.length > 1 ? `(Chấp nhận cả: ${q.altAnswers.join(" / ")})` : ""}</div>
              <div style="color:#0f766e; font-weight:600; margin-bottom:4px;">🇻🇳 Dịch câu viết lại: ${q.rewriteVi}</div>
              <div>💡 <b>Công thức:</b> ${q.explanation}</div>
            </div>
          ` : ``}
        </div>
      `;
    }).join("");

    return `
      <div class="card">
        <div class="card-header"><h3 class="card-title">${t.title}</h3></div>
        ${qList}
      </div>
    `;
  }).join("");

  return `
    ${testPills}
    <div class="score-banner">
      <div>
        <div class="score-text">✍️ Viết lại câu Part 1: Đúng ${correct} / ${totalQ} câu (Đã làm: ${answered}/${totalQ})</div>
        <div style="font-size:0.86rem; color:#047857;">Chọn chế độ Trắc nghiệm để làm quen nhanh hoặc Tự gõ chữ để luyện chính tả!</div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="action-btn ${STATE.writingP1Mode === 'quiz' ? '' : 'outline'}" onclick="setWritingP1Mode('quiz')">Trắc nghiệm</button>
        <button class="action-btn ${STATE.writingP1Mode === 'type' ? '' : 'outline'}" onclick="setWritingP1Mode('type')">Tự viết</button>
        <button class="action-btn" style="background:#dc2626;" onclick="resetTestAnswers('write_p1_')">🔄 Làm lại</button>
      </div>
    </div>
    ${testsHtml}
  `;
}

function renderWritingPart2() {
  const pills = `<div class="sub-nav" style="background:#f8fafc;">` + WRITING_PART2_TESTS.map((t, idx) => `
    <button class="sub-pill ${STATE.writingTestIdx === idx ? 'active' : ''}" onclick="selectWritingTestIdx(${idx})">Đề Email ${idx + 1 < 10 ? '0' + (idx + 1) : idx + 1}</button>
  `).join("") + `</div>`;

  const test = WRITING_PART2_TESTS[STATE.writingTestIdx] || WRITING_PART2_TESTS[0];
  const minW = test.minWords || 80;
  const draftKey = `draft_email_${test.id}`;
  const draftVal = STATE.userAnswers[draftKey] || "";
  const wordCount = draftVal.trim() ? draftVal.trim().split(/\s+/).length : 0;
  const tabKey = `write_${test.id}`;
  const tab = STATE.paneTabs[tabKey] || "prompt";

  const leftTabs = `
    <div class="pane-tabs">
      <button type="button" class="pane-tab ${tab === "prompt" ? "active" : ""}" onclick="setPaneTab('${tabKey}', 'prompt')">📋 Đề bài</button>
      <button type="button" class="pane-tab ${tab === "sample" ? "active" : ""}" onclick="setPaneTab('${tabKey}', 'sample')">🌟 Bài mẫu</button>
      <button type="button" class="pane-tab ${tab === "both" ? "active" : ""}" onclick="setPaneTab('${tabKey}', 'both')">📖 Cả hai</button>
    </div>
  `;

  const promptBlock = `
    <div class="passage-col" style="margin-bottom:10px;">
      <h4>📋 Đề bài gốc Tiếng Anh (Prompt)</h4>
      ${test.prompt}
    </div>
    <div class="passage-col vi-col">
      <h4>🇻🇳 Dịch đề bài &amp; Yêu cầu cần có</h4>
      ${test.promptVi}
    </div>
  `;

  const sampleBlock = `
    <div class="passage-col" style="background:#eff6ff; border-color:#93c5fd; margin-bottom:10px;">
      <h4>🌟 BÀI EMAIL MẪU SIÊU NGẮN DỄ THUỘC CHO NGƯỜI MẤT GỐC</h4>
      <div style="font-weight:700; color:#1e3a8a; font-size:0.98rem;">${test.sampleEasy}</div>
    </div>
    <div class="passage-col vi-col">
      <h4>🇻🇳 Dịch nghĩa từng câu bài mẫu</h4>
      ${test.sampleEasyVi}
    </div>
  `;

  let leftBody = promptBlock;
  if (tab === "sample") leftBody = sampleBlock;
  else if (tab === "both") leftBody = `${promptBlock}<div style="height:12px;"></div>${sampleBlock}`;

  const rightBody = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
      <b>⌨️ KHUNG TẬP GÕ EMAIL CỦA BẠN (Tự động đếm từ):</b>
      <button class="action-btn outline" onclick="copySampleToDraft('${draftKey}', '${encodeURIComponent(test.sampleEasy)}')">📋 Chép bài mẫu để tập sửa</button>
    </div>
    <textarea class="practice-textarea" style="min-height:240px;" placeholder="Gõ bức thư email của bạn vào đây (Dear ...,)..."
      oninput="updateDraftText('${draftKey}', this.value, 'wc_${test.id}', ${minW})">${draftVal}</textarea>
    <div class="word-count-bar" id="wc_${test.id}">
      <span>Số từ hiện tại: <b>${wordCount}</b> từ (Chuẩn bài thi: từ ${minW} - 90 từ trở lên)</span>
      <span style="color:${wordCount >= minW ? '#16a34a' : '#d97706'};">${wordCount >= minW ? '✅ Đã đạt đủ số từ yêu cầu!' : `⚠️ Cần viết thêm cho đủ ít nhất ${minW} từ`}</span>
    </div>
    <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;">
      <button class="action-btn" onclick="gradePracticeWritingP2('${test.id}', '${draftKey}')">✨ Chấm điểm bài viết (LanguageTool)</button>
    </div>
    <div id="practiceGradeResult_${test.id}" style="margin-top:12px;"></div>
  `;

  const splitHtml = renderSplitWorkspace({
    id: `write_${test.id}`,
    leftTitle: "📋 ĐỀ BÀI & BÀI MẪU",
    leftTools: `${leftTabs}${renderTTSButtons(test.sampleEasy, test.sampleEasyVi, false)}`,
    leftBody,
    rightTitle: "✍️ SOẠN THẢO & CHẤM ĐIỂM EMAIL",
    rightTools: renderLayoutToggleBtn(),
    rightBody,
    mobileLabel: "📋 Xem đề & bài mẫu Email"
  });

  return `
    ${pills}
    <div class="score-banner">
      <div>
        <div class="score-text">✉️ ${test.title}</div>
        <div style="font-size:0.86rem; color:#047857;">${test.type} · Yêu cầu: ${minW}–90 từ trở lên (5 điểm) · Vừa nhìn đề bên trái vừa gõ bài bên phải.</div>
      </div>
      ${renderLayoutToggleBtn()}
    </div>
    ${splitHtml}
  `;
}

function renderWritingPart3() {
  const pills = `<div class="sub-nav" style="background:#f8fafc;">` + WRITING_PART3_TESTS.map((t, idx) => `
    <button class="sub-pill ${STATE.writingTestIdx === idx ? 'active' : ''}" onclick="selectWritingTestIdx(${idx})">Đề Đoạn văn ${idx + 1 < 10 ? '0' + (idx + 1) : idx + 1}</button>
  `).join("") + `</div>`;

  const test = WRITING_PART3_TESTS[STATE.writingTestIdx] || WRITING_PART3_TESTS[0];
  const minW = test.minWords || 180;
  const targetDesc = test.id === "w_p3_t1" ? "150 - 200 từ" : `ít nhất ${minW} từ`;
  const draftKey = `draft_para_${test.id}`;
  const draftVal = STATE.userAnswers[draftKey] || "";
  const wordCount = draftVal.trim() ? draftVal.trim().split(/\s+/).length : 0;
  const tabKey = `write_${test.id}`;
  const tab = STATE.paneTabs[tabKey] || "prompt";

  const vocabChips = test.vocab.map(v => `<span class="word-chip" style="cursor:default;">📌 ${v}</span>`).join("");

  const leftTabs = `
    <div class="pane-tabs">
      <button type="button" class="pane-tab ${tab === "prompt" ? "active" : ""}" onclick="setPaneTab('${tabKey}', 'prompt')">📋 Đề &amp; Từ vựng</button>
      <button type="button" class="pane-tab ${tab === "sample" ? "active" : ""}" onclick="setPaneTab('${tabKey}', 'sample')">🌟 Đoạn mẫu</button>
      <button type="button" class="pane-tab ${tab === "both" ? "active" : ""}" onclick="setPaneTab('${tabKey}', 'both')">📖 Cả hai</button>
    </div>
  `;

  const promptBlock = `
    <div class="question-box" style="background:#fffbeb; border-color:#fde047;">
      <div class="q-title-en">📋 Đề bài: ${test.prompt}</div>
      <div class="q-title-vi">🇻🇳 Dịch đề: ${test.promptVi} (Lưu ý: Viết liền 1 đoạn văn duy nhất ${targetDesc}, không xuống dòng!)</div>
    </div>
    <div class="word-bank" style="margin-bottom:0;">
      <div class="word-bank-title">🔑 TỪ VỰNG CỐT LÕI ĂN ĐIỂM CỦA CHỦ ĐỀ NÀY:</div>
      <div class="word-chips">${vocabChips}</div>
    </div>
  `;

  const sampleBlock = `
    <div class="passage-col" style="background:#eff6ff; border-color:#93c5fd; margin-bottom:10px;">
      <h4>🌟 ĐOẠN VĂN MẪU CÂU NGẮN DỄ THUỘC (HỌC 1 ĐƯỢC 2)</h4>
      <div style="font-weight:600; color:#1e3a8a; font-size:0.98rem; line-height:1.7;">${test.sampleEasy}</div>
    </div>
    <div class="passage-col vi-col">
      <h4>🇻🇳 Dịch Tiếng Việt Từng Câu</h4>
      <div style="line-height:1.7;">${test.sampleEasyVi}</div>
    </div>
  `;

  let leftBody = promptBlock;
  if (tab === "sample") leftBody = sampleBlock;
  else if (tab === "both") leftBody = `${promptBlock}<div style="height:12px;"></div>${sampleBlock}`;

  const rightBody = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
      <b>⌨️ KHUNG TẬP GÕ ĐOẠN VĂN (Chuẩn ${targetDesc}):</b>
      <button class="action-btn outline" onclick="copySampleToDraft('${draftKey}', '${encodeURIComponent(test.sampleEasy)}')">📋 Chép bài mẫu xuống để tập gõ</button>
    </div>
    <textarea class="practice-textarea" style="min-height:260px;" placeholder="Tập gõ lại đoạn văn (${targetDesc}) vào đây..."
      oninput="updateDraftText('${draftKey}', this.value, 'wc_${test.id}', ${minW})">${draftVal}</textarea>
    <div class="word-count-bar" id="wc_${test.id}">
      <span>Số từ hiện tại: <b>${wordCount}</b> từ (Yêu cầu: ${targetDesc})</span>
      <span style="color:${wordCount >= minW ? '#16a34a' : '#d97706'};">${wordCount >= minW ? `✅ Tuyệt vời! Đã đủ từ ${minW} từ trở lên!` : `⚠️ Còn thiếu ${minW - wordCount} từ nữa để đạt mốc ${minW} từ`}</span>
    </div>
    <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;">
      <button class="action-btn" onclick="gradePracticeWritingP3('${test.id}', '${draftKey}')">✨ Chấm điểm bài viết (LanguageTool)</button>
    </div>
    <div id="practiceGradeResult_${test.id}" style="margin-top:12px;"></div>
  `;

  const splitHtml = renderSplitWorkspace({
    id: `write_${test.id}`,
    leftTitle: "📋 ĐỀ BÀI & BÀI MẪU ĐOẠN VĂN",
    leftTools: `${leftTabs}${renderTTSButtons(test.sampleEasy, test.sampleEasyVi, false)}`,
    leftBody,
    rightTitle: "✍️ SOẠN THẢO & CHẤM ĐIỂM ĐOẠN VĂN",
    rightTools: renderLayoutToggleBtn(),
    rightBody,
    mobileLabel: "📋 Xem đề & từ vựng"
  });

  return `
    ${pills}
    <div class="score-banner">
      <div>
        <div class="score-text">📝 ${test.title}</div>
        <div style="font-size:0.86rem; color:#047857;">15 Điểm Viết + Dùng chung cho Phần 2 Thi Nói · Nhìn đề &amp; từ vựng bên trái, viết bài ngay bên phải.</div>
      </div>
      ${renderLayoutToggleBtn()}
    </div>
    ${splitHtml}
  `;
}

window.copySampleToDraft = function(draftKey, encodedSample) {
  STATE.userAnswers[draftKey] = decodeURIComponent(encodedSample);
  renderMainContent();
};

window.updateDraftText = function(draftKey, val, counterId, targetWords) {
  STATE.userAnswers[draftKey] = val;
  const wc = val.trim() ? val.trim().split(/\s+/).length : 0;
  const el = document.getElementById(counterId);
  if (el) {
    el.innerHTML = `
      <span>Số từ hiện tại: <b>${wc}</b> từ (Yêu cầu: ít nhất ${targetWords} từ)</span>
      <span style="color:${wc >= targetWords ? '#16a34a' : '#d97706'};">${wc >= targetWords ? '✅ Đã đạt đủ số từ yêu cầu!' : `⚠️ Còn thiếu ${targetWords - wc} từ nữa`}</span>
    `;
  }
};

// ==================== 5. KỸ NĂNG NÓI (SPEAKING B1 - 10 ĐỀ + QUIZ PHẢN XẠ) ====================
window.selectSpeakingTab = function(tabId) {
  stopSpeech();
  STATE.speakingTab = tabId;
  renderMainContent();
};

function renderSpeakingSection() {
  const pills = `<label class="test-picker">Chọn bài <select aria-label="Chọn đề speaking" onchange="selectSpeakingTab(this.value)">
    <option value="overview" ${STATE.speakingTab === 'overview' ? 'selected' : ''}>Hướng dẫn</option>
    ${SPEAKING_TESTS.map((t, idx) => `<option value="${t.id}" ${STATE.speakingTab === t.id ? 'selected' : ''}>Đề ${idx + 1}</option>`).join('')}
  </select></label>`;

  let body = "";
  if (STATE.speakingTab === "overview") {
    body = renderSpeakingOverview();
  } else {
    const test = SPEAKING_TESTS.find(t => t.id === STATE.speakingTab) || SPEAKING_TESTS[0];
    body = renderSpeakingTest(test);
  }

  return `<div class="sub-nav">${pills}</div>${body}`;
}

function renderSpeakingOverview() {
  const phrasesHtml = SPEAKING_OVERVIEW.survivalPhrases.map(p => `
    <div class="question-box" style="border-left:4px solid #db2777;">
      <div class="q-header">
        <b style="color:#be185d; font-size:1.03rem;">${p.situation}</b>
        ${renderTTSButtons(p.en, p.vi, false)}
      </div>
      <div style="font-size:1.05rem; font-weight:800; color:#1e3a8a; margin-bottom:4px;">🗣️ "${p.en}"</div>
      <details class="pronounce-box"><summary>Gợi ý cách đọc</summary><p>${p.pronounce}</p></details>
      <div style="margin-top:6px; color:#0f766e; font-weight:600;">🇻🇳 <b>Dịch nghĩa:</b> ${p.vi}</div>
    </div>
  `).join("");

  return `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">${SPEAKING_OVERVIEW.title}</h2>
        <span class="badge badge-purple">3 Phần / 10 - 12 phút</span>
      </div>
      <div style="background:#fef3c7; border:2px solid #f59e0b; padding:14px 16px; border-radius:12px; font-weight:700; color:#92400e; margin-bottom:18px;">
        💡 ${SPEAKING_OVERVIEW.goldenSecret}
      </div>
      <h3 style="margin-bottom:12px;">5 mẫu câu giao tiếp</h3>
      ${phrasesHtml}
    </div>
  `;
}

function renderSpeakingTest(test) {
  const p1Html = test.part1.map(item => `
    <div class="question-box">
      <div class="q-header">
        <div>
          <div class="q-title-en">👩‍🏫 Giám khảo hỏi: ${item.q}</div>
          ${STATE.showBilingual ? `<div class="q-title-vi">🇻🇳 Dịch câu hỏi: ${item.qVi}</div>` : ""}
        </div>
        ${renderTTSButtons(item.a, item.aVi, false)}
      </div>
      <div style="background:#eff6ff; border-left:4px solid #2563eb; padding:10px 14px; border-radius:8px; margin-top:6px;">
        <div style="font-weight:700; color:#1e3a8a;">🙋 Câu trả lời mẫu dễ đọc nhất: "${item.a}"</div>
        ${STATE.showBilingual ? `<div style="color:#0f766e; font-size:0.9rem; margin-top:4px;">🇻🇳 <b>Dịch trả lời:</b> ${item.aVi}</div>` : ""}
      </div>
    </div>
  `).join("");

  const p3Html = test.part3.map(item => `
    <div class="question-box">
      <div class="q-header">
        <div>
          <div class="q-title-en">👩‍🏫 Giám khảo hỏi thảo luận: ${item.q}</div>
          ${STATE.showBilingual ? `<div class="q-title-vi">🇻🇳 Dịch câu hỏi: ${item.qVi}</div>` : ""}
        </div>
        ${renderTTSButtons(item.a, item.aVi, false)}
      </div>
      <div style="background:#f0fdf4; border-left:4px solid #16a34a; padding:10px 14px; border-radius:8px; margin-top:6px;">
        <div style="font-weight:700; color:#14532d;">🙋 Câu trả lời mẫu: "${item.a}"</div>
        ${STATE.showBilingual ? `<div style="color:#0f766e; font-size:0.9rem; margin-top:4px;">🇻🇳 <b>Dịch trả lời:</b> ${item.aVi}</div>` : ""}
      </div>
    </div>
  `).join("");

  // Tạo Quiz Phản Xạ Nói từ các câu hỏi riêng của đề này (câu 5, 6, 7 của Part 1 + câu 1, 2 của Part 3)
  const specialQs = [...test.part1.slice(4), ...test.part3];
  const quizHtml = specialQs.map((item, idx) => {
    const qKey = `speak_quiz_${test.id}_${idx}`;
    // Tạo 3 đáp án A, B, C từ các câu trả lời trong đề
    const correctAnsText = item.a;
    const wrong1 = specialQs[(idx + 1) % specialQs.length].a;
    const wrong2 = specialQs[(idx + 2) % specialQs.length].a;
    // Xáo trộn cố định theo idx
    const pool = idx % 3 === 0
      ? [{ key: "A", text: "A. " + correctAnsText }, { key: "B", text: "B. " + wrong1 }, { key: "C", text: "C. " + wrong2 }]
      : (idx % 3 === 1
        ? [{ key: "A", text: "A. " + wrong1 }, { key: "B", text: "B. " + correctAnsText }, { key: "C", text: "C. " + wrong2 }]
        : [{ key: "A", text: "A. " + wrong1 }, { key: "B", text: "B. " + wrong2 }, { key: "C", text: "C. " + correctAnsText }]);
    const rightLetter = idx % 3 === 0 ? "A" : (idx % 3 === 1 ? "B" : "C");

    return renderMCQQuestionBox(qKey, {
      qNum: idx + 1,
      question: item.q,
      transcript: item.q,
      questionVi: item.qVi,
      options: pool,
      answer: rightLetter,
      explanation: `Dịch câu trả lời đúng: "${item.aVi}"`
    }, false);
  }).join("");

  const speakTabKey = `speak_p2_${test.id}`;
  const speakTab = STATE.paneTabs[speakTabKey] || "prompt";
  const speakLeftTabs = `
    <div class="pane-tabs">
      <button type="button" class="pane-tab ${speakTab === "prompt" ? "active" : ""}" onclick="setPaneTab('${speakTabKey}', 'prompt')">📋 Đề bốc thăm</button>
      <button type="button" class="pane-tab ${speakTab === "sample" ? "active" : ""}" onclick="setPaneTab('${speakTabKey}', 'sample')">🎙️ Bài nói mẫu</button>
      <button type="button" class="pane-tab ${speakTab === "both" ? "active" : ""}" onclick="setPaneTab('${speakTabKey}', 'both')">📖 Cả hai</button>
    </div>
  `;
  const speakPromptBlock = `
    <div class="question-box" style="background:#fffbeb; border-color:#fde047; margin-bottom:0;">
      <div class="q-title-en" style="white-space:pre-line;">📋 Đề bài bốc thăm:\n${test.part2.prompt}</div>
      ${STATE.showBilingual ? `<div class="q-title-vi" style="white-space:pre-line; margin-top:6px;">🇻🇳 Dịch đề:\n${test.part2.promptVi}</div>` : ""}
    </div>
  `;
  const speakSampleBlock = `
    <div class="passage-col" style="background:#eff6ff; border-color:#93c5fd; margin-bottom:10px;">
      <h4>🎙️ BÀI NÓI MẪU CÂU NGẮN DỄ ĐỌC NHẤT</h4>
      <div style="font-weight:700; color:#1e3a8a; line-height:1.7;">${test.part2.sampleSpeech}</div>
    </div>
    ${STATE.showBilingual ? `<div class="passage-col vi-col">
      <h4>🇻🇳 Dịch nghĩa bài nói mẫu</h4>
      <div style="line-height:1.7;">${test.part2.sampleSpeechVi}</div>
    </div>` : ""}
  `;
  let speakLeftBody = speakPromptBlock;
  if (speakTab === "sample") speakLeftBody = speakSampleBlock;
  else if (speakTab === "both") speakLeftBody = `${speakPromptBlock}<div style="height:10px;"></div>${speakSampleBlock}`;

  const speakP2Split = renderSplitWorkspace({
    id: `speak_p2_${test.id}`,
    leftTitle: "PHẦN 2: NÓI CHỦ ĐỀ - LONG TURN (5 phút)",
    leftTools: `${speakLeftTabs}${renderTTSButtons(test.part2.sampleSpeech, test.part2.sampleSpeechVi, false)}`,
    leftBody: speakLeftBody,
    rightTitle: "🎤 TẬP NÓI & CHẤM ĐIỂM TỰ ĐỘNG",
    rightTools: renderLayoutToggleBtn(),
    rightBody: `
      <div class="rec-box">
        <div class="rec-controls">
          <button id="practiceSpeakBtn_${test.id}" class="rec-btn" onclick="togglePracticeSpeakRecord('${test.id}')">🎤 Bắt đầu nói thử</button>
          <button class="action-btn" onclick="gradePracticeSpeakingP2('${test.id}')">✨ Chấm điểm bài nói</button>
          <span id="practiceSpeakStatus_${test.id}" class="rec-status">Bấm Ghi âm để nói hoặc tự gõ nội dung bên dưới</span>
        </div>
        <textarea id="practiceSpeakTa_${test.id}" class="live-transcript" style="min-height:180px;" placeholder="Nội dung bạn nói sẽ hiện tại đây..."
          oninput="updatePracticeSpeakText('${test.id}', this.value)">${(STATE.userAnswers[`speak_practice_${test.id}`] || "").replace(/</g, "&lt;")}</textarea>
        <div id="practiceSpeakAudio_${test.id}" style="margin-top:8px;"></div>
      </div>
      <div id="practiceSpeakGrade_${test.id}" style="margin-top:12px;"></div>
    `,
    mobileLabel: "📋 Xem đề & bài nói mẫu"
  });

  return `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">🗣️ ${test.title}</h2>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          ${renderLayoutToggleBtn()}
          <span class="badge badge-blue">Bấm Giọng Nữ hoặc Giọng Nam để nghe và đọc nhại theo!</span>
        </div>
      </div>

      <h3 class="card-title" style="margin-bottom:12px;">PHẦN 1: PHỎNG VẤN CÁ NHÂN - INTERVIEW (7 Câu hỏi - 2-3 phút)</h3>
      ${p1Html}
    </div>

    ${speakP2Split}

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">PHẦN 3: THẢO LUẬN MỞ RỘNG - TWO-WAY DISCUSSION (3-4 phút)</h3>
      </div>
      ${p3Html}
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">🎯 QUIZ LUYỆN PHẢN XẠ NÓI CHO ĐỀ NÀY (Ghép câu hỏi giám khảo với câu trả lời đúng)</h3>
        <span class="badge badge-purple">5 câu trắc nghiệm phản xạ</span>
      </div>
      ${quizHtml}
    </div>
  `;
}

// Khởi chạy ứng dụng khi trang tải xong
document.addEventListener("DOMContentLoaded", () => {
  syncHeaderHeightVar();
  renderMainContent();
});
if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("resize", syncHeaderHeightVar);
  window.addEventListener("orientationchange", () => setTimeout(syncHeaderHeightVar, 120));
}

// ==================== 6. CHẤM NÓI & VIẾT TRONG TRANG ÔN TẬP (DÙNG B1Grader) ====================
window.gradePracticeWritingP2 = async function(testId, draftKey) {
  const test = WRITING_PART2_TESTS.find(t => t.id === testId);
  const slot = document.getElementById(`practiceGradeResult_${testId}`);
  if (!test || !slot || typeof B1Grader === "undefined") return;
  slot.innerHTML = `<div class="rec-status">⏳ Đang chấm điểm Email bằng LanguageTool...</div>`;
  const text = STATE.userAnswers[draftKey] || "";
  const res = await B1Grader.gradeWritingPart2(text, test, STATE.accent);
  slot.innerHTML = B1Grader.renderWritingFeedbackHTML(res, `Kết quả chấm — ${test.title}`, text, test.sampleEasy, test.sampleEasyVi);
};

window.gradePracticeWritingP3 = async function(testId, draftKey) {
  const test = WRITING_PART3_TESTS.find(t => t.id === testId);
  const slot = document.getElementById(`practiceGradeResult_${testId}`);
  if (!test || !slot || typeof B1Grader === "undefined") return;
  slot.innerHTML = `<div class="rec-status">⏳ Đang chấm điểm Đoạn văn bằng LanguageTool...</div>`;
  const text = STATE.userAnswers[draftKey] || "";
  const res = await B1Grader.gradeWritingPart3(text, test, STATE.accent);
  slot.innerHTML = B1Grader.renderWritingFeedbackHTML(res, `Kết quả chấm — ${test.title}`, text, test.sampleEasy, test.sampleEasyVi);
};

let practiceSpeakRec = null;
let practiceSpeakMeta = {};

window.updatePracticeSpeakText = function(testId, val) {
  STATE.userAnswers[`speak_practice_${testId}`] = val;
};

window.togglePracticeSpeakRecord = async function(testId) {
  if (typeof B1Grader === "undefined") return;
  const btn = document.getElementById(`practiceSpeakBtn_${testId}`);
  const st = document.getElementById(`practiceSpeakStatus_${testId}`);
  const ta = document.getElementById(`practiceSpeakTa_${testId}`);
  const audioWrap = document.getElementById(`practiceSpeakAudio_${testId}`);

  if (practiceSpeakRec && practiceSpeakRec.isRecording) {
    const payload = await practiceSpeakRec.stop();
    practiceSpeakRec = null;
    if (btn) { btn.classList.remove("recording"); btn.textContent = "🎤 Bắt đầu nói thử"; }
    STATE.userAnswers[`speak_practice_${testId}`] = payload.transcript;
    practiceSpeakMeta[testId] = {
      transcript: payload.transcript,
      durationSec: (practiceSpeakMeta[testId]?.durationSec || 0) + payload.durationSec,
      confidences: [...(practiceSpeakMeta[testId]?.confidences || []), ...(payload.confidences || [])],
      usedMic: true,
      audioUrl: payload.audioUrl
    };
    if (ta) ta.value = payload.transcript;
    if (st) st.textContent = `Đã thu ${practiceSpeakMeta[testId].durationSec}s`;
    if (audioWrap && payload.audioUrl) {
      audioWrap.innerHTML = `<audio controls src="${payload.audioUrl}" style="width:100%; height:34px;"></audio>`;
    }
    return;
  }

  stopSpeech();
  const initial = STATE.userAnswers[`speak_practice_${testId}`] || "";
  practiceSpeakRec = new B1Grader.SpeakingRecorder({
    accent: STATE.accent,
    onInterim: (fin, inter) => { if (ta) ta.value = fin + (inter ? " " + inter : ""); },
    onFinal: fin => { STATE.userAnswers[`speak_practice_${testId}`] = fin; },
    onStatus: msg => { if (st) st.textContent = msg; },
    onError: err => { if (st) st.textContent = "⚠️ " + err; }
  });
  if (btn) { btn.classList.add("recording"); btn.textContent = "⏹ Dừng nói"; }
  await practiceSpeakRec.start(initial);
};

window.gradePracticeSpeakingP2 = async function(testId) {
  const test = SPEAKING_TESTS.find(t => t.id === testId);
  const slot = document.getElementById(`practiceSpeakGrade_${testId}`);
  if (!test || !slot || typeof B1Grader === "undefined") return;
  slot.innerHTML = `<div class="rec-status">⏳ Đang phân tích bài nói...</div>`;
  const idx = SPEAKING_TESTS.indexOf(test);
  const w3 = idx >= 0 ? WRITING_PART3_TESTS[idx] : null;
  const meta = practiceSpeakMeta[testId] || { transcript: STATE.userAnswers[`speak_practice_${testId}`] || "", durationSec: 0, confidences: [], usedMic: false };
  meta.transcript = STATE.userAnswers[`speak_practice_${testId}`] || meta.transcript || "";

  const res = await B1Grader.gradeSpeakingTest({ p1: [], p2: meta, p3: [] }, test, w3, STATE.accent);
  const audioMap = meta.audioUrl ? { "Part 2 - Long Turn": meta.audioUrl } : {};
  slot.innerHTML = B1Grader.renderSpeakingFeedbackHTML(res, test, audioMap);
};

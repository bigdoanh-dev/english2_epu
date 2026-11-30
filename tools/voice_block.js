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
    const key = `${lang}${male ? "M" : "F"}_${hashText(n)}`;
    if (typeof AUDIO_FILES !== "undefined" && AUDIO_FILES.has(key)) {
      const a = new Audio(`audio/${key}.mp3`);
      a.playbackRate = STATE.speechRate;
      currentAudio = a;
      a.onended = a.onerror = () => resolve();
      a.play().catch(() => resolve());
    } else if ("speechSynthesis" in window) {
      // Dự phòng: giọng có sẵn của trình duyệt
      const u = new SpeechSynthesisUtterance(n);
      u.lang = lang === "vi" ? "vi-VN" : "en-US";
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
function renderTTSButtons(enText, viText = "") {
  const e = encodeURIComponent(enText || "");
  const v = encodeURIComponent(viText || "");
  return `<div class="tts-btn-group">
    <button class="tts-btn" onclick="speakDecoded('${e}', false)">▶ Nghe</button>
    ${viText && STATE.showBilingual ? `<button class="tts-btn tts-vi" onclick="speakDecoded('${v}', true)">🇻🇳 Dịch</button>` : ""}
  </div>`;
}

window.speakDecoded = function(encoded, isVi) {
  speakText(decodeURIComponent(encoded), null, isVi);
};

// ==================== ĐIỀU HƯỚNG & ĐIỀU KHIỂN CHUNG ====================
function setVoiceMode(mode) {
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
    btn.textContent = STATE.showBilingual ? "Đang hiện dịch & đáp án" : "Đang ẩn dịch (tự làm)";
  }
  renderMainContent();
}

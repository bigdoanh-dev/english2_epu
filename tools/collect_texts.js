// Thu thập mọi câu cần đọc từ dữ liệu -> tools/texts.json
const fs = require("fs"), path = require("path"), vm = require("vm");
const base = path.join(__dirname, "..");
const ctx = { window: {}, document: { addEventListener() {} } };
vm.createContext(ctx);
["listening_data", "reading_p1_p3", "reading_p4_p5", "writing_data", "speaking_data"].forEach(f =>
  vm.runInContext(fs.readFileSync(path.join(base, "data", f + ".js"), "utf8"), ctx));
vm.runInContext(fs.readFileSync(path.join(base, "tts_common.js"), "utf8"), ctx);
const { normText, splitDialogue } = ctx;

const EN = ["transcript", "signText", "question", "text", "passage", "textWithBlanks", "sampleEasy", "sampleSpeech", "a", "q", "en", "template", "original"];
const VI = ["transcriptVi", "signVi", "questionVi", "textVi", "passageVi", "translationVi", "sampleEasyVi", "sampleSpeechVi", "aVi", "qVi", "vi", "templateVi", "rewriteVi", "originalVi"];
const en = new Set(), vi = new Set();
function addEn(t) {
  const n = normText(t); if (!n) return; en.add(n);
  splitDialogue(t).forEach(l => en.add(normText(l.text)));
}
function walk(o) {
  if (Array.isArray(o)) return o.forEach(walk);
  if (o && typeof o === "object") {
    if (o.rewritePrefix) addEn(`${o.rewritePrefix} ${o.answer} ${o.rewriteSuffix}`);
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === "string") { if (EN.includes(k)) addEn(v); else if (VI.includes(k)) vi.add(normText(v)); }
      else walk(v);
    }
  }
}
["LISTENING_OVERVIEW", "LISTENING_TESTS", "READING_PART1_TESTS", "READING_PART2_TESTS", "READING_PART3_TESTS", "READING_PART4_TESTS",
 "READING_PART5_TESTS", "WRITING_OVERVIEW", "WRITING_PART1_TESTS", "WRITING_PART2_TESTS", "WRITING_PART3_TESTS", "SPEAKING_OVERVIEW", "SPEAKING_TESTS"]
  .forEach(n => walk(vm.runInContext(n, ctx)));
const out = { en: [...en].filter(Boolean), vi: [...vi].filter(Boolean) };
fs.writeFileSync(path.join(__dirname, "texts.json"), JSON.stringify(out));
console.log("EN:", out.en.length, "VI:", out.vi.length);

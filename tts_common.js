// Hàm dùng chung (trình duyệt + công cụ tạo audio) để chuẩn hoá câu và tạo tên file
function normText(t) {
  return String(t || "").replace(/_{2,}|…+|\.{4,}|\(\d+\)|\[|\]/g, " ").replace(/\s+/g, " ").trim();
}
function hashText(t) {
  let h = 5381;
  for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0;
  return h.toString(16);
}
var SPEAKER_RE = /^(Boy|Girl|Man|Woman|Presenter|Host|Michael|Kelly|Claudia|Roberta|Mum|Dad)\s*:\s*/i;
var MALE_RE = /^(Boy|Man|Presenter|Host|Michael|Dad)\s*:/i;
// Tách hội thoại thành từng lượt nói kèm giới tính; trả [] nếu không phải hội thoại
function splitDialogue(text) {
  const lines = String(text || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
  if (!lines.some(l => SPEAKER_RE.test(l))) return [];
  const turns = [];
  for (const line of lines) {
    if (SPEAKER_RE.test(line)) turns.push({ male: MALE_RE.test(line), text: line.replace(SPEAKER_RE, "") });
    else if (turns.length) turns[turns.length - 1].text += " " + line;
    else turns.push({ male: false, text: line });
  }
  return turns;
}

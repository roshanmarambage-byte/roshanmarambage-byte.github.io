const OL_SVG = {
  venn: `<svg viewBox="0 0 360 170" style="width:100%;max-width:360px;display:block;margin:10px auto;background:#fff;border:1px solid #cbd5e1;border-radius:10px"><rect x="8" y="8" width="344" height="154" rx="8" fill="#fff" stroke="#94a3b8" stroke-width="2"/><text x="20" y="26" font-size="11" font-weight="bold">ε = 50</text><circle cx="135" cy="92" r="52" fill="#fee2e2" fill-opacity="0.7" stroke="#9e1b1b" stroke-width="2"/><circle cx="215" cy="92" r="56" fill="#dbeafe" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2"/><text x="92" y="96" font-size="13" font-weight="bold">2</text><text x="168" y="96" font-size="13" font-weight="bold">13</text><text x="242" y="96" font-size="13" font-weight="bold">30</text><text x="322" y="148" font-size="12" font-weight="bold">5</text></svg>`,
  cyl: `<svg viewBox="0 0 320 165" style="width:100%;max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #cbd5e1;border-radius:10px"><ellipse cx="135" cy="38" rx="56" ry="15" fill="#fecaca" stroke="#9e1b1b" stroke-width="2"/><path d="M79 38 V128 A56 15 0 0 0 191 128 V38" fill="#fee2e2" fill-opacity="0.6" stroke="#9e1b1b" stroke-width="2"/><text x="142" y="32" font-size="11" font-weight="bold">r=7</text><text x="205" y="86" font-size="11" font-weight="bold" fill="#1d4ed8">h=10</text></svg>`,
  circ: `<svg viewBox="0 0 320 170" style="width:100%;max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #cbd5e1;border-radius:10px"><circle cx="150" cy="90" r="62" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="150" cy="90" r="3" fill="#9e1b1b"/><polygon points="96,126 150,28 204,126" fill="none" stroke="#9e1b1b" stroke-width="2"/><text x="132" y="118" font-size="11" font-weight="bold" fill="#1d4ed8">128°</text></svg>`,
  trig: `<svg viewBox="0 0 320 165" style="width:100%;max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #cbd5e1;border-radius:10px"><line x1="45" y1="135" x2="275" y2="135" stroke="#334155" stroke-width="2"/><line x1="220" y1="135" x2="220" y2="40" stroke="#9e1b1b" stroke-width="2.5"/><line x1="65" y1="135" x2="220" y2="40" stroke="#1d4ed8" stroke-width="2"/><text x="92" y="130" font-size="11" font-weight="bold" fill="#9e1b1b">35°</text><text x="228" y="92" font-size="11" font-weight="bold" fill="#9e1b1b">40m</text></svg>`,
  tree: `<svg viewBox="0 0 330 160" style="width:100%;max-width:330px;display:block;margin:10px auto;background:#fff;border:1px solid #cbd5e1;border-radius:10px"><line x1="40" y1="80" x2="140" y2="42" stroke="#9e1b1b" stroke-width="2"/><line x1="40" y1="80" x2="140" y2="118" stroke="#1d4ed8" stroke-width="2"/><line x1="140" y1="42" x2="245" y2="25" stroke="#9e1b1b" stroke-width="1.8"/><line x1="140" y1="42" x2="245" y2="62" stroke="#1d4ed8" stroke-width="1.8"/><text x="72" y="54" font-size="11" font-weight="bold" fill="#9e1b1b">2/5</text><text x="72" y="114" font-size="11" font-weight="bold" fill="#1d4ed8">3/5</text><text x="252" y="29" font-size="11" font-weight="bold">R,R</text><text x="252" y="66" font-size="11" font-weight="bold">R,B</text></svg>`
};

const OL_CLASSIFIED_TOPICS = [
  { id: "sets", num: 1, icon: "⭕", si: "කුලක", en: "Sets", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_kulaka_2016_2025_stars_v1", total: 10, tol: 0.001 },
  { id: "mensuration", num: 2, icon: "📐", si: "මිණිතය", en: "Mensuration", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_minithaya_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "geometry", num: 3, icon: "📏", si: "ජ්‍යාමිතිය", en: "Geometry", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_jyamithiya_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "trigonometry", num: 4, icon: "📐", si: "ත්‍රිකෝණමිතිය", en: "Trigonometry", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_trikonamithiya_2016_2025_stars_v1", total: 10, tol: 0.3 },
  { id: "constructions", num: 5, icon: "🧭", si: "නිර්මාණ", en: "Constructions", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_nirmana_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "percentages", num: 6, icon: "💹", si: "ප්‍රතිශත", en: "Percentages", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_prathishatha_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "graphs", num: 7, icon: "📈", si: "ප්‍රස්තාර", en: "Graphs", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_prasthara_2016_2025_stars_v1", total: 10, tol: 0.15 },
  { id: "frequency_distributions", num: 8, icon: "📊", si: "සංඛ්‍යාත ව්‍යාප්ති", en: "Frequency Distributions", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_sankhyatha_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "simultaneous_equations", num: 9, icon: "⚖️", si: "සමගාමී සමීකරණ", en: "Simultaneous Equations", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_samagami_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "simplifications_logs_matrices", num: 10, icon: "🧮", si: "සුළු කිරීම්, ලඝුගණක හා න්‍යාස", en: "Logs & Matrices", yearsSi: "2017 - 2023", yearsEn: "2017 - 2023", storageKey: "ganithagedara_ol_sulukirim_2017_2023_stars_v1", total: 5, tol: 0.05 },
  { id: "probability_progressions", num: 11, icon: "🎲", si: "සම්භාවිතාව සහ ශ්‍රේණි", en: "Probability & Progressions", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_sambhawithawa_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "transformations_indices", num: 12, icon: "🔄", si: "පරිණාමන, දර්ශක හා අසමානතා", en: "Transformations & Indices", yearsSi: "2016 - 2025", yearsEn: "2016 - 2025", storageKey: "ganithagedara_ol_parinamana_2016_2025_stars_v1", total: 10, tol: 0.05 }
];

const OL_QUIZ_BANKS = {
  sets: {
    si: [{ yearLabel: "2016", shortTopic: "ක්‍රිකට් සමීක්ෂණය", title: "01. 2016 — සා/පෙළ ගණිතය II", introHtml: "<p>50 දෙනෙකුගෙන් 15ක් ටෙස්ට්, 13ක් දෙකම, 5ක් කිසිවක් නැත.</p>" + OL_SVG.venn, questions: [{ badge: "i", type: "num", text: "එක් දින නැරඹූ මුළු පිරිස?", prefix: "=", suffix: "", correctValue: 43, hint: "13 + 30", explanation: "<strong>43</strong>" }] }],
    en: [{ yearLabel: "2016", shortTopic: "Cricket Survey", title: "01. 2016 — O/L Maths II", introHtml: "<p>Of 50 people, 15 watched Test, 13 both, 5 neither.</p>" + OL_SVG.venn, questions: [{ badge: "i", type: "num", text: "Total watching One-day?", prefix: "=", suffix: "", correctValue: 43, hint: "13 + 30", explanation: "<strong>43</strong>" }] }]
  },
  mensuration: {
    si: [{ yearLabel: "2024", shortTopic: "සිලින්ඩරය", title: "02. 2024 — II", introHtml: "<p>r = 7 cm, h = 10 cm (π = 22/7).</p>" + OL_SVG.cyl, questions: [{ badge: "i", type: "num", text: "පරිමාව (cm³)?", prefix: "=", suffix: "", correctValue: 1540, hint: "22/7 × 49 × 10", explanation: "<strong>1540</strong>" }] }],
    en: [{ yearLabel: "2024", shortTopic: "Cylinder", title: "02. 2024 — II", introHtml: "<p>r = 7 cm, h = 10 cm (π = 22/7).</p>" + OL_SVG.cyl, questions: [{ badge: "i", type: "num", text: "Volume (cm³)?", prefix: "=", suffix: "", correctValue: 1540, hint: "22/7 × 49 × 10", explanation: "<strong>1540</strong>" }] }]
  },
  geometry: {
    si: [{ yearLabel: "2023", shortTopic: "වෘත්ත කෝණ", title: "03. 2023 — II", introHtml: "<p>∠AOC = 128°.</p>" + OL_SVG.circ, questions: [{ badge: "i", type: "num", text: "∠ABC?", prefix: "=", suffix: "°", correctValue: 64, hint: "128 ÷ 2", explanation: "<strong>64°</strong>" }] }],
    en: [{ yearLabel: "2023", shortTopic: "Circle Angle", title: "03. 2023 — II", introHtml: "<p>∠AOC = 128°.</p>" + OL_SVG.circ, questions: [{ badge: "i", type: "num", text: "∠ABC?", prefix: "=", suffix: "°", correctValue: 64, hint: "128 ÷ 2", explanation: "<strong>64°</strong>" }] }]
  },
  trigonometry: {
    si: [{ yearLabel: "2022", shortTopic: "ආරෝහණ කෝණය", title: "04. 2022 — II", introHtml: "<p>උස 40 m, කෝණය 35° (tan 35° = 0.7002).</p>" + OL_SVG.trig, questions: [{ badge: "i", type: "num", text: "දුර d (m)?", prefix: "=", suffix: "", correctValue: 57, hint: "40 ÷ 0.7002", explanation: "<strong>57</strong>" }] }],
    en: [{ yearLabel: "2022", shortTopic: "Elevation", title: "04. 2022 — II", introHtml: "<p>Height 40 m, angle 35° (tan 35° = 0.7002).</p>" + OL_SVG.trig, questions: [{ badge: "i", type: "num", text: "Distance d (m)?", prefix: "=", suffix: "", correctValue: 57, hint: "40 ÷ 0.7002", explanation: "<strong>57</strong>" }] }]
  },
  constructions: {
    si: [{ yearLabel: "2021", shortTopic: "ලම්බ සමද්විඛණ්ඩකය", title: "05. 2021 — II", introHtml: "<p>AB = 8 cm.</p>", questions: [{ badge: "i", type: "num", text: "අඩ දුර (cm)?", prefix: "=", suffix: "", correctValue: 4, hint: "8 ÷ 2", explanation: "<strong>4</strong>" }] }],
    en: [{ yearLabel: "2021", shortTopic: "Bisector", title: "05. 2021 — II", introHtml: "<p>AB = 8 cm.</p>", questions: [{ badge: "i", type: "num", text: "Half length (cm)?", prefix: "=", suffix: "", correctValue: 4, hint: "8 ÷ 2", explanation: "<strong>4</strong>" }] }]
  },
  percentages: {
    si: [{ yearLabel: "2020", shortTopic: "වට්ටම", title: "06. 2020 — II", introHtml: "<p>රු. 2500 ට 15% වට්ටම.</p>", questions: [{ badge: "i", type: "num", text: "විකුණුම් මිල?", prefix: "=", suffix: "", correctValue: 2125, hint: "2500 − 375", explanation: "<strong>2125</strong>" }] }],
    en: [{ yearLabel: "2020", shortTopic: "Discount", title: "06. 2020 — II", introHtml: "<p>15% off Rs. 2500.</p>", questions: [{ badge: "i", type: "num", text: "Selling price?", prefix: "=", suffix: "", correctValue: 2125, hint: "2500 − 375", explanation: "<strong>2125</strong>" }] }]
  },
  graphs: {
    si: [{ yearLabel: "2019", shortTopic: "ප්‍රස්තාර මූල", title: "07. 2019 — II", introHtml: "<p>y = x² − 4x + 3.</p>", questions: [{ badge: "i", type: "num", text: "විශාල මූලය?", prefix: "=", suffix: "", correctValue: 3, hint: "x = 1 හෝ 3", explanation: "<strong>3</strong>" }] }],
    en: [{ yearLabel: "2019", shortTopic: "Roots", title: "07. 2019 — II", introHtml: "<p>y = x² − 4x + 3.</p>", questions: [{ badge: "i", type: "num", text: "Larger root?", prefix: "=", suffix: "", correctValue: 3, hint: "x = 1 or 3", explanation: "<strong>3</strong>" }] }]
  },
  frequency_distributions: {
    si: [{ yearLabel: "2018", shortTopic: "මධ්‍යන්‍යය", title: "08. 2018 — II", introHtml: "<p>20 දෙනෙකුගේ මධ්‍යන්‍ය 65; 50 වෙනුවට 70.</p>", questions: [{ badge: "i", type: "num", text: "නිවැරදි මධ්‍යන්‍යය?", prefix: "=", suffix: "", correctValue: 66, hint: "1320 ÷ 20", explanation: "<strong>66</strong>" }] }],
    en: [{ yearLabel: "2018", shortTopic: "Mean", title: "08. 2018 — II", introHtml: "<p>Mean of 20 is 65; 50 as 70.</p>", questions: [{ badge: "i", type: "num", text: "Corrected mean?", prefix: "=", suffix: "", correctValue: 66, hint: "1320 ÷ 20", explanation: "<strong>66</strong>" }] }]
  },
  simultaneous_equations: {
    si: [{ yearLabel: "2017", shortTopic: "සමගාමී සමීකරණ", title: "09. 2017 — II", introHtml: "<p>2x + y = 11, 3x − y = 9.</p>", questions: [{ badge: "i", type: "num", text: "x අගය?", prefix: "=", suffix: "", correctValue: 4, hint: "5x = 20", explanation: "<strong>4</strong>" }] }],
    en: [{ yearLabel: "2017", shortTopic: "Equations", title: "09. 2017 — II", introHtml: "<p>2x + y = 11, 3x − y = 9.</p>", questions: [{ badge: "i", type: "num", text: "Value of x?", prefix: "=", suffix: "", correctValue: 4, hint: "5x = 20", explanation: "<strong>4</strong>" }] }]
  },
  simplifications_logs_matrices: {
    si: [{ yearLabel: "2023", shortTopic: "ලඝුගණක", title: "10. 2023 — II", introHtml: "<p>log₁₀(1000).</p>", questions: [{ badge: "i", type: "num", text: "අගය?", prefix: "=", suffix: "", correctValue: 3, hint: "10³ = 1000", explanation: "<strong>3</strong>" }] }],
    en: [{ yearLabel: "2023", shortTopic: "Logs", title: "10. 2023 — II", introHtml: "<p>log₁₀(1000).</p>", questions: [{ badge: "i", type: "num", text: "Value?", prefix: "=", suffix: "", correctValue: 3, hint: "10³ = 1000", explanation: "<strong>3</strong>" }] }]
  },
  probability_progressions: {
    si: [{ yearLabel: "2025", shortTopic: "සම්භාවිතාව", title: "11. 2025 — II", introHtml: "<p>P(R) = 2/5.</p>" + OL_SVG.tree, questions: [{ badge: "i", type: "mcq", text: "P(R, R)?", options: ["4/25", "2/5", "6/25", "4/5"], correctIdx: 0, hint: "2/5 × 2/5", explanation: "<strong>4/25</strong>" }] }],
    en: [{ yearLabel: "2025", shortTopic: "Probability", title: "11. 2025 — II", introHtml: "<p>P(R) = 2/5.</p>" + OL_SVG.tree, questions: [{ badge: "i", type: "mcq", text: "P(R, R)?", options: ["4/25", "2/5", "6/25", "4/5"], correctIdx: 0, hint: "2/5 × 2/5", explanation: "<strong>4/25</strong>" }] }]
  },
  transformations_indices: {
    si: [{ yearLabel: "2025", shortTopic: "පරිණාමන", title: "12. 2025 — II", introHtml: "<p>A(2, −1) + (4, 5).</p>", questions: [{ badge: "i", type: "mcq", text: "A′?", options: ["(6, 4)", "(2, 4)", "(6, −6)", "(8, 4)"], correctIdx: 0, hint: "(2+4, -1+5)", explanation: "<strong>(6, 4)</strong>" }] }],
    en: [{ yearLabel: "2025", shortTopic: "Transform", title: "12. 2025 — II", introHtml: "<p>A(2, −1) + (4, 5).</p>", questions: [{ badge: "i", type: "mcq", text: "A′?", options: ["(6, 4)", "(2, 4)", "(6, −6)", "(8, 4)"], correctIdx: 0, hint: "(2+4, -1+5)", explanation: "<strong>(6, 4)</strong>" }] }]
  }
};

let olListLang = "si", olTopicMeta = null, olLang = "si", olYearIdx = 0, olActiveData = null, olQSeconds = [], olQSolved = [], olQSelectedMcq = [], olActiveQIndex = -1, olTimerRunning = false, olMasterTimer = null;

function getOlTopicStarCount(key, maxTotal) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return 0;
    const p = JSON.parse(raw);
    if (Array.isArray(p)) return Math.min(p.filter(Boolean).length, maxTotal || 99);
    if (p && typeof p === "object") return Math.min(Object.values(p).filter(Boolean).length, maxTotal || 99);
  } catch (e) {}
  return 0;
}

function setOlListLang(lang) { olListLang = lang; renderOlClassifiedList(); }

function renderOlClassifiedList() {
  const titleEl = document.getElementById("selectedCategoryTitle"), container = document.getElementById("lessonsContainer");
  if (!titleEl || !container) return;
  const isEn = olListLang === "en";
  titleEl.textContent = isEn ? "📚 2016 - 2025 Past O/L Classified Problems (12 Topics)" : "📚 2016 - 2025 පසුගිය සා/පෙළ ගණිතය වර්ගීකරණය කරන ලද ගැටළු (ප්‍රශ්න වර්ග 12)";
  let earnedSum = 0, totalSum = 0;
  const cards = OL_CLASSIFIED_TOPICS.map(t => {
    const e = getOlTopicStarCount(t.storageKey, t.total);
    earnedSum += e; totalSum += t.total;
    return `<div class="ol-topic-card" style="cursor:pointer" onclick="openOlTopicQuiz('${t.id}')"><div class="ol-card-head"><div class="ol-topic-icon">${t.icon}</div><div><div class="ol-topic-num">${isEn ? "Topic " + t.num : "වර්ගය " + t.num}</div><div class="ol-topic-name">${isEn ? t.en : t.si}</div></div></div><div class="ol-topic-meta"><span>${isEn ? t.yearsEn : t.yearsSi}</span><span class="ol-star-pill">⭐ ${e}/${t.total}</span></div><div class="ol-start-link">${isEn ? "Practise →" : "පිවිසෙන්න →"}</div></div>`;
  }).join("");
  container.innerHTML = `<div class="ol-toolbar"><div class="ol-progress-info">⭐ ${earnedSum} / ${totalSum}</div><div class="ol-lang-switch"><button type="button" class="ol-lang-btn ${!isEn ? "active" : ""}" onclick="setOlListLang('si')">සිංහල</button><button type="button" class="ol-lang-btn ${isEn ? "active" : ""}" onclick="setOlListLang('en')">English</button></div></div><div class="ol-topics-grid">${cards}</div>`;
}

function loadOlTopicStars() { try { return JSON.parse(localStorage.getItem(olTopicMeta.storageKey) || "{}"); } catch (e) { return {}; } }
function saveOlTopicStars(d) { try { localStorage.setItem(olTopicMeta.storageKey, JSON.stringify(d)); } catch (e) {} updateOlStarHeaderUI(); if (typeof updateGlobalStarHeader === "function") updateGlobalStarHeader(); }
function hasOlYearStar(idx) { return !!loadOlTopicStars()[idx]; }
function awardOlYearStar(idx) { const d = loadOlTopicStars(); const n = !d[idx]; d[idx] = true; saveOlTopicStars(d); return n; }
function getOlTopicEarnedCount() { const d = loadOlTopicStars(); let c = 0; for (let i = 0; i < olTopicMeta.total; i++) if (d[i]) c++; return c; }

function updateOlStarHeaderUI() {
  if (!olTopicMeta) return;
  const c = getOlTopicEarnedCount(), tot = olTopicMeta.total, isEn = olLang === "en";
  document.getElementById("olStarBarLabel").textContent = isEn ? `⭐ ${olTopicMeta.en}:` : `⭐ ${olTopicMeta.si}:`;
  let s = ""; for (let i = 0; i < tot; i++) s += i < c ? `<span class="star-earned">⭐</span>` : `<span class="star-dim">⭐</span>`;
  document.getElementById("olStarsVisual").innerHTML = s;
  document.getElementById("olStarSummary").textContent = `${c} / ${tot}`;
}

function stopOlMasterTimer() { olTimerRunning = false; if (olMasterTimer) { clearInterval(olMasterTimer); olMasterTimer = null; } }
function startOlMasterTimer() { if (olMasterTimer) return; olMasterTimer = setInterval(() => { if (olTimerRunning && olActiveQIndex !== -1 && !olQSolved[olActiveQIndex]) { olQSeconds[olActiveQIndex]++; updateOlTimersUI(); } }, 1000); }
function updateOlTimersUI() {
  let tot = 0;
  for (let i = 0; i < olQSeconds.length; i++) {
    tot += olQSeconds[i];
    const b = document.getElementById(`olQTimer-${i}`);
    if (b) { b.textContent = "⏱️ " + formatTime(olQSeconds[i], olLang); b.classList.toggle("done", !!olQSolved[i]); b.classList.toggle("running", !!(olTimerRunning && i === olActiveQIndex && !olQSolved[i])); }
  }
  const d = document.getElementById("olTotalTimeDisplay"); if (d) d.textContent = formatTime(tot, olLang);
}

function setOlActiveQuestion(idx) { if (olQSolved[idx]) return; olActiveQIndex = idx; document.querySelectorAll("#olQuestionsContainer .question-card").forEach((c, i) => c.classList.toggle("active-q", i === idx && !olQSolved[i])); updateOlTimersUI(); }
function selectOlMcqOption(qIdx, optIdx) { if (olQSolved[qIdx]) return; document.getElementById("olAlertMsg").style.display = "none"; setOlActiveQuestion(qIdx); olQSelectedMcq[qIdx] = optIdx; document.querySelectorAll(`#olMcqGroup-${qIdx} .mcq-opt-btn`).forEach((b, i) => { b.classList.remove("opt-wrong"); b.classList.toggle("selected", i === optIdx); }); }
function onOlInputTyping(i) { document.getElementById("olAlertMsg").style.display = "none"; setOlActiveQuestion(i); const inp = document.getElementById(`olQInput-${i}`); if (inp) inp.classList.remove("input-wrong"); }
function handleOlKey(e, i) { if (e.key === "Enter") { e.preventDefault(); checkOlAnswers(); } }
function parseOlShortAnswer(v) { const c = String(v || "").replace(/[\s,]/g, "").trim().replace(/\.$/, ""); return /^-?\d+(\.\d+)?$/.test(c) ? Number(c) : NaN; }

function buildOlYearCards() {
  const cont = document.getElementById("olYearCardsContainer"); if (!cont) return;
  const isEn = olLang === "en";
  const probs = (OL_QUIZ_BANKS[olTopicMeta.id] && OL_QUIZ_BANKS[olTopicMeta.id][olLang]) || [];
  cont.innerHTML = probs.map((p, idx) => `<div class="rb-prob-card ${isEn ? "en-mode" : ""} ${idx === olYearIdx ? "active" : ""} ${hasOlYearStar(idx) ? "completed-star" : ""}" onclick="selectOlYear(${idx},false)"><div><div class="rb-pcard-top"><span class="rb-pcard-badge">${p.yearLabel}</span></div><div class="rb-pcard-title">${p.shortTopic}</div></div><div class="rb-pcard-btn">→</div></div>`).join("");
}

function startOlSession() { document.getElementById("olStartGate").style.display = "none"; document.getElementById("olActiveWorkspace").style.display = "block"; olTimerRunning = true; olActiveQIndex = 0; startOlMasterTimer(); updateOlTimersUI(); }

function renderOlYearUI(autoStart = false) {
  stopOlMasterTimer(); buildOlYearCards(); if (!olActiveData) return;
  const isEn = olLang === "en", prob = olActiveData, totQ = prob.questions.length;
  olQSeconds = new Array(totQ).fill(0); olQSolved = new Array(totQ).fill(false); olQSelectedMcq = new Array(totQ).fill(-1); olActiveQIndex = -1;
  document.getElementById("olLangBtnSi").classList.toggle("active", !isEn);
  document.getElementById("olLangBtnEn").classList.toggle("active", isEn);
  document.getElementById("olTopicHeading").textContent = `${olTopicMeta.icon} ${isEn ? olTopicMeta.en : olTopicMeta.si}`;
  updateOlStarHeaderUI();
  document.getElementById("olGateTitle").textContent = `${prob.yearLabel} - ${prob.shortTopic}`;
  document.getElementById("olBeginBtn").textContent = isEn ? "▶️ Start Answering" : "▶️ පිළිතුරු සැපයීම අරඹන්න";
  document.getElementById("olStartGate").style.display = "block";
  document.getElementById("olActiveWorkspace").style.display = "none";
  document.getElementById("olLiveScoreDisplay").textContent = `0 / ${totQ}`;
  document.getElementById("olActiveYearPill").textContent = prob.yearLabel;
  document.getElementById("olProblemTitle").innerHTML = `<span>${prob.title}</span>`;
  document.getElementById("olProblemBody").innerHTML = prob.introHtml;
  document.getElementById("olScoreCard").classList.remove("show");
  document.getElementById("olAlertMsg").style.display = "none";
  const sub = document.getElementById("olSubmitBtn"); sub.disabled = false; sub.style.opacity = "1";
  document.getElementById("olQuestionsContainer").innerHTML = prob.questions.map((q, i) => {
    const inpHtml = q.type === "mcq"
      ? `<div class="mcq-options-grid" id="olMcqGroup-${i}">${q.options.map((o, oIdx) => `<button type="button" class="mcq-opt-btn" onclick="selectOlMcqOption(${i},${oIdx})">${o}</button>`).join("")}</div>`
      : `<div class="short-answer-group">${q.prefix ? `<span class="currency-prefix">${q.prefix}</span>` : ""}<input type="text" class="short-answer-input" id="olQInput-${i}" onfocus="setOlActiveQuestion(${i})" oninput="onOlInputTyping(${i})" onkeydown="handleOlKey(event,${i})" autocomplete="off">${q.suffix ? `<span class="unit-suffix">${q.suffix}</span>` : ""}</div>`;
    return `<div class="question-card" id="olQCard-${i}"><div class="q-header-row"><div class="question-text">${q.text}</div><div class="q-timer-badge" id="olQTimer-${i}">⏱️ ${formatTime(0, olLang)}</div></div>${inpHtml}<div class="explanation-box" id="olExp-${i}"></div></div>`;
  }).join("");
  updateOlTimersUI();
  if (autoStart) startOlSession();
}

function openOlTopicQuiz(topicId) {
  const meta = OL_CLASSIFIED_TOPICS.find(t => t.id === topicId); if (!meta) return;
  if (typeof stopMasterTimer === "function") stopMasterTimer();
  if (typeof stopGqMasterTimer === "function") stopGqMasterTimer();
  stopOlMasterTimer();
  olTopicMeta = meta; olLang = olListLang || "si"; olYearIdx = 0;
  const arr = (OL_QUIZ_BANKS[topicId] && OL_QUIZ_BANKS[topicId][olLang]) || [];
  olActiveData = arr[0] || null;
  ["mainHubView", "lessonsListView", "reducingBalanceView", "generalQuizView"].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = "none"; });
  document.getElementById("olQuizView").style.display = "block";
  document.getElementById("headerBackToHubBtn").style.display = "inline-block";
  document.getElementById("headerBackToOlListBtn").style.display = "inline-block";
  renderOlYearUI(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectOlYear(idx, autoStart = false) { olYearIdx = idx; const arr = (OL_QUIZ_BANKS[olTopicMeta.id] && OL_QUIZ_BANKS[olTopicMeta.id][olLang]) || []; olActiveData = arr[idx] || null; renderOlYearUI(autoStart); }
function switchOlTopicMedium(lang) { if (olLang !== lang) { olLang = lang; olListLang = lang; selectOlYear(olYearIdx, false); } }
function goToNextOlYear() { const arr = (OL_QUIZ_BANKS[olTopicMeta.id] && OL_QUIZ_BANKS[olTopicMeta.id][olLang]) || []; if (arr.length) selectOlYear((olYearIdx + 1) % arr.length, false); }
function resetOlCurrentAnswers() { renderOlYearUI(true); }

function checkOlAnswers() {
  const isEn = olLang === "en", prob = olActiveData; if (!prob) return;
  const totQ = prob.questions.length, tol = olTopicMeta.tol || 0.05;
  let score = 0;
  prob.questions.forEach((q, i) => {
    const expBox = document.getElementById(`olExp-${i}`), card = document.getElementById(`olQCard-${i}`);
    if (olQSolved[i]) { score++; return; }
    let ok = false;
    if (q.type === "mcq") ok = olQSelectedMcq[i] === q.correctIdx;
    else { const v = parseOlShortAnswer(document.getElementById(`olQInput-${i}`).value); ok = !isNaN(v) && Math.abs(v - q.correctValue) < tol; }
    if (ok) {
      score++; olQSolved[i] = true; card.classList.remove("active-q");
      expBox.className = "explanation-box show is-correct";
      expBox.innerHTML = `<div class="status-badge correct">${isEn ? "✔ Correct!" : "✔ නිවැරදියි!"}</div><div>${q.explanation}</div>`;
    } else {
      expBox.className = "explanation-box show is-hint";
      expBox.innerHTML = `<div class="status-badge wrong">${isEn ? "✘ Try again" : "✘ නැවත උත්සාහ කරන්න"}</div><div>${q.hint}</div>`;
    }
  });
  document.getElementById("olLiveScoreDisplay").textContent = `${score} / ${totQ}`;
  if (score === totQ) {
    stopOlMasterTimer(); awardOlYearStar(olYearIdx); buildOlYearCards();
    document.getElementById("olScoreTitle").textContent = isEn ? "🎉 Completed!" : "🎉 සම්පූර්ණයි!";
    document.getElementById("olScoreValue").textContent = `${score} / ${totQ}`;
    document.getElementById("olScoreCard").classList.add("show");
    document.getElementById("olSubmitBtn").disabled = true;
  }
  updateOlTimersUI();
}

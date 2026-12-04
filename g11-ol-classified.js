/* =====================================================================
   2016 - 2025 පසුගිය සා/පෙළ ගණිතය වර්ගීකරණය කරන ලද ගැටළු (ප්‍රශ්න වර්ග 12)
   ගොනු නාමය: g11-ol-classified.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const OL_SVG_DIAGRAMS = {
  setsVenn: `<svg viewBox="0 0 420 205" class="w-full max-w-md mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-2 my-3" role="img" aria-label="Venn diagram for Test and One-day cricket matches">
    <rect x="10" y="10" width="400" height="185" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
    <text x="24" y="30" font-size="12" font-weight="800" fill="#334155">ε = 50</text>
    <circle cx="155" cy="108" r="62" fill="#fee2e2" fill-opacity="0.65" stroke="#9e1b1b" stroke-width="2"/>
    <circle cx="245" cy="108" r="66" fill="#dbeafe" fill-opacity="0.6" stroke="#1d4ed8" stroke-width="2"/>
    <text x="104" y="112" font-size="14" font-weight="800" fill="#0f172a">2</text>
    <text x="192" y="112" font-size="14" font-weight="800" fill="#0f172a">13</text>
    <text x="278" y="112" font-size="14" font-weight="800" fill="#0f172a">30</text>
    <text x="368" y="178" font-size="13" font-weight="800" fill="#475569">5</text>
  </svg>`,
  cylinder: `<svg viewBox="0 0 360 200" class="w-full max-w-sm mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-2 my-3" role="img" aria-label="Solid cylinder diagram with radius 7 cm and height 10 cm">
    <ellipse cx="150" cy="44" rx="66" ry="18" fill="#fecaca" stroke="#9e1b1b" stroke-width="2.2"/>
    <path d="M84 44 L84 152 A66 18 0 0 0 216 152 L216 44" fill="#fee2e2" fill-opacity="0.55" stroke="#9e1b1b" stroke-width="2.2"/>
    <ellipse cx="150" cy="152" rx="66" ry="18" fill="none" stroke="#9e1b1b" stroke-width="1.8" stroke-dasharray="5 4"/>
    <line x1="150" y1="44" x2="216" y2="44" stroke="#0f172a" stroke-width="2"/>
    <text x="164" y="38" font-size="12" font-weight="800" fill="#0f172a">r = 7 cm</text>
    <line x1="242" y1="44" x2="242" y2="152" stroke="#1d4ed8" stroke-width="2"/>
    <text x="252" y="102" font-size="12" font-weight="800" fill="#1d4ed8">h = 10 cm</text>
  </svg>`,
  circleAngle: `<svg viewBox="0 0 360 205" class="w-full max-w-sm mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-2 my-3" role="img" aria-label="Circle theorem diagram with angle at centre 128 degrees">
    <circle cx="170" cy="108" r="74" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="170" cy="108" r="3.5" fill="#9e1b1b"/>
    <text x="152" y="120" font-size="12" font-weight="800" fill="#9e1b1b">O</text>
    <polygon points="105,152 170,34 235,152" fill="#fee2e2" fill-opacity="0.35" stroke="#9e1b1b" stroke-width="2"/>
    <text x="86" y="166" font-size="12" font-weight="800" fill="#0f172a">A</text>
    <text x="166" y="26" font-size="12" font-weight="800" fill="#0f172a">B</text>
    <text x="240" y="166" font-size="12" font-weight="800" fill="#0f172a">C</text>
    <text x="148" y="146" font-size="11" font-weight="800" fill="#1d4ed8">128°</text>
  </svg>`,
  trigElevation: `<svg viewBox="0 0 380 200" class="w-full max-w-sm mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-2 my-3" role="img" aria-label="Angle of elevation diagram with 35 degrees and height 40 m">
    <line x1="55" y1="160" x2="325" y2="160" stroke="#334155" stroke-width="2.2"/>
    <line x1="255" y1="160" x2="255" y2="48" stroke="#9e1b1b" stroke-width="3"/>
    <line x1="75" y1="160" x2="255" y2="48" stroke="#1d4ed8" stroke-width="2.2"/>
    <rect x="241" y="146" width="14" height="14" fill="none" stroke="#334155" stroke-width="1.6"/>
    <text x="110" y="154" font-size="12" font-weight="800" fill="#9e1b1b">35°</text>
    <text x="264" y="108" font-size="12" font-weight="800" fill="#9e1b1b">40 m</text>
    <text x="150" y="178" font-size="12" font-weight="800" fill="#0f172a">d</text>
  </svg>`,
  construction: `<svg viewBox="0 0 380 195" class="w-full max-w-sm mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-2 my-3" role="img" aria-label="Perpendicular bisector geometric construction diagram">
    <line x1="70" y1="135" x2="300" y2="135" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="185" y1="24" x2="185" y2="174" stroke="#9e1b1b" stroke-width="1.8" stroke-dasharray="5 4"/>
    <path d="M 135 48 A 90 90 0 0 1 235 48" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4 3"/>
    <path d="M 135 170 A 90 90 0 0 0 235 170" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="62" y="152" font-size="12" font-weight="800" fill="#0f172a">A</text>
    <text x="298" y="152" font-size="12" font-weight="800" fill="#0f172a">B</text>
  </svg>`,
  graphParabola: `<svg viewBox="0 0 380 205" class="w-full max-w-sm mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-2 my-3" role="img" aria-label="Quadratic graph diagram">
    <line x1="40" y1="158" x2="345" y2="158" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="22" x2="120" y2="188" stroke="#475569" stroke-width="1.8"/>
    <path d="M 88 26 Q 190 205 292 26" fill="none" stroke="#9e1b1b" stroke-width="2.5"/>
    <circle cx="156" cy="158" r="4" fill="#1d4ed8"/>
    <circle cx="224" cy="158" r="4" fill="#1d4ed8"/>
    <text x="150" y="175" font-size="11" font-weight="800" fill="#1d4ed8">1</text>
    <text x="220" y="175" font-size="11" font-weight="800" fill="#1d4ed8">3</text>
  </svg>`,
  treeDiagram: `<svg viewBox="0 0 390 195" class="w-full max-w-md mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-2 my-3" role="img" aria-label="Probability tree diagram">
    <line x1="45" y1="98" x2="165" y2="52" stroke="#9e1b1b" stroke-width="2"/>
    <line x1="45" y1="98" x2="165" y2="146" stroke="#1d4ed8" stroke-width="2"/>
    <line x1="165" y1="52" x2="285" y2="30" stroke="#9e1b1b" stroke-width="1.8"/>
    <line x1="165" y1="52" x2="285" y2="76" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="82" y="64" font-size="11" font-weight="800" fill="#9e1b1b">2/5</text>
    <text x="82" y="140" font-size="11" font-weight="800" fill="#1d4ed8">3/5</text>
    <text x="294" y="34" font-size="11" font-weight="800" fill="#0f172a">R, R</text>
    <text x="294" y="80" font-size="11" font-weight="800" fill="#0f172a">R, B</text>
  </svg>`
};

const OL_CLASSIFIED_TOPICS = [
  { id: "sets", num: 1, icon: "⭕", si: "කුලක", en: "Sets", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_kulaka_2016_2025_stars_v1", total: 10, tol: 0.001 },
  { id: "mensuration", num: 2, icon: "📐", si: "මිණිතය", en: "Mensuration", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_minithaya_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "geometry", num: 3, icon: "📏", si: "ජ්‍යාමිතිය", en: "Geometry", yearsSi: "2016 - 2025 (වර්ෂ 10 / ගැටළු 20)", yearsEn: "2016 - 2025 (10 Years / 20 Problems)", storageKey: "ganithagedara_ol_jyamithiya_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "trigonometry", num: 4, icon: "📐", si: "ත්‍රිකෝණමිතිය", en: "Trigonometry", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_trikonamithiya_2016_2025_stars_v1", total: 10, tol: 0.3 },
  { id: "constructions", num: 5, icon: "🧭", si: "නිර්මාණ", en: "Geometric Constructions", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_nirmana_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "percentages", num: 6, icon: "💹", si: "ප්‍රතිශත", en: "Percentages", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_prathishatha_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "graphs", num: 7, icon: "📈", si: "ප්‍රස්තාර", en: "Graphs", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_prasthara_2016_2025_stars_v1", total: 10, tol: 0.15 },
  { id: "frequency_distributions", num: 8, icon: "📊", si: "සංඛ්‍යාත ව්‍යාප්ති", en: "Frequency Distributions", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_sankhyatha_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "simultaneous_equations", num: 9, icon: "⚖️", si: "සමගාමී සමීකරණ", en: "Simultaneous Equations", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_samagami_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "simplifications_logs_matrices", num: 10, icon: "🧮", si: "සුළු කිරීම්, ලඝුගණක හා න්‍යාස", en: "Simplifications, Logarithms & Matrices", yearsSi: "2017 - 2023 (වර්ෂ 5 / ගැටළු 6)", yearsEn: "2017 - 2023 (5 Years / 6 Problems)", storageKey: "ganithagedara_ol_sulukirim_2017_2023_stars_v1", total: 5, tol: 0.05 },
  { id: "probability_progressions", num: 11, icon: "🎲", si: "සම්භාවිතාව සහ ශ්‍රේණි", en: "Probability & Progressions", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_sambhawithawa_2016_2025_stars_v1", total: 10, tol: 0.05 },
  { id: "transformations_indices", num: 12, icon: "🔄", si: "පරිණාමන, දර්ශක හා අසමානතා", en: "Transformations, Indices & Inequalities", yearsSi: "2016 - 2025 (ගැටළු 10)", yearsEn: "2016 - 2025 (10 Problems)", storageKey: "ganithagedara_ol_parinamana_2016_2025_stars_v1", total: 10, tol: 0.05 }
];

const OL_QUIZ_BANKS = {
  sets: {
    si: [
      {
        yearLabel: "2016 (නව)",
        shortTopic: "ටෙස්ට් හා එක් දින ක්‍රිකට් තරග",
        title: "01. වර්ෂ 2016 (නව) — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
        diagram: OL_SVG_DIAGRAMS.setsVenn,
        introHtml: "<p>01. ටෙස්ට් හා එක් දින ක්‍රිකට් තරගවල ජනප්‍රියත්වය මැනීමේ සමීක්ෂණයක දී පුද්ගලයින් 50 දෙනකු ලබා දුන් තොරතුරුවලින් පහත දැක්වෙන දෑ අනාවරණය විය.</p><ul class=\"problem-bullets\"><li>15 දෙනකු ටෙස්ට් තරග නරඹා තිබුණි.</li><li>13 දෙනකු ටෙස්ට් හා එක් දින යන දෙයාකාරයේ ම තරග නරඹා තිබුණි.</li><li>5 දෙනකු මෙම ආකාර දෙකෙන් එක් ආකාරයකවත් තරග නරඹා නොතිබුණි.</li></ul>",
        questions: [
          { badge: "i කොටස", type: "mcq", text: "i. එක් එක් පෙදෙසට අයත් අවයව ගණන නිවැරදිව දැක්වෙන පිළිතුර තෝරන්න.", options: ["ටෙස්ට් පමණක් = 2, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 30, පිටත = 5", "ටෙස්ට් පමණක් = 15, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 17, පිටත = 5", "ටෙස්ට් පමණක් = 2, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 35, පිටත = 0", "ටෙස්ට් පමණක් = 13, ටෙස්ට් හා එක් දින = 2, එක් දින පමණක් = 30, පිටත = 5"], correctIdx: 0, hint: "💡 ඉඟිය: ටෙස්ට් පමණක් = 15 − 13 = 2. මුළු පුද්ගලයින් 50 න් (2 + 13 + 5) අඩු කර එක් දින පමණක් සොයන්න.", explanation: "ටෙස්ට් පමණක් = 15 − 13 = 2; ඡේදනය = 13; පිටත = 5; එක් දින පමණක් = 50 − (2 + 13 + 5) = <strong>30</strong>." },
          { badge: "ii කොටස", type: "num", text: "ii. එක් දින තරග නරඹා තිබූ පිරිස කොපමණ වී ද?", prefix: "පිරිස =", suffix: "දෙනෙකි", correctValue: 43, hint: "💡 ඉඟිය: එක් දින පමණක් නරඹන (30) හා දෙවර්ගයම නරඹන (13) එකතු කරන්න.", explanation: "13 + 30 = <strong>43</strong>" },
          { badge: "iii කොටස", midContext: "මෙම 50 දෙනාගෙන් 33 දෙනකු පිරිමින් වන අතර ඔවුන් සියලු දෙනා ම එක් දින තරග නරඹා තිබුණි. තව ද පිරිමින් 9 දෙනකු ටෙස්ට් තරග ද නරඹා තිබුණි.", type: "mcq", text: "iii. “පිරිමි” දැක්වෙන උපකුලකය ඇතුළත් කළ විට එක් එක් පෙදෙසට අයත් අවයව ගණන කුමක් ද?", options: ["පිරිමි කුලකය 'එක් දින' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 9, එක් දින පමණක් පිරිමි = 24, ටෙස්ට් හා එක් දින ගැහැනු = 4, එක් දින පමණක් ගැහැනු = 6)", "පිරිමි කුලකය 'ටෙස්ට්' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 9, ටෙස්ට් පමණක් = 2, එක් දින පමණක් = 30)", "පිරිමි කුලකය 'එක් දින' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 13, එක් දින පමණක් පිරිමි = 20, ගැහැනු = 10)", "පිරිමි කුලකය 'එක් දින' ට පිටතින් ඇත: (පිරිමි = 33, ගැහැනු = 17)"], correctIdx: 0, hint: "💡 ඉඟිය: සියලු පිරිමින් එක් දින නරඹා ඇති බැවින් 'පිරිමි' යනු 'එක් දින' හි උපකුලකයකි.", explanation: "'පිරිමි' ⊂ 'එක් දින' වේ. ටෙස්ට් හා පිරිමි = 9; ටෙස්ට් හා එක් දින ගැහැනු = 4; එක් දින පමණක් පිරිමි = 24; එක් දින පමණක් ගැහැනු = 6." },
          { badge: "iv කොටස", type: "num", text: "iv. එක් දින තරග නරඹා තිබූ ගැහැනු කොපමණ වී ද?", prefix: "ගැහැනු =", suffix: "දෙනෙකි", correctValue: 10, hint: "💡 ඉඟිය: එක් දින නරඹා තිබූ මුළු පිරිස 43 න් පිරිමින් 33 අඩු කරන්න.", explanation: "43 − 33 = <strong>10</strong>" }
        ]
      }
    ],
    en: [
      {
        yearLabel: "2016 (New)",
        shortTopic: "Test & One-day Cricket Matches",
        title: "01. Year 2016 (New) — G.C.E. (O/L) Mathematics Paper II",
        diagram: OL_SVG_DIAGRAMS.setsVenn,
        introHtml: "<p>01. In a survey conducted to measure the popularity of Test and One-day cricket matches, the information given by 50 people revealed the following.</p><ul class=\"problem-bullets\"><li>15 people had watched Test matches.</li><li>13 people had watched both Test and One-day matches.</li><li>5 people had not watched either of these two types of matches.</li></ul>",
        questions: [
          { badge: "Part (i)", type: "mcq", text: "i. Select the option showing the correct number of elements belonging to each region.", options: ["Test only = 2, Test & One-day = 13, One-day only = 30, Outside = 5", "Test only = 15, Test & One-day = 13, One-day only = 17, Outside = 5", "Test only = 2, Test & One-day = 13, One-day only = 35, Outside = 0", "Test only = 13, Test & One-day = 2, One-day only = 30, Outside = 5"], correctIdx: 0, hint: "💡 Hint: Test only = 15 − 13 = 2. Subtract (2 + 13 + 5) from 50.", explanation: "Test only = 2; Intersection = 13; Outside = 5; One-day only = <strong>30</strong>." },
          { badge: "Part (ii)", type: "num", text: "ii. How many people had watched One-day matches?", prefix: "People =", suffix: "", correctValue: 43, hint: "💡 Hint: Add One-day only (30) and both (13).", explanation: "13 + 30 = <strong>43</strong>" },
          { badge: "Part (iii)", midContext: "Of these 50 people, 33 were males and all of them had watched One-day matches. Furthermore, 9 males had also watched Test matches.", type: "mcq", text: "iii. When the subset representing 'Males' is included, what are the counts for each region?", options: ["'Males' is inside 'One-day': (Test & Males = 9, One-day only Males = 24, Test & One-day Females = 4, One-day only Females = 6)", "'Males' is inside 'Test': (Test & Males = 9, Test only = 2, One-day only = 30)", "'Males' is inside 'One-day': (Test & Males = 13, One-day only Males = 20, Females = 10)", "'Males' is outside 'One-day': (Males = 33, Females = 17)"], correctIdx: 0, hint: "💡 Hint: Since all males watched One-day matches, 'Males' is a subset of 'One-day'.", explanation: "'Males' ⊂ 'One-day'. Test & Males = 9; Test & One-day Females = 4; One-day only Males = 24; One-day only Females = 6." },
          { badge: "Part (iv)", type: "num", text: "iv. How many females had watched One-day matches?", prefix: "Females =", suffix: "", correctValue: 10, hint: "💡 Hint: Subtract 33 males from 43.", explanation: "43 − 33 = <strong>10</strong>" }
        ]
      }
    ]
  }
};

function getOlTopicStarCount(key, maxTotal) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return Math.min(parsed.filter(Boolean).length, maxTotal || 99);
    if (parsed && typeof parsed === "object") return Math.min(Object.values(parsed).filter(Boolean).length, maxTotal || 99);
  } catch (e) {}
  return 0;
}

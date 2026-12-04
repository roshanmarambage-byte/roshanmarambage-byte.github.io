/* =====================================================================
   2016 - 2025 පසුගිය සා/පෙළ ගණිතය වර්ගීකරණය කරන ලද ගැටළු (ප්‍රශ්න වර්ග 12)
   ගොනු නාමය: g11-ol-classified.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const OL_SVG_DIAGRAMS = {
  setsVenn: `<svg viewBox="0 0 420 205" style="width:100%;max-width:420px;display:block;margin:12px auto;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;" role="img" aria-label="Venn diagram">
    <rect x="10" y="10" width="400" height="185" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
    <text x="24" y="30" font-size="12" font-weight="800" fill="#334155">ε = 50</text>
    <circle cx="155" cy="108" r="62" fill="#fee2e2" fill-opacity="0.65" stroke="#9e1b1b" stroke-width="2"/>
    <circle cx="245" cy="108" r="66" fill="#dbeafe" fill-opacity="0.6" stroke="#1d4ed8" stroke-width="2"/>
    <text x="104" y="112" font-size="14" font-weight="800" fill="#0f172a">2</text>
    <text x="192" y="112" font-size="14" font-weight="800" fill="#0f172a">13</text>
    <text x="278" y="112" font-size="14" font-weight="800" fill="#0f172a">30</text>
    <text x="368" y="178" font-size="13" font-weight="800" fill="#475569">5</text>
  </svg>`,
  cylinder: `<svg viewBox="0 0 360 200" style="width:100%;max-width:360px;display:block;margin:12px auto;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;" role="img" aria-label="Cylinder diagram">
    <ellipse cx="150" cy="44" rx="66" ry="18" fill="#fecaca" stroke="#9e1b1b" stroke-width="2.2"/>
    <path d="M84 44 L84 152 A66 18 0 0 0 216 152 L216 44" fill="#fee2e2" fill-opacity="0.55" stroke="#9e1b1b" stroke-width="2.2"/>
    <ellipse cx="150" cy="152" rx="66" ry="18" fill="none" stroke="#9e1b1b" stroke-width="1.8" stroke-dasharray="5 4"/>
    <line x1="150" y1="44" x2="216" y2="44" stroke="#0f172a" stroke-width="2"/>
    <text x="164" y="38" font-size="12" font-weight="800" fill="#0f172a">r = 7 cm</text>
    <line x1="242" y1="44" x2="242" y2="152" stroke="#1d4ed8" stroke-width="2"/>
    <text x="252" y="102" font-size="12" font-weight="800" fill="#1d4ed8">h = 10 cm</text>
  </svg>`,
  circleAngle: `<svg viewBox="0 0 360 205" style="width:100%;max-width:360px;display:block;margin:12px auto;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;" role="img" aria-label="Circle theorem diagram">
    <circle cx="170" cy="108" r="74" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="170" cy="108" r="3.5" fill="#9e1b1b"/>
    <text x="152" y="120" font-size="12" font-weight="800" fill="#9e1b1b">O</text>
    <polygon points="105,152 170,34 235,152" fill="#fee2e2" fill-opacity="0.35" stroke="#9e1b1b" stroke-width="2"/>
    <text x="86" y="166" font-size="12" font-weight="800" fill="#0f172a">A</text>
    <text x="166" y="26" font-size="12" font-weight="800" fill="#0f172a">B</text>
    <text x="240" y="166" font-size="12" font-weight="800" fill="#0f172a">C</text>
    <text x="148" y="146" font-size="11" font-weight="800" fill="#1d4ed8">128°</text>
  </svg>`,
  trigElevation: `<svg viewBox="0 0 380 200" style="width:100%;max-width:380px;display:block;margin:12px auto;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;" role="img" aria-label="Trigonometry diagram">
    <line x1="55" y1="160" x2="325" y2="160" stroke="#334155" stroke-width="2.2"/>
    <line x1="255" y1="160" x2="255" y2="48" stroke="#9e1b1b" stroke-width="3"/>
    <line x1="75" y1="160" x2="255" y2="48" stroke="#1d4ed8" stroke-width="2.2"/>
    <rect x="241" y="146" width="14" height="14" fill="none" stroke="#334155" stroke-width="1.6"/>
    <text x="110" y="154" font-size="12" font-weight="800" fill="#9e1b1b">35°</text>
    <text x="264" y="108" font-size="12" font-weight="800" fill="#9e1b1b">40 m</text>
    <text x="150" y="178" font-size="12" font-weight="800" fill="#0f172a">d</text>
  </svg>`,
  construction: `<svg viewBox="0 0 380 195" style="width:100%;max-width:380px;display:block;margin:12px auto;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;" role="img" aria-label="Construction diagram">
    <line x1="70" y1="135" x2="300" y2="135" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="185" y1="24" x2="185" y2="174" stroke="#9e1b1b" stroke-width="1.8" stroke-dasharray="5 4"/>
    <path d="M 135 48 A 90 90 0 0 1 235 48" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4 3"/>
    <path d="M 135 170 A 90 90 0 0 0 235 170" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="62" y="152" font-size="12" font-weight="800" fill="#0f172a">A</text>
    <text x="298" y="152" font-size="12" font-weight="800" fill="#0f172a">B</text>
  </svg>`,
  graphParabola: `<svg viewBox="0 0 380 205" style="width:100%;max-width:380px;display:block;margin:12px auto;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;" role="img" aria-label="Graph diagram">
    <line x1="40" y1="158" x2="345" y2="158" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="22" x2="120" y2="188" stroke="#475569" stroke-width="1.8"/>
    <path d="M 88 26 Q 190 205 292 26" fill="none" stroke="#9e1b1b" stroke-width="2.5"/>
    <circle cx="156" cy="158" r="4" fill="#1d4ed8"/>
    <circle cx="224" cy="158" r="4" fill="#1d4ed8"/>
    <text x="150" y="175" font-size="11" font-weight="800" fill="#1d4ed8">1</text>
    <text x="220" y="175" font-size="11" font-weight="800" fill="#1d4ed8">3</text>
  </svg>`,
  treeDiagram: `<svg viewBox="0 0 390 195" style="width:100%;max-width:390px;display:block;margin:12px auto;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;" role="img" aria-label="Probability tree diagram">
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
  { "id": "sets", "num": 1, "icon": "⭕", "si": "කුලක", "en": "Sets", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_kulaka_2016_2025_stars_v1", "total": 10, "tol": 0.001 },
  { "id": "mensuration", "num": 2, "icon": "📐", "si": "මිණිතය", "en": "Mensuration", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_minithaya_2016_2025_stars_v1", "total": 10, "tol": 0.05 },
  { "id": "geometry", "num": 3, "icon": "📏", "si": "ජ්‍යාමිතිය", "en": "Geometry", "yearsSi": "2016 - 2025 (වර්ෂ 10 / ගැටළු 20)", "yearsEn": "2016 - 2025 (10 Years / 20 Problems)", "storageKey": "ganithagedara_ol_jyamithiya_2016_2025_stars_v1", "total": 10, "tol": 0.05 },
  { "id": "trigonometry", "num": 4, "icon": "📐", "si": "ත්‍රිකෝණමිතිය", "en": "Trigonometry", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_trikonamithiya_2016_2025_stars_v1", "total": 10, "tol": 0.3 },
  { "id": "constructions", "num": 5, "icon": "🧭", "si": "නිර්මාණ", "en": "Geometric Constructions", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_nirmana_2016_2025_stars_v1", "total": 10, "tol": 0.05 },
  { "id": "percentages", "num": 6, "icon": "💹", "si": "ප්‍රතිශත", "en": "Percentages", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_prathishatha_2016_2025_stars_v1", "total": 10, "tol": 0.05 },
  { "id": "graphs", "num": 7, "icon": "📈", "si": "ප්‍රස්තාර", "en": "Graphs", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_prasthara_2016_2025_stars_v1", "total": 10, "tol": 0.15 },
  { "id": "frequency_distributions", "num": 8, "icon": "📊", "si": "සංඛ්‍යාත ව්‍යාප්ති", "en": "Frequency Distributions", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_sankhyatha_2016_2025_stars_v1", "total": 10, "tol": 0.05 },
  { "id": "simultaneous_equations", "num": 9, "icon": "⚖️", "si": "සමගාමී සමීකරණ", "en": "Simultaneous Equations", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_samagami_2016_2025_stars_v1", "total": 10, "tol": 0.05 },
  { "id": "simplifications_logs_matrices", "num": 10, "icon": "🧮", "si": "සුළු කිරීම්, ලඝුගණක හා න්‍යාස", "en": "Simplifications, Logarithms & Matrices", "yearsSi": "2017 - 2023 (වර්ෂ 5 / ගැටළු 6)", "yearsEn": "2017 - 2023 (5 Years / 6 Problems)", "storageKey": "ganithagedara_ol_sulukirim_2017_2023_stars_v1", "total": 5, "tol": 0.05 },
  { "id": "probability_progressions", "num": 11, "icon": "🎲", "si": "සම්භාවිතාව සහ ශ්‍රේණි", "en": "Probability & Progressions", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_sambhawithawa_2016_2025_stars_v1", "total": 10, "tol": 0.05 },
  { "id": "transformations_indices", "num": 12, "icon": "🔄", "si": "පරිණාමන, දර්ශක හා අසමානතා", "en": "Transformations, Indices & Inequalities", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_parinamana_2016_2025_stars_v1", "total": 10, "tol": 0.05 }
];

const OL_QUIZ_BANKS = {
  "sets": {
    "si": [
      {
        "yearLabel": "2016 (නව)",
        "shortTopic": "ටෙස්ට් හා එක් දින ක්‍රිකට් තරග",
        "title": "01. වර්ෂ 2016 (නව) — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
        "introHtml": "<p>01. ටෙස්ට් හා එක් දින ක්‍රිකට් තරගවල ජනප්‍රියත්වය මැනීමේ සමීක්ෂණයක දී පුද්ගලයින් 50 දෙනකු ලබා දුන් තොරතුරුවලින් පහත දැක්වෙන දෑ අනාවරණය විය.</p><ul class=\"problem-bullets\"><li>15 දෙනකු ටෙස්ට් තරග නරඹා තිබුණි.</li><li>13 දෙනකු ටෙස්ට් හා එක් දින යන දෙයාකාරයේ ම තරග නරඹා තිබුණි.</li><li>5 දෙනකු මෙම ආකාර දෙකෙන් එක් ආකාරයකවත් තරග නරඹා නොතිබුණි.</li></ul>" + OL_SVG_DIAGRAMS.setsVenn,
        "questions": [
          { "badge": "i කොටස", "type": "mcq", "text": "i. එක් එක් පෙදෙසට අයත් අවයව ගණන නිවැරදිව දැක්වෙන පිළිතුර තෝරන්න.", "options": ["ටෙස්ට් පමණක් = 2, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 30, පිටත = 5", "ටෙස්ට් පමණක් = 15, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 17, පිටත = 5", "ටෙස්ට් පමණක් = 2, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 35, පිටත = 0", "ටෙස්ට් පමණක් = 13, ටෙස්ට් හා එක් දින = 2, එක් දින පමණක් = 30, පිටත = 5"], "correctIdx": 0, "hint": "💡 ඉඟිය: ටෙස්ට් පමණක් = 15 − 13 = 2. මුළු පුද්ගලයින් 50 න් (2 + 13 + 5) අඩු කර එක් දින පමණක් සොයන්න.", "explanation": "ටෙස්ට් පමණක් = 15 − 13 = 2; ඡේදනය = 13; පිටත = 5; එක් දින පමණක් = 50 − (2 + 13 + 5) = <strong>30</strong>." },
          { "badge": "ii කොටස", "type": "num", "text": "ii. එක් දින තරග නරඹා තිබූ පිරිස කොපමණ වී ද?", "prefix": "පිරිස =", "suffix": "දෙනෙකි", "correctValue": 43, "hint": "💡 ඉඟිය: එක් දින පමණක් නරඹන (30) හා දෙවර්ගයම නරඹන (13) එකතු කරන්න.", "explanation": "13 + 30 = <strong>43</strong>" },
          { "badge": "iii කොටස", "midContext": "මෙම 50 දෙනාගෙන් 33 දෙනකු පිරිමින් වන අතර ඔවුන් සියලු දෙනා ම එක් දින තරග නරඹා තිබුණි. තව ද පිරිමින් 9 දෙනකු ටෙස්ට් තරග ද නරඹා තිබුණි.", "type": "mcq", "text": "iii. “පිරිමි” දැක්වෙන උපකුලකය ඇතුළත් කළ විට එක් එක් පෙදෙසට අයත් අවයව ගණන කුමක් ද?", "options": ["පිරිමි කුලකය 'එක් දින' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 9, එක් දින පමණක් පිරිමි = 24, ටෙස්ට් හා එක් දින ගැහැනු = 4, එක් දින පමණක් ගැහැනු = 6)", "පිරිමි කුලකය 'ටෙස්ට්' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 9, ටෙස්ට් පමණක් = 2, එක් දින පමණක් = 30)", "පිරිමි කුලකය 'එක් දින' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 13, එක් දින පමණක් පිරිමි = 20, ගැහැනු = 10)", "පිරිමි කුලකය 'එක් දින' ට පිටතින් ඇත: (පිරිමි = 33, ගැහැනු = 17)"], "correctIdx": 0, "hint": "💡 ඉඟිය: සියලු පිරිමින් එක් දින නරඹා ඇති බැවින් 'පිරිමි' යනු 'එක් දින' හි උපකුලකයකි.", "explanation": "'පිරිමි' ⊂ 'එක් දින' වේ. ටෙස්ට් හා පිරිමි = 9; ටෙස්ට් හා එක් දින ගැහැනු = 4; එක් දින පමණක් පිරිමි = 24; එක් දින පමණක් ගැහැනු = 6." },
          { "badge": "iv කොටස", "type": "num", "text": "iv. එක් දින තරග නරඹා තිබූ ගැහැනු කොපමණ වී ද?", "prefix": "ගැහැනු =", "suffix": "දෙනෙකි", "correctValue": 10, "hint": "💡 ඉඟිය: එක් දින නරඹා තිබූ මුළු පිරිස 43 න් පිරිමින් 33 අඩු කරන්න.", "explanation": "43 − 33 = <strong>10</strong>" }
        ]
      }
    ],
    "en": [
      {
        "yearLabel": "2016 (New)",
        "shortTopic": "Test & One-day Cricket Matches",
        "title": "01. Year 2016 (New) — G.C.E. (O/L) Mathematics Paper II",
        "introHtml": "<p>01. In a survey conducted to measure the popularity of Test and One-day cricket matches, the information given by 50 people revealed the following.</p><ul class=\"problem-bullets\"><li>15 people had watched Test matches.</li><li>13 people had watched both Test and One-day matches.</li><li>5 people had not watched either of these two types of matches.</li></ul>" + OL_SVG_DIAGRAMS.setsVenn,
        "questions": [
          { "badge": "Part (i)", "type": "mcq", "text": "i. Select the option showing the correct number of elements belonging to each region.", "options": ["Test only = 2, Test & One-day = 13, One-day only = 30, Outside = 5", "Test only = 15, Test & One-day = 13, One-day only = 17, Outside = 5", "Test only = 2, Test & One-day = 13, One-day only = 35, Outside = 0", "Test only = 13, Test & One-day = 2, One-day only = 30, Outside = 5"], "correctIdx": 0, "hint": "💡 Hint: Test only = 15 − 13 = 2. Subtract (2 + 13 + 5) from 50.", "explanation": "Test only = 2; Intersection = 13; Outside = 5; One-day only = <strong>30</strong>." },
          { "badge": "Part (ii)", "type": "num", "text": "ii. How many people had watched One-day matches?", "prefix": "People =", "suffix": "", "correctValue": 43, "hint": "💡 Hint: Add One-day only (30) and both (13).", "explanation": "13 + 30 = <strong>43</strong>" },
          { "badge": "Part (iii)", "midContext": "Of these 50 people, 33 were males and all of them had watched One-day matches. Furthermore, 9 males had also watched Test matches.", "type": "mcq", "text": "iii. When the subset representing 'Males' is included, what are the counts for each region?", "options": ["'Males' is inside 'One-day': (Test & Males = 9, One-day only Males = 24, Test & One-day Females = 4, One-day only Females = 6)", "'Males' is inside 'Test': (Test & Males = 9, Test only = 2, One-day only = 30)", "'Males' is inside 'One-day': (Test & Males = 13, One-day only Males = 20, Females = 10)", "'Males' is outside 'One-day': (Males = 33, Females = 17)"], "correctIdx": 0, "hint": "💡 Hint: Since all males watched One-day matches, 'Males' is a subset of 'One-day'.", "explanation": "'Males' ⊂ 'One-day'. Test & Males = 9; Test & One-day Females = 4; One-day only Males = 24; One-day only Females = 6." },
          { "badge": "Part (iv)", "type": "num", "text": "iv. How many females had watched One-day matches?", "prefix": "Females =", "suffix": "", "correctValue": 10, "hint": "💡 Hint: Subtract 33 males from 43.", "explanation": "43 − 33 = <strong>10</strong>" }
        ]
      }
    ]
  },
  "mensuration": {
    "si": [{
      "yearLabel": "2024", "shortTopic": "සිලින්ඩරයක පරිමාව", "title": "02. වර්ෂ 2024 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>අරය 7 cm සහ උස 10 cm වූ ඝන සිලින්ඩරයක පරිමාව සොයන්න (π = 22/7).</p>" + OL_SVG_DIAGRAMS.cylinder,
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. සිලින්ඩරයේ පරිමාව (cm³ වලින්) කොපමණද?", "prefix": "පරිමාව =", "suffix": "cm³", "correctValue": 1540, "hint": "💡 ඉඟිය: V = πr²h භාවිත කරන්න.", "explanation": "V = (22/7) × 7 × 7 × 10 = <strong>1540</strong> cm³." }]
    }],
    "en": [{
      "yearLabel": "2024", "shortTopic": "Volume of a Cylinder", "title": "02. Year 2024 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Find the volume of a solid cylinder of radius 7 cm and height 10 cm (π = 22/7).</p>" + OL_SVG_DIAGRAMS.cylinder,
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. What is the volume in cm³?", "prefix": "Volume =", "suffix": "cm³", "correctValue": 1540, "hint": "💡 Hint: Use V = πr²h.", "explanation": "V = (22/7) × 7 × 7 × 10 = <strong>1540</strong> cm³." }]
    }]
  },
  "geometry": {
    "si": [{
      "yearLabel": "2023", "shortTopic": "කේන්ද්‍රික හා පරිධි කෝණ", "title": "03. වර්ෂ 2023 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>O කේන්ද්‍රය වූ වෘත්තයක ∠AOC = 128° වේ.</p>" + OL_SVG_DIAGRAMS.circleAngle,
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. ∠ABC කෝණයේ විශාලත්වය (අංශකවලින්) සොයන්න.", "prefix": "∠ABC =", "suffix": "°", "correctValue": 64, "hint": "💡 ඉඟිය: පරිධියේ කෝණය කේන්ද්‍රික කෝණයෙන් අඩකි.", "explanation": "128° ÷ 2 = <strong>64°</strong>." }]
    }],
    "en": [{
      "yearLabel": "2023", "shortTopic": "Centre & Circumference Angles", "title": "03. Year 2023 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>In a circle with centre O, ∠AOC = 128°.</p>" + OL_SVG_DIAGRAMS.circleAngle,
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. Find ∠ABC in degrees.", "prefix": "∠ABC =", "suffix": "°", "correctValue": 64, "hint": "💡 Hint: Angle at circumference is half the angle at centre.", "explanation": "128° ÷ 2 = <strong>64°</strong>." }]
    }]
  },
  "trigonometry": {
    "si": [{
      "yearLabel": "2022", "shortTopic": "ආරෝහණ කෝණය", "title": "04. වර්ෂ 2022 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>40 m උස කුළුණක මුදුනට ආරෝහණ කෝණය 35° වේ (tan 35° = 0.7002).</p>" + OL_SVG_DIAGRAMS.trigElevation,
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. පාද දුර d (ආසන්න නිඛිලයට, m වලින්) සොයන්න.", "prefix": "d =", "suffix": "m", "correctValue": 57, "hint": "💡 ඉඟිය: tan 35° = 40 / d.", "explanation": "d = 40 ÷ 0.7002 ≈ <strong>57</strong> m." }]
    }],
    "en": [{
      "yearLabel": "2022", "shortTopic": "Angle of Elevation", "title": "04. Year 2022 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Angle of elevation to a 40 m tower is 35° (tan 35° = 0.7002).</p>" + OL_SVG_DIAGRAMS.trigElevation,
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. Find distance d to nearest whole metre.", "prefix": "d =", "suffix": "m", "correctValue": 57, "hint": "💡 Hint: tan 35° = 40 / d.", "explanation": "d = 40 ÷ 0.7002 ≈ <strong>57</strong> m." }]
    }]
  },
  "constructions": {
    "si": [{
      "yearLabel": "2021", "shortTopic": "ලම්බ සමද්විඛණ්ඩකය", "title": "05. වර්ෂ 2021 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>AB = 8 cm රේඛා ඛණ්ඩයේ ලම්බ සමද්විඛණ්ඩකය ඇඳ ඇත.</p>" + OL_SVG_DIAGRAMS.construction,
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. ලම්බ සමද්විඛණ්ඩකය AB හමුවන ලක්ෂ්‍යයේ සිට A දක්වා දුර (cm)?", "prefix": "දුර =", "suffix": "cm", "correctValue": 4, "hint": "💡 ඉඟිය: 8 cm දෙකට බෙදන්න.", "explanation": "8 ÷ 2 = <strong>4</strong> cm." }]
    }],
    "en": [{
      "yearLabel": "2021", "shortTopic": "Perpendicular Bisector", "title": "05. Year 2021 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Perpendicular bisector of AB = 8 cm is constructed.</p>" + OL_SVG_DIAGRAMS.construction,
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. Distance from A to the bisector intersection (cm)?", "prefix": "Distance =", "suffix": "cm", "correctValue": 4, "hint": "💡 Hint: Divide 8 cm by 2.", "explanation": "8 ÷ 2 = <strong>4</strong> cm." }]
    }]
  },
  "percentages": {
    "si": [{
      "yearLabel": "2020", "shortTopic": "වට්ටම් ගණනය", "title": "06. වර්ෂ 2020 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>රු. 2,500 ක් වූ පොතකට 15% ක වට්ටමක් ලබා දේ.</p>",
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. විකුණුම් මිල (රු. වලින්) කොපමණද?", "prefix": "රු.", "suffix": "", "correctValue": 2125, "hint": "💡 ඉඟිය: 2500 න් 15% අඩු කරන්න.", "explanation": "2500 − 375 = <strong>2125</strong>." }]
    }],
    "en": [{
      "yearLabel": "2020", "shortTopic": "Discount Calculation", "title": "06. Year 2020 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>A 15% discount is offered on a Rs. 2,500 book.</p>",
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. What is the selling price in Rupees?", "prefix": "Rs.", "suffix": "", "correctValue": 2125, "hint": "💡 Hint: Subtract 15% of 2500 from 2500.", "explanation": "2500 − 375 = <strong>2125</strong>." }]
    }]
  },
  "graphs": {
    "si": [{
      "yearLabel": "2019", "shortTopic": "වර්ගජ ප්‍රස්තාර මූල", "title": "07. වර්ෂ 2019 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>y = x² − 4x + 3 ප්‍රස්තාරය x-අක්ෂය ඡේදනය කරන ලක්ෂ්‍ය දැක්වේ.</p>" + OL_SVG_DIAGRAMS.graphParabola,
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. විශාල මූලයේ x අගය සොයන්න.", "prefix": "x =", "suffix": "", "correctValue": 3, "hint": "💡 ඉඟිය: (x − 1)(x − 3) = 0.", "explanation": "මූල 1 හා 3 වේ; විශාල මූලය = <strong>3</strong>." }]
    }],
    "en": [{
      "yearLabel": "2019", "shortTopic": "Quadratic Graph Roots", "title": "07. Year 2019 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Graph shows x-intercepts of y = x² − 4x + 3.</p>" + OL_SVG_DIAGRAMS.graphParabola,
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. Find the larger root x.", "prefix": "x =", "suffix": "", "correctValue": 3, "hint": "💡 Hint: (x − 1)(x − 3) = 0.", "explanation": "Roots are 1 and 3; larger root = <strong>3</strong>." }]
    }]
  },
  "frequency_distributions": {
    "si": [{
      "yearLabel": "2018", "shortTopic": "නිවැරදි මධ්‍යන්‍යය", "title": "08. වර්ෂ 2018 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>සිසුන් 20 දෙනෙකුගේ මධ්‍යන්‍ය ලකුණ 65 කි. 50 වෙනුවට 70 ලකුණ එක් කළ යුතුය.</p>",
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. නිවැරදි මධ්‍යන්‍ය ලකුණ සොයන්න.", "prefix": "මධ්‍යන්‍යය =", "suffix": "", "correctValue": 66, "hint": "💡 ඉඟිය: ඓක්‍යයට +20 එකතු කර 20 න් බෙදන්න.", "explanation": "(1300 + 20) ÷ 20 = <strong>66</strong>." }]
    }],
    "en": [{
      "yearLabel": "2018", "shortTopic": "Corrected Mean", "title": "08. Year 2018 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Mean of 20 students is 65. Mark 50 should be 70.</p>",
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. Find the corrected mean.", "prefix": "Mean =", "suffix": "", "correctValue": 66, "hint": "💡 Hint: Add 20 to sum and divide by 20.", "explanation": "(1300 + 20) ÷ 20 = <strong>66</strong>." }]
    }]
  },
  "simultaneous_equations": {
    "si": [{
      "yearLabel": "2017", "shortTopic": "සමගාමී සමීකරණ", "title": "09. වර්ෂ 2017 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>2x + y = 11 සහ 3x − y = 9 සමීකරණ යුගළය සලකන්න.</p>",
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. x හි අගය සොයන්න.", "prefix": "x =", "suffix": "", "correctValue": 4, "hint": "💡 ඉඟිය: සමීකරණ දෙක එකතු කරන්න.", "explanation": "5x = 20 ⇒ x = <strong>4</strong>." }]
    }],
    "en": [{
      "yearLabel": "2017", "shortTopic": "Simultaneous Equations", "title": "09. Year 2017 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Consider 2x + y = 11 and 3x − y = 9.</p>",
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. Find the value of x.", "prefix": "x =", "suffix": "", "correctValue": 4, "hint": "💡 Hint: Add the two equations.", "explanation": "5x = 20 ⇒ x = <strong>4</strong>." }]
    }]
  },
  "simplifications_logs_matrices": {
    "si": [{
      "yearLabel": "2023", "shortTopic": "ලඝුගණක අගය", "title": "10. වර්ෂ 2023 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>log₁₀(1000) හි අගය සොයන්න.</p>",
      "questions": [{ "badge": "i කොටස", "type": "num", "text": "i. log₁₀(1000) සමාන වන්නේ කුමකටද?", "prefix": "අගය =", "suffix": "", "correctValue": 3, "hint": "💡 ඉඟිය: 10³ = 1000.", "explanation": "log₁₀(10³) = <strong>3</strong>." }]
    }],
    "en": [{
      "yearLabel": "2023", "shortTopic": "Logarithm Value", "title": "10. Year 2023 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Find the value of log₁₀(1000).</p>",
      "questions": [{ "badge": "Part (i)", "type": "num", "text": "i. What is log₁₀(1000) equal to?", "prefix": "Value =", "suffix": "", "correctValue": 3, "hint": "💡 Hint: 10³ = 1000.", "explanation": "log₁₀(10³) = <strong>3</strong>." }]
    }]
  },
  "probability_progressions": {
    "si": [{
      "yearLabel": "2025", "shortTopic": "සම්භාවිතා රුක් සටහන", "title": "11. වර්ෂ 2025 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>එක් ඇදීමකදී රතු (R) ලැබීමේ සම්භාවිතාව 2/5 වේ (ප්‍රතිස්ථාපනය සහිතව).</p>" + OL_SVG_DIAGRAMS.treeDiagram,
      "questions": [{ "badge": "i කොටස", "type": "mcq", "text": "i. (R, R) ලැබීමේ සම්භාවිතාව කුමක්ද?", "options": ["4/25", "2/5", "6/25", "4/5"], "correctIdx": 0, "hint": "💡 ඉඟිය: (2/5) × (2/5).", "explanation": "(2/5) × (2/5) = <strong>4/25</strong>." }]
    }],
    "en": [{
      "yearLabel": "2025", "shortTopic": "Probability Tree", "title": "11. Year 2025 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Probability of Red (R) on each draw with replacement is 2/5.</p>" + OL_SVG_DIAGRAMS.treeDiagram,
      "questions": [{ "badge": "Part (i)", "type": "mcq", "text": "i. What is the probability of (R, R)?", "options": ["4/25", "2/5", "6/25", "4/5"], "correctIdx": 0, "hint": "💡 Hint: Multiply (2/5) × (2/5).", "explanation": "(2/5) × (2/5) = <strong>4/25</strong>." }]
    }]
  },
  "transformations_indices": {
    "si": [{
      "yearLabel": "2025", "shortTopic": "ස්ථාන මාරු දෛශිකය", "title": "12. වර්ෂ 2025 — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
      "introHtml": "<p>A(2, −1) ලක්ෂ්‍යය (4, 5) දෛශිකය යටතේ A′ වෙත පරිණාමනය වේ.</p>",
      "questions": [{ "badge": "i කොටස", "type": "mcq", "text": "i. A′ හි ඛණ්ඩාංක මොනවාද?", "options": ["(6, 4)", "(2, 4)", "(6, −6)", "(8, 4)"], "correctIdx": 0, "hint": "💡 ඉඟිය: (2 + 4, −1 + 5).", "explanation": "A′ = (2 + 4, −1 + 5) = <strong>(6, 4)</strong>." }]
    }],
    "en": [{
      "yearLabel": "2025", "shortTopic": "Translation Vector", "title": "12. Year 2025 — G.C.E. (O/L) Mathematics Paper II",
      "introHtml": "<p>Point A(2, −1) maps onto A′ under translation vector (4, 5).</p>",
      "questions": [{ "badge": "Part (i)", "type": "mcq", "text": "i. What are the coordinates of A′?", "options": ["(6, 4)", "(2, 4)", "(6, −6)", "(8, 4)"], "correctIdx": 0, "hint": "💡 Hint: (2 + 4, −1 + 5).", "explanation": "A′ = (2 + 4, −1 + 5) = <strong>(6, 4)</strong>." }]
    }]
  }
};

let olListLang = 'si';

function getOlTopicStarCount(key, maxTotal) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return Math.min(parsed.filter(Boolean).length, maxTotal || 99);
    if (parsed && typeof parsed === 'object') return Math.min(Object.values(parsed).filter(Boolean).length, maxTotal || 99);
  } catch (e) {}
  return 0;
}

function setOlListLang(lang) {
  olListLang = lang;
  renderOlClassifiedList();
}

function renderOlClassifiedList() {
  const titleEl = document.getElementById('selectedCategoryTitle');
  const container = document.getElementById('lessonsContainer');
  if (!titleEl || !container) return;
  const isEn = (olListLang === 'en');
  titleEl.textContent = isEn
    ? '📚 2016 - 2025 Past O/L Mathematics Classified Problems (12 Topics)'
    : '📚 2016 - 2025 පසුගිය සා/පෙළ ගණිතය වර්ගීකරණය කරන ලද ගැටළු (ප්‍රශ්න වර්ග 12)';

  let totalEarned = 0;
  let totalPossible = 0;

  const cardsHtml = OL_CLASSIFIED_TOPICS.map(t => {
    const earned = getOlTopicStarCount(t.storageKey, t.total);
    totalEarned += earned;
    totalPossible += t.total;
    const numLabel = isEn ? `Topic ${String(t.num).padStart(2, '0')}` : `ප්‍රශ්න වර්ගය ${String(t.num).padStart(2, '0')}`;
    const title = isEn ? t.en : t.si;
    const years = isEn ? t.yearsEn : t.yearsSi;
    const btnText = isEn ? 'Practise Questions →' : 'පිළිතුරු සපයන්න →';
    return `
      <div class="ol-topic-card" style="cursor:pointer;" onclick="openOlTopicQuiz('${t.id}')">
        <div class="ol-card-head">
          <div class="ol-topic-icon">${t.icon}</div>
          <div>
            <div class="ol-topic-num">${numLabel}</div>
            <div class="ol-topic-name">${title}</div>
          </div>
        </div>
        <div class="ol-topic-meta">
          <span>${years}</span>
          <span class="ol-star-pill">⭐ ${earned} / ${t.total}</span>
        </div>
        <div class="ol-start-link">${btnText}</div>
      </div>
    `;
  }).join('');

  const progressText = isEn
    ? `⭐ O/L Classified Progress: ${totalEarned} / ${totalPossible} Stars`
    : `⭐ සා/පෙළ වර්ගීකරණය කළ ගැටළු ප්‍රගතිය: තරු ${totalEarned} / ${totalPossible}`;

  container.innerHTML = `
    <div class="ol-toolbar">
      <div class="ol-progress-info">${progressText}</div>
      <div class="ol-lang-switch">
        <button type="button" class="ol-lang-btn ${!isEn ? 'active' : ''}" onclick="setOlListLang('si')">සිංහල</button>
        <button type="button" class="ol-lang-btn ${isEn ? 'active' : ''}" onclick="setOlListLang('en')">English</button>
      </div>
    </div>
    <div class="ol-topics-grid">${cardsHtml}</div>
  `;
}

let olTopicMeta = null;
let olLang = 'si';
let olYearIdx = 0;
let olActiveData = null;
let olQSeconds = [];
let olQSolved = [];
let olQSelectedMcq = [];
let olActiveQIndex = -1;
let olTimerRunning = false;
let olMasterTimer = null;

function formatOlTime(sec, lang) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return lang === 'en' ? `${m}m ${s}s` : `${m} මි. ${s} තත්.`;
}

function loadOlTopicStars() {
  if (!olTopicMeta) return {};
  try {
    const raw = localStorage.getItem(olTopicMeta.storageKey);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}

function saveOlTopicStars(d) {
  if (!olTopicMeta) return;
  try { localStorage.setItem(olTopicMeta.storageKey, JSON.stringify(d)); } catch (e) {}
  updateOlStarHeaderUI();
  if (typeof updateGlobalStarHeader === 'function') updateGlobalStarHeader();
}

function hasOlYearStar(idx) {
  return !!loadOlTopicStars()[idx];
}

function awardOlYearStar(idx) {
  const d = loadOlTopicStars();
  const isNew = !d[idx];
  d[idx] = true;
  saveOlTopicStars(d);
  return isNew;
}

function getOlTopicEarnedCount() {
  if (!olTopicMeta) return 0;
  const d = loadOlTopicStars();
  let c = 0;
  for (let i = 0; i < olTopicMeta.total; i++) if (d[i]) c++;
  return c;
}

function updateOlStarHeaderUI() {
  if (!olTopicMeta) return;
  const count = getOlTopicEarnedCount();
  const total = olTopicMeta.total;
  const isEn = (olLang === 'en');
  const topicName = isEn ? olTopicMeta.en : olTopicMeta.si;
  const lbl = document.getElementById('olStarBarLabel');
  if (lbl) lbl.textContent = isEn ? `⭐ ${topicName} Past Paper Star Level:` : `⭐ ${topicName} විභාග ගැටළු තරු මට්ටම:`;
  let starsHtml = '';
  for (let i = 0; i < total; i++) {
    starsHtml += i < count ? `<span class="star-earned">⭐</span>` : `<span class="star-dim">⭐</span>`;
  }
  const vis = document.getElementById('olStarsVisual');
  if (vis) vis.innerHTML = starsHtml;
  const sum = document.getElementById('olStarSummary');
  if (sum) sum.textContent = isEn ? `Stars Earned: ${count} / ${total}` : `උපයාගත් තරු: ${count} / ${total}`;
}

function stopOlMasterTimer() {
  olTimerRunning = false;
  if (olMasterTimer) { clearInterval(olMasterTimer); olMasterTimer = null; }
}

function startOlMasterTimer() {
  if (olMasterTimer) return;
  olMasterTimer = setInterval(() => {
    if (olTimerRunning && olActiveQIndex !== -1 && !olQSolved[olActiveQIndex]) {
      olQSeconds[olActiveQIndex]++;
      updateOlTimersUI();
    }
  }, 1000);
}

function updateOlTimersUI() {
  let total = 0;
  for (let i = 0; i < olQSeconds.length; i++) {
    total += olQSeconds[i];
    const badge = document.getElementById(`olQTimer-${i}`);
    if (badge) {
      badge.textContent = '⏱️ ' + formatOlTime(olQSeconds[i], olLang);
      badge.classList.remove('running', 'done');
      if (olQSolved[i]) badge.classList.add('done');
      else if (olTimerRunning && i === olActiveQIndex) badge.classList.add('running');
    }
  }
  const disp = document.getElementById('olTotalTimeDisplay');
  if (disp) disp.textContent = formatOlTime(total, olLang);
}

function setOlActiveQuestion(idx) {
  if (olQSolved[idx]) return;
  olActiveQIndex = idx;
  document.querySelectorAll('#olQuestionsContainer .question-card').forEach((card, i) => {
    card.classList.toggle('active-q', i === idx && !olQSolved[i]);
  });
  updateOlTimersUI();
}

function selectOlMcqOption(qIdx, optIdx) {
  if (olQSolved[qIdx]) return;
  const alertEl = document.getElementById('olAlertMsg');
  if (alertEl) alertEl.style.display = 'none';
  setOlActiveQuestion(qIdx);
  olQSelectedMcq[qIdx] = optIdx;
  document.querySelectorAll(`#olMcqGroup-${qIdx} .mcq-opt-btn`).forEach((btn, idx) => {
    btn.classList.remove('opt-wrong');
    btn.classList.toggle('selected', idx === optIdx);
  });
}

function onOlInputTyping(i) {
  const alertEl = document.getElementById('olAlertMsg');
  if (alertEl) alertEl.style.display = 'none';
  setOlActiveQuestion(i);
  const inp = document.getElementById(`olQInput-${i}`);
  if (inp && inp.classList.contains('input-wrong')) inp.classList.remove('input-wrong');
}

function handleOlKey(e, i) {
  if (e.key === 'Enter') {
    e.preventDefault();
    for (let next = i + 1; next < olActiveData.questions.length; next++) {
      if (!olQSolved[next]) {
        const nxtEl = document.getElementById(`olQInput-${next}`);
        if (nxtEl) { nxtEl.focus(); return; }
      }
    }
    checkOlAnswers();
  }
}

function parseOlShortAnswer(rawStr) {
  if (!rawStr) return NaN;
  const cleaned = String(rawStr).replace(/[\s,]/g, '').trim().replace(/\.$/, '');
  if (cleaned === '' || !/^-?\d+(\.\d+)?$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

function buildOlYearCards() {
  const container = document.getElementById('olYearCardsContainer');
  if (!container) return;
  const isEn = (olLang === 'en');
  const problems = (OL_QUIZ_BANKS[olTopicMeta.id] && OL_QUIZ_BANKS[olTopicMeta.id][olLang]) ? OL_QUIZ_BANKS[olTopicMeta.id][olLang] : [];
  if (problems.length === 0) {
    container.innerHTML = `<div class="problem-card"><div class="problem-text">${isEn ? 'Past paper questions for this topic will be added soon.' : 'මෙම ප්‍රශ්න වර්ගයට අදාළ විභාග ගැටළු ඉදිරියේදී එක් කෙරේ.'}</div></div>`;
    return;
  }
  container.innerHTML = problems.map((p, idx) => {
    const earned = hasOlYearStar(idx);
    const activeCls = (idx === olYearIdx) ? 'active' : '';
    const starCls = earned ? 'completed-star' : '';
    const enCls = isEn ? 'en-mode' : '';
    const starBadge = earned
      ? `<span class="card-star-status">${isEn ? '⭐ Star Earned' : '⭐ ලබාගෙන ඇත'}</span>`
      : `<span class="card-star-status pending">${isEn ? '☆ 1 Star' : '☆ තරුවක්'}</span>`;
    return `
      <div class="rb-prob-card ${enCls} ${activeCls} ${starCls}" onclick="selectOlYear(${idx}, false)">
        <div>
          <div class="rb-pcard-top">
            <span class="rb-pcard-badge">${p.yearLabel}</span>
            ${starBadge}
          </div>
          <div class="rb-pcard-title">${p.shortTopic}</div>
        </div>
        <div class="rb-pcard-btn">${isEn ? 'Select Year →' : 'වර්ෂය තෝරන්න →'}</div>
      </div>
    `;
  }).join('');
}

function startOlSession() {
  document.getElementById('olStartGate').style.display = 'none';
  document.getElementById('olActiveWorkspace').style.display = 'block';
  olTimerRunning = true;
  olActiveQIndex = 0;
  startOlMasterTimer();
  updateOlTimersUI();
  const firstInp = document.getElementById('olQInput-0');
  if (firstInp) { setOlActiveQuestion(0); firstInp.focus(); }
  else { setOlActiveQuestion(0); }
}

function renderOlYearUI(autoStart = false) {
  stopOlMasterTimer();
  const isEn = (olLang === 'en');
  buildOlYearCards();
  if (!olActiveData) return;
  const prob = olActiveData;
  const totalQ = prob.questions.length;

  olQSeconds = new Array(totalQ).fill(0);
  olQSolved = new Array(totalQ).fill(false);
  olQSelectedMcq = new Array(totalQ).fill(-1);
  olActiveQIndex = -1;

  document.getElementById('olLangBtnSi').classList.toggle('active', !isEn);
  document.getElementById('olLangBtnEn').classList.toggle('active', isEn);
  document.getElementById('olTopicHeading').textContent = isEn
    ? `${olTopicMeta.icon} ${olTopicMeta.en} — Past O/L Problems`
    : `${olTopicMeta.icon} ${olTopicMeta.si} — පසුගිය සා/පෙළ විභාග ගැටළු`;

  updateOlStarHeaderUI();

  const alreadyEarned = hasOlYearStar(olYearIdx);
  document.getElementById('olGateTitle').textContent = isEn
    ? `📘 Year ${prob.yearLabel}: ${prob.shortTopic} ${alreadyEarned ? '(⭐ Star Earned)' : ''}`
    : `📘 වර්ෂ ${prob.yearLabel}: ${prob.shortTopic} ${alreadyEarned ? '(⭐ තරුව ලබාගෙන ඇත)' : ''}`;
  document.getElementById('olGateDesc').innerHTML = isEn
    ? 'Click <strong>"Start Answering"</strong> below to reveal the full past paper problem and questions.'
    : 'පහත <strong>"පිළිතුරු සැපයීම අරඹන්න"</strong> බොත්තම මත click කළ සැණින් ගැටළුව සහ ප්‍රශ්න ප්‍රදර්ශනය වේ.';
  document.getElementById('olBeginBtn').textContent = isEn
    ? `▶️ Start Answering (${prob.yearLabel})`
    : `▶️ පිළිතුරු සැපයීම අරඹන්න (${prob.yearLabel})`;

  document.getElementById('olStartGate').style.display = 'block';
  document.getElementById('olActiveWorkspace').style.display = 'none';

  document.getElementById('olLiveScoreDisplay').textContent = `0 / ${totalQ}`;
  document.getElementById('olActiveYearPill').textContent = isEn ? `Year ${prob.yearLabel}` : `වර්ෂය ${prob.yearLabel}`;
  document.getElementById('olProblemTitle').innerHTML = `<span>${prob.title}</span> <span class="year-pill">${isEn ? 'Year' : 'වර්ෂ'} ${prob.yearLabel}</span>`;
  document.getElementById('olProblemBody').innerHTML = prob.introHtml;
  document.getElementById('olInstructionNote').innerHTML = isEn
    ? '✍️ Instructions: Answer all parts correctly to earn the ⭐ Star for this year.'
    : '✍️ උපදෙස්: සියලුම උප කොටස් සඳහා නිවැරදි පිළිතුරු ලබා දී මෙම වර්ෂයට අදාළ ⭐ තරුව දිනාගන්න.';

  document.getElementById('olScoreCard').classList.remove('show');
  document.getElementById('olAlertMsg').style.display = 'none';

  const submitBtn = document.getElementById('olSubmitBtn');
  submitBtn.disabled = false;
  submitBtn.style.opacity = '1';
  submitBtn.style.cursor = 'pointer';

  document.getElementById('olQuestionsContainer').innerHTML = prob.questions.map((q, i) => {
    let midHtml = q.midContext ? `<div class="mid-context-note">${q.midContext}</div>` : '';
    let inputHtml = '';
    if (q.type === 'mcq') {
      inputHtml = `<div class="mcq-options-grid" id="olMcqGroup-${i}">
        ${q.options.map((opt, oIdx) => `<button type="button" class="mcq-opt-btn" id="olOpt-${i}-${oIdx}" onclick="selectOlMcqOption(${i}, ${oIdx})">${opt}</button>`).join('')}
      </div>`;
    } else {
      inputHtml = `<div class="short-answer-group">
        ${q.prefix ? `<span class="currency-prefix">${q.prefix}</span>` : ''}
        <input type="text" class="short-answer-input" id="olQInput-${i}" placeholder="${isEn ? 'Type value' : 'අගය ටයිප් කරන්න'}" onfocus="setOlActiveQuestion(${i})" oninput="onOlInputTyping(${i})" onkeydown="handleOlKey(event, ${i})" autocomplete="off">
        ${q.suffix ? `<span class="unit-suffix">${q.suffix}</span>` : ''}
      </div>`;
    }
    return `
      ${midHtml}
      <div class="question-card" id="olQCard-${i}">
        <div class="q-header-row">
          <div style="flex:1;">
            <span class="q-exercise-badge">${prob.yearLabel} — ${q.badge}</span>
            <div class="question-text">${q.text}</div>
          </div>
          <div class="q-timer-badge" id="olQTimer-${i}">⏱️ ${formatOlTime(0, olLang)}</div>
        </div>
        ${inputHtml}
        <div class="explanation-box" id="olExp-${i}"></div>
      </div>
    `;
  }).join('');

  updateOlTimersUI();
  if (autoStart) startOlSession();
}

function openOlTopicQuiz(topicId) {
  const meta = OL_CLASSIFIED_TOPICS.find(t => t.id === topicId);
  if (!meta) return;
  if (typeof stopMasterTimer === 'function') stopMasterTimer();
  if (typeof stopGqMasterTimer === 'function') stopGqMasterTimer();
  stopOlMasterTimer();
  olTopicMeta = meta;
  olLang = olListLang || 'si';
  olYearIdx = 0;
  const bankArr = (OL_QUIZ_BANKS[topicId] && OL_QUIZ_BANKS[topicId][olLang]) ? OL_QUIZ_BANKS[topicId][olLang] : [];
  olActiveData = bankArr[0] || null;

  ['mainHubView', 'lessonsListView', 'reducingBalanceView', 'generalQuizView'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  const olView = document.getElementById('olQuizView');
  if (olView) olView.style.display = 'block';

  const hHub = document.getElementById('headerBackToHubBtn');
  const hLes = document.getElementById('headerBackToLessonsBtn');
  const hOl = document.getElementById('headerBackToOlListBtn');
  if (hHub) hHub.style.display = 'inline-block';
  if (hLes) hLes.style.display = 'none';
  if (hOl) hOl.style.display = 'inline-block';

  renderOlYearUI(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectOlYear(idx, autoStart = false) {
  olYearIdx = idx;
  const bankArr = (OL_QUIZ_BANKS[olTopicMeta.id] && OL_QUIZ_BANKS[olTopicMeta.id][olLang]) ? OL_QUIZ_BANKS[olTopicMeta.id][olLang] : [];
  olActiveData = bankArr[idx] || null;
  renderOlYearUI(autoStart);
}

function switchOlTopicMedium(lang) {
  if (olLang === lang) return;
  olLang = lang;
  olListLang = lang;
  selectOlYear(olYearIdx, false);
}

function goToNextOlYear() {
  const bankArr = (OL_QUIZ_BANKS[olTopicMeta.id] && OL_QUIZ_BANKS[olTopicMeta.id][olLang]) ? OL_QUIZ_BANKS[olTopicMeta.id][olLang] : [];
  if (bankArr.length === 0) return;
  selectOlYear((olYearIdx + 1) % bankArr.length, false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetOlCurrentAnswers() {
  renderOlYearUI(true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function checkOlAnswers() {
  const isEn = (olLang === 'en');
  const prob = olActiveData;
  if (!prob) return;
  const totalQ = prob.questions.length;
  const problems = OL_QUIZ_BANKS[olTopicMeta.id][olLang];
  const tol = olTopicMeta.tol || 0.05;

  for (let i = 0; i < totalQ; i++) {
    if (olQSolved[i]) continue;
    const q = prob.questions[i];
    if (q.type === 'mcq' && olQSelectedMcq[i] === -1) {
      const alertBox = document.getElementById('olAlertMsg');
      alertBox.textContent = isEn ? `Please select an option for (${q.badge})!` : `කරුණාකර (${q.badge}) සඳහා පිළිතුරක් තෝරන්න!`;
      alertBox.style.display = 'block';
      return;
    } else if (q.type !== 'mcq') {
      const inp = document.getElementById(`olQInput-${i}`);
      if (inp && inp.value.trim() === '') {
        const alertBox = document.getElementById('olAlertMsg');
        alertBox.textContent = isEn ? `Please enter your answer for (${q.badge})!` : `කරුණාකර (${q.badge}) සඳහා පිළිතුර ඇතුළත් කරන්න!`;
        alertBox.style.display = 'block';
        inp.focus();
        return;
      }
    }
  }

  let score = 0;
  prob.questions.forEach((q, i) => {
    const expBox = document.getElementById(`olExp-${i}`);
    const card = document.getElementById(`olQCard-${i}`);
    if (olQSolved[i]) { score++; return; }

    if (q.type === 'mcq') {
      const chosen = olQSelectedMcq[i];
      const opts = document.querySelectorAll(`#olMcqGroup-${i} .mcq-opt-btn`);
      if (chosen === q.correctIdx) {
        score++;
        olQSolved[i] = true;
        card.classList.remove('active-q');
        opts.forEach((btn, idx) => {
          btn.disabled = true;
          btn.classList.remove('selected', 'opt-wrong');
          if (idx === q.correctIdx) btn.classList.add('opt-correct');
        });
        expBox.className = 'explanation-box show is-correct';
        expBox.innerHTML = `<div class="status-badge correct">${isEn ? '✔ Correct!' : '✔ නිවැරදියි!'} (${formatOlTime(olQSeconds[i], olLang)})</div><div>${q.explanation}</div>`;
      } else {
        opts.forEach((btn, idx) => { if (idx === chosen) btn.classList.add('opt-wrong'); });
        expBox.className = 'explanation-box show is-hint';
        expBox.innerHTML = `<div class="status-badge wrong">${isEn ? '✘ Incorrect' : '✘ වැරදියි'}</div><span class="hint-title">${q.hint}</span>`;
      }
    } else {
      const inp = document.getElementById(`olQInput-${i}`);
      const userVal = parseOlShortAnswer(inp.value);
      if (!isNaN(userVal) && Math.abs(userVal - q.correctValue) < tol) {
        score++;
        olQSolved[i] = true;
        inp.disabled = true;
        inp.classList.remove('input-wrong');
        inp.classList.add('input-correct');
        card.classList.remove('active-q');
        expBox.className = 'explanation-box show is-correct';
        expBox.innerHTML = `<div class="status-badge correct">${isEn ? '✔ Correct!' : '✔ නිවැරදියි!'} (${formatOlTime(olQSeconds[i], olLang)})</div><div>${q.explanation}</div>`;
      } else {
        inp.classList.remove('input-correct');
        inp.classList.add('input-wrong');
        expBox.className = 'explanation-box show is-hint';
        expBox.innerHTML = `<div class="status-badge wrong">${isEn ? '✘ Incorrect' : '✘ වැරදියි'}</div><span class="hint-title">${q.hint}</span>`;
      }
    }
  });

  document.getElementById('olLiveScoreDisplay').textContent = `${score} / ${totalQ}`;
  const submitBtn = document.getElementById('olSubmitBtn');
  const scoreCard = document.getElementById('olScoreCard');

  if (score === totalQ) {
    stopOlMasterTimer();
    olActiveQIndex = -1;
    updateOlTimersUI();
    awardOlYearStar(olYearIdx);
    buildOlYearCards();
    document.getElementById('olScoreTitle').textContent = isEn ? `🎉 ${prob.yearLabel} Completed!` : `🎉 ${prob.yearLabel} සම්පූර්ණයි!`;
    document.getElementById('olScoreValue').textContent = `${score} / ${totalQ}`;
    scoreCard.classList.add('show');
    submitBtn.disabled = true;
  }
  updateOlTimersUI();
}
/* =====================================================================
   2016 - 2025 පසුගිය සා/පෙළ ගණිතය වර්ගීකරණය කරන ලද ගැටළු
   ගොනු නාමය: g11-ol-classified.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const OL_CLASSIFIED_TOPICS = [
    {"id": "sets", "num": 1, "icon": "⭕", "si": "කුලක", "en": "Sets", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_kulaka_2016_2025_stars_v1", "total": 10, "tol": 0.001},
    {"id": "mensuration", "num": 2, "icon": "📐", "si": "මිණිතය", "en": "Mensuration", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_minithaya_2016_2025_stars_v1", "total": 10, "tol": 0.05},
    {"id": "geometry", "num": 3, "icon": "📏", "si": "ජ්‍යාමිතිය", "en": "Geometry", "yearsSi": "2016 - 2025 (වර්ෂ 10 / ගැටළු 20)", "yearsEn": "2016 - 2025 (10 Years / 20 Problems)", "storageKey": "ganithagedara_ol_jyamithiya_2016_2025_stars_v1", "total": 10, "tol": 0.05},
    {"id": "trigonometry", "num": 4, "icon": "📐", "si": "ත්‍රිකෝණමිතිය", "en": "Trigonometry", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_trikonamithiya_2016_2025_stars_v1", "total": 10, "tol": 0.3},
    {"id": "constructions", "num": 5, "icon": "🧭", "si": "නිර්මාණ", "en": "Geometric Constructions", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_nirmana_2016_2025_stars_v1", "total": 10, "tol": 0.05},
    {"id": "percentages", "num": 6, "icon": "💹", "si": "ප්‍රතිශත", "en": "Percentages", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_prathishatha_2016_2025_stars_v1", "total": 10, "tol": 0.05},
    {"id": "graphs", "num": 7, "icon": "📈", "si": "ප්‍රස්තාර", "en": "Graphs", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_prasthara_2016_2025_stars_v1", "total": 10, "tol": 0.15},
    {"id": "frequency_distributions", "num": 8, "icon": "📊", "si": "සංඛ්‍යාත ව්‍යාප්ති", "en": "Frequency Distributions", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_sankhyatha_2016_2025_stars_v1", "total": 10, "tol": 0.05},
    {"id": "simultaneous_equations", "num": 9, "icon": "⚖️", "si": "සමගාමී සමීකරණ", "en": "Simultaneous Equations", "yearsSi": "2016 - 2025 (ගැටළු 10)", "yearsEn": "2016 - 2025 (10 Problems)", "storageKey": "ganithagedara_ol_samagami_2016_2025_stars_v1", "total": 10, "tol": 0.05},
    {"id": "simplifications_logs_matrices", "num": 10, "icon": "🧮", "si": "සුළු කිරීම්, ලඝුගණක හා න්‍යාස", "en": "Simplifications, Logarithms & Matrices", "yearsSi": "2017 - 2023 (වර්ෂ 5 / ගැටළු 6)", "yearsEn": "2017 - 2023 (5 Years / 6 Problems)", "storageKey": "ganithagedara_ol_sulukirim_2017_2023_stars_v1", "total": 5, "tol": 0.05}
];

const OL_QUIZ_BANKS = {
    "sets": {
        "si": [
            {
                "yearLabel": "2016 (නව)",
                "shortTopic": "ටෙස්ට් හා එක් දින ක්‍රිකට් තරග",
                "title": "01. වර්ෂ 2016 (නව) — අ.පො.ස. (සා.පෙළ) ගණිතය II පත්‍රය",
                "introHtml": "<p>01. ටෙස්ට් හා එක් දින ක්‍රිකට් තරගවල ජනප්‍රියත්වය මැනීමේ සමීක්ෂණයක දී පුද්ගලයින් 50 දෙනකු ලබා දුන් තොරතුරුවලින් පහත දැක්වෙන දෑ අනාවරණය විය.</p><ul class=\"problem-bullets\"><li>15 දෙනකු ටෙස්ට් තරග නරඹා තිබුණි.</li><li>13 දෙනකු ටෙස්ට් හා එක් දින යන දෙයාකාරයේ ම තරග නරඹා තිබුණි.</li><li>5 දෙනකු මෙම ආකාර දෙකෙන් එක් ආකාරයකවත් තරග නරඹා නොතිබුණි.</li></ul>",
                "questions": [
                    {"badge": "i කොටස", "type": "mcq", "text": "i. එක් එක් පෙදෙසට අයත් අවයව ගණන නිවැරදිව දැක්වෙන පිළිතුර තෝරන්න.", "options": ["ටෙස්ට් පමණක් = 2, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 30, පිටත = 5", "ටෙස්ට් පමණක් = 15, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 17, පිටත = 5", "ටෙස්ට් පමණක් = 2, ටෙස්ට් හා එක් දින = 13, එක් දින පමණක් = 35, පිටත = 0", "ටෙස්ට් පමණක් = 13, ටෙස්ට් හා එක් දින = 2, එක් දින පමණක් = 30, පිටත = 5"], "correctIdx": 0, "hint": "💡 ඉඟිය: ටෙස්ට් පමණක් = 15 − 13 = 2. මුළු පුද්ගලයින් 50 න් (2 + 13 + 5) අඩු කර එක් දින පමණක් සොයන්න.", "explanation": "ටෙස්ට් පමණක් = 15 − 13 = 2; ඡේදනය = 13; පිටත = 5; එක් දින පමණක් = 50 − (2 + 13 + 5) = <strong>30</strong>."},
                    {"badge": "ii කොටස", "type": "num", "text": "ii. එක් දින තරග නරඹා තිබූ පිරිස කොපමණ වී ද?", "prefix": "පිරිස =", "suffix": "දෙනෙකි", "correctValue": 43, "hint": "💡 ඉඟිය: එක් දින පමණක් නරඹන (30) හා දෙවර්ගයම නරඹන (13) එකතු කරන්න.", "explanation": "13 + 30 = <strong>43</strong>"},
                    {"badge": "iii කොටස", "midContext": "මෙම 50 දෙනාගෙන් 33 දෙනකු පිරිමින් වන අතර ඔවුන් සියලු දෙනා ම එක් දින තරග නරඹා තිබුණි. තව ද පිරිමින් 9 දෙනකු ටෙස්ට් තරග ද නරඹා තිබුණි.", "type": "mcq", "text": "iii. “පිරිමි” දැක්වෙන උපකුලකය ඇතුළත් කළ විට එක් එක් පෙදෙසට අයත් අවයව ගණන කුමක් ද?", "options": ["පිරිමි කුලකය 'එක් දින' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 9, එක් දින පමණක් පිරිමි = 24, ටෙස්ට් හා එක් දින ගැහැනු = 4, එක් දින පමණක් ගැහැනු = 6)", "පිරිමි කුලකය 'ටෙස්ට්' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 9, ටෙස්ට් පමණක් = 2, එක් දින පමණක් = 30)", "පිරිමි කුලකය 'එක් දින' තුළ ඇත: (ටෙස්ට් හා පිරිමි = 13, එක් දින පමණක් පිරිමි = 20, ගැහැනු = 10)", "පිරිමි කුලකය 'එක් දින' ට පිටතින් ඇත: (පිරිමි = 33, ගැහැනු = 17)"], "correctIdx": 0, "hint": "💡 ඉඟිය: සියලු පිරිමින් එක් දින නරඹා ඇති බැවින් 'පිරිමි' යනු 'එක් දින' හි උපකුලකයකි.", "explanation": "'පිරිමි' ⊂ 'එක් දින' වේ. ටෙස්ට් හා පිරිමි = 9; ටෙස්ට් හා එක් දින ගැහැනු = 4; එක් දින පමණක් පිරිමි = 24; එක් දින පමණක් ගැහැනු = 6."},
                    {"badge": "iv කොටස", "type": "num", "text": "iv. එක් දින තරග නරඹා තිබූ ගැහැනු කොපමණ වී ද?", "prefix": "ගැහැනු =", "suffix": "දෙනෙකි", "correctValue": 10, "hint": "💡 ඉඟිය: එක් දින නරඹා තිබූ මුළු පිරිස 43 න් පිරිමින් 33 අඩු කරන්න.", "explanation": "43 − 33 = <strong>10</strong>"}
                ]
            }
        ],
        "en": [
            {
                "yearLabel": "2016 (New)",
                "shortTopic": "Test & One-day Cricket Matches",
                "title": "01. Year 2016 (New) — G.C.E. (O/L) Mathematics Paper II",
                "introHtml": "<p>01. In a survey conducted to measure the popularity of Test and One-day cricket matches, the information given by 50 people revealed the following.</p><ul class=\"problem-bullets\"><li>15 people had watched Test matches.</li><li>13 people had watched both Test and One-day matches.</li><li>5 people had not watched either of these two types of matches.</li></ul>",
                "questions": [
                    {"badge": "Part (i)", "type": "mcq", "text": "i. Select the option showing the correct number of elements belonging to each region.", "options": ["Test only = 2, Test & One-day = 13, One-day only = 30, Outside = 5", "Test only = 15, Test & One-day = 13, One-day only = 17, Outside = 5", "Test only = 2, Test & One-day = 13, One-day only = 35, Outside = 0", "Test only = 13, Test & One-day = 2, One-day only = 30, Outside = 5"], "correctIdx": 0, "hint": "💡 Hint: Test only = 15 − 13 = 2. Subtract (2 + 13 + 5) from 50.", "explanation": "Test only = 2; Intersection = 13; Outside = 5; One-day only = <strong>30</strong>."},
                    {"badge": "Part (ii)", "type": "num", "text": "ii. How many people had watched One-day matches?", "prefix": "People =", "suffix": "", "correctValue": 43, "hint": "💡 Hint: Add One-day only (30) and both (13).", "explanation": "13 + 30 = <strong>43</strong>"},
                    {"badge": "Part (iii)", "midContext": "Of these 50 people, 33 were males and all of them had watched One-day matches. Furthermore, 9 males had also watched Test matches.", "type": "mcq", "text": "iii. When the subset representing 'Males' is included, what are the counts for each region?", "options": ["'Males' is inside 'One-day': (Test & Males = 9, One-day only Males = 24, Test & One-day Females = 4, One-day only Females = 6)", "'Males' is inside 'Test': (Test & Males = 9, Test only = 2, One-day only = 30)", "'Males' is inside 'One-day': (Test & Males = 13, One-day only Males = 20, Females = 10)", "'Males' is outside 'One-day': (Males = 33, Females = 17)"], "correctIdx": 0, "hint": "💡 Hint: Since all males watched One-day matches, 'Males' is a subset of 'One-day'.", "explanation": "'Males' ⊂ 'One-day'. Test & Males = 9; Test & One-day Females = 4; One-day only Males = 24; One-day only Females = 6."},
                    {"badge": "Part (iv)", "type": "num", "text": "iv. How many females had watched One-day matches?", "prefix": "Females =", "suffix": "", "correctValue": 10, "hint": "💡 Hint: Subtract 33 males from 43.", "explanation": "43 − 33 = <strong>10</strong>"}
                ]
            }
        ]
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
    const isEn = (olListLang === 'en');
    titleEl.textContent = isEn
        ? '📚 2016 - 2025 Past O/L Mathematics Classified Problems (Self-Revision)'
        : '📚 2016 - 2025 පසුගිය සා/පෙළ ගණිතය වර්ගීකරණය කරන ලද ගැටළු (ස්වයං පුනරීක්ෂණය)';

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
    updateGlobalStarHeader();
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
    document.getElementById('olStarBarLabel').textContent = isEn
        ? `⭐ ${topicName} Past Paper Star Level:`
        : `⭐ ${topicName} විභාග ගැටළු තරු මට්ටම:`;
    let starsHtml = '';
    for (let i = 0; i < total; i++) {
        starsHtml += i < count ? `<span class="star-earned">⭐</span>` : `<span class="star-dim">⭐</span>`;
    }
    document.getElementById('olStarsVisual').innerHTML = starsHtml;
    document.getElementById('olStarSummary').textContent = isEn
        ? `Stars Earned: ${count} / ${total}`
        : `උපයාගත් තරු: ${count} / ${total}`;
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
            badge.textContent = '⏱️ ' + formatTime(olQSeconds[i], olLang);
            badge.classList.remove('running', 'done');
            if (olQSolved[i]) badge.classList.add('done');
            else if (olTimerRunning && i === olActiveQIndex) badge.classList.add('running');
        }
    }
    const disp = document.getElementById('olTotalTimeDisplay');
    if (disp) disp.textContent = formatTime(total, olLang);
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
    document.getElementById('olAlertMsg').style.display = 'none';
    setOlActiveQuestion(qIdx);
    olQSelectedMcq[qIdx] = optIdx;
    document.querySelectorAll(`#olMcqGroup-${qIdx} .mcq-opt-btn`).forEach((btn, idx) => {
        btn.classList.remove('opt-wrong');
        btn.classList.toggle('selected', idx === optIdx);
    });
}

function onOlInputTyping(i) {
    document.getElementById('olAlertMsg').style.display = 'none';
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
    let cleaned = String(rawStr).replace(/[\s,]/g, '').trim().replace(/\.$/, '');
    if (cleaned === '' || !/^-?\d+(\.\d+)?$/.test(cleaned)) return NaN;
    return Number(cleaned);
}

function buildOlYearCards() {
    const container = document.getElementById('olYearCardsContainer');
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
    document.getElementById('olBackBtnTop').textContent = isEn ? '🎯 All O/L Topics' : '🎯 ප්‍රශ්න වර්ග ලැයිස්තුවට';
    document.getElementById('olScoreBackBtn').textContent = isEn ? '🎯 All O/L Topics' : '🎯 ප්‍රශ්න වර්ග ලැයිස්තුවට';

    updateOlStarHeaderUI();

    const alreadyEarned = hasOlYearStar(olYearIdx);
    document.getElementById('olGateTitle').textContent = isEn
        ? `📘 Year ${prob.yearLabel}: ${prob.shortTopic} ${alreadyEarned ? '(⭐ Star Earned)' : ''}`
        : `📘 වර්ෂ ${prob.yearLabel}: ${prob.shortTopic} ${alreadyEarned ? '(⭐ තරුව ලබාගෙන ඇත)' : ''}`;
    document.getElementById('olGateDesc').innerHTML = isEn
        ? 'Click <strong>"Start Answering"</strong> below to reveal the full past paper problem and questions for the selected year. Your timer starts immediately!'
        : 'පහත <strong>"පිළිතුරු සැපයීම අරඹන්න"</strong> බොත්තම මත click කළ සැණින් අදාළ වර්ෂයේ සම්පූර්ණ විභාග ගැටළුව සහ ප්‍රශ්න ප්‍රදර්ශනය වන අතර එම මොහොතේ සිට ම ඔබට ගත වන කාලය ගණනය වීම ආරම්භ වේ.';
    document.getElementById('olBeginBtn').textContent = isEn
        ? `▶️ Start Answering (${prob.yearLabel})`
        : `▶️ පිළිතුරු සැපයීම අරඹන්න (${prob.yearLabel})`;

    document.getElementById('olStartGate').style.display = 'block';
    document.getElementById('olActiveWorkspace').style.display = 'none';

    document.getElementById('olLblTotalTime').textContent = isEn ? '⏱️ Total Time:' : '⏱️ මුළු ගත වූ කාලය:';
    document.getElementById('olLblScore').textContent = isEn ? '🎯 Score:' : '🎯 ලකුණු:';
    document.getElementById('olLiveScoreDisplay').textContent = `0 / ${totalQ}`;
    document.getElementById('olActiveYearPill').textContent = isEn ? `Year ${prob.yearLabel}` : `වර්ෂය ${prob.yearLabel}`;
    document.getElementById('olProblemTitle').innerHTML = `<span>${prob.title}</span> <span class="year-pill">${isEn ? 'Year' : 'වර්ෂ'} ${prob.yearLabel}</span>`;
    document.getElementById('olProblemBody').innerHTML = prob.introHtml;
    document.getElementById('olInstructionNote').innerHTML = isEn
        ? '✍️ Instructions: Timer is running! Answer all parts correctly to earn the ⭐ Star for this year.'
        : '✍️ උපදෙස්: ගැටළුව දිස් වූ මොහොතේ සිට කාලය ගණනය වේ! සියලුම උප කොටස් සඳහා නිවැරදි පිළිතුරු ලබා දී මෙම වර්ෂයට අදාළ ⭐ තරුව දිනාගන්න.';

    document.getElementById('olScoreCard').classList.remove('show');
    document.getElementById('olAlertMsg').style.display = 'none';
    document.getElementById('olPracticeAgainBtn').textContent = isEn ? '🔄 Practise Again' : '🔄 නැවත පුහුණු වන්න';

    const submitBtn = document.getElementById('olSubmitBtn');
    submitBtn.textContent = isEn ? '✅ Check Answers' : '✅ පිළිතුරු පරීක්ෂා කරන්න';
    submitBtn.className = 'act-btn btn-submit';
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
    submitBtn.style.cursor = 'pointer';
    document.getElementById('olResetBtn').textContent = isEn ? '🔄 Clear Answers' : '🔄 පිළිතුරු මකන්න';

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
                    <div class="q-timer-badge" id="olQTimer-${i}">⏱️ ${formatTime(0, olLang)}</div>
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
    stopMasterTimer();
    stopGqMasterTimer();
    stopOlMasterTimer();
    olTopicMeta = meta;
    olLang = olListLang || 'si';
    olYearIdx = 0;
    const bankArr = (OL_QUIZ_BANKS[topicId] && OL_QUIZ_BANKS[topicId][olLang]) ? OL_QUIZ_BANKS[topicId][olLang] : [];
    olActiveData = bankArr[0] || null;

    document.getElementById('mainHubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('reducingBalanceView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('olQuizView').style.display = 'block';

    document.getElementById('headerBackToHubBtn').style.display = 'inline-block';
    document.getElementById('headerBackToLessonsBtn').style.display = 'none';
    document.getElementById('headerBackToOlListBtn').style.display = 'inline-block';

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
    const nextIdx = (olYearIdx + 1) % bankArr.length;
    selectOlYear(nextIdx, false);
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
            alertBox.textContent = isEn
                ? `Please select an option for (${q.badge}) before checking!`
                : `කරුණාකර පිළිතුරු පරීක්ෂා කිරීමට පෙර (${q.badge}) සඳහා පිළිතුරක් තෝරන්න!`;
            alertBox.style.display = 'block';
            alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        } else if (q.type !== 'mcq') {
            const inp = document.getElementById(`olQInput-${i}`);
            if (inp.value.trim() === '') {
                const alertBox = document.getElementById('olAlertMsg');
                alertBox.textContent = isEn
                    ? `Please enter your answer for (${q.badge}) before checking!`
                    : `කරුණාකර පිළිතුරු පරීක්ෂා කිරීමට පෙර (${q.badge}) සඳහා පිළිතුර ඇතුළත් කරන්න!`;
                alertBox.style.display = 'block';
                alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
                inp.focus();
                return;
            }
        }
    }

    let score = 0, firstWrongIdx = -1;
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
                expBox.innerHTML = `<div class="status-badge correct">${isEn ? '✔ Correct!' : '✔ නිවැරදියි!'} (${formatTime(olQSeconds[i], olLang)})</div><div>${q.explanation}</div>`;
            } else {
                if (firstWrongIdx === -1) firstWrongIdx = i;
                opts.forEach((btn, idx) => { if (idx === chosen) btn.classList.add('opt-wrong'); });
                expBox.className = 'explanation-box show is-hint';
                expBox.innerHTML = `<div class="status-badge wrong">${isEn ? '✘ Incorrect — Try another option!' : '✘ වැරදියි — පහත උපදෙස් අනුව නිවැරදි පිළිතුර තෝරන්න!'}</div><span class="hint-title">${q.hint}</span>`;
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
                expBox.innerHTML = `<div class="status-badge correct">${isEn ? '✔ Correct!' : '✔ නිවැරදියි!'} (${formatTime(olQSeconds[i], olLang)})</div><div>${q.explanation}</div>`;
            } else {
                if (firstWrongIdx === -1) firstWrongIdx = i;
                inp.classList.remove('input-correct');
                inp.classList.add('input-wrong');
                expBox.className = 'explanation-box show is-hint';
                expBox.innerHTML = `<div class="status-badge wrong">${isEn ? '✘ Incorrect — Try correcting this step!' : '✘ වැරදියි — පහත උපදෙස් අනුව නිවැරදි කරන්න!'}</div><span class="hint-title">${q.hint}</span>`;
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

        const isNewStar = awardOlYearStar(olYearIdx);
        updateOlStarHeaderUI();
        buildOlYearCards();

        const earnedStars = getOlTopicEarnedCount();
        const totalYears = olTopicMeta.total;
        const totalTimeStr = document.getElementById('olTotalTimeDisplay').textContent;
        const rewardBadge = document.getElementById('olRewardBadge');

        rewardBadge.textContent = isNewStar
            ? (isEn ? `🌟 New Star Earned for ${prob.yearLabel}! (${earnedStars} / ${totalYears} Stars)` : `🌟 සුබ පැතුම්! ${prob.yearLabel} සඳහා නව තරුවක් හිමි විය! (${earnedStars} / ${totalYears} තරු)`)
            : (isEn ? `⭐ Star Level Maintained for ${prob.yearLabel}! (${earnedStars} / ${totalYears} Stars)` : `⭐ ${prob.yearLabel} තරු මට්ටම තහවුරු කර ගන්නා ලදී! (${earnedStars} / ${totalYears} තරු)`);

        document.getElementById('olScoreTitle').textContent = isEn
            ? `🎉 Congratulations! ${prob.yearLabel} Past Paper Completed`
            : `🎉 විශිෂ්ටයි! ${prob.yearLabel} විභාග ගැටළුව සම්පූර්ණයි`;
        document.getElementById('olScoreValue').textContent = `${score} / ${totalQ}`;
        document.getElementById('olScoreMessage').textContent = isEn
            ? `Total time taken: ${totalTimeStr}. Use the buttons below to practise again or move to the next year!`
            : `මුළු ගත වූ කාලය: ${totalTimeStr}. නැවත පුහුණු වීමට හෝ ඊළඟ වර්ෂයේ ගැටළුවට යාමට පහත බොත්තම් භාවිත කරන්න!`;

        const nextBtn = document.getElementById('olNextYearBtn');
        if (olYearIdx < problems.length - 1) {
            nextBtn.textContent = isEn
                ? `➡️ Go to ${problems[olYearIdx + 1].yearLabel}`
                : `➡️ ${problems[olYearIdx + 1].yearLabel} වර්ෂයට යන්න`;
        } else {
            nextBtn.textContent = isEn
                ? `🔄 Restart from ${problems[0].yearLabel}`
                : `🔄 ${problems[0].yearLabel} වර්ෂයේ සිට නැවත පුහුණු වන්න`;
        }

        scoreCard.classList.add('show');
        scoreCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        submitBtn.textContent = isEn ? '🏆 Completed!' : '🏆 සම්පූර්ණයි!';
        submitBtn.className = 'act-btn btn-submit';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.65';
        submitBtn.style.cursor = 'not-allowed';
    } else {
        submitBtn.textContent = isEn ? '🔄 Re-check Corrected Answers' : '🔄 නිවැරදි කළ පිළිතුරු නැවත පරීක්ෂා කරන්න';
        submitBtn.className = 'act-btn btn-recheck';
        if (firstWrongIdx !== -1) {
            setOlActiveQuestion(firstWrongIdx);
            const w = document.getElementById(`olQInput-${firstWrongIdx}`);
            if (w) { w.focus(); w.select(); }
        }
    }
    updateOlTimersUI();
}

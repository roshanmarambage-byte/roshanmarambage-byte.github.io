/* =====================================================================
   11 ශ්‍රේණිය — පාඩම් 25 හි දත්ත සහ සැකසුම්
   ගොනු නාමය: g11-lessons-data.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const STARS_STORAGE_KEY = 'gg_g11_stars_v1';
const COMMENTS_DEMO_KEY = 'gg_g11_comments_v1';
const COMMENT_IDENTITY_KEY = 'gg_comment_user_v1';
const PASSING_SCORE_FOR_STAR = 7;

const GRADE_11_LESSONS = [
    // 1 වන වාරය (පාඩම් 01 - 08)
    { key: 'g11_l01', num: '01', term: 1, si: 'තාත්වික සංඛ්‍යා', en: 'Real Numbers', gformUrl: 'https://forms.gle/S3ggsCeU1nMUaiFS9' },
    { key: 'g11_l02', num: '02', term: 1, si: 'දර්ශක හා ලඝු ගණක I', en: 'Indices and Logarithms I', gformUrl: '' },
    { key: 'g11_l03', num: '03', term: 1, si: 'දර්ශක හා ලඝු ගණක II', en: 'Indices and Logarithms II', gformUrl: '' },
    { key: 'g11_l04', num: '04', term: 1, si: 'ඝන වස්තුවල පෘෂ්ඨ වර්ගඵලය', en: 'Surface Area of Solids', gformUrl: '' },
    { key: 'g11_l05', num: '05', term: 1, si: 'ඝන වස්තුවල පරිමාව', en: 'Volume of Solids', gformUrl: '' },
    { key: 'g11_l06', num: '06', term: 1, si: 'ද්විපද ප්‍රකාශන', en: 'Binomial Expressions', gformUrl: '' },
    { key: 'g11_l07', num: '07', term: 1, si: 'වීජීය භාග', en: 'Algebraic Fractions', gformUrl: '' },
    { key: 'g11_l08', num: '08', term: 1, si: 'සමාන්තර රේඛා අතර තල රූපවල වර්ගඵලය', en: 'Area of Plane Figures Between Parallel Lines', gformUrl: '' },

    // 2 වන වාරය (පාඩම් 09 - 16)
    { key: 'g11_l09', num: '09', term: 2, si: 'ප්‍රතිශත', en: 'Percentages', gformUrl: '' },
    { key: 'g11_l10', num: '10', term: 2, si: 'කොටස් වෙළෙඳපොළ', en: 'The Stock Market', gformUrl: '' },
    { key: 'g11_l11', num: '11', term: 2, si: 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය', en: 'Midpoint Theorem', gformUrl: '' },
    { key: 'g11_l12', num: '12', term: 2, si: 'ප්‍රස්තාර', en: 'Graphs', gformUrl: '' },
    { key: 'g11_l13', num: '13', term: 2, si: 'සමීකරණ', en: 'Equations', gformUrl: '' },
    { key: 'g11_l14', num: '14', term: 2, si: 'සමකෝණික ත්‍රිකෝණ', en: 'Equiangular Triangles', gformUrl: '' },
    { key: 'g11_l15', num: '15', term: 2, si: 'දත්ත නිරූපණය හා අර්ථකථනය', en: 'Data Representation and Interpretation', gformUrl: '' },
    { key: 'g11_l16', num: '16', term: 2, si: 'ගුණෝත්තර ශ්‍රේඪි', en: 'Geometric Progressions', gformUrl: '' },

    // 3 වන වාරය (පාඩම් 17 - 25)
    { key: 'g11_l17', num: '17', term: 3, si: 'පයිතගරස් ප්‍රමේයය', en: 'Pythagoras Theorem', gformUrl: '' },
    { key: 'g11_l18', num: '18', term: 3, si: 'ත්‍රිකෝණමිතිය', en: 'Trigonometry', gformUrl: '' },
    { key: 'g11_l19', num: '19', term: 3, si: 'න්‍යාස', en: 'Matrices', gformUrl: '' },
    { key: 'g11_l20', num: '20', term: 3, si: 'අසමානතා', en: 'Inequalities', gformUrl: '' },
    { key: 'g11_l21', num: '21', term: 3, si: 'වෘත්ත චතුරස්‍ර', en: 'Cyclic Quadrilaterals', gformUrl: '' },
    { key: 'g11_l22', num: '22', term: 3, si: 'ස්පර්ශක', en: 'Tangents', gformUrl: '' },
    { key: 'g11_l23', num: '23', term: 3, si: 'නිර්මාණ', en: 'Constructions', gformUrl: '' },
    { key: 'g11_l24', num: '24', term: 3, si: 'කුලක', en: 'Sets', gformUrl: '' },
    { key: 'g11_l25', num: '25', term: 3, si: 'සම්භාවිතාව', en: 'Probability', gformUrl: '' }
];

const G11_QUIZZES = window.G11_QUIZZES || {};
```[cite: 7, 170, 290]

---

### 2. `g11-app-controller.js` (11 ශ්‍රේණියේ පිටු පාලන කේතය)

ඔබ එවූ 10 ශ්‍රේණියේ `g10-app-controller.js` ආකෘතියටම අනුකූලව 11 ශ්‍රේණිය සඳහා සැකසූ සම්පූර්ණ JavaScript ගොනුව:

```javascript
/* =====================================================================
   11 ශ්‍රේණිය — පිටු පාලනය, තරු ප්‍රගතිය සහ අදහස් පද්ධතිය
   ගොනු නාමය: g11-app-controller.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== APP CONTROLLER, STARS, QUIZ RUNNER & COMMENTS ====================
let currentCategoryMode = 'interactive';
let currentTermFilter = 'all';
let activeLesson = null;
let gqLang = 'si';
let gqActiveIdx = 0;
let gqQuestions = [];
let gqUserMcq = {};
let gqChecked = false;
let gqTotalSeconds = 0;
let gqTimerInterval = null;
let gqQuestionTimers = [];
let gqActiveQIdx = 0;

function getStarsStore() {
    try { return JSON.parse(safeStorageGet(STARS_STORAGE_KEY, '{}')) || {}; } catch (e) { return {}; }
}
function saveStarsStore(obj) {
    safeStorageSet(STARS_STORAGE_KEY, JSON.stringify(obj));
}
function getLessonStarTotal(lessonKey) {
    const s = getStarsStore();
    const l = s[lessonKey] || {};
    return Object.values(l).filter(Boolean).length;
}
function getLessonMaxStars(lessonKey) {
    if (!G11_QUIZZES[lessonKey]) return 2;
    return G11_QUIZZES[lessonKey]('si').length;
}
function getGlobalStarCounts() {
    let earned = 0, total = 0;
    GRADE_11_LESSONS.forEach(item => {
        earned += getLessonStarTotal(item.key);
        total += getLessonMaxStars(item.key);
    });
    return { earned, total };
}
function updateGlobalStarsUI() {
    const { earned, total } = getGlobalStarCounts();
    const el = document.getElementById('globalStarDisplay');
    if (el) el.textContent = `${earned} / ${total}`;
}

function resetAllStarsPrompt() {
    openConfirmModal(
        'තරු සියල්ල මකන්නද?',
        'ඔබ මෙතෙක් උපයාගත් සියලුම තරු ප්‍රගතිය මකා දැමීමට අවශ්‍යද?',
        () => {
            saveStarsStore({});
            updateGlobalStarsUI();
            if (document.getElementById('lessonsListView').style.display === 'block') {
                renderLessonsList();
            }
            if (activeLesson) renderGqStarLevels();
            showToast('සියලු තරු මකා දමන ලදී.');
        }
    );
}

function resetCurrentLessonStars() {
    if (!activeLesson) return;
    openConfirmModal(
        'මෙම පාඩමේ තරු මකන්නද?',
        `පාඩම ${activeLesson.num} (${activeLesson.si}) සඳහා උපයාගත් තරු මකා දැමීමට අවශ්‍යද?`,
        () => {
            const store = getStarsStore();
            delete store[activeLesson.key];
            saveStarsStore(store);
            updateGlobalStarsUI();
            renderGqStarLevels();
            renderGqTabs();
            showToast('මෙම පාඩමේ තරු මකා දමන ලදී.');
        }
    );
}

function updateHeaderNav(view) {
    document.getElementById('headerBackToHubBtn').style.display = view === 'lessons' ? 'inline-block' : 'none';
    document.getElementById('headerBackToLessonsBtn').style.display = view === 'quiz' ? 'inline-block' : 'none';
    document.getElementById('headerToQuizzesBtn').style.display = view === 'hub' ? 'inline-block' : 'none';
}

function backToMainHub() {
    stopGqTimer();
    document.getElementById('mainHubView').style.display = 'block';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('commentsSection').style.display = 'block';
    updateHeaderNav('hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToLessonsList() {
    stopGqTimer();
    document.getElementById('mainHubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'block';
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('commentsSection').style.display = 'block';
    updateHeaderNav('lessons');
    renderLessonsList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCategory(mode) {
    currentCategoryMode = mode;
    stopGqTimer();
    document.getElementById('mainHubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'block';
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('commentsSection').style.display = 'block';
    updateHeaderNav('lessons');
    document.getElementById('lessonsCategoryTitle').innerHTML = mode === 'interactive'
        ? '🎯 11 ශ්‍රේණිය — Interactive HTML Quizzes (පාඩම් 25)'
        : '📋 11 ශ්‍රේණිය — Google Forms විභාග මාලාව (පාඩම් 25)';
    renderLessonsList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setTermFilter(term, btnEl) {
    currentTermFilter = term;
    document.querySelectorAll('#termFilterBar .term-pill').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderLessonsList();
}

function renderLessonsList() {
    const container = document.getElementById('lessonsListContainer');
    const filtered = GRADE_11_LESSONS.filter(l => currentTermFilter === 'all' || l.term === currentTermFilter);
    const isQuiz = currentCategoryMode === 'interactive';
    const cardClass = isQuiz ? 'b-gold' : 'b-purple';
    const badgeClass = isQuiz ? 'badge-gold' : 'badge-purple';
    const si = gqLang === 'si';

    container.innerHTML = filtered.map(item => {
        const earned = getLessonStarTotal(item.key);
        const maxStars = getLessonMaxStars(item.key);
        const starPill = isQuiz ? `<span class="lesson-star-pill">⭐ ${earned}/${maxStars}</span>` : '';
        let actionHtml = '';

        if (isQuiz) {
            if (typeof G11_QUIZZES[item.key] === 'function') {
                const levels = G11_QUIZZES[item.key](gqLang);
                const rows = levels.map((lvl, idx) => `
                    <div class="sub-item-row">
                        <div>
                            <div class="quiz-name">${lvl.title}</div>
                            <div class="quiz-info">${lvl.sub} • ${si ? 'සිංහල / English මාධ්‍ය' : 'Sinhala / English Medium'}</div>
                        </div>
                        <div class="btn-group">
                            <button type="button" class="btn-card btn-gold" onclick="openLessonQuiz('${item.key}', ${idx}, 'si')">සිංහල ➔</button>
                            <button type="button" class="btn-card btn-blue" onclick="openLessonQuiz('${item.key}', ${idx}, 'en')">English ➔</button>
                        </div>
                    </div>
                `).join('');
                actionHtml = `<div class="sub-items-list">${rows}</div>`;
            } else {
                actionHtml = `<p class="empty-note">${si ? 'මෙම පාඩම සඳහා අන්තර්ක්‍රියාකාරී ප්‍රශ්න ළඟදීම එක් කෙරේ.' : 'Interactive quiz for this lesson is coming soon.'}</p>`;
            }
        } else {
            actionHtml = item.gformUrl
                ? `<div class="sub-items-list">
                    <div class="sub-item-row">
                        <div>
                            <div class="quiz-name">${si ? 'Google Form මාර්ගගත ඇගයීම' : 'Google Form Online Exam'}</div>
                            <div class="quiz-info">${item.si} (${item.en})</div>
                        </div>
                        <a class="btn-card btn-purple" href="${item.gformUrl}" target="_blank" rel="noopener noreferrer">${si ? 'විභාගය අරඹන්න ↗' : 'Open Form ↗'}</a>
                    </div>
                   </div>`
                : `<p class="empty-note">${si ? 'මෙම පාඩම සඳහා Google Form විභාග සබැඳිය ළඟදීම එක් කෙරේ.' : 'Google Form link coming soon.'}</p>`;
        }

        return `
            <div class="lesson-card ${cardClass}">
                <div class="lesson-bg-num">${item.num}</div>
                <div class="lesson-card-content">
                    <div class="lesson-header">
                        <span class="lesson-badge ${badgeClass}">${si ? `පාඩම ${item.num} • වාරය ${item.term}` : `Lesson ${item.num} • Term ${item.term}`}</span>
                        <span class="lesson-name">${si ? `${item.si} (${item.en})` : `${item.en} (${item.si})`}</span>
                        ${starPill}
                    </div>
                    ${actionHtml}
                </div>
            </div>
        `;
    }).join('');
}

function openLessonQuiz(lessonKey, exIdx, chosenLang) {
    activeLesson = GRADE_11_LESSONS.find(l => l.key === lessonKey);
    if (!activeLesson || typeof G11_QUIZZES[lessonKey] !== 'function') return;
    if (chosenLang === 'si' || chosenLang === 'en') {
        gqLang = chosenLang;
        syncLangButtons();
    }
    gqActiveIdx = exIdx || 0;
    document.getElementById('mainHubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'block';
    document.getElementById('commentsSection').style.display = 'none';
    updateHeaderNav('quiz');
    renderGqHeaderAndLevels();
    prepareGeneralLevel(gqActiveIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncLangButtons() {
    const isSi = gqLang === 'si';
    ['gqLangSiBtn', 'hdrLangSiBtn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('active', isSi);
    });
    ['gqLangEnBtn', 'hdrLangEnBtn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('active', !isSi);
    });
}

function setGeneralLang(lang) {
    gqLang = lang;
    syncLangButtons();
    if (document.getElementById('lessonsListView').style.display === 'block') {
        renderLessonsList();
    }
    if (activeLesson && document.getElementById('generalQuizView').style.display === 'block') {
        renderGqHeaderAndLevels();
        prepareGeneralLevel(gqActiveIdx);
    }
}

function renderGqHeaderAndLevels() {
    if (!activeLesson) return;
    const si = gqLang === 'si';
    document.getElementById('gqMainHeading').textContent = si
        ? `📐 පාඩම ${activeLesson.num}: ${activeLesson.si}`
        : `📐 Lesson ${activeLesson.num}: ${activeLesson.en}`;
    document.getElementById('gqStarLabel').textContent = si ? 'මෙම පාඩමේ තරු:' : 'Lesson Stars:';
    document.getElementById('gqResetLessonStarsBtn').textContent = si ? '🔄 මෙම පාඩමේ තරු මකන්න' : '🔄 Reset Lesson Stars';
    document.getElementById('gqBackBtn').textContent = si ? '← ආපසු' : '← Back';
    renderGqStarLevels();
    renderGqTabs();
}

function renderGqStarLevels() {
    if (!activeLesson) return;
    const store = getStarsStore()[activeLesson.key] || {};
    const levels = G11_QUIZZES[activeLesson.key](gqLang);
    const earned = levels.filter((_, idx) => !!store[idx]).length;
    document.getElementById('gqStarsVisual').innerHTML = levels.map((_, idx) =>
        `<span class="${store[idx] ? 'star-earned' : 'star-dim'}">⭐</span>`
    ).join('');
    document.getElementById('gqStarCountText').textContent = `(${earned} / ${levels.length})`;
}

function renderGqTabs() {
    if (!activeLesson) return;
    const store = getStarsStore()[activeLesson.key] || {};
    const levels = G11_QUIZZES[activeLesson.key](gqLang);
    document.getElementById('gqTabsGrid').innerHTML = levels.map((lvl, idx) => `
        <button type="button" class="prob-tab-btn ${idx === gqActiveIdx ? 'active' : ''} ${store[idx] ? 'completed-tab' : ''}" onclick="switchGqTab(${idx})">
            <div class="prob-tab-top">
                <span class="prob-tab-title">${lvl.title}</span>
                <span class="prob-tab-star">${store[idx] ? '⭐' : '☆'}</span>
            </div>
            <div class="prob-tab-sub">${lvl.sub}</div>
        </button>
    `).join('');
}

function switchGqTab(idx) {
    gqActiveIdx = idx;
    renderGqTabs();
    prepareGeneralLevel(idx);
}

function prepareGeneralLevel(idx) {
    stopGqTimer();
    gqChecked = false;
    gqUserMcq = {};
    gqTotalSeconds = 0;
    gqActiveQIdx = 0;
    const levels = G11_QUIZZES[activeLesson.key](gqLang);
    const levelObj = levels[idx] || levels[0];
    gqQuestions = levelObj.build();
    gqQuestionTimers = gqQuestions.map(() => 0);

    const si = gqLang === 'si';
    document.getElementById('gqGateTitle').textContent = levelObj.title;
    document.getElementById('gqGateDesc').textContent = si
        ? `${levelObj.sub} • පහත බොත්තම එබූ වහාම ප්‍රශ්න 10 දිස්වන අතර කාල ගණනය ආරම්භ වේ. තරුවක් දිනා ගැනීමට ලකුණු ${PASSING_SCORE_FOR_STAR} ක් හෝ වැඩියෙන් ලබාගන්න!`
        : `${levelObj.sub} • Click below to start the 10-question timer. Score ${PASSING_SCORE_FOR_STAR}/10 or higher to earn a star!`;
    document.getElementById('gqStartBtn').textContent = si ? '▶️ පිළිතුරු සැපයීම අරඹන්න' : '▶️ Start Quiz';
    document.getElementById('gqCheckBtn').textContent = si ? '✔️ පිළිතුරු පරීක්ෂා කරන්න' : '✔️ Check Answers';
    document.getElementById('gqResetBtn').textContent = si ? '🔄 නැවත උත්සාහ කරන්න' : '🔄 Try Again';
    document.getElementById('gqRegenBtn').textContent = si ? '🎲 වෙනත් අගයන්' : '🎲 New Numbers';

    document.getElementById('gqStartGate').style.display = 'block';
    document.getElementById('gqQuizContent').style.display = 'none';
    document.getElementById('gqScoreCard').classList.remove('show');
    document.getElementById('gqTimer').textContent = '⏱️ 00:00';
    document.getElementById('gqLiveScore').textContent = si ? `ලකුණු: 0 / ${gqQuestions.length}` : `Score: 0 / ${gqQuestions.length}`;
}

function startGeneralQuiz() {
    document.getElementById('gqStartGate').style.display = 'none';
    document.getElementById('gqQuizContent').style.display = 'block';
    document.getElementById('gqScoreCard').classList.remove('show');
    renderGeneralQuestions();
    startGqTimer();
}

function regenerateGeneralLevel() {
    prepareGeneralLevel(gqActiveIdx);
    startGeneralQuiz();
}

function resetGeneralLevel() {
    prepareGeneralLevel(gqActiveIdx);
    startGeneralQuiz();
}

function formatClock(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
}

function startGqTimer() {
    stopGqTimer();
    gqTimerInterval = setInterval(() => {
        gqTotalSeconds++;
        document.getElementById('gqTimer').textContent = `⏱️ ${formatClock(gqTotalSeconds)}`;
        if (gqQuestionTimers[gqActiveQIdx] !== undefined) {
            gqQuestionTimers[gqActiveQIdx]++;
            const el = document.getElementById(`gq-qtime-${gqActiveQIdx}`);
            if (el) el.textContent = formatClock(gqQuestionTimers[gqActiveQIdx]);
        }
    }, 1000);
}

function stopGqTimer() {
    if (gqTimerInterval) { clearInterval(gqTimerInterval); gqTimerInterval = null; }
}

function focusGeneralQ(idx) {
    gqActiveQIdx = idx;
}

function selectGeneralMcq(qIdx, optIdx) {
    if (gqChecked) return;
    gqActiveQIdx = qIdx;
    gqUserMcq[qIdx] = optIdx;
    document.querySelectorAll(`#gq-opts-${qIdx} .mcq-option`).forEach((btn, i) => {
        btn.classList.toggle('selected', i === optIdx);
    });
}

function renderGeneralQuestions() {
    const si = gqLang === 'si';
    document.getElementById('gqQuestionsContainer').innerHTML = gqQuestions.map((q, idx) => {
        const inputHtml = q.type === 'mcq'
            ? `<div class="mcq-grid" id="gq-opts-${idx}">${q.options.map((opt, oi) => `
                <button type="button" class="mcq-option" onclick="selectGeneralMcq(${idx}, ${oi})">
                    <span class="mcq-letter">${String.fromCharCode(65 + oi)}</span>
                    <span>${opt}</span>
                </button>
              `).join('')}</div>`
            : `<div class="input-row">
                <input type="number" step="any" class="num-input" id="gq-num-${idx}" placeholder="${si ? 'පිළිතුර' : 'Answer'}" onfocus="focusGeneralQ(${idx})">
                ${q.unit ? `<span class="unit-lbl">${q.unit}</span>` : ''}
               </div>`;
        return `
            <div class="question-card" id="gq-card-${idx}" onclick="focusGeneralQ(${idx})">
                <div class="q-header">
                    <span class="q-num-badge">${si ? 'ප්‍රශ්නය' : 'Question'} ${idx + 1}</span>
                    <div class="q-right-meta">
                        <span class="q-ex-tag">${q.ex}</span>
                        <span class="q-timer-tag">⏱️ <span id="gq-qtime-${idx}">00:00</span></span>
                    </div>
                </div>
                <div class="q-text">${q.text}</div>
                ${q.svg ? `<div class="q-svg-wrap">${q.svg}</div>` : ''}
                ${inputHtml}
                <div class="feedback-box" id="gq-fb-${idx}"></div>
                <div class="hint-box" id="gq-hint-${idx}">💡 <b>${si ? 'ඉඟිය:' : 'Hint:'}</b> ${q.hint}</div>
                <div class="explain-box" id="gq-exp-${idx}">
                    <span class="explain-title">${si ? '📘 පියවරෙන් පියවර විසඳුම:' : '📘 Step-by-Step Solution:'}</span>
                    <div class="math-step">${q.explain}</div>
                </div>
            </div>
        `;
    }).join('');
}

function checkGeneralAnswers() {
    if (gqChecked) return;
    gqChecked = true;
    stopGqTimer();
    const si = gqLang === 'si';
    let score = 0;

    gqQuestions.forEach((q, idx) => {
        let isCorrect = false;
        if (q.type === 'mcq') {
            const chosen = gqUserMcq[idx];
            isCorrect = chosen === q.correctIdx;
            document.querySelectorAll(`#gq-opts-${idx} .mcq-option`).forEach((btn, oi) => {
                btn.disabled = true;
                if (oi === q.correctIdx) btn.classList.add('correct-opt');
                else if (oi === chosen) btn.classList.add('wrong-opt');
            });
        } else {
            const inp = document.getElementById(`gq-num-${idx}`);
            inp.disabled = true;
            const val = parseFloat(inp.value);
            isCorrect = !Number.isNaN(val) && Math.abs(val - q.correctValue) < 0.02;
        }

        const card = document.getElementById(`gq-card-${idx}`);
        const fb = document.getElementById(`gq-fb-${idx}`);
        const hint = document.getElementById(`gq-hint-${idx}`);
        const exp = document.getElementById(`gq-exp-${idx}`);

        card.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
        fb.classList.add('show', isCorrect ? 'ok' : 'err');
        fb.textContent = isCorrect ? (si ? '✅ නිවැරදියි!' : '✅ Correct!') : (si ? '❌ වැරදියි!' : '❌ Incorrect!');
        if (!isCorrect) hint.classList.add('show');
        exp.classList.add('show');
        if (isCorrect) score++;
    });

    document.getElementById('gqLiveScore').textContent = si ? `ලකුණු: ${score} / ${gqQuestions.length}` : `Score: ${score} / ${gqQuestions.length}`;
    const passed = score >= PASSING_SCORE_FOR_STAR;
    if (passed && activeLesson) {
        const store = getStarsStore();
        if (!store[activeLesson.key]) store[activeLesson.key] = {};
        store[activeLesson.key][gqActiveIdx] = true;
        saveStarsStore(store);
        updateGlobalStarsUI();
        renderGqStarLevels();
        renderGqTabs();
    }

    document.getElementById('gqScoreTitle').textContent = si ? 'ඔබේ ප්‍රතිඵලය' : 'Your Result';
    document.getElementById('gqScoreValue').textContent = `${score} / ${gqQuestions.length}`;
    document.getElementById('gqScoreTime').textContent = si ? `මුළු කාලය: ${formatClock(gqTotalSeconds)}` : `Total Time: ${formatClock(gqTotalSeconds)}`;
    document.getElementById('gqScoreMsg').textContent = passed
        ? (si ? 'විශිෂ්ටයි! ඔබ සාර්ථකව අභ්‍යාසය නිම කළා.' : 'Great job! You passed this exercise.')
        : (si ? 'නැවත උත්සාහ කර ලකුණු 7 හෝ ඊට වැඩි ගණනක් ලබාගන්න.' : 'Try again to score 7 or higher.');

    const banner = document.getElementById('gqStarRewardBanner');
    banner.style.display = 'block';
    banner.style.background = passed ? '#fef3c7' : 'rgba(255,255,255,0.1)';
    banner.style.color = passed ? '#92400e' : '#e2e8f0';
    banner.innerHTML = passed
        ? (si ? '⭐ සුබ පැතුම්! ඔබ මෙම මට්ටම සඳහා තරුවක් දිනා ගත්තා!' : '⭐ Congratulations! You earned a star for this level!')
        : (si ? `☆ තරුවක් දිනා ගැනීමට ලකුණු ${PASSING_SCORE_FOR_STAR} ක් හෝ වැඩි ගණනක් අවශ්‍යයි.` : `☆ Score ${PASSING_SCORE_FOR_STAR}+ to earn a star.`);

    const sc = document.getElementById('gqScoreCard');
    sc.classList.add('show');
    sc.scrollIntoView({ behavior: 'smooth' });
}

// ==================== COMMENTS SYSTEM ====================
function getStoredComments() {
    try { return JSON.parse(safeStorageGet(COMMENTS_DEMO_KEY, '[]')) || []; } catch (e) { return []; }
}
function saveStoredComments(arr) {
    safeStorageSet(COMMENTS_DEMO_KEY, JSON.stringify(arr));
}
function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}
function renderComments() {
    const list = document.getElementById('commentsListContainer');
    const items = getStoredComments();
    const badge = document.getElementById('commentsModeBadge');
    if (badge) badge.textContent = `පොදු අදහස් පුවරුව (${items.length})`;
    if (!items.length) {
        list.innerHTML = `<div class="comments-empty">තවමත් අදහස් පළ කර නොමැත. පළමු අදහස එක් කරන්න!</div>`;
        return;
    }
    list.innerHTML = items.slice().reverse().map(c => `
        <div class="comment-card">
            <div class="comment-header">
                <div class="comment-author-wrap">
                    <span class="comment-avatar">${escapeHtml((c.name || 'S')[0].toUpperCase())}</span>
                    <div>
                        <div class="comment-author-name">${escapeHtml(c.name)}</div>
                        <div class="comment-meta">${escapeHtml(c.lesson || '')}</div>
                    </div>
                </div>
                <span class="comment-meta">${escapeHtml(c.date || '')}</span>
            </div>
            <div class="comment-body">${escapeHtml(c.message)}</div>
        </div>
    `).join('');
}

function submitPublicComment() {
    const name = document.getElementById('commentAuthorName').value.trim();
    const lesson = document.getElementById('commentLessonSelect').value;
    const message = document.getElementById('commentBodyText').value.trim();
    const status = document.getElementById('commentStatusMsg');
    if (!name || !message) {
        status.className = 'comment-status-msg show err';
        status.textContent = 'කරුණාකර ඔබේ නම සහ අදහස ඇතුළත් කරන්න.';
        return;
    }
    safeStorageSet(COMMENT_IDENTITY_KEY, JSON.stringify({ name }));
    const items = getStoredComments();
    items.push({ name, lesson, message, date: new Date().toLocaleDateString('si-LK') });
    saveStoredComments(items);
    document.getElementById('commentBodyText').value = '';
    status.className = 'comment-status-msg show ok';
    status.textContent = 'ඔබගේ අදහස සාර්ථකව පළ කෙරිණි!';
    renderComments();
    showToast('ඔබගේ අදහස සාර්ථකව පළ කෙරිණි!');
}

(function initApp() {
    try {
        const id = JSON.parse(safeStorageGet(COMMENT_IDENTITY_KEY, '{}'));
        if (id.name) document.getElementById('commentAuthorName').value = id.name;
    } catch (e) {}
    updateGlobalStarsUI();
    updateHeaderNav('hub');
    renderComments();
})();

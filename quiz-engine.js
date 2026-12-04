/* =====================================================================
   ගණිතගෙදර (Ganitha Gedara) - පොදු Quiz Engine (quiz-engine.js)
   සියලුම ශ්‍රේණිවල පැවරුම් ක්‍රියාත්මක වන පොදු කේතය
   ===================================================================== */

const STAR_STORAGE_KEY = 'ganithagedara_g11_stars_v1';
const OL_CLASSIFIED_STORAGE_KEYS = [
    "ganithagedara_ol_kulaka_2016_2025_stars_v1",
    "ganithagedara_ol_minithaya_2016_2025_stars_v1",
    "ganithagedara_ol_jyamithiya_2016_2025_stars_v1",
    "ganithagedara_ol_trikonamithiya_2016_2025_stars_v1",
    "ganithagedara_ol_nirmana_2016_2025_stars_v1",
    "ganithagedara_ol_prathishatha_2016_2025_stars_v1",
    "ganithagedara_ol_prasthara_2016_2025_stars_v1",
    "ganithagedara_ol_sankhyatha_2016_2025_stars_v1",
    "ganithagedara_ol_samagami_2016_2025_stars_v1",
    "ganithagedara_ol_sulukirim_2017_2023_stars_v1"
];

/* --- 1. තරු ප්‍රගතිය සුරැකීම (Star Storage) --- */
function loadStarData() {
    try {
        const raw = localStorage.getItem(STAR_STORAGE_KEY);
        return raw ? JSON.parse(raw) : { rb: {}, lessons: {} };
    } catch (e) {
        return { rb: {}, lessons: {} };
    }
}

function saveStarData(data) {
    try {
        localStorage.setItem(STAR_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
    updateGlobalStarHeader();
}

function hasRbStar(slotIdx) {
    const data = loadStarData();
    return !!(data.rb && data.rb[slotIdx]);
}

function awardRbStar(slotIdx) {
    const data = loadStarData();
    if (!data.rb) data.rb = {};
    const isNew = !data.rb[slotIdx];
    data.rb[slotIdx] = true;
    saveStarData(data);
    return isNew;
}

function getRbStarCount() {
    const data = loadStarData();
    let count = 0;
    for (let i = 0; i < 4; i++) {
        if (data.rb && data.rb[i]) count++;
    }
    return count;
}

function getNextUnfinishedRbSlot() {
    for (let i = 0; i < 4; i++) {
        if (!hasRbStar(i)) return i;
    }
    return 0;
}

function hasLessonExStar(lessonKey, exIdx) {
    const data = loadStarData();
    return !!(data.lessons && data.lessons[lessonKey] && data.lessons[lessonKey][exIdx]);
}

function awardLessonExStar(lessonKey, exIdx) {
    const data = loadStarData();
    if (!data.lessons) data.lessons = {};
    if (!data.lessons[lessonKey]) data.lessons[lessonKey] = {};
    const isNew = !data.lessons[lessonKey][exIdx];
    data.lessons[lessonKey][exIdx] = true;
    saveStarData(data);
    return isNew;
}

function getLessonStarCount(lessonKey, totalEx) {
    const data = loadStarData();
    let count = 0;
    if (lessonKey === 'L09_RB') return getRbStarCount();
    for (let i = 0; i < totalEx; i++) {
        if (data.lessons && data.lessons[lessonKey] && data.lessons[lessonKey][i]) count++;
    }
    return count;
}

function getNextUnfinishedLessonEx(lessonKey, totalEx) {
    for (let i = 0; i < totalEx; i++) {
        if (!hasLessonExStar(lessonKey, i)) return i;
    }
    return 0;
}

function updateGlobalStarHeader() {
    const data = loadStarData();
    let total = 0;
    if (data.rb) {
        Object.values(data.rb).forEach(v => { if (v) total++; });
    }
    if (data.lessons) {
        Object.values(data.lessons).forEach(lObj => {
            Object.values(lObj).forEach(v => { if (v) total++; });
        });
    }
    OL_CLASSIFIED_STORAGE_KEYS.forEach(k => {
        try {
            const raw = localStorage.getItem(k);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) total += parsed.filter(Boolean).length;
            else if (parsed && typeof parsed === 'object') total += Object.values(parsed).filter(Boolean).length;
        } catch (e) {}
    });
    const el = document.getElementById('globalStarCount');
    if (el) el.textContent = `${total} ⭐`;
}

function renderStarsHtml(earnedCount, totalCount) {
    let html = '';
    for (let i = 0; i < totalCount; i++) {
        if (i < earnedCount) {
            html += `<span class="star-earned">⭐</span>`;
        } else {
            html += `<span class="star-dim">⭐</span>`;
        }
    }
    return html;
}

/* --- 2. ගණිතමය සහ පොදු උපකාරක ශ්‍රිත (Math & Formatting Helpers) --- */
function fmtNum(n) {
    const parts = n.toString().split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return parts.join('.');
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}
function frac(n, d) {
    return `<span class="fraction"><span class="num">${n}</span><span class="den">${d}</span></span>`;
}
const lastPickIndex = {};
function pickNew(key, arr) {
    if (arr.length <= 1) return arr[0];
    const prev = lastPickIndex[key];
    const candidates = [];
    for (let i = 0; i < arr.length; i++) {
        if (i !== prev) candidates.push(i);
    }
    const chosenIdx = candidates[Math.floor(Math.random() * candidates.length)];
    lastPickIndex[key] = chosenIdx;
    return arr[chosenIdx];
}
function surd(x, idx = '') {
    const idxHtml = idx ? `<span class="root-idx">${idx}</span>` : '';
    return `<span class="surd">${idxHtml}√<span class="surd-bar">${x}</span></span>`;
}
function cubert(x) {
    return `<span class="surd"><sup style="font-size:0.72em;margin-right:1px;">3</sup>√<span class="surd-bar">${x}</span></span>`;
}
function fourthrt(x) {
    return `<span class="surd"><sup style="font-size:0.72em;margin-right:1px;">4</sup>√<span class="surd-bar">${x}</span></span>`;
}
function bar(n) { return `<span class="bar-neg">${n}</span>`; }
function key(k) { return `<span class="calc-key">${k}</span>`; }
function blank(label = '?') { return `<span class="blank-box">${label}</span>`; }

function makeMcq(correctOpt, wrongOpts) {
    const items = shuffle([
        { text: correctOpt, ok: true },
        ...wrongOpts.map(w => ({ text: w, ok: false }))
    ]);
    return {
        options: items.map(it => it.text),
        correctIdx: items.findIndex(it => it.ok)
    };
}
function shuffleMcq(correctOpt, wrongOpts) { return makeMcq(correctOpt, wrongOpts); }
function shuffleMcqOptions(options, correctIdx) {
    const tagged = options.map((opt, idx) => ({ opt, isCorrect: idx === correctIdx }));
    const shuffled = shuffle(tagged);
    return {
        options: shuffled.map(x => x.opt),
        correctIdx: shuffled.findIndex(x => x.isCorrect)
    };
}

function padZero(n) { return n < 10 ? '0' + n : '' + n; }
function formatTime(sec, lang) {
    const safeSec = Number.isFinite(Number(sec)) ? Math.max(0, Math.floor(Number(sec))) : 0;
    const m = Math.floor(safeSec / 60);
    const s = safeSec % 60;
    if (lang === 'en') return `${padZero(m)}m ${padZero(s)}s`;
    return `${padZero(m)} මි. ${padZero(s)} තත්.`;
}

function parseShortAnswer(rawStr) {
    if (!rawStr) return NaN;
    let cleaned = rawStr.replace(/රුපියල්/g, '').replace(/රු\.?/g, '').replace(/rupees/gi, '').replace(/Rs\.?/gi, '').replace(/LKR/gi, '').replace(/මාස ඒකක/g, '').replace(/ඒකක/g, '').replace(/මාස/g, '').replace(/month\s*units?/gi, '').replace(/units?/gi, '').replace(/months?/gi, '').replace(/%/g, '').replace(/°/g, '').replace(/cm²/g, '').replace(/cm/g, '').replace(/km/g, '').replace(/L/g, '').replace(/\/=/g, '').replace(/\/-/g, '').replace(/[\s,]/g, '').replace(/−/g, '-').trim().replace(/\.$/, '');
    if (cleaned === '' || !/^-?\d+(\.\d+)?$/.test(cleaned)) return NaN;
    return Number(cleaned);
}

/* --- 3. පිටු අතර මාරු වීම (Navigation Views) --- */
let activeCategory = 'interactive';

function openMainHubView() {
    if (typeof stopOlMasterTimer === 'function') stopOlMasterTimer();
    const olView = document.getElementById('olQuizView'); if (olView) olView.style.display = 'none';
    const olBackBtn = document.getElementById('headerBackToOlListBtn'); if (olBackBtn) olBackBtn.style.display = 'none';
    stopMasterTimer();
    stopGqMasterTimer();
    updateGlobalStarHeader();
    document.getElementById('reducingBalanceView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('mainHubView').style.display = 'block';
    document.getElementById('headerBackToHubBtn').style.display = 'none';
    document.getElementById('headerBackToLessonsBtn').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCategoryLessons(category) {
    if (typeof stopOlMasterTimer === 'function') stopOlMasterTimer();
    const olView = document.getElementById('olQuizView'); if (olView) olView.style.display = 'none';
    const olBackBtn = document.getElementById('headerBackToOlListBtn'); if (olBackBtn) olBackBtn.style.display = 'none';
    activeCategory = category;
    updateGlobalStarHeader();
    document.getElementById('mainHubView').style.display = 'none';
    document.getElementById('reducingBalanceView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'block';
    document.getElementById('headerBackToHubBtn').style.display = 'inline-block';
    document.getElementById('headerBackToLessonsBtn').style.display = 'none';

    const titleEl = document.getElementById('selectedCategoryTitle');
    const container = document.getElementById('lessonsContainer');

    if (category === 'ol_classified') {
        renderOlClassifiedList();
    } else if (category === 'interactive') {
        titleEl.textContent = '🎮 ස්වයං-පුහුණුවීම් (Self-Practice) - 11 ශ්‍රේණිය Interactive Quizzes';
        container.innerHTML = GRADE_11_LESSONS.map(lesson => {
            let itemsHtml = '';
            let totalLessonStars = 0;
            let earnedLessonStars = 0;

            if (lesson.quizzes && lesson.quizzes.length > 0) {
                itemsHtml = `<div class="sub-items-list">` + lesson.quizzes.map(q => {
                    const maxS = q.maxStars || 2;
                    const earnedS = getLessonStarCount(q.lessonKey, maxS);
                    totalLessonStars += maxS;
                    earnedLessonStars += earnedS;

                    let buttonsHtml = '';
                    if (q.type === 'reducingBalance') {
                        buttonsHtml = `
                            <button type="button" onclick="openReducingBalance('si')" class="btn-card btn-gold">🚀 සිංහල මාධ්‍ය</button>
                            <button type="button" onclick="openReducingBalance('en')" class="btn-card btn-blue">🌐 English Medium</button>
                        `;
                    } else if (q.externalUrl) {
                        buttonsHtml = `
                            <a href="${q.externalUrl}" class="btn-card btn-gold">🚀 පැවරුමට පිවිසෙන්න →</a>
                        `;
                    } else {
                        buttonsHtml = `
                            <button type="button" onclick="openGeneralQuiz('${q.lessonKey}', 'si')" class="btn-card btn-gold">🚀 සිංහල මාධ්‍ය</button>
                            <button type="button" onclick="openGeneralQuiz('${q.lessonKey}', 'en')" class="btn-card btn-blue">🌐 English Medium</button>
                        `;
                    }
                    return `
                        <div class="sub-item-row">
                            <div>
                                <div class="quiz-name">${q.title}</div>
                                <div class="quiz-info">${q.info || 'ගණිතගෙදර'} • <strong>තරු: ${earnedS} / ${maxS} ⭐</strong></div>
                            </div>
                            <div class="btn-group">${buttonsHtml}</div>
                        </div>
                    `;
                }).join('') + `</div>`;
            } else {
                itemsHtml = `<div class="empty-note">මෙම පාඩම සඳහා Interactive Quizzes ඉදිරියේදී එක් කෙරේ.</div>`;
            }

            const starPillHtml = totalLessonStars > 0
                ? `<span class="lesson-star-pill">⭐ ${earnedLessonStars} / ${totalLessonStars}</span>` + (earnedLessonStars > 0 ? `<button type="button" class="btn-reset-stars btn-reset-stars-sm" onclick="resetLessonStarsFromList('${lesson.num}')">🔄 තරු Reset</button>` : '')
                : '';

            return `
                <div class="lesson-card b-gold">
                    <div class="lesson-bg-num">${lesson.num}</div>
                    <div class="lesson-card-content">
                        <div class="lesson-header">
                            <span class="lesson-badge badge-gold">${lesson.num} පාඩම</span>
                            <div class="lesson-name">${lesson.title}</div>
                            ${starPillHtml}
                        </div>
                        ${itemsHtml}
                    </div>
                </div>
            `;
        }).join('');
    } else {
        titleEl.textContent = '📋 විභාග (Exams) - 11 ශ්‍රේණිය Google Forms මාර්ගගත ඇගයීම්';
        container.innerHTML = GRADE_11_LESSONS.map(lesson => {
            let formsHtml = '';
            if (lesson.forms && lesson.forms.length > 0) {
                formsHtml = `<div class="sub-items-list">` + lesson.forms.map(f => `
                    <div class="sub-item-row">
                        <div>
                            <div class="quiz-name">${f.title}</div>
                            <div class="quiz-info">${f.info || 'Google Form | ලකුණු එසැණින් බලාගත හැක'}</div>
                        </div>
                        <div class="btn-group">
                            <a href="${f.url}" target="_blank" class="btn-card btn-purple">✍️ Form එකට පිවිසෙන්න</a>
                        </div>
                    </div>
                `).join('') + `</div>`;
            } else {
                formsHtml = `<div class="empty-note">මෙම පාඩම සඳහා Google Form ඇගයීම් ඉදිරියේදී එක් කෙරේ.</div>`;
            }

            return `
                <div class="lesson-card b-purple">
                    <div class="lesson-bg-num">${lesson.num}</div>
                    <div class="lesson-card-content">
                        <div class="lesson-header">
                            <span class="lesson-badge badge-purple">${lesson.num} පාඩම</span>
                            <div class="lesson-name">${lesson.title}</div>
                        </div>
                        ${formsHtml}
                    </div>
                </div>
            `;
        }).join('');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeQuizView() {
    if (typeof stopOlMasterTimer === 'function') stopOlMasterTimer();
    const olView = document.getElementById('olQuizView'); if (olView) olView.style.display = 'none';
    const olBackBtn = document.getElementById('headerBackToOlListBtn'); if (olBackBtn) olBackBtn.style.display = 'none';
    stopMasterTimer();
    stopGqMasterTimer();
    document.getElementById('reducingBalanceView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'none';
    openCategoryLessons(activeCategory);
}

/* --- 4. 09 පාඩම: හීන වන ශේෂය Controller (uses g11-l09-rb.js) --- */
let currentLang = 'si', currentProbSlot = 0, activeProbData = null;
let qSeconds = [], qSolved = [], activeQIndex = -1, rbTimerRunning = false, masterTimer = null, rbProblemStarted = false;

function openReducingBalance(lang) {
    if (typeof stopOlMasterTimer === 'function') stopOlMasterTimer();
    const olView = document.getElementById('olQuizView'); if (olView) olView.style.display = 'none';
    const olBackBtn = document.getElementById('headerBackToOlListBtn'); if (olBackBtn) olBackBtn.style.display = 'none';
    currentLang = lang || 'si';
    currentProbSlot = getNextUnfinishedRbSlot();
    document.getElementById('mainHubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('reducingBalanceView').style.display = 'block';
    document.getElementById('headerBackToHubBtn').style.display = 'none';
    document.getElementById('headerBackToLessonsBtn').style.display = 'inline-block';
    selectProblem(currentProbSlot, true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchMedium(lang) { if (currentLang === lang) return; currentLang = lang; selectProblem(currentProbSlot, true); }

function updateRbStarBarUI() {
    const isEn = (currentLang === 'en');
    const earned = getRbStarCount();
    document.getElementById('rbStarLabel').textContent = isEn ? '⭐ Reducing Balance Star Level:' : '⭐ හීන වන ශේෂය තරු මට්ටම:';
    document.getElementById('rbStarsVisual').innerHTML = renderStarsHtml(earned, 4);
    document.getElementById('rbStarSummary').textContent = isEn
        ? `Stars Earned: ${earned} / 4`
        : `උපයාගත් තරු: ${earned} / 4`;

    const resetBtn = document.getElementById('rbResetStarsBtn');
    if (resetBtn) {
        resetBtn.textContent = isEn ? '🔄 Reset Stars' : '🔄 තරු Reset';
        resetBtn.disabled = (earned === 0);
    }
}

function resetRbStars() {
    const isEn = (currentLang === 'en');
    if (getRbStarCount() === 0) return;
    const msg = isEn
        ? 'Are you sure you want to reset all earned stars for Lesson 09: Reducing Balance Method?'
        : '09 පාඩම: හීන වන ශේෂය කොටසේ උපයාගත් සියලුම තරු Reset කිරීමට ඔබට විශ්වාසද?';
    if (!confirm(msg)) return;
    const data = loadStarData();
    data.rb = {};
    saveStarData(data);
    updateGlobalStarHeader();
    renderProblemUI(false);
}

function buildMediumTabs() {
    const container = document.getElementById('probTabsContainer');
    const tabs = RB_MEDIUM_TABS[currentLang];
    const isEn = (currentLang === 'en');
    container.innerHTML = tabs.map((t, idx) => {
        const earned = hasRbStar(idx);
        const activeCls = (idx === currentProbSlot) ? 'active' : '';
        const starCls = earned ? 'completed-star' : '';
        const enCls = isEn ? 'en-mode' : '';
        const starBadge = earned
            ? `<span class="card-star-status">⭐ ${isEn ? 'Star Earned' : 'තරුව ලබාගෙන ඇත'}</span>`
            : `<span class="card-star-status pending">☆ ${isEn ? '1 Star' : 'තරුවක් සඳහා'}</span>`;
        return `
            <div class="rb-prob-card ${enCls} ${activeCls} ${starCls}" onclick="selectProblem(${idx}, true)">
                <div>
                    <div class="rb-pcard-top">
                        <span class="rb-pcard-badge">${t.num}</span>
                        ${starBadge}
                    </div>
                    <div class="rb-pcard-title">${t.name}</div>
                    <div class="rb-pcard-sub">${t.desc}</div>
                </div>
                <div class="rb-pcard-btn">${isEn ? 'Select Level →' : 'මට්ටම තෝරන්න →'}</div>
            </div>
        `;
    }).join('');
}

function startRbProblemSession() {
    rbProblemStarted = true;
    document.getElementById('rbStartGate').style.display = 'none';
    document.getElementById('rbActiveWorkspace').style.display = 'block';

    rbTimerRunning = true;
    activeQIndex = 0;
    startMasterTimer();
    updateTimersUI();

    const firstInput = document.getElementById('qInput-0');
    if (firstInput) {
        setActiveQuestion(0);
        firstInput.focus();
    }
}

function startMasterTimer() {
    if (masterTimer) return;
    masterTimer = setInterval(() => {
        if (rbTimerRunning && activeQIndex !== -1 && !qSolved[activeQIndex]) {
            qSeconds[activeQIndex]++;
            updateTimersUI();
        }
    }, 1000);
}

function stopMasterTimer() {
    rbTimerRunning = false;
    if (masterTimer) { clearInterval(masterTimer); masterTimer = null; }
}

function updateTimersUI() {
    let total = 0;
    for (let i = 0; i < qSeconds.length; i++) {
        total += qSeconds[i];
        const badge = document.getElementById(`qTimer-${i}`);
        if (badge) {
            badge.textContent = '⏱️ ' + formatTime(qSeconds[i], currentLang);
            badge.classList.remove('running', 'done');
            if (qSolved[i]) badge.classList.add('done');
            else if (rbTimerRunning && i === activeQIndex) badge.classList.add('running');
        }
    }
    document.getElementById('totalTimeDisplay').textContent = formatTime(total, currentLang);
}

function setActiveQuestion(idx) {
    if (qSolved[idx]) return;
    activeQIndex = idx;
    document.querySelectorAll('#questionsContainer .question-card').forEach((card, i) => card.classList.toggle('active-q', i === idx && !qSolved[i]));
    updateTimersUI();
}

function renderProblemUI(autoStart = false) {
    stopMasterTimer();
    rbProblemStarted = false;
    const isEn = (currentLang === 'en'), prob = activeProbData;
    qSeconds = new Array(prob.questions.length).fill(0);
    qSolved = new Array(prob.questions.length).fill(false);
    activeQIndex = -1;

    document.getElementById('langBtnSi').classList.toggle('active', !isEn);
    document.getElementById('langBtnEn').classList.toggle('active', isEn);
    updateRbStarBarUI();
    buildMediumTabs();

    document.getElementById('rbMainTitle').textContent = isEn
        ? '🔢 Lesson 09: Reducing Balance Method - Interactive Quizzes'
        : '🔢 09 පාඩම: හීන වන ශේෂය - Interactive Quizzes';
    document.getElementById('backBtnTop').textContent = isEn ? '🔙 Back to Lessons' : '🔙 පාඩම් ලැයිස්තුවට';
    document.getElementById('backBtnBottom').textContent = isEn ? '🔙 Back to Lessons' : '🔙 පාඩම් ලැයිස්තුවට';

    const tabInfo = RB_MEDIUM_TABS[currentLang][currentProbSlot];
    const alreadyHasStar = hasRbStar(currentProbSlot);
    document.getElementById('rbGateTitle').textContent = isEn
        ? `📘 ${tabInfo.num}: ${tabInfo.name} ${alreadyHasStar ? '(⭐ Star Earned)' : ''}`
        : `📘 ${tabInfo.num}: ${tabInfo.name} ${alreadyHasStar ? '(⭐ තරුව ලබාගෙන ඇත)' : ''}`;
    document.getElementById('rbGateDesc').innerHTML = isEn
        ? 'Click <strong>"Start Answering"</strong> below to reveal the problem. Complete all steps to earn a ⭐ Star for this level!'
        : 'පහත <strong>"පිළිතුරු සැපයීම අරඹන්න"</strong> මත click කළ පසු ප්‍රශ්නය ප්‍රදර්ශනය වේ. සියලුම පියවර නිවැරදිව විසඳා මෙම මට්ටමට අදාළ ⭐ තරුව දිනාගන්න!';
    document.getElementById('rbBeginBtn').textContent = isEn ? '▶️ Start Answering' : '▶️ පිළිතුරු සැපයීම අරඹන්න';

    document.getElementById('rbStartGate').style.display = 'block';
    document.getElementById('rbActiveWorkspace').style.display = 'none';

    document.getElementById('lblTotalTime').textContent = isEn ? '⏱️ Total Time:' : '⏱️ මුළු ගත වූ කාලය:';
    document.getElementById('lblScore').textContent = isEn ? '🎯 Score:' : '🎯 ලකුණු:';
    document.getElementById('liveScoreDisplay').textContent = `0 / ${prob.questions.length}`;

    document.getElementById('topRandomBtn').textContent = isEn ? '🎲 New Values' : '🎲 වෙනත් අගයන්';
    document.getElementById('bottomRandomBtn').textContent = isEn ? '🎲 New Values' : '🎲 වෙනත් අගයන්';
    document.getElementById('rbPracticeAgainBtn').textContent = isEn
        ? '🎲 New Values (Practise Same Level)'
        : '🎲 වෙනත් අගයන් (එම තරු මට්ටමේම පුහුණු වන්න)';
    document.getElementById('rbNextLevelBtn').textContent = isEn
        ? '➡️ Go to Next Level'
        : '➡️ ඊළඟ මට්ටමට යන්න';

    document.getElementById('problemTitle').innerHTML = prob.title;
    document.getElementById('problemText').innerHTML = prob.text;
    document.getElementById('instructionNote').innerHTML = isEn
        ? '✍️ Instructions: Timer is running from the moment the problem appeared! Type your whole-number answers below. Complete all questions to earn your Star!'
        : '✍️ උපදෙස්: ප්‍රශ්නය දිස් වූ මොහොතේ සිට කාලය ගණනය වෙමින් පවතී! පූර්ණ සංඛ්‍යාමය පිළිතුරු ඇතුළත් කර මෙම මට්ටමේ තරුව (⭐) දිනාගන්න.';

    document.getElementById('scoreCard').classList.remove('show');
    document.getElementById('alertMsg').style.display = 'none';

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.textContent = isEn ? '✅ Check Answers' : '✅ පිළිතුරු පරීක්ෂා කරන්න';
    submitBtn.className = 'act-btn btn-submit'; submitBtn.disabled = false; submitBtn.style.opacity = '1'; submitBtn.style.cursor = 'pointer';
    document.getElementById('resetBtn').textContent = isEn ? '🔄 Clear Answers' : '🔄 පිළිතුරු මකන්න';

    document.getElementById('questionsContainer').innerHTML = prob.questions.map((q, i) => `
        <div class="question-card" id="qCard-${i}">
            <div class="q-header-row">
                <div class="question-text">${q.text}</div>
                <div class="q-timer-badge" id="qTimer-${i}">⏱️ ${formatTime(0, currentLang)}</div>
            </div>
            <div class="short-answer-group">
                ${q.prefix ? `<span class="currency-prefix">${q.prefix}</span>` : ''}
                <input type="text" class="short-answer-input" id="qInput-${i}" placeholder="${isEn ? 'Type whole number' : 'පූර්ණ සංඛ්‍යාව ටයිප් කරන්න'}" onfocus="setActiveQuestion(${i})" oninput="onInputTyping(${i})" onkeydown="handleKey(event, ${i})" autocomplete="off">
                ${q.suffix ? `<span class="unit-suffix">${q.suffix}</span>` : ''}
            </div>
            <div class="explanation-box" id="exp-${i}"></div>
        </div>
    `).join('');
    updateTimersUI();

    if (autoStart) startRbProblemSession();
}

function selectProblem(slotIdx, useDefault) {
    currentProbSlot = slotIdx;
    activeProbData = generateRbProblemData(currentLang, slotIdx, useDefault);
    renderProblemUI(false);
}

function practiceSameLevelNewValues() {
    activeProbData = generateRbProblemData(currentLang, currentProbSlot, false);
    renderProblemUI(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToNextRbLevel() {
    const nextSlot = (currentProbSlot + 1) % 4;
    selectProblem(nextSlot, true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function randomizeCurrentProblem() {
    activeProbData = generateRbProblemData(currentLang, currentProbSlot, false);
    renderProblemUI(true);
}

function resetCurrentAnswers() { renderProblemUI(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function onInputTyping(i) { document.getElementById('alertMsg').style.display = 'none'; setActiveQuestion(i); const inp = document.getElementById(`qInput-${i}`); if (inp.classList.contains('input-wrong')) inp.classList.remove('input-wrong'); }
function handleKey(e, i) { if (e.key === 'Enter') { e.preventDefault(); for (let next = i + 1; next < activeProbData.questions.length; next++) { if (!qSolved[next]) { document.getElementById(`qInput-${next}`).focus(); return; } } checkAnswers(); } }

function checkAnswers() {
    const isEn = (currentLang === 'en'), prob = activeProbData, totalQ = prob.questions.length;
    for (let i = 0; i < totalQ; i++) {
        const inp = document.getElementById(`qInput-${i}`);
        if (!qSolved[i] && inp.value.trim() === '') {
            const alertBox = document.getElementById('alertMsg');
            alertBox.textContent = isEn ? `Please enter your answer for question (${i + 1}) before checking!` : `කරුණාකර පිළිතුරු පරීක්ෂා කිරීමට පෙර (${i + 1}) වන ප්‍රශ්නය සඳහා පිළිතුර ඇතුළත් කරන්න!`;
            alertBox.style.display = 'block'; alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); inp.focus(); return;
        }
    }
    let score = 0, firstWrongIdx = -1;
    prob.questions.forEach((q, i) => {
        const inp = document.getElementById(`qInput-${i}`), expBox = document.getElementById(`exp-${i}`), card = document.getElementById(`qCard-${i}`);
        if (qSolved[i]) { score++; return; }
        const userVal = parseShortAnswer(inp.value);
        if (!isNaN(userVal) && Math.abs(userVal - q.correctValue) < 0.001) {
            score++; qSolved[i] = true; inp.disabled = true; inp.classList.remove('input-wrong'); inp.classList.add('input-correct'); card.classList.remove('active-q');
            expBox.className = 'explanation-box show is-correct';
            expBox.innerHTML = `<div class="status-badge correct">${isEn ? '✔ Correct!' : '✔ නිවැරදියි!'} (${formatTime(qSeconds[i], currentLang)})</div><div>${q.explanation}</div>`;
        } else {
            if (firstWrongIdx === -1) firstWrongIdx = i;
            inp.classList.remove('input-correct'); inp.classList.add('input-wrong'); expBox.className = 'explanation-box show is-hint';
            expBox.innerHTML = `<div class="status-badge wrong">${isEn ? '✘ Incorrect — Try correcting this step!' : '✘ වැරදියි — පහත උපදෙස් අනුව නිවැරදි කරන්න!'}</div><span class="hint-title">${q.hint}</span>`;
        }
    });
    document.getElementById('liveScoreDisplay').textContent = `${score} / ${totalQ}`;
    const submitBtn = document.getElementById('submitBtn'), scoreCard = document.getElementById('scoreCard');
    if (score === totalQ) {
        stopMasterTimer(); activeQIndex = -1; updateTimersUI();

        const isNewStar = awardRbStar(currentProbSlot);
        updateRbStarBarUI();
        buildMediumTabs();

        const earnedStars = getRbStarCount();
        const totalTimeStr = document.getElementById('totalTimeDisplay').textContent;
        const rewardBadge = document.getElementById('rbRewardBadge');

        rewardBadge.textContent = isNewStar
            ? (isEn ? `🌟 New Star Earned! (${earnedStars} / 4 Stars)` : `🌟 සුබ පැතුම්! ඔබට නව තරුවක් හිමි විය! (${earnedStars} / 4 තරු)`)
            : (isEn ? `⭐ Star Level Maintained! (${earnedStars} / 4 Stars)` : `⭐ තරු මට්ටම තහවුරු කර ගන්නා ලදී! (${earnedStars} / 4 තරු)`);

        document.getElementById('scoreTitle').textContent = isEn ? '🎉 Congratulations! Level Completed' : '🎉 විශිෂ්ටයි! මෙම මට්ටම සම්පූර්ණයි';
        document.getElementById('scoreValue').textContent = `${score} / ${totalQ}`;
        document.getElementById('scoreMessage').textContent = isEn
            ? `Total time taken: ${totalTimeStr}. Choose "New Values" to practise this same star level again, or move to the next level!`
            : `මුළු ගත වූ කාලය: ${totalTimeStr}. මෙම තරු මට්ටමේම තවදුරටත් පුහුණු වීමට "වෙනත් අගයන්" තෝරන්න, නැතහොත් ඊළඟ මට්ටමට යන්න!`;

        const nextBtn = document.getElementById('rbNextLevelBtn');
        nextBtn.textContent = (currentProbSlot < 3)
            ? (isEn ? `➡️ Go to Level 0${currentProbSlot + 2}` : `➡️ 0${currentProbSlot + 2} වන මට්ටමට යන්න`)
            : (isEn ? '🔄 Restart from Level 01' : '🔄 01 වන මට්ටමේ සිට නැවත පුහුණු වන්න');

        scoreCard.classList.add('show'); scoreCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        submitBtn.textContent = isEn ? '🏆 Completed!' : '🏆 සම්පූර්ණයි!'; submitBtn.className = 'act-btn btn-submit'; submitBtn.disabled = true; submitBtn.style.opacity = '0.65'; submitBtn.style.cursor = 'not-allowed';
    } else {
        submitBtn.textContent = isEn ? '🔄 Re-check Corrected Answers' : '🔄 නිවැරදි කළ පිළිතුරු නැවත පරීක්ෂා කරන්න'; submitBtn.className = 'act-btn btn-recheck';
        if (firstWrongIdx !== -1) { const w = document.getElementById(`qInput-${firstWrongIdx}`); w.focus(); w.select(); setActiveQuestion(firstWrongIdx); }
    }
    updateTimersUI();
}

/* --- 5. සාමාන්‍ය පාඩම් Quiz Controller (General Lessons Engine) --- */
let currentLessonKey = 'L01', currentExIdx = 0, gqLang = 'si', activeLessonObj = null, activeExObj = null;
let gqSeconds = [], gqSolved = [], gqSelectedMcq = [], gqActiveQIndex = -1, gqTimerRunning = false, gqMasterTimer = null;

function openGeneralQuiz(lessonKey, lang) {
    if (typeof stopOlMasterTimer === 'function') stopOlMasterTimer();
    const olView = document.getElementById('olQuizView'); if (olView) olView.style.display = 'none';
    const olBackBtn = document.getElementById('headerBackToOlListBtn'); if (olBackBtn) olBackBtn.style.display = 'none';
    currentLessonKey = lessonKey;
    gqLang = lang || 'si';
    const tempLesson = getLessonExercises(lessonKey, gqLang);
    currentExIdx = getNextUnfinishedLessonEx(lessonKey, tempLesson.exercises.length);

    document.getElementById('mainHubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('reducingBalanceView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'block';
    document.getElementById('headerBackToHubBtn').style.display = 'none';
    document.getElementById('headerBackToLessonsBtn').style.display = 'inline-block';
    loadExerciseSlot(currentExIdx, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadExerciseSlot(exIdx, autoStart = false) {
    currentExIdx = exIdx;
    activeLessonObj = getLessonExercises(currentLessonKey, gqLang);
    if (currentExIdx >= activeLessonObj.exercises.length) currentExIdx = 0;
    activeExObj = activeLessonObj.exercises[currentExIdx];
    renderGeneralQuizUI(autoStart);
}

function switchGeneralMedium(lang) { if (gqLang === lang) return; gqLang = lang; loadExerciseSlot(currentExIdx, false); }
function randomizeGeneralQuiz() { loadExerciseSlot(currentExIdx, true); }
function practiceSameGqLevelNewValues() { loadExerciseSlot(currentExIdx, true); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function goToNextGqLevel() {
    const totalEx = activeLessonObj.exercises.length;
    const nextEx = (currentExIdx + 1) % totalEx;
    loadExerciseSlot(nextEx, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
function resetGeneralAnswers() { renderGeneralQuizUI(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }

function updateGqStarBarUI() {
    const isEn = (gqLang === 'en');
    const totalEx = activeLessonObj.exercises.length;
    const earned = getLessonStarCount(currentLessonKey, totalEx);
    document.getElementById('gqStarLabel').textContent = isEn ? '⭐ Lesson Star Level:' : '⭐ මෙම පාඩමේ තරු මට්ටම:';
    document.getElementById('gqStarsVisual').innerHTML = renderStarsHtml(earned, totalEx);
    document.getElementById('gqStarSummary').textContent = isEn
        ? `Stars Earned: ${earned} / ${totalEx}`
        : `උපයාගත් තරු: ${earned} / ${totalEx}`;

    const resetBtn = document.getElementById('gqResetStarsBtn');
    if (resetBtn) {
        resetBtn.textContent = isEn ? '🔄 Reset Stars' : '🔄 තරු Reset';
        resetBtn.disabled = (earned === 0);
    }
}

function resetCurrentLessonStars() {
    const isEn = (gqLang === 'en');
    const totalEx = activeLessonObj ? activeLessonObj.exercises.length : 2;
    if (getLessonStarCount(currentLessonKey, totalEx) === 0) return;
    const msg = isEn
        ? 'Are you sure you want to reset all earned stars for this lesson?'
        : 'මෙම පාඩමේ උපයාගත් සියලුම තරු Reset කිරීමට ඔබට විශ්වාසද?';
    if (!confirm(msg)) return;
    const data = loadStarData();
    if (data.lessons && data.lessons[currentLessonKey]) {
        delete data.lessons[currentLessonKey];
    }
    saveStarData(data);
    updateGlobalStarHeader();
    renderGeneralQuizUI(false);
}

function resetLessonStarsFromList(lessonNum) {
    const lesson = GRADE_11_LESSONS.find(l => l.num === lessonNum);
    if (!lesson) return;
    const msg = `${lesson.num} පාඩම (${lesson.title}) සඳහා උපයාගත් සියලුම තරු Reset කිරීමට ඔබට විශ්වාසද?`;
    if (!confirm(msg)) return;
    const data = loadStarData();
    if (lesson.quizzes) {
        lesson.quizzes.forEach(q => {
            if (q.type === 'reducingBalance') {
                data.rb = {};
            } else if (data.lessons && data.lessons[q.lessonKey]) {
                delete data.lessons[q.lessonKey];
            }
        });
    }
    saveStarData(data);
    updateGlobalStarHeader();
    openCategoryLessons('interactive');
}

function startGqProblemSession() {
    document.getElementById('gqStartGate').style.display = 'none';
    document.getElementById('gqActiveWorkspace').style.display = 'block';

    gqTimerRunning = true;
    gqActiveQIndex = 0;
    startGqMasterTimer();
    updateGqTimersUI();

    const firstInput = document.getElementById('gqInput-0');
    if (firstInput) {
        setGqActiveQuestion(0);
        firstInput.focus();
    } else {
        setGqActiveQuestion(0);
    }
}

function startGqMasterTimer() {
    if (gqMasterTimer) return;
    gqMasterTimer = setInterval(() => {
        if (gqTimerRunning && gqActiveQIndex !== -1 && !gqSolved[gqActiveQIndex]) { gqSeconds[gqActiveQIndex]++; updateGqTimersUI(); }
    }, 1000);
}

function stopGqMasterTimer() { gqTimerRunning = false; if (gqMasterTimer) { clearInterval(gqMasterTimer); gqMasterTimer = null; } }

function updateGqTimersUI() {
    let total = 0;
    for (let i = 0; i < gqSeconds.length; i++) {
        total += gqSeconds[i];
        const badge = document.getElementById(`gqTimer-${i}`);
        if (badge) {
            badge.textContent = '⏱️ ' + formatTime(gqSeconds[i], gqLang);
            badge.classList.remove('running', 'done');
            if (gqSolved[i]) badge.classList.add('done');
            else if (gqTimerRunning && i === gqActiveQIndex) badge.classList.add('running');
        }
    }
    document.getElementById('gqTotalTimeDisplay').textContent = formatTime(total, gqLang);
}

function setGqActiveQuestion(idx) {
    if (gqSolved[idx]) return;
    gqActiveQIndex = idx;
    document.querySelectorAll('#gqQuestionsContainer .question-card').forEach((card, i) => card.classList.toggle('active-q', i === idx && !gqSolved[i]));
    updateGqTimersUI();
}

function selectMcqOption(qIdx, optIdx) {
    if (gqSolved[qIdx]) return;
    document.getElementById('gqAlertMsg').style.display = 'none';
    setGqActiveQuestion(qIdx);
    gqSelectedMcq[qIdx] = optIdx;
    document.querySelectorAll(`#gqMcqGroup-${qIdx} .mcq-opt-btn`).forEach((btn, idx) => { btn.classList.remove('opt-wrong'); btn.classList.toggle('selected', idx === optIdx); });
}

function onGqInputTyping(i) {
    document.getElementById('gqAlertMsg').style.display = 'none';
    setGqActiveQuestion(i);
    const inp = document.getElementById(`gqInput-${i}`);
    if (inp && inp.classList.contains('input-wrong')) inp.classList.remove('input-wrong');
}

function handleGqKey(e, i) {
    if (e.key === 'Enter') {
        e.preventDefault();
        for (let next = i + 1; next < activeExObj.questions.length; next++) {
            if (!gqSolved[next]) {
                const nxtEl = document.getElementById(`gqInput-${next}`);
                if (nxtEl) { nxtEl.focus(); return; }
            }
        }
        checkGeneralAnswers();
    }
}

function renderGeneralQuizUI(autoStart = false) {
    stopGqMasterTimer();
    const isEn = (gqLang === 'en'), exData = activeExObj, totalQ = exData.questions.length;
    gqSeconds = new Array(totalQ).fill(0); gqSolved = new Array(totalQ).fill(false); gqSelectedMcq = new Array(totalQ).fill(-1); gqActiveQIndex = -1;

    document.getElementById('gqLangBtnSi').classList.toggle('active', !isEn);
    document.getElementById('gqLangBtnEn').classList.toggle('active', isEn);
    updateGqStarBarUI();

    document.getElementById('gqExerciseTabsContainer').innerHTML = activeLessonObj.exercises.map((ex, idx) => {
        const earned = hasLessonExStar(currentLessonKey, idx);
        const activeCls = (idx === currentExIdx) ? ('active' + (isEn ? ' en-active' : '')) : '';
        const starIcon = earned ? '⭐' : '☆';
        return `<button type="button" class="prob-tab ${activeCls}" onclick="loadExerciseSlot(${idx}, false)"><div class="prob-tab-top"><span class="prob-tab-num">${ex.tabNum}</span><span>${starIcon}</span></div><span class="prob-tab-name">${ex.tabName}</span></button>`;
    }).join('');

    const alreadyHasStar = hasLessonExStar(currentLessonKey, currentExIdx);
    document.getElementById('gqGateTitle').textContent = isEn
        ? `📘 ${exData.tabNum}: ${exData.tabName} ${alreadyHasStar ? '(⭐ Star Earned)' : ''}`
        : `📘 ${exData.tabNum}: ${exData.tabName} ${alreadyHasStar ? '(⭐ තරුව ලබාගෙන ඇත)' : ''}`;
    document.getElementById('gqGateDesc').innerHTML = isEn
        ? 'Click <strong>"Start Answering"</strong> below to reveal the problems. Complete all questions to earn a ⭐ Star for this level!'
        : 'පහත <strong>"පිළිතුරු සැපයීම අරඹන්න"</strong> මත click කළ පසු ප්‍රශ්න ප්‍රදර්ශනය වේ. සියලුම ප්‍රශ්න නිවැරදිව විසඳා මෙම මට්ටමට අදාළ ⭐ තරුව දිනාගන්න!';
    document.getElementById('gqBeginBtn').textContent = isEn ? '▶️ Start Answering' : '▶️ පිළිතුරු සැපයීම අරඹන්න';

    document.getElementById('gqStartGate').style.display = 'block';
    document.getElementById('gqActiveWorkspace').style.display = 'none';

    document.getElementById('gqMainTitle').textContent = isEn ? activeLessonObj.headingEn : activeLessonObj.headingSi;
    document.getElementById('gqBackBtnTop').textContent = isEn ? '🔙 Back to Lessons' : '🔙 පාඩම් ලැයිස්තුවට';
    document.getElementById('gqBackBtnBottom').textContent = isEn ? '🔙 Back to Lessons' : '🔙 පාඩම් ලැයිස්තුවට';
    document.getElementById('gqLblTotalTime').textContent = isEn ? '⏱️ Total Time:' : '⏱️ මුළු ගත වූ කාලය:';
    document.getElementById('gqLblScore').textContent = isEn ? '🎯 Score:' : '🎯 ලකුණු:';
    document.getElementById('gqLiveScoreDisplay').textContent = `0 / ${totalQ}`;

    document.getElementById('gqTopRandomBtn').textContent = isEn ? '🎲 New Values' : '🎲 වෙනත් අගයන්';
    document.getElementById('gqBottomRandomBtn').textContent = isEn ? '🎲 New Values' : '🎲 වෙනත් අගයන්';
    document.getElementById('gqPracticeAgainBtn').textContent = isEn
        ? '🎲 New Values (Practise Same Level)'
        : '🎲 වෙනත් අගයන් (එම තරු මට්ටමේම පුහුණු වන්න)';

    document.getElementById('gqOverviewTitle').textContent = `${exData.tabNum} — ${exData.tabName}`;
    document.getElementById('gqOverviewText').innerHTML = exData.overview;
    document.getElementById('gqInstructionNote').innerHTML = isEn
        ? '✍️ Instructions: Timer is running from the moment the questions appeared! Answer all questions to earn a ⭐ Star for this level.'
        : '✍️ උපදෙස්: ප්‍රශ්න දිස් වූ මොහොතේ සිට කාලය ගණනය වෙමින් පවතී! සියලුම ප්‍රශ්නවලට පිළිතුරු දී මෙම මට්ටමේ ⭐ තරුව දිනාගන්න.';

    document.getElementById('gqScoreCard').classList.remove('show');
    document.getElementById('gqAlertMsg').style.display = 'none';

    const submitBtn = document.getElementById('gqSubmitBtn');
    submitBtn.textContent = isEn ? '✅ Check Answers' : '✅ පිළිතුරු පරීක්ෂා කරන්න';
    submitBtn.className = 'act-btn btn-submit'; submitBtn.disabled = false; submitBtn.style.opacity = '1'; submitBtn.style.cursor = 'pointer';
    document.getElementById('gqResetBtn').textContent = isEn ? '🔄 Clear Answers' : '🔄 පිළිතුරු මකන්න';

    if (totalQ === 0) {
        document.getElementById('gqQuestionsContainer').innerHTML = `
            <div class="problem-card" style="text-align:center; border-left-color:#d97706;">
                <div class="problem-title">${isEn ? '📝 Ready to Add Assignments' : '📝 අලුත් පැවරුම් එක් කිරීමට සූදානම්'}</div>
                <div class="problem-text">${isEn ? 'No questions added to this slot yet. You can add questions in g11-lessons-data.js or link a new assignment file.' : 'මෙම ස්ථානයට තවමත් ප්‍රශ්න ඇතුළත් කර නැත. g11-lessons-data.js හරහා හෝ අලුත් පැවරුම් ගොනුවක් සම්බන්ධ කර මෙහි ගැටළු පහසුවෙන් එක් කළ හැක.'}</div>
            </div>
        `;
        submitBtn.style.display = 'none';
    } else {
        submitBtn.style.display = 'inline-block';
        document.getElementById('gqQuestionsContainer').innerHTML = exData.questions.map((q, i) => {
            let inputHtml = q.type === 'mcq'
                ? `<div class="mcq-options-grid" id="gqMcqGroup-${i}">${q.options.map((opt, oIdx) => `<button type="button" class="mcq-opt-btn" id="gqOpt-${i}-${oIdx}" onclick="selectMcqOption(${i}, ${oIdx})">${opt}</button>`).join('')}</div>`
                : `<div class="short-answer-group">${q.prefix ? `<span class="currency-prefix">${q.prefix}</span>` : ''}<input type="text" class="short-answer-input" id="gqInput-${i}" placeholder="${isEn ? 'Enter whole number' : 'පූර්ණ සංඛ්‍යාව ටයිප් කරන්න'}" onfocus="setGqActiveQuestion(${i})" oninput="onGqInputTyping(${i})" onkeydown="handleGqKey(event, ${i})" autocomplete="off">${q.suffix ? `<span class="unit-suffix">${q.suffix}</span>` : ''}</div>`;
            return `<div class="question-card" id="gqCard-${i}"><div class="q-header-row"><div style="flex:1;"><span class="q-exercise-badge">${q.ex}</span><div class="question-text">${q.text}</div></div><div class="q-timer-badge" id="gqTimer-${i}">⏱️ ${formatTime(0, gqLang)}</div></div>${inputHtml}<div class="explanation-box" id="gqExp-${i}"></div></div>`;
        }).join('');
    }
    updateGqTimersUI();

    if (autoStart) startGqProblemSession();
}

function checkGeneralAnswers() {
    const isEn = (gqLang === 'en'), exData = activeExObj, totalQ = exData.questions.length;
    if (totalQ === 0) return;
    for (let i = 0; i < totalQ; i++) {
        if (gqSolved[i]) continue;
        const q = exData.questions[i];
        if (q.type === 'mcq' && gqSelectedMcq[i] === -1) {
            const alertBox = document.getElementById('gqAlertMsg');
            alertBox.textContent = isEn ? `Please select an option for question (${i + 1}) before checking!` : `කරුණාකර පිළිතුරු පරීක්ෂා කිරීමට පෙර (${i + 1}) වන ප්‍රශ්නය සඳහා පිළිතුරක් තෝරන්න!`;
            alertBox.style.display = 'block'; alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
        } else if (q.type !== 'mcq') {
            const inp = document.getElementById(`gqInput-${i}`);
            if (inp.value.trim() === '') {
                const alertBox = document.getElementById('gqAlertMsg');
                alertBox.textContent = isEn ? `Please enter your answer for question (${i + 1}) before checking!` : `කරුණාකර පිළිතුරු පරීක්ෂා කිරීමට පෙර (${i + 1}) වන ප්‍රශ්නය සඳහා පිළිතුර ඇතුළත් කරන්න!`;
                alertBox.style.display = 'block'; alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); inp.focus(); return;
            }
        }
    }
    let score = 0, firstWrongIdx = -1;
    exData.questions.forEach((q, i) => {
        const expBox = document.getElementById(`gqExp-${i}`), card = document.getElementById(`gqCard-${i}`);
        if (gqSolved[i]) { score++; return; }
        if (q.type === 'mcq') {
            const chosen = gqSelectedMcq[i], opts = document.querySelectorAll(`#gqMcqGroup-${i} .mcq-opt-btn`);
            if (chosen === q.correctIdx) {
                score++; gqSolved[i] = true; card.classList.remove('active-q');
                opts.forEach((btn, idx) => { btn.disabled = true; btn.classList.remove('selected', 'opt-wrong'); if (idx === q.correctIdx) btn.classList.add('opt-correct'); });
                expBox.className = 'explanation-box show is-correct';
                expBox.innerHTML = `<div class="status-badge correct">${isEn ? '✔ Correct!' : '✔ නිවැරදියි!'} (${formatTime(gqSeconds[i], gqLang)})</div><div>${q.explanation}</div>`;
            } else {
                if (firstWrongIdx === -1) firstWrongIdx = i;
                opts.forEach((btn, idx) => { if (idx === chosen) btn.classList.add('opt-wrong'); });
                expBox.className = 'explanation-box show is-hint';
                expBox.innerHTML = `<div class="status-badge wrong">${isEn ? '✘ Incorrect — Try another option!' : '✘ වැරදියි — පහත උපදෙස් අනුව නිවැරදි පිළිතුර තෝරන්න!'}</div><span class="hint-title">${q.hint}</span>`;
            }
        } else {
            const inp = document.getElementById(`gqInput-${i}`), userVal = parseShortAnswer(inp.value);
            if (!isNaN(userVal) && Math.abs(userVal - q.correctValue) < 0.001) {
                score++; gqSolved[i] = true; inp.disabled = true; inp.classList.remove('input-wrong'); inp.classList.add('input-correct'); card.classList.remove('active-q');
                expBox.className = 'explanation-box show is-correct';
                expBox.innerHTML = `<div class="status-badge correct">${isEn ? '✔ Correct!' : '✔ නිවැරදියි!'} (${formatTime(gqSeconds[i], gqLang)})</div><div>${q.explanation}</div>`;
            } else {
                if (firstWrongIdx === -1) firstWrongIdx = i;
                inp.classList.remove('input-correct'); inp.classList.add('input-wrong'); expBox.className = 'explanation-box show is-hint';
                expBox.innerHTML = `<div class="status-badge wrong">${isEn ? '✘ Incorrect — Try correcting this step!' : '✘ වැරදියි — පහත උපදෙස් අනුව නිවැරදි කරන්න!'}</div><span class="hint-title">${q.hint}</span>`;
            }
        }
    });
    document.getElementById('gqLiveScoreDisplay').textContent = `${score} / ${totalQ}`;
    const submitBtn = document.getElementById('gqSubmitBtn'), scoreCard = document.getElementById('gqScoreCard');
    if (score === totalQ) {
        stopGqMasterTimer(); gqActiveQIndex = -1; updateGqTimersUI();

        const isNewStar = awardLessonExStar(currentLessonKey, currentExIdx);
        updateGqStarBarUI();

        document.getElementById('gqExerciseTabsContainer').innerHTML = activeLessonObj.exercises.map((ex, idx) => {
            const earned = hasLessonExStar(currentLessonKey, idx);
            const activeCls = (idx === currentExIdx) ? ('active' + (isEn ? ' en-active' : '')) : '';
            const starIcon = earned ? '⭐' : '☆';
            return `<button type="button" class="prob-tab ${activeCls}" onclick="loadExerciseSlot(${idx}, false)"><div class="prob-tab-top"><span class="prob-tab-num">${ex.tabNum}</span><span>${starIcon}</span></div><span class="prob-tab-name">${ex.tabName}</span></button>`;
        }).join('');

        const totalEx = activeLessonObj.exercises.length;
        const earnedCount = getLessonStarCount(currentLessonKey, totalEx);
        const rewardBadge = document.getElementById('gqRewardBadge');

        rewardBadge.textContent = isNewStar
            ? (isEn ? `🌟 New Star Earned! (${earnedCount} / ${totalEx} Stars)` : `🌟 සුබ පැතුම්! ඔබට නව තරුවක් හිමි විය! (${earnedCount} / ${totalEx} තරු)`)
            : (isEn ? `⭐ Star Level Maintained! (${earnedCount} / ${totalEx} Stars)` : `⭐ තරු මට්ටම තහවුරු කර ගන්නා ලදී! (${earnedCount} / ${totalEx} තරු)`);

        const totalTimeStr = document.getElementById('gqTotalTimeDisplay').textContent;
        document.getElementById('gqScoreTitle').textContent = isEn ? '🎉 Excellent! Level Completed' : '🎉 විශිෂ්ටයි! මෙම මට්ටම සම්පූර්ණයි';
        document.getElementById('gqScoreValue').textContent = `${score} / ${totalQ}`;
        document.getElementById('gqScoreMessage').textContent = isEn
            ? `Time taken: ${totalTimeStr}. Click "New Values" to practise this same star level again, or move to the next level!`
            : `මුළු ගත වූ කාලය: ${totalTimeStr}. මෙම තරු මට්ටමේම තවදුරටත් පුහුණු වීමට "වෙනත් අගයන්" තෝරන්න, නැතහොත් ඊළඟ මට්ටමට යන්න!`;

        const nextBtn = document.getElementById('gqNextLevelBtn');
        nextBtn.textContent = (currentExIdx + 1 < totalEx)
            ? (isEn ? `➡️ Go to Level 0${currentExIdx + 2}` : `➡️ 0${currentExIdx + 2} වන මට්ටමට යන්න`)
            : (isEn ? '🔄 Restart from Level 01' : '🔄 01 වන මට්ටමේ සිට නැවත පුහුණු වන්න');

        scoreCard.classList.add('show'); scoreCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        submitBtn.textContent = isEn ? '🏆 Completed!' : '🏆 සම්පූර්ණයි!'; submitBtn.className = 'act-btn btn-submit'; submitBtn.disabled = true; submitBtn.style.opacity = '0.65'; submitBtn.style.cursor = 'not-allowed';
    } else {
        submitBtn.textContent = isEn ? '🔄 Re-check Corrected Answers' : '🔄 නිවැරදි කළ පිළිතුරු නැවත පරීක්ෂා කරන්න'; submitBtn.className = 'act-btn btn-recheck';
        if (firstWrongIdx !== -1) { setGqActiveQuestion(firstWrongIdx); const w = document.getElementById(`gqInput-${firstWrongIdx}`); if (w) { w.focus(); w.select(); } }
    }
    updateGqTimersUI();
}

/* --- 6. පොදු Comment පද්ධතිය --- */
const COMMENTS_API_URL = "";
const COMMENTS_DEMO_KEY = "ganithagedara_g11_comments_demo_v1";
const COMMENT_IDENTITY_KEY = "ganithagedara_g11_comment_identity_v1";

function formatPublicAuthor(rawVal) {
    const val = (rawVal || "").trim();
    if (!val) return "🎓 11 ශ්‍රේණියේ සිසුවෙක්";
    if (val.includes("@")) {
        const prefix = val.split("@")[0].trim();
        return "📧 " + (prefix || "සිසුවෙක්");
    }
    return "👤 " + val.slice(0, 40);
}

function escapeHtmlText(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function renderCommentsList(comments) {
    const listEl = document.getElementById('commentsList');
    const badgeEl = document.getElementById('commentsCountBadge');
    if (!listEl || !badgeEl) return;

    const items = Array.isArray(comments) ? comments : [];
    badgeEl.textContent = `${items.length} ${items.length === 1 ? 'Comment' : 'Comments'}`;

    if (items.length === 0) {
        listEl.innerHTML = `<div class="comments-status-msg">තවමත් අදහස් කිසිවක් නොමැත. පළමු Comment එක ඔබ එක් කරන්න!</div>`;
        return;
    }

    listEl.innerHTML = items.map(c => `
        <div class="comment-item">
            <div class="comment-item-top">
                <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <span class="comment-author">${escapeHtmlText(c.author || '🎓 11 ශ්‍රේණියේ සිසුවෙක්')}</span>
                    <span class="comment-lesson-tag">${escapeHtmlText(c.lesson || 'පොදු අදහසක්')}</span>
                </div>
                <span class="comment-date">${escapeHtmlText(c.date || '')}</span>
            </div>
            <div class="comment-body">${escapeHtmlText(c.text || '')}</div>
        </div>
    `).join('');
}

async function loadPublicComments() {
    const savedIdentity = localStorage.getItem(COMMENT_IDENTITY_KEY);
    const idInput = document.getElementById('commentIdentityInput');
    if (idInput && savedIdentity && !idInput.value) {
        idInput.value = savedIdentity;
    }

    const setupBanner = document.getElementById('commentsSetupBanner');
    if (!COMMENTS_API_URL) {
        if (setupBanner) setupBanner.style.display = 'block';
        try {
            const local = JSON.parse(localStorage.getItem(COMMENTS_DEMO_KEY) || "[]");
            renderCommentsList(local);
        } catch (e) {
            renderCommentsList([]);
        }
        return;
    }

    if (setupBanner) setupBanner.style.display = 'none';
    try {
        const res = await fetch(COMMENTS_API_URL);
        const data = await res.json();
        renderCommentsList(data.comments || data || []);
    } catch (err) {
        document.getElementById('commentsList').innerHTML =
            `<div class="comments-status-msg">අදහස් පූරණය කිරීමේදී දෝෂයක් ඇතිවිය. පසුව නැවත උත්සාහ කරන්න.</div>`;
    }
}

async function submitPublicComment(e) {
    e.preventDefault();
    const idInput = document.getElementById('commentIdentityInput');
    const lessonSelect = document.getElementById('commentLessonSelect');
    const textInput = document.getElementById('commentTextInput');
    const btn = document.getElementById('postCommentBtn');

    const rawIdentity = idInput ? idInput.value.trim() : "";
    const text = textInput ? textInput.value.trim() : "";
    const lesson = lessonSelect ? lessonSelect.value : "පොදු අදහසක්";

    if (!text) return;
    if (rawIdentity) {
        localStorage.setItem(COMMENT_IDENTITY_KEY, rawIdentity);
    }

    const newComment = {
        author: formatPublicAuthor(rawIdentity),
        lesson: lesson,
        text: text,
        date: new Date().toLocaleDateString('si-LK', { year: 'numeric', month: 'short', day: 'numeric' })
    };

    btn.disabled = true;
    btn.textContent = "⏳ පළ වෙමින් පවතී...";

    if (!COMMENTS_API_URL) {
        let local = [];
        try { local = JSON.parse(localStorage.getItem(COMMENTS_DEMO_KEY) || "[]"); } catch (err) {}
        local.unshift(newComment);
        localStorage.setItem(COMMENTS_DEMO_KEY, JSON.stringify(local));
        renderCommentsList(local);
        textInput.value = "";
        btn.disabled = false;
        btn.textContent = "💬 Comment එක පළ කරන්න";
        return;
    }

    try {
        await fetch(COMMENTS_API_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(newComment)
        });
        textInput.value = "";
        await loadPublicComments();
    } catch (err) {
        alert("Comment එක යැවීමේදී දෝෂයක් ඇතිවිය. කරුණාකර නැවත උත්සාහ කරන්න.");
    } finally {
        btn.disabled = false;
        btn.textContent = "💬 Comment එක පළ කරන්න";
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateGlobalStarHeader();
    loadPublicComments();
});

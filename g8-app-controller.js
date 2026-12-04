/* =====================================================================
   8 ශ්‍රේණිය — පිටු පාලනය, තරු ප්‍රගතිය සහ අදහස් පද්ධතිය
   ගොනු නාමය: g8-app-controller.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ================= APPLICATION STATE & ENGINE (GRADE 8) =================
const STARS_STORAGE_KEY = 'ganithagedara_g8_stars_v1';
const COMMENTS_STORAGE_KEY = 'ganithagedara_g8_comments_demo_v1';
const COMMENT_IDENTITY_KEY = 'ganithagedara_g8_comment_identity_v1';

let globalMedium = 'si';
let currentCategory = 'interactive';
let currentTermFilter = 'all';
let starProgress = {};

let gqLesson = null;
let gqActiveIdx = 0;
let gqLang = 'si';
let gqQuestions = [];
let gqAnsweredCount = 0;
let gqCorrectCount = 0;
let gqTotalSeconds = 0;
let gqActiveQSeconds = 0;
let gqTimerId = null;
let gqStarted = false;
let gqSelectedMcq = {};

function safeGetStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        return fallback;
    }
}
function safeSetStorage(key, val) {
    try {
        localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
}

function getTotalExercisesCount() {
    return LESSONS_DATA.reduce((acc, l) => acc + l.subs.length, 0);
}

function loadStars() {
    starProgress = safeGetStorage(STARS_STORAGE_KEY, {});
}
function saveStars() {
    safeSetStorage(STARS_STORAGE_KEY, starProgress);
}

function isExerciseStarred(lessonId, subKey) {
    return Boolean(starProgress[lessonId] && starProgress[lessonId][subKey]);
}

function awardExerciseStar(lessonId, subKey) {
    if (!starProgress[lessonId]) starProgress[lessonId] = {};
    const already = Boolean(starProgress[lessonId][subKey]);
    starProgress[lessonId][subKey] = true;
    saveStars();
    updateGlobalStarBanner();
    return !already;
}

function countEarnedStars() {
    let total = 0;
    for (const l of LESSONS_DATA) {
        for (const s of l.subs) {
            if (isExerciseStarred(l.id, s.key)) total++;
        }
    }
    return total;
}

function countLessonStars(lesson) {
    let c = 0;
    for (const s of lesson.subs) {
        if (isExerciseStarred(lesson.id, s.key)) c++;
    }
    return c;
}

function updateGlobalStarBanner() {
    const earned = countEarnedStars();
    const total = getTotalExercisesCount();
    const el = document.getElementById('globalStarCount');
    if (el) el.textContent = `${earned} / ${total}`;
}

function showToast(msg) {
    const box = document.getElementById('toastNotification');
    if (!box) return;
    box.textContent = msg;
    box.classList.add('show');
    setTimeout(() => box.classList.remove('show'), 3200);
}

function setGlobalMedium(med) {
    globalMedium = med === 'en' ? 'en' : 'si';
    gqLang = globalMedium;
    const si = globalMedium === 'si';

    safeSetStorage('ganithagedara_g8_medium_v1', globalMedium);
    const hdrSw = document.getElementById('hdrSmartSwitch');
    if (hdrSw) hdrSw.setAttribute('data-medium', globalMedium);
    document.getElementById('hdrMedSi').classList.toggle('active', si);
    document.getElementById('hdrMedEn').classList.toggle('active', !si);

    document.getElementById('hdrTitle').textContent = si
        ? '8 ශ්‍රේණිය - Interactive Quizzes & Google Forms'
        : 'Grade 8 - Interactive Quizzes & Google Forms';
    document.getElementById('hdrSub').textContent = si
        ? 'ගණිතගෙදර • විෂය නිර්දේශයට අනුකූලව (1 - 30 පාඩම්)'
        : 'Ganitha Gedara • Aligned with National Syllabus (Lessons 1 - 30)';
    document.getElementById('navHomeBtn').textContent = si ? '🏠 මුල් පිටුවට' : '🏠 Home';
    document.getElementById('navMenuBtn').textContent = si ? '📂 ප්‍රධාන මෙනුව' : '📂 Main Menu';
    document.getElementById('navResetBtn').textContent = si ? '🏆 ප්‍රගතිය Reset කරන්න' : '🏆 Reset Progress';
    document.getElementById('globalStarLabel').textContent = si ? '⭐ මුළු තරු:' : '⭐ Total Stars:';
    document.getElementById('hdrMedLabel').textContent = si ? 'මාධ්‍යය:' : 'Medium:';

    document.getElementById('hubGoldTag').textContent = si ? 'අන්තර්ක්‍රියාකාරී ප්‍රශ්නාවලි' : 'Interactive Quizzes';
    document.getElementById('hubGoldTitle').textContent = si
        ? 'පාඩම් 30 සඳහාම Interactive HTML Quizzes'
        : 'Interactive HTML Quizzes for All 30 Lessons';
    document.getElementById('hubGoldDesc').textContent = si
        ? 'පෙළපොතේ සෑම අභ්‍යාසයකටම වෙනම ප්‍රශ්න 10 බැගින්! අහඹු ලෙස වෙනස් වන අගයන්, ඉඟි, පියවරෙන් පියවර පිළිතුරු සහ තරු (⭐) ප්‍රගතිය සමඟ පුහුණු වන්න.'
        : '10 randomized questions for every single textbook exercise! Practice with hints, step-by-step solutions, timers, and star (⭐) progression.';
    document.getElementById('hubGoldAction').textContent = si ? 'පාඩම් ලැයිස්තුවට පිවිසෙන්න ➔' : 'Open Lessons List ➔';

    document.getElementById('hubPurpleTag').textContent = 'Google Forms';
    document.getElementById('hubPurpleTitle').textContent = si ? 'Google Forms හරහා ඇගයීම්' : 'Assessments via Google Forms';
    document.getElementById('hubPurpleDesc').textContent = si
        ? '8 ශ්‍රේණියේ පාඩම් ආවරණය වන පරිදි සකසන ලද Google Forms ඇගයීම් වෙත පිවිස ඔබේ දැනුම පරීක්ෂා කරන්න.'
        : 'Access Google Forms assessments covering Grade 8 lessons to test your knowledge.';
    document.getElementById('hubPurpleAction').textContent = si ? 'Google Forms බලන්න ➔' : 'View Google Forms ➔';

    document.getElementById('btnBackToHub').textContent = si ? '🔙 ප්‍රධාන අංශ වෙත' : '🔙 Main Sections';
    document.getElementById('btnBackToLessons').textContent = si ? '⬅ පාඩම් ලැයිස්තුවට' : '⬅ Back to Lessons';
    document.getElementById('btnResetLessonStars').textContent = si ? '🗑️ පාඩමේ තරු Reset' : '🗑️ Reset Lesson Stars';
    document.getElementById('btnRegenLevel').textContent = si ? '🎲 වෙනත් අගයන්' : '🎲 New Numbers';

    document.getElementById('tfAll').textContent = si ? 'සියලුම (1 - 30)' : 'All (1 - 30)';
    document.getElementById('tf1').textContent = si ? '1 වාරය (1 - 10)' : 'Term 1 (1 - 10)';
    document.getElementById('tf2').textContent = si ? '2 වාරය (11 - 21)' : 'Term 2 (11 - 21)';
    document.getElementById('tf3').textContent = si ? '3 වාරය (22 - 30)' : 'Term 3 (22 - 30)';

    document.getElementById('lblTotalTime').textContent = si ? '⏱️ මුළු කාලය:' : '⏱️ Total Time:';
    document.getElementById('lblActiveQTime').textContent = si ? '⚡ සක්‍රිය ප්‍රශ්නය:' : '⚡ Active Question:';
    document.getElementById('lblProgress').textContent = si ? '📊 ප්‍රගතිය:' : '📊 Progress:';
    document.getElementById('gateTitle').textContent = si ? 'ප්‍රශ්න 10 සූදානම්!' : '10 Questions Ready!';
    document.getElementById('gateDesc').textContent = si
        ? 'පහත බොත්තම ඔබා පිළිතුරු සැපයීම අරඹන්න. කාල ගණකය එවිට ක්‍රියාත්මක වේ. ලකුණු 7/10 හෝ ඊට වැඩි නම් ⭐ තරුවක් හිමිවේ!'
        : 'Press the button below to begin answering. The timer will start then. Score 7/10 or higher to earn a ⭐ star!';
    document.getElementById('btnStartAnswering').textContent = si ? '▶ පිළිතුරු සැපයීම අරඹන්න' : '▶ Start Answering';

    document.getElementById('cmtTitle').textContent = si
        ? '💬 සිසුන්ගේ අදහස් හා ගැටලු (Comments & Questions)'
        : '💬 Student Comments & Questions';
    document.getElementById('cmtStorageNote').textContent = si ? 'ඔබගේ උපාංගයේ සුරැකේ' : 'Saved locally on your device';
    document.getElementById('cmtSubtitle').textContent = si
        ? '8 ශ්‍රේණියේ පාඩම් හෝ ප්‍රශ්නාවලි පිළිබඳ ඔබගේ අදහස්, ගැටලු හෝ යෝජනා මෙහි සටහන් කරන්න.'
        : 'Share your thoughts, questions, or suggestions about Grade 8 lessons and quizzes here.';
    document.getElementById('btnPostComment').textContent = si ? 'අදහස පළ කරන්න ➔' : 'Post Comment ➔';

    populateCommentTopics();
    renderComments();
    if (document.getElementById('lessonsListView').style.display === 'block') {
        renderLessonsList();
    }
    if (document.getElementById('generalQuizView').style.display === 'block' && gqLesson) {
        renderGeneralQuizHeaderAndTabs();
        loadGeneralLevel(gqActiveIdx);
    }
}

function showHub() {
    stopQuizTimer();
    document.getElementById('hubView').style.display = 'block';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCategory(cat) {
    currentCategory = cat;
    stopQuizTimer();
    document.getElementById('hubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'block';
    document.getElementById('generalQuizView').style.display = 'none';
    renderLessonsList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setTermFilter(term) {
    currentTermFilter = term;
    document.getElementById('tfAll').classList.toggle('active', term === 'all');
    document.getElementById('tf1').classList.toggle('active', term === '1');
    document.getElementById('tf2').classList.toggle('active', term === '2');
    document.getElementById('tf3').classList.toggle('active', term === '3');
    renderLessonsList();
}

function renderLessonsList() {
    const si = globalMedium === 'si';
    const isForm = currentCategory === 'forms';
    document.getElementById('listCatTitle').textContent = isForm
        ? (si ? '📝 Google Forms ඇගයීම් - 8 ශ්‍රේණිය (1 - 30 පාඩම්)' : '📝 Google Forms Assessments - Grade 8 (Lessons 1 - 30)')
        : (si ? '🎮 ස්වයං-පුහුණුවීම් (Self-Practice) - 8 ශ්‍රේණිය Interactive Quizzes' : '🎮 Self-Practice - Grade 8 Interactive Quizzes');

    const container = document.getElementById('lessonsContainer');
    const filtered = currentTermFilter === 'all'
        ? LESSONS_DATA
        : LESSONS_DATA.filter(l => String(l.term) === String(currentTermFilter));

    container.innerHTML = filtered.map(l => {
        const earned = countLessonStars(l);
        const total = l.subs.length;
        const lessonNum = l.id.replace('L', '');
        const termLabel = si ? `${lessonNum} පාඩම` : `Lesson ${lessonNum}`;
        const borderCls = isForm ? 'b-purple' : 'b-gold';
        const badgeCls = isForm ? 'badge-purple' : 'badge-gold';

        let bodyHtml = '';
        if (isForm) {
            bodyHtml = `
                <div class="sub-ex-list">
                    <div class="sub-ex-row">
                        <div class="sub-ex-info">
                            <span class="sub-ex-title">${si ? `${l.si} - Google Form ඇගයීම` : `${l.en} - Google Form Assessment`}</span>
                            <span class="sub-ex-desc">${si ? 'මාර්ගගත බහුවරණ ඇගයීම (නව කවුළුවකින් විවෘත වේ)' : 'Online multiple-choice assessment (opens in new tab)'}</span>
                        </div>
                        <div class="sub-ex-actions">
                            <button class="btn-ex-launch btn-ex-form" onclick="openGoogleForm('${l.id}')">
                                ${si ? 'Form විවෘත කරන්න ➔' : 'Open Form ➔'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        } else {
            const subRows = l.subs.map((s, idx) => {
                const starred = isExerciseStarred(l.id, s.key);
                const starIcon = starred ? '⭐' : '☆';
                const starCls = starred ? 'starred' : '';
                const btnCls = si ? 'btn-ex-launch' : 'btn-ex-launch btn-ex-en';
                const btnLabel = si ? '🚀 පුහුණු වන්න ➔' : '🌐 Start Quiz ➔';
                const rowDoneCls = starred ? 'completed-row' : '';
                return `
                    <div class="sub-ex-row ${rowDoneCls}">
                        <div class="sub-ex-info">
                            <span class="sub-ex-title">
                                <span class="sub-star-badge ${starCls}">${starIcon}</span>
                                ${si ? s.si : s.en}
                            </span>
                            <span class="sub-ex-desc">${si ? 'ප්‍රශ්න 10 | ස්වයංක්‍රීය අගයන් | ඉඟි සහ පියවරෙන් පියවර විසඳුම් | ගණිතගෙදර' : '10 Randomized Questions | Hints & Step-by-Step Solutions | Ganitha Gedara'}</span>
                        </div>
                        <div class="sub-ex-actions">
                            <button class="${btnCls}" onclick="openQuiz('${l.id}', ${idx})">${btnLabel}</button>
                        </div>
                    </div>
                `;
            }).join('');
            bodyHtml = `<div class="sub-ex-list">${subRows}</div>`;
        }

        return `
            <div class="lesson-card ${borderCls}">
                <div class="lesson-bg-num">${lessonNum}</div>
                <div class="lesson-card-content">
                    <div class="lesson-header">
                        <span class="lesson-badge ${badgeCls}">${termLabel}</span>
                        <span class="lesson-name">${si ? l.si : l.en}</span>
                        <span class="lesson-star-pill">⭐ ${earned} / ${total}</span>
                    </div>
                    ${bodyHtml}
                </div>
            </div>
        `;
    }).join('');
}

function openGoogleForm(lessonId) {
    const l = LESSONS_DATA.find(x => x.id === lessonId);
    const si = globalMedium === 'si';
    if (l && l.formUrl) {
        window.open(l.formUrl, '_blank', 'noopener');
    } else {
        showToast(si
            ? `${l ? l.si : lessonId} සඳහා Google Form සබැඳිය ළඟදීම එක් කෙරේ!`
            : `Google Form link for ${l ? l.en : lessonId} will be added soon!`);
    }
}

function openQuiz(lessonId, subIdx, lang) {
    const lesson = LESSONS_DATA.find(x => x.id === lessonId);
    if (!lesson) return;
    gqLesson = lesson;
    gqActiveIdx = Math.max(0, Math.min(subIdx, lesson.subs.length - 1));
    gqLang = lang || globalMedium;

    document.getElementById('hubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'block';


    renderGeneralQuizHeaderAndTabs();
    loadGeneralLevel(gqActiveIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToLessonsFromQuiz() {
    stopQuizTimer();
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'block';
    renderLessonsList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setGeneralLang(lang) {
    setGlobalMedium(lang);
}

function renderGeneralQuizHeaderAndTabs() {
    if (!gqLesson) return;
    const si = gqLang === 'si';
    document.getElementById('gqLessonHeading').textContent = si ? gqLesson.si : gqLesson.en;
    const activeSub = gqLesson.subs[gqActiveIdx];
    document.getElementById('gqStageTitle').textContent = si
        ? (activeSub.descSi ? `${activeSub.si} • ${activeSub.descSi}` : activeSub.si)
        : (activeSub.descEn ? `${activeSub.en} • ${activeSub.descEn}` : activeSub.en);

    const earned = countLessonStars(gqLesson);
    const total = gqLesson.subs.length;
    document.getElementById('gqLessonStarBar').innerHTML = si
        ? `⭐ මෙම පාඩමේ තරු: <strong>${earned} / ${total}</strong>`
        : `⭐ Lesson Stars: <strong>${earned} / ${total}</strong>`;

    const tabsEl = document.getElementById('gqTabs');
    tabsEl.innerHTML = gqLesson.subs.map((s, idx) => {
        const activeCls = idx === gqActiveIdx ? 'active' : '';
        const star = isExerciseStarred(gqLesson.id, s.key) ? '⭐' : '☆';
        return `<button class="quiz-tab-btn ${activeCls}" onclick="loadGeneralLevel(${idx})">${star} ${s.key}</button>`;
    }).join('');
}

function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function stopQuizTimer() {
    if (gqTimerId) {
        clearInterval(gqTimerId);
        gqTimerId = null;
    }
}

function startQuizAnswering() {
    gqStarted = true;
    document.getElementById('gqStartGate').style.display = 'none';
    document.getElementById('gqQuestionsWrap').style.display = 'block';
    stopQuizTimer();
    gqTimerId = setInterval(() => {
        gqTotalSeconds++;
        gqActiveQSeconds++;
        document.getElementById('gqTotalTimer').textContent = formatTimer(gqTotalSeconds);
        document.getElementById('gqActiveQTimer').textContent = formatTimer(gqActiveQSeconds);
    }, 1000);
}

function loadGeneralLevel(idx) {
    if (!gqLesson) return;
    stopQuizTimer();
    gqActiveIdx = idx;
    gqStarted = false;
    gqAnsweredCount = 0;
    gqCorrectCount = 0;
    gqTotalSeconds = 0;
    gqActiveQSeconds = 0;
    gqSelectedMcq = {};

    const sub = gqLesson.subs[idx];
    const genFn = G8_QUIZZES[sub.key];
    gqQuestions = genFn ? genFn(gqLang) : [];

    document.getElementById('gqTotalTimer').textContent = '00:00';
    document.getElementById('gqActiveQTimer').textContent = '00:00';
    document.getElementById('gqProgressPill').textContent = `0 / ${gqQuestions.length}`;
    document.getElementById('gqScoreCard').style.display = 'none';
    document.getElementById('gqStartGate').style.display = 'block';
    document.getElementById('gqQuestionsWrap').style.display = 'none';

    renderGeneralQuizHeaderAndTabs();
    renderQuestions();
}

function regenerateGeneralLevel() {
    loadGeneralLevel(gqActiveIdx);
    const si = gqLang === 'si';
    showToast(si ? '🎲 නව අගයන් සමඟ ප්‍රශ්න 10 සකසන ලදී!' : '🎲 Generated 10 questions with new numbers!');
}

function renderQuestions() {
    const si = gqLang === 'si';
    const wrap = document.getElementById('gqQuestionsWrap');
    wrap.innerHTML = gqQuestions.map((item, qIdx) => {
        const svgHtml = item.svg ? `<div class="q-svg-box">${item.svg}</div>` : '';
        let inputHtml = '';
        if (item.type === 'mcq') {
            const optsHtml = item.options.map((opt, oIdx) => `
                <button type="button" class="mcq-opt-btn" id="mcq_${qIdx}_${oIdx}" onclick="selectMcqOpt(${qIdx}, ${oIdx})">
                    ${String.fromCharCode(65 + oIdx)}. ${opt}
                </button>
            `).join('');
            inputHtml = `<div class="mcq-options">${optsHtml}</div>`;
        } else {
            inputHtml = `
                <div class="input-row">
                    <input type="text" class="ans-input" id="num_in_${qIdx}" placeholder="${si ? 'පිළිතුර ලියන්න...' : 'Enter answer...'}" onkeydown="if(event.key==='Enter')checkQuestion(${qIdx})">
                </div>
            `;
        }

        return `
            <div class="q-card" id="qcard_${qIdx}">
                <div class="q-num">${si ? `ප්‍රශ්නය ${qIdx + 1}` : `Question ${qIdx + 1}`}</div>
                <div class="q-text">${item.q}</div>
                ${svgHtml}
                ${inputHtml}
                <div class="q-actions">
                    <button type="button" class="btn-check" id="btn_chk_${qIdx}" onclick="checkQuestion(${qIdx})">
                        ${si ? 'පරීක්ෂා කරන්න ✓' : 'Check ✓'}
                    </button>
                    <button type="button" class="btn-hint" onclick="toggleHint(${qIdx})">
                        ${si ? '💡 ඉඟිය' : '💡 Hint'}
                    </button>
                </div>
                <div class="hint-box" id="hint_${qIdx}">${item.hint}</div>
                <div class="feedback-box" id="fb_${qIdx}"></div>
            </div>
        `;
    }).join('');
}

function selectMcqOpt(qIdx, oIdx) {
    const btnChk = document.getElementById(`btn_chk_${qIdx}`);
    if (btnChk && btnChk.disabled) return;
    gqSelectedMcq[qIdx] = oIdx;
    const q = gqQuestions[qIdx];
    for (let j = 0; j < q.options.length; j++) {
        const el = document.getElementById(`mcq_${qIdx}_${j}`);
        if (el) el.classList.toggle('selected', j === oIdx);
    }
}

function toggleHint(qIdx) {
    const h = document.getElementById(`hint_${qIdx}`);
    if (h) h.style.display = h.style.display === 'block' ? 'none' : 'block';
}

function checkQuestion(qIdx) {
    const q = gqQuestions[qIdx];
    const si = gqLang === 'si';
    const fb = document.getElementById(`fb_${qIdx}`);
    const card = document.getElementById(`qcard_${qIdx}`);
    const btnChk = document.getElementById(`btn_chk_${qIdx}`);
    if (!q || !fb || btnChk.disabled) return;

    let isCorrect = false;
    if (q.type === 'mcq') {
        const sel = gqSelectedMcq[qIdx];
        if (sel === undefined) {
            showToast(si ? 'කරුණාකර පිළිතුරක් තෝරන්න.' : 'Please select an option.');
            return;
        }
        isCorrect = sel === q.correctIdx;
        for (let j = 0; j < q.options.length; j++) {
            const el = document.getElementById(`mcq_${qIdx}_${j}`);
            if (!el) continue;
            el.disabled = true;
            if (j === q.correctIdx) el.classList.add('correct-opt');
            else if (j === sel && !isCorrect) el.classList.add('wrong-opt');
        }
    } else {
        const inp = document.getElementById(`num_in_${qIdx}`);
        const raw = (inp.value || '').trim().replace(/,/g, '');
        const val = Number(raw);
        if (!raw || Number.isNaN(val)) {
            showToast(si ? 'කරුණාකර වලංගු සංඛ්‍යාත්මක පිළිතුරක් ඇතුළත් කරන්න.' : 'Please enter a valid number.');
            return;
        }
        isCorrect = Math.abs(val - q.correctValue) <= (q.tol || 0.01);
        inp.disabled = true;
    }

    btnChk.disabled = true;
    gqAnsweredCount++;
    if (isCorrect) gqCorrectCount++;
    gqActiveQSeconds = 0;
    document.getElementById('gqActiveQTimer').textContent = '00:00';
    document.getElementById('gqProgressPill').textContent = `${gqAnsweredCount} / ${gqQuestions.length}`;

    card.classList.add(isCorrect ? 'solved-correct' : 'solved-wrong');
    fb.className = `feedback-box ${isCorrect ? 'fb-correct' : 'fb-wrong'}`;
    fb.style.display = 'block';
    const title = isCorrect ? (si ? '✅ නිවැරදියි!' : '✅ Correct!') : (si ? '❌ වැරදියි!' : '❌ Incorrect!');
    const ansText = q.type === 'mcq' ? q.options[q.correctIdx] : q.correctValue;
    fb.innerHTML = `<strong>${title}</strong> ${!isCorrect ? (si ? `නිවැරදි පිළිතුර: <b>${ansText}</b>. ` : `Correct answer: <b>${ansText}</b>. `) : ''}${q.exp}`;

    if (!isCorrect) {
        const h = document.getElementById(`hint_${qIdx}`);
        if (h) h.style.display = 'block';
    }

    if (gqAnsweredCount === gqQuestions.length) {
        finishQuiz();
    }
}

function finishQuiz() {
    stopQuizTimer();
    const si = gqLang === 'si';
    const sub = gqLesson.subs[gqActiveIdx];
    const passed = gqCorrectCount >= 7;
    let newlyEarned = false;
    if (passed) {
        newlyEarned = awardExerciseStar(gqLesson.id, sub.key);
        renderGeneralQuizHeaderAndTabs();
    }

    const card = document.getElementById('gqScoreCard');
    document.getElementById('gqScoreHeading').textContent = si ? '🎉 ප්‍රශ්නාවලිය අවසන්!' : '🎉 Quiz Complete!';
    document.getElementById('gqScoreValue').textContent = `${gqCorrectCount} / ${gqQuestions.length}`;
    document.getElementById('gqScoreSummary').textContent = si
        ? `ගත වූ මුළු කාලය: ${formatTimer(gqTotalSeconds)}`
        : `Total Time Taken: ${formatTimer(gqTotalSeconds)}`;

    const starEl = document.getElementById('gqScoreStarBanner');
    if (passed) {
        starEl.style.display = 'block';
        starEl.textContent = newlyEarned
            ? (si ? '🌟 සුබ පැතුම්! ඔබට මෙම අභ්‍යාසය සඳහා නව ⭐ තරුවක් හිමි විය!' : '🌟 Congratulations! You earned a new ⭐ star for this exercise!')
            : (si ? '⭐ විශිෂ්ටයි! ඔබ මෙම අභ්‍යාසයේ තරුව සුරක්ෂිතව තබා ගත්තා.' : '⭐ Great job! You kept your star for this exercise.');
    } else {
        starEl.style.display = 'none';
    }

    const hasNext = gqActiveIdx + 1 < gqLesson.subs.length;
    document.getElementById('gqScoreActions').innerHTML = `
        <button class="btn-score-action btn-score-retry" onclick="regenerateGeneralLevel()">
            ${si ? '🔄 නැවත පුහුණු වන්න' : '🔄 Practice Again'}
        </button>
        ${hasNext ? `<button class="btn-score-action btn-score-next" onclick="loadGeneralLevel(${gqActiveIdx + 1})">${si ? 'ඊළඟ අභ්‍යාසය ➔' : 'Next Exercise ➔'}</button>` : ''}
    `;

    card.style.display = 'block';
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function openResetAllModal() {
    const si = globalMedium === 'si';
    document.getElementById('modalAllTitle').textContent = si ? '⚠️ සියලුම තරු ප්‍රගතිය Reset කරන්නද?' : '⚠️ Reset All Star Progress?';
    document.getElementById('modalAllDesc').textContent = si
        ? 'මෙය කළහොත් 8 ශ්‍රේණියේ පාඩම් 30 තුළ ඔබ ලබාගත් සියලුම තරු (⭐) මැකී යනු ඇත.'
        : 'This will erase all ⭐ stars earned across all 30 Grade 8 lessons.';
    document.getElementById('btnCancelAll').textContent = si ? 'අවලංගු කරන්න' : 'Cancel';
    document.getElementById('btnConfirmAll').textContent = si ? 'ඔව්, Reset කරන්න' : 'Yes, Reset';
    document.getElementById('resetAllModal').style.display = 'flex';
}
function closeResetAllModal() {
    document.getElementById('resetAllModal').style.display = 'none';
}
function confirmResetAllStars() {
    starProgress = {};
    saveStars();
    updateGlobalStarBanner();
    closeResetAllModal();
    if (document.getElementById('lessonsListView').style.display === 'block') renderLessonsList();
    if (document.getElementById('generalQuizView').style.display === 'block') renderGeneralQuizHeaderAndTabs();
    const si = globalMedium === 'si';
    showToast(si ? 'සියලු තරු ප්‍රගතිය Reset කරන ලදී.' : 'All star progress has been reset.');
}

function openResetLessonModal() {
    if (!gqLesson) return;
    const si = globalMedium === 'si';
    document.getElementById('modalLessonTitle').textContent = si ? '⚠️ මෙම පාඩමේ තරු Reset කරන්නද?' : '⚠️ Reset Stars for This Lesson?';
    document.getElementById('modalLessonDesc').textContent = si
        ? `${gqLesson.si} පාඩමේ සියලු අභ්‍යාස සඳහා ලබාගත් තරු (⭐) මැකී යනු ඇත.`
        : `All ⭐ stars earned in ${gqLesson.en} will be cleared.`;
    document.getElementById('btnCancelLesson').textContent = si ? 'අවලංගු කරන්න' : 'Cancel';
    document.getElementById('btnConfirmLesson').textContent = si ? 'ඔව්, Reset කරන්න' : 'Yes, Reset';
    document.getElementById('resetLessonModal').style.display = 'flex';
}
function closeResetLessonModal() {
    document.getElementById('resetLessonModal').style.display = 'none';
}
function confirmResetLessonStars() {
    if (!gqLesson) return;
    delete starProgress[gqLesson.id];
    saveStars();
    updateGlobalStarBanner();
    closeResetLessonModal();
    renderGeneralQuizHeaderAndTabs();
    const si = globalMedium === 'si';
    showToast(si ? 'පාඩමේ තරු Reset කරන ලදී.' : 'Lesson stars have been reset.');
}

function populateCommentTopics() {
    const sel = document.getElementById('cmtTopic');
    if (!sel) return;
    const si = globalMedium === 'si';
    const current = sel.value;
    const opts = [`<option value="general">${si ? 'පොදු අදහසක් (General)' : 'General'}</option>`];
    for (const l of LESSONS_DATA) {
        opts.push(`<option value="${l.id}">${si ? l.si : l.en}</option>`);
    }
    sel.innerHTML = opts.join('');
    if (current) sel.value = current;
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function postPublicComment() {
    const si = globalMedium === 'si';
    const nameEl = document.getElementById('cmtName');
    const topicEl = document.getElementById('cmtTopic');
    const textEl = document.getElementById('cmtText');
    const name = (nameEl.value || '').trim();
    const text = (textEl.value || '').trim();
    if (!name || !text) {
        showToast(si ? 'කරුණාකර ඔබේ නම සහ අදහස ඇතුළත් කරන්න.' : 'Please enter both your name and comment.');
        return;
    }
    const comments = safeGetStorage(COMMENTS_STORAGE_KEY, []);
    comments.unshift({
        name,
        topic: topicEl.value || 'general',
        text,
        date: new Date().toLocaleDateString(si ? 'si-LK' : 'en-GB')
    });
    safeSetStorage(COMMENTS_STORAGE_KEY, comments.slice(0, 50));
    safeSetStorage(COMMENT_IDENTITY_KEY, name);
    textEl.value = '';
    renderComments();
    showToast(si ? 'ඔබේ අදහස සාර්ථකව පළ කරන ලදී!' : 'Your comment has been posted!');
}

function renderComments() {
    const listEl = document.getElementById('commentsList');
    const countEl = document.getElementById('cmtCountLabel');
    if (!listEl) return;
    const si = globalMedium === 'si';
    const comments = safeGetStorage(COMMENTS_STORAGE_KEY, []);
    if (countEl) {
        countEl.textContent = si ? `මුළු අදහස්: ${comments.length}` : `Total comments: ${comments.length}`;
    }
    if (!comments.length) {
        listEl.innerHTML = `<div class="comments-empty">${si ? 'තවමත් අදහස් කිසිවක් නොමැත. පළමු අදහස ඔබ එක් කරන්න!' : 'No comments yet. Be the first to share!'}</div>`;
        return;
    }
    listEl.innerHTML = comments.map(c => {
        const lesson = LESSONS_DATA.find(l => l.id === c.topic);
        const topicLabel = lesson ? (si ? lesson.si : lesson.en) : (si ? 'පොදු' : 'General');
        return `
            <div class="comment-card">
                <div class="comment-meta">
                    <div>
                        <span class="comment-author">${escapeHtml(c.name)}</span>
                        <span class="comment-topic-badge">${escapeHtml(topicLabel)}</span>
                    </div>
                    <span class="comment-date">${escapeHtml(c.date || '')}</span>
                </div>
                <div class="comment-body">${escapeHtml(c.text)}</div>
            </div>
        `;
    }).join('');
}

(function initGrade8Hub() {
    loadStars();
    updateGlobalStarBanner();
    const savedName = safeGetStorage(COMMENT_IDENTITY_KEY, '');
    if (savedName) {
        const nameEl = document.getElementById('cmtName');
        if (nameEl) nameEl.value = savedName;
    }
    const savedMed = safeGetStorage('ganithagedara_g8_medium_v1', 'si');
    setGlobalMedium(savedMed === 'en' ? 'en' : 'si');
    renderComments();
})();

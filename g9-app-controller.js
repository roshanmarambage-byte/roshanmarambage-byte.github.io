/* =====================================================================
   9 ශ්‍රේණිය — පිටු පාලනය, තරු ප්‍රගතිය සහ අදහස් පද්ධතිය
   ගොනු නාමය: g9-app-controller.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== 6. APPLICATION STATE & ENGINE ====================
const STARS_STORAGE_KEY = 'ganithagedara_g9_stars_v1';
const COMMENTS_DEMO_KEY = 'ganithagedara_g9_comments_demo_v1';
const COMMENT_IDENTITY_KEY = 'ganithagedara_g9_comment_identity_v1';

let globalMedium = 'si';
let activeCategory = 'interactive';
let activeTermFilter = 'all';
let starProgress = {};

let gqLesson = null;
let gqLevels = [];
let gqActiveIdx = 0;
let gqLang = 'si';
let gqQuestions = [];
let gqStarted = false;
let gqQuizSubmitted = false;
let gqAnsweredCount = 0;
let gqCorrectCount = 0;
let gqTotalSeconds = 0;
let gqActiveQSeconds = 0;
let gqCurrentQIdx = 0;
let gqTimerInterval = null;
const selectedMcqMap = {};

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

    safeSetStorage('ganithagedara_g9_medium_v1', globalMedium);
    const hdrSw = document.getElementById('hdrSmartSwitch');
    if (hdrSw) hdrSw.setAttribute('data-medium', globalMedium);
    document.getElementById('hdrMedSi').classList.toggle('active', si);
    document.getElementById('hdrMedEn').classList.toggle('active', !si);
    document.getElementById('gqLangSi').classList.toggle('active', si);
    document.getElementById('gqLangEn').classList.toggle('active', !si);

    document.getElementById('hdrTitle').textContent = si
        ? '9 ශ්‍රේණිය - Interactive Quizzes & Google Forms'
        : 'Grade 9 - Interactive Quizzes & Google Forms';
    document.getElementById('hdrSub').textContent = si
        ? 'ගණිතගෙදර • විෂය නිර්දේශයට අනුකූලව (1 - 28 පාඩම්)'
        : 'Ganitha Gedara • Aligned with National Syllabus (Lessons 1 - 28)';
    document.getElementById('navGradesBtn').textContent = si ? '← ශ්‍රේණි ලැයිස්තුවට' : '← Grades List';
    document.getElementById('navHomeBtn').textContent = si ? '🏠 මුල් පිටුවට' : '🏠 Home';
    document.getElementById('navMenuBtn').textContent = si ? '📂 ප්‍රධාන මෙනුව' : '📂 Main Menu';
    document.getElementById('navResetBtn').textContent = si ? '🏆 ප්‍රගතිය Reset කරන්න' : '🏆 Reset Progress';
    document.getElementById('globalStarLabel').textContent = si ? '⭐ මුළු තරු:' : '⭐ Total Stars:';
    document.getElementById('hdrMedLabel').textContent = si ? 'මාධ්‍යය:' : 'Medium:';

    document.getElementById('hubGoldTag').textContent = si ? 'අන්තර්ක්‍රියාකාරී ප්‍රශ්නාවලි' : 'Interactive Quizzes';
    document.getElementById('hubGoldTitle').textContent = si
        ? 'පාඩම් 28 සඳහාම Interactive HTML Quizzes'
        : 'Interactive HTML Quizzes for All 28 Lessons';
    document.getElementById('hubGoldDesc').textContent = si
        ? 'පෙළපොතේ සෑම අභ්‍යාසයකටම වෙනම ප්‍රශ්න 10 බැගින්! අහඹු ලෙස වෙනස් වන අගයන්, ඉඟි, පියවරෙන් පියවර පිළිතුරු සහ තරු (⭐) ප්‍රගතිය සමඟ පුහුණු වන්න.'
        : '10 randomized questions for every single textbook exercise! Practice with hints, step-by-step solutions, timers, and star (⭐) progression.';
    document.getElementById('hubGoldAction').textContent = si ? 'පාඩම් ලැයිස්තුවට පිවිසෙන්න ➔' : 'Open Lessons List ➔';

    document.getElementById('hubPurpleTag').textContent = 'Google Forms';
    document.getElementById('hubPurpleTitle').textContent = si ? 'Google Forms හරහා ඇගයීම්' : 'Assessments via Google Forms';
    document.getElementById('hubPurpleDesc').textContent = si
        ? '9 ශ්‍රේණියේ පාඩම් ආවරණය වන පරිදි සකසන ලද Google Forms ඇගයීම් වෙත පිවිස ඔබේ දැනුම පරීක්ෂා කරන්න.'
        : 'Access Google Forms assessments covering Grade 9 lessons to test your knowledge.';
    document.getElementById('hubPurpleAction').textContent = si ? 'Google Forms බලන්න ➔' : 'View Google Forms ➔';

    document.getElementById('btnBackToHub').textContent = si ? '⬅ ප්‍රධාන මෙනුවට' : '⬅ Main Menu';
    document.getElementById('btnBackToLessons').textContent = si ? '⬅ පාඩම් ලැයිස්තුවට' : '⬅ Back to Lessons';
    document.getElementById('btnResetLessonStars').textContent = si ? '🗑️ පාඩමේ තරු Reset' : '🗑️ Reset Lesson Stars';
    document.getElementById('btnRegenLevel').textContent = si ? '🎲 වෙනත් අගයන්' : '🎲 New Numbers';

    document.getElementById('tfAll').textContent = si ? 'සියලුම (1 - 28)' : 'All (1 - 28)';
    document.getElementById('tf1').textContent = si ? '1 වාරය (1 - 9)' : 'Term 1 (1 - 9)';
    document.getElementById('tf2').textContent = si ? '2 වාරය (10 - 20)' : 'Term 2 (10 - 20)';
    document.getElementById('tf3').textContent = si ? '3 වාරය (21 - 28)' : 'Term 3 (21 - 28)';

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
        ? '9 ශ්‍රේණියේ පාඩම් හෝ ප්‍රශ්නාවලි පිළිබඳ ඔබගේ අදහස්, ගැටලු හෝ යෝජනා මෙහි සටහන් කරන්න.'
        : 'Share your thoughts, questions, or suggestions about Grade 9 lessons and quizzes here.';
    document.getElementById('btnPostComment').textContent = si ? 'අදහස පළ කරන්න ➔' : 'Post Comment ➔';

    populateCommentTopics();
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
    document.getElementById('commentsSection').style.display = 'block';
}

function openCategory(cat) {
    activeCategory = cat;
    document.getElementById('hubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'block';
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('commentsSection').style.display = 'block';
    renderLessonsList();
}

function setTermFilter(term) {
    activeTermFilter = term;
    document.querySelectorAll('.term-pill').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.term === term);
    });
    renderLessonsList();
}

function renderLessonsList() {
    const si = globalMedium === 'si';
    const isInteractive = activeCategory === 'interactive';
    document.getElementById('listCatTitle').textContent = isInteractive
        ? (si ? '⚡ 9 ශ්‍රේණිය - අන්තර්ක්‍රියාකාරී ප්‍රශ්නාවලි (පාඩම් 1 - 28)' : '⚡ Grade 9 - Interactive Quizzes (Lessons 1 - 28)')
        : (si ? '📝 9 ශ්‍රේණිය - Google Forms ඇගයීම්' : '📝 Grade 9 - Google Forms Assessments');

    document.getElementById('termFilterBar').style.display = 'flex';
    const container = document.getElementById('lessonsContainer');
    const filtered = LESSONS_DATA.filter(l => activeTermFilter === 'all' || String(l.term) === activeTermFilter);

    container.innerHTML = filtered.map(lesson => {
        const earned = countLessonStars(lesson);
        const total = lesson.subs.length;
        const cardClass = isInteractive ? 'b-gold' : 'b-purple';
        const badgeClass = isInteractive ? 'badge-gold' : 'badge-purple';
        const lessonLabel = si ? `${lesson.num} පාඩම` : `Lesson ${lesson.num}`;
        const lessonName = si ? lesson.si : lesson.en;

        if (!isInteractive) {
            return `
                <div class="lesson-card ${cardClass}">
                    <div class="lesson-bg-num">${lesson.num}</div>
                    <div class="lesson-card-content">
                        <div class="lesson-header">
                            <span class="lesson-badge ${badgeClass}">${lessonLabel}</span>
                            <span class="lesson-name">${lessonName}</span>
                        </div>
                        <div class="sub-ex-list">
                            <div class="sub-ex-row">
                                <div class="sub-ex-info">
                                    <span class="sub-ex-title">${si ? 'මෙම පාඩම සඳහා Google Form ඇගයීම' : 'Google Form Assessment for this Lesson'}</span>
                                    <span class="sub-ex-desc">${si ? 'මාර්ගගත බහුවරණ ඇගයීම (නව කවුළුවකින් විවෘත වේ)' : 'Online multiple-choice assessment (opens in new tab)'}</span>
                                </div>
                                <div class="sub-ex-actions">
                                    <button type="button" class="btn-ex-launch btn-ex-form" onclick="openGoogleForm('${lesson.id}')">${si ? 'Form විවෘත කරන්න ➔' : 'Open Form ➔'}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        const rowsHtml = lesson.subs.map((sub, idx) => {
            const starred = isExerciseStarred(lesson.id, sub.key);
            const starIcon = starred ? '⭐' : '☆';
            const titleText = si ? sub.si : sub.en;
            return `
                <div class="sub-ex-row ${starred ? 'completed-row' : ''}">
                    <div class="sub-ex-info">
                        <span class="sub-ex-title">
                            <span class="sub-star-badge ${starred ? 'starred' : ''}">${starIcon}</span>
                            <span class="sub-badge">${sub.key}</span>
                            <span>${titleText}</span>
                        </span>
                        <span class="sub-ex-desc">${si ? 'ප්‍රශ්න 10 | ස්වයංක්‍රීය අගයන් | ඉඟි සහ පියවරෙන් පියවර විසඳුම් | ගණිතගෙදර' : '10 Randomized Questions | Hints & Step-by-Step Solutions | Ganitha Gedara'}</span>
                    </div>
                    <div class="sub-ex-actions">
                        <button type="button" class="btn-ex-launch" onclick="openQuiz('${lesson.id}', ${idx}, 'si')">සිංහල ➔</button>
                        <button type="button" class="btn-ex-launch btn-ex-en" onclick="openQuiz('${lesson.id}', ${idx}, 'en')">English ➔</button>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="lesson-card ${cardClass}">
                <div class="lesson-bg-num">${lesson.num}</div>
                <div class="lesson-card-content">
                    <div class="lesson-header">
                        <span class="lesson-badge ${badgeClass}">${lessonLabel}</span>
                        <span class="lesson-name">${lessonName}</span>
                        <span class="lesson-star-pill">⭐ ${earned} / ${total}</span>
                    </div>
                    <div class="sub-ex-list">${rowsHtml}</div>
                </div>
            </div>
        `;
    }).join('');
}

function openGoogleForm(lessonId) {
    const lesson = LESSONS_DATA.find(l => l.id === lessonId);
    const si = globalMedium === 'si';
    if (lesson && lesson.formUrl) {
        window.open(lesson.formUrl, '_blank', 'noopener');
    } else {
        showToast(si ? 'මෙම පාඩමේ Google Form සබැඳිය ළඟදීම එක් කෙරේ!' : 'Google Form link for this lesson will be added soon!');
    }
}

function openQuiz(lessonId, subIdx, lang) {
    const lesson = LESSONS_DATA.find(l => l.id === lessonId);
    if (!lesson) return;
    gqLesson = lesson;
    gqLevels = lesson.subs;
    gqActiveIdx = subIdx || 0;
    gqLang = lang || globalMedium;
    globalMedium = gqLang;

    document.getElementById('gqLangSi').classList.toggle('active', gqLang === 'si');
    document.getElementById('gqLangEn').classList.toggle('active', gqLang === 'en');
    document.getElementById('hubView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'none';
    document.getElementById('generalQuizView').style.display = 'block';
    document.getElementById('commentsSection').style.display = 'none';

    renderGeneralQuizHeaderAndTabs();
    loadGeneralLevel(gqActiveIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToLessonsFromQuiz() {
    stopQuizTimer();
    document.getElementById('generalQuizView').style.display = 'none';
    document.getElementById('lessonsListView').style.display = 'block';
    document.getElementById('commentsSection').style.display = 'block';
    renderLessonsList();
}

function setGeneralLang(lang) {
    setGlobalMedium(lang);
}

function renderGeneralQuizHeaderAndTabs() {
    if (!gqLesson) return;
    const si = gqLang === 'si';
    document.getElementById('gqLessonHeading').textContent = si
        ? `${gqLesson.num} පාඩම: ${gqLesson.si}`
        : `Lesson ${gqLesson.num}: ${gqLesson.en}`;

    const tabsHtml = gqLevels.map((sub, idx) => {
        const starred = isExerciseStarred(gqLesson.id, sub.key);
        const activeCls = idx === gqActiveIdx ? 'active' : '';
        const compCls = starred ? 'completed-tab' : '';
        return `<button type="button" class="quiz-tab-btn ${activeCls} ${compCls}" onclick="loadGeneralLevel(${idx})">${starred ? '⭐ ' : ''}${sub.key}</button>`;
    }).join('');
    document.getElementById('gqTabs').innerHTML = tabsHtml;

    const earned = countLessonStars(gqLesson);
    const starsSlots = gqLevels.map(s => isExerciseStarred(gqLesson.id, s.key) ? '⭐' : '☆').join(' ');
    document.getElementById('gqLessonStarBar').innerHTML = `
        <span>${si ? 'මෙම පාඩමේ තරු ප්‍රගතිය:' : 'Lesson Star Progress:'} ${earned} / ${gqLevels.length}</span>
        <span class="star-slot-row">${starsSlots}</span>
    `;
}

function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function stopQuizTimer() {
    if (gqTimerInterval) {
        clearInterval(gqTimerInterval);
        gqTimerInterval = null;
    }
}

function startQuizAnswering() {
    if (gqStarted) return;
    gqStarted = true;
    document.getElementById('gqStartGate').style.display = 'none';
    document.getElementById('gqQuestionsWrap').style.display = 'block';
    stopQuizTimer();
    gqTimerInterval = setInterval(() => {
        gqTotalSeconds++;
        gqActiveQSeconds++;
        document.getElementById('gqTotalTimer').textContent = formatTimer(gqTotalSeconds);
        document.getElementById('gqActiveQTimer').textContent = formatTimer(gqActiveQSeconds);
    }, 1000);
}

function loadGeneralLevel(idx) {
    if (!gqLesson || idx < 0 || idx >= gqLevels.length) return;
    gqActiveIdx = idx;
    const sub = gqLevels[idx];
    const si = gqLang === 'si';

    stopQuizTimer();
    gqStarted = false;
    gqQuizSubmitted = false;
    gqAnsweredCount = 0;
    gqCorrectCount = 0;
    gqTotalSeconds = 0;
    gqActiveQSeconds = 0;
    gqCurrentQIdx = 0;
    for (const k in selectedMcqMap) delete selectedMcqMap[k];

    document.getElementById('gqTotalTimer').textContent = '00:00';
    document.getElementById('gqActiveQTimer').textContent = '00:00';
    document.getElementById('gqStageTitle').textContent = si ? sub.si : sub.en;
    document.getElementById('gqStartGate').style.display = 'block';
    document.getElementById('gqQuestionsWrap').style.display = 'none';
    document.getElementById('gqScoreCard').classList.remove('show');

    const generator = G9_QUIZZES[sub.key];
    gqQuestions = generator ? generator(gqLang) : [];
    document.getElementById('gqProgressPill').textContent = `0 / ${gqQuestions.length || 10}`;
    renderGeneralQuizHeaderAndTabs();
    renderQuestions();
}

function regenerateGeneralLevel() {
    loadGeneralLevel(gqActiveIdx);
    const si = gqLang === 'si';
    showToast(si ? '🎲 නව අගයන් සමඟ ප්‍රශ්න 10 සකසන ලදී!' : '🎲 Generated 10 questions with new values!');
}

function updateAnsweredProgress() {
    if (gqQuizSubmitted) return;
    let filled = 0;
    gqQuestions.forEach((q, idx) => {
        if (q.type === 'num') {
            const inp = document.getElementById(`qInput_${idx}`);
            if (inp && inp.value.trim() !== '') filled++;
        } else {
            if (selectedMcqMap[idx] !== undefined) filled++;
        }
    });
    gqAnsweredCount = filled;
    const pill = document.getElementById('gqProgressPill');
    if (pill) pill.textContent = `${filled} / ${gqQuestions.length}`;
}

function handleNumKeydown(e, idx) {
    if (e.key === 'Enter') {
        e.preventDefault();
        const nextInp = document.getElementById(`qInput_${idx + 1}`);
        if (nextInp) {
            nextInp.focus();
        } else {
            const btn = document.getElementById('btnCheckAllAnswers');
            if (btn) btn.focus();
        }
    }
}

function renderQuestions() {
    const wrap = document.getElementById('gqQuestionsWrap');
    const si = gqLang === 'si';
    const placeholder = si ? 'පිළිතුර ටයිප් කරන්න' : 'Type your answer';
    const hintLabel = si ? '💡 ඉඟිය' : '💡 Hint';
    const checkAllLabel = si ? '✅ සියලුම පිළිතුරු පරීක්ෂා කරන්න' : '✅ Check All Answers';

    const questionsHtml = gqQuestions.map((q, idx) => {
        const svgHtml = q.svg ? `<div class="q-svg-wrap">${q.svg}</div>` : '';
        let inputHtml = '';
        if (q.type === 'num') {
            inputHtml = `
                <div class="q-input-row">
                    <input type="number" step="any" class="q-text-input" id="qInput_${idx}" placeholder="${placeholder}" oninput="updateAnsweredProgress()" onkeydown="handleNumKeydown(event, ${idx})">
                    <button type="button" class="btn-hint" onclick="toggleHint(${idx})">${hintLabel}</button>
                </div>
            `;
        } else {
            const labels = ['A', 'B', 'C', 'D'];
            const optsHtml = q.options.map((opt, oIdx) => `
                <button type="button" class="mcq-opt-btn" id="qOpt_${idx}_${oIdx}" onclick="selectMcqOpt(${idx}, ${oIdx})">
                    <strong>${labels[oIdx]}.</strong> <span>${opt}</span>
                </button>
            `).join('');
            inputHtml = `
                <div class="mcq-options">${optsHtml}</div>
                <div class="q-input-row">
                    <button type="button" class="btn-hint" onclick="toggleHint(${idx})">${hintLabel}</button>
                </div>
            `;
        }
        return `
            <div class="q-card" id="qCard_${idx}">
                <div class="q-top-row">
                    <div class="q-title"><span class="q-num">Q${idx + 1}</span>${q.q}</div>
                </div>
                ${svgHtml}
                ${inputHtml}
                <div class="q-hint-box" id="qHint_${idx}"><strong>${si ? 'ඉඟිය:' : 'Hint:'}</strong> ${q.hint}</div>
                <div class="q-feedback" id="qFb_${idx}"></div>
                <div class="q-exp-box" id="qExp_${idx}"><strong>${si ? 'පැහැදිලි කිරීම:' : 'Explanation:'}</strong> ${q.exp}</div>
            </div>
        `;
    }).join('');

    const submitAllHtml = gqQuestions.length ? `
        <div style="text-align:center; margin:1.75rem 0 0.75rem;">
            <button type="button" class="btn-start-quiz" id="btnCheckAllAnswers" onclick="checkAllQuestions()">
                ${checkAllLabel}
            </button>
        </div>
    ` : '';

    wrap.innerHTML = questionsHtml + submitAllHtml;
}

function selectMcqOpt(qIdx, oIdx) {
    if (gqQuizSubmitted) return;
    selectedMcqMap[qIdx] = oIdx;
    for (let i = 0; i < 4; i++) {
        const btn = document.getElementById(`qOpt_${qIdx}_${i}`);
        if (btn) btn.classList.toggle('selected', i === oIdx);
    }
    updateAnsweredProgress();
}

function toggleHint(qIdx) {
    const box = document.getElementById(`qHint_${qIdx}`);
    if (box) box.classList.toggle('show');
}

function checkAllQuestions() {
    if (gqQuizSubmitted || !gqQuestions.length) return;
    const si = gqLang === 'si';

    // අවම වශයෙන් එක් පිළිතුරක්වත් ලබා දී ඇත්දැයි පරීක්ෂා කිරීම
    let anyAnswered = false;
    gqQuestions.forEach((q, idx) => {
        if (q.type === 'num') {
            const inp = document.getElementById(`qInput_${idx}`);
            if (inp && inp.value.trim() !== '') anyAnswered = true;
        } else if (selectedMcqMap[idx] !== undefined) {
            anyAnswered = true;
        }
    });

    if (!anyAnswered) {
        showToast(si ? 'කරුණාකර ප්‍රශ්නවලට පිළිතුරු සපයා පරීක්ෂා කරන්න.' : 'Please answer the questions before checking.');
        return;
    }

    gqQuizSubmitted = true;
    gqCorrectCount = 0;

    gqQuestions.forEach((q, qIdx) => {
        let isCorrect = false;

        if (q.type === 'num') {
            const inp = document.getElementById(`qInput_${qIdx}`);
            const raw = inp ? inp.value.trim() : '';
            if (raw !== '' && !Number.isNaN(Number(raw))) {
                const val = Number(raw);
                isCorrect = Math.abs(val - q.correctValue) <= (q.tol ?? 0.01);
            }
            if (inp) inp.disabled = true;
        } else {
            const chosen = selectedMcqMap[qIdx];
            isCorrect = chosen !== undefined && chosen === q.correctIdx;
            for (let i = 0; i < 4; i++) {
                const btn = document.getElementById(`qOpt_${qIdx}_${i}`);
                if (!btn) continue;
                btn.disabled = true;
                if (i === q.correctIdx) btn.classList.add('correct-opt');
                else if (i === chosen && !isCorrect) btn.classList.add('wrong-opt');
            }
        }

        if (isCorrect) gqCorrectCount++;

        const card = document.getElementById(`qCard_${qIdx}`);
        const fb = document.getElementById(`qFb_${qIdx}`);
        const exp = document.getElementById(`qExp_${qIdx}`);
        const hint = document.getElementById(`qHint_${qIdx}`);

        if (isCorrect) {
            card.classList.add('correct-card');
            fb.className = 'q-feedback show fb-ok';
            fb.textContent = si ? '✅ නිවැරදියි!' : '✅ Correct!';
        } else {
            card.classList.add('wrong-card');
            fb.className = 'q-feedback show fb-err';
            const ansText = q.type === 'num' ? q.correctValue : q.options[q.correctIdx];
            fb.textContent = si ? `❌ වැරදියි. නිවැරදි පිළිතුර: ${ansText}` : `❌ Incorrect. Correct answer: ${ansText}`;
            if (hint) hint.classList.add('show');
        }
        if (exp) exp.classList.add('show');
    });

    const checkAllBtn = document.getElementById('btnCheckAllAnswers');
    if (checkAllBtn) checkAllBtn.disabled = true;

    gqAnsweredCount = gqQuestions.length;
    document.getElementById('gqProgressPill').textContent = `${gqQuestions.length} / ${gqQuestions.length}`;
    finishQuiz();
}

function finishQuiz() {
    stopQuizTimer();
    const si = gqLang === 'si';
    const sub = gqLevels[gqActiveIdx];
    const scoreCard = document.getElementById('gqScoreCard');
    document.getElementById('gqScoreHeading').textContent = si ? '🎉 ප්‍රශ්නාවලිය අවසන්!' : '🎉 Quiz Complete!';
    document.getElementById('gqScoreValue').textContent = `${gqCorrectCount} / ${gqQuestions.length}`;
    document.getElementById('gqScoreSummary').textContent = si
        ? `ගත වූ මුළු කාලය: ${formatTimer(gqTotalSeconds)}`
        : `Total time taken: ${formatTimer(gqTotalSeconds)}`;

    const starBanner = document.getElementById('gqScoreStarBanner');
    if (gqCorrectCount >= 7) {
        const newlyEarned = awardExerciseStar(gqLesson.id, sub.key);
        starBanner.textContent = newlyEarned
            ? (si ? '⭐ සුබ පැතුම්! මෙම අභ්‍යාසය සඳහා නව තරුවක් හිමිවිය!' : '⭐ Congratulations! You earned a new star for this exercise!')
            : (si ? '⭐ විශිෂ්ටයි! ඔබගේ තරුව සුරැකිව පවතී.' : '⭐ Great job! Your star is saved.');
        renderGeneralQuizHeaderAndTabs();
    } else {
        starBanner.textContent = si
            ? '☆ තරුවක් ලබාගැනීමට ලකුණු 7/10 හෝ ඊට වැඩි විය යුතුය. නැවත උත්සාහ කරන්න!'
            : '☆ Score 7/10 or more to earn a star. Try again!';
    }

    const actionsEl = document.getElementById('gqScoreActions');
    let actionsHtml = '';
    if (gqActiveIdx + 1 < gqLevels.length) {
        const nextLabel = si ? `ඊළඟ අභ්‍යාසය (${gqLevels[gqActiveIdx + 1].key}) ➔` : `Next Exercise (${gqLevels[gqActiveIdx + 1].key}) ➔`;
        actionsHtml += `<button type="button" class="btn-score-next" onclick="loadGeneralLevel(${gqActiveIdx + 1})">${nextLabel}</button>`;
    }
    const retryLabel = si ? 'නැවත පුහුණු වන්න 🎲' : 'Practice Again 🎲';
    actionsHtml += `<button type="button" class="btn-score-retry" onclick="regenerateGeneralLevel()">${retryLabel}</button>`;
    actionsEl.innerHTML = actionsHtml;

    scoreCard.classList.add('show');
    scoreCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ==================== 7. MODALS & COMMENTS ====================
function openResetAllModal() {
    const si = globalMedium === 'si';
    document.getElementById('modalAllTitle').textContent = si ? '⚠️ සියලුම තරු ප්‍රගතිය Reset කරන්නද?' : '⚠️ Reset All Star Progress?';
    document.getElementById('modalAllDesc').textContent = si
        ? 'මෙය කළහොත් 9 ශ්‍රේණියේ පාඩම් 28 තුළ ඔබ ලබාගත් සියලුම තරු (⭐) මැකී යනු ඇත.'
        : 'This will clear all stars (⭐) earned across all 28 Grade 9 lessons.';
    document.getElementById('btnCancelAll').textContent = si ? 'අවලංගු කරන්න' : 'Cancel';
    document.getElementById('btnConfirmAll').textContent = si ? 'ඔව්, Reset කරන්න' : 'Yes, Reset All';
    document.getElementById('resetAllModal').classList.add('show');
}
function closeResetAllModal() {
    document.getElementById('resetAllModal').classList.remove('show');
}
function confirmResetAllStars() {
    starProgress = {};
    saveStars();
    updateGlobalStarBanner();
    closeResetAllModal();
    if (document.getElementById('lessonsListView').style.display === 'block') renderLessonsList();
    if (document.getElementById('generalQuizView').style.display === 'block') renderGeneralQuizHeaderAndTabs();
    showToast(globalMedium === 'si' ? 'සියලුම තරු ප්‍රගතිය Reset කරන ලදී.' : 'All star progress has been reset.');
}

function openResetLessonModal() {
    const si = globalMedium === 'si';
    document.getElementById('modalLessonTitle').textContent = si ? '⚠️ මෙම පාඩමේ තරු Reset කරන්නද?' : '⚠️ Reset Lesson Stars?';
    document.getElementById('modalLessonDesc').textContent = si
        ? 'මෙම පාඩමේ සියලු අභ්‍යාස සඳහා ලබාගත් තරු (⭐) මැකී යනු ඇත.'
        : 'All stars (⭐) earned in this lesson will be cleared.';
    document.getElementById('btnCancelLesson').textContent = si ? 'අවලංගු කරන්න' : 'Cancel';
    document.getElementById('btnConfirmLesson').textContent = si ? 'ඔව්, Reset කරන්න' : 'Yes, Reset';
    document.getElementById('resetLessonModal').classList.add('show');
}
function closeResetLessonModal() {
    document.getElementById('resetLessonModal').classList.remove('show');
}
function confirmResetLessonStars() {
    if (gqLesson && starProgress[gqLesson.id]) {
        delete starProgress[gqLesson.id];
        saveStars();
        updateGlobalStarBanner();
        renderGeneralQuizHeaderAndTabs();
    }
    closeResetLessonModal();
    showToast(globalMedium === 'si' ? 'මෙම පාඩමේ තරු Reset කරන ලදී.' : 'Lesson stars have been reset.');
}

function populateCommentTopics() {
    const sel = document.getElementById('cmtTopic');
    if (!sel) return;
    const si = globalMedium === 'si';
    const prev = sel.value;
    let opts = `<option value="General">${si ? 'පොදු අදහස් (General)' : 'General'}</option>`;
    for (const l of LESSONS_DATA) {
        const label = si ? `${l.num} පාඩම: ${l.si}` : `Lesson ${l.num}: ${l.en}`;
        opts += `<option value="${l.num}">${label}</option>`;
    }
    sel.innerHTML = opts;
    if (prev) sel.value = prev;
}

function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function postPublicComment() {
    const si = globalMedium === 'si';
    const nameEl = document.getElementById('cmtName');
    const topicEl = document.getElementById('cmtTopic');
    const textEl = document.getElementById('cmtText');
    const name = nameEl.value.trim();
    const text = textEl.value.trim();
    if (!name || !text) {
        showToast(si ? 'කරුණාකර ඔබේ නම සහ අදහස ඇතුළත් කරන්න.' : 'Please enter both your name and comment.');
        return;
    }
    safeSetStorage(COMMENT_IDENTITY_KEY, { name });
    const comments = safeGetStorage(COMMENTS_DEMO_KEY, []);
    comments.unshift({
        name,
        topic: topicEl.options[topicEl.selectedIndex].textContent,
        text,
        time: new Date().toLocaleString()
    });
    safeSetStorage(COMMENTS_DEMO_KEY, comments);
    textEl.value = '';
    renderComments();
    showToast(si ? 'ඔබේ අදහස සාර්ථකව පළ කරන ලදී!' : 'Your comment has been posted!');
}

function renderComments() {
    const comments = safeGetStorage(COMMENTS_DEMO_KEY, []);
    const si = globalMedium === 'si';
    const countEl = document.getElementById('cmtCountLabel');
    if (countEl) {
        countEl.textContent = si ? `මුළු අදහස්: ${comments.length}` : `Total comments: ${comments.length}`;
    }
    const listEl = document.getElementById('commentsList');
    if (!listEl) return;
    if (comments.length === 0) {
        listEl.innerHTML = `<div style="color:#64748b; font-size:0.9rem; padding:0.5rem 0;">${si ? 'තවමත් අදහස් පළ කර නොමැත. පළමු අදහස ඔබ එක් කරන්න!' : 'No comments yet. Be the first to share!'}</div>`;
        return;
    }
    listEl.innerHTML = comments.map(c => `
        <div class="comment-item">
            <div class="comment-meta">
                <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <span class="comment-author">${escapeHtml(c.name)}</span>
                    <span class="comment-topic-tag">${escapeHtml(c.topic)}</span>
                </div>
                <span class="comment-time">${escapeHtml(c.time)}</span>
            </div>
            <div class="comment-body">${escapeHtml(c.text)}</div>
        </div>
    `).join('');
}

// Initialize on load
(function initGrade9Hub() {
    loadStars();
    updateGlobalStarBanner();
    const savedIdentity = safeGetStorage(COMMENT_IDENTITY_KEY, null);
    if (savedIdentity && savedIdentity.name) {
        const nameEl = document.getElementById('cmtName');
        if (nameEl) nameEl.value = savedIdentity.name;
    }
    const savedMed = safeGetStorage('ganithagedara_g9_medium_v1', 'si');
    setGlobalMedium(savedMed === 'en' ? 'en' : 'si');
    renderComments();
})();

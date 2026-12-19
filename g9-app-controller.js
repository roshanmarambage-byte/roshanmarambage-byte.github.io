/* =====================================================================
   9 ශ්‍රේණිය — පිටු පාලනය, තරු ප්‍රගතිය සහ අදහස් පද්ධතිය
   ගොනු නාමය: g9-app-controller.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== 6. APPLICATION STATE & ENGINE ====================
const STARS_STORAGE_KEY = 'ganithagedara_g9_stars_v1';
const COMMENTS_DEMO_KEY = 'ganithagedara_g9_comments_demo_v1';
const COMMENT_IDENTITY_KEY = 'ganithagedara_g9_comment_identity_v1';

const G9_DEFAULT_FORM_URLS = {
    '01': 'https://docs.google.com/forms/d/1Ig_afAWdY5Ui8QS5kkrCHCb7JjYWbUmyxhjbJ2FoO4g/viewform'
};

function normalizeG9FormUrl(rawUrl) {
    if (!rawUrl) return '';
    return String(rawUrl).trim().replace(/\/edit(\?.*)?$/i, '/viewform$1');
}

function buildG9ExamTimerUrl(lesson, formUrl, mode = 'weekend') {
    const numStr = String(lesson && lesson.num ? lesson.num : '01').padStart(2, '0');
    const title = `9 ශ්‍රේණිය - ${numStr}. ${lesson.si} (${lesson.en})`;
    const params = new URLSearchParams({
        quiz: `g9_l${numStr}_t1`,
        title,
        mode,
        form: normalizeG9FormUrl(formUrl)
    });
    return `exam-timer.html?${params.toString()}`;
}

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
        ? 'පහත බොත්තම ඔබා පිළිතුරු සැපයීම

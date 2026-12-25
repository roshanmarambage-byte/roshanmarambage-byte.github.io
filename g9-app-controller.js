const GANITHAGEDARA_EXAM_PAGE_URL = 'exam.html';

function normalizeG9FormUrl(rawUrl) {
    if (!rawUrl) return '';
    return String(rawUrl).trim().replace(/\/edit(\?.*)?$/i, '/viewform$1');
}

function buildG9ExamTimerUrl(lesson, _formUrl, mode = 'weekend') {
    const numStr = String(lesson && lesson.num ? lesson.num : '01').padStart(2, '0');
    const title = `9 ශ්‍රේණිය - ${numStr}. ${lesson.si} (${lesson.en})`;
    const params = new URLSearchParams({
        grade: '9',
        quiz: `g9_l${numStr}_t1`,
        title,
        mode
    });
    return `${GANITHAGEDARA_EXAM_PAGE_URL}?${params.toString()}`;
}

function openG9WeekendExamHub() {
    const lesson01 = (typeof LESSONS_DATA !== 'undefined' && Array.isArray(LESSONS_DATA))
        ? LESSONS_DATA.find(l => String(l.num).padStart(2, '0') === '01' || l.id === 'l01')
        : null;
    const baseLesson = lesson01 || { num: '01', si: 'සංඛ්‍යා රටා', en: 'Number Patterns' };
    window.location.href = buildG9ExamTimerUrl(baseLesson, '', 'weekend');
}

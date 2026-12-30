/* =====================================================================
   9 ශ්‍රේණිය — පොදු Quiz Engine සහ SVG උපකාරක ශ්‍රිත
   ගොනු නාමය: g9-quiz-engine.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== 2. MATH & QUESTION BUILDER HELPERS ====================
function ri(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }
function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
function roundDec(v, d = 4) { return Math.round(v * Math.pow(10, d)) / Math.pow(10, d); }
function fracStr(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
}

function numQ(q, ans, hint, exp, svg = '', tol = 0.01) {
    return { type: 'num', q, correctValue: Number(ans), hint, exp, svg, tol };
}

function makeMCQ(q, correct, wrongs, hint, exp, svg = '') {
    const pool = [];
    const seen = new Set([String(correct)]);
    for (const w of wrongs) {
        const s = String(w);
        if (!seen.has(s)) {
            seen.add(s);
            pool.push(s);
        }
    }
    let guard = 1;
    while (pool.length < 3 && guard < 30) {
        const cand = typeof correct === 'number' ? String(correct + guard) : `${correct} (${guard})`;
        if (!seen.has(cand)) { seen.add(cand); pool.push(cand); }
        guard++;
    }
    const opts = shuffle([String(correct), ...pool.slice(0, 3)]);
    return {
        type: 'mcq',
        q,
        options: opts,
        correctIdx: opts.indexOf(String(correct)),
        hint,
        exp,
        svg
    };
}

function makeNumMCQ(q, correctVal, offsets, hint, exp, suffix = '', svg = '') {
    const cStr = `${correctVal}${suffix}`;
    const wrongs = [];
    for (const off of offsets) {
        const v = roundDec(correctVal + off, 4);
        if (v !== correctVal) wrongs.push(`${v}${suffix}`);
    }
    let k = 1;
    while (wrongs.length < 4 && k < 20) {
        const v = roundDec(correctVal + k * 2 + 1, 4);
        if (v !== correctVal) wrongs.push(`${v}${suffix}`);
        k++;
    }
    return makeMCQ(q, cStr, wrongs, hint, exp, svg);
}

// SVG helpers for Geometry & Diagrams
function svgWrap(inner, w = 320, h = 155) {
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="font-family:Inter,sans-serif;font-weight:700;">${inner}</svg>`;
}

function svgStraightLine(aLabel, bLabel) {
    return svgWrap(`
        <line x1="30" y1="115" x2="290" y2="115" stroke="#1e293b" stroke-width="3"/>
        <line x1="160" y1="115" x2="225" y2="35" stroke="#1e3a8a" stroke-width="3"/>
        <path d="M 130 115 A 30 30 0 0 1 179 92" fill="none" stroke="#d97706" stroke-width="2.5"/>
        <path d="M 183 96 A 26 26 0 0 1 190 115" fill="none" stroke="#16a34a" stroke-width="2.5"/>
        <text x="118" y="88" font-size="15" fill="#b45309">${aLabel}</text>
        <text x="200" y="103" font-size="15" fill="#15803d">${bLabel}</text>
    `, 320, 140);
}

function svgVertOpp(aLabel, bLabel) {
    return svgWrap(`
        <line x1="40" y1="120" x2="280" y2="30" stroke="#1e293b" stroke-width="3"/>
        <line x1="45" y1="30" x2="275" y2="120" stroke="#1e3a8a" stroke-width="3"/>
        <text x="85" y="79" font-size="15" fill="#b45309">${aLabel}</text>
        <text x="210" y="79" font-size="15" fill="#15803d">${bLabel}</text>
    `, 320, 145);
}

function svgParallel(ang1, ang2, kind) {
    let pos1 = [172, 42], pos2 = [132, 92];
    if (kind === 'corr') { pos1 = [175, 42]; pos2 = [135, 92]; }
    else if (kind === 'alt') { pos1 = [138, 68]; pos2 = [135, 92]; }
    else if (kind === 'allied') { pos1 = [168, 68]; pos2 = [135, 92]; }
    return svgWrap(`
        <line x1="35" y1="50" x2="285" y2="50" stroke="#1e293b" stroke-width="3"/>
        <line x1="35" y1="105" x2="285" y2="105" stroke="#1e293b" stroke-width="3"/>
        <polygon points="90,45 100,50 90,55" fill="#dc2626"/>
        <polygon points="90,100 100,105 90,110" fill="#dc2626"/>
        <line x1="195" y1="15" x2="110" y2="135" stroke="#1e3a8a" stroke-width="3"/>
        <text x="${pos1[0]}" y="${pos1[1]}" font-size="14" fill="#b45309">${ang1}</text>
        <text x="${pos2[0]}" y="${pos2[1]}" font-size="14" fill="#15803d">${ang2}</text>
    `, 320, 145);
}

function svgTriangle(a, b, c) {
    return svgWrap(`
        <polygon points="55,125 265,125 145,30" fill="#eff6ff" stroke="#1e3a8a" stroke-width="3"/>
        <text x="82" y="116" font-size="14" fill="#1e293b">${a}</text>
        <text x="215" y="116" font-size="14" fill="#1e293b">${b}</text>
        <text x="138" y="58" font-size="14" fill="#b45309">${c}</text>
    `, 320, 145);
}

function svgExtTriangle(a, b, ext) {
    return svgWrap(`
        <polygon points="45,120 205,120 120,30" fill="#eff6ff" stroke="#1e3a8a" stroke-width="3"/>
        <line x1="205" y1="120" x2="290" y2="120" stroke="#1e3a8a" stroke-width="3"/>
        <text x="72" y="112" font-size="14" fill="#1e293b">${a}</text>
        <text x="115" y="58" font-size="14" fill="#1e293b">${b}</text>
        <text x="220" y="110" font-size="14" fill="#dc2626">${ext}</text>
    `, 320, 145);
}

function svgRightTri(a, b, c) {
    return svgWrap(`
        <polygon points="75,120 235,120 75,30" fill="#fef3c7" stroke="#1e3a8a" stroke-width="3"/>
        <rect x="75" y="106" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>
        <text x="42" y="80" font-size="14" fill="#1e293b">${a}</text>
        <text x="145" y="138" font-size="14" fill="#1e293b">${b}</text>
        <text x="165" y="68" font-size="14" fill="#b45309">${c}</text>
    `, 320, 150);
}

function svgBearing(deg) {
    const rad = (deg - 90) * Math.PI / 180;
    const x2 = 160 + 52 * Math.cos(rad);
    const y2 = 85 + 52 * Math.sin(rad);
    return svgWrap(`
        <line x1="160" y1="85" x2="160" y2="20" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="155" y="15" font-size="13" fill="#0f172a">N</text>
        <line x1="160" y1="85" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#dc2626" stroke-width="3"/>
        <circle cx="160" cy="85" r="4" fill="#1e3a8a"/>
        <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4" fill="#dc2626"/>
        <text x="${(x2 + 6).toFixed(1)}" y="${(y2 + 4).toFixed(1)}" font-size="13" fill="#dc2626">B</text>
        <text x="145" y="102" font-size="13" fill="#1e3a8a">A (${String(deg).padStart(3,'0')}°)</text>
    `, 320, 150);
}

const G9_QUIZZES = {};

// ==================== 3. GRADE 9 WEEKEND EXAM TIMER BRIDGE ====================
const G9_EXAM_FORM_ID = '1Ig_afAWdY5Ui8QS5kkrCHCb7JjYWbUmyxhjbJ2FoO4g';
const G9_EXAM_FORM_URL = `https://docs.google.com/forms/d/${G9_EXAM_FORM_ID}/viewform?embedded=true`;

function buildG9ExamTimerUrl(options = {}) {
    const params = new URLSearchParams({
        quiz: options.quiz || 'g9_weekend_1',
        title: options.title || '9 ශ්‍රේණිය - සති අන්ත විභාගය (60:00)',
        mode: options.mode || 'weekend',
        form: options.form || G9_EXAM_FORM_URL
    });
    return `exam-timer.html?${params.toString()}`;
}

function bindG9ExamLinks(selector = '[data-g9-exam-link]', options = {}) {
    const href = buildG9ExamTimerUrl(options);
    document.querySelectorAll(selector).forEach(el => {
        if (el.tagName === 'A') {
            el.href = href;
        } else {
            el.addEventListener('click', () => {
                window.location.href = href;
            });
        }
    });
}

// පිටුව load වූ වහාම ස්වයංක්‍රීයව exam links සක්‍රීය කිරීම
document.addEventListener('DOMContentLoaded', () => {
    bindG9ExamLinks();
});

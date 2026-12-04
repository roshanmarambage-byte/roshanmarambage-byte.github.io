/* =====================================================================
   8 ශ්‍රේණිය — පොදු Quiz Engine සහ SVG උපකාරක ශ්‍රිත
   ගොනු නාමය: g8-quiz-engine.js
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
    if (n === 0) return '0';
    const g = gcd(n, d);
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
}
function mixedStr(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return String(n);
    if (Math.abs(n) < d) return `${n}/${d}`;
    const whole = Math.trunc(n / d);
    const rem = Math.abs(n % d);
    return rem === 0 ? String(whole) : `${whole} ${rem}/${d}`;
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

function svgWrap(inner, w = 320, h = 150) {
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="font-family:Inter,sans-serif;font-weight:700;">${inner}</svg>`;
}
function svgStraightLine(aLabel, bLabel) {
    return svgWrap(`
        <line x1="30" y1="115" x2="290" y2="115" stroke="#1e293b" stroke-width="3"/>
        <line x1="160" y1="115" x2="225" y2="35" stroke="#1e3a8a" stroke-width="3"/>
        <path d="M 130 115 A 30 30 0 0 1 179 92" fill="none" stroke="#d97706" stroke-width="2.5"/>
        <path d="M 183 96 A 26 26 0 0 1 190 115" fill="none" stroke="#16a34a" stroke-width="2.5"/>
        <text x="115" y="88" font-size="15" fill="#b45309">${aLabel}</text>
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
function svgTriangle(a, b, c) {
    return svgWrap(`
        <polygon points="55,125 265,125 145,30" fill="#eff6ff" stroke="#1e3a8a" stroke-width="3"/>
        <text x="82" y="116" font-size="14" fill="#1e293b">${a}</text>
        <text x="215" y="116" font-size="14" fill="#1e293b">${b}</text>
        <text x="138" y="58" font-size="14" fill="#b45309">${c}</text>
    `, 320, 145);
}
function svgQuad(a, b, c, d) {
    return svgWrap(`
        <polygon points="65,30 235,35 265,125 45,120" fill="#fef3c7" stroke="#1e3a8a" stroke-width="3"/>
        <text x="76" y="52" font-size="13" fill="#1e293b">${a}</text>
        <text x="206" y="55" font-size="13" fill="#1e293b">${b}</text>
        <text x="224" y="115" font-size="13" fill="#1e293b">${c}</text>
        <text x="64" y="112" font-size="13" fill="#b45309">${d}</text>
    `, 320, 145);
}

const G8_QUIZZES = {};

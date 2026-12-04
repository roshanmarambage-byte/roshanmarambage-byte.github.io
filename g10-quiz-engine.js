/* =====================================================================
   10 ශ්‍රේණිය — පොදු Quiz Engine සහ SVG උපකාරක ශ්‍රිත
   ගොනු නාමය: g10-quiz-engine.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const STARS_STORAGE_KEY = 'ganithagedara_g10_stars_v1';
const COMMENTS_API_URL = '';
const COMMENTS_DEMO_KEY = 'ganithagedara_g10_comments_demo_v1';
const COMMENT_IDENTITY_KEY = 'ganithagedara_g10_comment_identity_v1';
const PASSING_SCORE_FOR_STAR = 7;

function safeStorageGet(key, fallback) {
    try { const v = localStorage.getItem(key); return v !== null ? v : fallback; } catch (e) { return fallback; }
}
function safeStorageSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
}

let pendingConfirmAction = null;
function openConfirmModal(title, msg, onConfirm) {
    document.getElementById('ggModalTitle').textContent = title;
    document.getElementById('ggModalMessage').textContent = msg;
    pendingConfirmAction = onConfirm;
    document.getElementById('ggConfirmModal').classList.add('open');
}
function closeConfirmModal() {
    document.getElementById('ggConfirmModal').classList.remove('open');
    pendingConfirmAction = null;
}
document.getElementById('ggModalConfirmBtn').addEventListener('click', function() {
    const fn = pendingConfirmAction;
    closeConfirmModal();
    if (typeof fn === 'function') fn();
});
function showToast(msg) {
    const t = document.getElementById('ggToast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2600);
}

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = b; b = a % b; a = t; } return a || 1; }
function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
function simpFrac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    return [n / g, d / g];
}
function fmtFrac(n, d) {
    const [sn, sd] = simpFrac(n, d);
    if (sd === 1) return `${sn}`;
    return `${sn}/${sd}`;
}
function shuffleMcq(options, correctText) {
    const uniq = [];
    for (const o of options) {
        if (!uniq.includes(o)) uniq.push(o);
    }
    while (uniq.length < 4) {
        uniq.push(correctText + ' (' + uniq.length + ')');
    }
    const sliced = uniq.slice(0, 4);
    if (!sliced.includes(correctText)) sliced[0] = correctText;
    for (let i = sliced.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sliced[i], sliced[j]] = [sliced[j], sliced[i]];
    }
    return { options: sliced, correctIdx: sliced.indexOf(correctText) };
}
function buildNumQ(ex, text, ans, unit, hint, explain, svg) {
    return { ex, type: 'num', text, correctValue: Number(ans), unit: unit || '', hint, explain, svg: svg || '' };
}
function buildMcqQ(ex, text, options, correctText, hint, explain, svg) {
    const { options: opts, correctIdx } = shuffleMcq(options, correctText);
    return { ex, type: 'mcq', text, options: opts, correctIdx, hint, explain, svg: svg || '' };
}
function fmtSigned(c) { return c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`; }
function fmtLinear(m, c, varName) {
    const v = varName || 'x';
    const mPart = m === 1 ? v : (m === -1 ? `-${v}` : `${m}${v}`);
    if (c === 0) return mPart;
    return `${mPart} ${c > 0 ? '+' : '-'} ${Math.abs(c)}`;
}

// ==================== GEOGEBRA-STYLE EXACT SVG GEOMETRY HELPERS ====================
function ggPt(x, y, lbl, dx = 0, dy = -8) {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="#1d4ed8" stroke="#ffffff" stroke-width="1"/>` +
        (lbl ? `<text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle" font-family="Inter, Noto Sans Sinhala, sans-serif">${lbl}</text>` : '');
}

function ggAngleArc(cx, cy, rArc, a1Deg, a2Deg, label, color = '#d97706') {
    const rad = Math.PI / 180;
    let diff = ((a2Deg - a1Deg) % 360 + 360) % 360;
    if (diff === 0) diff = 360;
    if (Math.abs(diff - 90) < 0.5) {
        const s = Math.min(13, rArc * 0.72);
        const u1x = Math.cos(a1Deg * rad) * s, u1y = -Math.sin(a1Deg * rad) * s;
        const u2x = Math.cos(a2Deg * rad) * s, u2y = -Math.sin(a2Deg * rad) * s;
        const p1x = cx + u1x, p1y = cy + u1y;
        const p2x = cx + u1x + u2x, p2y = cy + u1y + u2y;
        const p3x = cx + u2x, p3y = cy + u2y;
        const mid = (a1Deg + diff / 2) * rad;
        const lx = cx + (s + 14) * Math.cos(mid), ly = cy - (s + 14) * Math.sin(mid) + 4;
        return `<polyline points="${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>` +
            (label ? `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="11" font-weight="800" fill="${color}" text-anchor="middle">${label}</text>` : '');
    }
    const x1 = cx + rArc * Math.cos(a1Deg * rad), y1 = cy - rArc * Math.sin(a1Deg * rad);
    const x2 = cx + rArc * Math.cos(a2Deg * rad), y2 = cy - rArc * Math.sin(a2Deg * rad);
    const largeArc = diff > 180 ? 1 : 0;
    const mid = (a1Deg + diff / 2) * rad;
    const labelR = rArc + (diff < 42 ? 22 : 14);
    const lx = cx + labelR * Math.cos(mid), ly = cy - labelR * Math.sin(mid) + 4;
    return `<path d="M ${cx.toFixed(1)} ${cy.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rArc} ${rArc} 0 ${largeArc} 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="1.5"/>` +
        (label ? `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="11" font-weight="800" fill="#92400e" text-anchor="middle">${label}</text>` : '');
}

function ggSectorSvg(rVal, angDeg, opts = {}) {
    const cx = 115, cy = 88, R = 60;
    const rad = angDeg * Math.PI / 180;
    const x1 = cx + R, y1 = cy;
    const x2 = cx + R * Math.cos(rad), y2 = cy - R * Math.sin(rad);
    const largeArc = angDeg > 180 ? 1 : 0;
    const fill = opts.fill || 'rgba(245, 158, 11, 0.18)';
    const stroke = opts.stroke || '#0f172a';
    const arcStroke = opts.arcStroke || '#d97706';
    const showArcLabel = opts.arcLabel || '';
    const rLbl = opts.hideR ? '' : `${rVal} cm`;
    const angLbl = opts.hideAng ? '?' : `${angDeg}°`;
    const midR = R * 0.56;
    const arcText = showArcLabel ? `<text x="${(cx + (R + 16) * Math.cos(rad / 2)).toFixed(1)}" y="${(cy - (R + 16) * Math.sin(rad / 2) + 4).toFixed(1)}" font-size="11" font-weight="800" fill="#b45309" text-anchor="middle">${showArcLabel}</text>` : '';
    return `<svg width="230" height="175" viewBox="0 0 230 175">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
        <path d="M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 ${largeArc} 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M ${x1} ${y1} A ${R} ${R} 0 ${largeArc} 0 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${arcStroke}" stroke-width="3"/>
        ${ggAngleArc(cx, cy, 20, 0, angDeg, angLbl, '#d97706')}
        ${rLbl ? `<text x="${cx + midR}" y="${cy + 14}" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">${rLbl}</text>` : ''}
        ${arcText}
        ${ggPt(cx, cy, 'O', -10, 12)}
    </svg>`;
}

function ggCompositeRectSemiSvg(L, r, isCutout = false) {
    if (!isCutout) {
        const w = 2 * r;
        const scale = 110 / Math.max(L + r, w);
        const rw = L * scale, rh = w * scale, sr = r * scale;
        const x0 = 35, y0 = (140 - rh) / 2;
        const cx = x0 + rw, cy = y0 + rh / 2;
        return `<svg width="240" height="145" viewBox="0 0 240 145">
            <path d="M ${x0} ${y0} L ${cx} ${y0} A ${sr} ${sr} 0 0 1 ${cx} ${y0 + rh} L ${x0} ${y0 + rh} Z" fill="rgba(245, 158, 11, 0.16)" stroke="#0f172a" stroke-width="2"/>
            <line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + rh}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
            <rect x="${x0}" y="${y0}" width="8" height="8" fill="none" stroke="#1e3a8a" stroke-width="1.3"/>
            <text x="${(x0 + rw / 2).toFixed(1)}" y="${(y0 - 7).toFixed(1)}" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${L} cm</text>
            <text x="${(x0 - 16).toFixed(1)}" y="${(y0 + rh / 2 + 4).toFixed(1)}" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">${w} cm</text>
        </svg>`;
    } else {
        const scale = 120 / L;
        const rw = L * scale, rh = r * scale;
        const x0 = 40, y0 = (140 - rh) / 2;
        const qr = rh;
        return `<svg width="220" height="145" viewBox="0 0 220 145">
            <path d="M ${x0} ${y0} L ${x0 + rw} ${y0} L ${x0 + rw} ${y0 + rh} L ${x0 + qr} ${y0 + rh} A ${qr} ${qr} 0 0 0 ${x0} ${y0 + rh - qr} Z" fill="rgba(59, 130, 246, 0.16)" stroke="#0f172a" stroke-width="2"/>
            <path d="M ${x0} ${y0} L ${x0 + qr} ${y0 + rh} L ${x0} ${y0 + rh} Z" fill="none" stroke="none"/>
            <path d="M ${x0} ${y0 + rh} L ${x0 + qr} ${y0 + rh} A ${qr} ${qr} 0 0 0 ${x0} ${y0} Z" fill="#ffffff" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
            <rect x="${x0}" y="${y0 + rh - 8}" width="8" height="8" fill="none" stroke="#dc2626" stroke-width="1.3"/>
            <text x="${(x0 + rw / 2).toFixed(1)}" y="${(y0 - 7).toFixed(1)}" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${L} cm</text>
            <text x="${(x0 + rw + 18).toFixed(1)}" y="${(y0 + rh / 2 + 4).toFixed(1)}" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">${r} cm</text>
        </svg>`;
    }
}

function ggTriangleSvg(Bdeg, Cdeg, opts = {}) {
    const Adeg = 180 - Bdeg - Cdeg;
    const rad = Math.PI / 180;
    const baseLen = 1;
    const AB = baseLen * Math.sin(Cdeg * rad) / Math.sin(Adeg * rad);
    const rawA = { x: AB * Math.cos(Bdeg * rad), y: -AB * Math.sin(Bdeg * rad) };
    const rawB = { x: 0, y: 0 };
    const rawC = { x: 1, y: 0 };
    const minX = Math.min(rawA.x, rawB.x, rawC.x);
    const maxX = Math.max(rawA.x, rawB.x, rawC.x, opts.extD ? 1.45 : 1);
    const minY = rawA.y;
    const w = maxX - minX, h = -minY;
    const scale = Math.min(165 / w, 95 / h);
    const ox = 35 - minX * scale, oy = 122;
    const Ax = ox + rawA.x * scale, Ay = oy + rawA.y * scale;
    const Bx = ox + rawB.x * scale, By = oy;
    const Cx = ox + rawC.x * scale, Cy = oy;
    const Dx = Cx + 50, Dy = oy;
    const lbls = opts.labels || ['A', 'B', 'C'];
    let extHtml = '';
    if (opts.extD) {
        extHtml = `<line x1="${Cx.toFixed(1)}" y1="${Cy.toFixed(1)}" x2="${Dx.toFixed(1)}" y2="${Dy.toFixed(1)}" stroke="#0f172a" stroke-width="2"/>` +
            ggAngleArc(Cx, Cy, 20, 0, 180 - Cdeg, opts.extLbl || '', '#dc2626') +
            ggPt(Dx, Dy, opts.extD, 0, 15);
    }
    let ticksHtml = '';
    if (opts.iso) {
        const drawTick = (x1, y1, x2, y2) => {
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            const len = Math.hypot(x2 - x1, y2 - y1) || 1;
            const nx = -(y2 - y1) / len * 5, ny = (x2 - x1) / len * 5;
            return `<line x1="${(mx - nx).toFixed(1)}" y1="${(my - ny).toFixed(1)}" x2="${(mx + nx).toFixed(1)}" y2="${(my + ny).toFixed(1)}" stroke="#dc2626" stroke-width="2"/>`;
        };
        ticksHtml = drawTick(Ax, Ay, Bx, By) + drawTick(Ax, Ay, Cx, Cy);
    }
    const aStart = 180 + Bdeg, aEnd = 360 - Cdeg;
    return `<svg width="260" height="150" viewBox="0 0 260 150">
        <polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)}" fill="rgba(59, 130, 246, 0.12)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        ${extHtml}
        ${opts.lblA ? ggAngleArc(Ax, Ay, 19, aStart, aEnd, opts.lblA, '#1d4ed8') : ''}
        ${opts.lblB ? ggAngleArc(Bx, By, 20, 0, Bdeg, opts.lblB, '#d97706') : ''}
        ${opts.lblC ? ggAngleArc(Cx, Cy, 20, 180 - Cdeg, 180, opts.lblC, '#16a34a') : ''}
        ${ticksHtml}
        ${ggPt(Ax, Ay, lbls[0], 0, -10)}
        ${ggPt(Bx, By, lbls[1], -10, 14)}
        ${ggPt(Cx, Cy, lbls[2], 10, 14)}
    </svg>`;
}

function ggPieSvg(angDeg) {
    const cx = 75, cy = 70, R = 52;
    const rad = angDeg * Math.PI / 180;
    const x1 = cx + R, y1 = cy;
    const x2 = cx + R * Math.cos(rad), y2 = cy - R * Math.sin(rad);
    const largeArc = angDeg > 180 ? 1 : 0;
    return `<svg width="150" height="140" viewBox="0 0 150 140">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <path d="M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 ${largeArc} 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#f59e0b" fill-opacity="0.75" stroke="#0f172a" stroke-width="1.8"/>
        ${ggAngleArc(cx, cy, 20, 0, angDeg, `${angDeg}°`, '#7f1d1d')}
        ${ggPt(cx, cy, '', 0, 0)}
    </svg>`;
}

function ggParallelogramSvg(Adeg, opts = {}) {
    const rad = Adeg * Math.PI / 180;
    const base = 115, side = 68;
    const dx = side * Math.cos(rad), dy = side * Math.sin(rad);
    const Ax = 45, Ay = 110;
    const Bx = Ax + base, By = Ay;
    const Dx = Ax + dx, Dy = Ay - dy;
    const Cx = Bx + dx, Cy = By - dy;
    const lbls = opts.labels || ['A', 'B', 'C', 'D'];
    let extra = '';
    if (opts.shadeABD) {
        extra += `<polygon points="${Ax},${Ay} ${Bx},${By} ${Dx.toFixed(1)},${Dy.toFixed(1)}" fill="rgba(22, 163, 74, 0.22)" stroke="none"/>`;
    }
    if (opts.diagonals) {
        const Ox = (Ax + Cx) / 2, Oy = (Ay + Cy) / 2;
        extra += `<line x1="${Ax}" y1="${Ay}" x2="${Cx.toFixed(1)}" y2="${Cy.toFixed(1)}" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4,3"/>`;
        extra += `<line x1="${Bx}" y1="${By}" x2="${Dx.toFixed(1)}" y2="${Dy.toFixed(1)}" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4,3"/>`;
        extra += ggPt(Ox, Oy, 'O', 0, -9);
    }
    return `<svg width="230" height="140" viewBox="0 0 230 140">
        <polygon points="${Ax},${Ay} ${Bx},${By} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Dx.toFixed(1)},${Dy.toFixed(1)}" fill="rgba(245, 158, 11, 0.14)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        ${extra}
        ${opts.lblA ? ggAngleArc(Ax, Ay, 20, 0, Adeg, opts.lblA, '#d97706') : ''}
        ${opts.lblB ? ggAngleArc(Bx, By, 20, Adeg, 180, opts.lblB, '#1d4ed8') : ''}
        ${ggPt(Ax, Ay, lbls[0], -10, 14)}
        ${ggPt(Bx, By, lbls[1], 10, 14)}
        ${ggPt(Cx, Cy, lbls[2], 10, -8)}
        ${ggPt(Dx, Dy, lbls[3], -10, -8)}
    </svg>`;
}

function ggChordSvg(d, halfC, r) {
    const cx = 90, cy = 75, R = 55;
    const ratio = Math.min(0.85, Math.max(0.2, d / r));
    const dy = R * ratio;
    const dx = Math.sqrt(R * R - dy * dy);
    const Ax = cx - dx, Ay = cy + dy;
    const Bx = cx + dx, By = cy + dy;
    const Mx = cx, My = cy + dy;
    return `<svg width="180" height="150" viewBox="0 0 180 150">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(59, 130, 246, 0.08)" stroke="#0f172a" stroke-width="2"/>
        <line x1="${Ax.toFixed(1)}" y1="${Ay.toFixed(1)}" x2="${Bx.toFixed(1)}" y2="${By.toFixed(1)}" stroke="#1d4ed8" stroke-width="2.4"/>
        <line x1="${cx}" y1="${cy}" x2="${Mx}" y2="${My.toFixed(1)}" stroke="#d97706" stroke-width="2"/>
        <line x1="${cx}" y1="${cy}" x2="${Ax.toFixed(1)}" y2="${Ay.toFixed(1)}" stroke="#64748b" stroke-width="1.6"/>
        <rect x="${Mx}" y="${(My - 8).toFixed(1)}" width="8" height="8" fill="none" stroke="#d97706" stroke-width="1.4"/>
        ${ggPt(cx, cy, 'O', 0, -9)}
        ${ggPt(Ax, Ay, 'A', -10, 12)}
        ${ggPt(Bx, By, 'B', 10, 12)}
        ${ggPt(Mx, My, 'M', 0, 14)}
    </svg>`;
}

function ggCircleAngleSvg(mode, aDeg, bDeg) {
    const cx = 95, cy = 80, R = 56;
    const rad = Math.PI / 180;
    if (mode === 'centre') {
        const aAng = 270 - aDeg, bAng = 270 + aDeg;
        const cAng = 95;
        const Ax = cx + R * Math.cos(aAng * rad), Ay = cy - R * Math.sin(aAng * rad);
        const Bx = cx + R * Math.cos(bAng * rad), By = cy - R * Math.sin(bAng * rad);
        const Cx = cx + R * Math.cos(cAng * rad), Cy = cy - R * Math.sin(cAng * rad);
        return `<svg width="190" height="160" viewBox="0 0 190 160">
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(59, 130, 246, 0.07)" stroke="#0f172a" stroke-width="2"/>
            <polyline points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${cx},${cy} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#d97706" stroke-width="2"/>
            <polyline points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#1d4ed8" stroke-width="2"/>
            ${ggAngleArc(cx, cy, 18, aAng, bAng, bDeg ? `${bDeg}°` : '', '#d97706')}
            ${ggPt(cx, cy, 'O', -12, 4)}
            ${ggPt(Ax, Ay, 'A', -10, 12)}
            ${ggPt(Bx, By, 'B', 10, 12)}
            ${ggPt(Cx, Cy, 'C', 0, -9)}
        </svg>`;
    } else if (mode === 'segment') {
        const Ax = cx + R * Math.cos(225 * rad), Ay = cy - R * Math.sin(225 * rad);
        const Bx = cx + R * Math.cos(315 * rad), By = cy - R * Math.sin(315 * rad);
        const Cx = cx + R * Math.cos(115 * rad), Cy = cy - R * Math.sin(115 * rad);
        const Dx = cx + R * Math.cos(55 * rad), Dy = cy - R * Math.sin(55 * rad);
        return `<svg width="190" height="160" viewBox="0 0 190 160">
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(59, 130, 246, 0.07)" stroke="#0f172a" stroke-width="2"/>
            <line x1="${Ax.toFixed(1)}" y1="${Ay.toFixed(1)}" x2="${Bx.toFixed(1)}" y2="${By.toFixed(1)}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3"/>
            <polyline points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#1d4ed8" stroke-width="2"/>
            <polyline points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Dx.toFixed(1)},${Dy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#16a34a" stroke-width="2"/>
            ${ggPt(Ax, Ay, 'A', -10, 12)}
            ${ggPt(Bx, By, 'B', 10, 12)}
            ${ggPt(Cx, Cy, 'C', -6, -9)}
            ${ggPt(Dx, Dy, 'D', 8, -9)}
        </svg>`;
    } else {
        const cAng = 180 - 2 * aDeg;
        const Ax = cx - R, Ay = cy;
        const Bx = cx + R, By = cy;
        const Cx = cx + R * Math.cos(cAng * rad), Cy = cy - R * Math.sin(cAng * rad);
        return `<svg width="190" height="150" viewBox="0 0 190 150">
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(59, 130, 246, 0.07)" stroke="#0f172a" stroke-width="2"/>
            <polygon points="${Ax},${Ay} ${Bx},${By} ${Cx.toFixed(1)},${Cy.toFixed(1)}" fill="rgba(245, 158, 11, 0.14)" stroke="#0f172a" stroke-width="2"/>
            ${ggAngleArc(Ax, Ay, 20, 0, aDeg, `${aDeg}°`, '#d97706')}
            ${ggPt(cx, cy, 'O', 0, 14)}
            ${ggPt(Ax, Ay, 'A', -11, 4)}
            ${ggPt(Bx, By, 'B', 11, 4)}
            ${ggPt(Cx, Cy, 'C', 0, -9)}
        </svg>`;
    }
}

function ggScaleSvg(angDeg, distLbl) {
    const rad = angDeg * Math.PI / 180;
    const base = 135;
    const h = Math.min(95, Math.max(40, base * Math.tan(rad)));
    const Ax = 35, Ay = 120;
    const Bx = Ax + base, By = Ay;
    const Tx = Bx, Ty = Ay - h;
    return `<svg width="220" height="145" viewBox="0 0 220 145">
        <line x1="15" y1="${Ay}" x2="205" y2="${Ay}" stroke="#64748b" stroke-width="1.5"/>
        <polygon points="${Ax},${Ay} ${Bx},${By} ${Tx},${Ty.toFixed(1)}" fill="rgba(22, 163, 74, 0.14)" stroke="#0f172a" stroke-width="2"/>
        <line x1="${Tx - 55}" y1="${Ty.toFixed(1)}" x2="${Tx}" y2="${Ty.toFixed(1)}" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>
        <rect x="${Bx - 8}" y="${By - 8}" width="8" height="8" fill="none" stroke="#0f172a" stroke-width="1.4"/>
        ${ggAngleArc(Ax, Ay, 24, 0, angDeg, `${angDeg}°`, '#d97706')}
        ${distLbl ? `<text x="${(Ax + Bx) / 2}" y="${Ay + 15}" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">${distLbl}</text>` : ''}
    </svg>`;
}

function pickDistinct(arr, count) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(count, copy.length));
}

function makeDistinctOpts(correct, candidates, fallbackFn) {
    const uniq = [correct];
    for (const c of candidates) {
        if (c && !uniq.includes(c)) uniq.push(c);
        if (uniq.length === 4) break;
    }
    let guard = 0;
    while (uniq.length < 4 && guard < 40) {
        guard++;
        const f = fallbackFn(guard);
        if (f && !uniq.includes(f)) uniq.push(f);
    }
    return uniq;
}

function ggCompositeShapeSvg(variant, params) {
    if (variant === 'rect_semi') {
        const { L, r } = params;
        const w = 2 * r;
        const scale = 105 / Math.max(L + r, w);
        const rw = L * scale, rh = w * scale, sr = r * scale;
        const x0 = 32, y0 = (150 - rh) / 2;
        const cx = x0 + rw, cy = y0 + rh / 2;
        return `<svg width="245" height="150" viewBox="0 0 245 150">
            <path d="M ${x0} ${y0} L ${cx} ${y0} A ${sr} ${sr} 0 0 1 ${cx} ${y0 + rh} L ${x0} ${y0 + rh} Z" fill="rgba(245, 158, 11, 0.16)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
            <line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + rh}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
            <text x="${(x0 + rw / 2).toFixed(1)}" y="${(y0 - 7).toFixed(1)}" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${L} cm</text>
            <text x="${(x0 - 16).toFixed(1)}" y="${(y0 + rh / 2 + 4).toFixed(1)}" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">${w} cm</text>
            <text x="${(cx + sr + 14).toFixed(1)}" y="${(cy + 4).toFixed(1)}" font-size="11" font-weight="800" fill="#b45309" text-anchor="middle">180°</text>
        </svg>`;
    }
    if (variant === 'rect_cut_quad') {
        const { L, r } = params;
        const scale = 115 / Math.max(L, r * 1.4);
        const rw = L * scale, rh = r * scale;
        const x0 = 35, y0 = 28;
        const qr = rh;
        return `<svg width="235" height="145" viewBox="0 0 235 145">
            <path d="M ${x0} ${y0} L ${x0 + rw} ${y0} L ${x0 + rw} ${y0 + rh - qr} A ${qr} ${qr} 0 0 0 ${x0 + rw - qr} ${y0 + rh} L ${x0} ${y0 + rh} Z" fill="rgba(59, 130, 246, 0.16)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
            <path d="M ${x0 + rw - qr} ${y0 + rh} L ${x0 + rw} ${y0 + rh} L ${x0 + rw} ${y0 + rh - qr}" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,3"/>
            <text x="${(x0 + rw / 2).toFixed(1)}" y="${(y0 - 7).toFixed(1)}" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${L} cm</text>
            <text x="${(x0 - 16).toFixed(1)}" y="${(y0 + rh / 2 + 4).toFixed(1)}" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">${r} cm</text>
        </svg>`;
    }
    if (variant === 'tri_semi') {
        const { s } = params;
        const sidePx = 92;
        const hPx = sidePx * Math.sin(60 * Math.PI / 180);
        const bx = 115, by = 112;
        const lx = bx - sidePx / 2, rx = bx + sidePx / 2, ty = by - hPx;
        const sr = sidePx / 2;
        return `<svg width="230" height="162" viewBox="0 0 230 162">
            <polygon points="${bx},${ty.toFixed(1)} ${lx.toFixed(1)},${by} ${rx.toFixed(1)},${by}" fill="rgba(59, 130, 246, 0.14)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
            <path d="M ${lx.toFixed(1)} ${by} A ${sr.toFixed(1)} ${sr.toFixed(1)} 0 0 0 ${rx.toFixed(1)} ${by}" fill="rgba(245, 158, 11, 0.22)" stroke="#d97706" stroke-width="2.2"/>
            <text x="${(lx - 18).toFixed(1)}" y="${((ty + by) / 2).toFixed(1)}" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${s} cm</text>
            <text x="${(rx + 18).toFixed(1)}" y="${((ty + by) / 2).toFixed(1)}" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${s} cm</text>
            <text x="${bx}" y="${(by + sr + 14).toFixed(1)}" font-size="11" font-weight="800" fill="#b45309" text-anchor="middle">d = ${s} cm</text>
        </svg>`;
    }
    if (variant === 'annular_sector') {
        const { R, r, ang } = params;
        const cx = 115, cy = 104, Rout = 62, Rin = Math.max(22, Rout * (r / R));
        const rad = ang * Math.PI / 180;
        const ox1 = cx + Rout, oy1 = cy;
        const ox2 = cx + Rout * Math.cos(rad), oy2 = cy - Rout * Math.sin(rad);
        const ix1 = cx + Rin, iy1 = cy;
        const ix2 = cx + Rin * Math.cos(rad), iy2 = cy - Rin * Math.sin(rad);
        const large = ang > 180 ? 1 : 0;
        return `<svg width="230" height="165" viewBox="0 0 230 165">
            <path d="M ${ox1} ${oy1} A ${Rout} ${Rout} 0 ${large} 0 ${ox2.toFixed(1)} ${oy2.toFixed(1)} L ${ix2.toFixed(1)} ${iy2.toFixed(1)} A ${Rin} ${Rin} 0 ${large} 1 ${ix1} ${iy1} Z" fill="rgba(245, 158, 11, 0.22)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
            ${ggAngleArc(cx, cy, 17, 0, ang, `${ang}°`, '#d97706')}
            <text x="${(cx + (Rin + Rout) / 2).toFixed(1)}" y="${(cy + 14).toFixed(1)}" font-size="10.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">${R - r} cm</text>
            <text x="${(cx + Rout + 14).toFixed(1)}" y="${(cy + 4).toFixed(1)}" font-size="10.5" font-weight="800" fill="#0f172a" text-anchor="middle">R=${R}</text>
            <text x="${(cx + Rin + 12).toFixed(1)}" y="${(cy - 6).toFixed(1)}" font-size="10.5" font-weight="800" fill="#b45309" text-anchor="middle">r=${r}</text>
        </svg>`;
    }
    const { s, ang } = params;
    const sqPx = 62, x0 = 75, y0 = 78;
    const rad = ang * Math.PI / 180;
    const topMidX = x0 + sqPx / 2, topMidY = y0;
    const secR = 46;
    const ex = topMidX + secR * Math.cos(rad), ey = topMidY - secR * Math.sin(rad);
    const large = ang > 180 ? 1 : 0;
    return `<svg width="230" height="162" viewBox="0 0 230 162">
        <rect x="${x0}" y="${y0}" width="${sqPx}" height="${sqPx}" fill="rgba(59, 130, 246, 0.14)" stroke="#0f172a" stroke-width="2"/>
        <path d="M ${topMidX} ${topMidY} L ${topMidX + secR} ${topMidY} A ${secR} ${secR} 0 ${large} 0 ${ex.toFixed(1)} ${ey.toFixed(1)} Z" fill="rgba(245, 158, 11, 0.22)" stroke="#d97706" stroke-width="2" stroke-linejoin="round"/>
        <text x="${(x0 + sqPx / 2).toFixed(1)}" y="${(y0 + sqPx + 14).toFixed(1)}" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${s} cm</text>
        <text x="${(x0 - 16).toFixed(1)}" y="${(y0 + sqPx / 2 + 4).toFixed(1)}" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">${s} cm</text>
        <text x="${(topMidX + 26).toFixed(1)}" y="${(topMidY - 12).toFixed(1)}" font-size="10.5" font-weight="800" fill="#b45309" text-anchor="middle">${ang}°</text>
    </svg>`;
}

const G10_QUIZZES = {};

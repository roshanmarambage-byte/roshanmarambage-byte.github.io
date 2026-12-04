/* =====================================================================
   9 ශ්‍රේණිය — 2 වන වාරය
   ගොනු නාමය: g9-term2-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== 4. TERM 2 QUIZZES (L10 - L20) ====================

// --- L10: Direct Proportion ---
G9_QUIZZES['10.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    const pairs = [
        { qSi: 'පොත් ගණන සහ ඒවායේ මුළු මිල', qEn: 'Number of books and their total cost', dir: true },
        { qSi: 'නියත වේගයෙන් ගමන් කරන විට කාලය සහ දුර', qEn: 'Time and distance travelled at constant speed', dir: true },
        { qSi: 'නියත දුරක් යෑමට ගතවන කාලය සහ වේගය', qEn: 'Speed and time taken for a fixed distance', dir: false },
        { qSi: 'කම්කරුවන් ගණන සහ වැඩක් නිම කිරීමට ගතවන දින ගණන', qEn: 'Number of workers and days to finish a job', dir: false },
        { qSi: 'පෙට්‍රල් ලීටර් ගණන සහ මිල', qEn: 'Litres of petrol and total price', dir: true },
        { qSi: 'සමචතුරස්‍රයක පැත්තක දිග සහ එහි පරිමිතිය', qEn: 'Side length of a square and its perimeter', dir: true },
        { qSi: 'පුද්ගලයෙකුගේ වයස සහ උස', qEn: 'A person’s age and height', dir: false },
        { qSi: 'වැඩ කරන පැය ගණන සහ නියත පැය වැටුපට ලැබෙන මුදල', qEn: 'Hours worked and wages at a fixed hourly rate', dir: true },
        { qSi: 'ටැංකියක් පිරවීමට භාවිතා කරන නළ ගණන සහ ගතවන කාලය', qEn: 'Number of taps filling a tank and time taken', dir: false },
        { qSi: 'පාන් ගෙඩි ගණන සහ මිල', qEn: 'Number of bread loaves and total price', dir: true }
    ];
    for (let i = 0; i < 10; i++) {
        const p = pairs[i];
        const yes = si ? 'ඔව්, අනුලෝම සමානුපාතික වේ' : 'Yes, directly proportional';
        const no = si ? 'නැත, අනුලෝම සමානුපාතික නොවේ' : 'No, not directly proportional';
        qs.push(makeMCQ(
            si ? `මෙම රාශි යුගලය අනුලෝම සමානුපාතික වේද? "${p.qSi}"` : `Are these two quantities directly proportional? "${p.qEn}"`,
            p.dir ? yes : no,
            [p.dir ? no : yes, si ? 'සැමවිටම නියත වේ' : 'Always constant', si ? 'කිව නොහැක' : 'Cannot be determined'],
            si ? `එකක් දෙගුණ වන විට අනෙකත් දෙගුණ වේ නම් අනුලෝම සමානුපාතික වේ.` : `If doubling one doubles the other, they are directly proportional.`,
            si ? (p.dir ? 'එක් රාශියක් වැඩිවන අනුපාතයෙන්ම අනෙකත් වැඩිවන බැවින් අනුලෝම සමානුපාතික වේ.' : 'එකම නියත අනුපාතයකින් වැඩි නොවන බැවින් අනුලෝම සමානුපාතික නොවේ.') : (p.dir ? 'Both increase at the same constant ratio.' : 'They do not increase in the same constant ratio.')
        ));
    }
    return qs;
};

G9_QUIZZES['10.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const n1 = ri(3, 8), unit = ri(15, 45) * 10, n2 = ri(n1 + 2, 14);
        const total1 = n1 * unit, total2 = n2 * unit;
        qs.push(numQ(
            si ? `පෑන් ${n1} ක මිල රු. ${total1} නම්, එවැනි පෑන් ${n2} ක මිල රුපියල් කීයද? (ඒකීය ක්‍රමය)` : `If ${n1} pens cost Rs. ${total1}, find the cost of ${n2} such pens.`,
            total2,
            si ? `පළමුව 1 පෑනක මිල සොයන්න: ${total1} ÷ ${n1}` : `First find the cost of 1 pen: ${total1} ÷ ${n1}`,
            si ? `1 පෑනක් = රු. ${unit}. පෑන් ${n2} ක් = ${unit} × ${n2} = රු. ${total2}` : `1 pen = Rs. ${unit}. ${n2} pens = Rs. ${total2}`
        ));
    }
    return qs;
};

G9_QUIZZES['10.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 7), k = ri(3, 9), b = a * k, u = ri(3, 11), v = u * k;
        qs.push(numQ(
            si ? `අනුපාත සමානතාවයේ හිස්තැන (x) සොයන්න: ${a} : ${b} = ${u} : x` : `Find the missing value x in the proportion: ${a} : ${b} = ${u} : x`,
            v,
            si ? `${a}/ ${b} = ${u}/x ⇒ x = (${u} × ${b}) / ${a}` : `${a}/${b} = ${u}/x ⇒ x = (${u} × ${b}) / ${a}`,
            si ? `x = (${u} × ${b}) / ${a} = ${v}` : `x = (${u} × ${b}) / ${a} = ${v}`
        ));
    }
    return qs;
};

G9_QUIZZES['10.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const k = ri(3, 12), x = ri(2, 9), y = k * x;
        qs.push(numQ(
            si ? `y, x ට අනුලෝම සමානුපාතික වේ (y = kx). x = ${x} විට y = ${y} නම්, k නියතය කීයද?` : `y is directly proportional to x (y = kx). If y = ${y} when x = ${x}, find k.`,
            k,
            si ? `k = y / x` : `k = y / x`,
            si ? `k = ${y} / ${x} = ${k}` : `k = ${y} / ${x} = ${k}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const k = ri(4, 11), x1 = ri(2, 6), y1 = k * x1, x2 = ri(7, 13), y2 = k * x2;
        qs.push(numQ(
            si ? `y = kx සම්බන්ධතාවයේ x = ${x1} විට y = ${y1} වේ. x = ${x2} විට y හි අගය කීයද?` : `Given y = kx, when x = ${x1}, y = ${y1}. Find y when x = ${x2}.`,
            y2,
            si ? `පළමුව k = ${y1}/${x1} සොයා y = k(${x2}) ගණනය කරන්න.` : `First find k = ${y1}/${x1}, then compute y = k(${x2}).`,
            si ? `k = ${k}, එබැවින් y = ${k} × ${x2} = ${y2}` : `k = ${k}, so y = ${k} × ${x2} = ${y2}`
        ));
    }
    return qs;
};

G9_QUIZZES['10.5'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const rate = pick([300, 310, 320, 350]), usd = ri(5, 25), lkr = rate * usd;
        qs.push(numQ(
            si ? `ඇමරිකානු ඩොලර් 1 ක් රු. ${rate} නම්, ඩොලර් ${usd} ක වටිනාකම රුපියල් කීයද?` : `If USD 1 = Rs. ${rate}, what is the value of USD ${usd} in Sri Lankan Rupees?`,
            lkr,
            si ? `${usd} × ${rate}` : `${usd} × ${rate}`,
            si ? `${usd} × ${rate} = රු. ${lkr}` : `${usd} × ${rate} = Rs. ${lkr}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const rate = pick([200, 250, 300, 400]), cur = ri(4, 20), lkr = rate * cur;
        qs.push(numQ(
            si ? `විදේශ මුදල් ඒකක 1 ක් රු. ${rate} නම්, රු. ${lkr} කට ලබාගත හැකි විදේශ මුදල් ඒකක ගණන කීයද?` : `If 1 unit of foreign currency = Rs. ${rate}, how many units can you buy for Rs. ${lkr}?`,
            cur,
            si ? `${lkr} ÷ ${rate}` : `${lkr} ÷ ${rate}`,
            si ? `${lkr} ÷ ${rate} = ${cur}` : `${lkr} ÷ ${rate} = ${cur}`
        ));
    }
    return qs;
};

// --- L11: Calculator ---
G9_QUIZZES['11.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const a = ri(5, 18), b = ri(2, 9), c = ri(2, 6);
        const sci = a + b * c, basic = (a + b) * c;
        qs.push(numQ(
            si ? `විද්‍යාත්මක ගණක යන්ත්‍රයක (Scientific Calculator) ${a} + ${b} × ${c} = යතුරු එබූ විට ලැබෙන පිළිතුර කීයද?` : `What result does a Scientific Calculator give for ${a} + ${b} × ${c} = ?`,
            sci,
            si ? `විද්‍යාත්මක ගණකය BODMAS පිළිවෙළ අනුගමනය කරයි (පළමුව ×).` : `A scientific calculator follows BODMAS (× before +).`,
            si ? `${a} + (${b} × ${c}) = ${a} + ${b * c} = ${sci}` : `${a} + (${b} × ${c}) = ${sci}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const a = ri(5, 15), b = ri(2, 8), c = ri(2, 5);
        const basic = (a + b) * c;
        qs.push(numQ(
            si ? `සාමාන්‍ය ගණක යන්ත්‍රයක (Basic Calculator) ${a} + ${b} × ${c} = පිළිවෙළින් එබූ විට ලැබෙන පිළිතුර කීයද?` : `What result does a Basic Calculator give when pressing ${a} + ${b} × ${c} = in order?`,
            basic,
            si ? `සාමාන්‍ය ගණකය වමේ සිට දකුණට කර්ම සිදු කරයි.` : `A basic calculator evaluates strictly left-to-right.`,
            si ? `(${a} + ${b}) × ${c} = ${a + b} × ${c} = ${basic}` : `(${a} + ${b}) × ${c} = ${basic}`
        ));
    }
    return qs;
};

G9_QUIZZES['11.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const base = pick([200, 400, 500, 600, 800]), pct = pick([10, 15, 20, 25, 35]);
        const ans = (base * pct) / 100;
        qs.push(numQ(
            si ? `ගණකයේ ${base} × ${pct} % එබූ විට ලැබෙන පිළිතුර කීයද?` : `What value appears when evaluating ${base} × ${pct} % on a calculator?`,
            ans,
            si ? `${base} × (${pct}/100)` : `${base} × (${pct}/100)`,
            si ? `${base} × ${pct}% = ${ans}` : `${base} × ${pct}% = ${ans}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const tot = pick([40, 50, 80, 100, 200]), part = pick([10, 20, 30, 40]);
        if (part < tot) {
            const pct = (part / tot) * 100;
            qs.push(numQ(
                si ? `${part} ÷ ${tot} % යතුරු එබීමෙන් ${part}/${tot} ප්‍රතිශතයක් ලෙස ලබාගන්න. පිළිතුර (%) කීයද?` : `Express ${part}/${tot} as a percentage using ${part} ÷ ${tot} % on a calculator.`,
                pct,
                si ? `(${part} / ${tot}) × 100` : `(${part} / ${tot}) × 100`,
                si ? `${part}/${tot} = ${pct}%` : `${part}/${tot} = ${pct}%`
            ));
        } else {
            qs.push(numQ(
                si ? `ගණකයේ 500 × 12 % හි අගය කීයද?` : `Find 500 × 12 % on a calculator.`,
                60, `500 × 12/100`, `500 × 12% = 60`
            ));
        }
    }
    return qs;
};

G9_QUIZZES['11.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const n = ri(11, 25), sq = n * n;
        qs.push(numQ(
            si ? `x² යතුර භාවිතයෙන් ${n}² හි අගය සොයන්න.` : `Find ${n}² using the x² key.`,
            sq,
            si ? `${n} × ${n}` : `${n} × ${n}`,
            si ? `${n}² = ${sq}` : `${n}² = ${sq}`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const a = ri(3, 9), b = ri(2, 8), ans = a * a + b * b;
        qs.push(numQ(
            si ? `අගය සොයන්න: ${a}² + ${b}²` : `Evaluate: ${a}² + ${b}²`,
            ans,
            si ? `${a * a} + ${b * b}` : `${a * a} + ${b * b}`,
            si ? `${a}² + ${b}² = ${a * a} + ${b * b} = ${ans}` : `${a}² + ${b}² = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['11.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const r = ri(6, 25), sq = r * r;
        qs.push(numQ(
            si ? `√ යතුර භාවිතයෙන් √${sq} හි අගය සොයන්න.` : `Find √${sq} using the √ key.`,
            r,
            si ? `කුමන සංඛ්‍යාවේ වර්ගය ${sq} වේද?` : `Which number squared equals ${sq}?`,
            si ? `${r}² = ${sq} බැවින් √${sq} = ${r}` : `Since ${r}² = ${sq}, √${sq} = ${r}`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const a = ri(3, 10), b = ri(3, 10), ans = a + b;
        qs.push(numQ(
            si ? `අගය සොයන්න: √${a * a} + √${b * b}` : `Evaluate: √${a * a} + √${b * b}`,
            ans,
            si ? `පළමුව එක් එක් වර්ගමූලය සොයන්න.` : `Find each square root first.`,
            si ? `${a} + ${b} = ${ans}` : `${a} + ${b} = ${ans}`
        ));
    }
    return qs;
};

// --- L12: Indices ---
G9_QUIZZES['12.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const base = pick(['a', 'x', 'm', '2', '3', '5']);
        const p = ri(2, 7), q = ri(2, 7), sum = p + q;
        const ans = `${base}^${sum}`;
        qs.push(makeMCQ(
            si ? `සුළු කර දර්ශක ආකාරයෙන් ලියන්න: ${base}^${p} × ${base}^${q}` : `Simplify in index form: ${base}^${p} × ${base}^${q}`,
            ans,
            [`${base}^${p * q}`, `${base}^${Math.abs(p - q) + 1}`, `${base}^${sum + 1}`],
            si ? `සමාන පාද ගුණ කිරීමේදී දර්ශක එකතු වේ: aᵐ × aⁿ = aᵐ⁺ⁿ` : `When multiplying same bases, add indices: aᵐ × aⁿ = aᵐ⁺ⁿ`,
            si ? `${base}^(${p}+${q}) = ${ans}` : `${base}^(${p}+${q}) = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['12.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const base = pick(['a', 'x', 'y', '2', '5', '7']);
        const q = ri(2, 5), diff = ri(2, 6), p = q + diff;
        const ans = `${base}^${diff}`;
        qs.push(makeMCQ(
            si ? `සුළු කරන්න: ${base}^${p} ÷ ${base}^${q}` : `Simplify: ${base}^${p} ÷ ${base}^${q}`,
            ans,
            [`${base}^${p + q}`, `${base}^${p * q}`, `${base}^${diff + 1}`],
            si ? `සමාන පාද බෙදීමේදී දර්ශක අඩු වේ: aᵐ ÷ aⁿ = aᵐ⁻ⁿ` : `When dividing same bases, subtract indices: aᵐ ÷ aⁿ = aᵐ⁻ⁿ`,
            si ? `${base}^(${p}-${q}) = ${ans}` : `${base}^(${p}-${q}) = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['12.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const b = pick([2, 3, 4, 5]), p = pick([1, 2, 3]);
        const denom = Math.pow(b, p);
        qs.push(makeMCQ(
            si ? `ධන දර්ශක හෝ භාග ආකාරයෙන් ලියන්න: ${b}^(-${p})` : `Express as a fraction with positive index: ${b}^(-${p})`,
            `1/${denom}`,
            [`-${denom}`, `1/${b * p}`, `${denom}`],
            si ? `a⁻ᵐ = 1 / aᵐ` : `a⁻ᵐ = 1 / aᵐ`,
            si ? `${b}^(-${p}) = 1 / ${b}^${p} = 1/${denom}` : `${b}^(-${p}) = 1 / ${b}^${p} = 1/${denom}`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const base = pick(['x', 'a', 'p']), n = ri(2, 6);
        qs.push(makeMCQ(
            si ? `ඍණ දර්ශකයක් ලෙස ලියන්න: 1 / ${base}^${n}` : `Write using a negative index: 1 / ${base}^${n}`,
            `${base}^(-${n})`,
            [`-${base}^${n}`, `${base}^${n}`, `1/${base}^(-${n})`],
            si ? `1 / aᵐ = a⁻ᵐ` : `1 / aᵐ = a⁻ᵐ`,
            si ? `1 / ${base}^${n} = ${base}^(-${n})` : `1 / ${base}^${n} = ${base}^(-${n})`
        ));
    }
    return qs;
};

G9_QUIZZES['12.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const b = ri(2, 50), k = ri(2, 6);
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `${b}⁰ හි අගය කීයද?` : `What is the value of ${b}⁰?`,
                1,
                si ? `ශුන්‍ය නොවන ඕනෑම සංඛ්‍යාවක 0 වන බලය 1 වේ.` : `Any non-zero number raised to the power 0 is 1.`,
                si ? `${b}⁰ = 1` : `${b}⁰ = 1`
            ));
        } else {
            qs.push(numQ(
                si ? `${k} × ${b}⁰ + ${k} හි අගය සොයන්න.` : `Evaluate: ${k} × ${b}⁰ + ${k}`,
                k + k,
                si ? `පළමුව ${b}⁰ = 1 ලෙස ගන්න.` : `First note ${b}⁰ = 1.`,
                si ? `${k} × 1 + ${k} = ${2 * k}` : `${k} × 1 + ${k} = ${2 * k}`
            ));
        }
    }
    return qs;
};

G9_QUIZZES['12.5'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const base = pick(['a', 'x', '2', '3', '5']), m = ri(2, 5), n = ri(2, 4);
        const prod = m * n;
        const ans = `${base}^${prod}`;
        qs.push(makeMCQ(
            si ? `සුළු කරන්න: (${base}^${m})^${n}` : `Simplify: (${base}^${m})^${n}`,
            ans,
            [`${base}^${m + n}`, `${base}^${prod + 1}`, `${base}^${Math.abs(m - n)}`],
            si ? `(aᵐ)ⁿ = aᵐⁿ (දර්ශක දෙක ගුණ කරන්න).` : `(aᵐ)ⁿ = aᵐⁿ (multiply the indices).`,
            si ? `(${base}^${m})^${n} = ${base}^(${m}×${n}) = ${ans}` : `(${base}^${m})^${n} = ${base}^(${m}×${n}) = ${ans}`
        ));
    }
    return qs;
};

// --- L13: Rounding Off & Scientific Notation ---
G9_QUIZZES['13.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const d1 = ri(1, 9), d2 = ri(1, 9), p = ri(2, 6);
        const num = (d1 * 10 + d2) * Math.pow(10, p - 1);
        const ans = `${d1}.${d2} × 10^${p}`;
        qs.push(makeMCQ(
            si ? `${num} විද්‍යාත්මක අංකනයෙන් (Scientific Notation) ලියන්න.` : `Write ${num} in scientific notation.`,
            ans,
            [`${d1}.${d2} × 10^${p - 1}`, `${d1}.${d2} × 10^${p + 1}`, `${d1}${d2} × 10^${p - 1}`],
            si ? `දශම තිත 1 හා 10 අතර සංඛ්‍යාවක් ලැබෙන සේ වමට ගෙනයන්න.` : `Move the decimal point left to get a number between 1 and 10.`,
            si ? `${num} = ${ans}` : `${num} = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['13.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const d1 = ri(1, 9), d2 = ri(1, 9), p = ri(2, 5);
        const zeros = '0'.repeat(p - 1);
        const decStr = `0.${zeros}${d1}${d2}`;
        const ans = `${d1}.${d2} × 10^(-${p})`;
        qs.push(makeMCQ(
            si ? `${decStr} විද්‍යාත්මක අංකනයෙන් ලියන්න.` : `Write ${decStr} in scientific notation.`,
            ans,
            [`${d1}.${d2} × 10^(-${p - 1})`, `${d1}.${d2} × 10^(-${p + 1})`, `${d1}.${d2} × 10^${p}`],
            si ? `දශම තිත දකුණට ස්ථාන ${p} ක් ගෙනයන බැවින් 10 හි බලය -${p} වේ.` : `Moving the decimal ${p} places right gives 10^(-${p}).`,
            si ? `${decStr} = ${ans}` : `${decStr} = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['13.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const d1 = ri(2, 9), d2 = ri(1, 9), p = ri(2, 4);
        const val = roundDec((d1 + d2 / 10) * Math.pow(10, p), 2);
        qs.push(numQ(
            si ? `${d1}.${d2} × 10^${p} සාමාන්‍ය ආකාරයෙන් (General form) ලියන්න.` : `Write ${d1}.${d2} × 10^${p} in general form.`,
            val,
            si ? `දශම තිත දකුණට ස්ථාන ${p} ක් ගෙනයන්න.` : `Move the decimal point ${p} places to the right.`,
            si ? `${d1}.${d2} × ${Math.pow(10, p)} = ${val}` : `${d1}.${d2} × ${Math.pow(10, p)} = ${val}`
        ));
    }
    return qs;
};

G9_QUIZZES['13.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const n = ri(21, 998);
        const ans = Math.round(n / 10) * 10;
        qs.push(numQ(
            si ? `${n} ආසන්න දහයට (10) වටයන්න.` : `Round ${n} to the nearest 10.`,
            ans,
            si ? `එකේ ස්ථානයේ ඉලක්කම 5 හෝ ඊට වැඩි නම් ඉහළ දහයට වටයන්න.` : `If the units digit is 5 or more, round up.`,
            si ? `${n} ආසන්න 10 ට වටැයූ විට = ${ans}` : `${n} rounded to nearest 10 = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['13.5'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const n = ri(120, 9949);
        const ans = Math.round(n / 100) * 100;
        qs.push(numQ(
            si ? `${n} ආසන්න සියයට (100) වටයන්න.` : `Round ${n} to the nearest 100.`,
            ans,
            si ? `දහයේ ස්ථානයේ ඉලක්කම පරීක්ෂා කරන්න.` : `Check the tens digit.`,
            si ? `${n} → ${ans}` : `${n} → ${ans}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const n = ri(1200, 19800);
        const ans = Math.round(n / 1000) * 1000;
        qs.push(numQ(
            si ? `${n} ආසන්න දහසට (1000) වටයන්න.` : `Round ${n} to the nearest 1000.`,
            ans,
            si ? `සියයේ ස්ථානයේ ඉලක්කම පරීක්ෂා කරන්න.` : `Check the hundreds digit.`,
            si ? `${n} → ${ans}` : `${n} → ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['13.6'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const whole = ri(2, 25), dec = ri(11, 98);
        const num = Number(`${whole}.${dec}`);
        const ans = Math.round(num * 10) / 10;
        qs.push(numQ(
            si ? `${num} පළමු දශම ස්ථානයට (1 d.p.) වටයන්න.` : `Round ${num} to 1 decimal place.`,
            ans,
            si ? `දෙවන දශම ස්ථානයේ ඉලක්කම 5 හෝ ඊට වැඩි නම් ඉහළට වටයන්න.` : `Check the 2nd decimal digit.`,
            si ? `${num} → ${ans}` : `${num} → ${ans}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const whole = ri(5, 30), dec = ri(11, 89);
        const num = Number(`${whole}.${dec}`);
        const ans = Math.round(num);
        qs.push(numQ(
            si ? `${num} ආසන්න පූර්ණ සංඛ්‍යාවට වටයන්න.` : `Round ${num} to the nearest whole number.`,
            ans,
            si ? `පළමු දශම ස්ථානයේ ඉලක්කම පරීක්ෂා කරන්න.` : `Check the first decimal digit.`,
            si ? `${num} → ${ans}` : `${num} → ${ans}`
        ));
    }
    return qs;
};

// --- L14: Loci and Constructions ---
G9_QUIZZES['14.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const r = ri(3, 12);
        qs.push(makeMCQ(
            si ? `අචල ලක්ෂ්‍යයක් වන O සිට නියත දුර ${r} cm වන සේ චලනය වන ලක්ෂ්‍යයක පථය කුමක්ද?` : `What is the locus of a point moving at a constant distance of ${r} cm from a fixed point O?`,
            si ? `කේන්ද්‍රය O හා අරය ${r} cm වූ වෘත්තය` : `A circle with centre O and radius ${r} cm`,
            [si ? `ලම්බ සමච්ඡේදකය` : `Perpendicular bisector`, si ? `සමාන්තර රේඛා යුගලයක්` : `A pair of parallel lines`, si ? `කෝණ සමච්ඡේදකය` : `Angle bisector`],
            si ? `අචල ලක්ෂ්‍යයක සිට නියත දුරකින් ඇති පථය වෘත්තයකි.` : `Equidistant from one fixed point forms a circle.`,
            si ? `මෙය කේන්ද්‍රය O සහ අරය ${r} cm වන වෘත්තයකි.` : `It is a circle centred at O with radius ${r} cm.`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const d = ri(6, 16);
        qs.push(makeMCQ(
            si ? `AB = ${d} cm සරල රේඛා ඛණ්ඩයේ A හා B ලක්ෂ්‍ය දෙකටම සමදුරින් පිහිටි ලක්ෂ්‍යයක පථය කුමක්ද?` : `What is the locus of a point equidistant from two fixed points A and B (${d} cm apart)?`,
            si ? `AB රේඛාවේ ලම්බ සමච්ඡේදකය` : `The perpendicular bisector of AB`,
            [si ? `AB විෂ්කම්භය වූ වෘත්තය` : `Circle with diameter AB`, si ? `AB ට සමාන්තර රේඛාවක්` : `A line parallel to AB`, si ? `A කේන්ද්‍ර වූ වෘත්තයක්` : `Circle centred at A`],
            si ? `ලක්ෂ්‍ය දෙකකට සමදුරින් ඇති පථය ලම්බ සමච්ඡේදකයයි.` : `Equidistant from two points is the perpendicular bisector.`,
            si ? `A සහ B ට සමදුරින් ඇති ලක්ෂ්‍යවල පථය AB හි ලම්බ සමච්ඡේදකයයි.` : `The locus is the perpendicular bisector of segment AB.`
        ));
    }
    return qs;
};

G9_QUIZZES['14.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const d = ri(2, 8);
        qs.push(makeMCQ(
            si ? `PQ සරල රේඛාවේ සිට නියත දුර ${d} cm වන සේ චලනය වන ලක්ෂ්‍යයක පථය කුමක්ද?` : `What is the locus of a point at a constant distance of ${d} cm from a straight line PQ?`,
            si ? `PQ ට දෙපසින් ${d} cm දුරින් පිහිටි සමාන්තර රේඛා යුගලයක්` : `A pair of lines parallel to PQ at ${d} cm on both sides`,
            [si ? `PQ හි ලම්බ සමච්ඡේදකය` : `Perpendicular bisector of PQ`, si ? `වෘත්තයක්` : `A circle`, si ? `කෝණ සමච්ඡේදකයක්` : `An angle bisector`],
            si ? `සරල රේඛාවක සිට නියත දුරින් ඇති පථය සමාන්තර රේඛා යුගලයකි.` : `Constant distance from a line gives two parallel lines.`,
            si ? `PQ ට දෙපසින් ${d} cm දුරින් ඇති සමාන්තර රේඛා දෙකකි.` : `Two parallel lines on either side of PQ at ${d} cm.`
        ));
    }
    for (let i = 0; i < 5; i++) {
        qs.push(makeMCQ(
            si ? `ඡේදනය වන රේඛා දෙකකට (කෝණයක බාහු දෙකට) සමදුරින් පිහිටි ලක්ෂ්‍යයක පථය කුමක්ද?` : `What is the locus of a point equidistant from two intersecting straight lines (sides of an angle)?`,
            si ? `එම රේඛා අතර කෝණවල සමච්ඡේදක` : `The angle bisector(s) of the angles between the lines`,
            [si ? `ලම්බ සමච්ඡේදකය` : `Perpendicular bisector`, si ? `වෘත්තයක්` : `A circle`, si ? `සමාන්තර රේඛාවක්` : `A parallel line`],
            si ? `කෝණයක බාහු දෙකට සමදුර = කෝණ සමච්ඡේදකය.` : `Equidistant from two sides of an angle = angle bisector.`,
            si ? `ඡේදනය වන රේඛා දෙකට සමදුර පථය කෝණ සමච්ඡේදකය වේ.` : `The locus is the angle bisector.`
        ));
    }
    return qs;
};

G9_QUIZZES['14.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const len = ri(6, 14), half = len / 2;
        qs.push(numQ(
            si ? `AB = ${len} cm රේඛා ඛණ්ඩයේ ලම්බ සමච්ඡේදකය AB රේඛාව M හිදී කපයි නම්, AM හි දිග cm කීයද?` : `The perpendicular bisector of AB = ${len} cm meets AB at M. Find the length of AM in cm.`,
            half,
            si ? `ලම්බ සමච්ඡේදකය රේඛාව හරියටම දෙකට බෙදයි.` : `A perpendicular bisector divides the segment into two equal halves.`,
            si ? `AM = ${len} / 2 = ${half} cm` : `AM = ${len} / 2 = ${half} cm`
        ));
    }
    for (let i = 0; i < 5; i++) {
        qs.push(makeMCQ(
            si ? `කවකටුව හා සරල දාරය පමණක් භාවිතයෙන් ලම්බ සමච්ඡේදකයක් නිර්මාණයේදී කවකටු අරය ගත යුත්තේ කෙසේද?` : `When constructing a perpendicular bisector of AB with compasses, what radius must be used?`,
            si ? `AB දිගින් අඩකට වඩා වැඩි අරයක්` : `A radius greater than half of AB`,
            [si ? `AB දිගින් අඩකට වඩා අඩු අරයක්` : `A radius less than half of AB`, si ? `හරියටම AB මෙන් දෙගුණයක්` : `Exactly twice AB`, si ? `ඕනෑම කුඩා අරයක්` : `Any tiny radius`],
            si ? `චාප දෙක ඡේදනය වීමට අරය ½AB ට වඩා වැඩි විය යුතුය.` : `Arcs must intersect, so radius > ½AB.`,
            si ? `අරය AB දිගින් අඩකට වඩා වැඩි විය යුතුය.` : `The compass radius must exceed half the length of AB.`
        ));
    }
    return qs;
};

G9_QUIZZES['14.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    const items = [
        { ang: 60, qSi: 'සරල දාරය හා කවකටුවෙන් ඍජුවම පළමු චාපයෙන් නිර්මාණය කළ හැකි කෝණය කුමක්ද?', qEn: 'Which angle is directly constructed with a single arc step using compasses?', ans: '60°', w: ['45°', '75°', '25°'] },
        { ang: 30, qSi: '60° කෝණයක් සමච්ඡේදනය කිරීමෙන් ලැබෙන කෝණය කීයද?', qEn: 'Bisecting a 60° angle produces which angle?', ans: '30°', w: ['15°', '45°', '90°'] },
        { ang: 45, qSi: '90° කෝණයක් සමච්ඡේදනය කිරීමෙන් ලැබෙන කෝණය කීයද?', qEn: 'Bisecting a 90° angle produces which angle?', ans: '45°', w: ['30°', '60°', '15°'] },
        { ang: 15, qSi: '30° කෝණයක් සමච්ඡේදනය කිරීමෙන් ලැබෙන කෝණය කීයද?', qEn: 'Bisecting a 30° angle produces which angle?', ans: '15°', w: ['20°', '10°', '45°'] },
        { ang: 75, qSi: '60° සහ 90° කෝණ අතර කෝණය (60° + 15°) සමච්ඡේදනයෙන් නිර්මාණය කරන කෝණය කීයද?', qEn: 'Bisecting the 30° angle between 60° and 90° rays gives which angle?', ans: '75°', w: ['65°', '80°', '105°'] }
    ];
    for (let i = 0; i < 10; i++) {
        const it = items[i % items.length];
        qs.push(makeMCQ(
            si ? it.qSi : it.qEn,
            it.ans,
            it.w,
            si ? `කෝණ සමච්ඡේදකය කෝණය සමාන කොටස් දෙකකට බෙදයි.` : `Bisecting divides an angle into two equal parts.`,
            si ? `නිවැරදි පිළිතුර ${it.ans} වේ.` : `The resulting angle is ${it.ans}.`
        ));
    }
    return qs;
};

// --- L15: Equations ---
G9_QUIZZES['15.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const x = ri(2, 9), a = ri(2, 4), b = ri(1, 5), c = ri(1, 5), k = ri(2, 4);
        // k{ a(x + b) + c } = rhs
        const rhs = k * (a * (x + b) + c);
        qs.push(numQ(
            si ? `x සඳහා විසඳන්න: ${k}{${a}(x + ${b}) + ${c}} = ${rhs}` : `Solve for x: ${k}{${a}(x + ${b}) + ${c}} = ${rhs}`,
            x,
            si ? `පළමුව ඇතුළත වරහන ( ) ඉවත් කර, පසුව { } වරහන ඉවත් කරන්න.` : `Remove the inner brackets ( ) first, then { }.`,
            si ? `${a}(x+${b})+${c} = ${rhs / k} ⇒ ${a}x + ${a * b + c} = ${rhs / k} ⇒ ${a}x = ${a * x} ⇒ x = ${x}` : `${a}x + ${a * b + c} = ${rhs / k} ⇒ x = ${x}`
        ));
    }
    return qs;
};

G9_QUIZZES['15.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const d1 = pick([2, 3, 4]), d2 = pick([3, 4, 5]);
        if (d1 !== d2) {
            const k = ri(1, 4), x = lcm(d1, d2) * k;
            const rhs = x / d1 + x / d2;
            qs.push(numQ(
                si ? `විසඳන්න: x/${d1} + x/${d2} = ${rhs}` : `Solve: x/${d1} + x/${d2} = ${rhs}`,
                x,
                si ? `දෙපසම ${lcm(d1, d2)} න් ගුණ කර හරය ඉවත් කරන්න.` : `Multiply both sides by ${lcm(d1, d2)} to clear fractions.`,
                si ? `${lcm(d1, d2) / d1}x + ${lcm(d1, d2) / d2}x = ${rhs * lcm(d1, d2)} ⇒ x = ${x}` : `x = ${x}`
            ));
        } else {
            const x = ri(3, 12) * d1, c = ri(2, 7), rhs = x / d1 + c;
            qs.push(numQ(
                si ? `විසඳන්න: x/${d1} + ${c} = ${rhs}` : `Solve: x/${d1} + ${c} = ${rhs}`,
                x,
                si ? `පළමුව ${c} දකුණු පසට ගෙන ගොස් ${d1} න් ගුණ කරන්න.` : `Subtract ${c}, then multiply by ${d1}.`,
                si ? `x/${d1} = ${rhs - c} ⇒ x = ${x}` : `x/${d1} = ${rhs - c} ⇒ x = ${x}`
            ));
        }
    }
    return qs;
};

G9_QUIZZES['15.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const x = ri(2, 9), y = ri(1, 8), a = ri(2, 4), b = ri(1, 3);
        const eq1 = a * x + b * y, eq2 = a * x - b * y;
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `සමගාමී සමීකරණ යුගලය විසඳා x හි අගය සොයන්න: ${a}x + ${b}y = ${eq1} සහ ${a}x - ${b}y = ${eq2}` : `Solve the simultaneous equations for x: ${a}x + ${b}y = ${eq1} and ${a}x - ${b}y = ${eq2}`,
                x,
                si ? `සමීකරණ දෙක එකතු කිරීමෙන් y ඉවත් කරන්න.` : `Add both equations to eliminate y.`,
                si ? `${2 * a}x = ${eq1 + eq2} ⇒ x = ${x}` : `${2 * a}x = ${eq1 + eq2} ⇒ x = ${x}`
            ));
        } else {
            qs.push(numQ(
                si ? `සමගාමී සමීකරණ යුගලය විසඳා y හි අගය සොයන්න: ${a}x + ${b}y = ${eq1} සහ ${a}x - ${b}y = ${eq2}` : `Solve the simultaneous equations for y: ${a}x + ${b}y = ${eq1} and ${a}x - ${b}y = ${eq2}`,
                y,
                si ? `පළමු සමීකරණයෙන් දෙවැන්න අඩු කර x ඉවත් කරන්න.` : `Subtract the second equation from the first to eliminate x.`,
                si ? `${2 * b}y = ${eq1 - eq2} ⇒ y = ${y}` : `${2 * b}y = ${eq1 - eq2} ⇒ y = ${y}`
            ));
        }
    }
    return qs;
};

// --- L16: Angles of a Triangle ---
G9_QUIZZES['16.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const a = ri(35, 75), b = ri(35, 75), x = 180 - a - b;
        qs.push(numQ(
            si ? `ත්‍රිකෝණයක කෝණ දෙකක් ${a}° සහ ${b}° නම්, තුන්වන කෝණය (x) අංශක කීයද?` : `Two angles of a triangle are ${a}° and ${b}°. Find the third angle x.`,
            x,
            si ? `ත්‍රිකෝණයක අභ්‍යන්තර කෝණ 3 හි එකතුව 180° වේ.` : `Interior angles of a triangle sum to 180°.`,
            si ? `x = 180° - (${a}° + ${b}°) = ${x}°` : `x = 180° - (${a}° + ${b}°) = ${x}°`,
            svgTriangle(`${a}°`, `${b}°`, 'x°')
        ));
    }
    for (let i = 0; i < 4; i++) {
        const r = pick([[1, 2, 3], [2, 3, 4], [1, 1, 2], [2, 2, 5]]);
        const sum = r[0] + r[1] + r[2], unit = 180 / sum, maxAng = Math.max(...r) * unit;
        qs.push(numQ(
            si ? `ත්‍රිකෝණයක කෝණ ${r[0]} : ${r[1]} : ${r[2]} අනුපාතයෙන් පවතී නම්, විශාලතම කෝණය අංශක කීයද?` : `The angles of a triangle are in the ratio ${r[0]} : ${r[1]} : ${r[2]}. Find the largest angle.`,
            maxAng,
            si ? `මුළු කොටස් ගණන ${sum} ක් 180° ට සමාන වේ.` : `${sum} total parts equal 180°.`,
            si ? `1 කොටස = 180° / ${sum} = ${unit}°. විශාලතම කෝණය = ${Math.max(...r)} × ${unit}° = ${maxAng}°` : `1 part = ${unit}°. Largest angle = ${maxAng}°`
        ));
    }
    return qs;
};

G9_QUIZZES['16.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const a = ri(35, 75), b = ri(35, 80), ext = a + b;
        qs.push(numQ(
            si ? `ත්‍රිකෝණයක අභ්‍යන්තර සම්මුඛ කෝණ ${a}° සහ ${b}° නම්, බාහිර කෝණය x කීයද?` : `Find the exterior angle x if the two interior opposite angles are ${a}° and ${b}°.`,
            ext,
            si ? `බාහිර කෝණය = අභ්‍යන්තර සම්මුඛ කෝණ දෙකේ ඓක්‍යය.` : `Exterior angle = sum of the two interior opposite angles.`,
            si ? `x = ${a}° + ${b}° = ${ext}°` : `x = ${a}° + ${b}° = ${ext}°`,
            svgExtTriangle(`${a}°`, `${b}°`, 'x°')
        ));
    }
    for (let i = 0; i < 5; i++) {
        const a = ri(35, 70), b = ri(35, 70), ext = a + b;
        qs.push(numQ(
            si ? `රූපයේ බාහිර කෝණය ${ext}° සහ එක් අභ්‍යන්තර සම්මුඛ කෝණයක් ${a}° නම්, x හි අගය සොයන්න.` : `In the figure, the exterior angle is ${ext}° and one interior opposite angle is ${a}°. Find x.`,
            b,
            si ? `x + ${a}° = ${ext}°` : `x + ${a}° = ${ext}°`,
            si ? `x = ${ext}° - ${a}° = ${b}°` : `x = ${ext}° - ${a}° = ${b}°`,
            svgExtTriangle(`${a}°`, 'x°', `${ext}°`)
        ));
    }
    return qs;
};

// --- L17: Formulae ---
G9_QUIZZES['17.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    const items = [
        { eq: 'v = u + at', sub: 'u', ans: 'u = v - at', w: ['u = v + at', 'u = (v - a)/t', 'u = at - v'] },
        { eq: 'A = ½ bh', sub: 'h', ans: 'h = 2A / b', w: ['h = A / 2b', 'h = 2Ab', 'h = A - 2b'] },
        { eq: 'P = 2(l + b)', sub: 'l', ans: 'l = (P/2) - b', w: ['l = P - 2b', 'l = (P + b)/2', 'l = 2P - b'] },
        { eq: 'y = mx + c', sub: 'x', ans: 'x = (y - c) / m', w: ['x = (y + c) / m', 'x = y/m - c', 'x = m(y - c)'] },
        { eq: 'V = πr²h', sub: 'h', ans: 'h = V / (πr²)', w: ['h = Vπr²', 'h = V - πr²', 'h = πr² / V'] },
        { eq: 'I = PRT / 100', sub: 'R', ans: 'R = 100I / (PT)', w: ['R = I / (100PT)', 'R = 100PT / I', 'R = 100I - PT'] },
        { eq: 'C = 2πr', sub: 'r', ans: 'r = C / (2π)', w: ['r = 2πC', 'r = C - 2π', 'r = 2C / π'] },
        { eq: 's = ut + ½at²', sub: 'u', ans: 'u = (s - ½at²) / t', w: ['u = s/t - ½at²', 'u = (s + ½at²) / t', 'u = t(s - ½at²)'] },
        { eq: 'E = V + F - 2', sub: 'V', ans: 'V = E - F + 2', w: ['V = E + F - 2', 'V = E + F + 2', 'V = F - E + 2'] },
        { eq: 'p = a + b + c', sub: 'b', ans: 'b = p - a - c', w: ['b = p + a + c', 'b = a + c - p', 'b = p - a + c'] }
    ];
    for (let i = 0; i < 10; i++) {
        const it = items[i];
        qs.push(makeMCQ(
            si ? `${it.eq} සූත්‍රයේ ${it.sub} උක්ත කරන්න.` : `Make ${it.sub} the subject of the formula: ${it.eq}`,
            it.ans,
            it.w,
            si ? `${it.sub} පමණක් එක් පසෙක තබා අනෙක් පද අනෙක් පසට ගෙනයන්න.` : `Isolate ${it.sub} on one side of the equation.`,
            si ? `නිවැරදි උක්ත කිරීම: ${it.ans}` : `Rearranging gives: ${it.ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['17.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 3; i++) {
        const V = ri(4, 12), F = ri(4, 10), E = V + F - 2;
        qs.push(numQ(
            si ? `ඔයිලර්ගේ සූත්‍රය E = V + F - 2 හි V = ${V} සහ F = ${F} නම්, E හි අගය කීයද?` : `In Euler's formula E = V + F - 2, find E when V = ${V} and F = ${F}.`,
            E,
            si ? `V හා F අගයන් ආදේශ කරන්න.` : `Substitute V and F.`,
            si ? `E = ${V} + ${F} - 2 = ${E}` : `E = ${V} + ${F} - 2 = ${E}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const C = pick([10, 15, 20, 25, 30, 35, 40]), F = (9 / 5) * C + 32;
        qs.push(numQ(
            si ? `F = (9/5)C + 32 සූත්‍රය අනුව C = ${C}°C විට F අගය කීයද?` : `Using F = (9/5)C + 32, find F when C = ${C}.`,
            F,
            si ? `(9/5) × ${C} + 32` : `(9/5) × ${C} + 32`,
            si ? `F = ${(9 / 5) * C} + 32 = ${F}°F` : `F = ${(9 / 5) * C} + 32 = ${F}°F`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const a = ri(2, 10), d = ri(2, 6), n = ri(4, 10), l = a + (n - 1) * d;
        qs.push(numQ(
            si ? `l = a + (n - 1)d සූත්‍රයේ a = ${a}, n = ${n}, d = ${d} විට l හි අගය කීයද?` : `In l = a + (n - 1)d, find l when a = ${a}, n = ${n}, and d = ${d}.`,
            l,
            si ? `l = ${a} + (${n} - 1) × ${d}` : `l = ${a} + (${n} - 1) × ${d}`,
            si ? `l = ${a} + ${n - 1} × ${d} = ${l}` : `l = ${a} + ${n - 1} × ${d} = ${l}`
        ));
    }
    return qs;
};

// --- L18: Circumference of a Circle ---
G9_QUIZZES['18.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const r = pick([7, 14, 21, 28, 35]), c = 2 * 22 * (r / 7);
        qs.push(numQ(
            si ? `අරය ${r} cm වන වෘත්තයක පරිධිය cm කීයද? (π = 22/7)` : `Find the circumference (in cm) of a circle of radius ${r} cm. (Use π = 22/7)`,
            c,
            si ? `C = 2πr = 2 × (22/7) × ${r}` : `C = 2πr = 2 × (22/7) × ${r}`,
            si ? `C = 2 × 22/7 × ${r} = ${c} cm` : `C = 2 × 22/7 × ${r} = ${c} cm`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const d = pick([14, 28, 42, 56, 70]), c = 22 * (d / 7);
        qs.push(numQ(
            si ? `විෂ්කම්භය ${d} cm වන වෘත්තයක පරිධිය cm කීයද? (π = 22/7)` : `Find the circumference (in cm) of a circle of diameter ${d} cm. (Use π = 22/7)`,
            c,
            si ? `C = πd = (22/7) × ${d}` : `C = πd = (22/7) × ${d}`,
            si ? `C = 22/7 × ${d} = ${c} cm` : `C = 22/7 × ${d} = ${c} cm`
        ));
    }
    return qs;
};

G9_QUIZZES['18.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const r = pick([7, 14, 21, 28]), arc = 22 * (r / 7), perim = arc + 2 * r;
        qs.push(numQ(
            si ? `අරය ${r} cm වන අර්ධ වෘත්තාකාර තහඩුවක මුළු පරිමිතිය cm කීයද? (π = 22/7)` : `Find the total perimeter (in cm) of a semicircle of radius ${r} cm. (Use π = 22/7)`,
            perim,
            si ? `අර්ධ වෘත්තයේ පරිමිතිය = වක්‍ර දාරය (πr) + විෂ්කම්භය (2r)` : `Perimeter = curved arc (πr) + diameter (2r)`,
            si ? `පරිමිතිය = ${arc} + ${2 * r} = ${perim} cm` : `Perimeter = ${arc} + ${2 * r} = ${perim} cm`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const r = pick([7, 14]), l = ri(15, 30), perim = 2 * l + 2 * 22 * (r / 7);
        qs.push(numQ(
            si ? `දෙකෙළවර අරය ${r} cm වූ අර්ධ වෘත්ත දෙකක් හා මැද දිග ${l} cm සෘජුකෝණාස්‍ර කොටසක් ඇති ධාවන පථයක පරිමිතිය cm කීයද? (π = 22/7)` : `A track has two straight sides of ${l} cm and two semicircular ends of radius ${r} cm. Find its total perimeter in cm. (π = 22/7)`,
            perim,
            si ? `අර්ධ වෘත්ත දෙක එක්ව සම්පූර්ණ වෘත්තයක් සාදයි (2πr).` : `Two semicircles make one full circle (2πr).`,
            si ? `පරිමිතිය = 2(${l}) + 2(22/7)(${r}) = ${2 * l} + ${2 * 22 * (r / 7)} = ${perim} cm` : `Perimeter = ${2 * l} + ${2 * 22 * (r / 7)} = ${perim} cm`
        ));
    }
    return qs;
};

G9_QUIZZES['18.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const r = pick([7, 14, 21, 35]), c = 2 * 22 * (r / 7), turns = ri(4, 10), dist = c * turns;
        qs.push(numQ(
            si ? `අරය ${r} cm වන රෝදයක් වට ${turns} ක් කැරකුණු විට ගමන් කරන දුර cm කීයද? (π = 22/7)` : `A wheel of radius ${r} cm makes ${turns} revolutions. Find the distance travelled in cm. (π = 22/7)`,
            dist,
            si ? `එක් වටයක දුර = 2πr = ${c} cm.` : `Distance in 1 turn = 2πr = ${c} cm.`,
            si ? `දුර = ${c} × ${turns} = ${dist} cm` : `Distance = ${c} × ${turns} = ${dist} cm`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const r = pick([7, 14, 21, 28, 35]), c = 2 * 22 * (r / 7);
        qs.push(numQ(
            si ? `පරිධිය ${c} cm වන වෘත්තයක අරය cm කීයද? (π = 22/7)` : `Find the radius (in cm) of a circle whose circumference is ${c} cm. (π = 22/7)`,
            r,
            si ? `2 × (22/7) × r = ${c}` : `2 × (22/7) × r = ${c}`,
            si ? `r = (${c} × 7) / 44 = ${r} cm` : `r = (${c} × 7) / 44 = ${r} cm`
        ));
    }
    return qs;
};

// --- L19: Pythagorean Relations ---
G9_QUIZZES['19.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
    for (let i = 0; i < 5; i++) {
        const t = triples[i];
        qs.push(makeMCQ(
            si ? `සෘජුකෝණී ත්‍රිකෝණයක පාද a = ${t[0]}, b = ${t[1]} සහ කර්ණය c = ${t[2]} නම් පයිතගරස් සම්බන්ධය කුමක්ද?` : `For a right-angled triangle with legs ${t[0]}, ${t[1]} and hypotenuse ${t[2]}, which relation is true?`,
            `${t[2]}² = ${t[0]}² + ${t[1]}²`,
            [`${t[0]}² = ${t[1]}² + ${t[2]}²`, `${t[2]} = ${t[0]} + ${t[1]}`, `${t[1]}² = ${t[0]}² + ${t[2]}²`],
            si ? `කර්ණයේ වර්ගය = ඉතිරි පාද දෙකේ වර්ගවල ඓක්‍යය.` : `Hypotenuse² = sum of squares of the other two sides.`,
            si ? `${t[2]}² (${t[2]*t[2]}) = ${t[0]}² (${t[0]*t[0]}) + ${t[1]}² (${t[1]*t[1]})` : `${t[2]}² = ${t[0]}² + ${t[1]}²`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const isRight = i % 2 === 0;
        const sides = isRight ? triples[i % triples.length] : [4, 6, 8];
        qs.push(makeMCQ(
            si ? `පාදවල දිග ${sides[0]} cm, ${sides[1]} cm, ${sides[2]} cm වන ත්‍රිකෝණය සෘජුකෝණී ත්‍රිකෝණයක් වේද?` : `Is a triangle with sides ${sides[0]} cm, ${sides[1]} cm, ${sides[2]} cm right-angled?`,
            isRight ? (si ? 'ඔව්, සෘජුකෝණී ත්‍රිකෝණයකි' : 'Yes, it is right-angled') : (si ? 'නැත, සෘජුකෝණී නොවේ' : 'No, not right-angled'),
            [isRight ? (si ? 'නැත, සෘජුකෝණී නොවේ' : 'No, not right-angled') : (si ? 'ඔව්, සෘජුකෝණී ත්‍රිකෝණයකි' : 'Yes, it is right-angled'), si ? 'සමපාද ත්‍රිකෝණයකි' : 'Equilateral triangle', si ? 'කිව නොහැක' : 'Cannot be determined'],
            si ? `${sides[0]}² + ${sides[1]}² අගය ${sides[2]}² ට සමානදැයි පරීක්ෂා කරන්න.` : `Check whether ${sides[0]}² + ${sides[1]}² equals ${sides[2]}².`,
            si ? `${sides[0]*sides[0]} + ${sides[1]*sides[1]} = ${sides[0]*sides[0]+sides[1]*sides[1]} සහ ${sides[2]}² = ${sides[2]*sides[2]}.` : `${sides[0]}² + ${sides[1]}² = ${sides[0]*sides[0]+sides[1]*sides[1]}, ${sides[2]}² = ${sides[2]*sides[2]}.`
        ));
    }
    return qs;
};

G9_QUIZZES['19.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20]];
    for (let i = 0; i < 5; i++) {
        const t = triples[i];
        qs.push(numQ(
            si ? `සෘජුකෝණී ත්‍රිකෝණයක සෘජු කෝණය සාදන පාද ${t[0]} cm හා ${t[1]} cm නම්, කර්ණය x හි දිග cm කීයද?` : `Find the hypotenuse x (in cm) of a right-angled triangle with legs ${t[0]} cm and ${t[1]} cm.`,
            t[2],
            si ? `x² = ${t[0]}² + ${t[1]}²` : `x² = ${t[0]}² + ${t[1]}²`,
            si ? `x² = ${t[0]*t[0]} + ${t[1]*t[1]} = ${t[2]*t[2]} ⇒ x = ${t[2]} cm` : `x² = ${t[2]*t[2]} ⇒ x = ${t[2]} cm`,
            svgRightTri(`${t[0]} cm`, `${t[1]} cm`, 'x')
        ));
    }
    for (let i = 0; i < 5; i++) {
        const t = triples[i];
        qs.push(numQ(
            si ? `කර්ණය ${t[2]} cm හා එක් පාදයක් ${t[0]} cm වන සෘජුකෝණී ත්‍රිකෝණයක අනෙක් පාදය x හි දිග cm කීයද?` : `A right-angled triangle has hypotenuse ${t[2]} cm and one leg ${t[0]} cm. Find the other leg x in cm.`,
            t[1],
            si ? `x² = ${t[2]}² - ${t[0]}²` : `x² = ${t[2]}² - ${t[0]}²`,
            si ? `x² = ${t[2]*t[2]} - ${t[0]*t[0]} = ${t[1]*t[1]} ⇒ x = ${t[1]} cm` : `x² = ${t[1]*t[1]} ⇒ x = ${t[1]} cm`,
            svgRightTri('x', `${t[0]} cm`, `${t[2]} cm`)
        ));
    }
    return qs;
};

// --- L20: Graphs ---
G9_QUIZZES['20.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const m = ri(2, 5), c = ri(-4, 6), x = ri(1, 6), y = m * x + c;
        const expr = c >= 0 ? `${m}x + ${c}` : `${m}x - ${-c}`;
        qs.push(numQ(
            si ? `y = ${expr} ශ්‍රිතයේ x = ${x} විට අනුරූප y අගය කීයද?` : `For the function y = ${expr}, find y when x = ${x}.`,
            y,
            si ? `x වෙනුවට ${x} ආදේශ කරන්න.` : `Substitute x = ${x}.`,
            si ? `y = ${m}(${x}) ${c >= 0 ? '+ ' + c : '- ' + (-c)} = ${y}` : `y = ${m}(${x}) ${c >= 0 ? '+ ' + c : '- ' + (-c)} = ${y}`
        ));
    }
    return qs;
};

G9_QUIZZES['20.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const m = pick([2, 3, 4, -2, -3]);
        qs.push(numQ(
            si ? `y = ${m}x සරල රේඛාවේ අනුක්‍රමණය (Gradient) කීයද?` : `What is the gradient of the straight line y = ${m}x?`,
            m,
            si ? `y = mx ආකාරයේ සමීකරණයක m යනු අනුක්‍රමණයයි.` : `In y = mx, m is the gradient.`,
            si ? `අනුක්‍රමණය m = ${m}` : `Gradient m = ${m}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const m = ri(2, 6), x = ri(2, 5), y = m * x;
        qs.push(numQ(
            si ? `මූල ලක්ෂ්‍යය හරහා යන y = mx රේඛාව (${x}, ${y}) ලක්ෂ්‍යය හරහා ගමන් කරයි නම්, අනුක්‍රමණය m කීයද?` : `A line y = mx passes through (${x}, ${y}). Find its gradient m.`,
            m,
            si ? `m = y / x` : `m = y / x`,
            si ? `m = ${y} / ${x} = ${m}` : `m = ${y} / ${x} = ${m}`
        ));
    }
    return qs;
};

G9_QUIZZES['20.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const m = ri(2, 6), c = ri(-7, 9);
        const eq = c >= 0 ? `y = ${m}x + ${c}` : `y = ${m}x - ${-c}`;
        qs.push(numQ(
            si ? `${eq} සරල රේඛාවේ අන්තඃඛණ්ඩය (y-intercept, c) කීයද?` : `Find the y-intercept (c) of the straight line ${eq}.`,
            c,
            si ? `y = mx + c හි c අගය අන්තඃඛණ්ඩය වේ.` : `In y = mx + c, c is the y-intercept.`,
            si ? `අන්තඃඛණ්ඩය c = ${c}` : `y-intercept c = ${c}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const m = ri(2, 5), c = ri(1, 8);
        qs.push(makeMCQ(
            si ? `y = ${m}x + ${c} රේඛාවට සමාන්තර වන සරල රේඛාවේ සමීකරණය කුමක්ද?` : `Which line is parallel to y = ${m}x + ${c}?`,
            `y = ${m}x - 3`,
            [`y = ${m + 1}x + ${c}`, `y = -${m}x + ${c}`, `y = ${c}x + ${m}`],
            si ? `සමාන්තර රේඛාවල අනුක්‍රමණ (m) සමාන වේ.` : `Parallel lines have equal gradients (m).`,
            si ? `අනුක්‍රමණය ${m} වන බැවින් y = ${m}x - 3 සමාන්තර වේ.` : `Both have gradient ${m}, so y = ${m}x - 3 is parallel.`
        ));
    }
    return qs;
};

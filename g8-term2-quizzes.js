/* =====================================================================
   8 ශ්‍රේණිය — 2 වන වාරය (පාඩම් 11 – 21)
   ගොනු නාමය: g8-term2-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ================= TERM 2: LESSONS 11 - 21 (38 EXERCISES) =================

// L11: Symmetry (11.1)
G8_QUIZZES['11.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const shapes = [
        { si: 'සමපාද ත්‍රිකෝණයක', en: 'an equilateral triangle', axes: 3, order: 3 },
        { si: 'සමචතුරස්‍රයක', en: 'a square', axes: 4, order: 4 },
        { si: 'ඍජුකෝණාස්‍රයක', en: 'a rectangle', axes: 2, order: 2 },
        { si: 'රොම්බසයක', en: 'a rhombus', axes: 2, order: 2 },
        { si: 'සම පංචාස්‍රයක', en: 'a regular pentagon', axes: 5, order: 5 },
        { si: 'සම ෂඩාස්‍රයක', en: 'a regular hexagon', axes: 6, order: 6 },
        { si: 'සමාන්තරාස්‍රයක', en: 'a parallelogram', axes: 0, order: 2 },
        { si: 'සමද්විපාද ත්‍රිකෝණයක', en: 'an isosceles triangle', axes: 1, order: 1 }
    ];
    for (let i = 0; i < 10; i++) {
        const s = shapes[i % shapes.length];
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `${s.si} ඇති ද්විපාර්ශ්වික සමමිතික අක්ෂ ගණන කීයද?` : `How many lines of bilateral symmetry does ${s.en} have?`,
                s.axes,
                si ? `රූපය සමපාත වන සේ නැමිය හැකි රේඛා ගණන සිතන්න.` : `Count the fold lines where both halves match.`,
                si ? `${s.si} සමමිතික අක්ෂ ${s.axes} ක් ඇත.` : `${s.en} has ${s.axes} line(s) of symmetry.`
            ));
        } else {
            qs.push(numQ(
                si ? `${s.si} භ්‍රමණ සමමිති ගණන (Order of rotational symmetry) කීයද?` : `What is the order of rotational symmetry of ${s.en}?`,
                s.order,
                si ? `360° ක් භ්‍රමණය කිරීමේදී මුල් පිහිටීමට සමපාත වන වාර ගණනයි.` : `Number of times it fits onto itself in a 360° turn.`,
                si ? `${s.si} භ්‍රමණ සමමිති ගණන ${s.order} කි.` : `Order of rotational symmetry is ${s.order}.`
            ));
        }
    }
    return qs;
};

// L12: Triangles & Quadrilaterals (12.1 - 12.4)
G8_QUIZZES['12.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(35, 85), b = ri(35, 75);
        const x = 180 - a - b;
        qs.push(numQ(
            si ? `ත්‍රිකෝණයක අභ්‍යන්තර කෝණ දෙකක් ${a}° සහ ${b}° නම්, තුන්වන කෝණය x සොයන්න.` : `Two interior angles of a triangle are ${a}° and ${b}°. Find the third angle x.`,
            x,
            si ? `ත්‍රිකෝණයක අභ්‍යන්තර කෝණවල එකතුව 180° වේ.` : `Interior angles of a triangle sum to 180°.`,
            si ? `x = 180° − (${a}° + ${b}°) = ${x}°.`: `x = 180° − (${a}° + ${b}°) = ${x}°.` ,
            svgTriangle(`${a}°`, `${b}°`, 'x')
        ));
    }
    return qs;
};

G8_QUIZZES['12.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(70, 115), b = ri(65, 110), c = ri(60, 105);
        const x = 360 - (a + b + c);
        qs.push(numQ(
            si ? `චතුරස්‍රයක අභ්‍යන්තර කෝණ තුනක් ${a}°, ${b}° සහ ${c}° නම්, සිව්වන කෝණය x සොයන්න.` : `Three interior angles of a quadrilateral are ${a}°, ${b}°, and ${c}°. Find the fourth angle x.`,
            x,
            si ? `චතුරස්‍රයක අභ්‍යන්තර කෝණවල එකතුව 360° වේ.` : `Interior angles of a quadrilateral sum to 360°.`,
            si ? `x = 360° − (${a}° + ${b}° + ${c}°) = ${x}°.`: `x = 360° − (${a}° + ${b}° + ${c}°) = ${x}°.` ,
            svgQuad(`${a}°`, `${b}°`, `${c}°`, 'x')
        ));
    }
    return qs;
};

G8_QUIZZES['12.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(100, 145), b = ri(95, 140);
            const x = 360 - a - b;
            qs.push(numQ(
                si ? `ත්‍රිකෝණයක පාද පිළිවෙළින් දිගු කිරීමෙන් සෑදෙන බාහිර කෝණ දෙකක් ${a}° සහ ${b}° නම්, තුන්වන බාහිර කෝණය x කොපමණද?` : `Two exterior angles of a triangle are ${a}° and ${b}°. Find the third exterior angle x.`,
                x,
                si ? `ත්‍රිකෝණයක බාහිර කෝණවල එකතුව 360° වේ.` : `Exterior angles of a triangle sum to 360°.`,
                si ? `x = 360° − (${a}° + ${b}°) = ${x}°.`: `x = 360° − (${a}° + ${b}°) = ${x}°.`
            ));
        } else {
            const a = ri(40, 75), b = ri(35, 70);
            const ext = a + b;
            qs.push(numQ(
                si ? `ත්‍රිකෝණයක අභ්‍යන්තර සම්මුඛ කෝණ දෙකක් ${a}° සහ ${b}° නම්, ඊට අනුරූප බාහිර කෝණය කොපමණද?` : `Two interior opposite angles of a triangle are ${a}° and ${b}°. Find the exterior angle.`,
                ext,
                si ? `බාහිර කෝණය අභ්‍යන්තර සම්මුඛ කෝණ දෙකේ එකතුවට සමාන වේ.` : `Exterior angle equals the sum of the two interior opposite angles.`,
                si ? `${a}° + ${b}° = ${ext}°.`: `${a}° + ${b}° = ${ext}°.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['12.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(70, 110), b = ri(70, 110), c = ri(65, 105);
        const x = 360 - (a + b + c);
        qs.push(numQ(
            si ? `චතුරස්‍රයක බාහිර කෝණ තුනක් ${a}°, ${b}° සහ ${c}° නම්, සිව්වන බාහිර කෝණය x සොයන්න.` : `Three exterior angles of a quadrilateral are ${a}°, ${b}°, and ${c}°. Find the fourth exterior angle x.`,
            x,
            si ? `ඕනෑම උත්තල බහු-අස්‍රයක බාහිර කෝණවල එකතුව 360° වේ.` : `Exterior angles of any convex polygon sum to 360°.`,
            si ? `x = 360° − (${a}° + ${b}° + ${c}°) = ${x}°.`: `x = 360° − (${a}° + ${b}° + ${c}°) = ${x}°.`
        ));
    }
    return qs;
};

// L13: Fractions I - Multiplication (13.1 - 13.4)
G8_QUIZZES['13.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const den = pick([3, 4, 5, 6, 7, 8]);
        const num = ri(1, den - 1);
        const mult = ri(2, 5);
        const w = den * mult;
        const ans = num * mult;
        qs.push(numQ(
            si ? `අගය සොයන්න: ${num}/${den} × ${w}` : `Evaluate: ${num}/${den} × ${w}`,
            ans,
            si ? `${w} යන්න ${den} න් බෙදා ${num} න් ගුණ කරන්න.` : `Divide ${w} by ${den} and multiply by ${num}.`,
            si ? `(${num} × ${w}) ÷ ${den} = ${num} × ${mult} = ${ans}.` : `(${num} × ${w}) ÷ ${den} = ${num} × ${mult} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['13.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(1, 5), b = ri(a + 1, 7), c = ri(1, 5), d = ri(c + 1, 8);
        const ans = fracStr(a * c, b * d);
        const w1 = fracStr(a + c, b + d);
        const w2 = fracStr(a * d, b * c);
        const w3 = fracStr(a * c + 1, b * d);
        qs.push(makeMCQ(
            si ? `ගුණ කර සරලතම ආකාරයෙන් ලියන්න: ${a}/${b} × ${c}/${d}` : `Multiply and simplify: ${a}/${b} × ${c}/${d}`,
            ans,
            [w1, w2, w3],
            si ? `ලවය ලවයෙන් ද හරය හරයෙන් ද ගුණ කර සුළු කරන්න.` : `Multiply numerators together and denominators together.`,
            si ? `(${a}×${c}) / (${b}×${d}) = ${ans}.` : `(${a}×${c}) / (${b}×${d}) = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['13.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const w = ri(1, 3), num = ri(1, 3), den = ri(num + 1, 5);
        const impN = w * den + num;
        const fN = ri(1, 3), fD = ri(fN + 1, 5);
        const pN = impN * fN, pD = den * fD;
        const ans = mixedStr(pN, pD);
        qs.push(makeMCQ(
            si ? `ගුණ කරන්න: ${w} ${num}/${den} × ${fN}/${fD}` : `Multiply: ${w} ${num}/${den} × ${fN}/${fD}`,
            ans,
            [mixedStr(pN + 1, pD), mixedStr(pN, pD + 1), `${w} ${fracStr(num * fN, den * fD)}`],
            si ? `මිශ්‍ර සංඛ්‍යාව විෂම භාගයක් බවට පත් කර ගුණ කරන්න.` : `Convert the mixed number to an improper fraction first.`,
            si ? `${impN}/${den} × ${fN}/${fD} = ${fracStr(pN, pD)} = ${ans}.` : `${impN}/${den} × ${fN}/${fD} = ${fracStr(pN, pD)} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['13.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const w1 = ri(1, 2), n1 = 1, d1 = pick([2, 3, 4]);
        const w2 = ri(1, 2), n2 = 1, d2 = pick([3, 5]);
        const pN = (w1 * d1 + n1) * (w2 * d2 + n2), pD = d1 * d2;
        const ans = mixedStr(pN, pD);
        qs.push(makeMCQ(
            si ? `ගුණ කරන්න: ${w1} ${n1}/${d1} × ${w2} ${n2}/${d2}` : `Multiply: ${w1} ${n1}/${d1} × ${w2} ${n2}/${d2}`,
            ans,
            [`${w1 * w2} ${fracStr(1, d1 * d2)}`, mixedStr(pN + 2, pD), mixedStr(pN - 1, pD)],
            si ? `මිශ්‍ර සංඛ්‍යා දෙකම විෂම භාග කර ගුණ කරන්න.` : `Convert both mixed numbers to improper fractions first.`,
            si ? `${w1 * d1 + n1}/${d1} × ${w2 * d2 + n2}/${d2} = ${ans}.` : `${w1 * d1 + n1}/${d1} × ${w2 * d2 + n2}/${d2} = ${ans}.`
        ));
    }
    return qs;
};

// L14: Fractions II - Division (14.1 - 14.6)
G8_QUIZZES['14.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(2, 7), b = ri(a + 1, 11);
            const g = gcd(a, b);
            const na = a / g, nb = b / g;
            const ans = `${nb}/${na}`;
            qs.push(makeMCQ(
                si ? `${na}/${nb} හි පරස්පරය (Reciprocal) කුමක්ද?` : `What is the reciprocal of ${na}/${nb}?`,
                ans,
                [`${na}/${nb}`, `−${na}/${nb}`, `1/${nb}`],
                si ? `ලවය හා හරය මාරු කරන්න.` : `Swap the numerator and denominator.`,
                si ? `${na}/${nb} × ${nb}/${na} = 1 බැවින් පරස්පරය ${ans} වේ.` : `Swapping gives ${ans}.`
            ));
        } else {
            const w = ri(3, 12);
            const ans = `1/${w}`;
            qs.push(makeMCQ(
                si ? `${w} හි පරස්පරය කුමක්ද?` : `What is the reciprocal of ${w}?`,
                ans,
                [`${w}`, `−${w}`, `${w}/1`],
                si ? `${w} = ${w}/1 ලෙස සලකන්න.` : `Write ${w} as ${w}/1 and invert.`,
                si ? `${w} හි පරස්පරය 1/${w} වේ.` : `The reciprocal of ${w} is 1/${w}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['14.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 5), b = ri(a + 1, 7), w = ri(2, 5);
        const ans = fracStr(a, b * w);
        qs.push(makeMCQ(
            si ? `බෙදන්න: ${a}/${b} ÷ ${w}` : `Divide: ${a}/${b} ÷ ${w}`,
            ans,
            [fracStr(a * w, b), fracStr(b * w, a), fracStr(a + 1, b * w)],
            si ? `${w} හි පරස්පරය (1/${w}) න් ගුණ කරන්න.` : `Multiply by the reciprocal 1/${w}.`,
            si ? `${a}/${b} × 1/${w} = ${ans}.` : `${a}/${b} × 1/${w} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['14.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const num = pick([2, 3, 4]), den = pick([3, 5, 7]);
        const w = num * ri(2, 5);
        const ans = (w / num) * den;
        qs.push(numQ(
            si ? `බෙදන්න: ${w} ÷ ${num}/${den}` : `Divide: ${w} ÷ ${num}/${den}`,
            ans,
            si ? `${num}/${den} හි පරස්පරය ${den}/${num} න් ගුණ කරන්න.` : `Multiply ${w} by ${den}/${num}.`,
            si ? `${w} × ${den}/${num} = ${ans}.` : `${w} × ${den}/${num} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['14.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(1, 5), b = ri(a + 1, 7), c = ri(1, 4), d = ri(c + 1, 6);
        const ans = mixedStr(a * d, b * c);
        qs.push(makeMCQ(
            si ? `බෙදන්න: ${a}/${b} ÷ ${c}/${d}` : `Divide: ${a}/${b} ÷ ${c}/${d}`,
            ans,
            [fracStr(a * c, b * d), mixedStr(b * c, a * d), mixedStr(a * d + 1, b * c)],
            si ? `${c}/${d} හි පරස්පරය ${d}/${c} න් ගුණ කරන්න.` : `Multiply by the reciprocal ${d}/${c}.`,
            si ? `${a}/${b} × ${d}/${c} = ${ans}.` : `${a}/${b} × ${d}/${c} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['14.5'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const w = ri(1, 3), n = 1, d = pick([2, 3, 4]), k = ri(2, 4);
        const impN = w * d + n;
        const ans = mixedStr(impN, d * k);
        qs.push(makeMCQ(
            si ? `බෙදන්න: ${w} ${n}/${d} ÷ ${k}` : `Divide: ${w} ${n}/${d} ÷ ${k}`,
            ans,
            [mixedStr(impN * k, d), `${w} ${fracStr(n, d * k)}`, mixedStr(impN + 1, d * k)],
            si ? `මිශ්‍ර සංඛ්‍යාව විෂම භාගයකට හරවා ${k} හි පරස්පරයෙන් ගුණ කරන්න.` : `Convert to an improper fraction and multiply by 1/${k}.`,
            si ? `${impN}/${d} × 1/${k} = ${ans}.` : `${impN}/${d} × 1/${k} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['14.6'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const w1 = ri(2, 4), n1 = 1, d1 = 2;
        const w2 = 1, n2 = 1, d2 = pick([2, 3, 4]);
        const pN = (w1 * d1 + n1) * d2, pD = d1 * (w2 * d2 + n2);
        const ans = mixedStr(pN, pD);
        qs.push(makeMCQ(
            si ? `බෙදන්න: ${w1} ${n1}/${d1} ÷ ${w2} ${n2}/${d2}` : `Divide: ${w1} ${n1}/${d1} ÷ ${w2} ${n2}/${d2}`,
            ans,
            [mixedStr(pD, pN), `${w1} ${fracStr(1, 2)}`, mixedStr(pN + 1, pD)],
            si ? `දෙකම විෂම භාග බවට පත් කර දෙවන භාගයේ පරස්පරයෙන් ගුණ කරන්න.` : `Convert both to improper fractions and multiply by the reciprocal.`,
            si ? `${w1 * d1 + n1}/${d1} × ${d2}/${w2 * d2 + n2} = ${ans}.` : `${w1 * d1 + n1}/${d1} × ${d2}/${w2 * d2 + n2} = ${ans}.`
        ));
    }
    return qs;
};

// L15: Decimals (15.1 - 15.4)
G8_QUIZZES['15.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const dec = roundDec(ri(12, 65) / 10, 1), w = ri(3, 9);
        const ans = roundDec(dec * w, 2);
        qs.push(numQ(
            si ? `ගුණ කරන්න: ${dec} × ${w}` : `Multiply: ${dec} × ${w}`,
            ans,
            si ? `දශම තිත නොසලකා ගුණ කර, දශම ස්ථාන ගණන තබන්න.` : `Multiply ignoring the decimal point, then place 1 decimal place.`,
            si ? `${dec} × ${w} = ${ans}.` : `${dec} × ${w} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['15.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = roundDec(ri(12, 48) / 10, 1), b = roundDec(ri(2, 9) / 10, 1);
        const ans = roundDec(a * b, 2);
        qs.push(numQ(
            si ? `ගුණ කරන්න: ${a} × ${b}` : `Multiply: ${a} × ${b}`,
            ans,
            si ? `පිළිතුරේ මුළු දශම ස්ථාන 2 ක් තිබිය යුතුය.` : `The product has 1 + 1 = 2 decimal places.`,
            si ? `${a} × ${b} = ${ans}.` : `${a} × ${b} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['15.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const d = roundDec(pick([0.2, 0.4, 0.5, 0.8, 1.2, 1.5, 2.5]), 1);
        const ans = ri(4, 15);
        const w = roundDec(d * ans, 1);
        if (Number.isInteger(w)) {
            qs.push(numQ(
                si ? `බෙදන්න: ${w} ÷ ${d}` : `Divide: ${w} ÷ ${d}`,
                ans,
                si ? `භාජ්‍යය හා භාජකය 10 න් ගුණ කර පූර්ණ සංඛ්‍යා බවට පත් කරන්න.` : `Multiply both numbers by 10 to remove the decimal.`,
                si ? `${w * 10} ÷ ${Math.round(d * 10)} = ${ans}.` : `${w * 10} ÷ ${Math.round(d * 10)} = ${ans}.`
            ));
        } else {
            const w2 = ri(3, 18) * 2;
            qs.push(numQ(
                si ? `බෙදන්න: ${w2} ÷ 0.5` : `Divide: ${w2} ÷ 0.5`,
                w2 * 2,
                si ? `0.5 න් බෙදීම යනු 2 න් ගුණ කිරීමට සමාන වේ.` : `Dividing by 0.5 is the same as multiplying by 2.`,
                si ? `${w2 * 10} ÷ 5 = ${w2 * 2}.` : `${w2 * 10} ÷ 5 = ${w2 * 2}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['15.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const b = roundDec(pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), 1);
        const ans = ri(3, 12);
        const a = roundDec(b * ans, 2);
        qs.push(numQ(
            si ? `බෙදන්න: ${a} ÷ ${b}` : `Divide: ${a} ÷ ${b}`,
            ans,
            si ? `භාජකය පූර්ණ සංඛ්‍යාවක් වන සේ දෙපසම 10 න් ගුණ කරන්න.` : `Multiply both by 10 so the divisor is a whole number.`,
            si ? `${roundDec(a * 10, 1)} ÷ ${Math.round(b * 10)} = ${ans}.` : `${roundDec(a * 10, 1)} ÷ ${Math.round(b * 10)} = ${ans}.`
        ));
    }
    return qs;
};

// L16: Ratio (16.1 - 16.3)
G8_QUIZZES['16.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 5), b = ri(a + 1, 8);
        const unit = ri(15, 45);
        const tot = (a + b) * unit;
        const shareA = a * unit;
        qs.push(numQ(
            si ? `රු. ${tot} ක මුදලක් ${a} : ${b} අනුපාතයට බෙදූ විට කුඩාම කොටස (රු.) කොපමණද?` : `Rs. ${tot} is shared in the ratio ${a} : ${b}. Find the smaller share (Rs.).`,
            shareA,
            si ? `මුළු කොටස් ගණන ${a} + ${b} = ${a + b} කි.` : `Total parts = ${a} + ${b} = ${a + b}.`,
            si ? `එක් කොටසක් = ${tot} ÷ ${a + b} = ${unit}. කුඩා කොටස = ${a} × ${unit} = රු. ${shareA}.` : `1 part = ${unit}; smaller share = ${a} × ${unit} = Rs. ${shareA}.`
        ));
    }
    return qs;
};

G8_QUIZZES['16.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const c1 = ri(2, 4) * 10000, m1 = ri(4, 8);
        const c2 = ri(3, 5) * 10000, m2 = ri(3, 6);
        const p1 = (c1 / 10000) * m1, p2 = (c2 / 10000) * m2;
        const unit = ri(500, 1500);
        const totProfit = (p1 + p2) * unit;
        const ans = p1 * unit;
        qs.push(numQ(
            si ? `කමල් රු. ${c1} ක් මාස ${m1} ක් ද නිමල් රු. ${c2} ක් මාස ${m2} ක් ද යොදවා ව්‍යාපාරයක් කළහ. ලැබුණු රු. ${totProfit} ක ලාභයෙන් කමල්ට ලැබෙන කොටස (රු.) කීයද?`
                : `Kamal invested Rs. ${c1} for ${m1} months and Nimal invested Rs. ${c2} for ${m2} months. Out of Rs. ${totProfit} profit, find Kamal's share (Rs.).`,
            ans,
            si ? `ලාභය බෙදන අනුපාතය = (මුදල × කාලය) අනුපාතයයි.` : `Profit ratio = ratio of (capital × time).`,
            si ? `අනුපාතය ${p1} : ${p2}. කමල්ගේ කොටස = ${p1}/${p1 + p2} × ${totProfit} = රු. ${ans}.` : `Ratio is ${p1}:${p2}. Kamal's share = Rs. ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['16.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 3), b1 = ri(3, 5), b2 = ri(2, 4), c = ri(3, 5);
        const L = lcm(b1, b2);
        const A = a * (L / b1), B = L, C = c * (L / b2);
        const g = gcd(gcd(A, B), C);
        const ans = `${A / g} : ${B / g} : ${C / g}`;
        qs.push(makeMCQ(
            si ? `A : B = ${a} : ${b1} සහ B : C = ${b2} : ${c} නම්, A : B : C සන්තත අනුපාතය සොයන්න.` : `If A : B = ${a} : ${b1} and B : C = ${b2} : ${c}, find A : B : C.`,
            ans,
            [`${a} : ${b1 + b2} : ${c}`, `${a * b2} : ${b1} : ${c * b1}`, `${A / g} : ${B / g} : ${C / g + 1}`],
            si ? `B හි අගයන් (${b1} සහ ${b2}) කුඩා පොදු ගුණාකාරය (${L}) ට සමාන කරන්න.` : `Make the B terms equal using LCM(${b1}, ${b2}) = ${L}.`,
            si ? `A : B : C = ${ans}.` : `A : B : C = ${ans}.`
        ));
    }
    return qs;
};

// L17: Equations (17.1 - 17.3)
G8_QUIZZES['17.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const x = ri(4, 15), k = ri(2, 5), add = ri(3, 12);
        const tot = k * x + add;
        qs.push(numQ(
            si ? `සංඛ්‍යාවක් ${k} න් ගුණ කර ${add} ක් එකතු කළ විට ${tot} ලැබේ නම් එම සංඛ්‍යාව කුමක්ද?` : `When a number is multiplied by ${k} and ${add} is added, the result is ${tot}. Find the number.`,
            x,
            si ? `සමීකරණය ${k}x + ${add} = ${tot} ගොඩනගා විසඳන්න.` : `Form and solve ${k}x + ${add} = ${tot}.`,
            si ? `${k}x = ${tot} − ${add} = ${tot - add} ⇒ x = ${x}.` : `${k}x = ${tot - add} ⇒ x = ${x}.`
        ));
    }
    return qs;
};

G8_QUIZZES['17.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const den = pick([2, 3, 4, 5]);
        const x = den * ri(2, 7);
        const b = ri(2, 9);
        const rhs = x / den + b;
        qs.push(numQ(
            si ? `විසඳන්න: x/${den} + ${b} = ${rhs}` : `Solve: x/${den} + ${b} = ${rhs}`,
            x,
            si ? `පළමුව දෙපසින් ${b} අඩු කරන්න.` : `Subtract ${b} from both sides first.`,
            si ? `x/${den} = ${rhs - b} ⇒ x = ${rhs - b} × ${den} = ${x}.` : `x/${den} = ${rhs - b} ⇒ x = ${x}.`
        ));
    }
    return qs;
};

G8_QUIZZES['17.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const k = ri(2, 5), b = ri(1, 6), x = ri(3, 12);
        const rhs = k * (x + b);
        qs.push(numQ(
            si ? `විසඳන්න: ${k}(x + ${b}) = ${rhs}` : `Solve: ${k}(x + ${b}) = ${rhs}`,
            x,
            si ? `වරහන් ඉවත් කර හෝ දෙපස ${k} න් බෙදා විසඳන්න.` : `Expand or divide both sides by ${k}.`,
            si ? `x + ${b} = ${rhs / k} ⇒ x = ${x}.` : `x + ${b} = ${rhs / k} ⇒ x = ${x}.`
        ));
    }
    return qs;
};

// L18: Percentages (18.1 - 18.6)
G8_QUIZZES['18.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const fracs = [[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 10, 30], [7, 20, 35], [9, 25, 36]];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const [n, d, p] = fracs[i];
            qs.push(numQ(
                si ? `${n}/${d} යන්න ප්‍රතිශතයක් (%) ලෙස දක්වන්න.` : `Express ${n}/${d} as a percentage (%).`,
                p,
                si ? `100% න් ගුණ කරන්න.` : `Multiply by 100%.`,
                si ? `${n}/${d} × 100% = ${p}%.` : `${n}/${d} × 100% = ${p}%.`
            ));
        } else {
            const dec = roundDec(ri(12, 88) / 100, 2);
            const p = Math.round(dec * 100);
            qs.push(numQ(
                si ? `${dec} දශම සංඛ්‍යාව ප්‍රතිශතයක් (%) ලෙස දක්වන්න.` : `Express ${dec} as a percentage (%).`,
                p,
                si ? `100% න් ගුණ කරන්න.` : `Multiply by 100%.`,
                si ? `${dec} × 100% = ${p}%.` : `${dec} × 100% = ${p}%.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['18.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const pcts = [15, 20, 25, 35, 40, 45, 60, 75, 80, 85];
    for (let i = 0; i < 10; i++) {
        const p = pcts[i];
        const ans = fracStr(p, 100);
        qs.push(makeMCQ(
            si ? `${p}% යන්න සරලතම භාගයක් ලෙස දක්වන්න.` : `Express ${p}% as a fraction in simplest form.`,
            ans,
            [fracStr(p + 5, 100), `${p}/10`, fracStr(100 - p, 100)],
            si ? `${p}/100 ලෙස ලියා සුළු කරන්න.` : `Write as ${p}/100 and simplify.`,
            si ? `${p}% = ${p}/100 = ${ans}.` : `${p}% = ${p}/100 = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['18.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const pairs = [[1, 4, 25], [3, 5, 60], [2, 5, 40], [3, 10, 30], [7, 20, 35], [9, 25, 36], [1, 2, 50], [3, 4, 75], [4, 5, 80], [9, 10, 90]];
    for (let i = 0; i < 10; i++) {
        const [a, b, p] = pairs[i];
        qs.push(numQ(
            si ? `${a} : ${b} අනුපාතය ප්‍රතිශතයක් (%) ලෙස දක්වන්න.` : `Express the ratio ${a} : ${b} as a percentage (%).`,
            p,
            si ? `අනුපාතය භාගයක් ලෙස ලියා 100% න් ගුණ කරන්න.` : `Write as ${a}/${b} and multiply by 100%.`,
            si ? `${a}/${b} × 100% = ${p}%.` : `${a}/${b} × 100% = ${p}%.`
        ));
    }
    return qs;
};

G8_QUIZZES['18.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const tot = pick([40, 50, 80, 100, 200, 250, 500]);
        const p = pick([15, 20, 25, 30, 40, 60, 75]);
        const part = (tot * p) / 100;
        qs.push(numQ(
            si ? `සිසුන් ${tot} දෙනෙකුගෙන් ${part} දෙනෙකු විභාගය සමත් වූහ. සමත් වූ ප්‍රතිශතය (%) කීයද?` : `${part} out of ${tot} students passed an exam. What percentage (%) passed?`,
            p,
            si ? `(${part}/${tot}) × 100% ගණනය කරන්න.` : `Calculate (${part}/${tot}) × 100%.`,
            si ? `(${part} ÷ ${tot}) × 100% = ${p}%.` : `(${part} ÷ ${tot}) × 100% = ${p}%.`
        ));
    }
    return qs;
};

G8_QUIZZES['18.5'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const tot = ri(4, 15) * 100;
        const p = pick([10, 15, 20, 25, 30, 40, 60, 75]);
        const ans = (tot * p) / 100;
        qs.push(numQ(
            si ? `රු. ${tot} කින් ${p}% ක් යනු රුපියල් කීයද?` : `Find ${p}% of Rs. ${tot}.`,
            ans,
            si ? `(${p}/100) × ${tot} ගණනය කරන්න.` : `Compute (${p}/100) × ${tot}.`,
            si ? `${p}/100 × ${tot} = රු. ${ans}.` : `${p}/100 × ${tot} = Rs. ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['18.6'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const p = pick([20, 25, 40, 50, 60, 75]);
        const tot = ri(4, 12) * 100;
        const part = (tot * p) / 100;
        qs.push(numQ(
            si ? `මුදලකින් ${p}% ක් රු. ${part} නම්, මුළු මුදල (රු.) කොපමණද?` : `If ${p}% of a sum of money is Rs. ${part}, find the total sum (Rs.).`,
            tot,
            si ? `100% සෙවීමට ${part} × (100/${p}) ගණනය කරන්න.` : `Calculate ${part} × (100/${p}).`,
            si ? `මුළු මුදල = (${part} ÷ ${p}) × 100 = රු. ${tot}.` : `Total = (${part} ÷ ${p}) × 100 = Rs. ${tot}.`
        ));
    }
    return qs;
};

// L19: Sets (19.1 - 19.3)
G8_QUIZZES['19.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(1, 3), b = a + 2, c = b + 2, d = c + 2;
        const test = i % 2 === 0 ? b : b + 1;
        const isIn = i % 2 === 0;
        const ans = isIn ? '∈' : '∉';
        qs.push(makeMCQ(
            si ? `A = {${a}, ${b}, ${c}, ${d}} නම් ${test} ___ A හි හිස්තැනට සුදුසු සංකේතය කුමක්ද?` : `If A = {${a}, ${b}, ${c}, ${d}}, which symbol fills ${test} ___ A?`,
            ans,
            [isIn ? '∉' : '∈', '⊂', '∅'],
            si ? `අවයවය කුලකය තුළ ඇත්නම් ∈ ද නැත්නම් ∉ ද යොදන්න.` : `Use ∈ if it belongs to A, otherwise ∉.`,
            si ? `${test} යන්න A කුලකයේ ${isIn ? 'අවයවයකි' : 'අවයවයක් නොවේ'}.` : `${test} ${isIn ? 'is' : 'is not'} an element of A.`
        ));
    }
    return qs;
};

G8_QUIZZES['19.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const k = ri(2, 4), max = k * ri(4, 7);
            const count = Math.floor(max / k);
            qs.push(numQ(
                si ? `A = {${max} ට නොවැඩි ${k} හි ධන ගුණාකාර} නම් n(A) කොපමණද?` : `Let A = {positive multiples of ${k} up to ${max}}. Find n(A).`,
                count,
                si ? `A කුලකයේ ඇති මුළු අවයව ගණන ගණන් කරන්න.` : `Count the number of elements in set A.`,
                si ? `A හි අවයව ${count} ක් ඇති බැවින් n(A) = ${count}.` : `There are ${count} elements, so n(A) = ${count}.`
            ));
        } else {
            const primes = [2, 3, 5, 7, 11, 13, 17, 19];
            const limit = pick([10, 12, 15, 18, 20]);
            const count = primes.filter(p => p < limit).length;
            qs.push(numQ(
                si ? `P = {${limit} ට අඩු ප්‍රථමක සංඛ්‍යා} නම් n(P) කීයද?` : `Let P = {prime numbers less than ${limit}}. Find n(P).`,
                count,
                si ? `1 ප්‍රථමක සංඛ්‍යාවක් නොවේ.` : `Remember 1 is not a prime number.`,
                si ? `අවයව: {${primes.filter(p => p < limit).join(', ')}} ⇒ n(P) = ${count}.` : `Primes: {${primes.filter(p => p < limit).join(', ')}} ⇒ n(P) = ${count}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['19.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `අභිශූන්‍ය කුලකයක (∅) අවයව ගණන n(∅) කීයද?` : `What is the number of elements n(∅) in a null set?`,
                0,
                si ? `අභිශූන්‍ය කුලකයක කිසිදු අවයවයක් නැත.` : `A null (empty) set contains no elements.`,
                si ? `n(∅) = 0 වේ.` : `n(∅) = 0.`
            ));
        } else {
            qs.push(makeMCQ(
                si ? `පහත කුමන කුලකය අභිශූන්‍ය කුලකයක් වේද?` : `Which of the following is a null set?`,
                si ? '2 ට අඩු ප්‍රථමක සංඛ්‍යා කුලකය' : 'Set of prime numbers less than 2',
                si ? ['ඉරට්ටේ ප්‍රථමක සංඛ්‍යා කුලකය', '10 ට අඩු 5 හි ගුණාකාර', '{0}'] : ['Set of even prime numbers', 'Multiples of 5 less than 10', '{0}'],
                si ? `අවයව කිසිවක් නොමැති කුලකය තෝරන්න.` : `Choose the set with zero elements.`,
                si ? `2 ට අඩු ප්‍රථමක සංඛ්‍යා නොමැති බැවින් එය ∅ වේ.` : `There are no primes less than 2, so it is empty.`
            ));
        }
    }
    return qs;
};

// L20: Area (20.1 - 20.3)
G8_QUIZZES['20.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const b = ri(6, 20), h = ri(4, 14);
        const area = (b * h) / 2;
        qs.push(numQ(
            si ? `ආධාරකය ${b} cm සහ ලම්බ උස ${h} cm වන ත්‍රිකෝණයක වර්ගඵලය (cm²) කොපමණද?` : `Find the area (cm²) of a triangle with base ${b} cm and perpendicular height ${h} cm.`,
            area,
            si ? `ත්‍රිකෝණයේ වර්ගඵලය = ½ × ආධාරකය × උස.` : `Area = ½ × base × height.`,
            si ? `½ × ${b} × ${h} = ${area} cm².` : `½ × ${b} × ${h} = ${area} cm².`
        ));
    }
    return qs;
};

G8_QUIZZES['20.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const l = ri(10, 18), w = ri(6, 12), h = ri(4, 8);
        const tot = l * w + 0.5 * l * h;
        qs.push(numQ(
            si ? `දිග ${l} cm, පළල ${w} cm වූ ඍජුකෝණාස්‍රයක් මත ආධාරකය ${l} cm සහ උස ${h} cm වූ ත්‍රිකෝණයක් තබා සෑදූ සංයුක්ත රූපයේ මුළු වර්ගඵලය (cm²) කොපමණද?`
                : `A composite figure consists of a ${l} cm × ${w} cm rectangle with a triangle of base ${l} cm and height ${h} cm on top. Find its total area (cm²).`,
            tot,
            si ? `ඍජුකෝණාස්‍රයේ වර්ගඵලය + ත්‍රිකෝණයේ වර්ගඵලය.` : `Rectangle area + Triangle area.`,
            si ? `(${l}×${w}) + (½×${l}×${h}) = ${l * w} + ${0.5 * l * h} = ${tot} cm².` : `${l * w} + ${0.5 * l * h} = ${tot} cm².`
        ));
    }
    return qs;
};

G8_QUIZZES['20.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(3, 10);
            const sa = 6 * a * a;
            qs.push(numQ(
                si ? `පැත්තක දිග ${a} cm වූ ඝනකයක මුළු පෘෂ්ඨ වර්ගඵලය (cm²) කොපමණද?` : `Find the total surface area (cm²) of a cube of side ${a} cm.`,
                sa,
                si ? `ඝනකයේ මුළු පෘෂ්ඨ වර්ගඵලය = 6a².` : `Surface area of a cube = 6a².`,
                si ? `6 × ${a}² = 6 × ${a * a} = ${sa} cm².` : `6 × ${a}² = ${sa} cm².`
            ));
        } else {
            const l = ri(5, 10), w = ri(3, 6), h = ri(2, 5);
            const sa = 2 * (l * w + w * h + l * h);
            qs.push(numQ(
                si ? `දිග ${l} cm, පළල ${w} cm සහ උස ${h} cm වූ ඝනකාභයක මුළු පෘෂ්ඨ වර්ගඵලය (cm²) කොපමණද?` : `Find the total surface area (cm²) of a cuboid measuring ${l} cm × ${w} cm × ${h} cm.`,
                sa,
                si ? `සූත්‍රය: 2(lw + wh + lh).` : `Use 2(lw + wh + lh).`,
                si ? `2(${l * w} + ${w * h} + ${l * h}) = ${sa} cm².` : `2(${l * w} + ${w * h} + ${l * h}) = ${sa} cm².`
            ));
        }
    }
    return qs;
};

// L21: Time (21.1)
G8_QUIZZES['21.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const gmtH = ri(4, 12);
            const slTotalMin = gmtH * 60 + 330; // +05:30
            const slH = Math.floor(slTotalMin / 60);
            const slM = slTotalMin % 60;
            const ans = `${String(slH).padStart(2, '0')}:${String(slM).padStart(2, '0')}`;
            qs.push(makeMCQ(
                si ? `ග්‍රිනිච් මධ්‍යන්‍ය වේලාව (GMT) ${String(gmtH).padStart(2, '0')}:00 නම්, ශ්‍රී ලංකාවේ (+05:30) සම්මත වේලාව කීයද?` : `If GMT is ${String(gmtH).padStart(2, '0')}:00, what is the standard time in Sri Lanka (+05:30)?`,
                ans,
                [`${String((slH + 1) % 24).padStart(2, '0')}:${String(slM).padStart(2, '0')}`, `${String(slH).padStart(2, '0')}:00`, `${String((gmtH + 5) % 24).padStart(2, '0')}:00`],
                si ? `ශ්‍රී ලංකාව GMT වේලාවට පැය 5 මිනිත්තු 30 ක් ඉදිරියෙන් සිටී.` : `Sri Lanka is 5 hours 30 minutes ahead of GMT.`,
                si ? `${String(gmtH).padStart(2, '0')}:00 + 05:30 = ${ans}.` : `${String(gmtH).padStart(2, '0')}:00 + 05:30 = ${ans}.`
            ));
        } else {
            const diff = ri(2, 6);
            const t1 = ri(8, 14);
            const ans = `${String(t1 + diff).padStart(2, '0')}:00`;
            qs.push(makeMCQ(
                si ? `A නගරය (+${diff}:00) සහ ග්‍රිනිච් (GMT) අතර වේලා වෙනස පැය ${diff} කි. GMT වේලාව ${String(t1).padStart(2, '0')}:00 නම් A නගරයේ වේලාව කීයද?`
                    : `City A is in time zone +${diff}:00. When GMT is ${String(t1).padStart(2, '0')}:00, what is the time in City A?`,
                ans,
                [`${String(t1 - diff).padStart(2, '0')}:00`, `${String(t1 + diff + 1).padStart(2, '0')}:00`, `${String(t1 + diff - 1).padStart(2, '0')}:00`],
                si ? `ධන වේලා කලාපයක් (+) බැවින් පැය ${diff} ක් එකතු කරන්න.` : `Since it is +${diff}:00, add ${diff} hours to GMT.`,
                si ? `${String(t1).padStart(2, '0')}:00 + ${diff} පැය = ${ans}.` : `${String(t1).padStart(2, '0')}:00 + ${diff} hours = ${ans}.`
            ));
        }
    }
    return qs;
};

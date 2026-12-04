/* =====================================================================
   8 ශ්‍රේණිය — 1 වන වාරය (පාඩම් 01 – 10)
   ගොනු නාමය: g8-term1-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ================= TERM 1: LESSONS 1 - 10 (39 EXERCISES) =================

// L01: Number Patterns (1.1 - 1.4)
G8_QUIZZES['1.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 3 === 0) {
            const a = ri(2, 12), d = ri(3, 9);
            const t5 = a + 4 * d;
            qs.push(numQ(
                si ? `${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ... සංඛ්‍යා රටාවේ ඊළඟ (5 වන) පදය කුමක්ද?` : `Find the next (5th) term of the number pattern ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ...`,
                t5,
                si ? `පොදු අන්තරය (${d}) එකතු කරන්න.` : `Add the common difference (${d}).`,
                si ? `රටාව +${d} බැගින් වැඩි වේ: ${a + 3 * d} + ${d} = ${t5}.` : `Pattern increases by +${d}: ${a + 3 * d} + ${d} = ${t5}.`
            ));
        } else if (i % 3 === 1) {
            const a = ri(40, 80), d = ri(3, 8);
            const t5 = a - 4 * d;
            qs.push(numQ(
                si ? `${a}, ${a - d}, ${a - 2 * d}, ${a - 3 * d}, ... රටාවේ ඊළඟ පදය සොයන්න.` : `Find the next term of ${a}, ${a - d}, ${a - 2 * d}, ${a - 3 * d}, ...`,
                t5,
                si ? `එකිනෙක පද අතර වෙනස −${d} වේ.` : `Each term decreases by ${d}.`,
                si ? `${a - 3 * d} - ${d} = ${t5}.` : `${a - 3 * d} - ${d} = ${t5}.`
            ));
        } else {
            const k = ri(2, 3), a = ri(1, 3);
            const ans = a * Math.pow(k, 4);
            qs.push(numQ(
                si ? `${a}, ${a * k}, ${a * k * k}, ${a * k * k * k}, ... ගුණෝත්තර රටාවේ ඊළඟ පදය කුමක්ද?` : `Find the next term of ${a}, ${a * k}, ${a * k * k}, ${a * k * k * k}, ...`,
                ans,
                si ? `සෑම පදයක්ම ${k} න් ගුණ වේ.` : `Multiply each term by ${k}.`,
                si ? `${a * k * k * k} × ${k} = ${ans}.` : `${a * k * k * k} × ${k} = ${ans}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['1.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const k = ri(3, 12);
        if (i % 2 === 0) {
            const n = ri(6, 20);
            qs.push(numQ(
                si ? `සාධාරණ පදය ${k}n වන සංඛ්‍යා රටාවේ ${n} වන පදය සොයන්න.` : `Find the ${n}th term of the number pattern with general term ${k}n.`,
                k * n,
                si ? `n වෙනුවට ${n} ආදේශ කරන්න.` : `Substitute n = ${n}.`,
                si ? `${k} × ${n} = ${k * n}.` : `${k} × ${n} = ${k * n}.`
            ));
        } else {
            const val = k * ri(7, 18);
            const n = val / k;
            qs.push(numQ(
                si ? `${k}, ${2 * k}, ${3 * k}, ... රටාවේ කීවෙනි පදය ${val} වේද?` : `Which term of the pattern ${k}, ${2 * k}, ${3 * k}, ... is ${val}?`,
                n,
                si ? `${val} යනු ${k} න් බෙදූ විට ලැබෙන ස්ථානයයි.` : `Divide ${val} by ${k}.`,
                si ? `${k}n = ${val} ⇒ n = ${val} ÷ ${k} = ${n}.` : `${k}n = ${val} ⇒ n = ${val} ÷ ${k} = ${n}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['1.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const n = ri(5, 25);
            const ans = 2 * n - 1;
            qs.push(numQ(
                si ? `ඔත්තේ සංඛ්‍යා රටාවේ (1, 3, 5, ...) ${n} වන පදය කුමක්ද? (සාධාරණ පදය 2n − 1)` : `Find the ${n}th odd number in the pattern 1, 3, 5, ... (general term 2n − 1).`,
                ans,
                si ? `2n − 1 හි n = ${n} ආදේශ කරන්න.` : `Substitute n = ${n} into 2n − 1.`,
                si ? `2(${n}) − 1 = ${2 * n} − 1 = ${ans}.` : `2(${n}) − 1 = ${2 * n} − 1 = ${ans}.`
            ));
        } else {
            const n = ri(4, 15);
            const val = 2 * n - 1;
            qs.push(numQ(
                si ? `1, 3, 5, 7, ... රටාවේ ${val} යනු කීවෙනි පදයද?` : `Which term of 1, 3, 5, 7, ... is ${val}?`,
                n,
                si ? `2n − 1 = ${val} විසඳන්න.` : `Solve 2n − 1 = ${val}.`,
                si ? `2n = ${val + 1} ⇒ n = ${n}.` : `2n = ${val + 1} ⇒ n = ${n}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['1.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const n = ri(4, 15);
            const ans = n * n;
            qs.push(numQ(
                si ? `සමචතුරස්‍ර සංඛ්‍යා රටාවේ (1, 4, 9, 16, ...) ${n} වන පදය කුමක්ද?` : `Find the ${n}th square number (1, 4, 9, 16, ...).`,
                ans,
                si ? `n වන සමචතුරස්‍ර සංඛ්‍යාව n² වේ.` : `The nth square number is n².`,
                si ? `${n}² = ${n} × ${n} = ${ans}.` : `${n}² = ${n} × ${n} = ${ans}.`
            ));
        } else {
            const n = ri(4, 14);
            const ans = (n * (n + 1)) / 2;
            qs.push(numQ(
                si ? `ත්‍රිකෝණ සංඛ්‍යා රටාවේ (1, 3, 6, 10, ...) ${n} වන පදය කුමක්ද?` : `Find the ${n}th triangular number (1, 3, 6, 10, ...).`,
                ans,
                si ? `සූත්‍රය: n(n + 1) / 2.` : `Use the formula n(n + 1) / 2.`,
                si ? `${n} × (${n} + 1) ÷ 2 = ${n * (n + 1)} ÷ 2 = ${ans}.` : `${n} × (${n} + 1) ÷ 2 = ${n * (n + 1)} ÷ 2 = ${ans}.`
            ));
        }
    }
    return qs;
};

// L02: Perimeter (2.1)
G8_QUIZZES['2.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 3 === 0) {
            const l = ri(8, 20), w = ri(5, 14);
            const p = 2 * (l + w);
            qs.push(numQ(
                si ? `දිග ${l} cm සහ පළල ${w} cm වූ ඍජුකෝණාස්‍රයක කෙළවරකින් පැත්තක් 3 cm වූ සමචතුරස්‍රාකාර කොටසක් කපා ඉවත් කළ L-හැඩැති තල රූපයේ පරිමිතිය (cm) කොපමණද?`
                    : `A 3 cm × 3 cm square corner is cut from a ${l} cm × ${w} cm rectangle forming an L-shape. Find its perimeter in cm.`,
                p,
                si ? `කෙළවරෙන් සමචතුරස්‍රයක් කැපූ විට පරිමිතිය මුල් ඍජුකෝණාස්‍රයේ පරිමිතියට සමාන වේ.` : `Cutting a corner square keeps the perimeter equal to the original rectangle.`,
                si ? `පරිමිතිය = 2(${l} + ${w}) = ${p} cm.` : `Perimeter = 2(${l} + ${w}) = ${p} cm.`
            ));
        } else if (i % 3 === 1) {
            const s = ri(6, 16);
            const p = 3 * s + 2 * 4;
            qs.push(numQ(
                si ? `පැත්තක් ${s} cm වූ සමපාද ත්‍රිකෝණයක පාදමට 4 cm පළල ඍජුකෝණාස්‍රයක් (දිග ${s} cm) සම්බන්ධ කර ඇත. සංයුක්ත රූපයේ පරිමිතිය (cm) සොයන්න.`
                    : `A rectangle of length ${s} cm and width 4 cm is joined to the base of an equilateral triangle of side ${s} cm. Find the outer perimeter in cm.`,
                p,
                si ? `පිටත මායිම් දිගවල් පමණක් එකතු කරන්න (සම්බන්ධ වූ පාදය අත්හරින්න).` : `Add only the outer boundary edges.`,
                si ? `${s} + ${s} + 4 + ${s} + 4 = ${p} cm.` : `${s} + ${s} + 4 + ${s} + 4 = ${p} cm.`
            ));
        } else {
            const a = ri(5, 12), b = ri(4, 10), c = ri(3, 8);
            const p = 2 * (a + b) + 2 * c;
            const svg = svgWrap(`<path d="M50,120 L50,40 L130,40 L130,75 L230,75 L230,120 Z" fill="#fef3c7" stroke="#1e3a8a" stroke-width="3"/><text x="15" y="85" font-size="12">${a}</text><text x="82" y="30" font-size="12">${b}</text><text x="175" y="67" font-size="12">${c}</text>`, 280, 145);
            qs.push(numQ(
                si ? `පියගැටපෙළ හැඩැති සංයුක්ත රූපයේ සිරස් උස ${a} cm, ඉහළ තිරස් කොටස ${b} cm සහ පහළ තිරස් දිගුව ${c} cm නම් මුළු පරිමිතිය (cm) කොපමණද?`
                    : `Find the perimeter (in cm) of the stepped figure with total height ${a} cm, top horizontal ${b} cm, and lower horizontal step ${c} cm.`,
                p,
                si ? `මුළු තිරස් දිග = ${b} + ${c}, මුළු සිරස් උස = ${a}.` : `Total horizontal width = ${b} + ${c}, total vertical height = ${a}.`,
                si ? `පරිමිතිය = 2(${a} + ${b} + ${c}) = ${p} cm.` : `Perimeter = 2(${a} + ${b} + ${c}) = ${p} cm.`,
                svg
            ));
        }
    }
    return qs;
};

// L03: Angles (3.1 - 3.4)
G8_QUIZZES['3.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(15, 78);
            const ans = 90 - a;
            qs.push(numQ(
                si ? `${a}° කෝණයක අනුපූරක කෝණයේ අගය කොපමණද?` : `Find the complement of an angle of ${a}°.`,
                ans,
                si ? `අනුපූරක කෝණ දෙකක එකතුව 90° වේ.` : `Complementary angles add up to 90°.`,
                si ? `90° − ${a}° = ${ans}°.`: `90° − ${a}° = ${ans}°.`
            ));
        } else {
            const a = ri(35, 145);
            const ans = 180 - a;
            qs.push(numQ(
                si ? `${a}° කෝණයක පරිපූරක කෝණයේ අගය කොපමණද?` : `Find the supplement of an angle of ${a}°.`,
                ans,
                si ? `පරිපූරක කෝණ දෙකක එකතුව 180° වේ.` : `Supplementary angles add up to 180°.`,
                si ? `180° − ${a}° = ${ans}°.`: `180° − ${a}° = ${ans}°.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['3.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(40, 140);
            const x = 180 - a;
            qs.push(numQ(
                si ? `රූපයේ පරිදි සරල රේඛාවක් මත පිහිටි බද්ධ කෝණ දෙක ${a}° සහ x නම්, x හි අගය සොයන්න.` : `In the figure, two adjacent angles on a straight line are ${a}° and x. Find x.`,
                x,
                si ? `සරල රේඛාවක් මත බද්ධ කෝණවල එකතුව 180° වේ.` : `Angles on a straight line sum to 180°.`,
                si ? `x = 180° − ${a}° = ${x}°.`: `x = 180° − ${a}° = ${x}°.`,
                svgStraightLine(`${a}°`, 'x')
            ));
        } else {
            const a = ri(30, 75), b = ri(30, 75);
            const x = 180 - a - b;
            qs.push(numQ(
                si ? `සරල රේඛාවක් මත එකම ලක්ෂ්‍යයක පිහිටි කෝණ තුනක් ${a}°, x සහ ${b}° වේ. x හි අගය කොපමණද?` : `Three angles at a point on a straight line are ${a}°, x, and ${b}°. Find x.`,
                x,
                si ? `කෝණ තුනේ එකතුව 180° වේ.` : `All three angles sum to 180°.`,
                si ? `x = 180° − (${a}° + ${b}°) = ${x}°.`: `x = 180° − (${a}° + ${b}°) = ${x}°.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['3.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(60, 120), b = ri(50, 110), c = ri(40, 90);
        const x = 360 - (a + b + c);
        qs.push(numQ(
            si ? `ලක්ෂ්‍යයක් වටා පිහිටි කෝණ හතරක් ${a}°, ${b}°, ${c}° සහ x වේ. x හි අගය කොපමණද?` : `Four angles around a point are ${a}°, ${b}°, ${c}°, and x. Find x.`,
            x,
            si ? `ලක්ෂ්‍යයක් වටා ඇති කෝණවල එකතුව 360° වේ.` : `Angles around a point add up to 360°.`,
            si ? `x = 360° − (${a}° + ${b}° + ${c}°) = 360° − ${a + b + c}° = ${x}°.`: `x = 360° − (${a}° + ${b}° + ${c}°) = ${x}°.`
        ));
    }
    return qs;
};

G8_QUIZZES['3.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(35, 145);
            qs.push(numQ(
                si ? `සරල රේඛා දෙකක් ඡේදනය වන විට එක් කෝණයක් ${a}° නම්, එහි ප්‍රතිමුඛ කෝණය x කොපමණද?` : `Two straight lines intersect. If one angle is ${a}°, find its vertically opposite angle x.`,
                a,
                si ? `ප්‍රතිමුඛ කෝණ සමාන වේ.` : `Vertically opposite angles are equal.`,
                si ? `ප්‍රතිමුඛ කෝණ සමාන බැවින් x = ${a}°.`: `Since vertically opposite angles are equal, x = ${a}°.` ,
                svgVertOpp(`${a}°`, 'x')
            ));
        } else {
            const k = ri(2, 4), b = ri(10, 30);
            const x = ri(20, 45);
            const val = k * x + b;
            qs.push(numQ(
                si ? `රේඛා දෙකක් ඡේදනය වීමෙන් සෑදෙන ප්‍රතිමුඛ කෝණ යුගලයක් (${k}x + ${b})° සහ ${val}° වේ. x හි අගය සොයන්න.` : `A pair of vertically opposite angles measure (${k}x + ${b})° and ${val}°. Find x.`,
                x,
                si ? `ප්‍රතිමුඛ කෝණ සමාන කර සමීකරණය විසඳන්න.` : `Equate the two expressions and solve for x.`,
                si ? `${k}x + ${b} = ${val} ⇒ ${k}x = ${val - b} ⇒ x = ${x}.`: `${k}x + ${b} = ${val} ⇒ ${k}x = ${val - b} ⇒ x = ${x}.`,
                svgVertOpp(`(${k}x+${b})°`, `${val}°`)
            ));
        }
    }
    return qs;
};

// L04: Directed Numbers (4.1 - 4.4)
G8_QUIZZES['4.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(-8, 8), b = ri(1, 9);
        const ans = a - b;
        qs.push(numQ(
            si ? `සංඛ්‍යා රේඛාව භාවිතයෙන් අඩු කරන්න: (${a >= 0 ? '+' + a : a}) − (+${b})` : `Subtract using the number line: (${a >= 0 ? '+' + a : a}) − (+${b})`,
            ans,
            si ? `+${b} අඩු කිරීම යනු වමට පියවර ${b} ක් ගමන් කිරීමයි.` : `Subtracting +${b} means moving ${b} steps left.`,
            si ? `${a} සිට වමට ${b} ක් ගිය විට ${ans} ලැබේ.` : `Starting at ${a}, moving ${b} left gives ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['4.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(-15, 15), b = ri(-12, -1);
        const ans = a - b;
        qs.push(numQ(
            si ? `ආකලන ප්‍රතිලෝමය භාවිතයෙන් සුළු කරන්න: (${a >= 0 ? '+' + a : a}) − (${b})` : `Evaluate using additive inverse: (${a >= 0 ? '+' + a : a}) − (${b})`,
            ans,
            si ? `(${b}) හි ආකලන ප්‍රතිලෝමය +${-b} එකතු කරන්න.` : `Add the additive inverse of ${b}, which is +${-b}.`,
            si ? `(${a}) − (${b}) = ${a} + ${-b} = ${ans}.` : `(${a}) − (${b}) = ${a} + ${-b} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['4.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = pick([-9, -8, -7, -6, -5, -4, -3, -2, 3, 4, 6, 7]);
        const b = pick([-8, -7, -6, -5, -4, -3, -2]);
        const ans = a * b;
        qs.push(numQ(
            si ? `ගුණ කරන්න: (${a >= 0 ? '+' + a : a}) × (${b})` : `Multiply: (${a >= 0 ? '+' + a : a}) × (${b})`,
            ans,
            si ? `එකම ලකුණු ගුණිතය (+) ද, අසමාන ලකුණු ගුණිතය (−) ද වේ.` : `Same signs give (+), opposite signs give (−).`,
            si ? `(${a}) × (${b}) = ${ans}.` : `(${a}) × (${b}) = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['4.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const q = pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
        const b = pick([-7, -6, -5, -4, -3, -2]);
        const a = q * b;
        qs.push(numQ(
            si ? `බෙදන්න: (${a >= 0 ? '+' + a : a}) ÷ (${b})` : `Divide: (${a >= 0 ? '+' + a : a}) ÷ (${b})`,
            q,
            si ? `සමාන ලකුණු බෙදීමෙන් (+) ද, අසමාන ලකුණු බෙදීමෙන් (−) ද ලැබේ.` : `Like signs give (+), unlike signs give (−).`,
            si ? `(${a}) ÷ (${b}) = ${q}.` : `(${a}) ÷ (${b}) = ${q}.`
        ));
    }
    return qs;
};

// L05: Algebraic Expressions (5.1 - 5.8)
G8_QUIZZES['5.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 6), b = ri(2, 5), c = ri(2, 5);
        const ans = `${a}x + ${b}y + ${c}z`;
        qs.push(makeMCQ(
            si ? `පැන්සලක් රු. x, පෑනක් රු. y සහ පොතක් රු. z වේ නම් පැන්සල් ${a}, පෑන් ${b} සහ පොත් ${c} ක මුළු මිල දැක්වෙන වීජීය ප්‍රකාශනය කුමක්ද?`
                : `If a pencil costs Rs. x, a pen Rs. y, and a book Rs. z, write the algebraic expression for the total cost of ${a} pencils, ${b} pens, and ${c} books.`,
            ans,
            [`${a + b + c}xyz`, `${a}x + ${c}y + ${b}z`, `${a}x − ${b}y + ${c}z`],
            si ? `එක් එක් අයිතමයේ ගණන මිලෙන් ගුණ කර එකතු කරන්න.` : `Multiply each quantity by its unit price and add.`,
            si ? `මුළු මිල = ${ans}.` : `Total cost = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['5.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const k = ri(2, 6), a = ri(2, 5), b = ri(1, 9);
        const sign = i % 2 === 0 ? '+' : '−';
        const ans = `${k * a}x ${sign} ${k * b}`;
        qs.push(makeMCQ(
            si ? `වරහන් ඉවත් කර සුළු කරන්න: ${k}(${a}x ${sign} ${b})` : `Expand: ${k}(${a}x ${sign} ${b})`,
            ans,
            [`${k * a}x ${sign} ${b}`, `${k + a}x ${sign} ${k + b}`, `${k * a}x ${sign === '+' ? '−' : '+'} ${k * b}`],
            si ? `වරහන තුළ ඇති සෑම පදයක්ම ${k} න් ගුණ කරන්න.` : `Multiply every term inside the bracket by ${k}.`,
            si ? `${k}×${a}x ${sign} ${k}×${b} = ${ans}.` : `${k}×${a}x ${sign} ${k}×${b} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['5.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const k = ri(2, 6), a = ri(2, 5), b = ri(1, 8);
        const ans = i % 2 === 0 ? `−${k * a}x − ${k * b}` : `−${k * a}x + ${k * b}`;
        const expr = i % 2 === 0 ? `−${k}(${a}x + ${b})` : `−${k}(${a}x − ${b})`;
        const opp = i % 2 === 0 ? `−${k * a}x + ${k * b}` : `−${k * a}x − ${k * b}`;
        qs.push(makeMCQ(
            si ? `වරහන් ඉවත් කරන්න: ${expr}` : `Expand: ${expr}`,
            ans,
            [opp, `${k * a}x + ${k * b}`, `−${k * a}x + ${b}`],
            si ? `ඍණ සංඛ්‍යාවකින් ගුණ කරන විට ඇතුළත පදවල ලකුණු මාරු වේ.` : `Multiplying by a negative flips the signs of terms inside.`,
            si ? `${expr} = ${ans}.` : `${expr} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['5.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 6), b = ri(2, 5);
        if (i % 2 === 0) {
            const ans = `${a * b}xy`;
            qs.push(makeMCQ(
                si ? `ගුණ කරන්න: ${a}x × ${b}y` : `Multiply: ${a}x × ${b}y`,
                ans,
                [`${a + b}xy`, `${a * b}x + y`, `${a * b}x²`],
                si ? `සංඛ්‍යා සංගුණක ගුණ කර විචල්‍යයන් ලියන්න.` : `Multiply the coefficients and combine variables.`,
                si ? `${a} × ${b} × x × y = ${ans}.` : `${a} × ${b} × x × y = ${ans}.`
            ));
        } else {
            const ans = `−${a * b}a²`;
            qs.push(makeMCQ(
                si ? `ගුණ කරන්න: (−${a}a) × ${b}a` : `Multiply: (−${a}a) × ${b}a`,
                ans,
                [`${a * b}a²`, `−${a * b}a`, `−${a + b}a²`],
                si ? `a × a = a² සහ (−) × (+) = (−) වේ.` : `a × a = a² and (−) × (+) = (−).`,
                si ? `(−${a})(${b}) × a × a = ${ans}.` : `(−${a})(${b}) × a × a = ${ans}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['5.5'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const k = ri(2, 5), a = ri(2, 4), b = ri(1, 7);
        const ans = `${k * a}x² + ${k * b}x`;
        qs.push(makeMCQ(
            si ? `ප්‍රසාරණය කරන්න: ${k}x(${a}x + ${b})` : `Expand: ${k}x(${a}x + ${b})`,
            ans,
            [`${k * a}x + ${k * b}`, `${k * a}x² + ${b}`, `${k + a}x² + ${k * b}x`],
            si ? `${k}x මගින් ${a}x සහ ${b} වෙන වෙනම ගුණ කරන්න.` : `Multiply ${k}x by ${a}x and by ${b}.`,
            si ? `${k}x × ${a}x + ${k}x × ${b} = ${ans}.` : `${k}x × ${a}x + ${k}x × ${b} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['5.6'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 6), b = ri(3, 8), c = ri(1, 5), d = ri(1, 5);
        const ans = `${a + c}x + ${b + d}y`;
        qs.push(makeMCQ(
            si ? `එකතු කරන්න: (${a}x + ${b}y) + (${c}x + ${d}y)` : `Add: (${a}x + ${b}y) + (${c}x + ${d}y)`,
            ans,
            [`${a + c}x + ${b - d}y`, `${a + b}x + ${c + d}y`, `${a * c}x + ${b * d}y`],
            si ? `සජාතීය පද එකතු කරන්න.` : `Combine like terms.`,
            si ? `(${a}+${c})x + (${b}+${d})y = ${ans}.` : `(${a}+${c})x + (${b}+${d})y = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['5.7'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(6, 12), b = ri(5, 10), c = ri(1, 5), d = ri(1, 4);
        const ans = `${a - c}x + ${b - d}y`;
        qs.push(makeMCQ(
            si ? `අඩු කරන්න: (${a}x + ${b}y) − (${c}x + ${d}y)` : `Subtract: (${a}x + ${b}y) − (${c}x + ${d}y)`,
            ans,
            [`${a - c}x + ${b + d}y`, `${a + c}x + ${b - d}y`, `${a - c}x − ${b - d}y`],
            si ? `දෙවන වරහනේ සියලු පදවල ලකුණු මාරු කර සජාතීය පද සුළු කරන්න.` : `Flip signs of the second expression and combine like terms.`,
            si ? `${a}x − ${c}x + ${b}y − ${d}y = ${ans}.` : `${a}x − ${c}x + ${b}y − ${d}y = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['5.8'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 5), b = ri(2, 6), x = ri(-3, 4), y = ri(-2, 4);
        const ans = a * x + b * y;
        qs.push(numQ(
            si ? `x = ${x} සහ y = ${y} විට ${a}x + ${b}y හි අගය සොයන්න.` : `Find the value of ${a}x + ${b}y when x = ${x} and y = ${y}.`,
            ans,
            si ? `විචල්‍යයන් වෙනුවට දී ඇති අගයන් ආදේශ කරන්න.` : `Substitute the given values for x and y.`,
            si ? `${a}(${x}) + ${b}(${y}) = ${a * x} + (${b * y}) = ${ans}.` : `${a}(${x}) + ${b}(${y}) = ${a * x} + (${b * y}) = ${ans}.`
        ));
    }
    return qs;
};

// L06: Solids (6.1 - 6.3)
G8_QUIZZES['6.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const data = [
        { nameSi: 'සම අෂ්ටතලය (Octahedron)', nameEn: 'Regular Octahedron', F: 8, V: 6, E: 12, shapeSi: 'සමපාද ත්‍රිකෝණ' , shapeEn: 'Equilateral triangles'},
        { nameSi: 'සම ද්වාදශතලය (Dodecahedron)', nameEn: 'Regular Dodecahedron', F: 12, V: 20, E: 30, shapeSi: 'සම පංචාස්‍ර', shapeEn: 'Regular pentagons'},
        { nameSi: 'සම විංශතිතලය (Icosahedron)', nameEn: 'Regular Icosahedron', F: 20, V: 12, E: 30, shapeSi: 'සමපාද ත්‍රිකෝණ', shapeEn: 'Equilateral triangles'}
    ];
    for (let i = 0; i < 10; i++) {
        const d = data[i % 3];
        if (i % 3 === 0) {
            qs.push(numQ(
                si ? `${d.nameSi} සතුව ඇති මුහුණත් (F) ගණන කීයද?` : `How many faces (F) does a ${d.nameEn} have?`,
                d.F,
                si ? `ඝන වස්තුවේ නමින්ම මුහුණත් ගණන හැඳිනගත හැක.` : `The prefix indicates the number of faces.`,
                si ? `${d.nameSi}ට මුහුණත් ${d.F} ක් ඇත.` : `A ${d.nameEn} has ${d.F} faces.`
            ));
        } else if (i % 3 === 1) {
            qs.push(numQ(
                si ? `${d.nameSi} සතුව ඇති ශීර්ෂ (V) ගණන කීයද?` : `How many vertices (V) does a ${d.nameEn} have?`,
                d.V,
                si ? `යුලර් සම්බන්ධතාව V + F = E + 2 සිහිපත් කරන්න.` : `Recall Euler's relation V + F = E + 2.`,
                si ? `${d.nameSi}ට ශීර්ෂ ${d.V} ක් ඇත.` : `A ${d.nameEn} has ${d.V} vertices.`
            ));
        } else {
            qs.push(makeMCQ(
                si ? `${d.nameSi} මුහුණත්වල හැඩය කුමක්ද?` : `What is the shape of each face of a ${d.nameEn}?`,
                si ? d.shapeSi : d.shapeEn,
                si ? ['සමචතුරස්‍ර', 'සම ෂඩාස්‍ර', 'වෘත්ත'] : ['Squares', 'Regular hexagons', 'Circles'],
                si ? `ප්ලේටෝනික ඝන වස්තු සර්වසම සම බහු-අස්‍රවලින් සෑදේ.` : `Platonic solids have congruent regular polygon faces.`,
                si ? `${d.nameSi} මුහුණත් ${d.shapeSi} වේ.` : `Each face of a ${d.nameEn} is a ${d.shapeEn.toLowerCase()}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['6.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const solids = [
        { F: 6, V: 8, E: 12 }, { F: 8, V: 6, E: 12 }, { F: 5, V: 6, E: 9 },
        { F: 12, V: 20, E: 30 }, { F: 20, V: 12, E: 30 }, { F: 7, V: 10, E: 15 },
        { F: 5, V: 5, E: 8 }, { F: 8, V: 12, E: 18 }, { F: 4, V: 4, E: 6 }, { F: 9, V: 9, E: 16 }
    ];
    for (let i = 0; i < 10; i++) {
        const s = solids[i];
        if (i % 3 === 0) {
            qs.push(numQ(
                si ? `බහු-තල ඝන වස්තුවක මුහුණත් F = ${s.F} සහ ශීර්ෂ V = ${s.V} නම්, යුලර් සම්බන්ධතාව අනුව දාර (E) ගණන කීයද?`
                    : `A polyhedron has F = ${s.F} faces and V = ${s.V} vertices. Using Euler's formula, find the number of edges (E).`,
                s.E,
                si ? `යුලර් සම්බන්ධතාව: F + V = E + 2.` : `Euler's formula: F + V = E + 2.`,
                si ? `E = F + V − 2 = ${s.F} + ${s.V} − 2 = ${s.E}.` : `E = F + V − 2 = ${s.F} + ${s.V} − 2 = ${s.E}.`
            ));
        } else if (i % 3 === 1) {
            qs.push(numQ(
                si ? `ඝන වස්තුවක ශීර්ෂ V = ${s.V} සහ දාර E = ${s.E} නම් මුහුණත් (F) ගණන කීයද?` : `If a polyhedron has V = ${s.V} vertices and E = ${s.E} edges, how many faces (F) does it have?`,
                s.F,
                si ? `F = E + 2 − V භාවිතා කරන්න.` : `Use F = E + 2 − V.`,
                si ? `F = ${s.E} + 2 − ${s.V} = ${s.F}.` : `F = ${s.E} + 2 − ${s.V} = ${s.F}.`
            ));
        } else {
            qs.push(numQ(
                si ? `ඝන වස්තුවක මුහුණත් F = ${s.F} සහ දාර E = ${s.E} නම් ශීර්ෂ (V) ගණන සොයන්න.` : `If a polyhedron has F = ${s.F} faces and E = ${s.E} edges, find the number of vertices (V).`,
                s.V,
                si ? `V = E + 2 − F භාවිතා කරන්න.` : `Use V = E + 2 − F.`,
                si ? `V = ${s.E} + 2 − ${s.F} = ${s.V}.` : `V = ${s.E} + 2 − ${s.F} = ${s.V}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['6.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `ලෝකයේ පවතින සම බහු-තල (ප්ලේටෝනික ඝන වස්තු) ගණන මුළුමනින්ම කීයද?` : `How many Platonic solids (regular polyhedra) exist in total?`,
                5,
                si ? `චතුස්තලය, ඝනකය, අෂ්ටතලය, ද්වාදශතලය, විංශතිතලය.` : `Tetrahedron, cube, octahedron, dodecahedron, icosahedron.`,
                si ? `සම බහු-තල 5 ක් පමණක් පවතී.` : `There are exactly 5 Platonic solids.`
            ));
        } else {
            qs.push(makeMCQ(
                si ? `පහත සඳහන් කුමන ඝන වස්තුව ප්ලේටෝනික ඝන වස්තුවක් නොවේද?` : `Which of the following is NOT a Platonic solid?`,
                si ? 'ත්‍රිකෝණාකාර ප්‍රිස්මය' : 'Triangular prism',
                si ? ['සම චතුස්තලය', 'ඝනකය', 'සම අෂ්ටතලය'] : ['Regular tetrahedron', 'Cube', 'Regular octahedron'],
                si ? `සියලු මුහුණත් සර්වසම සම බහු-අස්‍ර විය යුතුය.` : `All faces must be congruent regular polygons.`,
                si ? `ත්‍රිකෝණාකාර ප්‍රිස්මයේ මුහුණත් ත්‍රිකෝණ හා ඍජුකෝණාස්‍ර මිශ්‍රණයක් බැවින් එය ප්ලේටෝනික නොවේ.` : `A triangular prism mixes triangles and rectangles, so it is not Platonic.`
            ));
        }
    }
    return qs;
};

// L07: Factors (7.1 - 7.4)
G8_QUIZZES['7.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const g = ri(2, 7), a = g * ri(2, 4), b = g * ri(3, 5);
        const g2 = gcd(a, b);
        const ans = `${g2}x`;
        qs.push(makeMCQ(
            si ? `${a}x² සහ ${b}xy යන වීජීය පදවල මහා පොදු සාධකය (HCF) කුමක්ද?` : `Find the Highest Common Factor (HCF) of ${a}x² and ${b}xy.`,
            ans,
            [`${g2}x²`, `${g2}xy`, `${a}x`],
            si ? `සංඛ්‍යාවල HCF සහ පොදු විචල්‍යයේ කුඩාම බලය ගන්න.` : `Take the HCF of numbers and lowest power of common variables.`,
            si ? `${a} සහ ${b} හි HCF = ${g2}, පොදු විචල්‍යය x බැවින් පිළිතුර ${ans}.` : `HCF(${a}, ${b}) = ${g2}, common variable x ⇒ ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['7.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const g = ri(2, 7), m1 = pick([2, 3, 5]), m2 = pick([4, 7, 9]);
        const c1 = g * m1, c2 = g * m2;
        const h = gcd(c1, c2);
        const ans = `${h}(${c1 / h}x + ${c2 / h})`;
        qs.push(makeMCQ(
            si ? `සාධක සොයන්න: ${c1}x + ${c2}` : `Factorize: ${c1}x + ${c2}`,
            ans,
            [`${h}(${c1 / h}x + ${c2})`, `${h}(${c1}x + ${c2 / h})`, `${h}(${c1 / h}x − ${c2 / h})`],
            si ? `පොදු සංඛ්‍යාත්මක සාධකය (${h}) පිටතට ගන්න.` : `Factor out the HCF (${h}).`,
            si ? `${c1}x + ${c2} = ${ans}.` : `${c1}x + ${c2} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['7.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const h = ri(2, 6), a = ri(2, 5), b = ri(1, 5);
        const c1 = h * a, c2 = h * b;
        const ans = `−${h}(${a}x + ${b})`;
        qs.push(makeMCQ(
            si ? `ඍණ සාධකයක් පිටතට ගෙන සාධක වෙන් කරන්න: −${c1}x − ${c2}` : `Factorize by taking out a negative common factor: −${c1}x − ${c2}`,
            ans,
            [`−${h}(${a}x − ${b})`, `${h}(${a}x + ${b})`, `−(${c1}x − ${c2})`],
            si ? `−${h} පිටතට ගත් විට වරහන තුළ ලකුණ (+) වේ.` : `Factoring out −${h} makes both terms inside positive.`,
            si ? `−${c1}x − ${c2} = ${ans}.` : `−${c1}x − ${c2} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['7.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const h = ri(2, 5), a = ri(2, 5), b = ri(1, 4);
        const ans = `${h}x(${a}x + ${b})`;
        qs.push(makeMCQ(
            si ? `සාධක සොයන්න: ${h * a}x² + ${h * b}x` : `Factorize: ${h * a}x² + ${h * b}x`,
            ans,
            [`${h}(${a}x² + ${b}x)`, `${h}x(${a}x − ${b})`, `${h}x²(${a} + ${b})`],
            si ? `මහා පොදු සාධකය ${h}x පිටතට ගන්න.` : `Factor out the HCF ${h}x.`,
            si ? `${h * a}x² + ${h * b}x = ${ans}.` : `${h * a}x² + ${h * b}x = ${ans}.`
        ));
    }
    return qs;
};

// L08: Square Root (8.1 - 8.4)
G8_QUIZZES['8.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const n = ri(6, 20);
        const sq = n * n;
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `√${sq} හි අගය කොපමණද?` : `Find the value of √${sq}.`,
                n,
                si ? `${n} × ${n} = ${sq} වේ.` : `Which number squared equals ${sq}?`,
                si ? `${sq} = ${n}² බැවින් √${sq} = ${n}.` : `Since ${n}² = ${sq}, √${sq} = ${n}.`
            ));
        } else {
            qs.push(numQ(
                si ? `${n}² හි අගය කොපමණද?` : `Calculate ${n}².`,
                sq,
                si ? `${n} × ${n} ගුණ කරන්න.` : `Multiply ${n} by ${n}.`,
                si ? `${n} × ${n} = ${sq}.` : `${n} × ${n} = ${sq}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['8.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const bad = pick([2, 3, 7, 8]);
            const num = ri(10, 99) * 10 + bad;
            const good1 = ri(10, 99) * 10 + pick([1, 4, 9]);
            const good2 = ri(10, 99) * 10 + pick([5, 6]);
            const good3 = ri(10, 99) * 10 + 0;
            qs.push(makeMCQ(
                si ? `පහත කුමන සංඛ්‍යාව පූර්ණ වර්ගයක් විය නොහැකිද?` : `Which of the following numbers CANNOT be a perfect square?`,
                num,
                [good1, good2, good3],
                si ? `පූර්ණ වර්ගයක ඒකක ස්ථානයේ 2, 3, 7 හෝ 8 තිබිය නොහැක.` : `A perfect square never ends in 2, 3, 7, or 8.`,
                si ? `${num} අවසන් වන්නේ ${bad} න් බැවින් එය පූර්ණ වර්ගයක් නොවේ.` : `${num} ends in ${bad}, so it cannot be a perfect square.`
            ));
        } else {
            const d = pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);
            const n = ri(1, 5) * 10 + d;
            const unit = (d * d) % 10;
            qs.push(numQ(
                si ? `${n}² හි ඒකක ස්ථානයේ ඉලක්කම කුමක්ද?` : `What is the units digit of ${n}²?`,
                unit,
                si ? `${d} × ${d} හි ඒකක ස්ථානය බලන්න.` : `Check the units digit of ${d}².`,
                si ? `${d}² = ${d * d} බැවින් ඒකක ස්ථානය ${unit} වේ.` : `${d}² = ${d * d}, so the units digit is ${unit}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['8.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const roots = [12, 14, 15, 16, 18, 20, 21, 24, 25, 28];
    for (let i = 0; i < 10; i++) {
        const r = roots[i];
        const sq = r * r;
        qs.push(numQ(
            si ? `ප්‍රථමක සාධක භාවිතයෙන් √${sq} සොයන්න.` : `Find √${sq} using prime factorization.`,
            r,
            si ? `${sq} හි ප්‍රථමක සාධක යුගල වශයෙන් වෙන් කරන්න.` : `Group prime factors of ${sq} into pairs.`,
            si ? `√${sq} = √(${r} × ${r}) = ${r}.` : `√${sq} = √(${r} × ${r}) = ${r}.`
        ));
    }
    return qs;
};

G8_QUIZZES['8.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const roots = [11, 13, 17, 19, 22, 23, 26, 27, 29, 31];
    for (let i = 0; i < 10; i++) {
        const r = roots[i];
        const sq = r * r;
        qs.push(numQ(
            si ? `නිරීක්ෂණයෙන් වර්ගමූලය සොයන්න: √${sq}` : `Find by observation: √${sq}`,
            r,
            si ? `දශක ස්ථානය සහ ඒකක ස්ථානයේ ඉලක්කම පරීක්ෂා කරන්න.` : `Estimate tens digit and match the units digit.`,
            si ? `${Math.floor(r / 10) * 10}² = ${Math.pow(Math.floor(r / 10) * 10, 2)} හා ඒකක ඉලක්කම අනුව √${sq} = ${r}.` : `√${sq} = ${r}.`
        ));
    }
    return qs;
};

// L09: Mass (9.1 - 9.5)
G8_QUIZZES['9.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const t = ri(2, 9), kg = ri(50, 950);
            const ans = t * 1000 + kg;
            qs.push(numQ(
                si ? `${t} t ${kg} kg යනු කිලෝග්‍රෑම් (kg) කීයද?` : `Convert ${t} t ${kg} kg into kilograms (kg).`,
                ans,
                si ? `1 t = 1000 kg වේ.` : `1 t = 1000 kg.`,
                si ? `${t} × 1000 + ${kg} = ${ans} kg.` : `${t} × 1000 + ${kg} = ${ans} kg.`
            ));
        } else {
            const kg = ri(15, 85) * 100;
            const t = kg / 1000;
            qs.push(numQ(
                si ? `${kg} kg ටොන් (t) වලින් දක්වන්න.` : `Express ${kg} kg in tonnes (t).`,
                t,
                si ? `1000 න් බෙදන්න.` : `Divide by 1000.`,
                si ? `${kg} ÷ 1000 = ${t} t.` : `${kg} ÷ 1000 = ${t} t.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['9.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const t1 = ri(1, 5), k1 = ri(400, 850), t2 = ri(1, 4), k2 = ri(300, 750);
        const totKg = (t1 + t2) * 1000 + k1 + k2;
        const ansT = Math.floor(totKg / 1000), ansK = totKg % 1000;
        const ans = `${ansT} t ${ansK} kg`;
        qs.push(makeMCQ(
            si ? `එකතු කරන්න: ${t1} t ${k1} kg + ${t2} t ${k2} kg` : `Add: ${t1} t ${k1} kg + ${t2} t ${k2} kg`,
            ans,
            [`${t1 + t2} t ${k1 + k2 - 1000} kg`, `${ansT + 1} t ${ansK} kg`, `${ansT} t ${Math.max(10, ansK - 100)} kg`],
            si ? `1000 kg = 1 t ලෙස ගෙන යන්න.` : `Carry 1000 kg = 1 t.`,
            si ? `මුළු ස්කන්ධය = ${ans}.` : `Total mass = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['9.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const t1 = ri(4, 9), k1 = ri(150, 450), t2 = ri(1, 3), k2 = ri(550, 850);
        const diff = (t1 * 1000 + k1) - (t2 * 1000 + k2);
        const ansT = Math.floor(diff / 1000), ansK = diff % 1000;
        const ans = `${ansT} t ${ansK} kg`;
        qs.push(makeMCQ(
            si ? `අඩු කරන්න: ${t1} t ${k1} kg − ${t2} t ${k2} kg` : `Subtract: ${t1} t ${k1} kg − ${t2} t ${k2} kg`,
            ans,
            [`${t1 - t2} t ${k2 - k1} kg`, `${ansT + 1} t ${ansK} kg`, `${ansT} t ${ansK + 100} kg`],
            si ? `1 t = 1000 kg ගෙන කිලෝග්‍රෑම් අඩු කරන්න.` : `Borrow 1 t = 1000 kg before subtracting kg.`,
            si ? `${t1} t ${k1} kg − ${t2} t ${k2} kg = ${ans}.` : `${t1} t ${k1} kg − ${t2} t ${k2} kg = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['9.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const t = ri(1, 3), k = ri(250, 650), m = ri(3, 6);
        const tot = (t * 1000 + k) * m;
        const ansT = Math.floor(tot / 1000), ansK = tot % 1000;
        const ans = `${ansT} t ${ansK} kg`;
        qs.push(makeMCQ(
            si ? `ගුණ කරන්න: (${t} t ${k} kg) × ${m}` : `Multiply: (${t} t ${k} kg) × ${m}`,
            ans,
            [`${t * m} t ${ansK} kg`, `${ansT + 1} t ${ansK} kg`, `${ansT} t ${ansK + 50} kg`],
            si ? `kg වෙනම ගුණ කර 1000 ට වැඩි කොටස t වලට ගෙන යන්න.` : `Multiply kg first, then convert each 1000 kg to 1 t.`,
            si ? `(${t * 1000 + k} kg) × ${m} = ${tot} kg = ${ans}.` : `(${t * 1000 + k} kg) × ${m} = ${tot} kg = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['9.5'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const d = ri(3, 6), ansT = ri(1, 3), ansK = ri(12, 48) * 10;
        const tot = (ansT * 1000 + ansK) * d;
        const t = Math.floor(tot / 1000), k = tot % 1000;
        const ans = `${ansT} t ${ansK} kg`;
        qs.push(makeMCQ(
            si ? `බෙදන්න: (${t} t ${k} kg) ÷ ${d}` : `Divide: (${t} t ${k} kg) ÷ ${d}`,
            ans,
            [`${ansT + 1} t ${ansK} kg`, `${ansT} t ${ansK + 100} kg`, `${Math.max(0, ansT - 1)} t ${ansK} kg`],
            si ? `මුළු ස්කන්ධය kg වලට හරවා ${d} න් බෙදන්න.` : `Convert to kg, divide by ${d}, then convert back.`,
            si ? `${tot} kg ÷ ${d} = ${ansT * 1000 + ansK} kg = ${ans}.` : `${tot} kg ÷ ${d} = ${ansT * 1000 + ansK} kg = ${ans}.`
        ));
    }
    return qs;
};

// L10: Indices (10.1 - 10.2)
G8_QUIZZES['10.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(2, 4), n = ri(2, 4);
            const ans = `${Math.pow(a, n)}x${n === 2 ? '²' : n === 3 ? '³' : '⁴'}`;
            const sup = n === 2 ? '²' : n === 3 ? '³' : '⁴';
            qs.push(makeMCQ(
                si ? `බලයක ගුණිතයක් ලෙස ප්‍රසාරණය කරන්න: (${a}x)${sup}` : `Expand as a product of powers: (${a}x)${sup}`,
                ans,
                [`${a}x${sup}`, `${a * n}x${sup}`, `${Math.pow(a, n)}x`],
                si ? `(ab)ⁿ = aⁿbⁿ වේ.` : `Use (ab)ⁿ = aⁿbⁿ.`,
                si ? `(${a}x)${sup} = ${a}${sup}x${sup} = ${ans}.` : `(${a}x)${sup} = ${a}${sup}x${sup} = ${ans}.`
            ));
        } else {
            const a = ri(2, 3), b = ri(4, 5), n = ri(2, 3);
            const ans = Math.pow(a * b, n);
            qs.push(numQ(
                si ? `අගය සොයන්න: ${a}${n === 2 ? '²' : '³'} × ${b}${n === 2 ? '²' : '³'}` : `Evaluate: ${a}${n === 2 ? '²' : '³'} × ${b}${n === 2 ? '²' : '³'}`,
                ans,
                si ? `aⁿ × bⁿ = (a × b)ⁿ භාවිතා කරන්න.` : `Use aⁿ × bⁿ = (a × b)ⁿ.`,
                si ? `(${a} × ${b})${n === 2 ? '²' : '³'} = ${a * b}${n === 2 ? '²' : '³'} = ${ans}.` : `(${a} × ${b})${n === 2 ? '²' : '³'} = ${a * b}${n === 2 ? '²' : '³'} = ${ans}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['10.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const base = ri(-5, -2), exp = ri(2, 4);
        const ans = Math.pow(base, exp);
        qs.push(numQ(
            si ? `අගය සොයන්න: (${base})${exp === 2 ? '²' : exp === 3 ? '³' : '⁴'}` : `Evaluate: (${base})${exp === 2 ? '²' : exp === 3 ? '³' : '⁴'}`,
            ans,
            si ? `ඉරට්ටේ බලයකින් (+) ද ඔත්තේ බලයකින් (−) ද ලැබේ.` : `Even power gives (+), odd power gives (−).`,
            si ? `(${base}) පාදයේ ${exp} වන බලය = ${ans}.` : `(${base}) to the power ${exp} = ${ans}.`
        ));
    }
    return qs;
};

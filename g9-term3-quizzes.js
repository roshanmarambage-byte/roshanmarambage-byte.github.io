/* =====================================================================
   9 ශ්‍රේණිය — 3 වන වාරය
   ගොනු නාමය: g9-term3-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== 5. TERM 3 QUIZZES (L21 - L28) ====================

// --- L21: Inequalities ---
G9_QUIZZES['21.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const a = ri(2, 8), b = ri(9, 18), rhs = b - a;
        qs.push(makeMCQ(
            si ? `අසමානතාව විසඳන්න: x + ${a} > ${b}` : `Solve the inequality: x + ${a} > ${b}`,
            `x > ${rhs}`,
            [`x < ${rhs}`, `x > ${b + a}`, `x ≥ ${rhs}`],
            si ? `දෙපසින්ම ${a} අඩු කරන්න.` : `Subtract ${a} from both sides.`,
            si ? `x > ${b} - ${a} ⇒ x > ${rhs}` : `x > ${b} - ${a} ⇒ x > ${rhs}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const a = ri(2, 6), b = ri(4, 10), maxInt = b + a - 1;
        qs.push(numQ(
            si ? `x - ${a} < ${b} අසමානතාව සපුරාලන විශාලතම පූර්ණ සංඛ්‍යාව (x) කුමක්ද?` : `Find the largest integer x satisfying x - ${a} < ${b}.`,
            maxInt,
            si ? `පළමුව x < ${b + a} ලබාගෙන ඊට අඩු විශාලතම පූර්ණ සංඛ්‍යාව ගන්න.` : `First get x < ${b + a}, then pick the largest integer less than ${b + a}.`,
            si ? `x < ${b + a} බැවින් විශාලතම පූර්ණ සංඛ්‍යාව = ${maxInt}` : `x < ${b + a}, so largest integer = ${maxInt}`
        ));
    }
    return qs;
};

G9_QUIZZES['21.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const a = ri(2, 6), k = ri(3, 9), b = a * k;
        qs.push(makeMCQ(
            si ? `විසඳන්න: ${a}x ≤ ${b}` : `Solve: ${a}x ≤ ${b}`,
            `x ≤ ${k}`,
            [`x ≥ ${k}`, `x < ${k}`, `x ≤ ${b - a}`],
            si ? `දෙපසම ධන ${a} න් බෙදන්න.` : `Divide both sides by positive ${a}.`,
            si ? `x ≤ ${b} / ${a} ⇒ x ≤ ${k}` : `x ≤ ${b} / ${a} ⇒ x ≤ ${k}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const a = ri(2, 5), k = ri(2, 7), b = a * k;
        qs.push(makeMCQ(
            si ? `විසඳන්න: -${a}x > -${b}` : `Solve: -${a}x > -${b}`,
            `x < ${k}`,
            [`x > ${k}`, `x < -${k}`, `x ≥ ${k}`],
            si ? `ඍණ සංඛ්‍යාවකින් බෙදන විට අසමානතා ලකුණ මාරු වේ.` : `Dividing by a negative number reverses the inequality sign.`,
            si ? `-${a} න් බෙදූ විට > ලකුණ < බවට හැරේ: x < ${k}` : `Dividing by -${a} flips > to <: x < ${k}`
        ));
    }
    return qs;
};

// --- L22: Sets ---
G9_QUIZZES['22.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const a = ri(1, 3), b = ri(4, 6), c = ri(7, 9);
        qs.push(makeMCQ(
            si ? `A = {${a}, ${b}, ${c}} සහ B = {${c}, ${a}, ${b}} කුලක දෙක කෙසේ හැඳින්වේද?` : `How are sets A = {${a}, ${b}, ${c}} and B = {${c}, ${a}, ${b}} related?`,
            si ? `සමාන කුලක (A = B)` : `Equal sets (A = B)`,
            [si ? `අපරිමිත කුලක` : `Infinite sets`, si ? `ශුන්‍ය කුලක` : `Null sets`, si ? `ඡේදන කුලක නොවේ` : `Disjoint sets`],
            si ? `එකම අවයව අඩංගු කුලක සමාන කුලක වේ.` : `Sets with the exact same elements are equal.`,
            si ? `A හා B හි අවයව සමාන බැවින් A = B වේ.` : `Both contain {${a}, ${b}, ${c}}, so A = B.`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const n = ri(3, 6);
        qs.push(makeMCQ(
            si ? `P = {1, 2, 3, ..., ${n}} යනු කුමන වර්ගයේ කුලකයක්ද?` : `What type of set is P = {1, 2, 3, ..., ${n}}?`,
            si ? `පරිමිත කුලකයකි (Finite set)` : `Finite set`,
            [si ? `අපරිමිත කුලකයකි (Infinite set)` : `Infinite set`, si ? `ශුන්‍ය කුලකයකි (Null set)` : `Null set`, si ? `සර්වත්‍ර කුලකයකි` : `Universal set`],
            si ? `අවයව ගණන් කර අවසන් කළ හැකි කුලක පරිමිත කුලක වේ.` : `A set with a countable, limited number of elements is finite.`,
            si ? `P හි අවයව ${n} ක් ඇති බැවින් එය පරිමිත කුලකයකි.` : `P has ${n} elements, so it is a finite set.`
        ));
    }
    return qs;
};

G9_QUIZZES['22.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const n = ri(2, 5), ans = Math.pow(2, n);
        qs.push(numQ(
            si ? `අවයව ${n} ක් ඇති කුලකයකින් සෑදිය හැකි මුළු උප කුලක ගණන කීයද?` : `How many total subsets can be formed from a set with ${n} elements?`,
            ans,
            si ? `උප කුලක ගණන = 2ⁿ` : `Number of subsets = 2ⁿ`,
            si ? `2^${n} = ${ans}` : `2^${n} = ${ans}`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const x = ri(1, 4), y = ri(5, 8);
        qs.push(makeMCQ(
            si ? `A = {${x}, ${y}} සහ B = {${x}, ${y}, 9, 10} නම්, නිවැරදි ප්‍රකාශය කුමක්ද?` : `If A = {${x}, ${y}} and B = {${x}, ${y}, 9, 10}, which statement is true?`,
            `A ⊂ B`,
            [`B ⊂ A`, `A = B`, `A ∩ B = ∅`],
            si ? `A හි සියලු අවයව B තුළ ඇත.` : `Every element of A is inside B.`,
            si ? `A යනු B හි උප කුලකයකි (A ⊂ B).` : `A is a subset of B (A ⊂ B).`
        ));
    }
    return qs;
};

G9_QUIZZES['22.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const c = ri(3, 6);
        qs.push(makeMCQ(
            si ? `A = {1, 2, ${c}} සහ B = {${c}, 7, 8} නම් A ∩ B සොයන්න.` : `If A = {1, 2, ${c}} and B = {${c}, 7, 8}, find A ∩ B.`,
            `{${c}}`,
            [`{1, 2, ${c}, 7, 8}`, `{1, 2}`, `{7, 8}`],
            si ? `A ∩ B යනු A හා B දෙකටම පොදු අවයව කුලකයයි.` : `A ∩ B is the set of common elements.`,
            si ? `පොදු අවයවය ${c} බැවින් A ∩ B = {${c}}` : `The common element is ${c}, so A ∩ B = {${c}}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const a = ri(1, 3), b = ri(4, 6), c = ri(7, 9);
        qs.push(numQ(
            si ? `A = {${a}, ${b}} සහ B = {${b}, ${c}} නම් n(A ∪ B) කීයද?` : `If A = {${a}, ${b}} and B = {${b}, ${c}}, find n(A ∪ B).`,
            3,
            si ? `A ∪ B = {${a}, ${b}, ${c}} හි අවයව ගණන සොයන්න.` : `Count the distinct elements in A ∪ B.`,
            si ? `A ∪ B = {${a}, ${b}, ${c}} ⇒ n(A ∪ B) = 3` : `A ∪ B = {${a}, ${b}, ${c}} ⇒ n(A ∪ B) = 3`
        ));
    }
    return qs;
};

G9_QUIZZES['22.5'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const tot = ri(8, 15), a = ri(3, 6), comp = tot - a;
        qs.push(numQ(
            si ? `සර්වත්‍ර කුලකයේ n(ε) = ${tot} සහ n(A) = ${a} නම්, n(A') කීයද?` : `If n(ε) = ${tot} and n(A) = ${a}, find n(A').`,
            comp,
            si ? `n(A') = n(ε) - n(A)` : `n(A') = n(ε) - n(A)`,
            si ? `n(A') = ${tot} - ${a} = ${comp}` : `n(A') = ${tot} - ${a} = ${comp}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        qs.push(makeMCQ(
            si ? `ε = {1, 2, 3, 4, 5} සහ A = {2, 4} නම් A' කුලකය කුමක්ද?` : `If ε = {1, 2, 3, 4, 5} and A = {2, 4}, find A'.`,
            `{1, 3, 5}`,
            [`{2, 4}`, `{1, 2, 3, 4, 5}`, `{1, 3}`],
            si ? `A' යනු ε හි ඇති නමුත් A හි නැති අවයව කුලකයයි.` : `A' contains elements in ε that are not in A.`,
            si ? `A' = {1, 3, 5}` : `A' = {1, 3, 5}`
        ));
    }
    return qs;
};

// --- L23: Area ---
G9_QUIZZES['23.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const b = ri(6, 16), h = ri(4, 12), area = b * h;
        qs.push(numQ(
            si ? `ආධාරකය ${b} cm හා ලම්බ උස ${h} cm වන සමාන්තරාස්‍රයක වර්ගඵලය cm² කීයද?` : `Find the area (in cm²) of a parallelogram with base ${b} cm and perpendicular height ${h} cm.`,
            area,
            si ? `වර්ගඵලය = ආධාරකය × ලම්බ උස` : `Area = base × perpendicular height`,
            si ? `A = ${b} × ${h} = ${area} cm²` : `A = ${b} × ${h} = ${area} cm²`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const b = ri(5, 14), h = ri(4, 10), area = b * h;
        qs.push(numQ(
            si ? `වර්ගඵලය ${area} cm² හා ආධාරකය ${b} cm වන සමාන්තරාස්‍රයක ලම්බ උස cm කීයද?` : `A parallelogram has area ${area} cm² and base ${b} cm. Find its perpendicular height in cm.`,
            h,
            si ? `උස = වර්ගඵලය / ආධාරකය` : `Height = Area / base`,
            si ? `h = ${area} / ${b} = ${h} cm` : `h = ${area} / ${b} = ${h} cm`
        ));
    }
    return qs;
};

G9_QUIZZES['23.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const a = ri(5, 11), b = a + ri(2, 8), h = ri(2, 6) * 2;
        const area = ((a + b) * h) / 2;
        qs.push(numQ(
            si ? `සමාන්තර පාද ${a} cm හා ${b} cm ද, ඒවා අතර ලම්බ දුර ${h} cm ද වන ත්‍රපීසියමක වර්ගඵලය cm² කීයද?` : `Find the area (in cm²) of a trapezium with parallel sides ${a} cm and ${b} cm and height ${h} cm.`,
            area,
            si ? `වර්ගඵලය = ½ (සමාන්තර පාද දෙකේ ඓක්‍යය) × උස` : `Area = ½ (a + b) × h`,
            si ? `A = ½(${a} + ${b}) × ${h} = ${area} cm²` : `A = ½(${a} + ${b}) × ${h} = ${area} cm²`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const a = ri(4, 10), b = a + 4, h = ri(4, 10), area = ((a + b) * h) / 2;
        qs.push(numQ(
            si ? `වර්ගඵලය ${area} cm² හා සමාන්තර පාද ${a} cm, ${b} cm වන ත්‍රපීසියමක උස cm කීයද?` : `A trapezium of area ${area} cm² has parallel sides ${a} cm and ${b} cm. Find its height in cm.`,
            h,
            si ? `h = (2 × වර්ගඵලය) / (a + b)` : `h = (2 × Area) / (a + b)`,
            si ? `h = ${2 * area} / ${a + b} = ${h} cm` : `h = ${2 * area} / ${a + b} = ${h} cm`
        ));
    }
    return qs;
};

G9_QUIZZES['23.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const r = pick([7, 14, 21, 28]), area = 22 * (r / 7) * r;
        qs.push(numQ(
            si ? `අරය ${r} cm වන වෘත්තයක වර්ගඵලය cm² කීයද? (π = 22/7)` : `Find the area (in cm²) of a circle of radius ${r} cm. (Use π = 22/7)`,
            area,
            si ? `A = πr² = (22/7) × ${r} × ${r}` : `A = πr² = (22/7) × ${r} × ${r}`,
            si ? `A = (22/7) × ${r} × ${r} = ${area} cm²` : `A = (22/7) × ${r} × ${r} = ${area} cm²`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const r = pick([7, 14, 21]), area = 22 * (r / 7) * r;
        qs.push(numQ(
            si ? `වර්ගඵලය ${area} cm² වන වෘත්තයක අරය cm කීයද? (π = 22/7)` : `Find the radius (in cm) of a circle whose area is ${area} cm². (π = 22/7)`,
            r,
            si ? `(22/7)r² = ${area}` : `(22/7)r² = ${area}`,
            si ? `r² = ${r * r} ⇒ r = ${r} cm` : `r² = ${r * r} ⇒ r = ${r} cm`
        ));
    }
    return qs;
};

// --- L24: Probability ---
G9_QUIZZES['24.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    const exps = [
        { qSi: 'සමබර කාසියක් උඩ දැමීම', qEn: 'Tossing a fair coin', rnd: true },
        { qSi: '1 සිට 6 දක්වා අංකිත දාදු කැටයක් පෙරළීම', qEn: 'Rolling a 6-sided die', rnd: true },
        { qSi: 'කල් ඉකුත් නොවූ පැන්සලක් බිම දැමීමේදී ගුරුත්වයෙන් පහළට වැටීම', qEn: 'Dropping a pencil and observing it fall downward', rnd: false },
        { qSi: 'පෙට්ටියක ඇති රතු හා නිල් බෝල අතරින් නොබලා බෝලයක් ගැනීම', qEn: 'Drawing a ball blindly from a box of red and blue balls', rnd: true },
        { qSi: 'සාමාන්‍ය වායුගෝලීය පීඩනයේදී ජලය 100°C දී නැටීම', qEn: 'Boiling pure water at 100°C at sea level', rnd: false }
    ];
    for (let i = 0; i < 10; i++) {
        const e = exps[i % exps.length];
        const yes = si ? 'ඔව්, සසම්භාවී පරීක්ෂණයකි' : 'Yes, a random experiment';
        const no = si ? 'නැත, සසම්භාවී පරීක්ෂණයක් නොවේ' : 'No, not a random experiment';
        qs.push(makeMCQ(
            si ? `මෙය සසම්භාවී පරීක්ෂණයක් (Random Experiment) වේද? "${e.qSi}"` : `Is this a random experiment? "${e.qEn}"`,
            e.rnd ? yes : no,
            [e.rnd ? no : yes, si ? 'නියත ප්‍රතිඵලයකි' : 'Guaranteed single outcome', si ? 'කිව නොහැක' : 'Cannot be determined'],
            si ? `ප්‍රතිඵල එකකට වඩා ඇති නමුත් කුමක් ලැබේදැයි නිශ්චිතව කිව නොහැකි නම් සසම්භාවී පරීක්ෂණයකි.` : `If multiple outcomes are possible and uncertain beforehand, it is random.`,
            si ? (e.rnd ? 'ප්‍රතිඵලය කලින් නිශ්චිතව කිව නොහැකි බැවින් සසම්භාවී පරීක්ෂණයකි.' : 'ප්‍රතිඵලය ස්ථිර බැවින් සසම්භාවී නොවේ.') : (e.rnd ? 'Outcome cannot be predicted with certainty.' : 'Outcome is deterministic.')
        ));
    }
    return qs;
};

G9_QUIZZES['24.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const n = ri(4, 12);
        qs.push(numQ(
            si ? `1 සිට ${n} දක්වා අංකිත කාඩ්පත් අතරින් අහඹු ලෙස එකක් ගැනීමේ පරීක්ෂණයේ නියැදි අවකාශයේ අවයව ගණන n(S) කීයද?` : `A card is drawn from cards numbered 1 to ${n}. Find n(S).`,
            n,
            si ? `ලැබිය හැකි මුළු ප්‍රතිඵල ගණන ගණන් කරන්න.` : `Count all possible outcomes.`,
            si ? `S = {1, 2, ..., ${n}} ⇒ n(S) = ${n}` : `n(S) = ${n}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const r = ri(2, 6), b = ri(3, 7), g = ri(1, 5), tot = r + b + g;
        qs.push(numQ(
            si ? `පෙට්ටියක රතු බෝල ${r} ක්, නිල් බෝල ${b} ක් හා කොළ බෝල ${g} ක් ඇත. බෝලයක් ගැනීමේදී n(S) කීයද?` : `A box has ${r} red, ${b} blue, and ${g} green balls. Find n(S) when drawing one ball.`,
            tot,
            si ? `මුළු බෝල ගණන = ${r} + ${b} + ${g}` : `Total balls = ${r} + ${b} + ${g}`,
            si ? `n(S) = ${r} + ${b} + ${g} = ${tot}` : `n(S) = ${tot}`
        ));
    }
    return qs;
};

G9_QUIZZES['24.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const isFair = i % 2 === 0;
        qs.push(makeMCQ(
            isFair
                ? (si ? `සමබර දාදු කැටයක් පෙරළීමේදී 1, 2, 3, 4, 5, 6 ලැබීමේ ප්‍රතිඵල කෙසේ හැඳින්වේද?` : `When rolling a fair die, how are the outcomes 1, 2, 3, 4, 5, 6 described?`)
                : (si ? `රතු බෝල 5 ක් හා නිල් බෝල 1 ක් ඇති මල්ලකින් බෝලයක් ගැනීමේදී රතු හෝ නිල් ලැබීම සම සිද්ධි (Equally likely) වේද?` : `Drawing from 5 red and 1 blue balls: are getting "red" and "blue" equally likely outcomes?`),
            isFair ? (si ? 'සම සිද්ධි වේ (Equally likely)' : 'Equally likely outcomes') : (si ? 'සම සිද්ධි නොවේ (Not equally likely)' : 'Not equally likely'),
            [isFair ? (si ? 'සම සිද්ධි නොවේ' : 'Not equally likely') : (si ? 'සම සිද්ධි වේ' : 'Equally likely'), si ? 'අසම්භාව්‍ය සිද්ධි' : 'Impossible events', si ? 'නිශ්චිත සිද්ධි' : 'Certain events'],
            si ? `සෑම ප්‍රතිඵලයකටම ලැබීමේ සමාන අවස්ථාවක් ඇත්නම් සම සිද්ධි වේ.` : `Outcomes with the exact same chance are equally likely.`,
            si ? (isFair ? 'සමබර දාදු කැටයක සෑම මුහුණතකටම සමාන අවස්ථාවක් ඇත.' : 'රතු බෝල 5 ක් හා නිල් බෝල 1 ක් ඇති නිසා රතු ලැබීමේ අවස්ථාව වැඩිය.') : (isFair ? 'All 6 faces have equal chance.' : '5 red vs 1 blue means unequal chances.')
        ));
    }
    return qs;
};

G9_QUIZZES['24.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const r = ri(2, 5), b = ri(3, 6), tot = r + b;
        const ans = fracStr(r, tot);
        qs.push(makeMCQ(
            si ? `මල්ලක රතු බෝල ${r} ක් හා නිල් බෝල ${b} ක් ඇත. අහඹු ලෙස ගන්නා බෝලයක් රතු වීමේ සම්භාවිතාව කුමක්ද?` : `A bag has ${r} red and ${b} blue balls. Find the probability of drawing a red ball.`,
            ans,
            [fracStr(b, tot), fracStr(r, b), fracStr(1, tot)],
            si ? `P(A) = n(A) / n(S) = ${r} / ${tot}` : `P(A) = n(A) / n(S) = ${r} / ${tot}`,
            si ? `P(රතු) = ${r}/${tot} = ${ans}` : `P(Red) = ${r}/${tot} = ${ans}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const n = pick([6, 8, 10, 12]), even = n / 2;
        qs.push(makeMCQ(
            si ? `1 සිට ${n} දක්වා අංකිත කාඩ්පත් අතරින් ගන්නා කාඩ්පත ඉරට්ටේ සංඛ්‍යාවක් වීමේ සම්භාවිතාව කුමක්ද?` : `A card is drawn from 1 to ${n}. Find the probability of getting an even number.`,
            `1/2`,
            [`1/${n}`, `2/${n}`, `1/3`],
            si ? `ඉරට්ටේ සංඛ්‍යා ${even} ක් ඇත.` : `There are ${even} even numbers.`,
            si ? `P = ${even}/${n} = 1/2` : `P = ${even}/${n} = 1/2`
        ));
    }
    return qs;
};

// --- L25: Angles of Polygons ---
G9_QUIZZES['25.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const n = ri(5, 10), sum = (n - 2) * 180;
        qs.push(numQ(
            si ? `පාද ${n} ක් ඇති බහු-අස්‍රයක අභ්‍යන්තර කෝණවල ඓක්‍යය අංශක කීයද?` : `Find the sum of the interior angles of a ${n}-sided polygon in degrees.`,
            sum,
            si ? `අභ්‍යන්තර කෝණ ඓක්‍යය = 180°(n - 2)` : `Sum of interior angles = 180°(n - 2)`,
            si ? `180° × (${n} - 2) = 180° × ${n - 2} = ${sum}°` : `180° × (${n} - 2) = ${sum}°`
        ));
    }
    for (let i = 0; i < 4; i++) {
        const n = ri(5, 9), sum = (n - 2) * 180;
        qs.push(numQ(
            si ? `බහු-අස්‍රයක අභ්‍යන්තර කෝණවල ඓක්‍යය ${sum}° නම්, එහි පාද ගණන (n) කීයද?` : `The sum of interior angles of a polygon is ${sum}°. Find the number of sides (n).`,
            n,
            si ? `180(n - 2) = ${sum}` : `180(n - 2) = ${sum}`,
            si ? `n - 2 = ${sum / 180} ⇒ n = ${n}` : `n - 2 = ${sum / 180} ⇒ n = ${n}`
        ));
    }
    return qs;
};

G9_QUIZZES['25.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(50, 95), b = ri(60, 100), c = ri(55, 95);
        const x = 360 - (a + b + c);
        qs.push(numQ(
            si ? `චතුරස්‍රයක බාහිර කෝණ තුනක් ${a}°, ${b}° සහ ${c}° වේ. සිව්වන බාහිර කෝණය x අංශක කීයද?` : `Three exterior angles of a quadrilateral are ${a}°, ${b}°, and ${c}°. Find the fourth exterior angle x.`,
            x,
            si ? `ඕනෑම බහු-අස්‍රයක බාහිර කෝණවල ඓක්‍යය 360° වේ.` : `Sum of exterior angles of any polygon is 360°.`,
            si ? `x = 360° - (${a}° + ${b}° + ${c}°) = ${x}°` : `x = 360° - (${a}° + ${b}° + ${c}°) = ${x}°`
        ));
    }
    return qs;
};

G9_QUIZZES['25.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    const regs = [5, 6, 8, 9, 10, 12];
    for (let i = 0; i < 5; i++) {
        const n = regs[i], ext = 360 / n;
        qs.push(numQ(
            si ? `පාද ${n} ක් ඇති සවිධි (Regular) බහු-අස්‍රයක එක් බාහිර කෝණයක අගය අංශක කීයද?` : `Find each exterior angle of a regular ${n}-sided polygon.`,
            ext,
            si ? `සවිධි බහු-අස්‍රයක බාහිර කෝණයක් = 360° / n` : `Each exterior angle = 360° / n`,
            si ? `360° / ${n} = ${ext}°` : `360° / ${n} = ${ext}°`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const n = regs[i], ext = 360 / n, intAng = 180 - ext;
        qs.push(numQ(
            si ? `සවිධි බහු-අස්‍රයක එක් අභ්‍යන්තර කෝණයක් ${intAng}° නම්, එහි පාද ගණන කීයද?` : `Each interior angle of a regular polygon is ${intAng}°. Find the number of sides.`,
            n,
            si ? `පළමුව බාහිර කෝණය = 180° - ${intAng}° = ${ext}° සොයා 360°/${ext}° ගණනය කරන්න.` : `First find exterior angle = 180° - ${intAng}° = ${ext}°, then divide 360° by ${ext}°.`,
            si ? `බාහිර කෝණය = ${ext}° ⇒ පාද ගණන = 360° / ${ext}° = ${n}` : `Exterior = ${ext}° ⇒ n = 360° / ${ext}° = ${n}`
        ));
    }
    return qs;
};

// --- L26: Algebraic Fractions ---
G9_QUIZZES['26.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const d = pick([3, 5, 7]), a = ri(1, 5), b = ri(1, 5);
        const s = a + b;
        const ans = `${s}x/${d}`;
        qs.push(makeMCQ(
            si ? `සුළු කරන්න: ${a}x/${d} + ${b}x/${d}` : `Simplify: ${a}x/${d} + ${b}x/${d}`,
            ans,
            [`${s}x/${2 * d}`, `${a * b}x/${d}`, `${s}x²/${d}`],
            si ? `හරය සමාන බැවින් ලවයන් පමණක් එකතු කරන්න.` : `Denominators are equal, so add the numerators.`,
            si ? `(${a}x + ${b}x)/${d} = ${ans}` : `(${a}x + ${b}x)/${d} = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['26.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const d1 = pick([2, 3]), d2 = pick([4, 5]);
        const l = d1 * d2;
        const numCoeff = d2 + d1;
        const ans = `${numCoeff}x/${l}`;
        qs.push(makeMCQ(
            si ? `සුළු කරන්න: x/${d1} + x/${d2}` : `Simplify: x/${d1} + x/${d2}`,
            ans,
            [`2x/${d1 + d2}`, `${numCoeff}x/${d1 + d2}`, `x²/${l}`],
            si ? `පොදු හරය ${l} ලෙස ගෙන තුල්‍ය භාග සාදන්න.` : `Use common denominator ${l}.`,
            si ? `${d2}x/${l} + ${d1}x/${l} = ${ans}` : `${d2}x/${l} + ${d1}x/${l} = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['26.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 7), b = ri(1, 6), v = pick(['x', 'a', 'y']);
        const sum = a + b;
        const ans = `${sum}/${v}`;
        qs.push(makeMCQ(
            si ? `සුළු කරන්න: ${a}/${v} + ${b}/${v}` : `Simplify: ${a}/${v} + ${b}/${v}`,
            ans,
            [`${sum}/(2${v})`, `${a * b}/${v}`, `${sum}/${v}²`],
            si ? `හරය ${v} සමාන බැවින් ලවයන් එකතු කරන්න.` : `Denominators are both ${v}, so add numerators.`,
            si ? `(${a} + ${b})/${v} = ${ans}` : `(${a} + ${b})/${v} = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['26.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const k = ri(1, 5), a = ri(1, 4), b = ri(2, 6);
        const sum = a + b;
        const ans = `(2x + ${sum})/(x + ${k})`;
        qs.push(makeMCQ(
            si ? `සුළු කරන්න: (x + ${a})/(x + ${k}) + (x + ${b})/(x + ${k})` : `Simplify: (x + ${a})/(x + ${k}) + (x + ${b})/(x + ${k})`,
            ans,
            [`(2x + ${sum})/(2x + ${2 * k})`, `(x + ${sum})/(x + ${k})`, `(2x + ${a * b})/(x + ${k})`],
            si ? `පොදු හරය (x + ${k}) තබා ලවයන් එකතු කරන්න.` : `Keep the common denominator (x + ${k}) and add the numerators.`,
            si ? `(x + ${a} + x + ${b})/(x + ${k}) = ${ans}` : `(x + ${a} + x + ${b})/(x + ${k}) = ${ans}`
        ));
    }
    return qs;
};

// --- L27: Scale Diagrams ---
G9_QUIZZES['27.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const deg = ri(15, 165), rev = deg + 180;
        qs.push(numQ(
            si ? `A සිට B හි දිගංශය ${String(deg).padStart(3, '0')}° නම්, B සිට A හි දිගංශය (Reverse Bearing) අංශක කීයද?` : `The bearing of B from A is ${String(deg).padStart(3, '0')}°. Find the bearing of A from B.`,
            rev,
            si ? `180° ට අඩු නම් 180° ක් එකතු කරන්න.` : `If less than 180°, add 180°.`,
            si ? `${deg}° + 180° = ${rev}°` : `${deg}° + 180° = ${rev}°`,
            svgBearing(deg)
        ));
    }
    for (let i = 0; i < 5; i++) {
        const deg = ri(190, 345), rev = deg - 180;
        qs.push(numQ(
            si ? `A සිට B හි දිගංශය ${deg}° නම්, B සිට A හි දිගංශය අංශක කීයද?` : `The bearing of B from A is ${deg}°. Find the bearing of A from B.`,
            rev,
            si ? `180° ට වැඩි නම් 180° ක් අඩු කරන්න.` : `If greater than 180°, subtract 180°.`,
            si ? `${deg}° - 180° = ${String(rev).padStart(3, '0')}°` : `${deg}° - 180° = ${String(rev).padStart(3, '0')}°`,
            svgBearing(deg)
        ));
    }
    return qs;
};

G9_QUIZZES['27.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    const dirs = [
        { si: 'උතුර (N)', en: 'North (N)', deg: '000°' },
        { si: 'ඊසාන (NE)', en: 'North-East (NE)', deg: '045°' },
        { si: 'නැගෙනහිර (E)', en: 'East (E)', deg: '090°' },
        { si: 'ගිනිකොණ (SE)', en: 'South-East (SE)', deg: '135°' },
        { si: 'දකුණ (S)', en: 'South (S)', deg: '180°' },
        { si: 'නිරිත (SW)', en: 'South-West (SW)', deg: '225°' },
        { si: 'බටහිර (W)', en: 'West (W)', deg: '270°' },
        { si: 'වයඹ (NW)', en: 'North-West (NW)', deg: '315°' }
    ];
    for (let i = 0; i < 10; i++) {
        const d = dirs[i % dirs.length];
        const wrongs = dirs.filter(x => x.deg !== d.deg).slice(0, 3).map(x => x.deg);
        qs.push(makeMCQ(
            si ? `${d.si} දිශාවට අනුරූප ත්‍රි-ඉලක්කම් දිගංශය කුමක්ද?` : `What is the 3-figure bearing of ${d.en}?`,
            d.deg,
            wrongs,
            si ? `උතුර 000° සිට දක්ෂිණාවර්තව මනිනු ලැබේ.` : `Bearings are measured clockwise from North (000°).`,
            si ? `${d.si} = ${d.deg}` : `${d.en} = ${d.deg}`
        ));
    }
    return qs;
};

G9_QUIZZES['27.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const mPerCm = pick([10, 20, 50, 100]), cm = ri(3, 12), actualM = mPerCm * cm;
        const scale = `1 : ${mPerCm * 100}`;
        qs.push(numQ(
            si ? `පරිමාණ රූපයක පරිමාණය ${scale} වේ. රූපයේ දිග ${cm} cm නම් සැබෑ දුර මීටර් (m) කීයද?` : `A scale diagram uses scale ${scale}. Find the actual distance in metres for a drawing length of ${cm} cm.`,
            actualM,
            si ? `1 cm මගින් ${mPerCm} m නිරූපණය වේ.` : `1 cm represents ${mPerCm} m.`,
            si ? `${cm} × ${mPerCm} = ${actualM} m` : `${cm} × ${mPerCm} = ${actualM} m`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const mPerCm = pick([20, 50, 100]), cm = ri(4, 15), actualM = mPerCm * cm;
        const scale = `1 : ${mPerCm * 100}`;
        qs.push(numQ(
            si ? `පරිමාණය ${scale} වන සැලැස්මක සැබෑ දුර ${actualM} m නම්, පරිමාණ රූපයේ දිග cm කීයද?` : `Using scale ${scale}, what drawing length (in cm) represents an actual distance of ${actualM} m?`,
            cm,
            si ? `සැබෑ දුර ${mPerCm} න් බෙදන්න.` : `Divide actual metres by ${mPerCm}.`,
            si ? `${actualM} ÷ ${mPerCm} = ${cm} cm` : `${actualM} ÷ ${mPerCm} = ${cm} cm`
        ));
    }
    return qs;
};

// --- L28: Data Representation & Interpretation ---
G9_QUIZZES['28.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 4; i++) {
        const base = ri(10, 25);
        const vals = [base, base + 2, base + 2, base + 5, base + 8];
        qs.push(numQ(
            si ? `${vals.join(', ')} දත්ත කුලකයේ මාතය (Mode) කීයද?` : `Find the mode of the data set: ${vals.join(', ')}`,
            base + 2,
            si ? `වැඩිම වාර ගණනක් පැමිණ ඇති අගය මාතයයි.` : `The mode is the most frequent value.`,
            si ? `${base + 2} දෙවරක් පැමිණ ඇති බැවින් මාතය = ${base + 2}` : `Mode = ${base + 2}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const a = ri(4, 10), b = a + 3, c = b + 2, d = c + 4, e = d + 3;
        qs.push(numQ(
            si ? `${e}, ${a}, ${c}, ${d}, ${b} දත්ත කුලකයේ මධ්‍යස්ථය (Median) කීයද?` : `Find the median of: ${e}, ${a}, ${c}, ${d}, ${b}`,
            c,
            si ? `පළමුව ආරෝහණ පිළිවෙළට සකසා මැද අගය ගන්න.` : `Sort in ascending order and pick the middle value.`,
            si ? `පිළිවෙළ: ${a}, ${b}, ${c}, ${d}, ${e} ⇒ මධ්‍යස්ථය = ${c}` : `Sorted: ${a}, ${b}, ${c}, ${d}, ${e} ⇒ Median = ${c}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const m = ri(10, 25);
        const vals = [m - 4, m - 1, m, m + 1, m + 4];
        qs.push(numQ(
            si ? `${vals.join(', ')} සංඛ්‍යාවල මධ්‍යන්‍යය (Mean) කීයද?` : `Find the mean of: ${vals.join(', ')}`,
            m,
            si ? `සියලු අගයන්ගේ එකතුව ගණනින් (5) බෙදන්න.` : `Divide the sum by 5.`,
            si ? `මුළු එකතුව = ${5 * m}. මධ්‍යන්‍යය = ${5 * m}/5 = ${m}` : `Sum = ${5 * m}. Mean = ${5 * m}/5 = ${m}`
        ));
    }
    return qs;
};

G9_QUIZZES['28.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const start = pick([10, 20, 0]), width = pick([5, 10]);
        qs.push(numQ(
            si ? `${start} - ${start + width - 1}, ${start + width} - ${start + 2 * width - 1} යන සමූහිත පන්ති ප්‍රාන්තරවල පන්ති තරම (Class size) කීයද?` : `What is the class size of the intervals ${start} - ${start + width - 1}, ${start + width} - ${start + 2 * width - 1}?`,
            width,
            si ? `${start} සිට ${start + width - 1} දක්වා අගයන් ගණන ගණන් කරන්න.` : `Count how many integers are in ${start} to ${start + width - 1}.`,
            si ? `පන්ති තරම = ${width}` : `Class size = ${width}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const min = ri(10, 22), max = min + ri(25, 45), range = max - min;
        qs.push(numQ(
            si ? `දත්ත සමූහයක කුඩාම අගය ${min} හා විශාලතම අගය ${max} නම්, පරාසය (Range) කීයද?` : `If the minimum value is ${min} and the maximum value is ${max}, find the range.`,
            range,
            si ? `පරාසය = විශාලතම අගය - කුඩාම අගය` : `Range = Maximum - Minimum`,
            si ? `පරාසය = ${max} - ${min} = ${range}` : `Range = ${max} - ${min} = ${range}`
        ));
    }
    return qs;
};

G9_QUIZZES['28.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const f1 = ri(3, 7), f2 = ri(10, 16), f3 = ri(4, 8);
        qs.push(makeMCQ(
            si ? `සංඛ්‍යාත වගුවක පන්ති ප්‍රාන්තර 10-19 (f=${f1}), 20-29 (f=${f2}), 30-39 (f=${f3}) නම් මාත පන්තිය (Modal Class) කුමක්ද?` : `A grouped table has intervals 10-19 (f=${f1}), 20-29 (f=${f2}), 30-39 (f=${f3}). Find the modal class.`,
            `20 - 29`,
            [`10 - 19`, `30 - 39`, `${f2}`],
            si ? `වැඩිම සංඛ්‍යාතය ඇති පන්ති ප්‍රාන්තරය මාත පන්තියයි.` : `The modal class has the highest frequency.`,
            si ? `වැඩිම සංඛ්‍යාතය ${f2} ඇත්තේ 20 - 29 පන්තියේය.` : `Highest frequency is ${f2}, so modal class is 20 - 29.`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const f1 = ri(4, 6), f2 = ri(5, 8), f3 = ri(10, 14), f4 = ri(4, 6);
        const tot = f1 + f2 + f3 + f4, mid = Math.ceil(tot / 2);
        // Since f1+f2 <= 14 and f1+f2+f3 >= 24 while mid <= 17, median is always in 30-39!
        const c1 = f1, c2 = f1 + f2, c3 = c2 + f3;
        const ans = mid <= c2 ? '20 - 29' : '30 - 39';
        qs.push(makeMCQ(
            si ? `පන්ති 10-19 (f=${f1}), 20-29 (f=${f2}), 30-39 (f=${f3}), 40-49 (f=${f4}) සඳහා මධ්‍යස්ථ පන්තිය (Median Class) කුමක්ද?` : `Find the median class for: 10-19 (f=${f1}), 20-29 (f=${f2}), 30-39 (f=${f3}), 40-49 (f=${f4}).`,
            ans,
            [ans === '30 - 39' ? '20 - 29' : '30 - 39', '10 - 19', '40 - 49'],
            si ? `මුළු සංඛ්‍යාතය ${tot} බැවින් ${mid} වන අගය වැටෙන පන්තිය සමුච්චිත සංඛ්‍යාතයෙන් සොයන්න.` : `Total = ${tot}. Find which interval holds the ${mid}th value.`,
            si ? `සමුච්චිත සංඛ්‍යාත: ${c1}, ${c2}, ${c3}, ${tot}. ${mid} වන අගය ${ans} පන්තියේ ඇත.` : `Cumulative frequencies: ${c1}, ${c2}, ${c3}, ${tot}. The ${mid}th item is in ${ans}.`
        ));
    }
    return qs;
};

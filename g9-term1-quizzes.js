/* =====================================================================
   9 ශ්‍රේණිය — 1 වන වාරය
   ගොනු නාමය: g9-term1-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== 3. TERM 1 QUIZZES (L01 - L09) ====================

// --- L01: Number Sequences ---
G9_QUIZZES['1.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 4; i++) {
        const d = ri(2, 7), c = ri(-3, 8), n = ri(4, 15), ans = d * n + c;
        const expr = c === 0 ? `${d}n` : (c > 0 ? `${d}n + ${c}` : `${d}n - ${-c}`);
        qs.push(numQ(
            si ? `සංඛ්‍යා රටාවක පොදු පදය $T_n = ${expr}$ වේ. එහි ${n} වන පදය ($T_{${n}}$) කීයද?`.replace(/\$/g,'') : `The general term of a sequence is Tn = ${expr}. Find the ${n}th term (T${n}).`,
            ans,
            si ? `n වෙනුවට ${n} ආදේශ කරන්න.` : `Substitute n = ${n}.`,
            si ? `T${n} = ${d}(${n}) ${c >= 0 ? '+ ' + c : '- ' + (-c)} = ${d * n} ${c >= 0 ? '+ ' + c : '- ' + (-c)} = ${ans}` : `T${n} = ${d}(${n}) ${c >= 0 ? '+ ' + c : '- ' + (-c)} = ${ans}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const d = ri(2, 6), c = ri(1, 7), k = ri(6, 14), val = d * k + c;
        const expr = `${d}n + ${c}`;
        qs.push(numQ(
            si ? `පොදු පදය Tn = ${expr} වන සංඛ්‍යා රටාවේ කීවන පදය ${val} වේද?` : `Which term of the sequence Tn = ${expr} is ${val}?`,
            k,
            si ? `${expr} = ${val} ලෙස සමීකරණයක් සාදා n සොයන්න.` : `Solve ${expr} = ${val} for n.`,
            si ? `${d}n + ${c} = ${val} ⇒ ${d}n = ${val - c} ⇒ n = ${k}` : `${d}n + ${c} = ${val} ⇒ ${d}n = ${val - c} ⇒ n = ${k}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const d = ri(3, 8), c = ri(1, 5), n = ri(3, 8);
        const val = d * n + c + ri(1, d - 1);
        const expr = `${d}n + ${c}`;
        qs.push(makeMCQ(
            si ? `${val} යනු Tn = ${expr} සංඛ්‍යා රටාවේ පදයක්ද?` : `Is ${val} a term of the sequence Tn = ${expr}?`,
            si ? 'නැත (පූර්ණ සංඛ්‍යා n නොලැබේ)' : 'No (n is not a whole number)',
            [si ? 'ඔව්, පදයකි' : 'Yes, it is a term', si ? `ඔව්, ${n} වන පදයයි` : `Yes, it is the ${n}th term`, si ? 'නිශ්චිතව කිව නොහැක' : 'Cannot be determined'],
            si ? `${expr} = ${val} විසඳා n පූර්ණ සංඛ්‍යාවක්ද බලන්න.` : `Solve ${expr} = ${val} and check if n is a whole number.`,
            si ? `${val} - ${c} = ${val - c}. මෙය ${d} න් ඉතිරි නැතිව නොබෙදෙන බැවින් පදයක් නොවේ.` : `${val} - ${c} = ${val - c} is not divisible by ${d}, so it is not a term.`
        ));
    }
    return qs;
};

G9_QUIZZES['1.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 4; i++) {
        const d = ri(2, 9), c = ri(-4, 9);
        const t1 = d + c, t2 = 2 * d + c, t3 = 3 * d + c, t4 = 4 * d + c;
        const expr = c === 0 ? `${d}n` : (c > 0 ? `${d}n + ${c}` : `${d}n - ${-c}`);
        qs.push(makeMCQ(
            si ? `${t1}, ${t2}, ${t3}, ${t4}, ... සංඛ්‍යා රටාවේ පොදු පදය (Tn) කුමක්ද?` : `Find the general term (Tn) of the sequence ${t1}, ${t2}, ${t3}, ${t4}, ...`,
            expr,
            [`${d}n ${c >= 0 ? '+ ' + (c + 1) : '- ' + (Math.abs(c) + 1)}`, `${d + 1}n ${c >= 0 ? '+ ' + c : '- ' + (-c)}`, `${d}n ${c >= 0 ? '- ' + (c + 2) : '+ ' + (-c)}`],
            si ? `පොදු අන්තරය d = ${t2} - ${t1} = ${d} සොයා Tn = dn + c භාවිතා කරන්න.` : `Find common difference d = ${t2} - ${t1} = ${d} and use Tn = dn + c.`,
            si ? `d = ${d}. T1 = ${d}(1) + c = ${t1} ⇒ c = ${c}. එබැවින් Tn = ${expr}` : `d = ${d}. T1 = ${d}(1) + c = ${t1} ⇒ c = ${c}. Thus Tn = ${expr}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const d = -ri(2, 6), t1 = ri(30, 50);
        const c = t1 - d;
        const t2 = 2 * d + c, t3 = 3 * d + c, t4 = 4 * d + c;
        const expr = `${d}n + ${c}`;
        qs.push(makeMCQ(
            si ? `${t1}, ${t2}, ${t3}, ${t4}, ... අවරෝහණ සංඛ්‍යා රටාවේ පොදු පදය කුමක්ද?` : `Find Tn for the descending sequence ${t1}, ${t2}, ${t3}, ${t4}, ...`,
            expr,
            [`${-d}n + ${c}`, `${d}n + ${c + d}`, `${d - 1}n + ${c}`],
            si ? `පොදු අන්තරය ඍණ අගයකි: d = ${t2} - ${t1} = ${d}.` : `The common difference is negative: d = ${t2} - ${t1} = ${d}.`,
            si ? `d = ${d}, c = ${t1} - (${d}) = ${c}. එබැවින් Tn = ${expr}` : `d = ${d}, c = ${t1} - (${d}) = ${c}. Thus Tn = ${expr}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const d = ri(3, 8), c = ri(1, 6), n = ri(10, 20);
        const t1 = d + c, t2 = 2 * d + c, t3 = 3 * d + c;
        const ans = d * n + c;
        qs.push(numQ(
            si ? `${t1}, ${t2}, ${t3}, ... සංඛ්‍යා රටාවේ ${n} වන පදය සොයන්න.` : `Find the ${n}th term of the sequence ${t1}, ${t2}, ${t3}, ...`,
            ans,
            si ? `පළමුව Tn = ${d}n + ${c} සොයා n = ${n} ආදේශ කරන්න.` : `First find Tn = ${d}n + ${c}, then substitute n = ${n}.`,
            si ? `Tn = ${d}n + ${c} ⇒ T${n} = ${d}(${n}) + ${c} = ${ans}` : `Tn = ${d}n + ${c} ⇒ T${n} = ${d}(${n}) + ${c} = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['1.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 4; i++) {
        const first = ri(4, 7), step = ri(2, 5), n = ri(5, 12);
        const ans = first + (n - 1) * step;
        qs.push(numQ(
            si ? `ගිනිකූරු රටාවක 1 වන රූපයේ ගිනිකූරු ${first} ක් ද, 2 වන රූපයේ ${first + step} ක් ද, 3 වන රූපයේ ${first + 2 * step} ක් ද ඇත. ${n} වන රූපය සෑදීමට ගිනිකූරු කීයක් අවශ්‍යද?` : `A matchstick pattern has ${first} sticks in Figure 1, ${first + step} in Figure 2, and ${first + 2 * step} in Figure 3. How many sticks are needed for Figure ${n}?`,
            ans,
            si ? `පොදු පදය Tn = ${step}n + ${first - step} භාවිතා කරන්න.` : `Use Tn = ${step}n + ${first - step}.`,
            si ? `Tn = ${step}n + ${first - step}. T${n} = ${step}(${n}) + ${first - step} = ${ans}` : `Tn = ${step}n + ${first - step}. T${n} = ${step}(${n}) + ${first - step} = ${ans}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const s1 = ri(12, 20), diff = ri(3, 6), row = ri(6, 12), ans = s1 + (row - 1) * diff;
        qs.push(numQ(
            si ? `ශාලාවක පළමු පේළියේ පුටු ${s1} ක් ඇති අතර සෑම පසු පේළියකම පුටු ${diff} බැගින් වැඩි වේ. ${row} වන පේළියේ ඇති පුටු ගණන කීයද?` : `Row 1 of a hall has ${s1} seats, and each subsequent row has ${diff} more seats. How many seats are in Row ${row}?`,
            ans,
            si ? `Tn = ${diff}n + ${s1 - diff}` : `Tn = ${diff}n + ${s1 - diff}`,
            si ? `${row} වන පේළිය = ${s1} + (${row - 1} × ${diff}) = ${ans}` : `Row ${row} = ${s1} + (${row - 1} × ${diff}) = ${ans}`
        ));
    }
    for (let i = 0; i < 3; i++) {
        const base = ri(15, 30) * 100, inc = ri(2, 5) * 100, n = ri(4, 9);
        const ans = base + (n - 1) * inc;
        qs.push(numQ(
            si ? `සේවකයෙකුගේ පළමු මස ඉතිරිය රු. ${base} කි. සෑම මසකම එය රු. ${inc} කින් වැඩි වේ නම්, ${n} වන මස ඉතිරිය රුපියල් කීයද?` : `A worker saves Rs. ${base} in Month 1, increasing by Rs. ${inc} each month. How much is saved in Month ${n}?`,
            ans,
            si ? `මුල් අගය ${base} හා පොදු අන්තරය ${inc} වේ.` : `First term is ${base} and common difference is ${inc}.`,
            si ? `T${n} = ${base} + (${n - 1} × ${inc}) = රු. ${ans}` : `T${n} = ${base} + (${n - 1} × ${inc}) = Rs. ${ans}`
        ));
    }
    return qs;
};

// --- L02: Binary Numbers ---
G9_QUIZZES['2.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const dec = ri(9, 63);
        const bin = dec.toString(2);
        const wrongs = [(dec + 1).toString(2), (dec - 1).toString(2), (dec ^ 2).toString(2)];
        qs.push(makeMCQ(
            si ? `දශමය සංඛ්‍යාව ${dec} ද්විමය (Binary) ආකාරයෙන් ලියන්න.` : `Convert the decimal number ${dec} to binary.`,
            `${bin}₂`,
            wrongs.map(w => `${w}₂`),
            si ? `${dec} දිගටම 2 න් බෙදා ඉතිරි පහළ සිට ඉහළට ලියන්න.` : `Divide ${dec} repeatedly by 2 and read remainders bottom-to-top.`,
            si ? `${dec}₁₀ = ${bin}₂` : `${dec}₁₀ = ${bin}₂`
        ));
    }
    return qs;
};

G9_QUIZZES['2.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const dec = ri(10, 62);
        const bin = dec.toString(2);
        qs.push(numQ(
            si ? `${bin}₂ යන ද්විමය සංඛ්‍යාව දශමය (පාදය 10) සංඛ්‍යාවක් ලෙස ලියන්න.` : `Convert the binary number ${bin}₂ to decimal (base 10).`,
            dec,
            si ? `දකුණේ සිට 1, 2, 4, 8, 16, 32 යන ස්ථානීය අගයන් භාවිතා කරන්න.` : `Use place values 1, 2, 4, 8, 16, 32 from the right.`,
            si ? `${bin}₂ = ${dec}₁₀` : `${bin}₂ = ${dec}₁₀`
        ));
    }
    return qs;
};

G9_QUIZZES['2.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(5, 25), b = ri(5, 25), sum = a + b;
        const aBin = a.toString(2), bBin = b.toString(2), sBin = sum.toString(2);
        qs.push(makeMCQ(
            si ? `එකතු කරන්න: ${aBin}₂ + ${bBin}₂` : `Add: ${aBin}₂ + ${bBin}₂`,
            `${sBin}₂`,
            [`${(sum + 1).toString(2)}₂`, `${(sum - 1).toString(2)}₂`, `${(sum + 2).toString(2)}₂`],
            si ? `1₂ + 1₂ = 10₂ (0 ලියා 1 ක් ඉදිරියට ගෙනයන්න).` : `Remember: 1₂ + 1₂ = 10₂ (write 0, carry 1).`,
            si ? `${aBin}₂ (${a}) + ${bBin}₂ (${b}) = ${sBin}₂ (${sum})` : `${aBin}₂ (${a}) + ${bBin}₂ (${b}) = ${sBin}₂ (${sum})`
        ));
    }
    return qs;
};

G9_QUIZZES['2.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const b = ri(4, 18), a = b + ri(3, 18), diff = a - b;
        const aBin = a.toString(2), bBin = b.toString(2), dBin = diff.toString(2);
        qs.push(makeMCQ(
            si ? `අඩු කරන්න: ${aBin}₂ - ${bBin}₂` : `Subtract: ${aBin}₂ - ${bBin}₂`,
            `${dBin}₂`,
            [`${(diff + 1).toString(2)}₂`, `${Math.max(1, diff - 1).toString(2)}₂`, `${(diff + 2).toString(2)}₂`],
            si ? `0 - 1 අවශ්‍ය විට වම් ස්ථානයෙන් 10₂ (2) ක් ගෙන 10₂ - 1₂ = 1₂ ලෙස අඩු කරන්න.` : `When borrowing from left, 10₂ - 1₂ = 1₂.`,
            si ? `${aBin}₂ (${a}) - ${bBin}₂ (${b}) = ${dBin}₂ (${diff})` : `${aBin}₂ (${a}) - ${bBin}₂ (${b}) = ${dBin}₂ (${diff})`
        ));
    }
    return qs;
};

// --- L03: Fractions ---
G9_QUIZZES['3.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const d1 = pick([2, 3, 4, 5]), n1 = ri(1, d1 - 1);
        const d2 = pick([2, 3, 4, 5]), n2 = ri(1, d2 - 1);
        const ans = fracStr(n1 * n2, d1 * d2);
        qs.push(makeMCQ(
            si ? `සුළු කරන්න: ${n1}/${d1} න් ${n2}/${d2}` : `Simplify: ${n2}/${d2} of ${n1}/${d1}`,
            ans,
            [fracStr(n1 + n2, d1 + d2), fracStr(n1 * d2, d1 * n2), fracStr(n1 * n2 + 1, d1 * d2)],
            si ? `"න්" (of) යනු ගුණ කිරීමයි (×).` : `"of" means multiplication (×).`,
            si ? `(${n1}/${d1}) × (${n2}/${d2}) = ${ans}` : `(${n1}/${d1}) × (${n2}/${d2}) = ${ans}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const d = pick([4, 5, 6, 8]), n = ri(1, d - 1);
        const mult = ri(3, 12), total = d * mult, ans = n * mult;
        qs.push(numQ(
            si ? `රු. ${total} කින් ${n}/${d} ක් කීයද?` : `Find ${n}/${d} of Rs. ${total}.`,
            ans,
            si ? `${total} × (${n}/${d}) ගණනය කරන්න.` : `Calculate ${total} × (${n}/${d}).`,
            si ? `${total} × ${n}/${d} = රු. ${ans}` : `${total} × ${n}/${d} = Rs. ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['3.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const b = pick([2, 3, 4]), c = pick([2, 3, 4]), d = pick([2, 3]);
        const p = 1, q = b, r = 1, s = c;
        // 1/b + (1/c ÷ 1/d) = 1/b + d/c
        const num = c + b * d, den = b * c;
        const ans = fracStr(num, den);
        qs.push(makeMCQ(
            si ? `BODMAS නියමයෙන් සුළු කරන්න: 1/${b} + (1/${c} ÷ 1/${d})` : `Simplify using BODMAS: 1/${b} + (1/${c} ÷ 1/${d})`,
            ans,
            [fracStr(c + b, b * c * d), fracStr(num + 1, den), fracStr(b * d, c)],
            si ? `පළමුව වරහන් තුළ බෙදීම සුළු කරන්න.` : `First simplify the division inside the brackets.`,
            si ? `1/${c} ÷ 1/${d} = ${d}/${c}. එවිට 1/${b} + ${d}/${c} = ${ans}` : `1/${c} ÷ 1/${d} = ${d}/${c}. Then 1/${b} + ${d}/${c} = ${ans}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const d = pick([3, 4, 5]), m = ri(2, 6);
        const a = 1, b = d;
        // (2/d + 1/d) × (m*d) = 3 * m
        const ans = 3 * m;
        qs.push(numQ(
            si ? `සුළු කරන්න: (2/${d} + 1/${d}) × ${m * d}` : `Simplify: (2/${d} + 1/${d}) × ${m * d}`,
            ans,
            si ? `පළමුව වරහන තුළ භාග දෙක එකතු කරන්න.` : `Add the fractions inside the bracket first.`,
            si ? `(3/${d}) × ${m * d} = ${ans}` : `(3/${d}) × ${m * d} = ${ans}`
        ));
    }
    return qs;
};

// --- L04: Percentages ---
G9_QUIZZES['4.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const cp = ri(20, 90) * 10, prof = ri(3, 25) * 10, sp = cp + prof;
        qs.push(numQ(
            si ? `රු. ${cp} කට මිලදී ගත් භාණ්ඩයක් රු. ${sp} කට විකුණන ලදී. ලැබූ ලාභය රුපියල් කීයද?` : `An item bought for Rs. ${cp} was sold for Rs. ${sp}. Find the profit in rupees.`,
            prof,
            si ? `ලාභය = විකුණුම් මිල - ගැනුම් මිල` : `Profit = Selling Price - Cost Price`,
            si ? `ලාභය = ${sp} - ${cp} = රු. ${prof}` : `Profit = ${sp} - ${cp} = Rs. ${prof}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const cp = ri(30, 95) * 10, loss = ri(4, 20) * 10, sp = cp - loss;
        qs.push(numQ(
            si ? `රු. ${cp} කට මිලදී ගත් භාණ්ඩයක් රු. ${sp} කට විකුණන ලදී. සිදු වූ අලාභය රුපියල් කීයද?` : `An item bought for Rs. ${cp} was sold for Rs. ${sp}. Find the loss in rupees.`,
            loss,
            si ? `අලාභය = ගැනුම් මිල - විකුණුම් මිල` : `Loss = Cost Price - Selling Price`,
            si ? `අලාභය = ${cp} - ${sp} = රු. ${loss}` : `Loss = ${cp} - ${sp} = Rs. ${loss}`
        ));
    }
    return qs;
};

G9_QUIZZES['4.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const cp = pick([200, 400, 500, 800, 1000]), pct = pick([10, 15, 20, 25, 30]);
        const sp = cp + (cp * pct) / 100;
        qs.push(numQ(
            si ? `රු. ${cp} කට ගත් භාණ්ඩයක් රු. ${sp} කට විකුණූ විට ලැබෙන ලාභ ප්‍රතිශතය (%) කීයද?` : `An item bought for Rs. ${cp} is sold for Rs. ${sp}. Find the percentage profit (%).`,
            pct,
            si ? `ලාභ % = (ලාභය / ගැනුම් මිල) × 100%` : `Profit % = (Profit / Cost Price) × 100%`,
            si ? `ලාභය = ${sp - cp}. ලාභ % = (${sp - cp}/${cp}) × 100 = ${pct}%` : `Profit = ${sp - cp}. Profit % = (${sp - cp}/${cp}) × 100 = ${pct}%`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const cp = pick([200, 400, 500, 600, 1000]), pct = pick([10, 15, 20, 25]);
        const sp = cp + (cp * pct) / 100;
        qs.push(numQ(
            si ? `රු. ${cp} කට ගත් භාණ්ඩයක් ${pct}% ක ලාභයක් ඇතිව විකුණන විකුණුම් මිල රුපියල් කීයද?` : `An item costing Rs. ${cp} is sold at a ${pct}% profit. Find the selling price.`,
            sp,
            si ? `ලාභය සොයා ගැනුම් මිලට එකතු කරන්න.` : `Find the profit amount and add it to the cost price.`,
            si ? `ලාභය = ${cp} × ${pct}/100 = ${(cp * pct) / 100}. විකුණුම් මිල = ${sp}` : `Profit = ${(cp * pct) / 100}. Selling price = Rs. ${sp}`
        ));
    }
    return qs;
};

G9_QUIZZES['4.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const mp = pick([500, 800, 1000, 1200, 1500, 2000]), discPct = pick([5, 10, 15, 20]);
        const sp = mp - (mp * discPct) / 100;
        qs.push(numQ(
            si ? `ලකුණු කළ මිල රු. ${mp} ක් වන භාණ්ඩයකට ${discPct}% ක වට්ටමක් ලබා දේ නම් විකුණුම් මිල රුපියල් කීයද?` : `A ${discPct}% discount is given on an item marked at Rs. ${mp}. Find the selling price.`,
            sp,
            si ? `වට්ටම = ලකුණු කළ මිල × ${discPct}/100` : `Discount = Marked Price × ${discPct}/100`,
            si ? `වට්ටම = ${(mp * discPct) / 100}. විකුණුම් මිල = ${mp} - ${(mp * discPct) / 100} = රු. ${sp}` : `Discount = ${(mp * discPct) / 100}. Selling price = Rs. ${sp}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const val = pick([20000, 40000, 50000, 80000, 100000]), commPct = pick([2, 3, 4, 5]);
        const comm = (val * commPct) / 100;
        qs.push(numQ(
            si ? `රු. ${val} ක ඉඩමක් විකිණීමේදී ${commPct}% ක කොමිස් මුදලක් ගෙවයි නම්, කොමිස් මුදල රුපියල් කීයද?` : `A ${commPct}% commission is paid on selling a land for Rs. ${val}. Find the commission amount.`,
            comm,
            si ? `කොමිස් මුදල = ${val} × ${commPct}/100` : `Commission = ${val} × ${commPct}/100`,
            si ? `කොමිස් මුදල = රු. ${comm}` : `Commission = Rs. ${comm}`
        ));
    }
    return qs;
};

// --- L05: Algebraic Expressions ---
G9_QUIZZES['5.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const a = ri(2, 5), b = ri(2, 5), x = ri(1, 5), y = ri(-3, 4);
        const ans = a * x + b * y;
        qs.push(numQ(
            si ? `x = ${x} හා y = ${y} විට ${a}x + ${b}y හි අගය සොයන්න.` : `Find the value of ${a}x + ${b}y when x = ${x} and y = ${y}.`,
            ans,
            si ? `x හා y වෙනුවට අගයන් ආදේශ කරන්න.` : `Substitute x and y into the expression.`,
            si ? `${a}(${x}) + ${b}(${y}) = ${a * x} + (${b * y}) = ${ans}` : `${a}(${x}) + ${b}(${y}) = ${ans}`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const a = ri(2, 4), x = ri(-4, 4), c = ri(1, 9);
        const ans = a * x * x + c;
        qs.push(numQ(
            si ? `x = ${x} විට ${a}x² + ${c} හි අගය සොයන්න.` : `Find the value of ${a}x² + ${c} when x = ${x}.`,
            ans,
            si ? `ඍණ සංඛ්‍යාවක වර්ගය ධන වේ.` : `The square of a negative number is positive.`,
            si ? `${a}(${x})² + ${c} = ${a}(${x * x}) + ${c} = ${ans}` : `${a}(${x})² + ${c} = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['5.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(1, 7), b = pick([1, 2, 3, 4, 5, -1, -2, -3, -4]);
        const sum = a + b, prod = a * b;
        const bPart = b > 0 ? `+ ${b}` : `- ${-b}`;
        const mid = sum === 0 ? '' : (sum > 0 ? (sum === 1 ? ' + x' : ` + ${sum}x`) : (sum === -1 ? ' - x' : ` - ${-sum}x`));
        const end = prod > 0 ? ` + ${prod}` : ` - ${-prod}`;
        const ans = `x²${mid}${end}`;
        qs.push(makeMCQ(
            si ? `ප්‍රසාරණය කර සුළු කරන්න: (x + ${a})(x ${bPart})` : `Expand and simplify: (x + ${a})(x ${bPart})`,
            ans,
            [`x²${mid} ${prod > 0 ? '- ' + prod : '+ ' + (-prod)}`, `x² + ${a + Math.abs(b)}x${end}`, `x²${end}`],
            si ? `x(x ${bPart}) + ${a}(x ${bPart}) ලෙස ප්‍රසාරණය කරන්න.` : `Expand as x(x ${bPart}) + ${a}(x ${bPart}).`,
            si ? `(x + ${a})(x ${bPart}) = x² ${b >= 0 ? '+ ' + b : '- ' + (-b)}x + ${a}x ${prod >= 0 ? '+ ' + prod : '- ' + (-prod)} = ${ans}` : `(x + ${a})(x ${bPart}) = ${ans}`
        ));
    }
    return qs;
};

// --- L06: Factors of Algebraic Expressions ---
G9_QUIZZES['6.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const k = ri(2, 7), a = pick(['a', 'x', 'p']), b = pick(['b', 'y', 'q']);
        const expr = `${a}${b} + ${a} + ${k}${b} + ${k}`;
        const ans = `(${b} + 1)(${a} + ${k})`;
        qs.push(makeMCQ(
            si ? `සාධක සොයන්න: ${expr}` : `Factorize: ${expr}`,
            ans,
            [`(${b} - 1)(${a} + ${k})`, `(${b} + ${k})(${a} + 1)`, `(${a} + ${b})(1 + ${k})`],
            si ? `පළමු පද දෙකෙන් ${a} ද, අවසන් පද දෙකෙන් ${k} ද පොදු සාධක ලෙස ගන්න.` : `Group the first two terms (factor ${a}) and the last two terms (factor ${k}).`,
            si ? `${a}(${b} + 1) + ${k}(${b} + 1) = ${ans}` : `${a}(${b} + 1) + ${k}(${b} + 1) = ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['6.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const p = ri(1, 6), q = ri(p + 1, 8);
        const s = p + q, prod = p * q;
        const ans = `(x + ${p})(x + ${q})`;
        qs.push(makeMCQ(
            si ? `සාධක සොයන්න: x² + ${s}x + ${prod}` : `Factorize: x² + ${s}x + ${prod}`,
            ans,
            [`(x + ${p})(x - ${q})`, `(x + ${p + 1})(x + ${q - 1})`, `(x - ${p})(x - ${q})`],
            si ? `ගුණිතය ${prod} සහ එකතුව ${s} වන සංඛ්‍යා දෙක සොයන්න.` : `Find two numbers whose product is ${prod} and sum is ${s}.`,
            si ? `${p} × ${q} = ${prod} හා ${p} + ${q} = ${s}. එබැවින් ${ans}` : `${p} × ${q} = ${prod} and ${p} + ${q} = ${s}. Thus ${ans}`
        ));
    }
    return qs;
};

G9_QUIZZES['6.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const n = ri(2, 9), sq = n * n;
        const ans = `(x - ${n})(x + ${n})`;
        qs.push(makeMCQ(
            si ? `සාධක සොයන්න: x² - ${sq}` : `Factorize: x² - ${sq}`,
            ans,
            [`(x - ${n})²`, `(x + ${n})²`, `(x - ${sq})(x + 1)`],
            si ? `a² - b² = (a - b)(a + b)` : `a² - b² = (a - b)(a + b)`,
            si ? `x² - ${n}² = (x - ${n})(x + ${n})` : `x² - ${n}² = (x - ${n})(x + ${n})`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const a = ri(18, 45), b = ri(2, 12), ans = (a - b) * (a + b);
        qs.push(numQ(
            si ? `වර්ග දෙකක අන්තරය භාවිතයෙන් අගය සොයන්න: ${a}² - ${b}²` : `Evaluate using difference of two squares: ${a}² - ${b}²`,
            ans,
            si ? `(${a} - ${b})(${a} + ${b})` : `(${a} - ${b})(${a} + ${b})`,
            si ? `(${a} - ${b})(${a} + ${b}) = ${a - b} × ${a + b} = ${ans}` : `(${a} - ${b})(${a} + ${b}) = ${a - b} × ${a + b} = ${ans}`
        ));
    }
    return qs;
};

// --- L07: Axioms ---
G9_QUIZZES['7.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const val = ri(20, 120);
        const type = i % 2;
        if (type === 0) {
            qs.push(numQ(
                si ? `A = B සහ B = ${val}° නම්, පළමු ප්‍රත්‍යක්ෂය අනුව A හි අගය අංශක කීයද?` : `If A = B and B = ${val}°, find A using Axiom 1.`,
                val,
                si ? `එකම රාශියකට සමාන රාශි එකිනෙකට සමාන වේ.` : `Things equal to the same thing are equal to one another.`,
                si ? `A = B සහ B = ${val}° බැවින් A = ${val}°` : `Since A = B and B = ${val}°, A = ${val}°`
            ));
        } else {
            qs.push(makeMCQ(
                si ? `AB = PQ සහ PQ = XY නම්, පළමු ප්‍රත්‍යක්ෂයෙන් ලැබෙන නිගමනය කුමක්ද?` : `If AB = PQ and PQ = XY, what follows from Axiom 1?`,
                `AB = XY`,
                [`AB > XY`, `AB + PQ = XY`, `AB = 2XY`],
                si ? `පළමු ප්‍රත්‍යක්ෂය: එකම රාශියකට සමාන රාශි එකිනෙකට සමාන වේ.` : `Axiom 1: Things equal to the same thing are equal to each other.`,
                si ? `AB සහ XY යන දෙකම PQ ට සමාන බැවින් AB = XY වේ.` : `Both AB and XY equal PQ, so AB = XY.`
            ));
        }
    }
    return qs;
};

G9_QUIZZES['7.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(5, 15), b = ri(3, 12), c = ri(10, 30);
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `AB = CD = ${a} cm වේ. BC = ${b} cm දෙපසටම එකතු කළහොත් (AB + BC = CD + BC), AC හි දිග cm කීයද?` : `AB = CD = ${a} cm. If BC = ${b} cm is added to both, what is the length of AC in cm?`,
                a + b,
                si ? `දෙවන ප්‍රත්‍යක්ෂය: සමාන රාශිවලට සමාන රාශි එකතු කළ විට ලැබෙන ඓක්‍යයන් සමාන වේ.` : `Axiom 2: If equals are added to equals, the wholes are equal.`,
                si ? `AC = AB + BC = ${a} + ${b} = ${a + b} cm` : `AC = AB + BC = ${a} + ${b} = ${a + b} cm`
            ));
        } else {
            qs.push(numQ(
                si ? `∠P = ∠Q = ${c}° වේ. දෙපසටම ${b}° බැගින් එකතු කළහොත් ලැබෙන නව කෝණයේ අගය කීයද?` : `∠P = ∠Q = ${c}°. If ${b}° is added to both angles, what is the new angle measure?`,
                c + b,
                si ? `${c}° + ${b}° ගණනය කරන්න.` : `Calculate ${c}° + ${b}°.`,
                si ? `${c}° + ${b}° = ${c + b}°` : `${c}° + ${b}° = ${c + b}°`
            ));
        }
    }
    return qs;
};

G9_QUIZZES['7.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 10; i++) {
        const total = ri(50, 120), part = ri(15, 40);
        qs.push(numQ(
            si ? `∠AOC = ∠BOD = ${total}° වේ. පොදු කෝණය ∠BOC = ${part}° දෙකෙන්ම අඩු කළ විට ∠AOB හි අගය කීයද?` : `∠AOC = ∠BOD = ${total}°. If the common angle ∠BOC = ${part}° is subtracted from both, find ∠AOB.`,
            total - part,
            si ? `තෙවන ප්‍රත්‍යක්ෂය: සමාන රාශිවලින් සමාන රාශි අඩු කළ විට ඉතිරි සමාන වේ.` : `Axiom 3: If equals are subtracted from equals, remainders are equal.`,
            si ? `∠AOB = ${total}° - ${part}° = ${total - part}°` : `∠AOB = ${total}° - ${part}° = ${total - part}°`
        ));
    }
    return qs;
};

G9_QUIZZES['7.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const x = ri(15, 50), k = ri(2, 4);
        qs.push(numQ(
            si ? `∠A = ∠B = ${x}° වේ. දෙකම ${k} න් ගුණ කළහොත් ලැබෙන අගය කීයද? (4 වන ප්‍රත්‍යක්ෂය)` : `∠A = ∠B = ${x}°. If both are multiplied by ${k}, what is the result? (Axiom 4)`,
            x * k,
            si ? `${x} × ${k}` : `${x} × ${k}`,
            si ? `${k}∠A = ${k} × ${x}° = ${x * k}°` : `${k}∠A = ${k} × ${x}° = ${x * k}°`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const half = ri(15, 45), full = half * 2;
        qs.push(numQ(
            si ? `AB = PQ = ${full} cm වේ. දෙකම 2 න් බෙදූ විට (පස්වන ප්‍රත්‍යක්ෂය) ලැබෙන අර්ධ දිග cm කීයද?` : `AB = PQ = ${full} cm. Using Axiom 5 (halving equals), what is half of AB in cm?`,
            half,
            si ? `${full} ÷ 2` : `${full} ÷ 2`,
            si ? `½ AB = ${full} / 2 = ${half} cm` : `½ AB = ${full} / 2 = ${half} cm`
        ));
    }
    return qs;
};

// --- L08: Angles on Straight & Parallel Lines ---
G9_QUIZZES['8.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const a = ri(35, 140), x = 180 - a;
        qs.push(numQ(
            si ? `සරල රේඛාවක් මත බද්ධ කෝණ දෙකක් ${a}° සහ x° නම්, x හි අගය සොයන්න.` : `Two adjacent angles on a straight line are ${a}° and x°. Find x.`,
            x,
            si ? `සරල රේඛාවක් මත බද්ධ කෝණවල ඓක්‍යය 180° කි.` : `Adjacent angles on a straight line sum to 180°.`,
            si ? `x = 180° - ${a}° = ${x}°` : `x = 180° - ${a}° = ${x}°`,
            svgStraightLine(`${a}°`, 'x°')
        ));
    }
    for (let i = 0; i < 4; i++) {
        const x = ri(20, 45), k = ri(2, 3), m = 180 - (k + 1) * x;
        // (k)x + x + m? Better: 2x and 3x -> 5x = 180 -> x = 36
        const c1 = ri(1, 3), c2 = ri(2, 4);
        const xv = pick([15, 20, 30, 36, 45]);
        const rem = 180 - (c1 + c2) * xv;
        if (rem >= 0) {
            qs.push(numQ(
                si ? `සරල රේඛාවක් මත බද්ධ කෝණ ${c1}x°, ${c2}x° සහ ${rem}° වේ. x හි අගය සොයන්න.` : `Angles on a straight line are ${c1}x°, ${c2}x°, and ${rem}°. Find x.`,
                xv,
                si ? `සියලුම කෝණවල එකතුව 180° ට සමාන කරන්න.` : `Equate the sum of angles to 180°.`,
                si ? `${c1 + c2}x + ${rem} = 180 ⇒ ${c1 + c2}x = ${180 - rem} ⇒ x = ${xv}` : `${c1 + c2}x + ${rem} = 180 ⇒ x = ${xv}`
            ));
        } else {
            const a = ri(40, 120), ans = 180 - a;
            qs.push(numQ(
                si ? `රූපයේ x හි අගය සොයන්න.` : `Find the value of x in the figure.`,
                ans,
                si ? `180° - ${a}°` : `180° - ${a}°`,
                si ? `x = 180° - ${a}° = ${ans}°` : `x = 180° - ${a}° = ${ans}°`,
                svgStraightLine(`${a}°`, 'x°')
            ));
        }
    }
    return qs;
};

G9_QUIZZES['8.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 6; i++) {
        const a = ri(30, 145);
        qs.push(numQ(
            si ? `සරල රේඛා දෙකක් ඡේදනය වීමෙන් සෑදෙන ප්‍රතිමුඛ කෝණ යුගලයක එක් කෝණයක් ${a}° නම්, x හි අගය කීයද?` : `Two straight lines intersect. If one angle is ${a}°, find the vertically opposite angle x.`,
            a,
            si ? `ප්‍රතිමුඛ කෝණ සමාන වේ.` : `Vertically opposite angles are equal.`,
            si ? `ප්‍රතිමුඛ කෝණ සමාන බැවින් x = ${a}°` : `Vertically opposite angles are equal, so x = ${a}°`,
            svgVertOpp(`${a}°`, 'x°')
        ));
    }
    for (let i = 0; i < 4; i++) {
        const k = ri(2, 4), x = ri(15, 35), deg = k * x;
        qs.push(numQ(
            si ? `ප්‍රතිමුඛ කෝණ දෙකක් ${k}x° සහ ${deg}° වේ. x හි අගය සොයන්න.` : `Vertically opposite angles are ${k}x° and ${deg}°. Find x.`,
            x,
            si ? `${k}x = ${deg}` : `${k}x = ${deg}`,
            si ? `${k}x = ${deg} ⇒ x = ${x}` : `${k}x = ${deg} ⇒ x = ${x}`,
            svgVertOpp(`${k}x°`, `${deg}°`)
        ));
    }
    return qs;
};

G9_QUIZZES['8.3'] = (lang) => {
    const si = lang === 'si', qs = [];
    const types = [
        { k: 'corr', si: 'අනුරූප කෝණ (Corresponding angles)', en: 'Corresponding angles' },
        { k: 'alt', si: 'ඒකාන්තර කෝණ (Alternate angles)', en: 'Alternate angles' },
        { k: 'allied', si: 'මිත්‍ර කෝණ (Allied / Co-interior angles)', en: 'Allied (Co-interior) angles' }
    ];
    for (let i = 0; i < 10; i++) {
        const t = types[i % 3];
        const wrongs = types.filter(x => x.k !== t.k).map(x => si ? x.si : x.en);
        wrongs.push(si ? 'ප්‍රතිමුඛ කෝණ (Vertically opposite)' : 'Vertically opposite angles');
        qs.push(makeMCQ(
            si ? `රූපයේ සලකුණු කර ඇති a සහ b කෝණ යුගලය කුමන වර්ගයට අයත්ද?` : `What type of angle pair are a and b shown in the diagram?`,
            si ? t.si : t.en,
            wrongs,
            si ? `F හැඩය = අනුරූප, Z හැඩය = ඒකාන්තර, C/U හැඩය = මිත්‍ර කෝණ.` : `F-shape = Corresponding, Z-shape = Alternate, C-shape = Allied.`,
            si ? `මෙම කෝණ යුගලය ${t.si} වේ.` : `This pair represents ${t.en}.`,
            svgParallel('a', 'b', t.k)
        ));
    }
    return qs;
};

G9_QUIZZES['8.4'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 4; i++) {
        const a = ri(45, 130);
        qs.push(numQ(
            si ? `සමාන්තර රේඛා දෙකක් ඡේදනය වන රූපයේ x හි අගය සොයන්න.` : `Find x in the parallel lines diagram.`,
            a,
            si ? `අනුරූප කෝණ සමාන වේ.` : `Corresponding angles are equal.`,
            si ? `අනුරූප කෝණ සමාන බැවින් x = ${a}°` : `By corresponding angles, x = ${a}°`,
            svgParallel(`${a}°`, 'x°', 'corr')
        ));
    }
    for (let i = 0; i < 3; i++) {
        const a = ri(40, 125);
        qs.push(numQ(
            si ? `සමාන්තර රේඛා දෙකක් ඡේදකයකින් කැපෙන විට සෑදෙන ඒකාන්තර කෝණ භාවිතයෙන් x සොයන්න.` : `Using alternate angles on parallel lines, find x.`,
            a,
            si ? `ඒකාන්තර කෝණ සමාන වේ.` : `Alternate angles are equal.`,
            si ? `ඒකාන්තර කෝණ සමාන බැවින් x = ${a}°` : `By alternate angles, x = ${a}°`,
            svgParallel(`${a}°`, 'x°', 'alt')
        ));
    }
    for (let i = 0; i < 3; i++) {
        const a = ri(55, 130), x = 180 - a;
        qs.push(numQ(
            si ? `සමාන්තර රේඛා දෙකක් ඇසුරින් මිත්‍ර කෝණ භාවිතයෙන් x හි අගය සොයන්න.` : `Using allied (co-interior) angles on parallel lines, find x.`,
            x,
            si ? `මිත්‍ර කෝණ දෙකක ඓක්‍යය 180° වේ.` : `Allied (co-interior) angles add up to 180°.`,
            si ? `x + ${a}° = 180° ⇒ x = ${x}°` : `x + ${a}° = 180° ⇒ x = ${x}°`,
            svgParallel(`${a}°`, 'x°', 'allied')
        ));
    }
    return qs;
};

// --- L09: Liquid Measurements ---
G9_QUIZZES['9.1'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const l = ri(10, 25), w = ri(5, 12), h = ri(4, 10);
        const vol = l * w * h;
        qs.push(numQ(
            si ? `දිග ${l} cm, පළල ${w} cm හා උස ${h} cm වන ඝනකාභාකාර භාජනයක ධාරිතාව මිලිලීටර් (ml) වලින් කීයද?` : `Find the capacity in ml of a cuboid container of length ${l} cm, width ${w} cm, and height ${h} cm.`,
            vol,
            si ? `1 cm³ = 1 ml බැවින් පරිමාව l × w × h සොයන්න.` : `1 cm³ = 1 ml, so find volume l × w × h.`,
            si ? `පරිමාව = ${l} × ${w} × ${h} = ${vol} cm³ = ${vol} ml` : `Volume = ${l} × ${w} × ${h} = ${vol} cm³ = ${vol} ml`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const l = pick([10, 20, 25]), w = pick([10, 20]), h = ri(4, 15);
        const ml = l * w * h;
        qs.push(numQ(
            si ? `පතුලේ දිග ${l} cm හා පළල ${w} cm වන භාජනයකට ජලය ${ml} ml දැමූ විට ජල මට්ටමේ උස cm කීයද?` : `Water of ${ml} ml is poured into a tank of base ${l} cm × ${w} cm. Find the height of the water in cm.`,
            h,
            si ? `උස = පරිමාව / (දිග × පළල)` : `Height = Volume / (length × width)`,
            si ? `උස = ${ml} / (${l} × ${w}) = ${h} cm` : `Height = ${ml} / (${l} × ${w}) = ${h} cm`
        ));
    }
    return qs;
};

G9_QUIZZES['9.2'] = (lang) => {
    const si = lang === 'si', qs = [];
    for (let i = 0; i < 5; i++) {
        const l = ri(2, 5), w = ri(1, 3), h = ri(1, 3);
        const lit = l * w * h * 1000;
        qs.push(numQ(
            si ? `දිග ${l} m, පළල ${w} m හා උස ${h} m වන ජල ටැංකියක ධාරිතාව ලීටර් කීයද?` : `Find the capacity in litres of a water tank measuring ${l} m × ${w} m × ${h} m.`,
            lit,
            si ? `1 m³ = 1000 ලීටර් වේ.` : `1 m³ = 1000 litres.`,
            si ? `පරිමාව = ${l * w * h} m³ = ${lit} l` : `Volume = ${l * w * h} m³ = ${lit} l`
        ));
    }
    for (let i = 0; i < 5; i++) {
        const cap = ri(2, 8) * 1000, rate = pick([20, 25, 40, 50]);
        const mins = cap / rate;
        qs.push(numQ(
            si ? `ධාරිතාව ලීටර් ${cap} ක් වන හිස් ටැංකියකට මිනිත්තුවකට ලීටර් ${rate} බැගින් ජලය ගලා එයි නම්, ටැංකිය පිරීමට මිනිත්තු කීයක් ගතවේද?` : `An empty ${cap}-litre tank is filled at ${rate} litres per minute. How many minutes will it take to fill?`,
            mins,
            si ? `කාලය = මුළු ධාරිතාව / මිනිත්තුවකට ගලා එන ප්‍රමාණය` : `Time = Total capacity / flow rate per minute`,
            si ? `කාලය = ${cap} ÷ ${rate} = මිනිත්තු ${mins}` : `Time = ${cap} ÷ ${rate} = ${mins} minutes`
        ));
    }
    return qs;
};

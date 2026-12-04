/* =====================================================================
   10 ශ්‍රේණිය — 2 වන වාරය (පාඩම් 13 – 23)
   ගොනු නාමය: g10-term2-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== L13: වීජීය භාග (Algebraic Fractions) ====================
G10_QUIZZES.L13 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? '1. අසමාන ඒකපද හර සහිත වීජීය භාග' : '1. Algebraic Fractions with Monomial Denominators',
            sub: si ? 'අභ්‍යාස 13.1 (ප්‍රශ්න 10)' : 'Ex 13.1 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const a = randInt(1, 4), b = randInt(1, 5), k = pick([2, 3, 4]);
                    const num = k * a + b;
                    const [sn, sd] = simpFrac(num, k);
                    const ans = sd === 1 ? `${sn}/x` : `${sn}/${sd}x`;
                    const opts = makeDistinctOpts(ans, [`${a + b}/${k + 1}x`, `${a + b}/${k}x`, `${num}/${k}x²`, `${num + 1}/${k}x`], m => `${sn + m}/${sd}x`);
                    qs.push(buildMcqQ(
                        si ? 'අභ්‍යාසය 13.1' : 'Exercise 13.1',
                        si ? `සුළු කරන්න: ${a}/x + ${b}/${k}x` : `Simplify: ${a}/x + ${b}/${k}x`,
                        opts, ans,
                        si ? `පොදු හරය ${k}x ලෙස ගෙන ලව එකතු කරන්න.` : `Use common denominator ${k}x and add numerators.`,
                        si ? `${k * a}/${k}x + ${b}/${k}x = ${num}/${k}x = <b>${ans}</b>` : `<b>${ans}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const p = randInt(3, 6), q = randInt(1, 3);
                    const num = 3 * p - 2 * q;
                    const [sn, sd] = simpFrac(num, 6);
                    const ans = sd === 1 ? `${sn}/a` : `${sn}/${sd}a`;
                    const opts = makeDistinctOpts(ans, [`${p + q}/5a`, `${3 * p + 2 * q}/6a`, `${num}/12a`, `${sn + 1}/${sd}a`], m => `${sn + m + 1}/${sd}a`);
                    qs.push(buildMcqQ(
                        si ? 'අභ්‍යාසය 13.1' : 'Exercise 13.1',
                        si ? `සුළු කරන්න: ${p}/2a − ${q}/3a` : `Simplify: ${p}/2a − ${q}/3a`,
                        opts, ans,
                        si ? `2a සහ 3a හි කු.පො.ගු. 6a වේ.` : `LCM of 2a and 3a is 6a.`,
                        si ? `(${3 * p} − ${2 * q})/6a = ${num}/6a = <b>${ans}</b>` : `<b>${ans}</b>`
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. ද්විපද හා වර්ගජ හර සහිත වීජීය භාග' : '2. Binomial & Quadratic Denominators',
            sub: si ? 'අභ්‍යාස 13.2 (ප්‍රශ්න 10)' : 'Ex 13.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const a = randInt(1, 4), b = randInt(a + 1, a + 4);
                    const sumC = a + b;
                    const ans = `(2p + ${sumC}) / [(p + ${a})(p + ${b})]`;
                    qs.push(buildMcqQ(
                        si ? 'අභ්‍යාසය 13.2' : 'Exercise 13.2',
                        si ? `සුළු කරන්න: 1/(p + ${a}) + 1/(p + ${b})` : `Simplify: 1/(p + ${a}) + 1/(p + ${b})`,
                        [ans, `2 / [(p + ${a})(p + ${b})]`, `2 / (2p + ${sumC})`, `(2p + ${b - a}) / [(p + ${a})(p + ${b})]`],
                        ans,
                        si ? `පොදු හරය (p + ${a})(p + ${b}) වේ.` : `Common denominator is (p + ${a})(p + ${b}).`,
                        si ? `[(p + ${b}) + (p + ${a})] / [(p + ${a})(p + ${b})] = <b>${ans}</b>` : `<b>${ans}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const a = randInt(2, 4), b = randInt(3, 6);
                    const mid = b - a, prod = a * b;
                    const midStr = mid === 0 ? '' : (mid > 0 ? ` − ${mid}x` : ` + ${Math.abs(mid)}x`);
                    const quad = `x²${midStr} − ${prod}`;
                    const numExpr = b === 1 ? `x` : (b > 1 ? `x − ${b - 1}` : `x + ${1 - b}`);
                    const ans = `(${numExpr}) / [(x + ${a})(x − ${b})]`;
                    qs.push(buildMcqQ(
                        si ? 'අභ්‍යාසය 13.2' : 'Exercise 13.2',
                        si ? `සුළු කරන්න: 1/(x + ${a}) + 1/(${quad})` : `Simplify: 1/(x + ${a}) + 1/(${quad})`,
                        [ans, `(x + ${b + 1}) / [(x + ${a})(x − ${b})]`, `2 / [(x + ${a})(x − ${b})]`, `(x − ${b - 1}) / (x + ${a})`],
                        ans,
                        si ? `${quad} = (x + ${a})(x − ${b}) ලෙස සාධක වෙන් කරන්න.` : `Factorize ${quad} = (x + ${a})(x − ${b}).`,
                        si ? `[(x − ${b}) + 1] / [(x + ${a})(x − ${b})] = <b>${ans}</b>` : `<b>${ans}</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L14: ප්‍රතිශත (Percentages) ====================
G10_QUIZZES.L14 = function(lang) {
    const si = lang === 'si';
    const incomePool = [650000, 750000, 800000, 900000, 950000, 1100000, 1200000, 1350000, 1450000, 1600000, 1700000, 1850000, 1950000];
    return [
        {
            title: si ? '1. වරිපනම්, තීරු, ආදායම් හා වැට් (VAT) බදු' : '1. Rates, Customs Duty, Income Tax & VAT',
            sub: si ? 'අභ්‍යාස 14.1 (ප්‍රශ්න 10)' : 'Ex 14.1 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 3; i++) {
                    const val = pick([40000, 60000, 80000, 100000, 120000]);
                    const rate = pick([6, 8, 10, 12]);
                    const qtr = (val * rate) / 100 / 4;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 14.1' : 'Exercise 14.1',
                        si ? `වාර්ෂික තක්සේරු වටිනාකම රු. ${val.toLocaleString()} ක් වන නිවසකට වාර්ෂිකව ${rate}% ක වරිපනම් බද්දක් අය කෙරේ. කාර්තුවකට ගෙවිය යුතු වරිපනම් බද්ද රු. කීයද?` : `A house with annual value Rs. ${val.toLocaleString()} pays ${rate}% annual rates. Find the quarterly payment (Rs.).`,
                        qtr, 'Rs.',
                        si ? `වාර්ෂික බද්ද = ${val} × (${rate}/100), කාර්තුවකට ÷ 4.` : `Annual rates = ${val} × (${rate}/100), divide by 4 for quarterly.`,
                        si ? `වාර්ෂික බද්ද = රු. ${qtr * 4}<br>කාර්තුවකට = <b>රු. ${qtr}</b>` : `Quarterly = <b>Rs. ${qtr}</b>`
                    ));
                }
                for (let i = 0; i < 2; i++) {
                    const val = pick([20000, 35000, 50000, 80000]);
                    const duty = pick([15, 20, 25]);
                    const total = val + (val * duty) / 100;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 14.1' : 'Exercise 14.1',
                        si ? `ආනයනික භාණ්ඩයක වටිනාකම රු. ${val.toLocaleString()} කි. ඊට ${duty}% ක තීරු බද්දක් අය කළ විට භාණ්ඩයේ මුළු වටිනාකම රු. කීයද?` : `An imported item worth Rs. ${val.toLocaleString()} has a ${duty}% customs duty. Find the total value after duty (Rs.).`,
                        total, 'Rs.',
                        si ? `තීරු බද්ද = ${val} × (${duty}/100). මුළු වටිනාකමට එකතු කරන්න.` : `Duty = ${val} × (${duty}/100). Add to value.`,
                        si ? `බද්ද = රු. ${(val * duty) / 100}<br>මුළු වටිනාකම = <b>රු. ${total}</b>` : `Total = <b>Rs. ${total}</b>`
                    ));
                }
                const pickedIncomes = pickDistinct(incomePool, 3);
                for (const inc of pickedIncomes) {
                    let tax = 0;
                    if (inc > 500000) tax += Math.min(500000, inc - 500000) * 0.04;
                    if (inc > 1000000) tax += Math.min(500000, inc - 1000000) * 0.08;
                    if (inc > 1500000) tax += Math.min(500000, inc - 1500000) * 0.12;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 14.1' : 'Exercise 14.1',
                        si ? `පළමු රු. 500,000 නිදහස්, ඊළඟ රු. 500,000 ට 4%, ඊළඟ රු. 500,000 ට 8%, ඊළඟ රු. 500,000 ට 12% බැගින් ආදායම් බදු අය කෙරේ. වාර්ෂික ආදායම රු. ${inc.toLocaleString()} ක් නම් ගෙවිය යුතු ආදායම් බද්ද රු. කීයද?` : `Income tax slabs: first Rs. 500,000 free, next 500,000 at 4%, next 500,000 at 8%, next 500,000 at 12%. Find the tax on Rs. ${inc.toLocaleString()}.`,
                        tax, 'Rs.',
                        si ? `එක් එක් කොටස සඳහා බද්ද වෙන වෙනම ගණනය කර එකතු කරන්න.` : `Calculate tax per Rs. 500,000 slab and sum.`,
                        si ? `මුළු ආදායම් බද්ද = <b>රු. ${tax.toLocaleString()}</b>` : `Total tax = <b>Rs. ${tax.toLocaleString()}</b>`
                    ));
                }
                for (let i = 0; i < 2; i++) {
                    const bill = pick([4000, 6000, 8000, 12000, 15000]);
                    const vat = pick([10, 15, 18]);
                    const total = bill + (bill * vat) / 100;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 14.1' : 'Exercise 14.1',
                        si ? `රු. ${bill.toLocaleString()} ක බිල්පතකට ${vat}% ක වැට් (VAT) බද්දක් එකතු කළ විට ගෙවිය යුතු මුළු මුදල රු. කීයද?` : `Find the total bill (Rs.) when ${vat}% VAT is added to Rs. ${bill.toLocaleString()}.`,
                        total, 'Rs.',
                        si ? `VAT = ${bill} × (${vat}/100).` : `VAT = ${bill} × (${vat}/100).`,
                        si ? `VAT = රු. ${(bill * vat) / 100}<br>මුළු මුදල = <b>රු. ${total}</b>` : `Total = <b>Rs. ${total}</b>`
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. සුළු පොලිය (Simple Interest)' : '2. Simple Interest',
            sub: si ? 'අභ්‍යාස 14.2 (ප්‍රශ්න 10)' : 'Ex 14.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 4; i++) {
                    const P = pick([10000, 15000, 20000, 25000, 30000]), R = pick([8, 10, 12]), T = randInt(2, 4);
                    const I = (P * R * T) / 100;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 14.2' : 'Exercise 14.2',
                        si ? `වාර්ෂික ${R}% සුළු පොලී අනුපාතිකයක් යටතේ රු. ${P.toLocaleString()} ක් වසර ${T} කට තැන්පත් කළ විට ලැබෙන මුළු පොලිය රු. කීයද?` : `Find the simple interest on Rs. ${P.toLocaleString()} at ${R}% p.a. for ${T} years.`,
                        I, 'Rs.',
                        si ? `I = (P × R × T) / 100 සූත්‍රය භාවිතා කරන්න.` : `Use I = (P × R × T) / 100.`,
                        si ? `I = (${P} × ${R} × ${T}) / 100 = <b>රු. ${I}</b>` : `I = <b>Rs. ${I}</b>`
                    ));
                }
                for (let i = 0; i < 3; i++) {
                    const P = pick([12000, 20000, 30000, 40000]), R = pick([10, 12]), T = randInt(2, 3);
                    const I = (P * R * T) / 100;
                    const A = P + I;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 14.2' : 'Exercise 14.2',
                        si ? `වාර්ෂික ${R}% සුළු පොලියට රු. ${P.toLocaleString()} ක් ණයට ගෙන වසර ${T} කින් ණය පියවීමට ගෙවිය යුතු මුළු මුදල රු. කීයද?` : `Find the total amount to repay a loan of Rs. ${P.toLocaleString()} at ${R}% p.a. simple interest after ${T} years.`,
                        A, 'Rs.',
                        si ? `මුළු මුදල = මුල් මුදල + පොලිය.` : `Total amount = Principal + Interest.`,
                        si ? `පොලිය = රු. ${I}<br>මුළු මුදල = ${P} + ${I} = <b>රු. ${A}</b>` : `Total = <b>Rs. ${A}</b>`
                    ));
                }
                for (let i = 0; i < 3; i++) {
                    const P = pick([10000, 15000, 20000]), R = pick([6, 8, 10, 12]), T = randInt(2, 5);
                    const I = (P * R * T) / 100;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 14.2' : 'Exercise 14.2',
                        si ? `රු. ${P.toLocaleString()} ක මුදලක් වසර ${T} කට තැන්පත් කළ විට රු. ${I.toLocaleString()} ක සුළු පොලියක් ලැබුණි. වාර්ෂික පොලී අනුපාතිකය % කීයද?` : `Rs. ${P.toLocaleString()} earns Rs. ${I.toLocaleString()} simple interest in ${T} years. Find the annual rate (%).`,
                        R, '%',
                        si ? `R = (100 × I) / (P × T).` : `R = (100 × I) / (P × T).`,
                        si ? `R = (100 × ${I}) / (${P} × ${T}) = <b>${R}%</b>` : `R = <b>${R}%</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L15: සමීකරණ (3 Exercises: 15.1, 15.2, 15.3) ====================
G10_QUIZZES.L15 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 15.1 — හරයේ අඥාතය ඇති සමීකරණ' : 'Exercise 15.1 — Equations with Unknown in Denominator',
            sub: si ? 'අභ්‍යාසය 15.1 (ප්‍රශ්න 10)' : 'Ex 15.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const a = randInt(2, 6), b = randInt(1, 5), d = pick([2, 3, 4, 5]), x = (a + b) * d;
                return buildNumQ(si ? 'අභ්‍යාසය 15.1' : 'Exercise 15.1',
                    si ? `විසඳන්න: ${a}/x + ${b}/x = 1/${d}. x හි අගය කීයද?` : `Solve: ${a}/x + ${b}/x = 1/${d}. Find x.`,
                    x, '', si ? `${a + b}/x = 1/${d} ලෙස සුළු කරන්න.` : `Combine to ${a + b}/x = 1/${d}.`,
                    si ? `x = <b>${x}</b>` : `x = <b>${x}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 15.2 — සමගාමී සමීකරණ' : 'Exercise 15.2 — Simultaneous Equations',
            sub: si ? 'අභ්‍යාසය 15.2 (ප්‍රශ්න 10)' : 'Ex 15.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const x = randInt(2, 8), y = randInt(1, 7);
                const c1 = 2 * x + 3 * y, c2 = 3 * x + 2 * y;
                return buildNumQ(si ? 'අභ්‍යාසය 15.2' : 'Exercise 15.2',
                    si ? `විසඳා x සොයන්න: 2x + 3y = ${c1}, 3x + 2y = ${c2}` : `Solve for x: 2x + 3y = ${c1}, 3x + 2y = ${c2}`,
                    x, '', si ? `සමීකරණ ගුණ කර y ඉවත් කරන්න.` : `Multiply equations to eliminate y.`,
                    si ? `x = <b>${x}</b>` : `x = <b>${x}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 15.3 — වර්ගජ සමීකරණ' : 'Exercise 15.3 — Quadratic Equations',
            sub: si ? 'අභ්‍යාසය 15.3 (ප්‍රශ්න 10)' : 'Ex 15.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const r1 = randInt(1, 5), r2 = randInt(r1 + 1, 9);
                const ans = si ? `x = ${r1} හෝ x = ${r2}` : `x = ${r1} or x = ${r2}`;
                return buildMcqQ(si ? 'අභ්‍යාසය 15.3' : 'Exercise 15.3',
                    si ? `විසඳන්න: x² − ${r1 + r2}x + ${r1 * r2} = 0` : `Solve: x² − ${r1 + r2}x + ${r1 * r2} = 0`,
                    [ans, si ? `x = -${r1} හෝ x = -${r2}` : `x = -${r1} or x = -${r2}`, si ? `x = ${r1} හෝ x = -${r2}` : `x = ${r1} or x = -${r2}`, si ? `x = -${r1} හෝ x = ${r2}` : `x = -${r1} or x = ${r2}`],
                    ans, si ? `(x − ${r1})(x − ${r2}) = 0 ලෙස සාධක වෙන් කරන්න.` : `Factorize as (x − ${r1})(x − ${r2}) = 0.`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        }
    ];
};

// ==================== L16: සමාන්තරාස්‍ර I (Parallelograms I) ====================
G10_QUIZZES.L16 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? '1. සමාන්තරාස්‍රයක සම්මුඛ පාද හා කෝණ' : '1. Opposite Sides & Angles',
            sub: si ? 'අභ්‍යාස 16.1 (ප්‍රශ්න 10)' : 'Ex 16.1 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const A = randInt(50, 82), B = 180 - A;
                    const svg = ggParallelogramSvg(A, { lblA: `${A}°`, lblB: '?' });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 16.1' : 'Exercise 16.1',
                        si ? `ABCD සමාන්තරාස්‍රයේ Â = ${A}° නම්, B̂ හි අගය අංශක කීයද?` : `In parallelogram ABCD, if ∠A = ${A}°, find ∠B.`,
                        B, '°',
                        si ? `මිත්‍ර කෝණ ඓක්‍යය = 180° (AD // BC නිසා Â + B̂ = 180°).` : `Co-interior angles sum to 180°.`,
                        si ? `B̂ = 180° − ${A}° = <b>${B}°</b>` : `∠B = <b>${B}°</b>`,
                        svg
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const x = randInt(3, 9), k = randInt(2, 7);
                    const rhs = 2 * x + k;
                    const svg = ggParallelogramSvg(65, { labels: ['P', 'Q', 'R', 'S'] });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 16.1' : 'Exercise 16.1',
                        si ? `PQRS සමාන්තරාස්‍රයේ PQ = (2x + ${k}) cm සහ සම්මුඛ පාදය RS = ${rhs} cm නම්, x හි අගය කීයද?` : `In parallelogram PQRS, PQ = (2x + ${k}) cm and opposite side RS = ${rhs} cm. Find x.`,
                        x, '',
                        si ? `සමාන්තරාස්‍රයක සම්මුඛ පාද සමාන වේ (PQ = RS).` : `Opposite sides of a parallelogram are equal (PQ = RS).`,
                        si ? `2x + ${k} = ${rhs} ⇒ 2x = ${2 * x} ⇒ x = <b>${x}</b>` : `x = <b>${x}</b>`,
                        svg
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. සමාන්තරාස්‍රයක විකර්ණ හා වර්ගඵලය' : '2. Diagonals & Area of Parallelograms',
            sub: si ? 'අභ්‍යාස 16.2 (ප්‍රශ්න 10)' : 'Ex 16.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const ao = randInt(4, 15);
                    const ac = 2 * ao;
                    const svg = ggParallelogramSvg(65, { diagonals: true });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 16.2' : 'Exercise 16.2',
                        si ? `ABCD සමාන්තරාස්‍රයේ AC හා BD විකර්ණ O හිදී ඡේදනය වේ. AO = ${ao} cm නම්, AC විකර්ණයේ මුළු දිග cm කීයද?` : `Diagonals AC and BD of parallelogram ABCD intersect at O. If AO = ${ao} cm, find AC.`,
                        ac, 'cm',
                        si ? `සමාන්තරාස්‍රයක විකර්ණ එකිනෙක සමච්ඡේදනය වේ (AO = OC).` : `Diagonals bisect each other (AO = OC).`,
                        si ? `AC = 2 × ${ao} = <b>${ac} cm</b>` : `AC = <b>${ac} cm</b>`,
                        svg
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const tri = randInt(12, 40);
                    const area = 2 * tri;
                    const svg = ggParallelogramSvg(65, { diagonals: true, shadeABD: true });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 16.2' : 'Exercise 16.2',
                        si ? `ABCD සමාන්තරාස්‍රයේ △ABD හි වර්ගඵලය ${tri} cm² නම්, ABCD සමාන්තරාස්‍රයේ මුළු වර්ගඵලය cm² කීයද?` : `If the area of △ABD in parallelogram ABCD is ${tri} cm², find the area of ABCD.`,
                        area, 'cm²',
                        si ? `සමාන්තරාස්‍රයක විකර්ණයකින් එහි වර්ගඵලය සමච්ඡේදනය වේ.` : `A diagonal bisects the area of a parallelogram.`,
                        si ? `වර්ගඵලය = 2 × ${tri} = <b>${area} cm²</b>` : `Area = <b>${area} cm²</b>`,
                        svg
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L17: සමාන්තරාස්‍ර II (Parallelograms II) ====================
G10_QUIZZES.L17 = function(lang) {
    const si = lang === 'si';
    const quads = ['ABCD', 'PQRS', 'KLMN', 'XYZW'];
    return [
        {
            title: si ? '1. සමාන්තරාස්‍රයක් වීමේ අවශ්‍යතා 4' : '1. Conditions for a Parallelogram',
            sub: si ? 'අභ්‍යාස 17.1 (ප්‍රශ්න 10)' : 'Ex 17.1 (10 Questions)',
            build: () => {
                const qs = [];
                const condBank = [
                    {
                        qSi: (q) => `${q} චතුරස්‍රය සමාන්තරාස්‍රයක් වීමට ප්‍රමාණවත් නොවන ප්‍රකාශය කුමක්ද?`,
                        qEn: (q) => `Which condition is NOT sufficient to prove quadrilateral ${q} is a parallelogram?`,
                        optsSi: ['විකර්ණ දිගින් සමාන වීම', 'සම්මුඛ පාද යුගල දෙකම සමාන වීම', 'සම්මුඛ කෝණ යුගල දෙකම සමාන වීම', 'විකර්ණ එකිනෙක සමච්ඡේදනය වීම'],
                        optsEn: ['Diagonals are equal in length', 'Both pairs of opposite sides are equal', 'Both pairs of opposite angles are equal', 'Diagonals bisect each other'],
                        hSi: 'සමද්විපාද ත්‍රැපීසියමක ද විකර්ණ සමාන විය හැක.',
                        hEn: 'An isosceles trapezium also has equal diagonals.'
                    },
                    {
                        qSi: (q) => `${q} චතුරස්‍රයේ ${q[0]}${q[1]} = ${q[3]}${q[2]} සහ ${q[0]}${q[1]} // ${q[3]}${q[2]} නම් එය සමාන්තරාස්‍රයක් වන්නේ කුමන අවශ්‍යතාව නිසාද?`,
                        qEn: (q) => `Why is ${q} a parallelogram if ${q[0]}${q[1]} = ${q[3]}${q[2]} and ${q[0]}${q[1]} // ${q[3]}${q[2]}?`,
                        optsSi: ['එක් සම්මුඛ පාද යුගලයක් සමාන හා සමාන්තර වීම', 'විකර්ණ ලම්බ වීම', 'සියලු පාද සමාන වීම', 'අංශක 90 කෝණ ඇති වීම'],
                        optsEn: ['One pair of opposite sides is equal and parallel', 'Diagonals are perpendicular', 'All sides are equal', 'Contains 90° angles'],
                        hSi: 'එක් සම්මුඛ පාද යුගලයක් සමාන හා සමාන්තර නම් එය සමාන්තරාස්‍රයකි.',
                        hEn: 'One pair of opposite sides equal and parallel proves a parallelogram.'
                    },
                    {
                        qSi: (q) => `${q} චතුරස්‍රයේ විකර්ණ ${q[0]}${q[2]} හා ${q[1]}${q[3]} එකිනෙක සමච්ඡේදනය වේ නම් එය කුමන රූපයක්ද?`,
                        qEn: (q) => `If diagonals ${q[0]}${q[2]} and ${q[1]}${q[3]} of ${q} bisect each other, what is ${q}?`,
                        optsSi: ['සමාන්තරාස්‍රයකි', 'ත්‍රැපීසියමකි', 'සරුංගලයකි (Kite)', 'පංචාස්‍රයකි'],
                        optsEn: ['A parallelogram', 'A trapezium', 'A kite', 'A pentagon'],
                        hSi: 'විකර්ණ සමච්ඡේදනය වන චතුරස්‍රය සමාන්තරාස්‍රයකි.',
                        hEn: 'Diagonals bisecting each other is a sufficient condition for a parallelogram.'
                    }
                ];
                for (let i = 0; i < 6; i++) {
                    const item = condBank[i % condBank.length];
                    const qName = pick(quads);
                    const opts = si ? item.optsSi : item.optsEn;
                    qs.push(buildMcqQ(
                        si ? 'අභ්‍යාසය 17.1' : 'Exercise 17.1',
                        si ? item.qSi(qName) : item.qEn(qName),
                        opts, opts[0],
                        si ? item.hSi : item.hEn,
                        si ? `නිවැරදි පිළිතුර: <b>${opts[0]}</b>` : `Answer: <b>${opts[0]}</b>`
                    ));
                }
                for (let i = 0; i < 4; i++) {
                    const x = randInt(4, 11), c = pick([2, 3, 4]);
                    const qName = pick(quads);
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 17.1' : 'Exercise 17.1',
                        si ? `${qName} චතුරස්‍රයේ ${qName[0]}${qName[1]} // ${qName[3]}${qName[2]} වන අතර ${qName[0]}${qName[1]} = ${c * x} cm සහ ${qName[3]}${qName[2]} = ${c}x cm නම්, එය සමාන්තරාස්‍රයක් වීමට x හි අගය කීයද?` : `In quadrilateral ${qName}, ${qName[0]}${qName[1]} // ${qName[3]}${qName[2]}, ${qName[0]}${qName[1]} = ${c * x} cm and ${qName[3]}${qName[2]} = ${c}x cm. Find x for ${qName} to be a parallelogram.`,
                        x, '',
                        si ? `${qName[0]}${qName[1]} = ${qName[3]}${qName[2]} විය යුතුය.` : `Set ${qName[0]}${qName[1]} = ${qName[3]}${qName[2]}.`,
                        si ? `${c}x = ${c * x} ⇒ x = <b>${x}</b>` : `x = <b>${x}</b>`
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. විශේෂ සමාන්තරාස්‍ර (සෘජුකෝණාස්‍ර, රොම්බස, සමචතුරස්‍ර)' : '2. Rectangles, Rhombuses & Squares',
            sub: si ? 'අභ්‍යාස 17.1 (ප්‍රශ්න 10)' : 'Ex 17.1 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const ang = randInt(25, 42);
                    const aob = 180 - 2 * ang;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 17.1' : 'Exercise 17.1',
                        si ? `ABCD සෘජුකෝණාස්‍රයේ විකර්ණ O හිදී ඡේදනය වේ. ∠OAB = ${ang}° නම්, ∠AOB හි අගය අංශක කීයද?` : `Diagonals of rectangle ABCD meet at O. If ∠OAB = ${ang}°, find ∠AOB.`,
                        aob, '°',
                        si ? `සෘජුකෝණාස්‍රයේ විකර්ණ සමාන හා සමච්ඡේද වන නිසා OA = OB වේ (△AOB සමද්විපාද වේ).` : `In a rectangle, OA = OB so △AOB is isosceles.`,
                        si ? `∠AOB = 180° − 2(${ang}°) = <b>${aob}°</b>` : `∠AOB = <b>${aob}°</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const ang = randInt(25, 38);
                    const comp = 90 - ang;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 17.1' : 'Exercise 17.1',
                        si ? `PQRS රොම්බසයේ විකර්ණ O හිදී ඡේදනය වේ. ∠OPQ = ${ang}° නම්, ∠OQP හි අගය අංශක කීයද?` : `Diagonals of rhombus PQRS intersect at O. If ∠OPQ = ${ang}°, find ∠OQP.`,
                        comp, '°',
                        si ? `රොම්බසයක විකර්ණ 90° කෝණයකින් සමච්ඡේදනය වේ (∠POQ = 90°).` : `Diagonals of a rhombus bisect at 90° (∠POQ = 90°).`,
                        si ? `∠OQP = 90° − ${ang}° = <b>${comp}°</b>` : `∠OQP = <b>${comp}°</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L18: කුලක (3 Exercises: 18.1, 18.2, 18.3) ====================
G10_QUIZZES.L18 = function(lang) {
    const si = lang === 'si';
    const setPairs = [['A', 'B'], ['P', 'Q'], ['X', 'Y'], ['M', 'N']];
    return [
        {
            title: si ? 'අභ්‍යාසය 18.1 — කුලක ජනන ස්වරූපය' : 'Exercise 18.1 — Set-Builder Notation',
            sub: si ? 'අභ්‍යාසය 18.1 (ප්‍රශ්න 10)' : 'Ex 18.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const lo = randInt(-4, 0), hi = randInt(2, 7);
                return buildNumQ(si ? 'අභ්‍යාසය 18.1' : 'Exercise 18.1',
                    si ? `A = {x : x ∈ Z, ${lo} ≤ x ≤ ${hi}} නම් n(A) කීයද?` : `If A = {x : x ∈ Z, ${lo} ≤ x ≤ ${hi}}, find n(A).`,
                    hi - lo + 1, '', si ? `${lo} සිට ${hi} දක්වා පූර්ණ සංඛ්‍යා ගණන් කරන්න.` : `Count integers from ${lo} to ${hi} inclusive.`,
                    si ? `n(A) = <b>${hi - lo + 1}</b>` : `n(A) = <b>${hi - lo + 1}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 18.2 — වෙන් රූප සටහන් ප්‍රදේශ' : 'Exercise 18.2 — Venn Diagram Regions',
            sub: si ? 'අභ්‍යාසය 18.2 (ප්‍රශ්න 10)' : 'Ex 18.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const [s1, s2] = pick(setPairs);
                const regions = [
                    { ans: `${s1} ∩ ${s2}`, si: `${s1} සහ ${s2} යන දෙකටම පොදු කොටස (ඡේදනය)`, en: `Elements in both ${s1} and ${s2} (intersection)` },
                    { ans: `${s1} ∪ ${s2}`, si: `${s1} හෝ ${s2} හෝ දෙකටම අයත් කොටස (මේලය)`, en: `Elements in ${s1} or ${s2} or both (union)` },
                    { ans: `${s1} ∩ ${s2}'`, si: `${s1} ට පමණක් අයත් කොටස`, en: `Elements in ${s1} only` },
                    { ans: `(${s1} ∪ ${s2})'`, si: `${s1} ට හෝ ${s2} ට අයත් නොවන පිටත කොටස`, en: `Elements outside both ${s1} and ${s2}` },
                    { ans: `${s1}' ∩ ${s2}`, si: `${s2} ට පමණක් අයත් කොටස`, en: `Elements in ${s2} only` }
                ];
                const r = pick(regions);
                const others = regions.map(x => x.ans).filter(x => x !== r.ans);
                return buildMcqQ(si ? 'අභ්‍යාසය 18.2' : 'Exercise 18.2',
                    si ? `වෙන් රූප සටහනක "${r.si}" කුලක අංකනයෙන් දක්වන්නේ කෙසේද?` : `How is "${r.en}" written in set notation?`,
                    [r.ans, others[0], others[1], others[2]], r.ans,
                    si ? `∩, ∪, ' සංකේත භාවිතා කරන්න.` : `Use ∩, ∪, ' notation.`,
                    si ? `<b>${r.ans}</b>` : `<b>${r.ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 18.3 — n(A ∪ B) සූත්‍රය' : 'Exercise 18.3 — n(A ∪ B) Formula',
            sub: si ? 'අභ්‍යාසය 18.3 (ප්‍රශ්න 10)' : 'Ex 18.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const nA = randInt(15, 28), nB = randInt(12, 24), nAB = randInt(4, 11);
                return buildNumQ(si ? 'අභ්‍යාසය 18.3' : 'Exercise 18.3',
                    si ? `n(A) = ${nA}, n(B) = ${nB} සහ n(A ∩ B) = ${nAB} නම් n(A ∪ B) සොයන්න.` : `If n(A) = ${nA}, n(B) = ${nB}, n(A ∩ B) = ${nAB}, find n(A ∪ B).`,
                    nA + nB - nAB, '', si ? `n(A ∪ B) = n(A) + n(B) − n(A ∩ B).` : `n(A ∪ B) = n(A) + n(B) − n(A ∩ B).`,
                    si ? `<b>${nA + nB - nAB}</b>` : `<b>${nA + nB - nAB}</b>`
                );
            })
        }
    ];
};

// ==================== L19: ලඝුගණක I (Logarithms I) ====================
G10_QUIZZES.L19 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? '1. දර්ශක ආකාරය, ලඝුගණක ආකාරය හා සරල ලඝුගණක' : '1. Index & Log Forms, Basic Logs',
            sub: si ? 'අභ්‍යාස 19.1 (ප්‍රශ්න 10)' : 'Ex 19.1 (10 Questions)',
            build: () => {
                const qs = [];
                const pairs = [[2, 3], [2, 4], [2, 5], [3, 2], [3, 4], [4, 2], [4, 3], [5, 2], [5, 3], [10, 2], [10, 3], [10, 4]];
                for (let i = 0; i < 5; i++) {
                    const [a, p] = pick(pairs);
                    const val = Math.pow(a, p);
                    const ans = `log_${a}(${val}) = ${p}`;
                    const opts = makeDistinctOpts(ans, [
                        `log_${p}(${val}) = ${a}`,
                        `log_${a}(${p}) = ${val}`,
                        `log_${val}(${a}) = ${p}`,
                        `log_${val}(${p}) = ${a}`
                    ], k => `log_${a + k}(${val}) = ${p}`);
                    qs.push(buildMcqQ(
                        si ? 'අභ්‍යාසය 19.1' : 'Exercise 19.1',
                        si ? `${a}^${p} = ${val} යන්න ලඝුගණක ආකාරයෙන් ලියන්න.` : `Write ${a}^${p} = ${val} in logarithmic form.`,
                        opts, ans,
                        si ? `a^x = N ⇔ log_a(N) = x.` : `a^x = N ⇔ log_a(N) = x.`,
                        si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const a = pick([2, 3, 4, 5]), p = randInt(2, 5), val = Math.pow(a, p);
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 19.1' : 'Exercise 19.1',
                        si ? `log_${a}(${val}) = x නම්, x හි අගය කීයද?` : `Find x if log_${a}(${val}) = x.`,
                        p, '',
                        si ? `${a}^x = ${val} වන x අගය සොයන්න.` : `Find x such that ${a}^x = ${val}.`,
                        si ? `${a}^${p} = ${val} ⇒ x = <b>${p}</b>` : `x = <b>${p}</b>`
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. ලඝුගණක නීති' : '2. Laws of Logarithms',
            sub: si ? 'අභ්‍යාස 19.2 (ප්‍රශ්න 10)' : 'Ex 19.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const m = randInt(3, 9), n = randInt(2, 8), prod = m * n;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 19.2' : 'Exercise 19.2',
                        si ? `log_a(${m}) + log_a(${n}) = log_a(x) නම්, x හි අගය කීයද?` : `If log_a(${m}) + log_a(${n}) = log_a(x), find x.`,
                        prod, '',
                        si ? `log_a(m) + log_a(n) = log_a(mn).` : `log_a(m) + log_a(n) = log_a(mn).`,
                        si ? `x = ${m} × ${n} = <b>${prod}</b>` : `x = <b>${prod}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const k = randInt(2, 9), n = randInt(2, 6), m = k * n;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 19.2' : 'Exercise 19.2',
                        si ? `log_a(${m}) − log_a(${n}) = log_a(x) නම්, x හි අගය කීයද?` : `If log_a(${m}) − log_a(${n}) = log_a(x), find x.`,
                        k, '',
                        si ? `log_a(m) − log_a(n) = log_a(m / n).` : `log_a(m) − log_a(n) = log_a(m / n).`,
                        si ? `x = ${m} ÷ ${n} = <b>${k}</b>` : `x = <b>${k}</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L20: ලඝුගණක II (6 Exercises: 20.1 to 20.6) ====================
G10_QUIZZES.L20 = function(lang) {
    const si = lang === 'si';
    const exTitles = [
        [si ? 'අභ්‍යාසය 20.1 — ලඝුගණක හැඳින්වීම' : 'Exercise 20.1 — Common Logarithms', '20.1'],
        [si ? 'අභ්‍යාසය 20.2 — පූර්ණාංශය සෙවීම' : 'Exercise 20.2 — Characteristic', '20.2'],
        [si ? 'අභ්‍යාසය 20.3 — ප්‍රතිලඝුගණක' : 'Exercise 20.3 — Antilogarithms', '20.3'],
        [si ? 'අභ්‍යාසය 20.4 — 0 හා 1 අතර සංඛ්‍යා' : 'Exercise 20.4 — Numbers Between 0 and 1', '20.4'],
        [si ? 'අභ්‍යාසය 20.5 — ගුණ කිරීම හා බෙදීම' : 'Exercise 20.5 — Multiplication & Division', '20.5'],
        [si ? 'අභ්‍යාසය 20.6 — ගණක යන්ත්‍ර භාවිතය' : 'Exercise 20.6 — Calculator Calculations', '20.6']
    ];
    const mantissaSamples = [
        ['3.45', '0.5378'], ['2.15', '0.3324'], ['4.72', '0.6739'],
        ['5.64', '0.7513'], ['7.82', '0.8932'], ['8.35', '0.9217']
    ];
    return exTitles.map(([title, code], exIdx) => ({
        title,
        sub: si ? `අභ්‍යාසය ${code} (ප්‍රශ්න 10)` : `Ex ${code} (10 Questions)`,
        build: () => Array.from({ length: 10 }, () => {
            if (exIdx === 0 || exIdx === 1) {
                const ch = randInt(0, 4);
                const num = (randInt(12, 95) / 10 * Math.pow(10, ch)).toFixed(ch === 0 ? 1 : 0);
                return buildNumQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `lg(${num}) හි පූර්ණාංශය කීයද?` : `Find the characteristic of lg(${num}).`,
                    ch, '', si ? `දශම තිතට වම් පස අංක ගණන − 1.` : `Digits before decimal − 1.`,
                    si ? `පූර්ණාංශය = <b>${ch}</b>` : `Characteristic = <b>${ch}</b>`
                );
            } else if (exIdx === 2) {
                const [baseStr, mant] = pick(mantissaSamples);
                const baseNum = parseFloat(baseStr);
                const ch = randInt(1, 3);
                const num = (baseNum * Math.pow(10, ch)).toFixed(0);
                const ans = `${ch}.${mant.split('.')[1]}`;
                const opts = makeDistinctOpts(num, [
                    (baseNum * Math.pow(10, ch + 1)).toFixed(0),
                    baseStr,
                    (baseNum * Math.pow(10, ch - 1)).toFixed(ch === 1 ? 1 : 0)
                ], k => (baseNum * Math.pow(10, ch + k)).toFixed(0));
                return buildMcqQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `lg(${baseStr}) = ${mant} නම්, antilog(${ans}) කුමක්ද?` : `If lg(${baseStr}) = ${mant}, what is antilog(${ans})?`,
                    opts, num, si ? `පූර්ණාංශය ${ch} නිසා අංක ${ch + 1}ක් ඇත.` : `Characteristic ${ch} means ${ch + 1} digits before decimal.`,
                    si ? `<b>${num}</b>` : `<b>${num}</b>`
                );
            } else if (exIdx === 3) {
                const zeros = randInt(1, 3);
                const ch = -zeros;
                const d = randInt(12, 89);
                const s = '0.' + '0'.repeat(zeros - 1) + String(d);
                return buildNumQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `lg(${s}) හි පූර්ණාංශය (සෘණ සංඛ්‍යාවක් ලෙස) කීයද?` : `Find the characteristic of lg(${s}) (as a negative integer).`,
                    ch, '', si ? `ශුන්‍ය නොවන පළමු අංකයට පෙර ඇති ශුන්‍ය ගණන සෘණ ලෙස ගන්න.` : `Negative of number of leading zeros.`,
                    si ? `<b>${ch}</b>` : `<b>${ch}</b>`
                );
            } else if (exIdx === 4) {
                const a = (randInt(11, 28) / 10).toFixed(2), b = (randInt(11, 25) / 10).toFixed(2);
                const sum = (parseFloat(a) + parseFloat(b)).toFixed(2);
                const ans = `10^${sum}`;
                const opts = makeDistinctOpts(ans, [
                    `10^${(parseFloat(a) * parseFloat(b)).toFixed(2)}`,
                    `10^${Math.abs(parseFloat(a) - parseFloat(b)).toFixed(2)}`,
                    `20^${sum}`
                ], k => `10^${(parseFloat(sum) + k * 0.1).toFixed(2)}`);
                return buildMcqQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `x = 10^${a}, y = 10^${b} නම් x × y කුමක්ද?` : `If x = 10^${a} and y = 10^${b}, find x × y.`,
                    opts, ans, si ? `දර්ශක එකතු කරන්න.` : `Add exponents.`, si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            } else {
                const a = randInt(2, 9), b = randInt(2, 7), c = randInt(2, 6);
                const val = a + b * c;
                return buildNumQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `ගණක යන්ත්‍ර නීති අනුව ${a} + ${b} × ${c} හි අගය කීයද?` : `Evaluate ${a} + ${b} × ${c} following order of operations.`,
                    val, '', si ? `පළමුව ගුණ කිරීම සිදු කරන්න.` : `Multiply before adding.`,
                    si ? `${a} + ${b * c} = <b>${val}</b>` : `<b>${val}</b>`
                );
            }
        })
    }));
};

// ==================== L21: ප්‍රස්තාර (6 Exercises: 21.1 to 21.6) ====================
G10_QUIZZES.L21 = function(lang) {
    const si = lang === 'si';
    const exTitles = [
        [si ? 'අභ්‍යාසය 21.1 — සරල රේඛීය ප්‍රස්තාර' : 'Exercise 21.1 — Straight Line Graphs', '21.1'],
        [si ? 'අභ්‍යාසය 21.2 — අනුක්‍රමණය (m)' : 'Exercise 21.2 — Gradient (m)', '21.2'],
        [si ? 'අභ්‍යාසය 21.3 — සරල රේඛාවක සමීකරණය' : 'Exercise 21.3 — Equation y = mx + c', '21.3'],
        [si ? 'අභ්‍යාසය 21.4 — y = ax² ප්‍රස්තාර' : 'Exercise 21.4 — Graphs of y = ax²', '21.4'],
        [si ? 'අභ්‍යාසය 21.5 — y = ax² + b ප්‍රස්තාර' : 'Exercise 21.5 — Graphs of y = ax² + b', '21.5'],
        [si ? 'අභ්‍යාසය 21.6 — වර්ගජ සමීකරණ මූල' : 'Exercise 21.6 — Roots from Quadratic Graphs', '21.6']
    ];
    return exTitles.map(([title, code], exIdx) => ({
        title,
        sub: si ? `අභ්‍යාසය ${code} (ප්‍රශ්න 10)` : `Ex ${code} (10 Questions)`,
        build: () => Array.from({ length: 10 }, () => {
            if (exIdx === 0) {
                const m = randInt(2, 5), c = randInt(-3, 5), x = randInt(1, 5), y = m * x + c;
                return buildNumQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `y = ${m}x ${fmtSigned(c)} ප්‍රස්තාරයේ x = ${x} විට y හි අගය කීයද?` : `For y = ${m}x ${fmtSigned(c)}, find y when x = ${x}.`,
                    y, '', si ? `x = ${x} ආදේශ කරන්න.` : `Substitute x = ${x}.`, si ? `y = <b>${y}</b>` : `y = <b>${y}</b>`
                );
            } else if (exIdx === 1) {
                const x1 = randInt(1, 3), y1 = randInt(1, 5), m = randInt(2, 6), dx = randInt(2, 4);
                return buildNumQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `(${x1}, ${y1}) සහ (${x1 + dx}, ${y1 + m * dx}) හරහා යන රේඛාවේ අනුක්‍රමණය කීයද?` : `Find the gradient through (${x1}, ${y1}) and (${x1 + dx}, ${y1 + m * dx}).`,
                    m, '', si ? `m = (y₂ − y₁)/(x₂ − x₁).` : `m = (y₂ − y₁)/(x₂ − x₁).`, si ? `m = <b>${m}</b>` : `m = <b>${m}</b>`
                );
            } else if (exIdx === 2) {
                const m = randInt(2, 5), c = randInt(1, 7), x = randInt(1, 3), y = m * x + c;
                return buildNumQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `අනුක්‍රමණය ${m} වූ රේඛාවක් (${x}, ${y}) හරහා යයි. අන්තඃඛණ්ඩය (c) කීයද?` : `A line of gradient ${m} passes through (${x}, ${y}). Find y-intercept c.`,
                    c, '', si ? `${y} = ${m}(${x}) + c.` : `${y} = ${m}(${x}) + c.`, si ? `c = <b>${c}</b>` : `c = <b>${c}</b>`
                );
            } else if (exIdx === 3) {
                const a = pick([1, 2, 3]), x = randInt(-3, 4);
                return buildNumQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `y = ${a}x² ප්‍රස්තාරයේ x = ${x} විට y හි අගය කීයද?` : `For y = ${a}x², find y when x = ${x}.`,
                    a * x * x, '', si ? `${a} × (${x})² ගණනය කරන්න.` : `Compute ${a} × (${x})².`, si ? `y = <b>${a * x * x}</b>` : `y = <b>${a * x * x}</b>`
                );
            } else if (exIdx === 4) {
                const a = pick([1, -1]), b = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
                const ans = si ? `${a > 0 ? 'අවම' : 'උපරිම'}, (0, ${b})` : `${a > 0 ? 'Minimum' : 'Maximum'}, (0, ${b})`;
                const opp = si ? `${a > 0 ? 'උපරිම' : 'අවම'}, (0, ${b})` : `${a > 0 ? 'Maximum' : 'Minimum'}, (0, ${b})`;
                const sameSwap = si ? `${a > 0 ? 'අවම' : 'උපරිම'}, (${b}, 0)` : `${a > 0 ? 'Minimum' : 'Maximum'}, (${b}, 0)`;
                const oppNeg = si ? `${a > 0 ? 'අවම' : 'උපරිම'}, (0, ${-b})` : `${a > 0 ? 'Minimum' : 'Maximum'}, (0, ${-b})`;
                return buildMcqQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `y = ${a}x² ${fmtSigned(b)} හි හැරවුම් ලක්ෂ්‍යය හා ස්වභාවය කුමක්ද?` : `Nature and turning point of y = ${a}x² ${fmtSigned(b)}?`,
                    [ans, opp, oppNeg, sameSwap], ans,
                    si ? `x = 0 විට y = ${b}.` : `At x = 0, y = ${b}.`, si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            } else {
                const r = randInt(2, 8);
                return buildNumQ(si ? `අභ්‍යාසය ${code}` : `Exercise ${code}`,
                    si ? `y = x² − ${r * r} ප්‍රස්තාරයේ ධන x-අන්තඃඛණ්ඩය කීයද?` : `Find the positive x-intercept of y = x² − ${r * r}.`,
                    r, '', si ? `x² = ${r * r} විසඳන්න.` : `Solve x² = ${r * r}.`, si ? `x = <b>${r}</b>` : `x = <b>${r}</b>`
                );
            }
        })
    }));
};

// ==================== L22: ශීඝ්‍රතාව (3 Exercises: 22.1, 22.2, 22.3) ====================
G10_QUIZZES.L22 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 22.1 — වේගය හා ඒකක පරිවර්තනය' : 'Exercise 22.1 — Speed & Unit Conversion',
            sub: si ? 'අභ්‍යාසය 22.1 (ප්‍රශ්න 10)' : 'Ex 22.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const k = randInt(1, 7), kmh = 18 * k, ms = 5 * k;
                return buildNumQ(si ? 'අභ්‍යාසය 22.1' : 'Exercise 22.1',
                    si ? `${kmh} km h⁻¹ වේගය m s⁻¹ වලින් කීයද?` : `Convert ${kmh} km h⁻¹ to m s⁻¹.`,
                    ms, 'm/s', si ? `5/18 න් ගුණ කරන්න.` : `Multiply by 5/18.`, si ? `<b>${ms} m s⁻¹</b>` : `<b>${ms} m s⁻¹</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 22.2 — දුර-කාල ප්‍රස්තාර' : 'Exercise 22.2 — Distance-Time Graphs',
            sub: si ? 'අභ්‍යාසය 22.2 (ප්‍රශ්න 10)' : 'Ex 22.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const v = pick([10, 12, 15, 20, 25]), t = randInt(4, 14);
                return buildNumQ(si ? 'අභ්‍යාසය 22.2' : 'Exercise 22.2',
                    si ? `දුර-කාල ප්‍රස්තාරයක තත්පර ${t} කදී මීටර් ${v * t} ක් ගමන් කර ඇත්නම් වේගය m s⁻¹ කීයද?` : `In a distance-time graph, ${v * t} m is covered in ${t} s. Find speed (m s⁻¹).`,
                    v, 'm/s', si ? `වේගය = දුර ÷ කාලය (අනුක්‍රමණය).` : `Speed = distance ÷ time.`, si ? `<b>${v} m s⁻¹</b>` : `<b>${v} m s⁻¹</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 22.3 — පරිමා ගලා යාමේ ශීඝ්‍රතාව' : 'Exercise 22.3 — Volume Flow Rate',
            sub: si ? 'අභ්‍යාසය 22.3 (ප්‍රශ්න 10)' : 'Ex 22.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const m3 = randInt(2, 7), rate = pick([20, 25, 40, 50]);
                const mins = (m3 * 1000) / rate;
                return buildNumQ(si ? 'අභ්‍යාසය 22.3' : 'Exercise 22.3',
                    si ? `${m3} m³ ටැංකියක් මිනිත්තුවට ${rate} l බැගින් පිරවීමට ගතවන කාලය මිනිත්තු කීයද?` : `How many minutes to fill a ${m3} m³ tank at ${rate} l/min?`,
                    mins, 'min', si ? `1 m³ = 1000 l.` : `1 m³ = 1000 l.`, si ? `<b>${mins} min</b>` : `<b>${mins} min</b>`
                );
            })
        }
    ];
};

// ==================== L23: සූත්‍ර (Formulae) ====================
G10_QUIZZES.L23 = function(lang) {
    const si = lang === 'si';
    const subjBank = [
        { qSi: 'v = u + at සූත්‍රයේ a උක්ත කරන්න.', qEn: 'Make a the subject of v = u + at.', opts: ['a = (v − u) / t', 'a = (u − v) / t', 'a = v − u − t', 'a = (v + u) / t'] },
        { qSi: 'v = u + at සූත්‍රයේ t උක්ත කරන්න.', qEn: 'Make t the subject of v = u + at.', opts: ['t = (v − u) / a', 't = (u − v) / a', 't = v − u − a', 't = (v + u) / a'] },
        { qSi: 'A = πr² සූත්‍රයේ r උක්ත කරන්න.', qEn: 'Make r the subject of A = πr².', opts: ['r = √(A / π)', 'r = A / π', 'r = √(Aπ)', 'r = (A / π)²'] },
        { qSi: 'v² = u² + 2as සූත්‍රයේ s උක්ත කරන්න.', qEn: 'Make s the subject of v² = u² + 2as.', opts: ['s = (v² − u²) / 2a', 's = (v − u) / 2a', 's = 2a(v² − u²)', 's = (v² + u²) / 2a'] },
        { qSi: 'v² = u² + 2as සූත්‍රයේ u උක්ත කරන්න.', qEn: 'Make u the subject of v² = u² + 2as.', opts: ['u = √(v² − 2as)', 'u = v − 2as', 'u = √(v² + 2as)', 'u = (v² − 2as) / 2'] },
        { qSi: 'P = 2(l + b) සූත්‍රයේ l උක්ත කරන්න.', qEn: 'Make l the subject of P = 2(l + b).', opts: ['l = (P / 2) − b', 'l = P − 2b', 'l = (P − b) / 2', 'l = 2P − b'] },
        { qSi: 'T = 2π√(l / g) සූත්‍රයේ l උක්ත කරන්න.', qEn: 'Make l the subject of T = 2π√(l / g).', opts: ['l = gT² / (4π²)', 'l = gT / (2π)', 'l = 4π²T² / g', 'l = gT² / (2π)'] },
        { qSi: 'I = PRT / 100 සූත්‍රයේ R උක්ත කරන්න.', qEn: 'Make R the subject of I = PRT / 100.', opts: ['R = 100I / (PT)', 'R = PT / (100I)', 'R = 100PT / I', 'R = I / (100PT)'] },
        { qSi: 'V = πr²h සූත්‍රයේ h උක්ත කරන්න.', qEn: 'Make h the subject of V = πr²h.', opts: ['h = V / (πr²)', 'h = Vπr²', 'h = V / (2πr)', 'h = √(V / πr)'] },
        { qSi: 'y = mx + c සූත්‍රයේ x උක්ත කරන්න.', qEn: 'Make x the subject of y = mx + c.', opts: ['x = (y − c) / m', 'x = (y + c) / m', 'x = y − c − m', 'x = (c − y) / m'] },
        { qSi: 'A = ½bh සූත්‍රයේ h උක්ත කරන්න.', qEn: 'Make h the subject of A = ½bh.', opts: ['h = 2A / b', 'h = A / (2b)', 'h = 2Ab', 'h = A − ½b'] },
        { qSi: 'F = (9/5)C + 32 සූත්‍රයේ C උක්ත කරන්න.', qEn: 'Make C the subject of F = (9/5)C + 32.', opts: ['C = 5(F − 32) / 9', 'C = 9(F − 32) / 5', 'C = 5F / 9 − 32', 'C = 5(F + 32) / 9'] },
        { qSi: 'E = ½mv² සූත්‍රයේ v උක්ත කරන්න.', qEn: 'Make v the subject of E = ½mv².', opts: ['v = √(2E / m)', 'v = 2E / m', 'v = √(E / 2m)', 'v = (2E / m)²'] },
        { qSi: 'C = 2πr සූත්‍රයේ r උක්ත කරන්න.', qEn: 'Make r the subject of C = 2πr.', opts: ['r = C / (2π)', 'r = 2πC', 'r = C / π', 'r = 2C / π'] }
    ];
    return [
        {
            title: si ? '1. සූත්‍රයක උක්තය වෙනස් කිරීම' : '1. Changing the Subject of a Formula',
            sub: si ? 'අභ්‍යාස 23.1 (ප්‍රශ්න 10)' : 'Ex 23.1 (10 Questions)',
            build: () => pickDistinct(subjBank, 10).map(b => buildMcqQ(
                si ? 'අභ්‍යාසය 23.1' : 'Exercise 23.1',
                si ? b.qSi : b.qEn,
                b.opts, b.opts[0],
                si ? `ප්‍රතිලෝම ක්‍රියාවලි යොදමින් අවශ්‍ය අක්ෂරය තනි කරන්න.` : `Isolate the target variable step by step.`,
                si ? `<b>${b.opts[0]}</b>` : `<b>${b.opts[0]}</b>`
            ))
        },
        {
            title: si ? '2. සූත්‍රවලට ආදේශ කිරීම' : '2. Substitution in Formulae',
            sub: si ? 'අභ්‍යාස 23.2 (ප්‍රශ්න 10)' : 'Ex 23.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const m = pick([2, 4, 6, 8, 10]), v = randInt(3, 9);
                    const E = (m * v * v) / 2;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 23.2' : 'Exercise 23.2',
                        si ? `E = ½mv² සූත්‍රයේ m = ${m} සහ v = ${v} විට E හි අගය කීයද?` : `In E = ½mv², find E when m = ${m} and v = ${v}.`,
                        E, '',
                        si ? `½ × ${m} × ${v}² ගණනය කරන්න.` : `Compute ½ × ${m} × ${v}².`,
                        si ? `E = ½ × ${m} × ${v * v} = <b>${E}</b>` : `E = <b>${E}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const r = pick([7, 14]), h = pick([3, 6, 9, 12]);
                    const V = (22 * r * r * h) / (3 * 7);
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 23.2' : 'Exercise 23.2',
                        si ? `V = ⅓πr²h සූත්‍රයේ r = ${r}, h = ${h} සහ π = 22/7 විට V හි අගය කීයද?` : `In V = ⅓πr²h, find V when r = ${r}, h = ${h}, π = 22/7.`,
                        V, '',
                        si ? `(1/3) × (22/7) × ${r}² × ${h} ගණනය කරන්න.` : `Compute (1/3) × (22/7) × ${r}² × ${h}.`,
                        si ? `V = <b>${V}</b>` : `V = <b>${V}</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

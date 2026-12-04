/* =====================================================================
   10 ශ්‍රේණිය — 3 වන වාරය (පාඩම් 24 – 32)
   ගොනු නාමය: g10-term3-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== L24: සමාන්තර ශ්‍රේඪි (Arithmetic Progressions) ====================
G10_QUIZZES.L24 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? '1. සමාන්තර ශ්‍රේඪියක n වන පදය (Tn)' : '1. nth Term of an Arithmetic Progression',
            sub: si ? 'අභ්‍යාස 24.1 (ප්‍රශ්න 10)' : 'Ex 24.1 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const a = randInt(2, 10), d = randInt(3, 8), n = randInt(8, 16);
                    const tn = a + (n - 1) * d;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 24.1' : 'Exercise 24.1',
                        si ? `${a}, ${a + d}, ${a + 2 * d}, ... සමාන්තර ශ්‍රේඪියේ ${n} වන පදය සොයන්න.` : `Find the ${n}th term of the AP ${a}, ${a + d}, ${a + 2 * d}, ...`,
                        tn, '',
                        si ? `Tₙ = a + (n − 1)d සූත්‍රය යොදන්න.` : `Use Tₙ = a + (n − 1)d.`,
                        si ? `T_${n} = ${a} + (${n - 1})(${d}) = <b>${tn}</b>` : `T_${n} = <b>${tn}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const a = randInt(3, 9), d = randInt(4, 7), n = randInt(7, 15);
                    const tn = a + (n - 1) * d;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 24.1' : 'Exercise 24.1',
                        si ? `${a}, ${a + d}, ${a + 2 * d}, ... සමාන්තර ශ්‍රේඪියේ කීවෙනි පදය ${tn} වේද?` : `Which term of the AP ${a}, ${a + d}, ${a + 2 * d}, ... is ${tn}?`,
                        n, '',
                        si ? `${a} + (n − 1)(${d}) = ${tn} විසඳන්න.` : `Solve ${a} + (n − 1)(${d}) = ${tn}.`,
                        si ? `(n − 1) = ${(tn - a) / d} ⇒ n = <b>${n}</b>` : `n = <b>${n}</b>`
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. පළමු පද n හි ඓක්‍යය (Sn)' : '2. Sum of First n Terms (Sn)',
            sub: si ? 'අභ්‍යාස 24.2 (ප්‍රශ්න 10)' : 'Ex 24.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const a = randInt(2, 8), d = randInt(2, 6), n = pick([6, 8, 10, 12, 14]);
                    const sn = (n / 2) * (2 * a + (n - 1) * d);
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 24.2' : 'Exercise 24.2',
                        si ? `පළමු පදය ${a} සහ පොදු අන්තරය ${d} වූ සමාන්තර ශ්‍රේඪියක පළමු පද ${n} හි ඓක්‍යය (S_${n}) සොයන්න.` : `Find the sum of the first ${n} terms of an AP with a = ${a} and d = ${d}.`,
                        sn, '',
                        si ? `Sₙ = (n/2)[2a + (n − 1)d].` : `Sₙ = (n/2)[2a + (n − 1)d].`,
                        si ? `S_${n} = ${n / 2}[${2 * a} + ${(n - 1) * d}] = <b>${sn}</b>` : `S_${n} = <b>${sn}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const a = randInt(4, 10), l = randInt(30, 55), n = pick([8, 10, 12, 14]);
                    const sn = (n / 2) * (a + l);
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 24.2' : 'Exercise 24.2',
                        si ? `පද ${n} කින් යුත් සමාන්තර ශ්‍රේඪියක පළමු පදය ${a} ද අවසාන පදය ${l} ද වේ. පද ${n} හි ඓක්‍යය කීයද?` : `An AP has ${n} terms, first term ${a} and last term ${l}. Find its sum.`,
                        sn, '',
                        si ? `Sₙ = (n/2)(a + l).` : `Sₙ = (n/2)(a + l).`,
                        si ? `S_${n} = ${n / 2}(${a} + ${l}) = <b>${sn}</b>` : `S_${n} = <b>${sn}</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L25: වීජීය අසමානතා (3 Exercises: 25.1, 25.2, 25.3) ====================
G10_QUIZZES.L25 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 25.1 — රේඛීය අසමානතා විසඳීම' : 'Exercise 25.1 — Solving Linear Inequalities',
            sub: si ? 'අභ්‍යාසය 25.1 (ප්‍රශ්න 10)' : 'Ex 25.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const a = randInt(2, 6), b = randInt(1, 7), xMax = randInt(3, 10);
                return buildNumQ(si ? 'අභ්‍යාසය 25.1' : 'Exercise 25.1',
                    si ? `${a}x + ${b} ≤ ${a * xMax + b} තෘප්ත කරන විශාලතම පූර්ණ සංඛ්‍යාව කීයද?` : `Largest integer satisfying ${a}x + ${b} ≤ ${a * xMax + b}?`,
                    xMax, '', si ? `x ≤ ${xMax}.` : `x ≤ ${xMax}.`, si ? `<b>${xMax}</b>` : `<b>${xMax}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 25.2 — ඛණ්ඩාංක තලයේ අසමානතා' : 'Exercise 25.2 — Inequalities on Cartesian Plane',
            sub: si ? 'අභ්‍යාසය 25.2 (ප්‍රශ්න 10)' : 'Ex 25.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const c = randInt(1, 6);
                const ans = `(${c + 1}, ${c + 2})`;
                return buildMcqQ(si ? 'අභ්‍යාසය 25.2' : 'Exercise 25.2',
                    si ? `x > ${c} අසමානතාව තෘප්ත කරන ලක්ෂ්‍යය කුමක්ද?` : `Which point satisfies x > ${c}?`,
                    [ans, `(${c}, ${c + 1})`, `(${c - 1}, 5)`, `(0, ${c + 2})`], ans,
                    si ? `x-ඛණ්ඩාංකය ${c} ට වඩා විශාල විය යුතුය.` : `x-coordinate must be greater than ${c}.`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 25.3 — අසමානතා ප්‍රදේශ' : 'Exercise 25.3 — Regions Defined by Inequalities',
            sub: si ? 'අභ්‍යාසය 25.3 (ප්‍රශ්න 10)' : 'Ex 25.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const a = randInt(1, 4), b = randInt(1, 4);
                const ans = `(${a}, ${b + 1})`;
                return buildMcqQ(si ? 'අභ්‍යාසය 25.3' : 'Exercise 25.3',
                    si ? `x ≤ ${a} සහ y > ${b} යන දෙකම තෘප්ත කරන ලක්ෂ්‍යය කුමක්ද?` : `Which point satisfies both x ≤ ${a} and y > ${b}?`,
                    [ans, `(${a + 1}, ${b + 1})`, `(${a}, ${b})`, `(${a + 2}, ${b - 1})`], ans,
                    si ? `x ≤ ${a} සහ y > ${b} පරීක්ෂා කරන්න.` : `Check x ≤ ${a} and y > ${b}.`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        }
    ];
};

// ==================== L26: සංඛ්‍යාත ව්‍යාප්ති (3 Exercises: 26.1, 26.2, 26.3) ====================
G10_QUIZZES.L26 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 26.1 — පන්ති ප්‍රාන්තර හා මාත පන්තිය' : 'Exercise 26.1 — Class Intervals & Modal Class',
            sub: si ? 'අභ්‍යාසය 26.1 (ප්‍රශ්න 10)' : 'Ex 26.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const lo = randInt(1, 7) * 10, w = pick([6, 8, 10]), mid = lo + w / 2;
                return buildNumQ(si ? 'අභ්‍යාසය 26.1' : 'Exercise 26.1',
                    si ? `${lo} - ${lo + w} පන්ති ප්‍රාන්තරයේ මධ්‍ය අගය කීයද?` : `Find the mid-value of ${lo} - ${lo + w}.`,
                    mid, '', si ? `(${lo} + ${lo + w}) / 2.` : `(${lo} + ${lo + w}) / 2.`, si ? `<b>${mid}</b>` : `<b>${mid}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 26.2 — මධ්‍ය අගයන්ගෙන් මධ්‍යන්‍යය' : 'Exercise 26.2 — Mean via Mid-values',
            sub: si ? 'අභ්‍යාසය 26.2 (ප්‍රශ්න 10)' : 'Ex 26.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const sumF = pick([10, 20, 25, 30]), mean = randInt(12, 32), sumFx = sumF * mean;
                return buildNumQ(si ? 'අභ්‍යාසය 26.2' : 'Exercise 26.2',
                    si ? `∑fx = ${sumFx} සහ ∑f = ${sumF} නම්, සමූහිත දත්තවල මධ්‍යන්‍යය කීයද?` : `Given ∑fx = ${sumFx} and ∑f = ${sumF}, find the mean.`,
                    mean, '', si ? `මධ්‍යන්‍යය = ∑fx / ∑f.` : `Mean = ∑fx / ∑f.`, si ? `<b>${mean}</b>` : `<b>${mean}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 26.3 — උපකල්පිත මධ්‍යන්‍යය ක්‍රමය' : 'Exercise 26.3 — Assumed Mean Method',
            sub: si ? 'අභ්‍යාසය 26.3 (ප්‍රශ්න 10)' : 'Ex 26.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const A = pick([25, 35, 45, 55]), d = pick([-3, -2, -1, 1, 2, 3, 4]), sumF = 20, sumFd = d * sumF;
                return buildNumQ(si ? 'අභ්‍යාසය 26.3' : 'Exercise 26.3',
                    si ? `A = ${A}, ∑fd = ${sumFd}, ∑f = ${sumF} නම් මධ්‍යන්‍යය කීයද?` : `With A = ${A}, ∑fd = ${sumFd}, ∑f = ${sumF}, find the mean.`,
                    A + d, '', si ? `A + (∑fd / ∑f).` : `A + (∑fd / ∑f).`, si ? `<b>${A + d}</b>` : `<b>${A + d}</b>`
                );
            })
        }
    ];
};

// ==================== L27: වෘත්තයක ජ්‍යා (3 Exercises: 27.1, 27.2, 27.3) ====================
G10_QUIZZES.L27 = function(lang) {
    const si = lang === 'si';
    const triples = [
        [3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25],
        [5, 12, 13], [10, 24, 26], [8, 15, 17], [7, 24, 25], [12, 5, 13], [8, 6, 10], [15, 8, 17]
    ];
    return [
        {
            title: si ? 'අභ්‍යාසය 27.1 — ජ්‍යා මධ්‍ය ලක්ෂ්‍යය හා කේන්ද්‍රය' : 'Exercise 27.1 — Centre to Chord Midpoint',
            sub: si ? 'අභ්‍යාසය 27.1 (ප්‍රශ්න 10)' : 'Ex 27.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const ang = randInt(22, 58);
                return buildNumQ(si ? 'අභ්‍යාසය 27.1' : 'Exercise 27.1',
                    si ? `O කේන්ද්‍රයෙන් AB ජ්‍යායේ මධ්‍ය ලක්ෂ්‍යය M වෙත යා කර ඇත. ∠OAM = ${ang}° නම් ∠AOM කීයද?` : `M is midpoint of chord AB, centre O. If ∠OAM = ${ang}°, find ∠AOM.`,
                    90 - ang, '°', si ? `∠OMA = 90° වේ.` : `∠OMA = 90°.`, si ? `<b>${90 - ang}°</b>` : `<b>${90 - ang}°</b>`,
                    ggChordSvg(3, 4, 5)
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 27.2 — කේන්ද්‍රයේ සිට ඇඳි ලම්බය' : 'Exercise 27.2 — Perpendicular Bisects Chord',
            sub: si ? 'අභ්‍යාසය 27.2 (ප්‍රශ්න 10)' : 'Ex 27.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const am = randInt(4, 16);
                return buildNumQ(si ? 'අභ්‍යාසය 27.2' : 'Exercise 27.2',
                    si ? `O කේන්ද්‍රයේ සිට AB ජ්‍යායට ඇඳි ලම්බය OM වන අතර AM = ${am} cm නම් AB දිග cm කීයද?` : `OM ⊥ chord AB from centre O. If AM = ${am} cm, find AB.`,
                    2 * am, 'cm', si ? `AB = 2 × AM.` : `AB = 2 × AM.`, si ? `<b>${2 * am} cm</b>` : `<b>${2 * am} cm</b>`,
                    ggChordSvg(3, 4, 5)
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 27.3 — පයිතගරස් ප්‍රමේයයෙන් ජ්‍යා දිග' : 'Exercise 27.3 — Chord Length via Pythagoras',
            sub: si ? 'අභ්‍යාසය 27.3 (ප්‍රශ්න 10)' : 'Ex 27.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const [d, halfC, r] = pick(triples);
                const svg = ggChordSvg(d, halfC, r);
                if (i % 2 === 0) {
                    return buildNumQ(si ? 'අභ්‍යාසය 27.3' : 'Exercise 27.3',
                        si ? `අරය ${r} cm වූ වෘත්තයක කේන්ද්‍රයේ සිට ${d} cm දුරින් ඇති ජ්‍යායේ දිග cm කීයද?` : `Radius ${r} cm, chord at ${d} cm from centre. Find chord length (cm).`,
                        2 * halfC, 'cm', si ? `අර්ධ ජ්‍යාය = √(${r}² − ${d}²).` : `Half-chord = √(${r}² − ${d}²).`, si ? `<b>${2 * halfC} cm</b>` : `<b>${2 * halfC} cm</b>`,
                        svg
                    );
                }
                return buildNumQ(si ? 'අභ්‍යාසය 27.3' : 'Exercise 27.3',
                    si ? `අරය ${r} cm වූ වෘත්තයක දිග ${2 * halfC} cm වූ ජ්‍යායට කේන්ද්‍රයේ සිට ඇති ලම්බ දුර cm කීයද?` : `A chord of length ${2 * halfC} cm is in a circle of radius ${r} cm. Find its distance from the centre (cm).`,
                    d, 'cm', si ? `අර්ධ ජ්‍යාය = ${halfC} cm. දුර = √(${r}² − ${halfC}²).` : `Half-chord = ${halfC} cm. Distance = √(${r}² − ${halfC}²).`, si ? `<b>${d} cm</b>` : `<b>${d} cm</b>`,
                    svg
                );
            })
        }
    ];
};

// ==================== L28: නිර්මාණ (3 Exercises: 28.1, 28.2, 28.3) ====================
G10_QUIZZES.L28 = function(lang) {
    const si = lang === 'si';
    const ptLabels = ['A', 'P', 'O', 'X'];
    return [
        {
            title: si ? 'අභ්‍යාසය 28.1 — මූලික පථ' : 'Exercise 28.1 — Basic Loci',
            sub: si ? 'අභ්‍යාසය 28.1 (ප්‍රශ්න 10)' : 'Ex 28.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const pt = pick(ptLabels), d = randInt(3, 9);
                const mode = i % 4;
                if (mode === 0) {
                    const opts = si ? ['වෘත්තයකි', 'ලම්බ සමච්ඡේදකයකි', 'සමාන්තර රේඛා යුගලකි', 'කෝණ සමච්ඡේදකයකි'] : ['Circle', 'Perpendicular bisector', 'Parallel lines', 'Angle bisector'];
                    return buildMcqQ(si ? 'අභ්‍යාසය 28.1' : 'Exercise 28.1',
                        si ? `නියත ලක්ෂ්‍යය ${pt} ට ${d} cm නියත දුරින් ඇති ලක්ෂ්‍ය පථය කුමක්ද?` : `What is the locus of a point at a constant distance ${d} cm from fixed point ${pt}?`,
                        opts, opts[0], si ? `නියත දුර = අරය.` : `Constant distance = radius.`, si ? `<b>${opts[0]}</b>` : `<b>${opts[0]}</b>`
                    );
                } else if (mode === 1) {
                    const opts = si ? ['ලම්බ සමච්ඡේදකය', 'වෘත්තය', 'කෝණ සමච්ඡේදකය', 'සමාන්තර රේඛා'] : ['Perpendicular bisector', 'Circle', 'Angle bisector', 'Parallel lines'];
                    return buildMcqQ(si ? 'අභ්‍යාසය 28.1' : 'Exercise 28.1',
                        si ? `${pt} හා B යන නියත ලක්ෂ්‍ය දෙකට සම දුරින් ඇති ලක්ෂ්‍ය පථය කුමක්ද?` : `What is the locus of a point equidistant from fixed points ${pt} and B?`,
                        opts, opts[0], si ? `ලක්ෂ්‍ය 2 යා කරන රේඛාවේ ලම්බ සමච්ඡේදකය.` : `Perpendicular bisector of the segment.`, si ? `<b>${opts[0]}</b>` : `<b>${opts[0]}</b>`
                    );
                } else if (mode === 2) {
                    const opts = si ? ['සමාන්තර රේඛා යුගලක්', 'වෘත්තයක්', 'ලම්බ සමච්ඡේදකයක්', 'කෝණ සමච්ඡේදකයක්'] : ['Pair of parallel lines', 'Circle', 'Perpendicular bisector', 'Angle bisector'];
                    return buildMcqQ(si ? 'අභ්‍යාසය 28.1' : 'Exercise 28.1',
                        si ? `AB සරල රේඛාවට ${d} cm දුරින් පිහිටි ලක්ෂ්‍ය පථය කුමක්ද?` : `What is the locus of a point ${d} cm from straight line AB?`,
                        opts, opts[0], si ? `රේඛාවේ දෙපසින් සමාන්තර රේඛා යුගලක්.` : `Parallel lines on both sides.`, si ? `<b>${opts[0]}</b>` : `<b>${opts[0]}</b>`
                    );
                }
                const opts = si ? ['කෝණ සමච්ඡේදක යුගල', 'වෘත්තයකි', 'සමාන්තර රේඛාවකි', 'ලම්බ සමච්ඡේදකයකි'] : ['Pair of angle bisectors', 'Circle', 'Parallel line', 'Perpendicular bisector'];
                return buildMcqQ(si ? 'අභ්‍යාසය 28.1' : 'Exercise 28.1',
                    si ? `ඡේදනය වන AB හා CD රේඛා දෙකට සම දුරින් පිහිටි ලක්ෂ්‍ය පථය කුමක්ද?` : `What is the locus equidistant from two intersecting lines AB and CD?`,
                    opts, opts[0], si ? `කෝණ සමච්ඡේදක යුගල.` : `Pair of angle bisectors.`, si ? `<b>${opts[0]}</b>` : `<b>${opts[0]}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 28.2 — ත්‍රිකෝණ නිර්මාණ' : 'Exercise 28.2 — Triangle Constructions',
            sub: si ? 'අභ්‍යාසය 28.2 (ප්‍රශ්න 10)' : 'Ex 28.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const ang = pick([30, 45, 60, 90, 120]);
                if (i % 3 === 0) {
                    return buildNumQ(si ? 'අභ්‍යාසය 28.2' : 'Exercise 28.2',
                        si ? `${ang}° කෝණයක් කෝණ සමච්ඡේදකය මගින් සමච්ඡේදනය කළ විට ලැබෙන එක් කෝණයක් අංශක කීයද?` : `Bisecting a ${ang}° angle gives two angles of how many degrees?`,
                        ang / 2, '°', si ? `${ang}° ÷ 2.` : `${ang}° ÷ 2.`, si ? `<b>${ang / 2}°</b>` : `<b>${ang / 2}°</b>`
                    );
                } else if (i % 3 === 1) {
                    const opts = si ? ['සමපාද ත්‍රිකෝණය', 'විෂමපාද ත්‍රිකෝණය', 'සෘජුකෝණී ත්‍රිකෝණය', 'සමද්විපාද ත්‍රිකෝණය'] : ['Equilateral triangle', 'Scalene triangle', 'Right triangle', 'Isosceles triangle'];
                    return buildMcqQ(si ? 'අභ්‍යාසය 28.2' : 'Exercise 28.2',
                        si ? `කවකටුව හා සරල දාරයෙන් 60° කෝණයක් නිර්මාණයට යොදාගන්නා ත්‍රිකෝණය කුමක්ද?` : `Which triangle constructs a 60° angle?`,
                        opts, opts[0], si ? `සමපාද ත්‍රිකෝණයේ සෑම කෝණයක්ම 60° වේ.` : `Each angle of an equilateral triangle is 60°.`, si ? `<b>${opts[0]}</b>` : `<b>${opts[0]}</b>`
                    );
                }
                const opts = si ? ['පරිවෘත්ත කේන්ද්‍රය', 'අන්තර්වෘත්ත කේන්ද්‍රය', 'ගුරුත්ව කේන්ද්‍රය', 'ලම්බ කේන්ද්‍රය'] : ['Circumcentre', 'Incentre', 'Centroid', 'Orthocentre'];
                return buildMcqQ(si ? 'අභ්‍යාසය 28.2' : 'Exercise 28.2',
                    si ? `ත්‍රිකෝණයක පාද 3 හි ලම්බ සමච්ඡේදක හමුවන ලක්ෂ්‍යය කුමක්ද?` : `Point where perpendicular bisectors of sides meet?`,
                    opts, opts[0], si ? `ශීර්ෂ 3 ට සම දුරින් පිහිටයි.` : `Equidistant from all 3 vertices.`, si ? `<b>${opts[0]}</b>` : `<b>${opts[0]}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 28.3 — සමාන්තර රේඛා හා චතුරස්‍ර' : 'Exercise 28.3 — Parallel Lines & Quadrilaterals',
            sub: si ? 'අභ්‍යාසය 28.3 (ප්‍රශ්න 10)' : 'Ex 28.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const s = randInt(4, 10);
                if (i % 3 === 0) {
                    return buildNumQ(si ? 'අභ්‍යාසය 28.3' : 'Exercise 28.3',
                        si ? `පැත්තක දිග ${s} cm වන සමචතුරස්‍රයක පරිමිතිය cm කීයද?` : `Find the perimeter (cm) of a constructed square of side ${s} cm.`,
                        4 * s, 'cm', si ? `4 × ${s}.` : `4 × ${s}.`, si ? `<b>${4 * s} cm</b>` : `<b>${4 * s} cm</b>`
                    );
                } else if (i % 3 === 1) {
                    const opts = si ? ['අන්තර්වෘත්ත කේන්ද්‍රය', 'පරිවෘත්ත කේන්ද්‍රය', 'මධ්‍ය ලක්ෂ්‍යය', 'ලම්බ කේන්ද්‍රය'] : ['Incentre', 'Circumcentre', 'Midpoint', 'Orthocentre'];
                    return buildMcqQ(si ? 'අභ්‍යාසය 28.3' : 'Exercise 28.3',
                        si ? `ත්‍රිකෝණයක අභ්‍යන්තර කෝණ සමච්ඡේදක ඡේදනය වන ලක්ෂ්‍යය කුමක්ද?` : `Point where internal angle bisectors meet?`,
                        opts, opts[0], si ? `පාද 3 ට සම දුරින් පිහිටයි.` : `Equidistant from all 3 sides.`, si ? `<b>${opts[0]}</b>` : `<b>${opts[0]}</b>`
                    );
                }
                const ang = randInt(40, 80);
                return buildNumQ(si ? 'අභ්‍යාසය 28.3' : 'Exercise 28.3',
                    si ? `AB රේඛාවට සමාන්තර CD රේඛාව නිර්මාණය කිරීමේදී අනුරූප කෝණය ${ang}° නම්, සමාන්තර රේඛාවේ කෝණය අංශක කීයද?` : `When constructing CD // AB using a ${ang}° corresponding angle, what angle (degrees) is copied?`,
                    ang, '°', si ? `අනුරූප කෝණ සමාන වේ.` : `Corresponding angles are equal.`, si ? `<b>${ang}°</b>` : `<b>${ang}°</b>`
                );
            })
        }
    ];
};

// ==================== L29: පෘෂ්ඨ වර්ගඵලය හා පරිමාව (4 Exercises: 29.1 to 29.4) ====================
G10_QUIZZES.L29 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 29.1 — සිලින්ඩරයක පෘෂ්ඨ වර්ගඵලය' : 'Exercise 29.1 — Surface Area of Cylinder',
            sub: si ? 'අභ්‍යාසය 29.1 (ප්‍රශ්න 10)' : 'Ex 29.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const r = pick([7, 14, 21]), h = randInt(4, 14), csa = (2 * 22 * r * h) / 7;
                return buildNumQ(si ? 'අභ්‍යාසය 29.1' : 'Exercise 29.1',
                    si ? `අරය ${r} cm, උස ${h} cm සිලින්ඩරයේ වක්‍ර පෘෂ්ඨ වර්ගඵලය cm² කීයද? (π = 22/7)` : `Curved surface area of cylinder r = ${r} cm, h = ${h} cm (π = 22/7)?`,
                    csa, 'cm²', si ? `2πrh.` : `2πrh.`, si ? `<b>${csa} cm²</b>` : `<b>${csa} cm²</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 29.2 — ප්‍රිස්මයක පෘෂ්ඨ වර්ගඵලය' : 'Exercise 29.2 — Surface Area of Triangular Prism',
            sub: si ? 'අභ්‍යාසය 29.2 (ප්‍රශ්න 10)' : 'Ex 29.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const p = randInt(12, 22), l = randInt(6, 14), area = randInt(10, 24);
                const tsa = 2 * area + p * l;
                return buildNumQ(si ? 'අභ්‍යාසය 29.2' : 'Exercise 29.2',
                    si ? `හරස්කඩ වර්ගඵලය ${area} cm², පරිමිතිය ${p} cm සහ දිග ${l} cm වූ ත්‍රිකෝණාකාර ප්‍රිස්මයේ මුළු පෘෂ්ඨ වර්ගඵලය cm² කීයද?` : `A triangular prism has cross-section area ${area} cm², perimeter ${p} cm, length ${l} cm. Find total surface area (cm²).`,
                    tsa, 'cm²', si ? `2 × හරස්කඩ වර්ගඵලය + පරිමිතිය × දිග.` : `2 × base area + perimeter × length.`, si ? `<b>${tsa} cm²</b>` : `<b>${tsa} cm²</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 29.3 — සිලින්ඩරයක පරිමාව' : 'Exercise 29.3 — Volume of Cylinder',
            sub: si ? 'අභ්‍යාසය 29.3 (ප්‍රශ්න 10)' : 'Ex 29.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const r = pick([7, 14]), h = randInt(4, 12), vol = (22 * r * r * h) / 7;
                return buildNumQ(si ? 'අභ්‍යාසය 29.3' : 'Exercise 29.3',
                    si ? `අරය ${r} cm, උස ${h} cm සිලින්ඩරයේ පරිමාව cm³ කීයද? (π = 22/7)` : `Volume of cylinder r = ${r} cm, h = ${h} cm (π = 22/7)?`,
                    vol, 'cm³', si ? `πr²h.` : `πr²h.`, si ? `<b>${vol} cm³</b>` : `<b>${vol} cm³</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 29.4 — ප්‍රිස්මයක පරිමාව' : 'Exercise 29.4 — Volume of Triangular Prism',
            sub: si ? 'අභ්‍යාසය 29.4 (ප්‍රශ්න 10)' : 'Ex 29.4 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const b = randInt(4, 12), th = randInt(3, 9), l = randInt(6, 15), vol = ((b * th) / 2) * l;
                return buildNumQ(si ? 'අභ්‍යාසය 29.4' : 'Exercise 29.4',
                    si ? `හරස්කඩ ආධාරකය ${b} cm, උස ${th} cm හා දිග ${l} cm ප්‍රිස්මයේ පරිමාව cm³ කීයද?` : `Triangular prism base ${b} cm, height ${th} cm, length ${l} cm. Find volume (cm³).`,
                    vol, 'cm³', si ? `½ × ${b} × ${th} × ${l}.` : `½ × ${b} × ${th} × ${l}.`, si ? `<b>${vol} cm³</b>` : `<b>${vol} cm³</b>`
                );
            })
        }
    ];
};

// ==================== L30: සම්භාවිතාව (4 Exercises: 30.1 to 30.4) ====================
G10_QUIZZES.L30 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 30.1 — අනුපූරක සිද්ධි' : 'Exercise 30.1 — Complementary Events',
            sub: si ? 'අභ්‍යාසය 30.1 (ප්‍රශ්න 10)' : 'Ex 30.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const den = pick([7, 8, 9, 10, 11, 12]);
                let num = randInt(1, den - 1);
                if (2 * num === den) num = num > 1 ? num - 1 : num + 1;
                const ans = fmtFrac(den - num, den);
                const opts = makeDistinctOpts(ans, [fmtFrac(num, den), fmtFrac(den - num, den + 1), '1'], k => fmtFrac(den - num + k, den + k + 2));
                return buildMcqQ(si ? 'අභ්‍යාසය 30.1' : 'Exercise 30.1',
                    si ? `P(A) = ${num}/${den} නම්, P(A') කීයද?` : `If P(A) = ${num}/${den}, find P(A').`,
                    opts, ans, si ? `1 − P(A).` : `1 − P(A).`, si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 30.2 — අන්‍යොන්‍ය වශයෙන් බැහැර වන සිද්ධි' : 'Exercise 30.2 — Mutually Exclusive Events',
            sub: si ? 'අභ්‍යාසය 30.2 (ප්‍රශ්න 10)' : 'Ex 30.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const pA = randInt(2, 5), pB = randInt(1, 4), den = 10, ans = fmtFrac(pA + pB, den);
                const opts = makeDistinctOpts(ans, [fmtFrac(Math.abs(pA - pB) || 1, den), fmtFrac(pA * pB, 100), fmtFrac(pA + pB + 1, den + 1)], k => fmtFrac(pA + pB + k, den + k + 3));
                return buildMcqQ(si ? 'අභ්‍යාසය 30.2' : 'Exercise 30.2',
                    si ? `අන්‍යොන්‍ය වශයෙන් බැහැර වන A, B සඳහා P(A) = ${pA}/10, P(B) = ${pB}/10 නම් P(A ∪ B) කීයද?` : `Mutually exclusive A, B: P(A) = ${pA}/10, P(B) = ${pB}/10. Find P(A ∪ B).`,
                    opts, ans, si ? `P(A) + P(B).` : `P(A) + P(B).`, si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 30.3 — ස්වායත්ත සිද්ධි' : 'Exercise 30.3 — Independent Events',
            sub: si ? 'අභ්‍යාසය 30.3 (ප්‍රශ්න 10)' : 'Ex 30.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const p1 = randInt(1, 3), d1 = 4, p2 = randInt(1, 3), d2 = 5, ans = fmtFrac(p1 * p2, d1 * d2);
                const opts = makeDistinctOpts(ans, [fmtFrac(p1 + p2, d1 + d2), fmtFrac(p1 * p2 + 1, d1 * d2), fmtFrac(p1, d2)], k => fmtFrac(p1 * p2 + k, d1 * d2 + k));
                return buildMcqQ(si ? 'අභ්‍යාසය 30.3' : 'Exercise 30.3',
                    si ? `ස්වායත්ත සිද්ධි A, B සඳහා P(A) = ${p1}/${d1}, P(B) = ${p2}/${d2} නම් P(A ∩ B) කීයද?` : `Independent A, B: P(A) = ${p1}/${d1}, P(B) = ${p2}/${d2}. Find P(A ∩ B).`,
                    opts, ans, si ? `P(A) × P(B).` : `P(A) × P(B).`, si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 30.4 — කොටු දැල් හා රුක් සටහන්' : 'Exercise 30.4 — Grid & Tree Diagrams',
            sub: si ? 'අභ්‍යාසය 30.4 (ප්‍රශ්න 10)' : 'Ex 30.4 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const r = randInt(3, 6), b = randInt(2, 5), tot = r + b, ans = fmtFrac(r * (r - 1), tot * (tot - 1));
                const opts = makeDistinctOpts(ans, [fmtFrac(r * r, tot * tot), fmtFrac(r * b, tot * (tot - 1)), fmtFrac(2 * r, tot)], k => fmtFrac(r * (r - 1) + k, tot * (tot - 1) + k));
                return buildMcqQ(si ? 'අභ්‍යාසය 30.4' : 'Exercise 30.4',
                    si ? `රතු බෝල ${r}ක් හා නිල් බෝල ${b}ක් ඇති පෙට්ටියකින් ප්‍රතිස්ථාපනය නොකර බෝල 2ක් ගත් විට දෙකම රතු වීමේ සම්භාවිතාව කීයද?` : `Box has ${r} red, ${b} blue balls. 2 drawn without replacement. P(both red)?`,
                    opts, ans,
                    si ? `(${r}/${tot}) × (${r - 1}/${tot - 1}).` : `(${r}/${tot}) × (${r - 1}/${tot - 1}).`, si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        }
    ];
};

// ==================== L31: වෘත්තයක කෝණ (4 Exercises: 31.1 to 31.4) ====================
G10_QUIZZES.L31 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 31.1 — කේන්ද්‍ර කෝණය සෙවීම' : 'Exercise 31.1 — Angle at Centre',
            sub: si ? 'අභ්‍යාසය 31.1 (ප්‍රශ්න 10)' : 'Ex 31.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const c = randInt(26, 74);
                return buildNumQ(si ? 'අභ්‍යාසය 31.1' : 'Exercise 31.1',
                    si ? `පරිධි කෝණය ∠ACB = ${c}° නම් කේන්ද්‍ර කෝණය ∠AOB අංශක කීයද?` : `If circumference angle ∠ACB = ${c}°, find centre angle ∠AOB.`,
                    2 * c, '°', si ? `2 × පරිධි කෝණය.` : `2 × circumference angle.`, si ? `<b>${2 * c}°</b>` : `<b>${2 * c}°</b>`,
                    ggCircleAngleSvg('centre', c, '?')
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 31.2 — පරිධි කෝණය සෙවීම' : 'Exercise 31.2 — Angle at Circumference',
            sub: si ? 'අභ්‍යාසය 31.2 (ප්‍රශ්න 10)' : 'Ex 31.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const c = randInt(28, 74), o = 2 * c;
                return buildNumQ(si ? 'අභ්‍යාසය 31.2' : 'Exercise 31.2',
                    si ? `කේන්ද්‍ර කෝණය ∠AOB = ${o}° නම් පරිධි කෝණය ∠ACB අංශක කීයද?` : `If centre angle ∠AOB = ${o}°, find ∠ACB.`,
                    c, '°', si ? `කේන්ද්‍ර කෝණය ÷ 2.` : `Centre angle ÷ 2.`, si ? `<b>${c}°</b>` : `<b>${c}°</b>`,
                    ggCircleAngleSvg('centre', c, o)
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 31.3 — එකම වෘත්ත ඛණ්ඩයේ කෝණ' : 'Exercise 31.3 — Angles in Same Segment',
            sub: si ? 'අභ්‍යාසය 31.3 (ප්‍රශ්න 10)' : 'Ex 31.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const a = randInt(25, 70);
                return buildNumQ(si ? 'අභ්‍යාසය 31.3' : 'Exercise 31.3',
                    si ? `එකම ඛණ්ඩයේ පිහිටි ∠ACB = ${a}° නම් ∠ADB අංශක කීයද?` : `Angles in same segment: ∠ACB = ${a}°. Find ∠ADB.`,
                    a, '°', si ? `එකම ඛණ්ඩයේ කෝණ සමාන වේ.` : `Angles in the same segment are equal.`, si ? `<b>${a}°</b>` : `<b>${a}°</b>`,
                    ggCircleAngleSvg('segment', a)
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 31.4 — අර්ධ වෘත්තයේ කෝණය' : 'Exercise 31.4 — Angle in a Semicircle',
            sub: si ? 'අභ්‍යාසය 31.4 (ප්‍රශ්න 10)' : 'Ex 31.4 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const a = randInt(22, 68);
                return buildNumQ(si ? 'අභ්‍යාසය 31.4' : 'Exercise 31.4',
                    si ? `AB විෂ්කම්භය වූ වෘත්තයක ∠CAB = ${a}° නම් ∠CBA අංශක කීයද?` : `AB is a diameter and ∠CAB = ${a}°. Find ∠CBA.`,
                    90 - a, '°', si ? `∠ACB = 90°.` : `∠ACB = 90°.`, si ? `<b>${90 - a}°</b>` : `<b>${90 - a}°</b>`,
                    ggCircleAngleSvg('semicircle', a)
                );
            })
        }
    ];
};

// ==================== L32: පරිමාණ රූප (3 Exercises: 32.1, 32.2, 32.3) ====================
G10_QUIZZES.L32 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 32.1 — ආරෝහණ හා අවරෝහණ කෝණ' : 'Exercise 32.1 — Elevation & Depression',
            sub: si ? 'අභ්‍යාසය 32.1 (ප්‍රශ්න 10)' : 'Ex 32.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const ang = randInt(20, 68);
                return buildNumQ(si ? 'අභ්‍යාසය 32.1' : 'Exercise 32.1',
                    si ? `ආරෝහණ කෝණය ${ang}° නම් එම ලක්ෂ්‍ය දෙක අතර අවරෝහණ කෝණය අංශක කීයද?` : `If angle of elevation is ${ang}°, find the corresponding angle of depression.`,
                    ang, '°', si ? `ඒකාන්තර කෝණ සමාන වේ.` : `Alternate angles are equal.`, si ? `<b>${ang}°</b>` : `<b>${ang}°</b>`,
                    ggScaleSvg(ang, '')
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 32.2 — උස හා දුර සෙවීම' : 'Exercise 32.2 — Heights & Distances',
            sub: si ? 'අභ්‍යාසය 32.2 (ප්‍රශ්න 10)' : 'Ex 32.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const d = randInt(12, 55);
                return buildNumQ(si ? 'අභ්‍යාසය 32.2' : 'Exercise 32.2',
                    si ? `ගසක පාදයේ සිට ${d} m දුරින් බිම සිට මුදුනට ආරෝහණ කෝණය 45° නම් ගසේ උස මීටර් කීයද?` : `From ${d} m away on ground, elevation to tree top is 45°. Find tree height (m).`,
                    d, 'm', si ? `45° සෘජුකෝණී ත්‍රිකෝණයේ උස = දුර.` : `In 45° right triangle, height = distance.`, si ? `<b>${d} m</b>` : `<b>${d} m</b>`,
                    ggScaleSvg(45, `${d} m`)
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 32.3 — පරිමාණ අනුපාත' : 'Exercise 32.3 — Scale Ratios',
            sub: si ? 'අභ්‍යාසය 32.3 (ප්‍රශ්න 10)' : 'Ex 32.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const scale = pick([200, 400, 500, 1000]), cm = randInt(3, 12), m = (cm * scale) / 100;
                return buildNumQ(si ? 'අභ්‍යාසය 32.3' : 'Exercise 32.3',
                    si ? `1 : ${scale} පරිමාණ රූපයක ${cm} cm වලින් දැක්වෙන සත්‍ය දිග මීටර් කීයද?` : `On a 1 : ${scale} scale drawing, what actual length (m) does ${cm} cm represent?`,
                    m, 'm', si ? `(${cm} × ${scale}) ÷ 100.` : `(${cm} × ${scale}) ÷ 100.`, si ? `<b>${m} m</b>` : `<b>${m} m</b>`
                );
            })
        }
    ];
};

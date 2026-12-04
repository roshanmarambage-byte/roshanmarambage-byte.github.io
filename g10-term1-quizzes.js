/* =====================================================================
   10 ශ්‍රේණිය — 1 වන වාරය (පාඩම් 01 – 12)
   ගොනු නාමය: g10-term1-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ==================== L01: පරිමිතිය (3 Exercises: 1.1, 1.2, 1.3) ====================
G10_QUIZZES.L01 = function(lang) {
    const si = lang === 'si';
    const sectorCombos = [
        [7, 90], [7, 180], [7, 270],
        [14, 45], [14, 90], [14, 135], [14, 180], [14, 270],
        [21, 30], [21, 60], [21, 90], [21, 120], [21, 150], [21, 180], [21, 240], [21, 300],
        [28, 45], [28, 90], [28, 135], [28, 180],
        [35, 72], [35, 144], [35, 216],
        [42, 30], [42, 60], [42, 120]
    ];
    return [
        {
            title: si ? 'අභ්‍යාසය 1.1 — චාප දිග' : 'Exercise 1.1 — Arc Length',
            sub: si ? 'අභ්‍යාසය 1.1 (ප්‍රශ්න 10)' : 'Ex 1.1 (10 Questions)',
            build: () => {
                const chosen = pickDistinct(sectorCombos, 10);
                return chosen.map(([r, ang], i) => {
                    const arc = (2 * 22 * r * ang) / (7 * 360);
                    if (i < 6) {
                        const svg = ggSectorSvg(r, ang);
                        return buildNumQ(si ? 'අභ්‍යාසය 1.1' : 'Exercise 1.1',
                            si ? `අරය ${r} cm සහ කේන්ද්‍ර කෝණය ${ang}° වූ කේන්ද්‍රික ඛණ්ඩයක චාප දිග cm කීයද? (π = 22/7)` : `Find the arc length of a sector with radius ${r} cm and angle ${ang}° (π = 22/7).`,
                            arc, 'cm',
                            si ? `චාප දිග = 2πr × (${ang}/360).` : `Arc length = 2πr × (${ang}/360).`,
                            si ? `2 × (22/7) × ${r} × (${ang}/360) = <b>${arc} cm</b>` : `Arc length = <b>${arc} cm</b>`,
                            svg
                        );
                    }
                    const svg = ggSectorSvg(r, ang, { hideR: true, arcLabel: `${arc} cm` });
                    return buildNumQ(si ? 'අභ්‍යාසය 1.1' : 'Exercise 1.1',
                        si ? `චාප දිග ${arc} cm සහ කේන්ද්‍ර කෝණය ${ang}° වූ කේන්ද්‍රික ඛණ්ඩයක අරය cm කීයද? (π = 22/7)` : `A sector has arc length ${arc} cm and angle ${ang}°. Find its radius (π = 22/7).`,
                        r, 'cm',
                        si ? `2 × (22/7) × r × (${ang}/360) = ${arc} විසඳන්න.` : `Solve 2 × (22/7) × r × (${ang}/360) = ${arc}.`,
                        si ? `r = <b>${r} cm</b>` : `r = <b>${r} cm</b>`,
                        svg
                    );
                });
            }
        },
        {
            title: si ? 'අභ්‍යාසය 1.2 — කේන්ද්‍රික ඛණ්ඩයක පරිමිතිය' : 'Exercise 1.2 — Perimeter of a Sector',
            sub: si ? 'අභ්‍යාසය 1.2 (ප්‍රශ්න 10)' : 'Ex 1.2 (10 Questions)',
            build: () => {
                const chosen = pickDistinct(sectorCombos, 10);
                return chosen.map(([r, ang]) => {
                    const arc = (2 * 22 * r * ang) / (7 * 360);
                    const perim = arc + 2 * r;
                    const svg = ggSectorSvg(r, ang, { stroke: '#1d4ed8', arcStroke: '#1d4ed8' });
                    return buildNumQ(si ? 'අභ්‍යාසය 1.2' : 'Exercise 1.2',
                        si ? `අරය ${r} cm සහ කේන්ද්‍ර කෝණය ${ang}° වූ කේන්ද්‍රික ඛණ්ඩයක මුළු පරිමිතිය cm කීයද? (π = 22/7)` : `Find the total perimeter of a sector with radius ${r} cm and angle ${ang}° (π = 22/7).`,
                        perim, 'cm',
                        si ? `පරිමිතිය = චාප දිග + 2r.` : `Perimeter = arc length + 2r.`,
                        si ? `${arc} + ${2 * r} = <b>${perim} cm</b>` : `Perimeter = <b>${perim} cm</b>`,
                        svg
                    );
                });
            }
        },
        {
            title: si ? 'අභ්‍යාසය 1.3 — සංයුක්ත තල රූපවල පරිමිතිය' : 'Exercise 1.3 — Composite Perimeters',
            sub: si ? 'අභ්‍යාසය 1.3 (ප්‍රශ්න 10)' : 'Ex 1.3 (10 Questions)',
            build: () => {
                const shapesPool = [
                    () => {
                        const L = pick([14, 18, 22, 26, 30]), r = pick([7, 14]), w = 2 * r;
                        const perim = 2 * L + (36 * r) / 7;
                        return buildNumQ(
                            si ? 'අභ්‍යාසය 1.3' : 'Exercise 1.3',
                            si ? `දිග ${L} cm සහ පළල ${w} cm වූ සෘජුකෝණාස්‍රයක එක් පළල පාදයකට අර්ධ වෘත්තයක් (180°) සම්බන්ධ කර ඇත. සංයුක්ත රූපයේ පරිමිතිය cm කීයද? (π = 22/7)`
                               : `A semicircle (180°) is attached to the ${w} cm side of a ${L} cm × ${w} cm rectangle. Find the outer perimeter in cm (π = 22/7).`,
                            perim, 'cm',
                            si ? `පිටත දාර = 2 × ${L} + 2 × ${r} + (22/7) × ${r}.` : `Outer edges = 2 × ${L} + 2 × ${r} + π × ${r}.`,
                            si ? `2(${L}) + ${w} + ${(22 * r) / 7} = <b>${perim} cm</b>` : `Perimeter = <b>${perim} cm</b>`,
                            ggCompositeShapeSvg('rect_semi', { L, r })
                        );
                    },
                    () => {
                        const L = pick([16, 20, 24, 28]), r = pick([7, 14]);
                        const perim = 2 * L + (11 * r) / 7;
                        return buildNumQ(
                            si ? 'අභ්‍යාසය 1.3' : 'Exercise 1.3',
                            si ? `${L} cm × ${r} cm සෘජුකෝණාස්‍රයක කෙළවරකින් අරය ${r} cm වූ වෘත්ත කාලක (90°) කේන්ද්‍රික ඛණ්ඩයක් කපා ඉවත් කර ඇත. ඉතිරි රූපයේ පරිමිතිය cm කීයද? (π = 22/7)`
                               : `A 90° quadrant of radius ${r} cm is cut out from a corner of a ${L} cm × ${r} cm rectangle. Find the remaining perimeter in cm (π = 22/7).`,
                            perim, 'cm',
                            si ? `පරිමිතිය = ${L} + ${r} + (${L} - ${r}) + (22/7) × ${r} × (90/360).` : `Perimeter = ${L} + ${r} + (${L} - ${r}) + arc(r=${r}, 90°).`,
                            si ? `2(${L}) + ${(11 * r) / 7} = <b>${perim} cm</b>` : `Perimeter = <b>${perim} cm</b>`,
                            ggCompositeShapeSvg('rect_cut_quad', { L, r })
                        );
                    },
                    () => {
                        const s = pick([14, 28]);
                        const perim = (25 * s) / 7;
                        return buildNumQ(
                            si ? 'අභ්‍යාසය 1.3' : 'Exercise 1.3',
                            si ? `පැත්තක දිග ${s} cm වූ සමපාද ත්‍රිකෝණයක පාදම මත විෂ්කම්භය ${s} cm වූ අර්ධ වෘත්තයක් පිටතින් සවි කර ඇත. සම්පූර්ණ රූපයේ පරිමිතිය cm කීයද? (π = 22/7)`
                               : `A semicircle of diameter ${s} cm is attached to the base of an equilateral triangle of side ${s} cm. Find the total perimeter in cm (π = 22/7).`,
                            perim, 'cm',
                            si ? `සමාන පාද දෙක (${s} + ${s}) + අර්ධ වෘත්ත චාපය [(22/7) × (${s}/2)].` : `Two sides (${s} + ${s}) + semicircle arc [(22/7) × (${s}/2)].`,
                            si ? `${2 * s} + ${(11 * s) / 7} = <b>${perim} cm</b>` : `Perimeter = <b>${perim} cm</b>`,
                            ggCompositeShapeSvg('tri_semi', { s })
                        );
                    },
                    () => {
                        const [R, r, ang] = pick([
                            [21, 14, 180],
                            [28, 7, 180],
                            [35, 7, 90],
                            [28, 14, 90],
                            [21, 7, 90],
                            [35, 14, 180]
                        ]);
                        const perim = (22 * ang * (R + r)) / (7 * 180) + 2 * (R - r);
                        return buildNumQ(
                            si ? 'අභ්‍යාසය 1.3' : 'Exercise 1.3',
                            si ? `කේන්ද්‍ර කෝණය ${ang}° වූ විශාල කේන්ද්‍රික ඛණ්ඩයකින් (අරය R = ${R} cm), එම කේන්ද්‍රයම ඇති කුඩා කේන්ද්‍රික ඛණ්ඩයක් (අරය r = ${r} cm) කපා ඉවත් කර ඇත. ඉතිරි පටි හැඩැති රූපයේ පරිමිතිය cm කීයද? (π = 22/7)`
                               : `A smaller concentric sector (radius r = ${r} cm) is cut out from a sector of radius R = ${R} cm and angle ${ang}°. Find the perimeter of the remaining band in cm (π = 22/7).`,
                            perim, 'cm',
                            si ? `පිටත චාපය + ඇතුළත චාපය + සෘජු පාද 2 × (${R} - ${r}).` : `Outer arc + Inner arc + 2 × (${R} - ${r}).`,
                            si ? `පරිමිතිය = <b>${perim} cm</b>` : `Perimeter = <b>${perim} cm</b>`,
                            ggCompositeShapeSvg('annular_sector', { R, r, ang })
                        );
                    },
                    () => {
                        const [s, ang] = pick([
                            [14, 90],
                            [28, 90],
                            [21, 180],
                            [35, 180]
                        ]);
                        const perim = 3 * s + (22 * s * ang) / (7 * 180);
                        return buildNumQ(
                            si ? 'අභ්‍යාසය 1.3' : 'Exercise 1.3',
                            si ? `පැත්තක දිග ${s} cm වූ සමචතුරස්‍රයක ඉහළ පාදයේ මැද ලක්ෂ්‍යයෙන්, අරය ${s} cm සහ කේන්ද්‍ර කෝණය ${ang}° වූ කේන්ද්‍රික ඛණ්ඩයක් පිටතින් ඇඳ ඇත. සංයුක්ත රූපයේ පරිමිතිය cm කීයද? (π = 22/7)`
                               : `A sector of radius ${s} cm and angle ${ang}° is drawn from the midpoint of the top side of a ${s} cm square. Find the composite perimeter in cm (π = 22/7).`,
                            perim, 'cm',
                            si ? `සමචතුරස්‍ර පාද 3 × ${s} + කේන්ද්‍රික ඛණ්ඩයේ චාප දිග.` : `3 square sides (${3 * s} cm) + sector arc length.`,
                            si ? `පරිමිතිය = <b>${perim} cm</b>` : `Perimeter = <b>${perim} cm</b>`,
                            ggCompositeShapeSvg('sq_sector', { s, ang })
                        );
                    }
                ];
                return Array.from({ length: 10 }, (_, idx) => shapesPool[idx % shapesPool.length]());
            }
        }
    ];
};

// ==================== L02: වර්ගමූලය (Square Root) ====================
G10_QUIZZES.L02 = function(lang) {
    const si = lang === 'si';
    const approxPool = [
        5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24,
        26, 28, 30, 32, 34, 38, 40, 43, 45, 50, 54, 58, 60, 67, 72, 75, 85, 92, 115
    ];
    return [
        {
            title: si ? '1. වර්ගමූල සන්නිකර්ෂණය' : '1. First Approximation of Square Roots',
            sub: si ? 'අභ්‍යාස 2.1 (ප්‍රශ්න 10)' : 'Ex 2.1 (10 Questions)',
            build: () => {
                const chosen = pickDistinct(approxPool, 10);
                return chosen.map(n => {
                    const ans = Number(Math.sqrt(n).toFixed(1));
                    return buildNumQ(
                        si ? 'අභ්‍යාසය 2.1' : 'Exercise 2.1',
                        si ? `√${n} හි පළමු දශමස්ථානයට සන්නිකර්ෂණය (ආසන්න අගය) සොයන්න.` : `Find the first approximation (to 1 d.p.) of √${n}.`,
                        ans, '',
                        si ? `${n} අසල ඇති පූර්ණ වර්ග දෙක සොයා දශම සංඛ්‍යා වර්ග කර පරීක්ෂා කරන්න.` : `Find the nearest perfect squares and test 1-decimal numbers.`,
                        si ? `(${ans})² = ${(ans * ans).toFixed(2)} ≈ ${n}. එබැවින් √${n} ≈ <b>${ans}</b>` : `√${n} ≈ <b>${ans}</b>`
                    );
                });
            }
        },
        {
            title: si ? '2. බෙදීමේ ක්‍රමය හා වගන්ති ගැටලු' : '2. Division Method & Applications',
            sub: si ? 'අභ්‍යාස 2.2 – 2.3 (ප්‍රශ්න 10)' : 'Ex 2.2 – 2.3 (10 Questions)',
            build: () => {
                const qs = [];
                const intRoots = pickDistinct([18, 21, 23, 26, 29, 32, 34, 37, 42, 47, 53, 58, 61, 67, 74], 5);
                for (const r of intRoots) {
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 2.2' : 'Exercise 2.2',
                        si ? `බෙදීමේ ක්‍රමයෙන් √${r * r} හි අගය සොයන්න.` : `Find √${r * r} using the division method.`,
                        r, '',
                        si ? `දකුණේ සිට ඉලක්කම් දෙක බැගින් යුගල කරන්න.` : `Pair digits in twos from the right.`,
                        si ? `√${r * r} = <b>${r}</b>` : `√${r * r} = <b>${r}</b>`
                    ));
                }
                const decRoots = pickDistinct([1.3, 1.4, 1.6, 1.8, 1.9, 2.3, 2.7, 3.2, 3.6, 4.5], 3);
                for (const d of decRoots) {
                    const sq = (d * d).toFixed(2);
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 2.2' : 'Exercise 2.2',
                        si ? `√${sq} හි අගය සොයන්න.` : `Find √${sq}.`,
                        d, '',
                        si ? `දශම තිත දෙපසට ඉලක්කම් දෙක බැගින් යුගල කරන්න.` : `Pair digits from the decimal point outward.`,
                        si ? `√${sq} = <b>${d}</b>` : `√${sq} = <b>${d}</b>`
                    ));
                }
                const sides = pickDistinct([14, 16, 18, 21, 24, 25, 28, 32, 35], 2);
                for (const side of sides) {
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 2.3' : 'Exercise 2.3',
                        si ? `වර්ගඵලය ${side * side} cm² වූ සමචතුරස්‍රයක පැත්තක දිග cm කීයද?` : `Find the side length of a square with area ${side * side} cm².`,
                        side, 'cm',
                        si ? `පැත්තක දිග = √(වර්ගඵලය).` : `Side = √(Area).`,
                        si ? `√${side * side} = <b>${side} cm</b>` : `<b>${side} cm</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L03: භාග (3 Exercises: 3.1, 3.2, 3.3) ====================
G10_QUIZZES.L03 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 3.1 — භාග ගුණ කිරීම හා බෙදීම' : 'Exercise 3.1 — Multiplication & Division of Fractions',
            sub: si ? 'අභ්‍යාසය 3.1 (ප්‍රශ්න 10)' : 'Ex 3.1 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const a = randInt(1, 5), b = randInt(a + 1, 8), c = randInt(1, 4), d = randInt(c + 1, 7);
                    const ans = fmtFrac(a * c, b * d);
                    const opts = makeDistinctOpts(ans, [fmtFrac(a + c, b + d), fmtFrac(a * d, b * c), fmtFrac(a * c + 1, b * d), fmtFrac(a * c, b * d + 1)], k => fmtFrac(a * c + k, b * d + 2 * k + 1));
                    qs.push(buildMcqQ(si ? 'අභ්‍යාසය 3.1' : 'Exercise 3.1',
                        si ? `ගුණ කර සුළු කරන්න: (${a}/${b}) × (${c}/${d})` : `Multiply and simplify: (${a}/${b}) × (${c}/${d})`,
                        opts, ans, si ? `ලවයෙන් ලවය ද හරයෙන් හරය ද ගුණ කරන්න.` : `Multiply numerators and denominators.`,
                        si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const a = randInt(1, 5), b = randInt(a + 1, 7), c = randInt(1, 4), d = randInt(c + 1, 7);
                    const ans = fmtFrac(a * d, b * c);
                    const opts = makeDistinctOpts(ans, [fmtFrac(a * c, b * d), fmtFrac(b * c, a * d), fmtFrac(a + d, b + c), fmtFrac(a * d + 1, b * c + 1)], k => fmtFrac(a * d + k, b * c + 2 * k + 1));
                    qs.push(buildMcqQ(si ? 'අභ්‍යාසය 3.1' : 'Exercise 3.1',
                        si ? `බෙදා සුළු කරන්න: (${a}/${b}) ÷ (${c}/${d})` : `Divide and simplify: (${a}/${b}) ÷ (${c}/${d})`,
                        opts, ans, si ? `දෙවන භාගයේ පරස්පරයෙන් ගුණ කරන්න.` : `Multiply by the reciprocal of the second fraction.`,
                        si ? `(${a}/${b}) × (${d}/${c}) = <b>${ans}</b>` : `<b>${ans}</b>`
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? 'අභ්‍යාසය 3.2 — BODMAS හා භාග' : 'Exercise 3.2 — Order of Operations (BODMAS)',
            sub: si ? 'අභ්‍යාසය 3.2 (ප්‍රශ්න 10)' : 'Ex 3.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const a = randInt(1, 3), b = pick([4, 5]), c = randInt(1, 2), d = 3, e = pick([2, 3]);
                const [sn, sd] = simpFrac(a * d * e + b * c, b * d * e);
                const ans = fmtFrac(sn, sd);
                const opts = makeDistinctOpts(ans, [fmtFrac(a * d + b * c, b * d), fmtFrac(sn + 1, sd), fmtFrac(a + c, b + d + e)], k => fmtFrac(sn + k, sd + 1));
                return buildMcqQ(si ? 'අභ්‍යාසය 3.2' : 'Exercise 3.2',
                    si ? `සුළු කරන්න: ${a}/${b} + (${c}/${d} × 1/${e})` : `Simplify: ${a}/${b} + (${c}/${d} × 1/${e})`,
                    opts, ans, si ? `පළමුව ගුණ කිරීම සිදු කර පසුව එකතු කරන්න.` : `Multiply first, then add.`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 3.3 — භාග වගන්ති ගැටළු' : 'Exercise 3.3 — Fraction Word Problems',
            sub: si ? 'අභ්‍යාසය 3.3 (ප්‍රශ්න 10)' : 'Ex 3.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const tot = pick([24, 36, 48, 60, 72, 84, 96]);
                const f1 = pick([1, 2]), d1 = 4, f2 = 1, d2 = 3;
                const rem = tot - (tot * f1) / d1 - (tot * f2) / d2;
                return buildNumQ(si ? 'අභ්‍යාසය 3.3' : 'Exercise 3.3',
                    si ? `රු. ${tot * 10} ක මුදලකින් ${f1}/${d1} ක් පොත් සඳහා ද ${f2}/${d2} ක් පෑන් සඳහා ද වැය කළේ නම් ඉතිරි මුදල රු. කීයද?` : `Of Rs. ${tot * 10}, ${f1}/${d1} is spent on books and ${f2}/${d2} on pens. How much remains (Rs.)?`,
                    rem * 10, 'Rs.',
                    si ? `වැය කළ කොටස් අඩු කරන්න.` : `Subtract both spent amounts from total.`,
                    si ? `ඉතිරිය = <b>රු. ${rem * 10}</b>` : `Remaining = <b>Rs. ${rem * 10}</b>`
                );
            })
        }
    ];
};

// ==================== L04: ද්විපද ප්‍රකාශන (3 Exercises: 4.1, 4.2, 4.3) ====================
G10_QUIZZES.L04 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 4.1 — ද්විපද ප්‍රකාශන ගුණිතය' : 'Exercise 4.1 — Product of Two Binomials',
            sub: si ? 'අභ්‍යාසය 4.1 (ප්‍රශ්න 10)' : 'Ex 4.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const a = randInt(1, 6), b = randInt(a + 1, 9);
                const ans = `x² + ${a + b}x + ${a * b}`;
                return buildMcqQ(si ? 'අභ්‍යාසය 4.1' : 'Exercise 4.1',
                    si ? `ප්‍රසාරණය කරන්න: (x + ${a})(x + ${b})` : `Expand: (x + ${a})(x + ${b})`,
                    [ans, `x² + ${a * b}x + ${a + b}`, `x² + ${a + b}x − ${a * b}`, `x² + ${a + b + 1}x + ${a * b}`],
                    ans, si ? `(x + a)(x + b) = x² + (a+b)x + ab.` : `(x + a)(x + b) = x² + (a+b)x + ab.`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 4.2 — ද්විපද ප්‍රකාශනයක වර්ගය' : 'Exercise 4.2 — Square of a Binomial',
            sub: si ? 'අභ්‍යාසය 4.2 (ප්‍රශ්න 10)' : 'Ex 4.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const a = randInt(2, 9), sign = i % 2 === 0 ? '+' : '−';
                const ans = i % 2 === 0 ? `x² + ${2 * a}x + ${a * a}` : `x² − ${2 * a}x + ${a * a}`;
                return buildMcqQ(si ? 'අභ්‍යාසය 4.2' : 'Exercise 4.2',
                    si ? `ප්‍රසාරණය කරන්න: (x ${sign} ${a})²` : `Expand: (x ${sign} ${a})²`,
                    [ans, `x² ${sign} ${a}x + ${a * a}`, `x² ${sign} ${a * a}`, `x² ${sign === '+' ? '−' : '+'} ${2 * a}x + ${a * a}`],
                    ans, si ? `(a ± b)² = a² ± 2ab + b².` : `(a ± b)² = a² ± 2ab + b².`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 4.3 — සංඛ්‍යාත්මක යෙදීම්' : 'Exercise 4.3 — Numerical Applications',
            sub: si ? 'අභ්‍යාසය 4.3 (ප්‍රශ්න 10)' : 'Ex 4.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const base = pick([20, 30, 40, 50, 100]), d = randInt(1, 4);
                const n = i % 2 === 0 ? base + d : base - d;
                return buildNumQ(si ? 'අභ්‍යාසය 4.3' : 'Exercise 4.3',
                    si ? `ද්විපද ප්‍රසාරණය භාවිතයෙන් ${n}² හි අගය සොයන්න.` : `Evaluate ${n}² using binomial expansion.`,
                    n * n, '',
                    si ? `${n} = ${base} ${i % 2 === 0 ? '+' : '−'} ${d} ලෙස ලියා වර්ග කරන්න.` : `Write ${n} = ${base} ${i % 2 === 0 ? '+' : '−'} ${d} and square.`,
                    si ? `${n}² = <b>${n * n}</b>` : `${n}² = <b>${n * n}</b>`
                );
            })
        }
    ];
};

// ==================== L05: ත්‍රිකෝණ අංගසාම්‍යය (3 Exercises: 5.1, 5.2, 5.3) ====================
G10_QUIZZES.L05 = function(lang) {
    const si = lang === 'si';
    const triPairs = [['ABC', 'PQR'], ['XYZ', 'LMN'], ['DEF', 'UVW'], ['KLM', 'RST'], ['PQR', 'STU']];
    const sasOpts = si ? ['පා.කෝ.පා. (SAS)', 'කෝ.කෝ.පා. (AAS)', 'පා.පා.පා. (SSS)', 'ක.පා. (RHS)'] : ['SAS', 'AAS', 'SSS', 'RHS'];
    return [
        {
            title: si ? 'අභ්‍යාසය 5.1 — පා.කෝ.පා. හා කෝ.කෝ.පා.' : 'Exercise 5.1 — SAS & AAS Congruence',
            sub: si ? 'අභ්‍යාසය 5.1 (ප්‍රශ්න 10)' : 'Ex 5.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const [t1, t2] = pick(triPairs);
                const s1 = randInt(5, 12), s2 = randInt(6, 14), ang = randInt(35, 80), ang2 = randInt(30, 65);
                if (i % 2 === 0) {
                    const qSi = `△${t1} හා △${t2} හි ${t1[0]}${t1[1]} = ${t2[0]}${t2[1]} = ${s1} cm, ${t1[0]}${t1[2]} = ${t2[0]}${t2[2]} = ${s2} cm සහ ∠${t1[1]}${t1[0]}${t1[2]} = ∠${t2[1]}${t2[0]}${t2[2]} = ${ang}° නම් අංගසාම්‍ය අවස්ථාව කුමක්ද?`;
                    const qEn = `In △${t1} and △${t2}, ${t1[0]}${t1[1]} = ${t2[0]}${t2[1]} = ${s1} cm, ${t1[0]}${t1[2]} = ${t2[0]}${t2[2]} = ${s2} cm, and ∠${t1[1]}${t1[0]}${t1[2]} = ∠${t2[1]}${t2[0]}${t2[2]} = ${ang}°. Which congruence case applies?`;
                    return buildMcqQ(si ? 'අභ්‍යාසය 5.1' : 'Exercise 5.1', si ? qSi : qEn, sasOpts, sasOpts[0],
                        si ? `පාද 2 සහ අන්තර්ගත කෝණය සමාන වේ.` : `Two sides and included angle are equal.`,
                        si ? `<b>${sasOpts[0]}</b>` : `<b>${sasOpts[0]}</b>`
                    );
                }
                const qSi = `△${t1} හා △${t2} හි ∠${t1[0]} = ∠${t2[0]} = ${ang}°, ∠${t1[1]} = ∠${t2[1]} = ${ang2}° සහ ${t1[1]}${t1[2]} = ${t2[1]}${t2[2]} = ${s1} cm නම් අංගසාම්‍ය අවස්ථාව කුමක්ද?`;
                const qEn = `In △${t1} and △${t2}, ∠${t1[0]} = ∠${t2[0]} = ${ang}°, ∠${t1[1]} = ∠${t2[1]} = ${ang2}°, and ${t1[1]}${t1[2]} = ${t2[1]}${t2[2]} = ${s1} cm. Which congruence case applies?`;
                return buildMcqQ(si ? 'අභ්‍යාසය 5.1' : 'Exercise 5.1', si ? qSi : qEn, sasOpts, sasOpts[1],
                    si ? `කෝණ 2 හා අනුරූප පාදයක් සමාන වේ.` : `Two angles and a corresponding side are equal.`,
                    si ? `<b>${sasOpts[1]}</b>` : `<b>${sasOpts[1]}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 5.2 — පා.පා.පා. හා ක.පා.' : 'Exercise 5.2 — SSS & RHS Congruence',
            sub: si ? 'අභ්‍යාසය 5.2 (ප්‍රශ්න 10)' : 'Ex 5.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const [t1, t2] = pick(triPairs);
                const s1 = randInt(4, 9), s2 = randInt(6, 11), s3 = randInt(7, 13);
                if (i % 2 === 0) {
                    const hyp = randInt(10, 17), leg = randInt(5, 9);
                    const qSi = `සෘජුකෝණී △${t1} හා △${t2} හි ∠${t1[1]} = ∠${t2[1]} = 90°, කර්ණය ${t1[0]}${t1[2]} = ${t2[0]}${t2[2]} = ${hyp} cm සහ ${t1[0]}${t1[1]} = ${t2[0]}${t2[1]} = ${leg} cm නම් අංගසාම්‍ය අවස්ථාව කුමක්ද?`;
                    const qEn = `In right triangles △${t1} and △${t2} (∠${t1[1]} = ∠${t2[1]} = 90°), hypotenuse ${t1[0]}${t1[2]} = ${t2[0]}${t2[2]} = ${hyp} cm and ${t1[0]}${t1[1]} = ${t2[0]}${t2[1]} = ${leg} cm. Which congruence case?`;
                    return buildMcqQ(si ? 'අභ්‍යාසය 5.2' : 'Exercise 5.2', si ? qSi : qEn, sasOpts, sasOpts[3],
                        si ? `සෘජුකෝණය, කර්ණය, පාදය.` : `Right angle, Hypotenuse, Side.`,
                        si ? `<b>${sasOpts[3]}</b>` : `<b>${sasOpts[3]}</b>`
                    );
                }
                const qSi = `△${t1} හා △${t2} හි ${t1[0]}${t1[1]} = ${t2[0]}${t2[1]} = ${s1} cm, ${t1[1]}${t1[2]} = ${t2[1]}${t2[2]} = ${s2} cm සහ ${t1[0]}${t1[2]} = ${t2[0]}${t2[2]} = ${s3} cm නම් අංගසාම්‍ය අවස්ථාව කුමක්ද?`;
                const qEn = `In △${t1} and △${t2}, ${t1[0]}${t1[1]} = ${t2[0]}${t2[1]} = ${s1} cm, ${t1[1]}${t1[2]} = ${t2[1]}${t2[2]} = ${s2} cm, and ${t1[0]}${t1[2]} = ${t2[0]}${t2[2]} = ${s3} cm. Which congruence case?`;
                return buildMcqQ(si ? 'අභ්‍යාසය 5.2' : 'Exercise 5.2', si ? qSi : qEn, sasOpts, sasOpts[2],
                    si ? `අනුරූප පාද 3 ම සමාන වේ.` : `All 3 corresponding sides are equal.`,
                    si ? `<b>${sasOpts[2]}</b>` : `<b>${sasOpts[2]}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 5.3 — අංගසාම්‍ය අනුමේය' : 'Exercise 5.3 — Congruence Riders',
            sub: si ? 'අභ්‍යාසය 5.3 (ප්‍රශ්න 10)' : 'Ex 5.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, (_, i) => {
                const [t1, t2] = pick(triPairs);
                if (i % 2 === 0) {
                    const ang = randInt(35, 82);
                    return buildNumQ(si ? 'අභ්‍යාසය 5.3' : 'Exercise 5.3',
                        si ? `△${t1} ≡ △${t2} වන අතර ∠${t1[0]} = ${ang}° නම්, අනුරූප කෝණය වන ∠${t2[0]} අංශක කීයද?` : `If △${t1} ≡ △${t2} and ∠${t1[0]} = ${ang}°, find ∠${t2[0]}.`,
                        ang, '°', si ? `අංගසම ත්‍රිකෝණවල අනුරූප කෝණ සමාන වේ.` : `Corresponding angles of congruent triangles are equal.`,
                        si ? `∠${t2[0]} = <b>${ang}°</b>` : `∠${t2[0]} = <b>${ang}°</b>`
                    );
                }
                const side = randInt(6, 18);
                return buildNumQ(si ? 'අභ්‍යාසය 5.3' : 'Exercise 5.3',
                    si ? `△${t1} ≡ △${t2} වේ. ${t1[0]}${t1[2]} = ${side} cm නම්, ${t2[0]}${t2[2]} හි දිග cm කීයද?` : `If △${t1} ≡ △${t2} and ${t1[0]}${t1[2]} = ${side} cm, find ${t2[0]}${t2[2]}.`,
                    side, 'cm', si ? `අංගසම ත්‍රිකෝණවල අනුරූප පාද සමාන වේ.` : `Corresponding sides of congruent triangles are equal.`,
                    si ? `${t2[0]}${t2[2]} = <b>${side} cm</b>` : `${t2[0]}${t2[2]} = <b>${side} cm</b>`
                );
            })
        }
    ];
};

// ==================== L06: වර්ගඵලය (Area) ====================
G10_QUIZZES.L06 = function(lang) {
    const si = lang === 'si';
    const areaCombos = [
        [7, 90], [7, 180], [7, 270],
        [14, 45], [14, 90], [14, 135], [14, 180], [14, 270],
        [21, 30], [21, 60], [21, 90], [21, 120], [21, 150], [21, 180], [21, 240],
        [28, 45], [28, 90], [28, 135], [35, 72], [35, 144]
    ];
    return [
        {
            title: si ? '1. කේන්ද්‍රික ඛණ්ඩයක වර්ගඵලය' : '1. Area of a Sector',
            sub: si ? 'අභ්‍යාස 6.1 (ප්‍රශ්න 10)' : 'Ex 6.1 (10 Questions)',
            build: () => {
                const chosen = pickDistinct(areaCombos, 10);
                return chosen.map(([r, ang], i) => {
                    const area = (22 * r * r * ang) / (7 * 360);
                    if (i < 6) {
                        return buildNumQ(
                            si ? 'අභ්‍යාසය 6.1' : 'Exercise 6.1',
                            si ? `අරය ${r} cm සහ කේන්ද්‍ර කෝණය ${ang}° වූ කේන්ද්‍රික ඛණ්ඩයක වර්ගඵලය cm² කීයද? (π = 22/7)` : `Find the area of a sector with radius ${r} cm and angle ${ang}° (π = 22/7).`,
                            area, 'cm²',
                            si ? `වර්ගඵලය = πr² × (${ang}/360).` : `Area = πr² × (${ang}/360).`,
                            si ? `(22/7) × ${r} × ${r} × (${ang}/360) = <b>${area} cm²</b>` : `Area = <b>${area} cm²</b>`,
                            ggSectorSvg(r, ang, { fill: 'rgba(59, 130, 246, 0.22)' })
                        );
                    }
                    return buildNumQ(
                        si ? 'අභ්‍යාසය 6.1' : 'Exercise 6.1',
                        si ? `වර්ගඵලය ${area} cm² සහ අරය ${r} cm වූ කේන්ද්‍රික ඛණ්ඩයක කේන්ද්‍ර කෝණය අංශක කීයද? (π = 22/7)` : `A sector of radius ${r} cm has area ${area} cm². Find its angle in degrees (π = 22/7).`,
                        ang, '°',
                        si ? `(22/7) × ${r}² × (θ/360) = ${area} විසඳන්න.` : `Solve πr² × (θ/360) = ${area}.`,
                        si ? `θ = <b>${ang}°</b>` : `θ = <b>${ang}°</b>`,
                        ggSectorSvg(r, ang, { hideAng: true, fill: 'rgba(59, 130, 246, 0.22)' })
                    );
                });
            }
        },
        {
            title: si ? '2. සංයුක්ත තල රූපවල වර්ගඵලය' : '2. Area of Composite Plane Figures',
            sub: si ? 'අභ්‍යාස 6.2 (ප්‍රශ්න 10)' : 'Ex 6.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const L = randInt(16, 30), r = pick([7, 14]);
                    const rectA = L * (2 * r), semiA = (22 * r * r) / 14;
                    const ans = rectA + semiA;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 6.2' : 'Exercise 6.2',
                        si ? `දිග ${L} cm සහ පළල ${2 * r} cm වූ සෘජුකෝණාස්‍රයක එක් පළල පාදයකට අර්ධ වෘත්තයක් සම්බන්ධ කර ඇත. මුළු වර්ගඵලය cm² කීයද? (π = 22/7)` : `A semicircle is joined to the ${2 * r} cm side of a ${L} cm × ${2 * r} cm rectangle. Find total area (π = 22/7).`,
                        ans, 'cm²',
                        si ? `සෘජුකෝණාස්‍ර වර්ගඵලය + අර්ධ වෘත්ත වර්ගඵලය (r = ${r}).` : `Rectangle area + Semicircle area (r = ${r}).`,
                        si ? `${rectA} + ${semiA} = <b>${ans} cm²</b>` : `<b>${ans} cm²</b>`,
                        ggCompositeRectSemiSvg(L, r, false)
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const r = pick([7, 14]), L = randInt(r + 8, r + 22);
                    const rectA = L * r, quadA = (22 * r * r) / 28;
                    const ans = rectA - quadA;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 6.2' : 'Exercise 6.2',
                        si ? `${L} cm × ${r} cm සෘජුකෝණාස්‍රාකාර තහඩුවකින් අරය ${r} cm වූ වෘත්ත කාලක (90°) කොටසක් කපා ඉවත් කළහොත් ඉතිරි වර්ගඵලය cm² කීයද? (π = 22/7)` : `A quarter circle of radius ${r} cm is cut out from a ${L} cm × ${r} cm rectangle. Find the remaining area (π = 22/7).`,
                        ans, 'cm²',
                        si ? `සෘජුකෝණාස්‍ර වර්ගඵලයෙන් (${rectA}) වෘත්ත කාලේ වර්ගඵලය (${quadA}) අඩු කරන්න.` : `Subtract quarter circle area (${quadA}) from rectangle area (${rectA}).`,
                        si ? `${rectA} - ${quadA} = <b>${ans} cm²</b>` : `<b>${ans} cm²</b>`,
                        ggCompositeRectSemiSvg(L, r, true)
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L07: වර්ගජ ප්‍රකාශනවල සාධක (3 Exercises: 7.1, 7.2, 7.3) ====================
G10_QUIZZES.L07 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? 'අභ්‍යාසය 7.1 — x² + bx + c සාධක' : 'Exercise 7.1 — Factoring x² + bx + c',
            sub: si ? 'අභ්‍යාසය 7.1 (ප්‍රශ්න 10)' : 'Ex 7.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const p = randInt(1, 6), q = randInt(p + 1, 8);
                const ans = `(x + ${p})(x + ${q})`;
                return buildMcqQ(si ? 'අභ්‍යාසය 7.1' : 'Exercise 7.1',
                    si ? `සාධක සොයන්න: x² + ${p + q}x + ${p * q}` : `Factorize: x² + ${p + q}x + ${p * q}`,
                    [ans, `(x − ${p})(x − ${q})`, `(x + ${p})(x − ${q})`, `(x + ${p + 1})(x + ${q})`],
                    ans, si ? `ගුණිතය ${p * q} සහ ඓක්‍යය ${p + q} වන සංඛ්‍යා 2 සොයන්න.` : `Find two numbers with product ${p * q} and sum ${p + q}.`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 7.2 — ax² + bx + c සාධක' : 'Exercise 7.2 — Factoring ax² + bx + c',
            sub: si ? 'අභ්‍යාසය 7.2 (ප්‍රශ්න 10)' : 'Ex 7.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const p = randInt(1, 5), q = randInt(1, 6);
                const b = 2 * q + p, c = p * q;
                const ans = `(2x + ${p})(x + ${q})`;
                const opts = makeDistinctOpts(ans, [`(2x + ${q})(x + ${p + 1})`, `(x + ${p})(x + ${q})`, `(2x − ${p})(x − ${q})`], k => `(2x + ${p + k})(x + ${q})`);
                return buildMcqQ(si ? 'අභ්‍යාසය 7.2' : 'Exercise 7.2',
                    si ? `සාධක සොයන්න: 2x² + ${b}x + ${c}` : `Factorize: 2x² + ${b}x + ${c}`,
                    opts, ans, si ? `2x² + ${2 * q}x + ${p}x + ${c} ලෙස මැද පදය බෙදා සාධක වෙන් කරන්න.` : `Split middle term into ${2 * q}x + ${p}x.`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 7.3 — වර්ග දෙකක අන්තරය' : 'Exercise 7.3 — Difference of Two Squares',
            sub: si ? 'අභ්‍යාසය 7.3 (ප්‍රශ්න 10)' : 'Ex 7.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const k = randInt(2, 12);
                const ans = `(x − ${k})(x + ${k})`;
                return buildMcqQ(si ? 'අභ්‍යාසය 7.3' : 'Exercise 7.3',
                    si ? `සාධක සොයන්න: x² − ${k * k}` : `Factorize: x² − ${k * k}`,
                    [ans, `(x − ${k})²`, `(x + ${k})²`, `(x − ${k * k})(x + 1)`],
                    ans, si ? `a² − b² = (a − b)(a + b).` : `a² − b² = (a − b)(a + b).`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        }
    ];
};

// ==================== L08: ත්‍රිකෝණ I (Triangles I) ====================
G10_QUIZZES.L08 = function(lang) {
    const si = lang === 'si';
    const ratiosPool = [
        [2, 3, 4, 20], [1, 2, 3, 30], [1, 3, 5, 20], [2, 2, 5, 20], [1, 4, 4, 20],
        [1, 2, 6, 20], [1, 3, 6, 18], [2, 3, 5, 18], [3, 4, 5, 15], [1, 1, 4, 30],
        [2, 3, 7, 15]
    ];
    return [
        {
            title: si ? '1. ත්‍රිකෝණයක බාහිර කෝණ ප්‍රමේයය' : '1. Exterior Angle Theorem',
            sub: si ? 'අභ්‍යාස 8.1 – 8.2 (ප්‍රශ්න 10)' : 'Ex 8.1 – 8.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const a = randInt(35, 75), b = randInt(30, 75), ext = a + b;
                    const c = 180 - ext;
                    const svg = ggTriangleSvg(b, c, { extD: 'D', lblA: `${a}°`, lblB: `${b}°`, extLbl: '?' });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 8.1' : 'Exercise 8.1',
                        si ? `ABC ත්‍රිකෝණයේ BC පාදය D තෙක් දික් කර ඇත. ∠BAC = ${a}° සහ ∠ABC = ${b}° නම් බාහිර කෝණය ∠ACD කීයද?` : `In ΔABC, BC is produced to D. If ∠BAC = ${a}° and ∠ABC = ${b}°, find exterior angle ∠ACD.`,
                        ext, '°',
                        si ? `බාහිර කෝණය = අභ්‍යන්තර සම්මුඛ කෝණ දෙකේ ඓක්‍යය.` : `Exterior angle = sum of the two interior opposite angles.`,
                        si ? `∠ACD = ${a}° + ${b}° = <b>${ext}°</b>` : `∠ACD = <b>${ext}°</b>`,
                        svg
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const ext = randInt(105, 145), a = randInt(35, 75), b = ext - a;
                    const c = 180 - ext;
                    const svg = ggTriangleSvg(b, c, { extD: 'D', lblA: `${a}°`, lblB: '?', extLbl: `${ext}°` });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 8.1' : 'Exercise 8.1',
                        si ? `ත්‍රිකෝණයක බාහිර කෝණය ${ext}° වන අතර එක් අභ්‍යන්තර සම්මුඛ කෝණයක් ${a}° වේ. අනෙක් අභ්‍යන්තර සම්මුඛ කෝණය කීයද?` : `An exterior angle of a triangle is ${ext}° and one interior opposite angle is ${a}°. Find the other.`,
                        b, '°',
                        si ? `${ext}° - ${a}° ගණනය කරන්න.` : `Subtract ${a}° from ${ext}°.`,
                        si ? `${ext}° - ${a}° = <b>${b}°</b>` : `<b>${b}°</b>`,
                        svg
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. අභ්‍යන්තර කෝණ ප්‍රමේයය (180°) හා අනුපාත' : '2. Interior Angles Sum & Ratios',
            sub: si ? 'අභ්‍යාස 8.3 – 8.4 (ප්‍රශ්න 10)' : 'Ex 8.3 – 8.4 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const a = randInt(35, 72), b = randInt(38, 72), c = 180 - a - b;
                    const svg = ggTriangleSvg(b, c, { lblA: `${a}°`, lblB: `${b}°`, lblC: '?' });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 8.3' : 'Exercise 8.3',
                        si ? `ත්‍රිකෝණයක කෝණ දෙකක් ${a}° සහ ${b}° වේ. තුන්වන කෝණය කීයද?` : `Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`,
                        c, '°',
                        si ? `ත්‍රිකෝණයක අභ්‍යන්තර කෝණ ඓක්‍යය 180° වේ.` : `Interior angles sum to 180°.`,
                        si ? `180° - (${a}° + ${b}°) = <b>${c}°</b>` : `<b>${c}°</b>`,
                        svg
                    ));
                }
                const pickedRatios = pickDistinct(ratiosPool, 5);
                for (const [r1, r2, r3, k] of pickedRatios) {
                    const largest = r3 * k;
                    const svg = ggTriangleSvg(r2 * k, r3 * k, { lblA: `${r1}x`, lblB: `${r2}x`, lblC: `${r3}x` });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 8.3' : 'Exercise 8.3',
                        si ? `ත්‍රිකෝණයක අභ්‍යන්තර කෝණ ${r1} : ${r2} : ${r3} අනුපාතයට පවතී. විශාලතම කෝණයේ අගය අංශක කීයද?` : `The angles of a triangle are in the ratio ${r1} : ${r2} : ${r3}. Find the largest angle.`,
                        largest, '°',
                        si ? `මුළු කොටස් ගණන ${r1 + r2 + r3} = 180° වේ.` : `Total parts ${r1 + r2 + r3} = 180°.`,
                        si ? `1 කොටස = ${k}° ⇒ විශාලතම කෝණය = ${r3} × ${k}° = <b>${largest}°</b>` : `Largest = <b>${largest}°</b>`,
                        svg
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L09: ත්‍රිකෝණ II (Triangles II - Isosceles) ====================
G10_QUIZZES.L09 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? '1. සමද්විපාද ත්‍රිකෝණ ප්‍රමේයය' : '1. Isosceles Triangle Theorem',
            sub: si ? 'අභ්‍යාස 9.1 – 9.2 (ප්‍රශ්න 10)' : 'Ex 9.1 – 9.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const base = randInt(35, 78), vertex = 180 - 2 * base;
                    const svg = ggTriangleSvg(base, base, { iso: true, lblB: `${base}°`, lblA: '?' });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 9.1' : 'Exercise 9.1',
                        si ? `AB = AC වන ABC සමද්විපාද ත්‍රිකෝණයේ ∠ABC = ${base}° නම් ශීර්ෂ කෝණය ∠BAC කීයද?` : `In isosceles ΔABC (AB = AC), ∠ABC = ${base}°. Find ∠BAC.`,
                        vertex, '°',
                        si ? `සමාන පාදවලට සම්මුඛ කෝණ සමාන බැවින් ∠ACB = ${base}° වේ.` : `Base angles are equal (∠ACB = ${base}°).`,
                        si ? `∠BAC = 180° - 2(${base}°) = <b>${vertex}°</b>` : `∠BAC = <b>${vertex}°</b>`,
                        svg
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const vertex = pick([30, 40, 50, 70, 80, 100, 110, 120]);
                    const base = (180 - vertex) / 2;
                    const svg = ggTriangleSvg(base, base, { iso: true, labels: ['P', 'Q', 'R'], lblA: `${vertex}°`, lblB: '?' });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 9.1' : 'Exercise 9.1',
                        si ? `PQ = PR වන PQR සමද්විපාද ත්‍රිකෝණයේ ∠QPR = ${vertex}° නම් ∠PQR කීයද?` : `In isosceles ΔPQR (PQ = PR), ∠QPR = ${vertex}°. Find ∠PQR.`,
                        base, '°',
                        si ? `(180° - ${vertex}°) ÷ 2 ගණනය කරන්න.` : `Compute (180° - ${vertex}°) ÷ 2.`,
                        si ? `∠PQR = (180° - ${vertex}°)/2 = <b>${base}°</b>` : `∠PQR = <b>${base}°</b>`,
                        svg
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. සමද්විපාද ප්‍රමේයයේ විලෝමය' : '2. Converse of Isosceles Theorem',
            sub: si ? 'අභ්‍යාස 9.3 (ප්‍රශ්න 10)' : 'Ex 9.3 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const base = randInt(40, 75), side = randInt(6, 18);
                    const svg = ggTriangleSvg(base, base, { lblB: `${base}°`, lblC: `${base}°` });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 9.3' : 'Exercise 9.3',
                        si ? `ABC ත්‍රිකෝණයේ ∠B = ∠C = ${base}° සහ AB = ${side} cm නම් AC හි දිග cm කීයද?` : `In ΔABC, ∠B = ∠C = ${base}° and AB = ${side} cm. Find AC.`,
                        side, 'cm',
                        si ? `සමාන කෝණවලට සම්මුඛව පිහිටන පාද සමාන වේ.` : `Sides opposite equal angles are equal.`,
                        si ? `∠B = ∠C බැවින් AC = AB = <b>${side} cm</b>` : `AC = AB = <b>${side} cm</b>`,
                        svg
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const a = randInt(45, 70), b = 180 - 2 * a;
                    const side = randInt(7, 16);
                    const svg = ggTriangleSvg(a, a, { labels: ['Q', 'P', 'R'], lblB: `${b}°`, lblA: `${a}°` });
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 9.3' : 'Exercise 9.3',
                        si ? `PQR ත්‍රිකෝණයේ ∠P = ${b}° සහ ∠Q = ${a}° වේ. PQ = ${side} cm නම් QR හි දිග cm කීයද?` : `In ΔPQR, ∠P = ${b}° and ∠Q = ${a}°. If PQ = ${side} cm, find QR.`,
                        side, 'cm',
                        si ? `පළමුව ∠R = 180° - (${b}° + ${a}°) = ${a}° බව සොයන්න.` : `Find ∠R = ${a}° first, so ∠Q = ∠R.`,
                        si ? `∠Q = ∠R = ${a}° බැවින් QR = PQ = <b>${side} cm</b>` : `QR = PQ = <b>${side} cm</b>`,
                        svg
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L10: ප්‍රතිලෝම සමානුපාත (Inverse Proportion) ====================
G10_QUIZZES.L10 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? '1. මිනිස් දින හා ප්‍රතිලෝම සමානුපාත' : '1. Man-Days & Inverse Proportion',
            sub: si ? 'අභ්‍යාස 10.1 (ප්‍රශ්න 10)' : 'Ex 10.1 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const m1 = pick([4, 6, 8, 10, 12]), d1 = pick([6, 9, 12, 15]), m2 = pick([3, 4, 12]);
                    if ((m1 * d1) % m2 !== 0) {
                        const total = m1 * d1;
                        qs.push(buildNumQ(
                            si ? 'අභ්‍යාසය 10.1' : 'Exercise 10.1',
                            si ? `මිනිසුන් ${m1} දෙනෙකුට වැඩක් නිම කිරීමට දින ${d1}ක් ගත වේ. මිනිසුන් 2 දෙනෙකුට එම වැඩය නිම කිරීමට දින කීයක් ගතවේද?` : `${m1} workers complete a task in ${d1} days. How many days for 2 workers?`,
                            total / 2, si ? 'දින' : 'days',
                            si ? `මුළු වැඩ ප්‍රමාණය = ${m1} × ${d1} මිනිස් දින.` : `Total work = ${m1} × ${d1} man-days.`,
                            si ? `${total} ÷ 2 = <b>${total / 2}</b>` : `<b>${total / 2} days</b>`
                        ));
                    } else {
                        const d2 = (m1 * d1) / m2;
                        qs.push(buildNumQ(
                            si ? 'අභ්‍යාසය 10.1' : 'Exercise 10.1',
                            si ? `මිනිසුන් ${m1} දෙනෙකුට වැඩක් නිම කිරීමට දින ${d1}ක් ගත වේ. මිනිසුන් ${m2} දෙනෙකුට එම වැඩය නිම කිරීමට දින කීයක් ගතවේද?` : `${m1} workers finish a job in ${d1} days. How many days will ${m2} workers take?`,
                            d2, si ? 'දින' : 'days',
                            si ? `මිනිසුන් ගණන × දින ගණන = නියතයකි.` : `Workers × Days = constant.`,
                            si ? `(${m1} × ${d1}) ÷ ${m2} = <b>${d2}</b>` : `<b>${d2} days</b>`
                        ));
                    }
                }
                for (let i = 0; i < 5; i++) {
                    const m1 = 10, d1 = randInt(8, 16), worked = pick([2, 4]);
                    const remWork = m1 * (d1 - worked);
                    const m2 = 20;
                    const remDays = remWork / m2;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 10.1' : 'Exercise 10.1',
                        si ? `මිනිසුන් ${m1} දෙනෙකුට දින ${d1}කින් නිම කළ හැකි වැඩක්, දින ${worked}කට පසු මිනිසුන් ${m2} දෙනෙකු යොදා අවසන් කරයි. ඉතිරි වැඩය නිම කිරීමට තව දින කීයක් ගතවේද?` : `A job takes ${m1} workers ${d1} days. After ${worked} days, ${m2} workers finish the rest. How many more days are needed?`,
                        remDays, si ? 'දින' : 'days',
                        si ? `ඉතිරි වැඩ ප්‍රමාණය = ${m1} × (${d1} - ${worked}) මිනිස් දින.` : `Remaining work = ${m1} × (${d1} - ${worked}) man-days.`,
                        si ? `ඉතිරි වැඩ = ${remWork}<br>දින = ${remWork} ÷ ${m2} = <b>${remDays}</b>` : `<b>${remDays} days</b>`
                    ));
                }
                return qs;
            }
        },
        {
            title: si ? '2. ප්‍රතිලෝම සමානුපාත වීජීය ආකාරය (xy = k)' : '2. Algebraic Form (xy = k)',
            sub: si ? 'අභ්‍යාස 10.2 (ප්‍රශ්න 10)' : 'Ex 10.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const k = pick([24, 36, 48, 60, 72]);
                    const x1 = pick([3, 4, 6]), y1 = k / x1;
                    const x2 = pick([2, 12]), y2 = k / x2;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 10.2' : 'Exercise 10.2',
                        si ? `x සහ y ප්‍රතිලෝමව සමානුපාතික වේ (xy = k). x = ${x1} විට y = ${y1} නම්, x = ${x2} විට y හි අගය කීයද?` : `x and y are inversely proportional. If y = ${y1} when x = ${x1}, find y when x = ${x2}.`,
                        y2, '',
                        si ? `k = ${x1} × ${y1} = ${k}.` : `k = ${x1} × ${y1} = ${k}.`,
                        si ? `y = ${k} ÷ ${x2} = <b>${y2}</b>` : `y = <b>${y2}</b>`
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const add = randInt(2, 6);
                    const d1 = 9, d2 = 6;
                    const x = 2 * add;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 10.2' : 'Exercise 10.2',
                        si ? `මිනිසුන් කණ්ඩායමකට වැඩක් නිම කිරීමට දින ${d1}ක් ගත විය. තවත් මිනිසුන් ${add} දෙනෙකු බඳවා ගත් විට එය දින ${d2}කින් නිම විය. මුල් කණ්ඩායමේ සිටි මිනිසුන් ගණන කීයද?` : `A team finishes a job in ${d1} days. Adding ${add} more workers finishes it in ${d2} days. Find the original number of workers.`,
                        x, '',
                        si ? `9x = 6(x + ${add}) සමීකරණය විසඳන්න.` : `Solve 9x = 6(x + ${add}).`,
                        si ? `9x = 6x + ${6 * add} ⇒ 3x = ${6 * add} ⇒ x = <b>${x}</b>` : `x = <b>${x}</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L11: දත්ත නිරූපණය (Data Representation - Pie Charts) ====================
G10_QUIZZES.L11 = function(lang) {
    const si = lang === 'si';
    return [
        {
            title: si ? '1. වට ප්‍රස්තාරයක කේන්ද්‍ර කෝණ සෙවීම' : '1. Finding Sector Angles in Pie Charts',
            sub: si ? 'අභ්‍යාස 11.1 (ප්‍රශ්න 10)' : 'Ex 11.1 (10 Questions)',
            build: () => {
                const totals = [60, 90, 120, 180, 360, 720];
                return Array.from({ length: 10 }, () => {
                    const tot = pick(totals);
                    const f = Math.round((tot * pick([1, 2, 3, 4, 5])) / 12);
                    const ang = Math.round((f * 360) / tot);
                    return buildNumQ(
                        si ? 'අභ්‍යාසය 11.1' : 'Exercise 11.1',
                        si ? `මුළු සිසුන් ${tot} දෙනෙකුගෙන් ${f} දෙනෙකු ක්‍රිකට් ක්‍රීඩාවට කැමතිය. වට ප්‍රස්තාරයක එය දැක්වෙන කේන්ද්‍ර කෝණය අංශක කීයද?` : `Out of ${tot} students, ${f} like cricket. Find the sector angle in a pie chart.`,
                        ang, '°',
                        si ? `කේන්ද්‍ර කෝණය = (${f}/${tot}) × 360°.` : `Angle = (${f}/${tot}) × 360°.`,
                        si ? `(${f}/${tot}) × 360° = <b>${ang}°</b>` : `<b>${ang}°</b>`
                    );
                });
            }
        },
        {
            title: si ? '2. වට ප්‍රස්තාර ඇසුරෙන් තොරතුරු ලබා ගැනීම' : '2. Interpreting Pie Charts',
            sub: si ? 'අභ්‍යාස 11.2 (ප්‍රශ්න 10)' : 'Ex 11.2 (10 Questions)',
            build: () => {
                const qs = [];
                for (let i = 0; i < 5; i++) {
                    const tot = pick([180, 360, 720]), ang = pick([60, 90, 120, 150]);
                    const val = (tot * ang) / 360;
                    const svgPie = ggPieSvg(ang);
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 11.2' : 'Exercise 11.2',
                        si ? `මුළු පුද්ගලයින් ${tot} දෙනෙකු නිරූපිත වට ප්‍රස්තාරයක එක් කොටසක කේන්ද්‍ර කෝණය ${ang}° වේ. එම කොටසට අයත් පුද්ගලයින් ගණන කීයද?` : `In a pie chart representing ${tot} people, one sector has angle ${ang}°. How many people does it represent?`,
                        val, '',
                        si ? `ප්‍රමාණය = (${ang}/360) × ${tot}.` : `Count = (${ang}/360) × ${tot}.`,
                        si ? `(${ang}/360) × ${tot} = <b>${val}</b>` : `<b>${val}</b>`,
                        svgPie
                    ));
                }
                for (let i = 0; i < 5; i++) {
                    const ang = pick([90, 120, 180, 72, 36, 144]);
                    const pct = (ang * 100) / 360;
                    qs.push(buildNumQ(
                        si ? 'අභ්‍යාසය 11.2' : 'Exercise 11.2',
                        si ? `වට ප්‍රස්තාරයක කේන්ද්‍ර කෝණය ${ang}° වන ඛණ්ඩයෙන් මුළු ප්‍රමාණයෙන් සියයට කීයක් (%) නිරූපණය වේද?` : `What percentage (%) of the total is represented by a sector angle of ${ang}°?`,
                        pct, '%',
                        si ? `(${ang}/360) × 100% ගණනය කරන්න.` : `Compute (${ang}/360) × 100%.`,
                        si ? `(${ang}/360) × 100% = <b>${pct}%</b>` : `<b>${pct}%</b>`
                    ));
                }
                return qs;
            }
        }
    ];
};

// ==================== L12: වීජීය ප්‍රකාශනවල කු.පො.ගු. (3 Exercises: 12.1, 12.2, 12.3) ====================
G10_QUIZZES.L12 = function(lang) {
    const si = lang === 'si';
    const coeffPairs = [[4, 6], [4, 10], [6, 8], [6, 9], [8, 12], [9, 12], [6, 10], [10, 15]];
    return [
        {
            title: si ? 'අභ්‍යාසය 12.1 — වීජීය පදවල කු.පො.ගු.' : 'Exercise 12.1 — LCM of Algebraic Terms',
            sub: si ? 'අභ්‍යාසය 12.1 (ප්‍රශ්න 10)' : 'Ex 12.1 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const [c1, c2] = pick(coeffPairs), L = lcm(c1, c2), g = gcd(c1, c2);
                const p = randInt(2, 3);
                const ans = `${L}a^${p}b`;
                const opts = makeDistinctOpts(ans, [`${g}a^${p}b`, `${L}ab`, `${L}a^${p + 1}b`, `${c1 * c2}a^${p}b²`], k => `${L * (k + 1)}a^${p}b`);
                return buildMcqQ(si ? 'අභ්‍යාසය 12.1' : 'Exercise 12.1',
                    si ? `${c1}a^${p}, ${c2}ab හි කු.පො.ගු. සොයන්න.` : `Find the LCM of ${c1}a^${p} and ${c2}ab.`,
                    opts, ans, si ? `සංගුණකවල කු.පො.ගු. සහ වැඩිම බල ගන්න.` : `Take LCM of coefficients and highest powers.`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 12.2 — ද්විපද ප්‍රකාශනවල කු.පො.ගු.' : 'Exercise 12.2 — LCM of Binomials',
            sub: si ? 'අභ්‍යාසය 12.2 (ප්‍රශ්න 10)' : 'Ex 12.2 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const a = randInt(2, 6), b = randInt(1, 6);
                const ans = `6(x + ${a})(x − ${b})`;
                return buildMcqQ(si ? 'අභ්‍යාසය 12.2' : 'Exercise 12.2',
                    si ? `2x + ${2 * a} සහ 3x − ${3 * b} හි කු.පො.ගු. සොයන්න.` : `Find the LCM of 2x + ${2 * a} and 3x − ${3 * b}.`,
                    [ans, `6(x + ${a})`, `(x + ${a})(x − ${b})`, `5(x + ${a})(x − ${b})`],
                    ans, si ? `2(x + ${a}) සහ 3(x − ${b}) ලෙස සාධක වෙන් කරන්න.` : `Factorize as 2(x + ${a}) and 3(x − ${b}).`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        },
        {
            title: si ? 'අභ්‍යාසය 12.3 — වර්ගජ ප්‍රකාශනවල කු.පො.ගු.' : 'Exercise 12.3 — LCM of Quadratics',
            sub: si ? 'අභ්‍යාසය 12.3 (ප්‍රශ්න 10)' : 'Ex 12.3 (10 Questions)',
            build: () => Array.from({ length: 10 }, () => {
                const k = randInt(2, 8);
                const ans = `3(x − ${k})(x + ${k})`;
                return buildMcqQ(si ? 'අභ්‍යාසය 12.3' : 'Exercise 12.3',
                    si ? `3(x − ${k}) සහ (x² − ${k * k}) හි කු.පො.ගු. කුමක්ද?` : `Find the LCM of 3(x − ${k}) and (x² − ${k * k}).`,
                    [ans, `3(x − ${k})`, `(x − ${k})(x + ${k})`, `3(x − ${k})²`],
                    ans, si ? `x² − ${k * k} = (x − ${k})(x + ${k}).` : `x² − ${k * k} = (x − ${k})(x + ${k}).`,
                    si ? `<b>${ans}</b>` : `<b>${ans}</b>`
                );
            })
        }
    ];
};

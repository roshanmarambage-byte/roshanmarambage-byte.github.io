/* =====================================================================
   8 ශ්‍රේණිය — 3 වන වාරය (පාඩම් 22 – 30)
   ගොනු නාමය: g8-term3-quizzes.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

// ================= TERM 3: LESSONS 22 - 30 (24 EXERCISES) =================

// L22: Volume & Capacity (22.1 - 22.3)
G8_QUIZZES['22.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(3, 9);
            const v = a * a * a;
            qs.push(numQ(
                si ? `පැත්තක දිග ${a} cm වූ ඝනකයක පරිමාව (cm³) කොපමණද?` : `Find the volume (cm³) of a cube of side ${a} cm.`,
                v,
                si ? `ඝනකයේ පරිමාව = a³.` : `Volume of a cube = a³.`,
                si ? `${a} × ${a} × ${a} = ${v} cm³.` : `${a} × ${a} × ${a} = ${v} cm³.`
            ));
        } else {
            const l = ri(5, 12), w = ri(3, 8), h = ri(2, 6);
            const v = l * w * h;
            qs.push(numQ(
                si ? `දිග ${l} cm, පළල ${w} cm සහ උස ${h} cm වූ ඝනකාභයක පරිමාව (cm³) කොපමණද?` : `Find the volume (cm³) of a cuboid measuring ${l} cm × ${w} cm × ${h} cm.`,
                v,
                si ? `පරිමාව = දිග × පළල × උස.` : `Volume = length × width × height.`,
                si ? `${l} × ${w} × ${h} = ${v} cm³.` : `${l} × ${w} × ${h} = ${v} cm³.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['22.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const l = ri(10, 25), w = ri(10, 20), h = ri(5, 15);
            const cm3 = l * w * h;
            const litres = roundDec(cm3 / 1000, 3);
            qs.push(numQ(
                si ? `අභ්‍යන්තර මිනුම් ${l} cm × ${w} cm × ${h} cm වූ ටැංකියක ධාරිතාව ලීටර් (l) වලින් සොයන්න.` : `Find the capacity in litres (l) of a tank with internal dimensions ${l} cm × ${w} cm × ${h} cm.`,
                litres,
                si ? `1000 cm³ = 1 l වේ.` : `1000 cm³ = 1 l.`,
                si ? `පරිමාව = ${cm3} cm³ ⇒ ${cm3} ÷ 1000 = ${litres} l.` : `Volume = ${cm3} cm³ ⇒ ${litres} l.`
            ));
        } else {
            const lit = roundDec(ri(15, 65) / 10, 1);
            const ml = Math.round(lit * 1000);
            qs.push(numQ(
                si ? `${lit} l ධාරිතාවක් ඇති බඳුනක පරිමාව ඝන සෙන්ටිමීටර (cm³) කොපමණද?` : `How many cm³ are equal to ${lit} litres?`,
                ml,
                si ? `1 l = 1000 cm³ වේ.` : `1 l = 1000 cm³.`,
                si ? `${lit} × 1000 = ${ml} cm³.` : `${lit} × 1000 = ${ml} cm³.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['22.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const l = ri(20, 40), w = ri(10, 20), h = ri(10, 25);
        const capMl = l * w * h;
        const capL = roundDec(capMl / 1000, 3);
        const cup = pick([200, 250, 500]);
        const cups = Math.floor(capMl / cup);
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `${l} cm × ${w} cm × ${h} cm භාජනයක් පිරවීමට ${cup} ml කෝප්ප කීයක් (සම්පූර්ණ කෝප්ප) අවශ්‍ය වේද?` : `How many full ${cup} ml cups are needed to fill a ${l} cm × ${w} cm × ${h} cm container?`,
                cups,
                si ? `1 cm³ = 1 ml බැවින් මුළු ml ගණන ${cup} න් බෙදන්න.` : `Since 1 cm³ = 1 ml, divide total ml by ${cup}.`,
                si ? `${capMl} ÷ ${cup} = ${cups} (ආසන්න වශයෙන්).` : `${capMl} ÷ ${cup} = ${cups}.`
            ));
        } else {
            qs.push(numQ(
                si ? `${l} cm × ${w} cm × ${h} cm බඳුනක ධාරිතාව ලීටර් (l) වලින් කොපමණද?` : `Estimate the capacity in litres (l) of a ${l} cm × ${w} cm × ${h} cm container.`,
                capL,
                si ? `පරිමාව cm³ වලින් සොයා 1000 න් බෙදන්න.` : `Find volume in cm³ and divide by 1000.`,
                si ? `${capMl} cm³ ÷ 1000 = ${capL} l.` : `${capMl} cm³ ÷ 1000 = ${capL} l.`
            ));
        }
    }
    return qs;
};

// L23: Circles (23.1 - 23.2)
G8_QUIZZES['23.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 3 === 0) {
            const r = ri(4, 15);
            qs.push(numQ(
                si ? `අරය ${r} cm වන වෘත්තයක විෂ්කම්භය (cm) කොපමණද?` : `What is the diameter (cm) of a circle with radius ${r} cm?`,
                2 * r,
                si ? `විෂ්කම්භය = 2 × අරය.` : `Diameter = 2 × radius.`,
                si ? `2 × ${r} = ${2 * r} cm.` : `2 × ${r} = ${2 * r} cm.`
            ));
        } else if (i % 3 === 1) {
            qs.push(makeMCQ(
                si ? `වෘත්තයකට ඇති සමමිතික අක්ෂ ගණන කොපමණද?` : `How many lines of symmetry does a circle have?`,
                si ? 'අනන්ත සංඛ්‍යාවක්' : 'Infinitely many',
                si ? ['4 ක්', '2 ක්', '1 ක්'] : ['4', '2', '1'],
                si ? `වෘත්තයේ කේන්ද්‍රය හරහා යන ඕනෑම විෂ්කම්භයක් සමමිතික අක්ෂයකි.` : `Every diameter passing through the centre is a line of symmetry.`,
                si ? `වෘත්තයකට අනන්ත සමමිතික අක්ෂ සංඛ්‍යාවක් ඇත.` : `A circle has infinitely many lines of symmetry.`
            ));
        } else {
            qs.push(makeMCQ(
                si ? `වෘත්තයේ පරිධිය මත පිහිටි ලක්ෂ්‍ය දෙකක් යා කරන දිගම ජ්‍යාය කුමක්ද?` : `What is the longest chord of a circle?`,
                si ? 'විෂ්කම්භය' : 'Diameter',
                si ? ['අරය', 'චාපය', 'ඛණ්ඩය'] : ['Radius', 'Arc', 'Segment'],
                si ? `එය කේන්ද්‍රය හරහා ගමන් කරයි.` : `It passes through the centre of the circle.`,
                si ? `වෘත්තයක දිගම ජ්‍යාය විෂ්කම්භයයි.` : `The diameter is the longest chord of a circle.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['23.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            qs.push(makeMCQ(
                si ? `වෘත්තයක අරයන් දෙකකින් සහ ඒ අතර චාපයකින් සීමා වූ ප්‍රදේශය හඳුන්වන්නේ කුමන නමින්ද?` : `What is the region bounded by two radii and the arc between them called?`,
                si ? 'වෘත්ත කලාපය (Sector)' : 'Sector',
                si ? ['වෘත්ත ඛණ්ඩය (Segment)', 'වෘත්ත ජ්‍යාය (Chord)', 'විෂ්කම්භය (Diameter)'] : ['Segment', 'Chord', 'Diameter'],
                si ? `පීසා කැබැල්ලක හැඩය සිහිපත් කරන්න.` : `Think of a slice of pizza.`,
                si ? `අරයන් දෙකක් හා චාපයකින් සීමා වූ ප්‍රදේශය වෘත්ත කලාපයයි.` : `Two radii and an arc bound a sector.`
            ));
        } else {
            qs.push(makeMCQ(
                si ? `වෘත්තයක ජ්‍යායකින් සහ ඊට අනුරූප චාපයකින් සීමා වූ ප්‍රදේශය කුමක්ද?` : `What is the region bounded by a chord and its corresponding arc called?`,
                si ? 'වෘත්ත ඛණ්ඩය (Segment)' : 'Segment',
                si ? ['වෘත්ත කලාපය (Sector)', 'අරය (Radius)', 'කේන්ද්‍රය (Centre)'] : ['Sector', 'Radius', 'Centre'],
                si ? `ජ්‍යායක් මගින් වෘත්තය කොටස් දෙකකට බෙදේ.` : `A chord divides a circle into two segments.`,
                si ? `ජ්‍යාය හා චාපය අතර ප්‍රදේශය වෘත්ත ඛණ්ඩයයි.` : `A chord and an arc bound a segment.`
            ));
        }
    }
    return qs;
};

// L24: Location of a Place (24.1 - 24.2)
G8_QUIZZES['24.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const ang = ri(20, 70);
        const dirs = [
            { si: `උ ${ang}° නැ`, en: `N ${ang}° E`, oppSi: `ද ${ang}° බ`, oppEn: `S ${ang}° W` },
            { si: `උ ${ang}° බ`, en: `N ${ang}° W`, oppSi: `ද ${ang}° නැ`, oppEn: `S ${ang}° E` },
            { si: `ද ${ang}° නැ`, en: `S ${ang}° E`, oppSi: `උ ${ang}° බ`, oppEn: `N ${ang}° W` },
            { si: `ද ${ang}° බ`, en: `S ${ang}° W`, oppSi: `උ ${ang}° නැ`, oppEn: `N ${ang}° E` }
        ];
        const d = dirs[i % 4];
        qs.push(makeMCQ(
            si ? `A සිට B පිහිටි දිශාව ${d.si} නම්, B සිට A පිහිටි ප්‍රතිවිරුද්ධ දිශාව කුමක්ද?` : `If B is in the direction ${d.en} from A, what is the direction of A from B?`,
            si ? d.oppSi : d.oppEn,
            si ? [d.si, `උ ${90 - ang}° නැ`, `ද ${90 - ang}° බ`] : [d.en, `N ${90 - ang}° E`, `S ${90 - ang}° W`],
            si ? `උතුරු-දකුණු සහ නැගෙනහිර-බටහිර දිශා ප්‍රතිවිරුද්ධ වන අතර කෝණය එලෙසම පවතී.` : `Swap N↔S and E↔W while keeping the angle ${ang}°.`,
            si ? `ප්‍රතිවිරුද්ධ දිශාව ${si ? d.oppSi : d.oppEn} වේ.` : `The reverse direction is ${d.oppEn}.`
        ));
    }
    return qs;
};

G8_QUIZZES['24.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const ang = ri(25, 65);
        const comp = 90 - ang;
        qs.push(numQ(
            si ? `A සිට B පිහිටන්නේ උතුරේ සිට නැගෙනහිර දෙසට ${ang}° කෝණයකින් නම්, නැගෙනහිර දිශාවේ සිට B වෙත ඇති කෝණය අංශක කීයද?`
                : `B lies ${ang}° East of North from A. What angle does AB make with the East direction?`,
            comp,
            si ? `උතුර සහ නැගෙනහිර අතර කෝණය 90° වේ.` : `North and East are at 90° to each other.`,
            si ? `90° − ${ang}° = ${comp}°.`: `90° − ${ang}° = ${comp}°.`
        ));
    }
    return qs;
};

// L25: Number Line & Cartesian Plane (25.1 - 25.5)
G8_QUIZZES['25.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = roundDec(-ri(12, 35) / 10, 1);
        const b = roundDec(-ri(5, 11) / 10, 1);
        const ans = `${a} < ${b}`;
        qs.push(makeMCQ(
            si ? `${a} සහ ${b} සංඛ්‍යා දෙක නිවැරදිව සසඳා ඇති ප්‍රකාශනය කුමක්ද?` : `Which inequality correctly compares ${a} and ${b}?`,
            ans,
            [`${a} > ${b}`, `${a} = ${b}`, `${b} < ${a}`],
            si ? `සංඛ්‍යා රේඛාවේ වමේ ඇති සංඛ්‍යාව කුඩා වේ.` : `On a number line, numbers further left are smaller.`,
            si ? `${a} පිහිටන්නේ ${b} ට වමෙන් බැවින් ${ans}.` : `${a} is to the left of ${b}, so ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['25.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const k = ri(-2, 4);
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `x > ${k} අසමානතාව තෘප්ත කරන කුඩාම නිඛිලය (integer) කුමක්ද?` : `What is the smallest integer satisfying x > ${k}?`,
                k + 1,
                si ? `x > ${k} යන්නට ${k} ඇතුළත් නොවේ.` : `x must be strictly greater than ${k}.`,
                si ? `${k} ට වඩා විශාල කුඩාම නිඛිලය ${k + 1} වේ.` : `The smallest integer strictly greater than ${k} is ${k + 1}.`
            ));
        } else {
            qs.push(numQ(
                si ? `x ≤ ${k} අසමානතාව තෘප්ත කරන විශාලතම නිඛිලය කුමක්ද?` : `What is the largest integer satisfying x ≤ ${k}?`,
                k,
                si ? `≤ ලකුණෙහි ${k} ද ඇතුළත් වේ.` : `≤ includes ${k} itself.`,
                si ? `විශාලතම නිඛිලය ${k} වේ.` : `The largest integer is ${k}.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['25.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(-3, 1), b = ri(3, 6);
        const count = b - a - 1;
        qs.push(numQ(
            si ? `${a} < x < ${b} සංයුක්ත අසමානතාව තෘප්ත කරන නිඛිල (integers) ගණන කීයද?` : `How many integers satisfy ${a} < x < ${b}?`,
            count,
            si ? `${a} සහ ${b} අතර ඇති පූර්ණ සංඛ්‍යා ගණන් කරන්න (${a} හා ${b} අත්හරින්න).` : `Count integers strictly between ${a} and ${b}.`,
            si ? `${a} සහ ${b} අතර නිඛිල ${count} ක් ඇත.` : `There are ${count} integers strictly between ${a} and ${b}.`
        ));
    }
    return qs;
};

G8_QUIZZES['25.4'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    const pts = [
        { x: 3, y: 4, qSi: '1 වන වෘත්තාංශයේ', qEn: 'Quadrant I' },
        { x: -3, y: 5, qSi: '2 වන වෘත්තාංශයේ', qEn: 'Quadrant II' },
        { x: -4, y: -2, qSi: '3 වන වෘත්තාංශයේ', qEn: 'Quadrant III' },
        { x: 5, y: -3, qSi: '4 වන වෘත්තාංශයේ', qEn: 'Quadrant IV' }
    ];
    for (let i = 0; i < 10; i++) {
        const p = pts[i % 4];
        const x = p.x + (i % 2), y = p.y;
        qs.push(makeMCQ(
            si ? `කාටිසීය තලයේ (${x}, ${y}) ලක්ෂ්‍යය පිහිටන්නේ කුමන වෘත්තාංශයේද?` : `In which quadrant does the point (${x}, ${y}) lie?`,
            si ? p.qSi : p.qEn,
            si ? ['1 වන වෘත්තාංශයේ', '2 වන වෘත්තාංශයේ', '3 වන වෘත්තාංශයේ', '4 වන වෘත්තාංශයේ'].filter(z => z !== p.qSi)
                : ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'].filter(z => z !== p.qEn),
            si ? `x හා y ඛණ්ඩාංකවල (+ / −) ලකුණු පරීක්ෂා කරන්න.` : `Check the signs of x and y coordinates.`,
            si ? `(${x}, ${y}) පිහිටන්නේ ${p.qSi} ය.` : `(${x}, ${y}) lies in ${p.qEn}.`
        ));
    }
    return qs;
};

G8_QUIZZES['25.5'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const a = ri(2, 6), b = ri(-5, -1);
        if (i % 2 === 0) {
            qs.push(makeMCQ(
                si ? `x = ${a} සහ y = ${b} සරල රේඛා දෙක ඡේදනය වන ලක්ෂ්‍යයේ ඛණ්ඩාංක කුමක්ද?` : `At what point do the lines x = ${a} and y = ${b} intersect?`,
                `(${a}, ${b})`,
                [`(${b}, ${a})`, `(${a}, 0)`, `(0, ${b})`],
                si ? `ඛණ්ඩාංකය (x, y) ආකාරයෙන් ලියන්න.` : `Write the intersection as (x, y).`,
                si ? `ඡේදන ලක්ෂ්‍යය (${a}, ${b}) වේ.` : `They intersect at (${a}, ${b}).`
            ));
        } else {
            qs.push(makeMCQ(
                si ? `y = ${a} සරල රේඛාව කුමන අක්ෂයට සමාන්තර වේද?` : `Which axis is the line y = ${a} parallel to?`,
                si ? 'x-අක්ෂයට' : 'x-axis',
                si ? ['y-අක්ෂයට', 'මූල ලක්ෂ්‍යයට', 'දෙකටම නොවේ'] : ['y-axis', 'Origin', 'Neither'],
                si ? `y = ${a} මත සෑම ලක්ෂ්‍යයකම y-ඛණ්ඩාංකය ${a} වේ.` : `Every point has the same height y = ${a}.`,
                si ? `y = ${a} රේඛාව x-අක්ෂයට සමාන්තර තිරස් රේඛාවකි.` : `y = ${a} is a horizontal line parallel to the x-axis.`
            ));
        }
    }
    return qs;
};

// L26: Construction of Triangles (26.1 - 26.2)
G8_QUIZZES['26.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            const a = ri(4, 7), b = ri(5, 8);
            const bad = `${a} cm, ${b} cm, ${a + b + 2} cm`;
            qs.push(makeMCQ(
                si ? `පහත කුමන පාද දිගවල්වලින් ත්‍රිකෝණයක් නිර්මාණය කළ නොහැකිද?` : `Which set of side lengths CANNOT form a triangle?`,
                bad,
                [`${a} cm, ${b} cm, ${a + b - 2} cm`, `5 cm, 6 cm, 7 cm`, `6 cm, 6 cm, 8 cm`],
                si ? `කුඩා පාද දෙකේ එකතුව තුන්වන පාදයට වඩා වැඩි විය යුතුය.` : `Sum of any two sides must exceed the third side.`,
                si ? `${a} + ${b} = ${a + b} < ${a + b + 2} බැවින් ත්‍රිකෝණයක් සෑදිය නොහැක.` : `${a} + ${b} < ${a + b + 2}, violating triangle inequality.`
            ));
        } else {
            const a = ri(5, 9), b = ri(6, 10);
            const maxInt = a + b - 1;
            qs.push(numQ(
                si ? `ත්‍රිකෝණයක පාද දෙකක් ${a} cm සහ ${b} cm නම්, තුන්වන පාදය සඳහා ගත හැකි විශාලතම පූර්ණ සංඛ්‍යාත්මක දිග (cm) කීයද?`
                    : `Two sides of a triangle are ${a} cm and ${b} cm. Find the largest possible integer length (cm) for the third side.`,
                maxInt,
                si ? `තුන්වන පාදය < ${a} + ${b} විය යුතුය.` : `Third side must be < ${a} + ${b}.`,
                si ? `${a} + ${b} = ${a + b} ට අඩු විශාලතම පූර්ණ සංඛ්‍යාව ${maxInt} cm වේ.` : `Largest integer less than ${a + b} is ${maxInt} cm.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['26.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            qs.push(makeMCQ(
                si ? `සමපාද ත්‍රිකෝණයක එක් අභ්‍යන්තර කෝණයක අගය කොපමණද?` : `What is the measure of each interior angle of an equilateral triangle?`,
                '60°',
                ['45°', '90°', '120°'],
                si ? `සමාන කෝණ 3 ක එකතුව 180° වේ.` : `Three equal angles sum to 180°.`,
                si ? `180° ÷ 3 = 60°.` : `180° ÷ 3 = 60°.`
            ));
        } else {
            const top = pick([40, 50, 70, 80, 100]);
            const base = (180 - top) / 2;
            qs.push(numQ(
                si ? `සමද්විපාද ත්‍රිකෝණයක ශීර්ෂ කෝණය ${top}° නම්, සමාන පාදම කෝණයක් කොපමණද?` : `The vertex angle of an isosceles triangle is ${top}°. Find each base angle.`,
                base,
                si ? `පාදම කෝණ දෙක සමාන වේ.` : `The two base angles are equal.`,
                si ? `(180° − ${top}°) ÷ 2 = ${base}°.`: `(180° − ${top}°) ÷ 2 = ${base}°.`
            ));
        }
    }
    return qs;
};

// L27: Data Representation & Interpretation (27.1 - 27.3)
G8_QUIZZES['27.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const stem = ri(2, 6), leaf = ri(1, 9);
        const val = stem * 10 + leaf;
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `වෘන්ත-පත්‍ර සටහනක (Stem & Leaf) වෘන්තය ${stem} සහ පත්‍රය ${leaf} මගින් නිරූපණය වන සංඛ්‍යාව කුමක්ද? (යතුර: 2|3 = 23)`
                    : `In a stem-and-leaf plot (Key: 2|3 = 23), what number is represented by stem ${stem} and leaf ${leaf}?`,
                val,
                si ? `වෘන්තය දශක ස්ථානය ද පත්‍රය ඒකක ස්ථානය ද වේ.` : `Stem is tens digit and leaf is units digit.`,
                si ? `${stem}|${leaf} = ${val}.` : `${stem}|${leaf} = ${val}.`
            ));
        } else {
            const count = ri(4, 9);
            qs.push(numQ(
                si ? `වෘන්ත-පත්‍ර සටහනේ 3 | 1, 2, 4, 5, 8 ලෙස දක්වා ඇත්නම්, 30–39 අතර ඇති දත්ත ගණන කීයද?`
                    : `If a row in a stem-and-leaf plot reads 3 | 1, 2, 4, 5, 8 (Key: 3|1 = 31), how many data values are in this row?`,
                5,
                si ? `පත්‍ර ගණන ගණන් කරන්න.` : `Count the number of leaves in the row.`,
                si ? `පත්‍ර 5 ක් (31, 32, 34, 35, 38) ඇත.` : `There are 5 leaves.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['27.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const min = ri(12, 25), max = min + ri(15, 38);
        const arr = shuffle([min, min + 4, min + 9, min + 12, max]);
        const range = max - min;
        qs.push(numQ(
            si ? `${arr.join(', ')} යන දත්ත සමූහයේ පරාසය (Range) සොයන්න.` : `Find the range of the data set: ${arr.join(', ')}.`,
            range,
            si ? `පරාසය = උපරිම අගය − අවම අගය.` : `Range = Maximum − Minimum.`,
            si ? `${max} − ${min} = ${range}.` : `${max} − ${min} = ${range}.`
        ));
    }
    return qs;
};

G8_QUIZZES['27.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 3 === 0) {
            const m = ri(12, 24);
            const arr = shuffle([m - 4, m, m + 2, m, m + 5, m - 1, m]);
            qs.push(numQ(
                si ? `${arr.join(', ')} යන දත්තවල මාතය (Mode) කුමක්ද?` : `Find the mode of: ${arr.join(', ')}.`,
                m,
                si ? `වැඩිම වාර ගණනක් යෙදෙන අගය මාතයයි.` : `Mode is the most frequently occurring value.`,
                si ? `${m} වැඩිම වාර ගණනක් (3 වරක්) යෙදේ.` : `${m} appears most often (3 times).`
            ));
        } else if (i % 3 === 1) {
            const med = ri(15, 30);
            const arr = shuffle([med - 7, med - 3, med, med + 4, med + 9]);
            qs.push(numQ(
                si ? `${arr.join(', ')} යන දත්තවල මධ්‍යස්ථය (Median) කුමක්ද?` : `Find the median of: ${arr.join(', ')}.`,
                med,
                si ? `දත්ත ආරෝහණ පිළිවෙළට සකසා මැද අගය ගන්න.` : `Order the values and pick the middle one.`,
                si ? `මැද පිහිටි අගය ${med} වේ.` : `The middle value is ${med}.`
            ));
        } else {
            const mean = ri(10, 20);
            const arr = [mean - 4, mean - 1, mean, mean + 2, mean + 3];
            qs.push(numQ(
                si ? `${arr.join(', ')} යන දත්තවල මධ්‍යන්‍යය (Mean) කුමක්ද?` : `Find the mean of: ${arr.join(', ')}.`,
                mean,
                si ? `සියලු අගයන්ගේ එකතුව දත්ත ගණනෙන් (5) බෙදන්න.` : `Divide the sum of values by 5.`,
                si ? `එකතුව = ${5 * mean} ⇒ ${5 * mean} ÷ 5 = ${mean}.` : `Sum = ${5 * mean} ⇒ ${5 * mean} ÷ 5 = ${mean}.`
            ));
        }
    }
    return qs;
};

// L28: Scale Diagrams (28.1 - 28.3)
G8_QUIZZES['28.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const scaleM = pick([5, 10, 20, 50]);
        const drawCm = ri(4, 12);
        const actualM = drawCm * scaleM;
        qs.push(numQ(
            si ? `පරිමාණ රූපයක 1 cm කින් සැබෑ දිග ${scaleM} m නිරූපණය වේ නම්, සැබෑ දිග ${actualM} m වූ මාර්ගයක් පරිමාණ රූපයේ සෙන්ටිමීටර (cm) කීයකින් ඇඳිය යුතුද?`
                : `On a scale diagram, 1 cm represents ${scaleM} m. What length in cm represents an actual length of ${actualM} m?`,
            drawCm,
            si ? `සැබෑ දිග ${scaleM} න් බෙදන්න.` : `Divide the actual length by ${scaleM}.`,
            si ? `${actualM} ÷ ${scaleM} = ${drawCm} cm.` : `${actualM} ÷ ${scaleM} = ${drawCm} cm.`
        ));
    }
    return qs;
};

G8_QUIZZES['28.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const scaleM = pick([5, 10, 25, 50]);
        const drawCm = ri(3, 14);
        const actualM = drawCm * scaleM;
        qs.push(numQ(
            si ? `1 : ${scaleM * 100} පරිමාණයට ඇඳි සැලැස්මක (1 cm න් ${scaleM} m) දිග ${drawCm} cm නම්, සැබෑ දිග මීටර (m) කොපමණද?`
                : `On a scale diagram (1 cm represents ${scaleM} m), a wall is ${drawCm} cm long. Find its actual length in metres (m).`,
            actualM,
            si ? `${drawCm} × ${scaleM} ගණනය කරන්න.` : `Multiply ${drawCm} by ${scaleM}.`,
            si ? `${drawCm} × ${scaleM} = ${actualM} m.` : `${drawCm} × ${scaleM} = ${actualM} m.`
        ));
    }
    return qs;
};

G8_QUIZZES['28.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const scaleM = pick([2, 5, 10]);
        const l = ri(4, 10) * scaleM, w = ri(2, 5) * scaleM;
        const dl = l / scaleM, dw = w / scaleM;
        const pDraw = 2 * (dl + dw);
        qs.push(numQ(
            si ? `දිග ${l} m සහ පළල ${w} m වූ ඍජුකෝණාස්‍රාකාර ක්‍රීඩාපිටියක් 1 cm : ${scaleM} m පරිමාණයට ඇඳි විට පරිමාණ රූපයේ පරිමිතිය (cm) කොපමණද?`
                : `A ${l} m × ${w} m rectangular ground is drawn to a scale of 1 cm : ${scaleM} m. Find the perimeter (cm) on the scale drawing.`,
            pDraw,
            si ? `පළමුව පරිමාණ දිග (${dl} cm) හා පළල (${dw} cm) සොයන්න.` : `First find scale dimensions: ${dl} cm × ${dw} cm.`,
            si ? `පරිමිතිය = 2(${dl} + ${dw}) = ${pDraw} cm.` : `Perimeter = 2(${dl} + ${dw}) = ${pDraw} cm.`
        ));
    }
    return qs;
};

// L29: Probability (29.1 - 29.3)
G8_QUIZZES['29.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 2 === 0) {
            qs.push(numQ(
                si ? `සාමාන්‍ය දාදු කැටයක් උඩ දැමූ විට 7 ලැබීමේ සම්භාවිතාව කොපමණද?` : `What is the probability of getting a 7 when rolling a fair 6-sided die?`,
                0,
                si ? `සිදුවිය නොහැකි සිදුවීමක සම්භාවිතාව 0 වේ.` : `An impossible event has probability 0.`,
                si ? `දාදු කැටයක ඇත්තේ 1–6 අංක පමණක් බැවින් සම්භාවිතාව 0 වේ.` : `A standard die only has 1–6, so probability is 0.`
            ));
        } else {
            qs.push(numQ(
                si ? `නිශ්චිතවම සිදුවන සිදුවීමක සම්භාවිතාව කොපමණද?` : `What is the probability of a certain (guaranteed) event?`,
                1,
                si ? `සම්භාවිතාව 0 සිට 1 දක්වා අගයන් ගනී.` : `Probability ranges from 0 to 1.`,
                si ? `නිශ්චිත සිදුවීමක සම්භාවිතාව 1 වේ.` : `A certain event has probability 1.`
            ));
        }
    }
    return qs;
};

G8_QUIZZES['29.2'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const trials = pick([20, 40, 50, 100]);
        const heads = ri(Math.floor(trials * 0.3), Math.floor(trials * 0.7));
        const ans = fracStr(heads, trials);
        qs.push(makeMCQ(
            si ? `කාසියක් ${trials} වාරයක් උඩ දැමූ විට ${heads} වාරයක් සිරස ලැබුණි. සිරස ලැබීමේ පරීක්ෂණාත්මක සම්භාවිතාව කුමක්ද?`
                : `A coin is tossed ${trials} times and lands on heads ${heads} times. Find the experimental probability of getting heads.`,
            ans,
            [fracStr(trials - heads, trials), fracStr(heads + 1, trials), `${heads}/${trials + 10}`],
            si ? `පරීක්ෂණාත්මක සම්භාවිතාව = සාර්ථක වාර ගණන / මුළු උත්සාහ ගණන.` : `Experimental probability = successes / total trials.`,
            si ? `${heads}/${trials} = ${ans}.` : `${heads}/${trials} = ${ans}.`
        ));
    }
    return qs;
};

G8_QUIZZES['29.3'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        const red = ri(2, 6), blue = ri(2, 6), green = ri(1, 4);
        const tot = red + blue + green;
        const ans = fracStr(red, tot);
        qs.push(makeMCQ(
            si ? `මල්ලක රතු බෝල ${red}, නිල් බෝල ${blue} සහ කොළ බෝල ${green} ඇත. අහඹු ලෙස ගන්නා බෝලයක් රතු පැහැති වීමේ සම්භාවිතාව කුමක්ද?`
                : `A bag contains ${red} red, ${blue} blue, and ${green} green balls. Find the probability of drawing a red ball.`,
            ans,
            [fracStr(blue, tot), fracStr(green, tot), fracStr(red, blue + green)],
            si ? `මුළු බෝල ගණන ${tot} කි.` : `Total balls = ${tot}.`,
            si ? `සම්භාවිතාව = ${red}/${tot} = ${ans}.` : `Probability = ${red}/${tot} = ${ans}.`
        ));
    }
    return qs;
};

// L30: Tessellation (30.1)
G8_QUIZZES['30.1'] = (lang) => {
    const si = lang === 'si'; const qs = [];
    for (let i = 0; i < 10; i++) {
        if (i % 3 === 0) {
            qs.push(makeMCQ(
                si ? `පහත කුමන සම බහු-අස්‍රයකින් තනිවම සුමට ටෙසලාකරණයක් (Regular Tessellation) නිර්මාණය කළ නොහැකිද?`
                    : `Which regular polygon CANNOT form a regular tessellation by itself?`,
                si ? 'සම පංචාස්‍රය' : 'Regular pentagon',
                si ? ['සමපාද ත්‍රිකෝණය', 'සමචතුරස්‍රය', 'සම ෂඩාස්‍රය'] : ['Equilateral triangle', 'Square', 'Regular hexagon'],
                si ? `ශීර්ෂයක් වටා කෝණ එකතුව 360° විය යුතුය (108° න් 360° බෙදිය නොහැක).` : `360° must be divisible by the interior angle (360° ÷ 108° is not a whole number).`,
                si ? `සම පංචාස්‍රයක අභ්‍යන්තර කෝණය 108° බැවින් එයින් ටෙසලාකරණයක් සෑදිය නොහැක.` : `Interior angle of a regular pentagon is 108°, which does not divide 360°.`
            ));
        } else if (i % 3 === 1) {
            qs.push(numQ(
                si ? `සම ෂඩාස්‍ර භාවිතයෙන් කරන සුමට ටෙසලාකරණයක එක් ශීර්ෂයක් වටා හමුවන සම ෂඩාස්‍ර ගණන කීයද?`
                    : `In a regular tessellation of hexagons, how many regular hexagons meet at each vertex?`,
                3,
                si ? `සම ෂඩාස්‍රයක අභ්‍යන්තර කෝණය 120° කි.` : `Each interior angle of a regular hexagon is 120°.`,
                si ? `360° ÷ 120° = 3.` : `360° ÷ 120° = 3.`
            ));
        } else {
            qs.push(numQ(
                si ? `සමපාද ත්‍රිකෝණ භාවිතයෙන් කරන ටෙසලාකරණයක එක් ශීර්ෂයක් වටා හමුවන ත්‍රිකෝණ ගණන කීයද?`
                    : `How many equilateral triangles meet at each vertex in a regular tessellation?`,
                6,
                si ? `සමපාද ත්‍රිකෝණයක කෝණය 60° කි.` : `Each angle of an equilateral triangle is 60°.`,
                si ? `360° ÷ 60° = 6.` : `360° ÷ 60° = 6.`
            ));
        }
    }
    return qs;
};

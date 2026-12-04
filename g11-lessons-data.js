/* =====================================================================
   11 ශ්‍රේණිය — පාඩම් 01 සිට 25 දක්වා නාමාවලිය සහ වෙන් කළ ස්ථාන (Allocations)
   ගොනු නාමය: g11-lessons-data.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර

   [උපදෙස්]: ඔබ අලුතින් පාඩමක් හෝ අභ්‍යාසයක් සාදන විට:
   1. එයට 'g11-l01-ex1.html' වැනි පැහැදිලි නමක් දී GitHub වෙත upload කරන්න.
   2. පහත අදාළ පාඩමේ 'quizzes' හෝ 'forms' කොටසට එම link එක ඇතුළත් කරන්න.
   ===================================================================== */

const GRADE_11_LESSONS = [
    // =========================================================================
    // 01 පාඩම: තාත්වික සංඛ්‍යා (REAL NUMBERS)
    // =========================================================================
    {
        num: "01",
        title: "තාත්වික සංඛ්‍යා (Real Numbers)",
        quizzes: [
            {
                title: "තාත්වික සංඛ්‍යා සහ කරණි (අභ්‍යාස 1.1, 1.2 & 1.3) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L01",
                maxStars: 3
            },
            // --- 01 පාඩමට අලුත් Interactive Quiz එකක් එක් කිරීමට පහත පේළි භාවිත කරන්න ---
            // { title: "අලුත් පැවරුමේ නම", info: "විස්තරය", externalUrl: "g11-l01-ex1.html", maxStars: 1 },
        ],
        forms: [
            // --- 01 පාඩමට Google Form එකක් එක් කිරීමට පහත පේළිය භාවිත කරන්න ---
            // { title: "01 පාඩම ඇගයීම", info: "Google Form", url: "https://forms.gle/..." },
        ]
    },

    // =========================================================================
    // 02 පාඩම: දර්ශක හා ලඝුගණක I (INDICES AND LOGARITHMS I)
    // =========================================================================
    {
        num: "02",
        title: "දර්ශක හා ලඝුගණක I (Indices and Logarithms I)",
        quizzes: [
            {
                title: "දර්ශක හා ලඝුගණක I (අභ්‍යාස 2.1, 2.2, 2.3 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 5 (ගැටළු 50) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 5ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L02",
                maxStars: 5
            },
            // --- 02 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 03 පාඩම: දර්ශක හා ලඝුගණක II (INDICES AND LOGARITHMS II)
    // =========================================================================
    {
        num: "03",
        title: "දර්ශක හා ලඝුගණක II (Indices and Logarithms II)",
        quizzes: [
            {
                title: "දර්ශක හා ලඝුගණක II (අභ්‍යාස 3.1 – 3.9 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 4 (ගැටළු 40) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 4ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L03",
                maxStars: 4
            },
            // --- 03 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 04 පාඩම: ඝන වස්තුවල පෘෂ්ඨ වර්ගඵලය (SURFACE AREA OF SOLIDS)
    // =========================================================================
    {
        num: "04",
        title: "ඝන වස්තුවල පෘෂ්ඨ වර්ගඵලය (Surface Area of Solids)",
        quizzes: [
            {
                title: "ඝන වස්තුවල පෘෂ්ඨ වර්ගඵලය (අභ්‍යාස 4.1, 4.2, 4.3 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 4 (ගැටළු 40) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 4ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L04",
                maxStars: 4
            },
            // --- 04 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 05 පාඩම: ඝන වස්තුවල පරිමාව (VOLUME OF SOLIDS)
    // =========================================================================
    {
        num: "05",
        title: "ඝන වස්තුවල පරිමාව (Volume of Solids)",
        quizzes: [
            {
                title: "ඝන වස්තුවල පරිමාව (පුනරීක්ෂණ, 5.1, 5.2, 5.3 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 4 (ගැටළු 40) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 4ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L05",
                maxStars: 4
            },
            // --- 05 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 06 පාඩම: ද්විපද ප්‍රකාශන (BINOMIAL EXPRESSIONS)
    // =========================================================================
    {
        num: "06",
        title: "ද්විපද ප්‍රකාශන (Binomial Expressions)",
        quizzes: [
            {
                title: "ද්විපද ප්‍රකාශන (පුනරීක්ෂණ හා 6.1 අභ්‍යාසය) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L06",
                maxStars: 3
            },
            // --- 06 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 07 පාඩම: වීජීය භාග (ALGEBRAIC FRACTIONS)
    // =========================================================================
    {
        num: "07",
        title: "වීජීය භාග (Algebraic Fractions)",
        quizzes: [
            {
                title: "වීජීය භාග (අභ්‍යාස 7.1, 7.2 & පුනරීක්ෂණ) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L07",
                maxStars: 3
            },
            // --- 07 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 08 පාඩම: සමාන්තර රේඛා අතර තල රූපවල වර්ගඵලය
    // =========================================================================
    {
        num: "08",
        title: "සමාන්තර රේඛා අතර තල රූපවල වර්ගඵලය (Areas between Parallel Lines)",
        quizzes: [
            {
                title: "සමාන්තර රේඛා අතර තල රූපවල වර්ගඵලය (අභ්‍යාස 8.1–8.4 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L08",
                maxStars: 3
            },
            // --- 08 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 09 පාඩම: ප්‍රතිශත (PERCENTAGES) - හීන වන ශේෂය (g11-l09-rb.js)
    // =========================================================================
    {
        num: "09",
        title: "ප්‍රතිශත (Percentages)",
        quizzes: [
            {
                title: "හීන වන ශේෂය (Reducing Balance Method - අභ්‍යාස 9.1) - Interactive Quizzes",
                info: "ගැටළු 4 (මට්ටම් 4 • තරු 4ක් දිනාගන්න) | සිංහල & English මාධ්‍ය | ගැටළුව ඇස ගැටෙන මොහොතේ සිට කාලය මැනීම, Hints සහ සසම්භාවී පූර්ණ සංඛ්‍යා සමඟ | ගණිතගෙදර",
                type: "reducingBalance",
                lessonKey: "L09_RB",
                maxStars: 4
            },
            {
                title: "ප්‍රතිශත (අභ්‍යාස 9.1, 9.2 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L09",
                maxStars: 3
            },
            // --- 09 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 10 පාඩම: කොටස් වෙළෙඳපොළ (STOCK MARKET)
    // =========================================================================
    {
        num: "10",
        title: "කොටස් වෙළෙඳපොළ (Stock Market)",
        quizzes: [
            {
                title: "කොටස් වෙළෙඳපොළ (අභ්‍යාස 10.1, 10.2 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L10",
                maxStars: 3
            },
            // --- 10 පාඩමට අලුත් පැවරුම් මෙතැනට එක් කරන්න ---
        ],
        forms: []
    },

    // =========================================================================
    // 11 පාඩම: මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය (MIDPOINT THEOREM)
    // =========================================================================
    {
        num: "11",
        title: "මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය (Midpoint Theorem)",
        quizzes: [
            {
                title: "මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය (අභ්‍යාස 11.1–11.3 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L11",
                maxStars: 3
            }
        ],
        forms: []
    },

    // =========================================================================
    // 12 පාඩම: ප්‍රස්තාර (GRAPHS)
    // =========================================================================
    {
        num: "12",
        title: "ප්‍රස්තාර (Graphs)",
        quizzes: [
            {
                title: "ප්‍රස්තාර (අභ්‍යාස 12.1–12.4 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L12",
                maxStars: 3
            }
        ],
        forms: []
    },

    // =========================================================================
    // 13 පාඩම: සමීකරණ (EQUATIONS)
    // =========================================================================
    {
        num: "13",
        title: "සමීකරණ (Equations)",
        quizzes: [
            {
                title: "සමීකරණ (අභ්‍යාස 13.1–13.4 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L13",
                maxStars: 3
            }
        ],
        forms: []
    },

    // =========================================================================
    // 14 පාඩම: සමකෝණික ත්‍රිකෝණ (EQUIANGULAR TRIANGLES)
    // =========================================================================
    {
        num: "14",
        title: "සමකෝණික ත්‍රිකෝණ (Equiangular Triangles)",
        quizzes: [
            {
                title: "සමකෝණික ත්‍රිකෝණ (අභ්‍යාස 14.1–14.6 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L14",
                maxStars: 3
            }
        ],
        forms: []
    },

    // =========================================================================
    // 15 පාඩම: දත්ත නිරූපණය හා අර්ථකථනය
    // =========================================================================
    {
        num: "15",
        title: "දත්ත නිරූපණය හා අර්ථකථනය (Data Representation & Interpretation)",
        quizzes: [
            {
                title: "දත්ත නිරූපණය හා අර්ථකථනය (අභ්‍යාස 15.1–15.4 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L15",
                maxStars: 3
            }
        ],
        forms: []
    },

    // =========================================================================
    // 16 පාඩම: ගුණෝත්තර ශ්‍රේඪි (GEOMETRIC PROGRESSIONS)
    // =========================================================================
    {
        num: "16",
        title: "ගුණෝත්තර ශ්‍රේඪි (Geometric Progressions)",
        quizzes: [
            {
                title: "ගුණෝත්තර ශ්‍රේඪි (අභ්‍යාස 16.1–16.5 & මිශ්‍ර) - Self-Practice Quiz",
                info: "මට්ටම් 3 (ගැටළු 30) | අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
                type: "lessonQuiz",
                lessonKey: "L16",
                maxStars: 3
            }
        ],
        forms: []
    },

    // =========================================================================
    // 17 - 25 පාඩම් (වෙන් කළ ස්ථාන / Allocated Slots)
    // =========================================================================
    {
        num: "17",
        title: "පයිතගරස් ප්‍රමේයය (Pythagoras' Theorem)",
        quizzes: [{ title: "පයිතගරස් ප්‍රමේයය (අභ්‍යාස 17.1, 17.2 & 17.3) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L17", maxStars: 2 }],
        forms: []
    },
    {
        num: "18",
        title: "ත්‍රිකෝණමිතිය (Trigonometry)",
        quizzes: [{ title: "ත්‍රිකෝණමිතිය (අභ්‍යාස 18.1 – 18.8) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L18", maxStars: 2 }],
        forms: []
    },
    {
        num: "19",
        title: "න්‍යාස (Matrices)",
        quizzes: [{ title: "න්‍යාස (අභ්‍යාස 19.1 – 19.4) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L19", maxStars: 2 }],
        forms: []
    },
    {
        num: "20",
        title: "අසමානතා (Inequalities)",
        quizzes: [{ title: "අසමානතා (අභ්‍යාස 20.1 & 20.2) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L20", maxStars: 2 }],
        forms: []
    },
    {
        num: "21",
        title: "වෘත්ත චතුරස්‍ර (Cyclic Quadrilaterals)",
        quizzes: [{ title: "වෘත්ත චතුරස්‍ර (අභ්‍යාස 21.1, 21.2 & 21.3) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L21", maxStars: 2 }],
        forms: []
    },
    {
        num: "22",
        title: "ස්පර්ශක (Tangents)",
        quizzes: [{ title: "ස්පර්ශක (අභ්‍යාස 22.1, 22.2 & 22.3) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L22", maxStars: 2 }],
        forms: []
    },
    {
        num: "23",
        title: "නිර්මාණ (Constructions)",
        quizzes: [{ title: "නිර්මාණ (අභ්‍යාස 23.1, 23.2 & 23.3) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L23", maxStars: 2 }],
        forms: []
    },
    {
        num: "24",
        title: "කුලක (Sets)",
        quizzes: [{ title: "කුලක (අභ්‍යාස 24.1 & 24.2) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L24", maxStars: 2 }],
        forms: []
    },
    {
        num: "25",
        title: "සම්භාවිතාව (Probability)",
        quizzes: [{ title: "සම්භාවිතාව (අභ්‍යාස 25.1 & 25.2) - Self-Practice Quiz", info: "අභ්‍යාසයෙන් අභ්‍යාසයට තෝරාගත හැක | තරු 2ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර", type: "lessonQuiz", lessonKey: "L25", maxStars: 2 }],
        forms: []
    }
];

/* =====================================================================
   පාඩම් 01–25 අභ්‍යාස දත්ත සැකසුම (Lesson Exercise Builders)
   ===================================================================== */
function buildL02Exercises(lang) {
    const isEn = (lang === 'en');
    const LEVEL_META = {
        si: [
            { num: "මට්ටම 01 • 2.1 පුනරීක්ෂණ", name: "දර්ශක හා මූලික ලඝුගණක", desc: "පුනරීක්ෂණ අභ්‍යාසය 1–4 (ගැටළු 10)" },
            { num: "මට්ටම 02 • 2.1 අභ්‍යාසය", name: "බලයක භාගීය දර්ශක", desc: "මූල ලකුණ, අගය සෙවීම හා ධන දර්ශක (ගැටළු 10)" },
            { num: "මට්ටම 03 • 2.2 අභ්‍යාසය", name: "දර්ශක ඇතුළත් සමීකරණ", desc: "සමාන පාද හා දර්ශක ඇසුරෙන් විසඳීම (ගැටළු 10)" },
            { num: "මට්ටම 04 • 2.3 අභ්‍යාසය", name: "ලඝුගණක නීති", desc: "ලඝුගණක ප්‍රකාශන සුළු කිරීම හා විසඳීම (ගැටළු 10)" },
            { num: "මට්ටම 05 • මිශ්‍ර අභ්‍යාසය", name: "02 පාඩම සමාලෝචනය", desc: "මිශ්‍ර ගැටළු හා සත්‍යාපන අභ්‍යාස (ගැටළු 10)" }
        ],
        en: [
            { num: "Level 01 • 2.1 Review", name: "Indices & Basic Logarithms", desc: "Review Exercise Q1–Q4 (10 Problems)" },
            { num: "Level 02 • Exercise 2.1", name: "Fractional Indices", desc: "Roots, evaluation & positive indices (10 Problems)" },
            { num: "Level 03 • Exercise 2.2", name: "Equations with Indices", desc: "Solving exponential equations (10 Problems)" },
            { num: "Level 04 • Exercise 2.3", name: "Laws of Logarithms", desc: "Evaluating & solving log equations (10 Problems)" },
            { num: "Level 05 • Miscellaneous", name: "Lesson 02 Review", desc: "Mixed simplification & verification (10 Problems)" }
        ]
    };

    function generateLevelData(lang, lvlIdx) {
        const isEn = (lang === 'en');
        if (lvlIdx === 0) {
            const b1 = pick([2, 3, 5]), p1 = pick([2, 3]), q1 = pick([2, 3]), r1 = pick([1, 2, 3]);
            const k1 = p1 * q1 - r1;
            const b2 = pick([2, 3, 5]), m2 = pick([3, 4]), n2 = pick([2, 3]), p2 = pick([1, 2, 3]), c2 = pick([3, 7, 9]);
            const ans2 = Math.pow(b2, p2);
            const b3 = pick([2, 3, 4, 5]), p3 = pick([2, 3]), v3 = Math.pow(b3, p3);
            const q3Mcq = shuffleMcqOptions([frac(1, v3), `-${v3}`, frac(1, b3 * p3), `${v3}`], 0);
            const k4 = pick([2, 3]), p4 = pick([2, 3]), q4 = pick([2, 3]);
            const k4Pow = Math.pow(k4, q4), exp4 = p4 * q4;
            const q4Mcq = shuffleMcqOptions([`${k4Pow}x<sup>${exp4}</sup>`, `${k4 * q4}x<sup>${exp4}</sup>`, `${k4Pow}x<sup>${p4 + q4}</sup>`, `${k4}x<sup>${exp4}</sup>`], 0);
            const algPool = pick([
                { expr: frac(`2pq × 3p`, `6p<sup>2</sup>`), ans: `q`, wrongs: [`pq`, `6q`, frac(`q`, `p`)], hintSi: `2 × 3 = 6 බැවින් සංඛ්‍යා කැපී යයි; p × p = p² ද හරයේ ඇති p² සමඟ කැපී යයි.`, hintEn: `2 × 3 = 6 cancels with 6, and p × p = p² cancels with p².` },
                { expr: frac(`(3a)<sup>-2</sup> × 4a<sup>2</sup>b<sup>2</sup>`, `2ab`), ans: frac(`2b`, `9a`), wrongs: [frac(`2a`, `9b`), frac(`2b`, `3a`), frac(`b`, `9a`)], hintSi: `(3a)⁻² = 1/(9a²) ලෙස ලියා ලවය හා හරය සුළු කරන්න.`, hintEn: `Write (3a)⁻² = 1/(9a²) and cancel common factors.` },
                { expr: `2x<sup>-2</sup> × 5xy`, ans: frac(`10y`, `x`), wrongs: [`10xy`, frac(`10y`, `x<sup>2</sup>`), `10x<sup>3</sup>y`], hintSi: `2 × 5 = 10 සහ x⁻² × x¹ = x⁻¹ = 1/x වේ.`, hintEn: `2 × 5 = 10 and x⁻² × x¹ = x⁻¹ = 1/x.` }
            ]);
            const q5Mcq = shuffleMcqOptions([algPool.ans, ...algPool.wrongs], 0);
            const lgPairs = pick([{ a: 25, b: 4, k: 2 }, { a: 50, b: 20, k: 3 }, { a: 5, b: 2, k: 1 }, { a: 125, b: 8, k: 3 }, { a: 20, b: 5, k: 2 }]);
            const b7 = pick([2, 3, 5]), n7 = pick([2, 3, 4]), k7 = pick([1, 2, 3]);
            const m7 = n7 * Math.pow(b7, k7);
            const logPool = pick([
                { expr: `log<sub>a</sub> 5 + log<sub>a</sub> 4 − log<sub>a</sub> 2`, ans: `log<sub>a</sub> 10`, wrongs: [`log<sub>a</sub> 7`, `log<sub>a</sub> 18`, `log<sub>a</sub> 40`], hintSi: `(5 × 4) ÷ 2 = 10 වේ.`, hintEn: `(5 × 4) ÷ 2 = 10.` },
                { expr: `log<sub>x</sub> 4 + log<sub>x</sub> 12 − log<sub>x</sub> 3`, ans: `log<sub>x</sub> 16`, wrongs: [`log<sub>x</sub> 13`, `log<sub>x</sub> 12`, `log<sub>x</sub> 48`], hintSi: `(4 × 12) ÷ 3 = 16 වේ.`, hintEn: `(4 × 12) ÷ 3 = 16.` },
                { expr: `log<sub>5</sub> 50 + log<sub>5</sub> 2 − log<sub>5</sub> 4`, ans: `2`, wrongs: [`log<sub>5</sub> 25`, `log<sub>5</sub> 48`, `5`], hintSi: `log₅((50 × 2) ÷ 4) = log₅ 25 = log₅ 5² = 2.`, hintEn: `log₅((50 × 2) ÷ 4) = log₅ 25 = log₅ 5² = 2.` }
            ]);
            const q8Mcq = shuffleMcqOptions([logPool.ans, ...logPool.wrongs], 0);
            const b9 = pick([2, 3, 5]), a9 = pick([3, 4, 5, 6]), c9 = pick([2, 3, 4, 5]), x9 = a9 * c9;
            const eq10Pool = pick([{ a: 5, b: 8, c: 4, x: 10 }, { a: 6, b: 10, c: 3, x: 20 }, { a: 4, b: 15, c: 5, x: 12 }, { a: 9, b: 8, c: 6, x: 12 }, { a: 12, b: 5, c: 4, x: 15 }]);
            return {
                title: isEn ? "📘 Level 01 (2.1 Indices — Review Exercise): Indices & Basic Logs (10 Problems)" : "📘 මට්ටම 01 (2.1 දර්ශක — පුනරීක්ෂණ අභ්‍යාසය): දර්ශක හා මූලික ලඝුගණක (ගැටළු 10)",
                overview: isEn ? "Review the laws of indices and basic logarithm laws." : "දර්ශක නීති සහ මූලික ලඝුගණක නීති පුනරීක්ෂණය කරමින් ගැටළු 10 විසඳන්න.",
                questions: [
                    { ex: isEn ? "2.1 Review — Q1" : "2.1 පුනරීක්ෂණ — ගැටළුව 01", type: "num", text: isEn ? `1. Simplify (${b1}<sup>${p1}</sup>)<sup>${q1}</sup> ÷ ${b1}<sup>${r1}</sup> = ${b1}<sup>k</sup>. Find k.` : `1. (${b1}<sup>${p1}</sup>)<sup>${q1}</sup> ÷ ${b1}<sup>${r1}</sup> = ${b1}<sup>k</sup> නම් k සොයන්න.`, prefix: "k =", suffix: "", correctValue: k1, hint: `(${p1}×${q1}) − ${r1}`, explanation: `k = <strong>${k1}</strong>` },
                    { ex: isEn ? "2.1 Review — Q2" : "2.1 පුනරීක්ෂණ — ගැටළුව 02", type: "num", text: isEn ? `2. Find ${frac(`${b2}<sup>${m2}</sup> × ${b2}<sup>${n2}</sup>`, `${b2}<sup>${m2 + n2 - p2}</sup>`)} × ${c2}<sup>0</sup>.` : `2. සුළු කර අගය සොයන්න: ${frac(`${b2}<sup>${m2}</sup> × ${b2}<sup>${n2}</sup>`, `${b2}<sup>${m2 + n2 - p2}</sup>`)} × ${c2}<sup>0</sup>`, prefix: "", suffix: "", correctValue: ans2, hint: `${b2}<sup>${p2}</sup> × 1`, explanation: `<strong>${ans2}</strong>` },
                    { ex: isEn ? "2.1 Review — Q3" : "2.1 පුනරීක්ෂණ — ගැටළුව 03", type: "mcq", text: isEn ? `3. Find ${b3}<sup>−${p3}</sup>.` : `3. ${b3}<sup>−${p3}</sup> හි අගය කුමක් ද?`, options: q3Mcq.options, correctIdx: q3Mcq.correctIdx, hint: `a<sup>−n</sup> = 1 / a<sup>n</sup>`, explanation: `<strong>${frac(1, v3)}</strong>` },
                    { ex: isEn ? "2.1 Review — Q4" : "2.1 පුනරීක්ෂණ — ගැටළුව 04", type: "mcq", text: isEn ? `4. Simplify: (${k4}x<sup>${p4}</sup>)<sup>${q4}</sup> × x<sup>0</sup>` : `4. සුළු කරන්න: (${k4}x<sup>${p4}</sup>)<sup>${q4}</sup> × x<sup>0</sup>`, options: q4Mcq.options, correctIdx: q4Mcq.correctIdx, hint: `(${k4})<sup>${q4}</sup> x<sup>${exp4}</sup>`, explanation: `<strong>${k4Pow}x<sup>${exp4}</sup></strong>` },
                    { ex: isEn ? "2.1 Review — Q5" : "2.1 පුනරීක්ෂණ — ගැටළුව 05", type: "mcq", text: isEn ? `5. Simplify: ${algPool.expr}` : `5. සුළු කරන්න: ${algPool.expr}`, options: q5Mcq.options, correctIdx: q5Mcq.correctIdx, hint: isEn ? algPool.hintEn : algPool.hintSi, explanation: `<strong>${algPool.ans}</strong>` },
                    { ex: isEn ? "2.1 Review — Q6" : "2.1 පුනරීක්ෂණ — ගැටළුව 06", type: "num", text: isEn ? `6. Simplify: lg ${lgPairs.a} + lg ${lgPairs.b}` : `6. සුළු කර අගය සොයන්න: lg ${lgPairs.a} + lg ${lgPairs.b}`, prefix: "", suffix: "", correctValue: lgPairs.k, hint: `lg(${lgPairs.a * lgPairs.b})`, explanation: `<strong>${lgPairs.k}</strong>` },
                    { ex: isEn ? "2.1 Review — Q7" : "2.1 පුනරීක්ෂණ — ගැටළුව 07", type: "num", text: isEn ? `7. Simplify: log<sub>${b7}</sub> ${m7} − log<sub>${b7}</sub> ${n7}` : `7. සුළු කර අගය සොයන්න: log<sub>${b7}</sub> ${m7} − log<sub>${b7}</sub> ${n7}`, prefix: "", suffix: "", correctValue: k7, hint: `log<sub>${b7}</sub>(${m7}/${n7})`, explanation: `<strong>${k7}</strong>` },
                    { ex: isEn ? "2.1 Review — Q8" : "2.1 පුනරීක්ෂණ — ගැටළුව 08", type: "mcq", text: isEn ? `8. Simplify: ${logPool.expr}` : `8. සුළු කරන්න: ${logPool.expr}`, options: q8Mcq.options, correctIdx: q8Mcq.correctIdx, hint: isEn ? logPool.hintEn : logPool.hintSi, explanation: `<strong>${logPool.ans}</strong>` },
                    { ex: isEn ? "2.1 Review — Q9" : "2.1 පුනරීක්ෂණ — ගැටළුව 09", type: "num", text: isEn ? `9. Solve: log<sub>${b9}</sub> x = log<sub>${b9}</sub> ${a9} + log<sub>${b9}</sub> ${c9}` : `9. විසඳන්න: log<sub>${b9}</sub> x = log<sub>${b9}</sub> ${a9} + log<sub>${b9}</sub> ${c9}`, prefix: "x =", suffix: "", correctValue: x9, hint: `${a9} × ${c9}`, explanation: `x = <strong>${x9}</strong>` },
                    { ex: isEn ? "2.1 Review — Q10" : "2.1 පුනරීක්ෂණ — ගැටළුව 10", type: "num", text: isEn ? `10. Solve: lg ${eq10Pool.a} − lg x + lg ${eq10Pool.b} = lg ${eq10Pool.c}` : `10. විසඳන්න: lg ${eq10Pool.a} − lg x + lg ${eq10Pool.b} = lg ${eq10Pool.c}`, prefix: "x =", suffix: "", correctValue: eq10Pool.x, hint: `(${eq10Pool.a * eq10Pool.b}) ÷ x = ${eq10Pool.c}`, explanation: `x = <strong>${eq10Pool.x}</strong>` }
                ]
            };
        }
        return {
            title: LEVEL_META[lang][lvlIdx].name,
            overview: LEVEL_META[lang][lvlIdx].desc,
            questions: []
        };
    }

    const exercises = [];
    for (let idx = 0; idx < 5; idx++) {
        const lvl = generateLevelData(lang, idx);
        const meta = LEVEL_META[lang][idx];
        exercises.push({ tabNum: meta.num, tabName: meta.name, overview: lvl.overview, questions: lvl.questions });
    }
    return {
        headingSi: '🔢 02 පාඩම: දර්ශක හා ලඝුගණක I (අභ්‍යාස 2.1, 2.2, 2.3 & මිශ්‍ර)',
        headingEn: '🔢 Lesson 02: Indices & Logarithms I (Exercises 2.1, 2.2, 2.3 & Misc)',
        exercises: exercises
    };
}

function getLessonExercises(lessonKey, lang) {
    const isEn = (lang === 'en');
    if (lessonKey === 'L02') return buildL02Exercises(lang);
    const lessonObj = GRADE_11_LESSONS.find(l => l.quizzes && l.quizzes.some(q => q.lessonKey === lessonKey));
    const titleText = lessonObj ? `${lessonObj.num} පාඩම: ${lessonObj.title}` : `Lesson ${lessonKey}`;
    return {
        headingSi: `📘 ${titleText}`,
        headingEn: `📘 ${titleText}`,
        exercises: [
            { tabNum: isEn ? 'Level 01' : 'මට්ටම 01', tabName: isEn ? 'Practice Set 01' : 'පුහුණු අභ්‍යාසය 01', overview: isEn ? 'Exercises for this unit are being prepared.' : 'මෙම පාඩමට අදාළ අභ්‍යාස ඉදිරියේදී ඇතුළත් කෙරේ.', questions: [] },
            { tabNum: isEn ? 'Level 02' : 'මට්ටම 02', tabName: isEn ? 'Practice Set 02' : 'පුහුණු අභ්‍යාසය 02', overview: isEn ? 'Exercises for this unit are being prepared.' : 'මෙම පාඩමට අදාළ අභ්‍යාස ඉදිරියේදී ඇතුළත් කෙරේ.', questions: [] }
        ]
    };
}

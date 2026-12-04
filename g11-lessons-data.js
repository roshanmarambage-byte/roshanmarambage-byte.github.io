/* =====================================================================
   11 ශ්‍රේණිය — පාඩම් 01 සිට 25 දක්වා නාමාවලිය සහ වෙන් කළ ස්ථාන (Allocations)
   ගොනු නාමය: g11-lessons-data.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const GRADE_11_LESSONS = [
  {
    num: "01",
    title: "තාත්වික සංඛ්‍යා (Real Numbers)",
    quizzes: [
      {
        title: "01 පාඩම: තාත්වික සංඛ්‍යා - Interactive Quiz",
        info: "අභ්‍යාස 1.1, 1.2 & 1.3 | තරු 3ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l01-real-numbers.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "02",
    title: "දර්ශක හා ලඝුගණක I (Indices and Logarithms I)",
    quizzes: [
      {
        title: "02 පාඩම: දර්ශක හා ලඝුගණක I - Interactive Quiz",
        info: "පාඩම් 02 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l02-indices-and-logarithms-1.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "03",
    title: "දර්ශක හා ලඝුගණක II (Indices and Logarithms II)",
    quizzes: [
      {
        title: "03 පාඩම: දර්ශක හා ලඝුගණක II - Interactive Quiz",
        info: "පාඩම් 03 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l03-indices-and-logarithms-2.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "04",
    title: "ඝන වස්තුවල පෘෂ්ඨ වර්ගඵලය (Surface Area of Solids)",
    quizzes: [
      {
        title: "04 පාඩම: ඝන වස්තුවල පෘෂ්ඨ වර්ගඵලය - Interactive Quiz",
        info: "පාඩම් 04 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l04-surface-area-of-solids.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "05",
    title: "ඝන වස්තුවල පරිමාව (Volume of Solids)",
    quizzes: [
      {
        title: "05 පාඩම: ඝන වස්තුවල පරිමාව - Interactive Quiz",
        info: "පාඩම් 05 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l05-volume-of-solids.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "06",
    title: "ද්විපද ප්‍රකාශන (Binomial Expressions)",
    quizzes: [
      {
        title: "06 පාඩම: ද්විපද ප්‍රකාශන - Interactive Quiz",
        info: "පාඩම් 06 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l06-binomial-expressions.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "07",
    title: "සමීකරණ (Equations)",
    quizzes: [
      {
        title: "07 පාඩම: සමීකරණ - Interactive Quiz",
        info: "පාඩම් 07 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l07-equations.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "08",
    title: "වර්ගඵලය (Area)",
    quizzes: [
      {
        title: "08 පාඩම: වර්ගඵලය - Interactive Quiz",
        info: "පාඩම් 08 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l08-area.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "09",
    title: "ප්‍රතිශත (Percentages)",
    quizzes: [
      {
        title: "09 පාඩම: හීන වන ශේෂය - Interactive Quizzes",
        info: "හීන වන ශේෂ ක්‍රමය | තරු 4ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l09-reducing-balance.html",
        maxStars: 4
      },
      {
        title: "09 පාඩම: වැල් පොලිය - Interactive Quizzes",
        info: "වැල් පොලී ක්‍රමය | තරු 4ක් දිනාගන්න | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l09-compound-interest.html",
        maxStars: 4
      }
    ],
    forms: []
  },
  {
    num: "10",
    title: "කොටස් වෙළඳපොළ (Share Market)",
    quizzes: [
      {
        title: "10 පාඩම: කොටස් වෙළඳපොළ - Interactive Quiz",
        info: "පාඩම් 10 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l10-sharemarket.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "11",
    title: "මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය (Mid-Point Theorem)",
    quizzes: [
      {
        title: "11 පාඩම: මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය - Interactive Quiz",
        info: "පාඩම් 11 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l11-mid-point-theorem.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "12",
    title: "ප්‍රස්තාර (Graphs)",
    quizzes: [
      {
        title: "12 පාඩම: ප්‍රස්තාර - Interactive Quiz",
        info: "පාඩම් 12 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l12-graphs.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "13",
    title: "සමීකරණ II (Equations II)",
    quizzes: [
      {
        title: "13 පාඩම: සමීකරණ II - Interactive Quiz",
        info: "පාඩම් 13 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l13-equations.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "14",
    title: "සමකෝණී ත්‍රිකෝණ (Equi-Angular Triangles)",
    quizzes: [
      {
        title: "14 පාඩම: සමකෝණී ත්‍රිකෝණ - Interactive Quiz",
        info: "පාඩම් 14 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l14-equi-angular-triangles.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "15",
    title: "දත්ත නිරූපණය (Data Representation)",
    quizzes: [
      {
        title: "15 පාඩම: දත්ත නිරූපණය - Interactive Quiz",
        info: "පාඩම් 15 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l15-data-representation.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "16",
    title: "ගුණෝත්තර ශ්‍රේණි (Geometric Progressions)",
    quizzes: [
      {
        title: "16 පාඩම: ගුණෝත්තර ශ්‍රේණි - Interactive Quiz",
        info: "පාඩම් 16 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l16-geometric-progressions.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "17",
    title: "පයිතගරස් ප්‍රමේයය (Pythagoras Theorem)",
    quizzes: [
      {
        title: "17 පාඩම: පයිතගරස් ප්‍රමේයය - Interactive Quiz",
        info: "පාඩම් 17 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l17-pythagoras-theorem.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "18",
    title: "ත්‍රිකෝණමිතිය (Trigonometry)",
    quizzes: [
      {
        title: "18 පාඩම: ත්‍රිකෝණමිතිය - Interactive Quiz",
        info: "පාඩම් 18 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l18-trigonometry.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "19",
    title: "න්‍යාස (Matrices)",
    quizzes: [
      {
        title: "19 පාඩම: න්‍යාස - Interactive Quiz",
        info: "පාඩම් 19 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l19-matrices.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "20",
    title: "අසමානතා (Inequalities)",
    quizzes: [
      {
        title: "20 පාඩම: අසමානතා - Interactive Quiz",
        info: "පාඩම් 20 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l20-inequalities.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "21",
    title: "පරිවෘත්ත (Circumcircles)",
    quizzes: [
      {
        title: "21 පාඩම: පරිවෘත්ත - Interactive Quiz",
        info: "පාඩම් 21 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l21-circumcircles.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "22",
    title: "ස්පර්ශක (Tangents)",
    quizzes: [
      {
        title: "22 පාඩම: ස්පර්ශක - Interactive Quiz",
        info: "පාඩම් 22 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l22-tangents.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "23",
    title: "නිර්මාණ (Constructions)",
    quizzes: [
      {
        title: "23 පාඩම: නිර්මාණ - Interactive Quiz",
        info: "පාඩම් 23 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l23-constructions.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "24",
    title: "කුලක (Sets)",
    quizzes: [
      {
        title: "24 පාඩම: කුලක - Interactive Quiz",
        info: "පාඩම් 24 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l24-sets.html",
        maxStars: 3
      }
    ],
    forms: []
  },
  {
    num: "25",
    title: "සම්භාවිතාව (Probability)",
    quizzes: [
      {
        title: "25 පාඩම: සම්භාවිතාව - Interactive Quiz",
        info: "පාඩම් 25 ක්‍රියාකාරකම | සිංහල & English මාධ්‍ය | ගණිතගෙදර",
        externalUrl: "g11-l25-probability.html",
        maxStars: 3
      }
    ],
    forms: []
  }
];
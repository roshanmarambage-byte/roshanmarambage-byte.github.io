/* =====================================================================
   9 ශ්‍රේණිය — පාඩම් නාමාවලිය
   ගොනු නාමය: g9-lessons-data.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const LESSONS_DATA = [
    { id:'L01', num:'01', term:1, si:'සංඛ්‍යා රටා', en:'Number Sequences', formUrl:'', subs:[
        { key:'1.1', si:'අභ්‍යාසය 1.1: පොදු පදයෙන් පද සෙවීම', en:'Exercise 1.1: Terms from General Term' },
        { key:'1.2', si:'අභ්‍යාසය 1.2: සංඛ්‍යා රටාවක පොදු පදය (Tn)', en:'Exercise 1.2: Finding General Term (Tn)' },
        { key:'1.3', si:'අභ්‍යාසය 1.3: සංඛ්‍යා රටා ආශ්‍රිත වගන්ති ගැටලු', en:'Exercise 1.3: Word Problems on Sequences' }
    ]},
    { id:'L02', num:'02', term:1, si:'ද්විමය සංඛ්‍යා', en:'Binary Numbers', formUrl:'', subs:[
        { key:'2.1', si:'අභ්‍යාසය 2.1: දශමය සංඛ්‍යා ද්විමය බවට හැරවීම', en:'Exercise 2.1: Decimal to Binary Conversion' },
        { key:'2.2', si:'අභ්‍යාසය 2.2: ද්විමය සංඛ්‍යා දශමය බවට හැරවීම', en:'Exercise 2.2: Binary to Decimal Conversion' },
        { key:'2.3', si:'අභ්‍යාසය 2.3: ද්විමය සංඛ්‍යා එකතු කිරීම', en:'Exercise 2.3: Binary Addition' },
        { key:'2.4', si:'අභ්‍යාසය 2.4: ද්විමය සංඛ්‍යා අඩු කිරීම', en:'Exercise 2.4: Binary Subtraction' }
    ]},
    { id:'L03', num:'03', term:1, si:'භාග', en:'Fractions', formUrl:'', subs:[
        { key:'3.1', si:'අභ්‍යාසය 3.1: භාග "න්" (of) ආශ්‍රිත ගැටලු', en:'Exercise 3.1: Fractions with "of"' },
        { key:'3.2', si:'අභ්‍යාසය 3.2: භාග සුළු කිරීමේ පිළිවෙළ (BODMAS)', en:'Exercise 3.2: Order of Operations (BODMAS)' }
    ]},
    { id:'L04', num:'04', term:1, si:'ප්‍රතිශත', en:'Percentages', formUrl:'', subs:[
        { key:'4.1', si:'අභ්‍යාසය 4.1: ලාභය හා අලාභය', en:'Exercise 4.1: Profit and Loss' },
        { key:'4.2', si:'අභ්‍යාසය 4.2: ලාභ හා අලාභ ප්‍රතිශත', en:'Exercise 4.2: Percentage Profit and Loss' },
        { key:'4.3', si:'අභ්‍යාසය 4.3: වට්ටම් හා කොමිස් මුදල්', en:'Exercise 4.3: Discounts and Commissions' }
    ]},
    { id:'L05', num:'05', term:1, si:'වීජීය ප්‍රකාශන', en:'Algebraic Expressions', formUrl:'', subs:[
        { key:'5.1', si:'අභ්‍යාසය 5.1: වීජීය ප්‍රකාශනවල අගය සෙවීම', en:'Exercise 5.1: Substitution in Algebraic Expressions' },
        { key:'5.2', si:'අභ්‍යාසය 5.2: ද්විපද ප්‍රකාශන දෙකක ගුණිතය ප්‍රසාරණය', en:'Exercise 5.2: Expansion of Binomial Products' }
    ]},
    { id:'L06', num:'06', term:1, si:'වීජීය ප්‍රකාශනවල සාධක', en:'Factors of Algebraic Expressions', formUrl:'', subs:[
        { key:'6.1', si:'අභ්‍යාසය 6.1: පද යුගල වශයෙන් සාධක සෙවීම', en:'Exercise 6.1: Factorizing by Grouping' },
        { key:'6.2', si:'අභ්‍යාසය 6.2: වර්ගජ ත්‍රිපද ප්‍රකාශන සාධක', en:'Exercise 6.2: Factorizing Quadratic Trinomials' },
        { key:'6.3', si:'අභ්‍යාසය 6.3: වර්ග දෙකක අන්තරය', en:'Exercise 6.3: Difference of Two Squares' }
    ]},
    { id:'L07', num:'07', term:1, si:'ප්‍රත්‍යක්ෂ', en:'Axioms', formUrl:'', subs:[
        { key:'7.1', si:'අභ්‍යාසය 7.1: පළමු ප්‍රත්‍යක්ෂය (සමාන දේට සමාන දේ)', en:'Exercise 7.1: Axiom 1 (Transitivity)' },
        { key:'7.2', si:'අභ්‍යාසය 7.2: දෙවන ප්‍රත්‍යක්ෂය (සමාන දේ එකතු කිරීම)', en:'Exercise 7.2: Axiom 2 (Addition)' },
        { key:'7.3', si:'අභ්‍යාසය 7.3: තෙවන ප්‍රත්‍යක්ෂය (සමාන දේ අඩු කිරීම)', en:'Exercise 7.3: Axiom 3 (Subtraction)' },
        { key:'7.4', si:'අභ්‍යාසය 7.4: සිව්වන හා පස්වන ප්‍රත්‍යක්ෂ', en:'Exercise 7.4: Axioms 4 & 5 (Multiply/Divide)' }
    ]},
    { id:'L08', num:'08', term:1, si:'සරල රේඛා හා සමාන්තර රේඛා ආශ්‍රිත කෝණ', en:'Angles Related to Straight & Parallel Lines', formUrl:'', subs:[
        { key:'8.1', si:'අභ්‍යාසය 8.1: සරල රේඛාවක් මත බද්ධ කෝණ', en:'Exercise 8.1: Adjacent Angles on a Straight Line' },
        { key:'8.2', si:'අභ්‍යාසය 8.2: ප්‍රතිමුඛ කෝණ', en:'Exercise 8.2: Vertically Opposite Angles' },
        { key:'8.3', si:'අභ්‍යාසය 8.3: අනුරූප, ඒකාන්තර හා මිත්‍ර කෝණ හඳුනාගැනීම', en:'Exercise 8.3: Corresponding, Alternate & Allied Angles' },
        { key:'8.4', si:'අභ්‍යාසය 8.4: සමාන්තර රේඛා ආශ්‍රිත කෝණ සෙවීම', en:'Exercise 8.4: Angles on Parallel Lines' }
    ]},
    { id:'L09', num:'09', term:1, si:'ද්‍රව මිනුම්', en:'Liquid Measurements', formUrl:'', subs:[
        { key:'9.1', si:'අභ්‍යාසය 9.1: ඝනකාභ ධාරිතාව (cm³ හා ml)', en:'Exercise 9.1: Cuboid Capacity (cm³ & ml)' },
        { key:'9.2', si:'අභ්‍යාසය 9.2: විශාල ටැංකි ධාරිතාව (m³ හා ලීටර්)', en:'Exercise 9.2: Large Tank Capacity (m³ & Litres)' }
    ]},
    { id:'L10', num:'10', term:2, si:'අනුලෝම සමානුපාත', en:'Direct Proportion', formUrl:'', subs:[
        { key:'10.1', si:'අභ්‍යාසය 10.1: අනුලෝම සමානුපාත හඳුනාගැනීම', en:'Exercise 10.1: Identifying Direct Proportion' },
        { key:'10.2', si:'අභ්‍යාසය 10.2: ඒකීය ක්‍රමයෙන් ගැටලු විසඳීම', en:'Exercise 10.2: Unitary Method' },
        { key:'10.3', si:'අභ්‍යාසය 10.3: අනුපාත ක්‍රමය (a:b = u:v)', en:'Exercise 10.3: Proportion Method' },
        { key:'10.4', si:'අභ්‍යාසය 10.4: වීජීය ක්‍රමය (y = kx)', en:'Exercise 10.4: Algebraic Method (y = kx)' },
        { key:'10.5', si:'අභ්‍යාසය 10.5: විදේශ මුදල් හුවමාරුව', en:'Exercise 10.5: Currency Conversion' }
    ]},
    { id:'L11', num:'11', term:2, si:'ගණකය', en:'Calculator', formUrl:'', subs:[
        { key:'11.1', si:'අභ්‍යාසය 11.1: මූලික ගණිත කර්ම හා යතුරු පිළිවෙළ', en:'Exercise 11.1: Basic Operations & Key Order' },
        { key:'11.2', si:'අභ්‍යාසය 11.2: ප්‍රතිශත (%) යතුර භාවිතය', en:'Exercise 11.2: Using the Percentage (%) Key' },
        { key:'11.3', si:'අභ්‍යාසය 11.3: වර්ග කිරීමේ (x²) යතුර භාවිතය', en:'Exercise 11.3: Using the Square (x²) Key' },
        { key:'11.4', si:'අභ්‍යාසය 11.4: වර්ගමූල (√) යතුර භාවිතය', en:'Exercise 11.4: Using the Square Root (√) Key' }
    ]},
    { id:'L12', num:'12', term:2, si:'දර්ශක', en:'Indices', formUrl:'', subs:[
        { key:'12.1', si:'අභ්‍යාසය 12.1: සමාන පාද සහිත බල ගුණ කිරීම', en:'Exercise 12.1: Multiplying Powers' },
        { key:'12.2', si:'අභ්‍යාසය 12.2: සමාන පාද සහිත බල බෙදීම', en:'Exercise 12.2: Dividing Powers' },
        { key:'12.3', si:'අභ්‍යාසය 12.3: ඍණ දර්ශක', en:'Exercise 12.3: Negative Indices' },
        { key:'12.4', si:'අභ්‍යාසය 12.4: ශුන්‍ය දර්ශකය', en:'Exercise 12.4: Zero Index' },
        { key:'12.5', si:'අභ්‍යාසය 12.5: බලයක බලය', en:'Exercise 12.5: Power of a Power' }
    ]},
    { id:'L13', num:'13', term:2, si:'වටැයීම හා විද්‍යාත්මක අංකනය', en:'Rounding Off & Scientific Notation', formUrl:'', subs:[
        { key:'13.1', si:'අභ්‍යාසය 13.1: 1 හෝ 1ට වැඩි සංඛ්‍යා විද්‍යාත්මක අංකනයෙන්', en:'Exercise 13.1: Scientific Notation (>= 1)' },
        { key:'13.2', si:'අභ්‍යාසය 13.2: 0 හා 1 අතර සංඛ්‍යා විද්‍යාත්මක අංකනයෙන්', en:'Exercise 13.2: Scientific Notation (0 to 1)' },
        { key:'13.3', si:'අභ්‍යාසය 13.3: විද්‍යාත්මක අංකනය සාමාන්‍ය ආකාරයට', en:'Exercise 13.3: Standard to General Form' },
        { key:'13.4', si:'අභ්‍යාසය 13.4: ආසන්න 10ට වටැයීම', en:'Exercise 13.4: Rounding to Nearest 10' },
        { key:'13.5', si:'අභ්‍යාසය 13.5: ආසන්න 100ට හා 1000ට වටැයීම', en:'Exercise 13.5: Rounding to Nearest 100 & 1000' },
        { key:'13.6', si:'අභ්‍යාසය 13.6: දශම සංඛ්‍යා වටැයීම හා ඇස්තමේන්තු', en:'Exercise 13.6: Rounding Decimals & Estimation' }
    ]},
    { id:'L14', num:'14', term:2, si:'පථ හා නිර්මාණ', en:'Loci and Constructions', formUrl:'', subs:[
        { key:'14.1', si:'අභ්‍යාසය 14.1: මූලික පථ (වෘත්තය හා ලම්බ සමච්ඡේදකය)', en:'Exercise 14.1: Loci 1 & 2 (Circle & Perp. Bisector)' },
        { key:'14.2', si:'අභ්‍යාසය 14.2: සමාන්තර රේඛා හා කෝණ සමච්ඡේදක පථ', en:'Exercise 14.2: Loci 3 & 4 (Parallel & Angle Bisector)' },
        { key:'14.3', si:'අභ්‍යාසය 14.3: ලම්බක නිර්මාණ', en:'Exercise 14.3: Perpendicular Constructions' },
        { key:'14.4', si:'අභ්‍යාසය 14.4: විශේෂ කෝණ නිර්මාණ', en:'Exercise 14.4: Angle Constructions' }
    ]},
    { id:'L15', num:'15', term:2, si:'සමීකරණ', en:'Equations', formUrl:'', subs:[
        { key:'15.1', si:'අභ්‍යාසය 15.1: වරහන් දෙවර්ගයක් සහිත සරල සමීකරණ', en:'Exercise 15.1: Equations with Nested Brackets' },
        { key:'15.2', si:'අභ්‍යාසය 15.2: භාග සහිත සරල සමීකරණ', en:'Exercise 15.2: Equations with Fractions' },
        { key:'15.3', si:'අභ්‍යාසය 15.3: සමගාමී සමීකරණ විසඳීම', en:'Exercise 15.3: Simultaneous Equations' }
    ]},
    { id:'L16', num:'16', term:2, si:'ත්‍රිකෝණයක කෝණ', en:'Angles of a Triangle', formUrl:'', subs:[
        { key:'16.1', si:'අභ්‍යාසය 16.1: ත්‍රිකෝණයක අභ්‍යන්තර කෝණ ඓක්‍යය', en:'Exercise 16.1: Interior Angles of a Triangle' },
        { key:'16.2', si:'අභ්‍යාසය 16.2: ත්‍රිකෝණයක බාහිර කෝණ ප්‍රමේයය', en:'Exercise 16.2: Exterior Angle Theorem' }
    ]},
    { id:'L17', num:'17', term:2, si:'සූත්‍ර', en:'Formulae', formUrl:'', subs:[
        { key:'17.1', si:'අභ්‍යාසය 17.1: සූත්‍රයක උක්තය වෙනස් කිරීම', en:'Exercise 17.1: Changing the Subject of a Formula' },
        { key:'17.2', si:'අභ්‍යාසය 17.2: සූත්‍රවලට ආදේශ කිරීම', en:'Exercise 17.2: Substitution in Formulae' }
    ]},
    { id:'L18', num:'18', term:2, si:'වෘත්තයක පරිධිය', en:'Circumference of a Circle', formUrl:'', subs:[
        { key:'18.1', si:'අභ්‍යාසය 18.1: වෘත්තයක පරිධිය සෙවීම (C = 2πr)', en:'Exercise 18.1: Circumference of a Circle' },
        { key:'18.2', si:'අභ්‍යාසය 18.2: අර්ධ වෘත්ත හා සංයුක්ත රූපවල පරිමිතිය', en:'Exercise 18.2: Perimeter of Semicircles & Composites' },
        { key:'18.3', si:'අභ්‍යාසය 18.3: පරිධිය ආශ්‍රිත ප්‍රායෝගික ගැටලු', en:'Exercise 18.3: Applications of Circumference' }
    ]},
    { id:'L19', num:'19', term:2, si:'පයිතගරස් සම්බන්ධය', en:'Pythagorean Relations', formUrl:'', subs:[
        { key:'19.1', si:'අභ්‍යාසය 19.1: කර්ණය හා පයිතගරස් සම්බන්ධය හඳුනාගැනීම', en:'Exercise 19.1: Hypotenuse & Pythagoras Relation' },
        { key:'19.2', si:'අභ්‍යාසය 19.2: පයිතගරස් ප්‍රමේයයෙන් පාද සෙවීම', en:'Exercise 19.2: Finding Sides using Pythagoras' }
    ]},
    { id:'L20', num:'20', term:2, si:'ප්‍රස්තාර', en:'Graphs', formUrl:'', subs:[
        { key:'20.1', si:'අභ්‍යාසය 20.1: ශ්‍රිත හා පටිපාටිගත යුගල', en:'Exercise 20.1: Functions & Ordered Pairs' },
        { key:'20.2', si:'අභ්‍යාසය 20.2: y = mx ප්‍රස්තාර හා අනුක්‍රමණය', en:'Exercise 20.2: y = mx Graphs & Gradient' },
        { key:'20.3', si:'අභ්‍යාසය 20.3: y = mx + c ප්‍රස්තාර හා අන්තඃඛණ්ඩය', en:'Exercise 20.3: y = mx + c & Intercept' }
    ]},
    { id:'L21', num:'21', term:3, si:'අසමානතා', en:'Inequalities', formUrl:'', subs:[
        { key:'21.1', si:'අභ්‍යාසය 21.1: x ± a ≷ b ආකාරයේ අසමානතා', en:'Exercise 21.1: Inequalities (x ± a)' },
        { key:'21.2', si:'අභ්‍යාසය 21.2: ax ≷ b හා x/a ≷ b අසමානතා', en:'Exercise 21.2: Inequalities (ax and x/a)' }
    ]},
    { id:'L22', num:'22', term:3, si:'කුලක', en:'Sets', formUrl:'', subs:[
        { key:'22.1', si:'අභ්‍යාසය 22.1: පරිමිත, අපරිමිත, සමාන හා තුල්‍ය කුලක', en:'Exercise 22.1: Finite, Infinite, Equal & Equivalent Sets' },
        { key:'22.2', si:'අභ්‍යාසය 22.2: උප කුලක (⊂) හා සර්වත්‍ර කුලකය', en:'Exercise 22.2: Subsets & Universal Set' },
        { key:'22.4', si:'අභ්‍යාසය 22.4: කුලක ඡේදනය (∩) හා මේලය (∪)', en:'Exercise 22.4: Intersection & Union of Sets' },
        { key:'22.5', si:'අභ්‍යාසය 22.5: කුලක අනුපූරකය (A\')', en:'Exercise 22.5: Complement of a Set' }
    ]},
    { id:'L23', num:'23', term:3, si:'වර්ගඵලය', en:'Area', formUrl:'', subs:[
        { key:'23.1', si:'අභ්‍යාසය 23.1: සමාන්තරාස්‍රයක වර්ගඵලය', en:'Exercise 23.1: Area of a Parallelogram' },
        { key:'23.2', si:'අභ්‍යාසය 23.2: ත්‍රපීසියමක වර්ගඵලය', en:'Exercise 23.2: Area of a Trapezium' },
        { key:'23.3', si:'අභ්‍යාසය 23.3: වෘත්තයක වර්ගඵලය', en:'Exercise 23.3: Area of a Circle' }
    ]},
    { id:'L24', num:'24', term:3, si:'සම්භාවිතාව', en:'Probability', formUrl:'', subs:[
        { key:'24.1', si:'අභ්‍යාසය 24.1: සසම්භාවී පරීක්ෂණ හඳුනාගැනීම', en:'Exercise 24.1: Random Experiments' },
        { key:'24.2', si:'අභ්‍යාසය 24.2: නියැදි අවකාශය (S) හා n(S)', en:'Exercise 24.2: Sample Space S & n(S)' },
        { key:'24.3', si:'අභ්‍යාසය 24.3: සම සිද්ධි (Equally Likely Outcomes)', en:'Exercise 24.3: Equally Likely Outcomes' },
        { key:'24.4', si:'අභ්‍යාසය 24.4: සම්භාවිතාව ගණනය කිරීම', en:'Exercise 24.4: Calculating Probability' }
    ]},
    { id:'L25', num:'25', term:3, si:'බහු-අස්‍රවල කෝණ', en:'Angles of Polygons', formUrl:'', subs:[
        { key:'25.1', si:'අභ්‍යාසය 25.1: බහු-අස්‍රයක අභ්‍යන්තර කෝණ ඓක්‍යය', en:'Exercise 25.1: Sum of Interior Angles of Polygons' },
        { key:'25.2', si:'අභ්‍යාසය 25.2: බහු-අස්‍රයක බාහිර කෝණ ඓක්‍යය (360°)', en:'Exercise 25.2: Sum of Exterior Angles (360°)' },
        { key:'25.3', si:'අභ්‍යාසය 25.3: සවිධි බහු-අස්‍රවල කෝණ', en:'Exercise 25.3: Angles of Regular Polygons' }
    ]},
    { id:'L26', num:'26', term:3, si:'වීජීය භාග', en:'Algebraic Fractions', formUrl:'', subs:[
        { key:'26.1', si:'අභ්‍යාසය 26.1: සමාන සංඛ්‍යාත්මක හර සහිත වීජීය භාග', en:'Exercise 26.1: Equal Numerical Denominators' },
        { key:'26.2', si:'අභ්‍යාසය 26.2: අසමාන සංඛ්‍යාත්මක හර සහිත වීජීය භාග', en:'Exercise 26.2: Unequal Numerical Denominators' },
        { key:'26.3', si:'අභ්‍යාසය 26.3: සමාන වීජීය හර සහිත භාග', en:'Exercise 26.3: Equal Algebraic Denominators' },
        { key:'26.4', si:'අභ්‍යාසය 26.4: ලවය හා හරය දෙකෙහිම වීජීය ප්‍රකාශන', en:'Exercise 26.4: Algebraic Expressions in Num. & Den.' }
    ]},
    { id:'L27', num:'27', term:3, si:'පරිමාණ රූප', en:'Scale Diagrams', formUrl:'', subs:[
        { key:'27.1', si:'අභ්‍යාසය 27.1: ත්‍රි-ඉලක්කම් දිගංශය හා ප්‍රතිවිරුද්ධ දිගංශය', en:'Exercise 27.1: Bearings & Reverse Bearings' },
        { key:'27.2', si:'අභ්‍යාසය 27.2: දිශා හා ගමන් මාර්ග දිගංශ', en:'Exercise 27.2: Compass & Route Bearings' },
        { key:'27.3', si:'අභ්‍යාසය 27.3: පරිමාණ රූප හා පරිමාණ අනුපාත (1:N)', en:'Exercise 27.3: Scale Diagrams & Ratios (1:N)' }
    ]},
    { id:'L28', num:'28', term:3, si:'දත්ත නිරූපණය හා අර්ථ කථනය', en:'Data Representation & Interpretation', formUrl:'', subs:[
        { key:'28.1', si:'අභ්‍යාසය 28.1: අසමූහිත සංඛ්‍යාත ව්‍යාප්ති (මාතය, මධ්‍යස්ථය, මධ්‍යන්‍යය)', en:'Exercise 28.1: Ungrouped Data (Mode, Median, Mean)' },
        { key:'28.2', si:'අභ්‍යාසය 28.2: සමූහිත සංඛ්‍යාත ව්‍යාප්ති හා පන්ති ප්‍රාන්තර', en:'Exercise 28.2: Grouped Distributions & Class Intervals' },
        { key:'28.3', si:'අභ්‍යාසය 28.3: මාත පන්තිය හා මධ්‍යස්ථ පන්තිය', en:'Exercise 28.3: Modal Class & Median Class' }
    ]}
];

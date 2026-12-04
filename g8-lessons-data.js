/* =====================================================================
   8 ශ්‍රේණිය — පාඩම් 01 සිට 30 දක්වා නාමාවලිය
   ගොනු නාමය: g8-lessons-data.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const LESSONS_DATA = [
    { id:'L01', num:'01', term:1, si:'සංඛ්‍යා රටා', en:'Number Patterns', formUrl:'', subs:[
        { key:'1.1', si:'අභ්‍යාසය 1.1: සංඛ්‍යා රටා හා පද හඳුනාගැනීම', en:'Exercise 1.1: Number Patterns & Terms' },
        { key:'1.2', si:'අභ්‍යාසය 1.2: ගුණාකාර රටාවල සාධාරණ පදය', en:'Exercise 1.2: General Term of Multiples' },
        { key:'1.3', si:'අභ්‍යාසය 1.3: ඔත්තේ සංඛ්‍යා රටාවේ සාධාරණ පදය (2n - 1)', en:'Exercise 1.3: General Term of Odd Numbers (2n - 1)' },
        { key:'1.4', si:'අභ්‍යාසය 1.4: සමචතුරස්‍ර හා ත්‍රිකෝණ සංඛ්‍යා රටා', en:'Exercise 1.4: Square & Triangular Number Patterns' }
    ]},
    { id:'L02', num:'02', term:1, si:'පරිමිතිය', en:'Perimeter', formUrl:'', subs:[
        { key:'2.1', si:'අභ්‍යාසය 2.1: සංයුක්ත සරල රේඛීය තල රූපවල පරිමිතිය', en:'Exercise 2.1: Perimeter of Composite Plane Figures' }
    ]},
    { id:'L03', num:'03', term:1, si:'කෝණ', en:'Angles', formUrl:'', subs:[
        { key:'3.1', si:'අභ්‍යාසය 3.1: අනුපූරක හා පරිපූරක කෝණ', en:'Exercise 3.1: Complementary & Supplementary Angles' },
        { key:'3.2', si:'අභ්‍යාසය 3.2: සරල රේඛාවක් මත බද්ධ කෝණ (180°)', en:'Exercise 3.2: Adjacent Angles on a Straight Line' },
        { key:'3.3', si:'අභ්‍යාසය 3.3: ලක්ෂ්‍යයක් වටා කෝණ ඓක්‍යය (360°)', en:'Exercise 3.3: Angles Around a Point (360°)' },
        { key:'3.4', si:'අභ්‍යාසය 3.4: ප්‍රතිමුඛ කෝණ', en:'Exercise 3.4: Vertically Opposite Angles' }
    ]},
    { id:'L04', num:'04', term:1, si:'සදිශ සංඛ්‍යා', en:'Directed Numbers', formUrl:'', subs:[
        { key:'4.1', si:'අභ්‍යාසය 4.1: සංඛ්‍යා රේඛාවෙන් සදිශ සංඛ්‍යා අඩු කිරීම', en:'Exercise 4.1: Subtracting Directed Numbers (Number Line)' },
        { key:'4.2', si:'අභ්‍යාසය 4.2: ආකල ප්‍රතිලෝමයෙන් සදිශ සංඛ්‍යා අඩු කිරීම', en:'Exercise 4.2: Subtracting Directed Numbers' },
        { key:'4.3', si:'අභ්‍යාසය 4.3: සදිශ සංඛ්‍යා ගුණ කිරීම', en:'Exercise 4.3: Multiplying Directed Numbers' },
        { key:'4.4', si:'අභ්‍යාසය 4.4: සදිශ සංඛ්‍යා බෙදීම', en:'Exercise 4.4: Dividing Directed Numbers' }
    ]},
    { id:'L05', num:'05', term:1, si:'වීජීය ප්‍රකාශන', en:'Algebraic Expressions', formUrl:'', subs:[
        { key:'5.1', si:'අභ්‍යාසය 5.1: අඥාත තුනක් ඇති වීජීය ප්‍රකාශන ගොඩනැගීම', en:'Exercise 5.1: Building Expressions (3 Unknowns)' },
        { key:'5.2', si:'අභ්‍යාසය 5.2: ධන සංඛ්‍යාවකින් ගුණ කිරීම', en:'Exercise 5.2: Multiplying by a Positive Number' },
        { key:'5.3', si:'අභ්‍යාසය 5.3: ඍණ සංඛ්‍යාවකින් ගුණ කිරීම', en:'Exercise 5.3: Multiplying by a Negative Number' },
        { key:'5.4', si:'අභ්‍යාසය 5.4: වීජීය පදයක් වීජීය පදයකින් ගුණ කිරීම', en:'Exercise 5.4: Multiplying Algebraic Terms' },
        { key:'5.5', si:'අභ්‍යාසය 5.5: වීජීය ප්‍රකාශනයක් වීජීය පදයකින් ගුණ කිරීම', en:'Exercise 5.5: Multiplying Expression by Term' },
        { key:'5.6', si:'අභ්‍යාසය 5.6: වීජීය ප්‍රකාශන දෙකක ඓක්‍යය සුළු කිරීම', en:'Exercise 5.6: Adding Algebraic Expressions' },
        { key:'5.7', si:'අභ්‍යාසය 5.7: වීජීය ප්‍රකාශන දෙකක අන්තරය සුළු කිරීම', en:'Exercise 5.7: Subtracting Algebraic Expressions' },
        { key:'5.8', si:'අභ්‍යාසය 5.8: අඥාත සඳහා නිඛිල ආදේශ කිරීම', en:'Exercise 5.8: Substituting Integers' }
    ]},
    { id:'L06', num:'06', term:1, si:'ඝන වස්තු', en:'Solids', formUrl:'', subs:[
        { key:'6.1', si:'අභ්‍යාසය 6.1: අෂ්ටතලය, ද්වාදසතලය හා විංසතිතලය', en:'Exercise 6.1: Octahedron, Dodecahedron & Icosahedron' },
        { key:'6.2', si:'අභ්‍යාසය 6.2: ඔයිලර් සම්බන්ධතාව (V + F = E + 2)', en:'Exercise 6.2: Euler’s Relation (V + F = E + 2)' },
        { key:'6.3', si:'අභ්‍යාසය 6.3: ප්ලේටෝ කැට (Platonic Solids)', en:'Exercise 6.3: Platonic Solids' }
    ]},
    { id:'L07', num:'07', term:1, si:'සාධක', en:'Factors', formUrl:'', subs:[
        { key:'7.1', si:'අභ්‍යාසය 7.1: වීජීය පදවල ම.පො.සා. (HCF)', en:'Exercise 7.1: HCF of Algebraic Terms' },
        { key:'7.2', si:'අභ්‍යාසය 7.2: සංඛ්‍යාත්මක සාධක වෙන් කිරීම', en:'Exercise 7.2: Factorizing with Positive Numerical HCF' },
        { key:'7.3', si:'අභ්‍යාසය 7.3: ඍණ සාධකයක් වෙන් කිරීම', en:'Exercise 7.3: Factorizing with a Negative Factor' },
        { key:'7.4', si:'අභ්‍යාසය 7.4: වීජීය සාධක වෙන් කිරීම', en:'Exercise 7.4: Factorizing with Algebraic HCF' }
    ]},
    { id:'L08', num:'08', term:1, si:'වර්ගමූලය', en:'Square Root', formUrl:'', subs:[
        { key:'8.1', si:'අභ්‍යාසය 8.1: ධන නිඛිලයක වර්ගය හා පූර්ණ වර්ග', en:'Exercise 8.1: Squares & Perfect Squares' },
        { key:'8.2', si:'අභ්‍යාසය 8.2: පූර්ණ වර්ගයක එකස්ථානයේ ඉලක්කම', en:'Exercise 8.2: Units Digit of Perfect Squares' },
        { key:'8.3', si:'අභ්‍යාසය 8.3: ප්‍රථමක සාධක මගින් වර්ගමූලය', en:'Exercise 8.3: Square Root by Prime Factors' },
        { key:'8.4', si:'අභ්‍යාසය 8.4: නිරීක්ෂණයෙන් වර්ගමූලය (101 - 1000)', en:'Exercise 8.4: Square Root by Observation' }
    ]},
    { id:'L09', num:'09', term:1, si:'ස්කන්ධය', en:'Mass', formUrl:'', subs:[
        { key:'9.1', si:'අභ්‍යාසය 9.1: මෙට්‍රික් ටොන් (t) හා කිලෝග්‍රෑම් (kg)', en:'Exercise 9.1: Metric Tons (t) & Kilograms (kg)' },
        { key:'9.2', si:'අභ්‍යාසය 9.2: ස්කන්ධ එකතු කිරීම', en:'Exercise 9.2: Adding Masses' },
        { key:'9.3', si:'අභ්‍යාසය 9.3: ස්කන්ධ අඩු කිරීම', en:'Exercise 9.3: Subtracting Masses' },
        { key:'9.4', si:'අභ්‍යාසය 9.4: ස්කන්ධ ගුණ කිරීම', en:'Exercise 9.4: Multiplying Masses' },
        { key:'9.5', si:'අභ්‍යාසය 9.5: ස්කන්ධ බෙදීම', en:'Exercise 9.5: Dividing Masses' }
    ]},
    { id:'L10', num:'10', term:1, si:'දර්ශක', en:'Indices', formUrl:'', subs:[
        { key:'10.1', si:'අභ්‍යාසය 10.1: ගුණිතයක බලය (ab)ⁿ = aⁿbⁿ', en:'Exercise 10.1: Power of a Product (ab)ⁿ' },
        { key:'10.2', si:'අභ්‍යාසය 10.2: ඍණ නිඛිලයක බලය', en:'Exercise 10.2: Powers of Negative Integers' }
    ]},
    { id:'L11', num:'11', term:2, si:'සමමිතිය', en:'Symmetry', formUrl:'', subs:[
        { key:'11.1', si:'අභ්‍යාසය 11.1: ද්විපාර්ශ්වික හා භ්‍රමක සමමිතිය', en:'Exercise 11.1: Bilateral & Rotational Symmetry' }
    ]},
    { id:'L12', num:'12', term:2, si:'ත්‍රිකෝණ හා චතුරස්‍ර', en:'Triangles and Quadrilaterals', formUrl:'', subs:[
        { key:'12.1', si:'අභ්‍යාසය 12.1: ත්‍රිකෝණයක අභ්‍යන්තර කෝණ ඓක්‍යය', en:'Exercise 12.1: Interior Angles of a Triangle' },
        { key:'12.2', si:'අභ්‍යාසය 12.2: චතුරස්‍රයක අභ්‍යන්තර කෝණ ඓක්‍යය', en:'Exercise 12.2: Interior Angles of a Quadrilateral' },
        { key:'12.3', si:'අභ්‍යාසය 12.3: ත්‍රිකෝණයක බාහිර කෝණ ඓක්‍යය', en:'Exercise 12.3: Exterior Angles of a Triangle' },
        { key:'12.4', si:'අභ්‍යාසය 12.4: චතුරස්‍රයක බාහිර කෝණ ඓක්‍යය', en:'Exercise 12.4: Exterior Angles of a Quadrilateral' }
    ]},
    { id:'L13', num:'13', term:2, si:'භාග I', en:'Fractions I', formUrl:'', subs:[
        { key:'13.1', si:'අභ්‍යාසය 13.1: භාගයක් පූර්ණ සංඛ්‍යාවකින් ගුණ කිරීම', en:'Exercise 13.1: Fraction × Whole Number' },
        { key:'13.2', si:'අභ්‍යාසය 13.2: භාගයක් භාගයකින් ගුණ කිරීම', en:'Exercise 13.2: Fraction × Fraction' },
        { key:'13.3', si:'අභ්‍යාසය 13.3: භාගයක් මිශ්‍ර සංඛ්‍යාවකින් ගුණ කිරීම', en:'Exercise 13.3: Fraction × Mixed Number' },
        { key:'13.4', si:'අභ්‍යාසය 13.4: මිශ්‍ර සංඛ්‍යා ගුණ කිරීම', en:'Exercise 13.4: Mixed Number × Mixed Number' }
    ]},
    { id:'L14', num:'14', term:2, si:'භාග II', en:'Fractions II', formUrl:'', subs:[
        { key:'14.1', si:'අභ්‍යාසය 14.1: සංඛ්‍යාවක පරස්පරය', en:'Exercise 14.1: Reciprocals' },
        { key:'14.2', si:'අභ්‍යාසය 14.2: භාගයක් පූර්ණ සංඛ්‍යාවකින් බෙදීම', en:'Exercise 14.2: Fraction ÷ Whole Number' },
        { key:'14.3', si:'අභ්‍යාසය 14.3: පූර්ණ සංඛ්‍යාවක් භාගයකින් බෙදීම', en:'Exercise 14.3: Whole Number ÷ Fraction' },
        { key:'14.4', si:'අභ්‍යාසය 14.4: භාගයක් භාගයකින් බෙදීම', en:'Exercise 14.4: Fraction ÷ Fraction' },
        { key:'14.5', si:'අභ්‍යාසය 14.5: මිශ්‍ර සංඛ්‍යා හා භාග බෙදීම', en:'Exercise 14.5: Dividing with Mixed Numbers' },
        { key:'14.6', si:'අභ්‍යාසය 14.6: මිශ්‍ර සංඛ්‍යාවක් මිශ්‍ර සංඛ්‍යාවකින් බෙදීම', en:'Exercise 14.6: Mixed Number ÷ Mixed Number' }
    ]},
    { id:'L15', num:'15', term:2, si:'දශම', en:'Decimals', formUrl:'', subs:[
        { key:'15.1', si:'අභ්‍යාසය 15.1: පූර්ණ සංඛ්‍යාවක් දශමයකින් ගුණ කිරීම', en:'Exercise 15.1: Whole Number × Decimal' },
        { key:'15.2', si:'අභ්‍යාසය 15.2: දශම සංඛ්‍යාවක් දශමයකින් ගුණ කිරීම', en:'Exercise 15.2: Decimal × Decimal' },
        { key:'15.3', si:'අභ්‍යාසය 15.3: පූර්ණ සංඛ්‍යාවක් දශමයකින් බෙදීම', en:'Exercise 15.3: Whole Number ÷ Decimal' },
        { key:'15.4', si:'අභ්‍යාසය 15.4: දශම සංඛ්‍යාවක් දශමයකින් බෙදීම', en:'Exercise 15.4: Decimal ÷ Decimal' }
    ]},
    { id:'L16', num:'16', term:2, si:'අනුපාත', en:'Ratio', formUrl:'', subs:[
        { key:'16.1', si:'අභ්‍යාසය 16.1: අනුපාතයක් භාගයකින් විග්‍රහ කිරීම', en:'Exercise 16.1: Ratio as a Fraction' },
        { key:'16.2', si:'අභ්‍යාසය 16.2: මුදල් හා කාලය අනුව ලාභ බෙදීම', en:'Exercise 16.2: Sharing Profits (Capital × Time)' },
        { key:'16.3', si:'අභ්‍යාසය 16.3: සංයුක්ත අනුපාත (A : B : C)', en:'Exercise 16.3: Continued Ratios' }
    ]},
    { id:'L17', num:'17', term:2, si:'සමීකරණ', en:'Equations', formUrl:'', subs:[
        { key:'17.1', si:'අභ්‍යාසය 17.1: සරල සමීකරණ ගොඩනැගීම', en:'Exercise 17.1: Building Simple Equations' },
        { key:'17.2', si:'අභ්‍යාසය 17.2: භාග සංගුණක සහිත සමීකරණ විසඳීම', en:'Exercise 17.2: Equations with Fractional Coefficients' },
        { key:'17.3', si:'අභ්‍යාසය 17.3: වරහනක් සහිත සරල සමීකරණ විසඳීම', en:'Exercise 17.3: Equations with Brackets' }
    ]},
    { id:'L18', num:'18', term:2, si:'ප්‍රතිශත', en:'Percentages', formUrl:'', subs:[
        { key:'18.1', si:'අභ්‍යාසය 18.1: භාග හා දශම ප්‍රතිශත ලෙස', en:'Exercise 18.1: Fractions & Decimals as Percentages' },
        { key:'18.2', si:'අභ්‍යාසය 18.2: ප්‍රතිශතයක් භාගයක් ලෙස', en:'Exercise 18.2: Percentages as Fractions' },
        { key:'18.3', si:'අභ්‍යාසය 18.3: අනුපාත හා ප්‍රතිශත', en:'Exercise 18.3: Ratios and Percentages' },
        { key:'18.4', si:'අභ්‍යාසය 18.4: මුළු ප්‍රමාණයෙන් කොටසක් ප්‍රතිශතයක් ලෙස', en:'Exercise 18.4: Quantity as % of Total' },
        { key:'18.5', si:'අභ්‍යාසය 18.5: ප්‍රමාණයකින් කිසියම් ප්‍රතිශතයක් සෙවීම', en:'Exercise 18.5: Finding % of a Quantity' },
        { key:'18.6', si:'අභ්‍යාසය 18.6: ප්‍රතිශතයක් දුන් විට මුළු ප්‍රමාණය සෙවීම', en:'Exercise 18.6: Finding Total from Percentage' }
    ]},
    { id:'L19', num:'19', term:2, si:'කුලක', en:'Sets', formUrl:'', subs:[
        { key:'19.1', si:'අභ්‍යාසය 19.1: කුලක අංකනය (∈ හා ∉)', en:'Exercise 19.1: Set Notation (∈ & ∉)' },
        { key:'19.2', si:'අභ්‍යාසය 19.2: කුලකයක අවයව සංඛ්‍යාව n(A)', en:'Exercise 19.2: Number of Elements n(A)' },
        { key:'19.3', si:'අභ්‍යාසය 19.3: අභිශූන්‍ය කුලක (∅ හෝ {})', en:'Exercise 19.3: Null / Empty Sets' }
    ]},
    { id:'L20', num:'20', term:2, si:'වර්ගඵලය', en:'Area', formUrl:'', subs:[
        { key:'20.1', si:'අභ්‍යාසය 20.1: ත්‍රිකෝණයක වර්ගඵලය', en:'Exercise 20.1: Area of a Triangle' },
        { key:'20.2', si:'අභ්‍යාසය 20.2: සංයුක්ත තල රූපවල වර්ගඵලය', en:'Exercise 20.2: Area of Composite Figures' },
        { key:'20.3', si:'අභ්‍යාසය 20.3: ඝනකයක හා ඝනකාභයක පෘෂ්ඨ වර්ගඵලය', en:'Exercise 20.3: Surface Area of Cubes & Cuboids' }
    ]},
    { id:'L21', num:'21', term:2, si:'කාලය', en:'Time', formUrl:'', subs:[
        { key:'21.1', si:'අභ්‍යාසය 21.1: කාල කලාප හා සම්මත වේලාව ගණනය', en:'Exercise 21.1: Time Zones & Standard Time' }
    ]},
    { id:'L22', num:'22', term:3, si:'පරිමාව හා ධාරිතාව', en:'Volume and Capacity', formUrl:'', subs:[
        { key:'22.1', si:'අභ්‍යාසය 22.1: ඝනකයක හා ඝනකාභයක පරිමාව', en:'Exercise 22.1: Volume of Cubes & Cuboids' },
        { key:'22.2', si:'අභ්‍යාසය 22.2: ධාරිතාව (cm³, ml, l)', en:'Exercise 22.2: Capacity (cm³, ml, l)' },
        { key:'22.3', si:'අභ්‍යාසය 22.3: ධාරිතාව නිමානය කිරීම', en:'Exercise 22.3: Estimating Capacity' }
    ]},
    { id:'L23', num:'23', term:3, si:'වෘත්ත', en:'Circles', formUrl:'', subs:[
        { key:'23.1', si:'අභ්‍යාසය 23.1: වෘත්තයක ජ්‍යාය, විෂ්කම්භය හා චාප', en:'Exercise 23.1: Chords, Diameters & Arcs' },
        { key:'23.2', si:'අභ්‍යාසය 23.2: වෘත්ත ඛණ්ඩ හා කේන්ද්‍රික ඛණ්ඩ', en:'Exercise 23.2: Segments & Sectors' }
    ]},
    { id:'L24', num:'24', term:3, si:'ස්ථානයක පිහිටීම', en:'Location of a Place', formUrl:'', subs:[
        { key:'24.1', si:'අභ්‍යාසය 24.1: උතුරු/දකුණු දිශා අනුබද්ධයෙන් පිහිටීම', en:'Exercise 24.1: Compass Direction from N/S' },
        { key:'24.2', si:'අභ්‍යාසය 24.2: දිශාව හා දුර ඇසුරෙන් දළ සටහන්', en:'Exercise 24.2: Direction & Distance Sketches' }
    ]},
    { id:'L25', num:'25', term:3, si:'සංඛ්‍යා රේඛාව හා කාටිසීය තලය', en:'Number Line & Cartesian Plane', formUrl:'', subs:[
        { key:'25.1', si:'අභ්‍යාසය 25.1: භාග හා දශම සංඛ්‍යා රේඛාව මත සැසඳීම', en:'Exercise 25.1: Ordering Fractions/Decimals' },
        { key:'25.2', si:'අභ්‍යාසය 25.2: සරල අසමානතා (x > a, x ≤ a)', en:'Exercise 25.2: Simple Inequalities' },
        { key:'25.3', si:'අභ්‍යාසය 25.3: සංයුක්ත අසමානතා (a < x ≤ b)', en:'Exercise 25.3: Compound Inequalities' },
        { key:'25.4', si:'අභ්‍යාසය 25.4: කාටිසීය තලය මත ඛණ්ඩාංක (x, y)', en:'Exercise 25.4: Plotting & Reading Coordinates' },
        { key:'25.5', si:'අභ්‍යාසය 25.5: අක්ෂවලට සමාන්තර රේඛා (x = a, y = b)', en:'Exercise 25.5: Lines Parallel to Axes' }
    ]},
    { id:'L26', num:'26', term:3, si:'ත්‍රිකෝණ නිර්මාණය', en:'Construction of Triangles', formUrl:'', subs:[
        { key:'26.1', si:'අභ්‍යාසය 26.1: ත්‍රිකෝණයක පාද සපුරාලිය යුතු අවශ්‍යතාව', en:'Exercise 26.1: Triangle Inequality Condition' },
        { key:'26.2', si:'අභ්‍යාසය 26.2: ත්‍රිකෝණ වර්ග හා නිර්මාණ', en:'Exercise 26.2: Triangle Types & Constructions' }
    ]},
    { id:'L27', num:'27', term:3, si:'දත්ත නිරූපණය හා අර්ථකථනය', en:'Data Representation & Interpretation', formUrl:'', subs:[
        { key:'27.1', si:'අභ්‍යාසය 27.1: වෘන්ත පත්‍ර සටහන් (Stem & Leaf)', en:'Exercise 27.1: Stem & Leaf Diagrams' },
        { key:'27.2', si:'අභ්‍යාසය 27.2: වෘන්ත පත්‍ර සටහනින් පරාසය සෙවීම', en:'Exercise 27.2: Range from Stem & Leaf' },
        { key:'27.3', si:'අභ්‍යාසය 27.3: මාතය, මධ්‍යස්ථය, මධ්‍යන්‍යය හා පරාසය', en:'Exercise 27.3: Mode, Median, Mean & Range' }
    ]},
    { id:'L28', num:'28', term:3, si:'පරිමාණ රූප', en:'Scale Diagrams', formUrl:'', subs:[
        { key:'28.1', si:'අභ්‍යාසය 28.1: සැබෑ දිගෙන් පරිමාණ රූපයේ දිග සෙවීම', en:'Exercise 28.1: Scale Length from Actual Length' },
        { key:'28.2', si:'අභ්‍යාසය 28.2: පරිමාණ රූපයෙන් සැබෑ දිග සෙවීම', en:'Exercise 28.2: Actual Length from Scale Drawing' },
        { key:'28.3', si:'අභ්‍යාසය 28.3: පරිමාණ රූප ඇඳීම හා යෙදීම්', en:'Exercise 28.3: Drawing Scale Diagrams' }
    ]},
    { id:'L29', num:'29', term:3, si:'සම්භාවිතාව', en:'Probability', formUrl:'', subs:[
        { key:'29.1', si:'අභ්‍යාසය 29.1: සිදුවීමක විය හැකියාව (0, ½, 1)', en:'Exercise 29.1: Likelihood of Events' },
        { key:'29.2', si:'අභ්‍යාසය 29.2: පරීක්ෂණාත්මක සම්භාවිතාව', en:'Exercise 29.2: Experimental Probability' },
        { key:'29.3', si:'අභ්‍යාසය 29.3: සෛද්ධාන්තික සම්භාවිතාව', en:'Exercise 29.3: Theoretical Probability' }
    ]},
    { id:'L30', num:'30', term:3, si:'ටෙසලාකරණය', en:'Tessellation', formUrl:'', subs:[
        { key:'30.1', si:'අභ්‍යාසය 30.1: සවිධි හා අර්ධ සවිධි ටෙසලාකරණය', en:'Exercise 30.1: Regular & Semi-Regular Tessellations' }
    ]}
];

/* =====================================================================
   7 ශ්‍රේණිය — ඉලක්කම් දර්ශකය දත්ත හා භාෂා සැකසුම්
   ගොනු නාමය: g7-digital-root-data.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const UI_TEXT = {
            si: {
                mainTitle: "🔢 ඉලක්කම් දර්ශකය සොයමු (Let's find Digital Root)",
                newSetBtn: "🔄 නව ප්‍රශ්න",
                backBtnTop: "🔙 පැවරුම් ලැයිස්තුවට",
                backBtnBottom: "🔙 ආපසු ලැයිස්තුවට",
                lblInitialTime: "⏱️ මූලික කාලය:",
                lblCorrectionTime: "🔄 නිවැරදි කිරීමේ අතිරේක කාලය:",
                lblScore: "🎯 ලකුණු:",
                thNo: "අංකය",
                thNumber: "සංඛ්‍යාව (Number)",
                thRoot: "ඉලක්කම් දර්ශකය (Digital Root)",
                checkBtn: "✅ පිළිතුරු පරීක්ෂා කරන්න",
                recheckBtn: "🔄 නිවැරදි කළ පිළිතුරු නැවත පරීක්ෂා කරන්න",
                completedBtn: "🏆 සම්පූර්ණයි!",
                statLblScore: "ලබාගත් ලකුණු",
                statLblInit: "මූලික පිරවීමේ කාලය",
                statLblCorr: "වැරදි නිවැරදි කිරීමේ කාලය",
                statLblTotal: "මුළු ගත වූ කාලය",
                minUnit: "මි.",
                secUnit: "තත්.",
                alertEmpty: (n) => `කරුණාකර සියලුම ප්‍රශ්න 20 සඳහා පිළිතුරු ඇතුළත් කරන්න. (තවත් හිස් කොටු ${n}ක් ඇත)`,
                perfectMsg: "🎉 විශිෂ්ටයි! සියලුම පිළිතුරු 20 නිවැරදියි!",
                errorMsg: (n) => `⚠️ වැරදි පිළිතුරු ${n}ක් ඇත. ඒවා නිවැරදි කර නැවත පරීක්ෂා කරන්න (අතිරේක කාලය ගණනය වෙමින් පවතී...)`
            },
            en: {
                mainTitle: "🔢 Let's Find the Digital Root - Interactive Quizzes",
                newSetBtn: "🔄 New Questions",
                backBtnTop: "🔙 Back to Menu",
                backBtnBottom: "🔙 Back to Menu",
                lblInitialTime: "⏱️ Initial Time:",
                lblCorrectionTime: "🔄 Correction Time:",
                lblScore: "🎯 Score:",
                thNo: "No.",
                thNumber: "Number",
                thRoot: "Digital Root",
                checkBtn: "✅ Check Answers",
                recheckBtn: "🔄 Re-check Corrected Answers",
                completedBtn: "🏆 Completed!",
                statLblScore: "Score Obtained",
                statLblInit: "Initial Completion Time",
                statLblCorr: "Error Correction Time",
                statLblTotal: "Total Time Taken",
                minUnit: "m",
                secUnit: "s",
                alertEmpty: (n) => `Please enter answers for all 20 questions. (${n} blank box(es) remaining)`,
                perfectMsg: "🎉 Excellent! All 20 answers are correct!",
                errorMsg: (n) => `⚠️ You have ${n} incorrect answer(s). Fix them and check again (correction timer is running...)`
            }
        };

        const TABLE_CONFIG = {
            1: {
                tabSi: ["1 වන වගුව", "ඉලක්කම් 2 සංඛ්‍යා"],
                tabEn: ["Table 1", "2-Digit Numbers"],
                hintSi: "💡 <strong>1 වන වගුව - ඉලක්කම් 2 සංඛ්‍යා (ප්‍රශ්න 20):</strong> සංඛ්‍යාවේ ඉලක්කම් තනි ඉලක්කමක් (1 සිට 9 දක්වා) ලැබෙන තෙක් එකතු කර ඉලක්කම් දර්ශකය ඇතුළත් කරන්න.",
                hintEn: "💡 <strong>Table 1 - 2-Digit Numbers (20 Questions):</strong> Add the digits of the number repeatedly until you get a single-digit number (1 to 9), then enter the Digital Root.",
                digits: [2]
            },
            2: {
                tabSi: ["2 වන වගුව", "ඉලක්කම් 3, 4 සංඛ්‍යා"],
                tabEn: ["Table 2", "3 & 4-Digit Numbers"],
                hintSi: "💡 <strong>2 වන වගුව - ඉලක්කම් 3 සහ 4 සංඛ්‍යා (ප්‍රශ්න 20):</strong> සංඛ්‍යාවේ ඉලක්කම් තනි ඉලක්කමක් (1 සිට 9 දක්වා) ලැබෙන තෙක් එකතු කර ඉලක්කම් දර්ශකය ඇතුළත් කරන්න.",
                hintEn: "💡 <strong>Table 2 - 3 & 4-Digit Numbers (20 Questions):</strong> Add the digits of the number repeatedly until you get a single-digit number (1 to 9), then enter the Digital Root.",
                digits: [3, 4]
            },
            3: {
                tabSi: ["3 වන වගුව", "ඉලක්කම් 5 සංඛ්‍යා"],
                tabEn: ["Table 3", "5-Digit Numbers"],
                hintSi: "💡 <strong>3 වන වගුව - ඉලක්කම් 5 සංඛ්‍යා (ප්‍රශ්න 20):</strong> සංඛ්‍යාවේ ඉලක්කම් තනි ඉලක්කමක් (1 සිට 9 දක්වා) ලැබෙන තෙක් එකතු කර ඉලක්කම් දර්ශකය ඇතුළත් කරන්න.",
                hintEn: "💡 <strong>Table 3 - 5-Digit Numbers (20 Questions):</strong> Add the digits of the number repeatedly until you get a single-digit number (1 to 9), then enter the Digital Root.",
                digits: [5]
            },
            4: {
                tabSi: ["4 වන වගුව", "ඉලක්කම් 6, 7 සංඛ්‍යා"],
                tabEn: ["Table 4", "6 & 7-Digit Numbers"],
                hintSi: "💡 <strong>4 වන වගුව - ඉලක්කම් 6 සහ 7 සංඛ්‍යා (ප්‍රශ්න 20):</strong> සංඛ්‍යාවේ ඉලක්කම් තනි ඉලක්කමක් (1 සිට 9 දක්වා) ලැබෙන තෙක් එකතු කර ඉලක්කම් දර්ශකය ඇතුළත් කරන්න.",
                hintEn: "💡 <strong>Table 4 - 6 & 7-Digit Numbers (20 Questions):</strong> Add the digits of the number repeatedly until you get a single-digit number (1 to 9), then enter the Digital Root.",
                digits: [6, 7]
            },
            5: {
                tabSi: ["5 වන වගුව", "ඉලක්කම් 8, 9 සංඛ්‍යා"],
                tabEn: ["Table 5", "8 & 9-Digit Numbers"],
                hintSi: "💡 <strong>5 වන වගුව - ඉලක්කම් 8 සහ 9 සංඛ්‍යා (ප්‍රශ්න 20):</strong> සංඛ්‍යාවේ ඉලක්කම් තනි ඉලක්කමක් (1 සිට 9 දක්වා) ලැබෙන තෙක් එකතු කර ඉලක්කම් දර්ශකය ඇතුළත් කරන්න.",
                hintEn: "💡 <strong>Table 5 - 8 & 9-Digit Numbers (20 Questions):</strong> Add the digits of the number repeatedly until you get a single-digit number (1 to 9), then enter the Digital Root.",
                digits: [8, 9]
            }
        };

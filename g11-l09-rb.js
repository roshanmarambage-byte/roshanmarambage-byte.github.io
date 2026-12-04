/* =====================================================================
   11 ශ්‍රේණිය — 09 පාඩම: හීන වන ශේෂය (Reducing Balance Method)
   ගොනු නාමය: g11-l09-rb.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

const RB_MEDIUM_TABS = {
    si: [
        { num: "මට්ටම 01 • ගැටළුව 01", name: "වාරිකය ගණනය - 01 (ගුරු ණය)", desc: "මාසික වැටුප මත ණය වාරිකය හා මුළු පොලිය සෙවීම" },
        { num: "මට්ටම 02 • ගැටළුව 02", name: "වාරිකය ගණනය - 02 (යතුරුපැදිය)", desc: "මූලික ගෙවීමක් සහිතව මාසික වාරිකය ගණනය කිරීම" },
        { num: "මට්ටම 03 • ගැටළුව 03", name: "පොලී අනුපාතිකය - 01 (නිමල්)", desc: "වාරික අගය දී ඇති විට වාර්ෂික පොලී අනුපාතිකය සෙවීම" },
        { num: "මට්ටම 04 • ගැටළුව 04", name: "පොලී අනුපාතිකය - 02 (රූපවාහිනිය)", desc: "මූලික ගෙවීමක් සහිතව වාර්ෂික පොලී අනුපාතිකය සෙවීම" }
    ],
    en: [
        { num: "Level 01 • Problem 01", name: "Instalment Calc - 01 (Teacher Loan)", desc: "Calculate total interest and monthly instalment" },
        { num: "Level 02 • Problem 02", name: "Instalment Calc - 02 (Motorcycle)", desc: "Find monthly instalment with a down payment" },
        { num: "Level 03 • Problem 03", name: "Interest Rate - 01 (Mr. Nimal)", desc: "Find the annual interest rate from instalments" },
        { num: "Level 04 • Problem 04", name: "Interest Rate - 02 (Television)", desc: "Find annual interest rate with a down payment" }
    ]
};

function generateRbProblemData(lang, probSlot, useDefault) {
    const isEn = (lang === 'en');

    if (probSlot === 0) {
        let salary, mult, years, rate;
        if (useDefault) {
            salary = 48000; mult = 8; years = 4; rate = 6;
        } else {
            const validSets = [
                { salary: 36000, mult: 8, years: 2, rate: 6 },
                { salary: 45000, mult: 8, years: 3, rate: 8 },
                { salary: 54000, mult: 10, years: 3, rate: 8 },
                { salary: 60000, mult: 6, years: 3, rate: 10 },
                { salary: 48000, mult: 8, years: 4, rate: 9 },
                { salary: 72000, mult: 8, years: 4, rate: 6 },
                { salary: 60000, mult: 10, years: 4, rate: 12 },
                { salary: 75000, mult: 8, years: 5, rate: 12 },
                { salary: 90000, mult: 8, years: 5, rate: 8 },
                { salary: 60000, mult: 6, years: 5, rate: 10 },
                { salary: 54000, mult: 10, years: 3, rate: 12 },
                { salary: 48000, mult: 10, years: 4, rate: 15 }
            ];
            const chosen = pick(validSets);
            salary = chosen.salary; mult = chosen.mult; years = chosen.years; rate = chosen.rate;
        }
        const loan = salary * mult;
        const months = years * 12;
        const monthlyLoan = loan / months;
        const interestPerUnit = (monthlyLoan * rate) / 1200;
        const monthUnits = (months * (months + 1)) / 2;
        const totalInterest = interestPerUnit * monthUnits;
        const totalPayable = loan + totalInterest;
        const instalment = totalPayable / months;

        const multWordSi = { 6: "හය", 8: "අට", 10: "දහ" }[mult] || mult;
        const multWordEn = { 6: "six", 8: "eight", 10: "ten" }[mult] || mult;
        return {
            title: isEn ? "📘 Problem 01 (Calculating Loan Instalment under the Reducing Balance Method)" : "📘 ගැටළුව 01 (හීන වන ශේෂ ක්‍රමය යටතේ ණය පොලිය සහ වාරිකය ගණනය කිරීම)",
            text: isEn ? `A teacher can obtain a loan from a state bank equal to ${multWordEn} times his monthly salary at an annual interest rate of ${rate}%, and the loan must be repaid in equal monthly instalments within ${years} years. Kamal's monthly salary is Rs. ${fmtNum(salary)}.` : `රාජ්‍ය බැංකුවකින් ගුරුවරයෙකුට තම මාසික වැටුප මෙන් ${multWordSi} ගුණයක මුදලක් ${rate}% ක වාර්ෂික පොලී අනුපාතිකයක් යටතේ ණය මුදලක් ලෙස ලබාගත හැකි අතර, එම ණය මුදල සමාන මාසික වාරික ලෙස වසර ${years}ක් තුළ ගෙවා නිම කළ යුතු ය. කමල්ගේ මාසික වැටුප රුපියල් ${fmtNum(salary)} ක් වේ.`,
            questions: [
                { text: isEn ? "(i) What is the loan amount that Kamal can obtain?" : "(i) කමල්ට ලබා ගත හැකි ණය මුදල කොපමණ ද?", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: loan, hint: isEn ? `💡 Hint: Multiply Kamal's monthly salary (Rs. ${fmtNum(salary)}) by ${mult}.` : `💡 ඉඟිය: කමල්ගේ මාසික වැටුප (රු. ${fmtNum(salary)}) ${mult} න් ගුණ කරන්න.`, explanation: isEn ? `<strong>Solution:</strong><br>Loan amount = Rs. ${fmtNum(salary)} × ${mult} = <strong>Rs. ${fmtNum(loan)}</strong>` : `<strong>විසඳුම:</strong><br>ණය මුදල = රු. ${fmtNum(salary)} × ${mult} = <strong>රු. ${fmtNum(loan)}</strong>` },
                { text: isEn ? "(ii) In how many months must the loan be repaid?" : "(ii) ණය මුදල ගෙවීමට දී ඇති කාලය මාස කීය ද?", prefix: "", suffix: "", correctValue: months, hint: isEn ? `💡 Hint: Multiply ${years} years by 12 months per year (${years} × 12).` : `💡 ඉඟිය: වසරකට මාස 12 ක් බැගින් වසර ${years} කට ඇති මාස ගණන සොයන්න (${years} × 12).`, explanation: isEn ? `<strong>Solution:</strong><br>Number of months = ${years} × 12 = <strong>${months} months</strong>` : `<strong>විසඳුම:</strong><br>මාස ගණන = වසර ${years} × 12 = <strong>මාස ${months}</strong>` },
                { text: isEn ? "(iii) If interest on the loan is charged under the reducing balance method, calculate the total interest payable." : "(iii) ණය සඳහා පොලිය අය කරනු ලබන්නේ හීන වන ශේෂ ක්‍රමයට නම් ගෙවිය යුතු මුළු පොලිය ගණනය කරන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: totalInterest, hint: isEn ? `💡 Hint: Monthly loan portion = ${fmtNum(loan)} ÷ ${months} = Rs. ${fmtNum(monthlyLoan)}. Interest for 1 month unit = Rs. ${fmtNum(interestPerUnit)}. Multiply by month units (${fmtNum(monthUnits)}).` : `💡 ඉඟිය: මාසික ණය කොටස = ${fmtNum(loan)} ÷ ${months} = රු. ${fmtNum(monthlyLoan)}. මාස 1ක පොලිය = රු. ${fmtNum(interestPerUnit)}. එය මාස ඒකක ගණනින් (${fmtNum(monthUnits)}) ගුණ කරන්න.`, explanation: isEn ? `<strong>Solution:</strong><br>• Monthly loan portion = Rs. ${fmtNum(monthlyLoan)}<br>• Interest per month unit = Rs. ${fmtNum(interestPerUnit)}<br>• Month units = ${fmtNum(monthUnits)}<br>• Total interest = <strong>Rs. ${fmtNum(totalInterest)}</strong>` : `<strong>විසඳුම:</strong><br>• මාසික ණය කොටස = රු. ${fmtNum(monthlyLoan)}<br>• මාස ඒකකයකට පොලිය = රු. ${fmtNum(interestPerUnit)}<br>• මාස ඒකක ගණන = ${fmtNum(monthUnits)}<br>• මුළු පොලිය = <strong>රු. ${fmtNum(totalInterest)}</strong>` },
                { text: isEn ? "(iv) Find the total amount to be paid to settle the loan under the reducing balance method." : "(iv) හීන වන ශේෂ ක්‍රමය යටතේ ණය පියවීම සඳහා ගෙවිය යුතු මුළු මුදල සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: totalPayable, hint: isEn ? `💡 Hint: Add the loan amount (Rs. ${fmtNum(loan)}) and the total interest (Rs. ${fmtNum(totalInterest)}).` : `💡 ඉඟිය: ණය මුදලට (රු. ${fmtNum(loan)}) මුළු පොලිය (රු. ${fmtNum(totalInterest)}) එකතු කරන්න.`, explanation: isEn ? `<strong>Solution:</strong><br>Total payable = <strong>Rs. ${fmtNum(totalPayable)}</strong>` : `<strong>විසඳුම:</strong><br>ගෙවිය යුතු මුළු මුදල = <strong>රු. ${fmtNum(totalPayable)}</strong>` },
                { text: isEn ? "(v) Find the value of a monthly instalment." : "(v) මාසික වාරිකයක අගය සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: instalment, hint: isEn ? `💡 Hint: Divide the total amount payable (Rs. ${fmtNum(totalPayable)}) by ${months} months.` : `💡 ඉඟිය: ගෙවිය යුතු මුළු මුදල (රු. ${fmtNum(totalPayable)}) මාස ${months} න් බෙදන්න.`, explanation: isEn ? `<strong>Solution:</strong><br>Monthly instalment = <strong>Rs. ${fmtNum(instalment)}</strong>` : `<strong>විසඳුම:</strong><br>මාසික වාරිකය = <strong>රු. ${fmtNum(instalment)}</strong>` }
            ]
        };
    }

    if (probSlot === 1) {
        let price, denom, years, rate;
        if (useDefault) {
            price = 840000; denom = 7; years = 3; rate = 9;
        } else {
            const validSets2 = [
                { denom: 5, years: 2, rate: 8, monthlyLoan: 15000 },
                { denom: 6, years: 2, rate: 10, monthlyLoan: 12000 },
                { denom: 7, years: 3, rate: 12, monthlyLoan: 20000 },
                { denom: 5, years: 3, rate: 10, monthlyLoan: 24000 },
                { denom: 4, years: 3, rate: 8, monthlyLoan: 15000 },
                { denom: 6, years: 3, rate: 6, monthlyLoan: 20000 },
                { denom: 5, years: 4, rate: 9, monthlyLoan: 20000 },
                { denom: 7, years: 4, rate: 12, monthlyLoan: 15000 },
                { denom: 4, years: 2, rate: 15, monthlyLoan: 24000 },
                { denom: 5, years: 3, rate: 15, monthlyLoan: 16000 }
            ];
            const chosen = pick(validSets2);
            denom = chosen.denom; years = chosen.years; rate = chosen.rate;
            const rem = chosen.monthlyLoan * (years * 12);
            price = (rem / (denom - 1)) * denom;
        }
        const downPayment = price / denom;
        const remaining = price - downPayment;
        const months = years * 12;
        const monthlyLoan = remaining / months;
        const interestPerUnit = (monthlyLoan * rate) / 1200;
        const monthUnits = (months * (months + 1)) / 2;
        const totalInterest = interestPerUnit * monthUnits;
        const totalPayable = remaining + totalInterest;
        const instalment = totalPayable / months;

        return {
            title: isEn ? "📘 Problem 02 (Loan Instalment with a Down Payment under the Reducing Balance Method)" : "📘 ගැටළුව 02 (මූලික ගෙවීමක් සහිතව හීන වන ශේෂ ක්‍රමය යටතේ වාරිකය සෙවීම)",
            text: isEn ? `When purchasing a motorcycle worth Rs. ${fmtNum(price)}, Sunil agreed to pay <span class='fraction'><span class='num'>1</span><span class='den'>${denom}</span></span> of its value as a down payment and repay the remaining balance in equal monthly instalments over ${years} years at an annual interest rate of ${rate}%.` : `රුපියල් ${fmtNum(price)} ක් වටිනා යතුරුපැදියක් මිලදී ගැනීමේදී, එහි වටිනාකමෙන් <span class='fraction'><span class='num'>1</span><span class='den'>${denom}</span></span> ක මුදලක් මූලික ගෙවීමක් ලෙස ගෙවා ඉතිරි මුදල ${rate}% ක වාර්ෂික පොලී අනුපාතිකයක් යටතේ සමාන මාසික වාරික ලෙස වසර ${years}ක් තුළ ගෙවා නිම කිරීමට සුනිල් එකඟ විය.`,
            questions: [
                { text: isEn ? "(i) What is the down payment made by Sunil?" : "(i) සුනිල් ගෙවූ මූලික මුදල කොපමණ ද?", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: downPayment, hint: isEn ? `💡 Hint: Divide Rs. ${fmtNum(price)} by ${denom}.` : `💡 ඉඟිය: රු. ${fmtNum(price)}, ${denom} න් බෙදන්න.`, explanation: isEn ? `<strong>Rs. ${fmtNum(downPayment)}</strong>` : `<strong>රු. ${fmtNum(downPayment)}</strong>` },
                { text: isEn ? "(ii) Find the remaining loan balance to be paid in instalments." : "(ii) වාරික වශයෙන් ගෙවීමට ඉතිරි වී ඇති ණය මුදල සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: remaining, hint: isEn ? `💡 Hint: Subtract down payment from Rs. ${fmtNum(price)}.` : `💡 ඉඟිය: මුළු වටිනාකමින් මූලික ගෙවීම අඩු කරන්න.`, explanation: isEn ? `<strong>Rs. ${fmtNum(remaining)}</strong>` : `<strong>රු. ${fmtNum(remaining)}</strong>` },
                { text: isEn ? "(iii) In how many months must the loan be repaid?" : "(iii) ණය මුදල ගෙවීමට දී ඇති කාලය මාස කීය ද?", prefix: "", suffix: "", correctValue: months, hint: isEn ? `💡 Hint: ${years} × 12.` : `💡 ඉඟිය: ${years} × 12.`, explanation: isEn ? `<strong>${months} months</strong>` : `<strong>මාස ${months}</strong>` },
                { text: isEn ? "(iv) Calculate the total interest payable under the reducing balance method." : "(iv) හීන වන ශේෂ ක්‍රමයට ගෙවිය යුතු මුළු පොලිය ගණනය කරන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: totalInterest, hint: isEn ? `💡 Hint: Rs. ${fmtNum(interestPerUnit)} × ${fmtNum(monthUnits)}.` : `💡 ඉඟිය: රු. ${fmtNum(interestPerUnit)} × ${fmtNum(monthUnits)}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(totalInterest)}</strong>` : `<strong>රු. ${fmtNum(totalInterest)}</strong>` },
                { text: isEn ? "(v) Find the value of a monthly instalment." : "(v) මාසික වාරිකයක අගය සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: instalment, hint: isEn ? `💡 Hint: Rs. ${fmtNum(totalPayable)} ÷ ${months}.` : `💡 ඉඟිය: රු. ${fmtNum(totalPayable)} ÷ ${months}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(instalment)}</strong>` : `<strong>රු. ${fmtNum(instalment)}</strong>` }
            ]
        };
    }

    if (probSlot === 2) {
        let loan, months, rate;
        if (useDefault) {
            loan = 48000; months = 8; rate = 16;
        } else {
            const validSets3 = [
                { months: 6, rate: 12, monthlyLoan: 10000 },
                { months: 8, rate: 15, monthlyLoan: 8000 },
                { months: 9, rate: 16, monthlyLoan: 6000 },
                { months: 10, rate: 12, monthlyLoan: 6000 },
                { months: 12, rate: 10, monthlyLoan: 12000 },
                { months: 12, rate: 15, monthlyLoan: 8000 },
                { months: 15, rate: 16, monthlyLoan: 6000 },
                { months: 16, rate: 12, monthlyLoan: 5000 },
                { months: 18, rate: 10, monthlyLoan: 6000 },
                { months: 20, rate: 12, monthlyLoan: 5000 },
                { months: 24, rate: 15, monthlyLoan: 4000 }
            ];
            const chosen = pick(validSets3);
            months = chosen.months; rate = chosen.rate;
            loan = chosen.monthlyLoan * months;
        }
        const monthlyLoan = loan / months;
        const monthUnits = (months * (months + 1)) / 2;
        const interestPerUnit = (monthlyLoan * rate) / 1200;
        const totalInterest = interestPerUnit * monthUnits;
        const totalPaid = loan + totalInterest;
        const instalment = totalPaid / months;

        return {
            title: isEn ? "📘 Problem 03 (Finding the Annual Interest Rate under the Reducing Balance Method)" : "📘 ගැටළුව 03 (හීන වන ශේෂ ක්‍රමය යටතේ වාර්ෂික පොලී අනුපාතිකය සෙවීම)",
            text: isEn ? `Mr. Nimal obtained a loan of Rs. ${fmtNum(loan)} to be repaid in ${months} equal monthly instalments. The value of a monthly instalment is Rs. ${fmtNum(instalment)}.` : `නිමල් මහතා රුපියල් ${fmtNum(loan)} ක ණය මුදලක් සමාන මාසික වාරික ${months} කින් ගෙවා නිම කිරීමට ලබා ගෙන ඇත. මාසික වාරිකයක වටිනාකම රුපියල් ${fmtNum(instalment)} කි.`,
            questions: [
                { text: isEn ? "(i) Find the portion of the loan amount to be paid monthly." : "(i) මාසික ව ගෙවිය යුතු ණය මුදලේ කොටස සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: monthlyLoan, hint: isEn ? `💡 Hint: ${fmtNum(loan)} ÷ ${months}.` : `💡 ඉඟිය: ${fmtNum(loan)} ÷ ${months}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(monthlyLoan)}</strong>` : `<strong>රු. ${fmtNum(monthlyLoan)}</strong>` },
                { text: isEn ? "(ii) Find the total amount to be paid as instalments." : "(ii) වාරික ලෙස ගෙවිය යුතු මුළු මුදල සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: totalPaid, hint: isEn ? `💡 Hint: ${fmtNum(instalment)} × ${months}.` : `💡 ඉඟිය: ${fmtNum(instalment)} × ${months}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(totalPaid)}</strong>` : `<strong>රු. ${fmtNum(totalPaid)}</strong>` },
                { text: isEn ? "(iii) Find the total interest payable." : "(iii) ගෙවිය යුතු මුළු පොලිය සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: totalInterest, hint: isEn ? `💡 Hint: ${fmtNum(totalPaid)} − ${fmtNum(loan)}.` : `💡 ඉඟිය: ${fmtNum(totalPaid)} − ${fmtNum(loan)}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(totalInterest)}</strong>` : `<strong>රු. ${fmtNum(totalInterest)}</strong>` },
                { text: isEn ? "(iv) Find the number of month units." : "(iv) මාස ඒකක ගණන සොයන්න.", prefix: "", suffix: "", correctValue: monthUnits, hint: isEn ? `💡 Hint: ${months} × (${months} + 1) ÷ 2.` : `💡 ඉඟිය: ${months} × (${months} + 1) ÷ 2.`, explanation: isEn ? `<strong>${fmtNum(monthUnits)}</strong>` : `<strong>${fmtNum(monthUnits)}</strong>` },
                { text: isEn ? "(v) Find the interest per month unit." : "(v) මාස ඒකකයකට පොලිය සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: interestPerUnit, hint: isEn ? `💡 Hint: ${fmtNum(totalInterest)} ÷ ${fmtNum(monthUnits)}.` : `💡 ඉඟිය: ${fmtNum(totalInterest)} ÷ ${fmtNum(monthUnits)}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(interestPerUnit)}</strong>` : `<strong>රු. ${fmtNum(interestPerUnit)}</strong>` },
                { text: isEn ? "(vi) Find the annual interest rate." : "(vi) වාර්ෂික පොලී අනුපාතිකය සොයන්න.", prefix: "", suffix: "%", correctValue: rate, hint: isEn ? `💡 Hint: (${fmtNum(interestPerUnit * 12)} ÷ ${fmtNum(monthlyLoan)}) × 100%.` : `💡 ඉඟිය: (${fmtNum(interestPerUnit * 12)} ÷ ${fmtNum(monthlyLoan)}) × 100%.`, explanation: isEn ? `<strong>${rate}%</strong>` : `<strong>${rate}%</strong>` }
            ]
        };
    }

    let price, downPayment, months, rate;
    if (useDefault) {
        price = 150000; downPayment = 30000; months = 15; rate = 12;
    } else {
        const validSets4 = [
            { months: 10, rate: 12, monthlyLoan: 10000, downPayment: 25000 },
            { months: 12, rate: 15, monthlyLoan: 8000, downPayment: 24000 },
            { months: 15, rate: 16, monthlyLoan: 6000, downPayment: 30000 },
            { months: 16, rate: 12, monthlyLoan: 10000, downPayment: 40000 },
            { months: 18, rate: 10, monthlyLoan: 12000, downPayment: 34000 },
            { months: 20, rate: 15, monthlyLoan: 8000, downPayment: 40000 },
            { months: 24, rate: 12, monthlyLoan: 5000, downPayment: 30000 },
            { months: 12, rate: 10, monthlyLoan: 12000, downPayment: 36000 },
            { months: 15, rate: 12, monthlyLoan: 10000, downPayment: 50000 }
        ];
        const chosen = pick(validSets4);
        months = chosen.months; rate = chosen.rate; downPayment = chosen.downPayment;
        price = (chosen.monthlyLoan * months) + downPayment;
    }
    const remaining = price - downPayment;
    const monthlyLoan = remaining / months;
    const monthUnits = (months * (months + 1)) / 2;
    const interestPerUnit = (monthlyLoan * rate) / 1200;
    const totalInterest = interestPerUnit * monthUnits;
    const totalPaid = remaining + totalInterest;
    const instalment = totalPaid / months;

    return {
        title: isEn ? "📘 Problem 04 (Finding Annual Interest Rate with a Down Payment)" : "📘 ගැටළුව 04 (මූලික ගෙවීමක් සහිතව වාර්ෂික පොලී අනුපාතිකය සෙවීම)",
        text: isEn ? `When purchasing a television worth Rs. ${fmtNum(price)}, Kamal agreed to make a down payment of Rs. ${fmtNum(downPayment)} and repay the remaining balance in ${months} equal monthly instalments. The value of a monthly instalment is Rs. ${fmtNum(instalment)}.` : `රුපියල් ${fmtNum(price)} ක් වටිනා රූපවාහිනී යන්ත්‍රයක් මිලදී ගැනීමේදී, රුපියල් ${fmtNum(downPayment)} ක මූලික ගෙවීමක් සිදු කර ඉතිරි මුදල සමාන මාසික වාරික ${months} කින් ගෙවා නිම කිරීමට කමල් එකඟ විය. මාසික වාරිකයක වටිනාකම රුපියල් ${fmtNum(instalment)} කි.`,
        questions: [
            { text: isEn ? "(i) Find the remaining loan balance to be paid in instalments." : "(i) වාරික වශයෙන් ගෙවීමට ඉතිරි වී ඇති ණය මුදල සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: remaining, hint: isEn ? `💡 Hint: ${fmtNum(price)} − ${fmtNum(downPayment)}.` : `💡 ඉඟිය: ${fmtNum(price)} − ${fmtNum(downPayment)}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(remaining)}</strong>` : `<strong>රු. ${fmtNum(remaining)}</strong>` },
            { text: isEn ? "(ii) Find the portion of the loan amount to be paid monthly." : "(ii) මාසික ව ගෙවිය යුතු ණය මුදලේ කොටස සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: monthlyLoan, hint: isEn ? `💡 Hint: ${fmtNum(remaining)} ÷ ${months}.` : `💡 ඉඟිය: ${fmtNum(remaining)} ÷ ${months}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(monthlyLoan)}</strong>` : `<strong>රු. ${fmtNum(monthlyLoan)}</strong>` },
            { text: isEn ? "(iii) Find the total amount to be paid as instalments." : "(iii) වාරික ලෙස ගෙවිය යුතු මුළු මුදල සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: totalPaid, hint: isEn ? `💡 Hint: ${fmtNum(instalment)} × ${months}.` : `💡 ඉඟිය: ${fmtNum(instalment)} × ${months}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(totalPaid)}</strong>` : `<strong>රු. ${fmtNum(totalPaid)}</strong>` },
            { text: isEn ? "(iv) Find the total interest payable." : "(iv) ගෙවිය යුතු මුළු පොලිය සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: totalInterest, hint: isEn ? `💡 Hint: ${fmtNum(totalPaid)} − ${fmtNum(remaining)}.` : `💡 ඉඟිය: ${fmtNum(totalPaid)} − ${fmtNum(remaining)}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(totalInterest)}</strong>` : `<strong>රු. ${fmtNum(totalInterest)}</strong>` },
            { text: isEn ? "(v) Find the number of month units." : "(v) මාස ඒකක ගණන සොයන්න.", prefix: "", suffix: "", correctValue: monthUnits, hint: isEn ? `💡 Hint: ${months} × (${months} + 1) ÷ 2.` : `💡 ඉඟිය: ${months} × (${months} + 1) ÷ 2.`, explanation: isEn ? `<strong>${fmtNum(monthUnits)}</strong>` : `<strong>${fmtNum(monthUnits)}</strong>` },
            { text: isEn ? "(vi) Find the interest per month unit." : "(vi) මාස ඒකකයකට පොලිය සොයන්න.", prefix: isEn ? "Rs." : "රු.", suffix: "", correctValue: interestPerUnit, hint: isEn ? `💡 Hint: ${fmtNum(totalInterest)} ÷ ${fmtNum(monthUnits)}.` : `💡 ඉඟිය: ${fmtNum(totalInterest)} ÷ ${fmtNum(monthUnits)}.`, explanation: isEn ? `<strong>Rs. ${fmtNum(interestPerUnit)}</strong>` : `<strong>රු. ${fmtNum(interestPerUnit)}</strong>` },
            { text: isEn ? "(vii) Find the annual interest rate." : "(vii) වාර්ෂික පොලී අනුපාතිකය සොයන්න.", prefix: "", suffix: "%", correctValue: rate, hint: isEn ? `💡 Hint: (${fmtNum(interestPerUnit * 12)} ÷ ${fmtNum(monthlyLoan)}) × 100%.` : `💡 ඉඟිය: (${fmtNum(interestPerUnit * 12)} ÷ ${fmtNum(monthlyLoan)}) × 100%.`, explanation: isEn ? `<strong>${rate}%</strong>` : `<strong>${rate}%</strong>` }
        ]
    };
}

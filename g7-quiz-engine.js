/* =====================================================================
   7 ශ්‍රේණිය — ඉලක්කම් දර්ශකය Quiz Engine
   ගොනු නාමය: g7-quiz-engine.js
   සැකසුම: රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර
   ===================================================================== */

let currentLang = 'si';
        let currentTable = 1;
        let questions = [];
        let timerInterval = null;
        let initialSeconds = 0;
        let correctionSeconds = 0;
        let phase = 'idle';

        function openDigitalRoot(lang) {
            currentLang = lang || 'si';
            document.getElementById('menuView').style.display = 'none';
            document.getElementById('digitalRootView').style.display = 'block';
            document.getElementById('headerBackToMenuBtn').style.display = 'inline-block';
            applyLanguageUI();
            generateNewSet();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function closeDigitalRoot() {
            stopTimer();
            document.getElementById('digitalRootView').style.display = 'none';
            document.getElementById('headerBackToMenuBtn').style.display = 'none';
            document.getElementById('menuView').style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function setLanguage(lang) {
            if (currentLang === lang) return;
            currentLang = lang;
            applyLanguageUI();
        }

        function applyLanguageUI() {
            const t = UI_TEXT[currentLang];
            document.getElementById('langBtnSi').classList.toggle('active', currentLang === 'si');
            document.getElementById('langBtnEn').classList.toggle('active', currentLang === 'en');

            document.getElementById('quizMainTitle').textContent = t.mainTitle;
            document.getElementById('newSetBtn').textContent = t.newSetBtn;
            document.getElementById('backBtnTop').textContent = t.backBtnTop;
            document.getElementById('backBtnBottom').textContent = t.backBtnBottom;
            document.getElementById('lblInitialTime').textContent = t.lblInitialTime;
            document.getElementById('lblCorrectionTime').textContent = t.lblCorrectionTime;
            document.getElementById('lblScore').textContent = t.lblScore;
            document.getElementById('thNo').textContent = t.thNo;
            document.getElementById('thNumber').textContent = t.thNumber;
            document.getElementById('thRoot').textContent = t.thRoot;

            document.getElementById('statLblScore').textContent = t.statLblScore;
            document.getElementById('statLblInit').textContent = t.statLblInit;
            document.getElementById('statLblCorr').textContent = t.statLblCorr;
            document.getElementById('statLblTotal').textContent = t.statLblTotal;

            // Tabs යාවත්කාලීන කිරීම
            const tabsHTML = [1, 2, 3, 4, 5].map(num => {
                const tabInfo = currentLang === 'si' ? TABLE_CONFIG[num].tabSi : TABLE_CONFIG[num].tabEn;
                const activeCls = num === currentTable ? 'active' : '';
                return `<button class="dr-tab-btn ${activeCls}" onclick="switchTable(${num})">${tabInfo[0]}<span class="dr-tab-sub">${tabInfo[1]}</span></button>`;
            }).join('');
            document.getElementById('quizTabsContainer').innerHTML = tabsHTML;

            document.getElementById('tableSubtitleHint').innerHTML =
                currentLang === 'si' ? TABLE_CONFIG[currentTable].hintSi : TABLE_CONFIG[currentTable].hintEn;

            const checkBtn = document.getElementById('checkBtn');
            const summaryMsg = document.getElementById('summaryMessage');
            let correctCount = 0;
            for (let i = 0; i < 20; i++) {
                const el = document.getElementById(`input-${i}`);
                if (el && el.classList.contains('correct')) correctCount++;
            }

            if (phase === 'completed') {
                checkBtn.textContent = t.completedBtn;
                summaryMsg.textContent = t.perfectMsg;
            } else if (phase === 'correction') {
                checkBtn.textContent = t.recheckBtn;
                summaryMsg.textContent = t.errorMsg(20 - correctCount);
            } else {
                checkBtn.textContent = t.checkBtn;
            }

            updateTimerUI();
        }

        function formatTime(totalSec) {
            const t = UI_TEXT[currentLang];
            const mins = Math.floor(totalSec / 60);
            const secs = totalSec % 60;
            return `${String(mins).padStart(2, '0')} ${t.minUnit} ${String(secs).padStart(2, '0')} ${t.secUnit}`;
        }

        function updateTimerUI() {
            document.getElementById('initialTimeDisplay').textContent = formatTime(initialSeconds);
            document.getElementById('correctionTimeDisplay').textContent = formatTime(correctionSeconds);
            document.getElementById('statInitialTime').textContent = formatTime(initialSeconds);
            document.getElementById('statCorrectionTime').textContent = formatTime(correctionSeconds);
            document.getElementById('statTotalTime').textContent = formatTime(initialSeconds + correctionSeconds);
        }

        function startTimerIfNeeded() {
            if (phase === 'idle') phase = 'initial';
            if (!timerInterval && (phase === 'initial' || phase === 'correction')) {
                timerInterval = setInterval(() => {
                    if (phase === 'initial') initialSeconds++;
                    else if (phase === 'correction') correctionSeconds++;
                    updateTimerUI();
                }, 1000);
            }
        }

        function stopTimer() {
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
            }
        }

        function calcDigitalRoot(numStr) {
            let sum = 0;
            for (let ch of numStr) sum += parseInt(ch, 10);
            while (sum > 9) {
                let temp = 0;
                for (let ch of String(sum)) temp += parseInt(ch, 10);
                sum = temp;
            }
            return sum;
        }

        function formatNumberWithSpaces(numStr) {
            return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        }

        function generateRandomNumberStr(digitCount) {
            let str = String(Math.floor(Math.random() * 9) + 1);
            for (let i = 1; i < digitCount; i++) {
                str += String(Math.floor(Math.random() * 10));
            }
            return str;
        }

        function switchTable(tableNum) {
            currentTable = tableNum;
            applyLanguageUI();
            generateNewSet();
        }

        function generateNewSet() {
            stopTimer();
            initialSeconds = 0;
            correctionSeconds = 0;
            phase = 'idle';
            updateTimerUI();

            const t = UI_TEXT[currentLang];
            document.getElementById('correctionPill').style.display = 'none';
            document.getElementById('summaryBox').style.display = 'none';
            document.getElementById('scoreDisplay').textContent = '0 / 20';

            const checkBtn = document.getElementById('checkBtn');
            checkBtn.textContent = t.checkBtn;
            checkBtn.className = 'dr-btn dr-btn-check';

            const cfg = TABLE_CONFIG[currentTable];
            questions = [];
            const used = new Set();

            while (questions.length < 20) {
                const dCount = cfg.digits[Math.floor(Math.random() * cfg.digits.length)];
                const rawNum = generateRandomNumberStr(dCount);
                if (!used.has(rawNum)) {
                    used.add(rawNum);
                    questions.push({
                        raw: rawNum,
                        formatted: formatNumberWithSpaces(rawNum),
                        root: calcDigitalRoot(rawNum)
                    });
                }
            }
            renderTable();
        }

        function renderTable() {
            const tbody = document.getElementById('quizTableBody');
            tbody.innerHTML = questions.map((q, idx) => `
                <tr>
                    <td><span class="q-no">${idx + 1}</span></td>
                    <td><span class="num-display">${q.formatted}</span></td>
                    <td>
                        <input type="text" inputmode="numeric" maxlength="1" class="ans-input" id="input-${idx}"
                            oninput="handleInput(${idx}, this)" onkeydown="handleKeyNav(event, ${idx})"
                            placeholder="?" autocomplete="off" />
                        <span class="status-icon" id="icon-${idx}"></span>
                    </td>
                </tr>
            `).join('');
        }

        function handleInput(idx, el) {
            el.value = el.value.replace(/[^1-9]/g, '');
            if (el.value.length === 1) {
                startTimerIfNeeded();
                if (el.classList.contains('wrong')) {
                    el.classList.remove('wrong');
                    document.getElementById(`icon-${idx}`).textContent = '';
                }
                for (let next = idx + 1; next < 20; next++) {
                    const nextEl = document.getElementById(`input-${next}`);
                    if (nextEl && !nextEl.disabled && (nextEl.value === '' || nextEl.classList.contains('wrong'))) {
                        nextEl.focus();
                        break;
                    }
                }
            }
        }

        function handleKeyNav(e, idx) {
            if (e.key === 'ArrowDown' && idx < 19) {
                e.preventDefault();
                document.getElementById(`input-${idx + 1}`).focus();
            } else if (e.key === 'ArrowUp' && idx > 0) {
                e.preventDefault();
                document.getElementById(`input-${idx - 1}`).focus();
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (idx < 19) document.getElementById(`input-${idx + 1}`).focus();
                else checkAnswers();
            }
        }

        function checkAnswers() {
            const t = UI_TEXT[currentLang];
            let emptyCount = 0;
            for (let i = 0; i < 20; i++) {
                if (!document.getElementById(`input-${i}`).value.trim()) emptyCount++;
            }
            if (emptyCount > 0) {
                alert(t.alertEmpty(emptyCount));
                for (let i = 0; i < 20; i++) {
                    if (!document.getElementById(`input-${i}`).value.trim()) {
                        document.getElementById(`input-${i}`).focus();
                        break;
                    }
                }
                return;
            }

            let correctCount = 0;
            for (let i = 0; i < 20; i++) {
                const inputEl = document.getElementById(`input-${i}`);
                const iconEl = document.getElementById(`icon-${i}`);
                const userAns = parseInt(inputEl.value, 10);

                if (userAns === questions[i].root) {
                    correctCount++;
                    inputEl.classList.remove('wrong');
                    inputEl.classList.add('correct');
                    inputEl.disabled = true;
                    iconEl.textContent = '✅';
                } else {
                    inputEl.classList.remove('correct');
                    inputEl.classList.add('wrong');
                    iconEl.textContent = '❌';
                }
            }

            document.getElementById('scoreDisplay').textContent = `${correctCount} / 20`;

            const summaryBox = document.getElementById('summaryBox');
            const summaryMsg = document.getElementById('summaryMessage');
            const checkBtn = document.getElementById('checkBtn');

            if (correctCount === 20) {
                stopTimer();
                phase = 'completed';
                summaryBox.style.display = 'block';
                summaryBox.classList.remove('has-errors');
                summaryMsg.textContent = t.perfectMsg;
                checkBtn.textContent = t.completedBtn;
                checkBtn.className = 'dr-btn dr-btn-check';
            } else {
                if (phase === 'initial' || phase === 'idle') {
                    phase = 'correction';
                    document.getElementById('correctionPill').style.display = 'flex';
                    startTimerIfNeeded();
                }
                summaryBox.style.display = 'block';
                summaryBox.classList.add('has-errors');
                summaryMsg.textContent = t.errorMsg(20 - correctCount);
                checkBtn.textContent = t.recheckBtn;
                checkBtn.className = 'dr-btn dr-btn-recheck';

                for (let i = 0; i < 20; i++) {
                    const el = document.getElementById(`input-${i}`);
                    if (el.classList.contains('wrong')) {
                        el.focus();
                        el.select();
                        break;
                    }
                }
            }

            document.getElementById('statScore').textContent = `${correctCount} / 20`;
            updateTimerUI();
        }

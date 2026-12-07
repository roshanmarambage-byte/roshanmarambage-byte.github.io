<!DOCTYPE html>
<html lang="si">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>11 ශ්‍රේණිය - Interactive Quizzes & Google Forms | ගණිතගෙදර</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Sinhala:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="quiz-style.css">
</head>
<body>

    <header>
        <h1>📝 11 ශ්‍රේණිය - Interactive Quizzes & Google Forms</h1>
        <div class="sub-meta">සැකසුම - රොෂාන් මාරඹගේ | වල්ගම - ගණිතගෙදර</div>
        <div class="global-star-banner" id="globalStarBanner">
            <span>⭐ ඔබ උපයාගත් මුළු තරු:</span>
            <span class="global-star-count" id="globalStarCount">0 ⭐</span>
        </div>
        <div class="nav-links">
            <a href="quizzes.html">← ශ්‍රේණි ලැයිස්තුවට</a>
            <a href="index.html">🏠 මුල් පිටුවට</a>
            <button type="button" id="headerBackToHubBtn" onclick="openMainHubView()" style="display:none;">🔙 ප්‍රධාන අංශ වෙත</button>
            <button type="button" id="headerBackToLessonsBtn" onclick="closeQuizView()" style="display:none;">📋 පාඩම් ලැයිස්තුවට</button>
            <button type="button" id="headerBackToOlListBtn" onclick="openCategoryLessons('ol_classified')" style="display:none;">🎯 ප්‍රශ්න වර්ග ලැයිස්තුවට</button>
        </div>
    </header>

    <div class="container">

        <!-- 1. ප්‍රධාන කාඩ්පත් -->
        <div id="mainHubView">
            <div class="main-cards-grid">
                <div class="hub-card hub-gold" onclick="openCategoryLessons('interactive')">
                    <div>
                        <div class="hub-top-row">
                            <span class="hub-icon">🎮</span>
                            <span class="hub-tag">ස්වයං-පුහුණුවීම් • Self-Practice</span>
                        </div>
                        <div class="hub-title">Interactive HTML Quizzes (අන්තර්ක්‍රියාකාරී ප්‍රශ්නාවලි)</div>
                        <div class="hub-desc">11 ශ්‍රේණිය පාඩම් 25 හි එක් එක් අභ්‍යාසය වෙන වෙනම තෝරාගෙන, තරු (⭐) උපයමින් සිංහල සහ English මාධ්‍යයෙන් සසම්භාවී සංඛ්‍යා සමඟ පුහුණු වන්න.</div>
                    </div>
                    <div class="hub-action">🚀 පාඩම් ලැයිස්තුවට පිවිසෙන්න →</div>
                </div>

                <div class="hub-card hub-red" onclick="openCategoryLessons('ol_classified')">
                    <div>
                        <div class="hub-top-row">
                            <span class="hub-icon">📚</span>
                            <span class="hub-tag">සා/පෙළ පසුගිය විභාග ගැටළු ස්වයං පුනරීක්ෂණය • 2016–2025</span>
                        </div>
                        <div class="hub-title">2016 - 2025 පසුගිය සා/පෙළ ගණිතය වර්ගීකරණය කරන ලද ගැටළු</div>
                        <div class="hub-desc">පසුගිය සා/පෙළ (II වන පත්‍රය) විභාග ගැටළු ප්‍රශ්න වර්ග 12 ක් යටතේ වර්ෂය අනුව තෝරාගෙන සිංහල සහ English මාධ්‍ය දෙකෙන්ම අන්තර්ක්‍රියාකාරීව පිළිතුරු සපයන්න.</div>
                    </div>
                    <div class="hub-action">🎯 ප්‍රශ්න වර්ග ලැයිස්තුවට පිවිසෙන්න →</div>
                </div>

                <div class="hub-card hub-purple" onclick="openCategoryLessons('forms')">
                    <div>
                        <div class="hub-top-row">
                            <span class="hub-icon">📋</span>
                            <span class="hub-tag">විභාග • Exams</span>
                        </div>
                        <div class="hub-title">Google Forms (මාර්ගගත ඇගයීම්)</div>
                        <div class="hub-desc">11 ශ්‍රේණිය පාඩම් 25 සඳහා සැකසූ Google Forms මාර්ගගත ඇගයීම් වෙත පිවිස එසැණින් ලකුණු ලබා ගන්න.</div>
                    </div>
                    <div class="hub-action">✍️ පාඩම් ලැයිස්තුවට පිවිසෙන්න →</div>
                </div>
            </div>
        </div>




        <!-- ========================================================= -->
        <!-- ආරම්භය: විභාග මාලාව එකතු කරන කොටස (EXAM SERIES SECTION) -->
        <!-- ========================================================= -->

        <section id="examSeriesSection" class="cat-box" style="margin-top: 2rem;">
            <div class="cat-header-bar">
                <div class="cat-title">📝 විභාග මාලාව — තාත්වික සංඛ්‍යා (Real Numbers)</div>
            </div>

            <p>
                ශ්‍රේණි 10 / 11 ගණිත විෂය නිර්දේශයට අදාළ <strong>තාත්වික සංඛ්‍යා</strong> පාඩමේ මාර්ගගත ඇගයීමට පහත බොත්තම මගින් පිවිසෙන්න.
            </p>

            <a href="https://forms.gle/S3ggsCeU1nMUaiFS9" target="_blank" rel="noopener noreferrer" class="hub-action">
                🚀 තාත්වික සංඛ්‍යා ඇගයීම ආරම්භ කරන්න →
            </a>
        </section>




        <!-- ========================================================= -->
        <!-- අවසානය: විභාග මාලාව එකතු කරන කොටස (EXAM SERIES SECTION) -->
        <!-- ========================================================= -->




        <!-- 2. පාඩම් 25 ලැයිස්තුව -->
        <div id="lessonsListView">
            <div class="cat-box">
                <div class="cat-header-bar">
                    <div class="cat-title" id="selectedCategoryTitle"></div>
                    <button type="button" class="btn-back-top" onclick="openMainHubView()">🔙 ප්‍රධාන අංශ වෙත</button>
                </div>
                <div id="lessonsContainer"></div>
            </div>
        </div>

        <!-- 3A. 09 පාඩම: හීන වන ශේෂය Interactive Quiz පිටුව -->
        <div id="reducingBalanceView">
            <div class="rb-wrapper">
                <div class="rb-header-bar">
                    <div class="rb-heading" id="rbMainTitle">🔢 09 පාඩම: හීන වන ශේෂය (Reducing Balance Method)</div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
                        <div class="lang-switch">
                            <button type="button" class="lang-btn active" id="langBtnSi" onclick="switchMedium('si')">සිංහල</button>
                            <button type="button" class="lang-btn" id="langBtnEn" onclick="switchMedium('en')">English</button>
                        </div>
                        <button type="button" class="btn-back-top" id="backBtnTop" onclick="closeQuizView()">🔙 පාඩම් ලැයිස්තුවට</button>
                    </div>
                </div>

                <div class="star-level-bar" id="rbStarLevelBar">
                    <div class="star-level-info">
                        <span id="rbStarLabel">⭐ හීන වන ශේෂය තරු මට්ටම:</span>
                        <span class="stars-visual" id="rbStarsVisual"></span>
                    </div>
                    <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
                        <div class="star-level-sub" id="rbStarSummary">උපයාගත් තරු: 0 / 4</div>
                        <button type="button" class="btn-reset-stars" id="rbResetStarsBtn" onclick="resetRbStars()">🔄 තරු Reset</button>
                    </div>
                </div>

                <div class="rb-prob-cards-grid" id="probTabsContainer"></div>

                <div id="rbStartGate" class="start-gate-card">
                    <div class="start-gate-title" id="rbGateTitle">📘 ගැටළුව 01 - පිළිතුරු සැපයීමට සූදානම් ද?</div>
                    <div class="start-gate-desc" id="rbGateDesc">
                        පහත <strong>"පිළිතුරු සැපයීම අරඹන්න"</strong> බොත්තම මත click කළ සැණින් ගැටළුව ප්‍රදර්ශනය වන අතර එම මොහොතේ සිට ම ඔබට ගත වන කාලය ගණනය වීම ආරම්භ වේ.
                    </div>
                    <button type="button" class="btn-begin-quiz" id="rbBeginBtn" onclick="startRbProblemSession()">
                        ▶️ පිළිතුරු සැපයීම අරඹන්න
                    </button>
                </div>

                <div id="rbActiveWorkspace" style="display:none;">
                    <div class="status-bar">
                        <div class="status-left">
                            <div class="status-pill">
                                <span id="lblTotalTime">⏱️ මුළු ගත වූ කාලය:</span>
                                <span class="status-val" id="totalTimeDisplay">00 මි. 00 තත්.</span>
                            </div>
                            <div class="status-pill" style="background:#fef2f2; border:1px solid #fecaca;">
                                <span id="lblScore">🎯 ලකුණු:</span>
                                <span class="status-val" id="liveScoreDisplay">0 / 5</span>
                            </div>
                        </div>
                        <div class="status-right">
                            <button type="button" class="btn-random-top" id="topRandomBtn" onclick="randomizeCurrentProblem()">🎲 වෙනත් අගයන්</button>
                        </div>
                    </div>

                    <section class="problem-card">
                        <div class="problem-title" id="problemTitle"></div>
                        <div class="problem-text" id="problemText"></div>
                        <div class="instruction-note" id="instructionNote"></div>
                    </section>

                    <div id="scoreCard" class="score-card">
                        <div class="reward-star-badge" id="rbRewardBadge">⭐ තරුවක් හිමි විය!</div>
                        <div class="score-title" id="scoreTitle"></div>
                        <div id="scoreValue" class="score-value"></div>
                        <div id="scoreMessage" class="score-message"></div>
                        <div class="score-next-actions" id="rbScoreNextActions">
                            <button type="button" class="act-btn btn-random" id="rbPracticeAgainBtn" onclick="practiceSameLevelNewValues()">🎲 වෙනත් අගයන් (එම තරු මට්ටමේම පුහුණු වන්න)</button>
                            <button type="button" class="act-btn btn-next-lvl" id="rbNextLevelBtn" onclick="goToNextRbLevel()">➡️ ඊළඟ මට්ටමට යන්න</button>
                        </div>
                    </div>

                    <div id="alertMsg" class="alert-msg"></div>

                    <form id="quizForm" onsubmit="return false;">
                        <div id="questionsContainer"></div>

                        <div class="actions-bar">
                            <button type="button" class="act-btn btn-submit" id="submitBtn" onclick="checkAnswers()"></button>
                            <button type="button" class="act-btn btn-random" id="bottomRandomBtn" onclick="randomizeCurrentProblem()"></button>
                            <button type="button" class="act-btn btn-reset" id="resetBtn" onclick="resetCurrentAnswers()"></button>
                            <button type="button" class="act-btn btn-reset" id="backBtnBottom" onclick="closeQuizView()"></button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <!-- 3B. සාමාන්‍ය පාඩම් Quiz පිටුව -->
        <div id="generalQuizView">
            <div class="rb-wrapper">
                <div class="rb-header-bar">
                    <div class="rb-heading" id="gqMainTitle"></div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
                        <div class="lang-switch">
                            <button type="button" class="lang-btn active" id="gqLangBtnSi" onclick="switchGeneralMedium('si')">සිංහල</button>
                            <button type="button" class="lang-btn" id="gqLangBtnEn" onclick="switchGeneralMedium('en')">English</button>
                        </div>
                        <button type="button" class="btn-back-top" id="gqBackBtnTop" onclick="closeQuizView()">🔙 පාඩම් ලැයිස්තුවට</button>
                    </div>
                </div>

                <div class="star-level-bar" id="gqStarLevelBar">
                    <div class="star-level-info">
                        <span id="gqStarLabel">⭐ මෙම පාඩමේ තරු මට්ටම:</span>
                        <span class="stars-visual" id="gqStarsVisual"></span>
                    </div>
                    <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
                        <div class="star-level-sub" id="gqStarSummary">උපයාගත් තරු: 0 / 2</div>
                        <button type="button" class="btn-reset-stars" id="gqResetStarsBtn" onclick="resetCurrentLessonStars()">🔄 තරු Reset</button>
                    </div>
                </div>

                <div class="prob-tabs-grid" id="gqExerciseTabsContainer"></div>

                <div id="gqStartGate" class="start-gate-card">
                    <div class="start-gate-title" id="gqGateTitle">📘 මට්ටම 01 - පිළිතුරු සැපයීමට සූදානම් ද?</div>
                    <div class="start-gate-desc" id="gqGateDesc">
                        පහත <strong>"පිළිතුරු සැපයීම අරඹන්න"</strong> බොත්තම මත click කළ සැණින් ගැටළු ප්‍රදර්ශනය වන අතර එම මොහොතේ සිට ම ඔබට ගත වන කාලය ගණනය වීම ආරම්භ වේ.
                    </div>
                    <button type="button" class="btn-begin-quiz" id="gqBeginBtn" onclick="startGqProblemSession()">
                        ▶️ පිළිතුරු සැපයීම අරඹන්න
                    </button>
                </div>

                <div id="gqActiveWorkspace" style="display:none;">
                    <div class="status-bar">
                        <div class="status-left">
                            <div class="status-pill">
                                <span id="gqLblTotalTime">⏱️ මුළු ගත වූ කාලය:</span>
                                <span class="status-val" id="gqTotalTimeDisplay">00 මි. 00 තත්.</span>
                            </div>
                            <div class="status-pill" style="background:#fef2f2; border:1px solid #fecaca;">
                                <span id="gqLblScore">🎯 ලකුණු:</span>
                                <span class="status-val" id="gqLiveScoreDisplay">0 / 0</span>
                            </div>
                        </div>
                        <div class="status-right">
                            <button type="button" class="btn-random-top" id="gqTopRandomBtn" onclick="randomizeGeneralQuiz()">🎲 වෙනත් අගයන්</button>
                        </div>
                    </div>

                    <section class="problem-card">
                        <div class="problem-title" id="gqOverviewTitle"></div>
                        <div class="problem-text" id="gqOverviewText"></div>
                        <div class="instruction-note" id="gqInstructionNote"></div>
                    </section>

                    <div id="gqScoreCard" class="score-card">
                        <div class="reward-star-badge" id="gqRewardBadge">⭐ තරුවක් හිමි විය!</div>
                        <div class="score-title" id="gqScoreTitle"></div>
                        <div id="gqScoreValue" class="score-value"></div>
                        <div id="gqScoreMessage" class="score-message"></div>
                        <div class="score-next-actions" id="gqScoreNextActions">
                            <button type="button" class="act-btn btn-random" id="gqPracticeAgainBtn" onclick="practiceSameGqLevelNewValues()">🎲 වෙනත් අගයන් (එම තරු මට්ටමේම පුහුණු වන්න)</button>
                            <button type="button" class="act-btn btn-next-lvl" id="gqNextLevelBtn" onclick="goToNextGqLevel()">➡️ ඊළඟ මට්ටමට යන්න</button>
                        </div>
                    </div>

                    <div id="gqAlertMsg" class="alert-msg"></div>

                    <form id="gqQuizForm" onsubmit="return false;">
                        <div id="gqQuestionsContainer"></div>

                        <div class="actions-bar">
                            <button type="button" class="act-btn btn-submit" id="gqSubmitBtn" onclick="checkGeneralAnswers()"></button>
                            <button type="button" class="act-btn btn-random" id="gqBottomRandomBtn" onclick="randomizeGeneralQuiz()"></button>
                            <button type="button" class="act-btn btn-reset" id="gqResetBtn" onclick="resetGeneralAnswers()"></button>
                            <button type="button" class="act-btn btn-reset" id="gqBackBtnBottom" onclick="closeQuizView()"></button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <!-- 4B. සා/පෙළ වර්ගීකරණය කළ ගැටළු Quiz View -->
        <div id="olQuizView" style="display:none;">
            <div class="rb-wrapper">
                <div class="rb-header-bar">
                    <div class="rb-heading" id="olTopicHeading">📚 සා/පෙළ පසුගිය විභාග ගැටළු</div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
                        <div class="lang-switch">
                            <button type="button" class="lang-btn active" id="olLangBtnSi" onclick="switchOlTopicMedium('si')">සිංහල</button>
                            <button type="button" class="lang-btn" id="olLangBtnEn" onclick="switchOlTopicMedium('en')">English</button>
                        </div>
                        <button type="button" class="btn-back-top" id="olBackBtnTop" onclick="openCategoryLessons('ol_classified')">🎯 ප්‍රශ්න වර්ග ලැයිස්තුවට</button>
                    </div>
                </div>

                <div class="star-level-bar">
                    <div class="star-level-info">
                        <span id="olStarBarLabel">⭐ විභාග ගැටළු තරු මට්ටම:</span>
                        <span class="stars-visual" id="olStarsVisual"></span>
                    </div>
                    <div class="star-level-sub" id="olStarSummary">උපයාගත් තරු: 0 / 10</div>
                </div>

                <div class="rb-prob-cards-grid" id="olYearCardsContainer"></div>

                <div id="olStartGate" class="start-gate-card">
                    <div class="start-gate-title" id="olGateTitle">📘 විභාග ගැටළුව - පිළිතුරු සැපයීමට සූදානම් ද?</div>
                    <div class="start-gate-desc" id="olGateDesc"></div>
                    <button type="button" class="btn-begin-quiz" id="olBeginBtn" onclick="startOlSession()">▶️ පිළිතුරු සැපයීම අරඹන්න</button>
                </div>

                <div id="olActiveWorkspace" style="display:none;">
                    <div class="status-bar">
                        <div class="status-left">
                            <div class="status-pill">
                                <span id="olLblTotalTime">⏱️ මුළු ගත වූ කාලය:</span>
                                <span class="status-val" id="olTotalTimeDisplay">00 මි. 00 තත්.</span>
                            </div>
                            <div class="status-pill" style="background:#fef2f2; border:1px solid #fecaca;">
                                <span id="olLblScore">🎯 ලකුණු:</span>
                                <span class="status-val" id="olLiveScoreDisplay">0 / 4</span>
                            </div>
                        </div>
                        <div class="status-right">
                            <span class="year-pill" id="olActiveYearPill">වර්ෂය 2016</span>
                        </div>
                    </div>

                    <section class="problem-card">
                        <div class="problem-title" id="olProblemTitle"></div>
                        <div class="problem-text" id="olProblemBody"></div>
                        <div class="instruction-note" id="olInstructionNote"></div>
                    </section>

                    <div id="olScoreCard" class="score-card">
                        <div class="reward-star-badge" id="olRewardBadge">⭐ තරුවක් හිමි විය!</div>
                        <div class="score-title" id="olScoreTitle"></div>
                        <div id="olScoreValue" class="score-value"></div>
                        <div id="olScoreMessage" class="score-message"></div>
                        <div class="score-next-actions">
                            <button type="button" class="act-btn btn-reset" id="olPracticeAgainBtn" onclick="resetOlCurrentAnswers()">🔄 නැවත පුහුණු වන්න</button>
                            <button type="button" class="act-btn btn-next-lvl" id="olNextYearBtn" onclick="goToNextOlYear()">➡️ ඊළඟ වර්ෂයට යන්න</button>
                            <button type="button" class="act-btn btn-reset" id="olScoreBackBtn" onclick="openCategoryLessons('ol_classified')">🎯 ප්‍රශ්න වර්ග ලැයිස්තුවට</button>
                        </div>
                    </div>

                    <div id="olAlertMsg" class="alert-msg"></div>

                    <form id="olQuizForm" onsubmit="return false;">
                        <div id="olQuestionsContainer"></div>
                        <div class="actions-bar">
                            <button type="button" class="act-btn btn-submit" id="olSubmitBtn" onclick="checkOlAnswers()">✅ පි

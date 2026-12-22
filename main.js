/**
 * 2027年 共通テスト「情報Ⅰ」第3回 予想模試（長編DNCL強化ファイナル）メインコントローラ (main.js)
 * - 60分本番フル模試（全4大問・46設問・100点満点）＆ 大問別集中モード ＆ 弱点再特訓モード
 * - 各大問インライン採点・均等シャッフル・見直しフラグ・公開済み35本アプリ復習直行リンク
 * - 第3問 76行長編DNCL 動的ステップトレース表（3シナリオ）・9:16スマホ直前カンペPNG・Google Classroom合言葉
 */

(() => {
    'use strict';

    const DATA = window.MOCK_EXAM_2027_VOL3;
    if (!DATA) return;

    const sound = new LegoSoundEngine({
        bgmTitleSrc: './bgm_title.mp3',
        bgmMainSrc: './bgm_exam.mp3',
        titleVol: 0.28,
        mainVol: 0.22
    });

    const scratchpad = LegoUI.createScratchpad({ soundEngine: sound });
    const toraModal = LegoUI.createToraModal({
        modalId: 'modal-tora-2027-vol3',
        title: '📘 第3回 ファイナル予想模試（長編DNCL強化）直前公式＆読解ポイント集',
        tabs: DATA.toraTabs,
        soundEngine: sound
    });

    const CIRCLED = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];

    const state = {
        mode: 'full',
        activeSectionIds: [],
        currentSecId: 'sec1',
        shuffledMap: {},
        answers: {},
        flags: {},
        gradedSections: {},
        onlyFlagged: false,
        drillQIds: null,
        timeLeftSec: 3600,
        timeLimitSec: 3600,
        timerId: null,
        timerPaused: false,
        lastResult: null,
        traceScenarioIdx: 0,
        traceStep: 0
    };

    const $ = (id) => document.getElementById(id);

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function showScreen(screenId) {
        document.querySelectorAll('.screen').forEach((el) => {
            el.classList.toggle('active', el.id === screenId);
        });
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (screenId === 'screen-exam') {
            sound.playBgm('main');
        } else {
            sound.playBgm('title');
            if (screenId === 'screen-title' && window.MockBoost) {
                window.MockBoost.onShowTitle();
            }
        }
    }

    function getAllActiveQuestions() {
        const list = [];
        DATA.sections.forEach((sec) => {
            if (!state.activeSectionIds.includes(sec.id)) return;
            sec.questions.forEach((q) => {
                if (state.drillQIds && !state.drillQIds.has(q.id)) return;
                list.push({ sec, q });
            });
        });
        return list;
    }

    function isQuestionAnswered(q) {
        const sh = state.shuffledMap[q.id];
        const chosen = state.answers[q.id];
        if (sh && sh.multi > 1) {
            return Array.isArray(chosen) && chosen.length === sh.multi;
        }
        return chosen !== undefined;
    }

    function isQuestionCorrect(q) {
        const sh = state.shuffledMap[q.id];
        const chosen = state.answers[q.id];
        if (!sh) return false;
        if (sh.multi > 1) {
            if (!Array.isArray(chosen) || chosen.length !== sh.multi) return false;
            const sorted = [...chosen].sort((a, b) => a - b);
            return sorted.length === sh.ansList.length && sorted.every((v, i) => v === sh.ansList[i]);
        }
        return chosen === sh.ans;
    }

    function formatChosenText(sh, chosen) {
        if (!sh) return '（未解答）';
        if (sh.multi > 1) {
            if (!Array.isArray(chosen) || chosen.length === 0) return '（未解答）';
            const sorted = [...chosen].sort((a, b) => a - b);
            const txt = sorted.map((i) => `${CIRCLED[i]} ${sh.opts[i]}`).join(' ／ ');
            return sorted.length < sh.multi ? `${txt}（未完：${sorted.length}/${sh.multi}選択）` : txt;
        }
        return chosen !== undefined ? `${CIRCLED[chosen]} ${sh.opts[chosen]}` : '（未解答）';
    }

    function formatCorrectText(sh) {
        if (!sh) return '';
        if (sh.multi > 1) {
            return sh.ansList.map((i) => `${CIRCLED[i]} ${sh.opts[i]}`).join(' ／ ');
        }
        return `${CIRCLED[sh.ans]} ${sh.opts[sh.ans]}`;
    }

    function formatCorrectNums(sh) {
        if (!sh) return '';
        return sh.ansList.map((i) => CIRCLED[i]).join('・');
    }

    function prepareShuffledChoices() {
        const allQs = [];
        DATA.sections.forEach((sec) => sec.questions.forEach((q) => allQs.push(q)));
        const slots4 = LegoUI.buildBalancedSlots(allQs.length, 4);
        const slots6 = LegoUI.buildBalancedSlots(allQs.length, 6);
        state.shuffledMap = {};
        allQs.forEach((q, idx) => {
            const multi = q.multi && q.multi > 1 ? q.multi : 1;
            if (multi > 1) {
                const origAns = Array.isArray(q.ans) ? q.ans : [q.ans];
                const items = q.opts.map((text, i) => ({ text, isAns: origAns.includes(i) }));
                if (!q.noShuffle) {
                    for (let i = items.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [items[i], items[j]] = [items[j], items[i]];
                    }
                }
                const newOpts = items.map((it) => it.text);
                const ansList = [];
                items.forEach((it, i) => { if (it.isAns) ansList.push(i); });
                state.shuffledMap[q.id] = { opts: newOpts, ans: null, ansList, multi, format: q.format || 'multi2' };
            } else if (q.noShuffle || q.format === 'ab') {
                state.shuffledMap[q.id] = { opts: [...q.opts], ans: q.ans, ansList: [q.ans], multi: 1, format: q.format || 'ab' };
            } else {
                const correctText = q.opts[q.ans];
                const distractors = q.opts.filter((_, i) => i !== q.ans);
                for (let i = distractors.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
                }
                const pool = q.opts.length === 6 ? slots6 : slots4;
                const ansSlot = pool[idx] % q.opts.length;
                const newOpts = [];
                let d = 0;
                for (let s = 0; s < q.opts.length; s++) {
                    newOpts.push(s === ansSlot ? correctText : distractors[d++]);
                }
                state.shuffledMap[q.id] = {
                    opts: newOpts,
                    ans: ansSlot,
                    ansList: [ansSlot],
                    multi: 1,
                    format: q.format || (q.opts.length >= 5 ? 'vocab6' : 'single4')
                };
            }
        });
    }

    function stopTimer() {
        if (state.timerId) {
            clearInterval(state.timerId);
            state.timerId = null;
        }
    }

    function formatTime(sec) {
        const s = Math.max(0, Math.floor(sec));
        const mm = String(Math.floor(s / 60)).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        return `${mm}:${ss}`;
    }

    function updateTimerUI() {
        const valEl = $('timer-display');
        const boxEl = $('timer-box');
        const pauseBtn = $('btn-timer-pause');
        if (valEl) valEl.textContent = formatTime(state.timeLeftSec);
        if (boxEl) {
            boxEl.classList.toggle('warn', state.timeLeftSec <= 600 && state.timeLeftSec > 180);
            boxEl.classList.toggle('danger', state.timeLeftSec <= 180);
        }
        if (pauseBtn) pauseBtn.textContent = state.timerPaused ? '▶' : '⏸';
        if (window.MockBoost) window.MockBoost.syncTimerLabel();
    }

    function startTimer(limitSec) {
        stopTimer();
        state.timeLimitSec = limitSec;
        state.timeLeftSec = limitSec;
        state.timerPaused = false;
        updateTimerUI();
        state.timerId = setInterval(() => {
            if (state.timerPaused) return;
            if (window.MockBoost) window.MockBoost.onTick(state.currentSecId, state.timeLeftSec);
            state.timeLeftSec = Math.max(0, state.timeLeftSec - 1);
            updateTimerUI();
            if (state.timeLeftSec === 0) {
                stopTimer();
                sound.playAlert();
                submitExam(true);
            }
        }, 1000);
    }

    function renderTitleCards() {
        const grid = $('section-mode-grid');
        if (!grid) return;
        grid.innerHTML = '';
        DATA.sections.forEach((sec) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sec-mode-card';
            btn.dataset.secId = sec.id;
            btn.innerHTML = `
                <div class="sec-mode-top">
                    <span class="sec-num-tag">${sec.shortTitle}</span>
                    <span class="sec-pts-tag">${sec.scoreTotal}点 / 目安${sec.targetMinutes}分</span>
                </div>
                <div class="sec-mode-title">${sec.title.replace(/^第[1-4]問[AB]?\s*/, '')}</div>
                <div class="sec-mode-meta">全${sec.questions.length}空欄 ・ 担当: ${sec.castName}</div>
            `;
            btn.addEventListener('click', () => startExam('single', [sec.id], sec.targetMinutes * 60));
            grid.appendChild(btn);
        });
    }

    function startExam(mode, sectionIds, limitSec, drillQIds = null) {
        sound.playClick();
        state.mode = mode;
        state.activeSectionIds = [...sectionIds];
        state.currentSecId = sectionIds[0];
        state.answers = {};
        state.flags = {};
        state.gradedSections = {};
        state.onlyFlagged = false;
        state.drillQIds = drillQIds ? new Set(drillQIds) : null;
        prepareShuffledChoices();

        const modeBadge = $('exam-mode-badge');
        if (modeBadge) {
            if (mode === 'full') {
                modeBadge.textContent = '⏱️ 第3回 ファイナル60分フル模試（46設問・100点）';
            } else if (mode === 'drill') {
                modeBadge.textContent = `🔥 弱点再特訓モード（${state.drillQIds.size}問・即時解説）`;
            } else {
                const sObj = DATA.sections.find((s) => s.id === sectionIds[0]);
                modeBadge.textContent = `🎯 集中演習：${sObj ? sObj.shortTitle : ''}（${sObj ? sObj.scoreTotal : 0}点）`;
            }
        }
        const flagFilterBtn = $('btn-filter-flag');
        if (flagFilterBtn) flagFilterBtn.classList.remove('active');

        if (window.MockBoost) window.MockBoost.onStartExam(mode);
        startTimer(limitSec);
        renderExamView();
        showScreen('screen-exam');
    }

    function updateProgressUI() {
        const activeList = getAllActiveQuestions();
        let ansCnt = 0;
        activeList.forEach(({ q }) => {
            if (isQuestionAnswered(q)) ansCnt++;
        });
        const ansEl = $('answered-count');
        const totEl = $('total-q-count');
        if (ansEl) ansEl.textContent = String(ansCnt);
        if (totEl) totEl.textContent = String(activeList.length);
    }

    function renderSectionTabs() {
        const bar = $('sec-tabs-bar');
        if (!bar) return;
        bar.innerHTML = '';
        DATA.sections.forEach((sec) => {
            if (!state.activeSectionIds.includes(sec.id)) return;
            const secQs = sec.questions.filter((q) => !state.drillQIds || state.drillQIds.has(q.id));
            if (secQs.length === 0) return;
            const doneCnt = secQs.filter((q) => isQuestionAnswered(q)).length;
            const flagCnt = secQs.filter((q) => state.flags[q.id]).length;
            const gInfo = state.gradedSections[sec.id];
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sec-tab-btn'
                + (sec.id === state.currentSecId ? ' active' : '')
                + (gInfo ? ' graded' : '');
            btn.dataset.secId = sec.id;
            const subHtml = gInfo
                ? `<small class="sec-tab-score">✅ 採点済 ${gInfo.score}/${gInfo.max}点 (${gInfo.correctCnt}/${gInfo.totalCnt}問)</small>`
                : `<small>解答 ${doneCnt}/${secQs.length}${flagCnt ? ` ・ 🚩${flagCnt}` : ''}</small>`;
            btn.innerHTML = `${sec.shortTitle}（${sec.scoreTotal}点）${subHtml}`;
            btn.addEventListener('click', () => {
                sound.playClick();
                state.currentSecId = sec.id;
                renderExamView();
            });
            bar.appendChild(btn);
        });
    }

    function renderExamView() {
        const sec = DATA.sections.find((s) => s.id === state.currentSecId) || DATA.sections[0];
        if (!sec) return;

        renderSectionTabs();
        updateProgressUI();

        const passEl = $('passage-content');
        if (passEl) {
            passEl.innerHTML = `
                <div class="mutter-strip" style="margin-bottom:12px;">
                    <span class="mutter-tag">💬 ${sec.castName}</span>
                    <p class="mutter-text">${sec.castQuote}</p>
                </div>
                ${sec.passageHtml}
            `;
            if (window.MockBoost) window.MockBoost.onPassageRendered(sec.id);
        }
        const panePass = $('pane-passage');
        if (panePass) panePass.scrollTop = 0;
        const paneQues = $('pane-questions');
        if (paneQues) paneQues.scrollTop = 0;

        renderQuestionCards(sec);
    }

    function gradeSection(sec) {
        if (!sec) return;
        const secQs = sec.questions.filter((q) => !state.drillQIds || state.drillQIds.has(q.id));
        let score = 0;
        let max = 0;
        let correctCnt = 0;
        secQs.forEach((q) => {
            max += q.points;
            if (isQuestionCorrect(q)) {
                score += q.points;
                correctCnt += 1;
            }
        });
        state.gradedSections[sec.id] = { score, max, correctCnt, totalCnt: secQs.length };
        if (window.MockBoost) window.MockBoost.onSectionGraded();
        const rate = max > 0 ? Math.round((score / max) * 100) : 0;
        if (rate >= 80) sound.playFanfare();
        else if (rate >= 57) sound.playSuccess();
        else sound.playHarisen();

        renderSectionTabs();
        renderQuestionCards(sec);
        const paneQues = $('pane-questions');
        if (paneQues) paneQues.scrollTop = 0;
    }

    function ungradeSection(sec, clearAnswers = true) {
        if (!sec) return;
        sound.playClick();
        delete state.gradedSections[sec.id];
        if (clearAnswers) {
            sec.questions.forEach((q) => {
                if (!state.drillQIds || state.drillQIds.has(q.id)) {
                    delete state.answers[q.id];
                }
            });
        }
        renderSectionTabs();
        updateProgressUI();
        renderQuestionCards(sec);
    }

    function renderQuestionCards(sec) {
        const listEl = $('questions-list');
        const titleEl = $('questions-pane-title');
        const subEl = $('questions-pane-sub');
        const navEl = $('pane-bottom-nav');
        if (!listEl) return;

        const gInfo = state.gradedSections[sec.id] || null;
        const isGraded = Boolean(gInfo);

        const targetQs = sec.questions.filter((q) => {
            if (state.drillQIds && !state.drillQIds.has(q.id)) return false;
            if (state.onlyFlagged && !state.flags[q.id]) return false;
            return true;
        });

        const isGuide = Boolean(window.MockBoost && window.MockBoost.isGuideMode());
        if (titleEl) titleEl.textContent = `📝 ${sec.shortTitle} マークシート解答欄`;
        if (subEl) {
            if (state.mode === 'drill') {
                subEl.innerHTML = '選んだ瞬間に正誤＆解説を表示！';
            } else if (isGuide) {
                subEl.innerHTML = '<span style="color:#86EFAC;font-weight:900;">🐣 ガイド中：1問ごとに即解説！</span>';
            } else if (isGraded) {
                subEl.innerHTML = `<span style="color:#86EFAC;font-weight:900;">✅ 採点済 ${gInfo.score}/${gInfo.max}点</span>`;
            } else {
                subEl.innerHTML = `<button type="button" id="btn-grade-sec-top" class="btn-grade-sec">✅ ${sec.shortTitle}だけ採点</button>`;
                const topGradeBtn = $('btn-grade-sec-top');
                if (topGradeBtn) topGradeBtn.addEventListener('click', () => gradeSection(sec));
            }
        }

        listEl.innerHTML = '';

        if (isGraded && state.mode !== 'drill') {
            const pct = gInfo.max > 0 ? Math.round((gInfo.score / gInfo.max) * 100) : 0;
            const msg = pct === 100
                ? '✨ パーフェクト満点！76行長編DNCLも仮説検定も完璧に仕留めたナス！'
                : (pct >= 80 ? '🔥 8割超えの高得点！落とした設問の解説だけ押さえれば本番無双だワン！'
                    : (pct >= 57 ? '👍 2026全国平均ペース突破！下の解説とトレース表・復習リンクでさらに盤石にしよう。'
                        : '🩺 伸びしろMAX！まずは下の赤ペン解説と復習アプリを確認してから解き直すと一気に伸びるぞ！'));
            const banner = document.createElement('div');
            banner.className = 'sec-grade-banner';
            banner.id = 'sec-grade-banner';
            banner.innerHTML = `
                <div class="sec-grade-top">
                    <span class="sec-grade-score">🎯 ${sec.shortTitle} 採点結果：${gInfo.score} / ${gInfo.max}点（${gInfo.correctCnt}/${gInfo.totalCnt}問 ・ 正答率 ${pct}%）</span>
                </div>
                <p class="sec-grade-msg">${msg}</p>
                <div class="sec-grade-btns">
                    <button type="button" id="btn-ungrade-sec" class="mini-ctrl-btn gold">🔄 ${sec.shortTitle}を解き直す</button>
                </div>
            `;
            listEl.appendChild(banner);
            const unBtn = banner.querySelector('#btn-ungrade-sec');
            if (unBtn) unBtn.addEventListener('click', () => ungradeSection(sec, true));
        }

        if (targetQs.length === 0) {
            listEl.innerHTML += '<div class="q-card"><p class="q-prompt">この大問に見直しフラグ付きの設問はありません。「🚩 見直しのみ」を解除すると全問表示されます。</p></div>';
        } else {
            targetQs.forEach((q) => {
                const sh = state.shuffledMap[q.id];
                const chosen = state.answers[q.id];
                const isMulti = sh.multi > 1;
                const chosenList = isMulti ? (Array.isArray(chosen) ? chosen : []) : (chosen !== undefined ? [chosen] : []);
                const answered = isQuestionAnswered(q);
                const isFlag = Boolean(state.flags[q.id]);
                const revealJudge = isGraded || ((state.mode === 'drill' || isGuide) && answered);

                const card = document.createElement('div');
                card.className = 'q-card'
                    + (answered ? ' answered' : '')
                    + (isFlag ? ' flagged' : '');
                card.dataset.qid = q.id;

                let fmtBadge = '';
                if (sh.format === 'ab') {
                    fmtBadge = '<span class="q-format-pill fmt-ab">⚖️ a・b正誤組合せ</span>';
                } else if (isMulti) {
                    fmtBadge = `<span class="q-format-pill fmt-multi">☑️ ${sh.multi}つ選択（${chosenList.length}/${sh.multi}）</span>`;
                } else if (sh.opts.length >= 5) {
                    fmtBadge = `<span class="q-format-pill fmt-vocab">📝 ${sh.opts.length}択語群</span>`;
                }

                const head = document.createElement('div');
                head.className = 'q-card-head';
                head.innerHTML = `
                    <div class="q-badges">
                        <span class="q-label-pill">【${q.label}】</span>
                        <span class="q-pts-pill">${q.points}点</span>
                        ${fmtBadge}
                        <span class="q-unit-pill">${q.unit}</span>
                    </div>
                `;
                const flagBtn = document.createElement('button');
                flagBtn.type = 'button';
                flagBtn.className = 'btn-flag' + (isFlag ? ' on' : '');
                flagBtn.textContent = isFlag ? '🚩 見直し中' : '🏳️ 見直し';
                flagBtn.addEventListener('click', () => {
                    sound.playClick();
                    state.flags[q.id] = !state.flags[q.id];
                    renderSectionTabs();
                    renderQuestionCards(sec);
                });
                card.appendChild(head);

                const pr = document.createElement('p');
                pr.className = 'q-prompt';
                pr.textContent = q.prompt;
                card.appendChild(pr);

                if (window.MockBoost) {
                    window.MockBoost.decorateQuestionCard({ card, head, flagBtn, promptEl: pr, q, sh, sec, isGraded, answered });
                } else {
                    head.appendChild(flagBtn);
                }

                if (q.statements && (q.statements.a || q.statements.b)) {
                    const abBox = document.createElement('div');
                    abBox.className = 'ab-stmt-box';
                    abBox.innerHTML = `
                        <div class="ab-stmt-row"><span class="ab-tag">a</span><span>${escapeHtml(q.statements.a || '')}</span></div>
                        <div class="ab-stmt-row"><span class="ab-tag">b</span><span>${escapeHtml(q.statements.b || '')}</span></div>
                    `;
                    card.appendChild(abBox);
                }

                const choicesDiv = document.createElement('div');
                choicesDiv.className = 'q-choices';
                sh.opts.forEach((optText, idx) => {
                    const cBtn = document.createElement('button');
                    cBtn.type = 'button';
                    cBtn.className = 'choice-btn' + (isGraded ? ' locked' : '');
                    const isPicked = chosenList.includes(idx);
                    if (isPicked) cBtn.classList.add('selected');
                    if (revealJudge) {
                        if (sh.ansList.includes(idx)) cBtn.classList.add('correct-now');
                        else if (isPicked) cBtn.classList.add('wrong-now');
                    }
                    cBtn.innerHTML = `<span class="choice-num">${CIRCLED[idx]}</span><span></span>`;
                    const textSpan = cBtn.querySelectorAll('span')[1];
                    if (textSpan) textSpan.textContent = optText;

                    cBtn.addEventListener('click', () => {
                        if (isGraded) return;
                        if (isMulti) {
                            const cur = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
                            const pos = cur.indexOf(idx);
                            if (pos >= 0) {
                                cur.splice(pos, 1);
                            } else {
                                if (cur.length >= sh.multi) cur.shift();
                                cur.push(idx);
                            }
                            if (cur.length === 0) delete state.answers[q.id];
                            else state.answers[q.id] = cur;
                            if ((state.mode === 'drill' || isGuide) && cur.length === sh.multi) {
                                if (isQuestionCorrect(q)) sound.playSuccess();
                                else sound.playHarisen();
                            } else {
                                sound.playLightOn();
                            }
                        } else {
                            state.answers[q.id] = idx;
                            if (state.mode === 'drill' || isGuide) {
                                if (idx === sh.ans) sound.playSuccess();
                                else sound.playHarisen();
                            } else {
                                sound.playLightOn();
                            }
                        }
                        if (window.MockBoost) window.MockBoost.onAnswerSelected(q.id, idx);
                        renderSectionTabs();
                        updateProgressUI();
                        renderQuestionCards(sec);
                    });
                    choicesDiv.appendChild(window.MockBoost ? window.MockBoost.wrapChoiceWithElim(cBtn, q.id, idx, isGraded) : cBtn);
                });
                card.appendChild(choicesDiv);

                if (revealJudge) {
                    const exp = document.createElement('div');
                    exp.className = 'instant-explain';
                    const isOk = isQuestionCorrect(q);
                    const corrNums = formatCorrectNums(sh);
                    const headTxt = isOk
                        ? `⭕ 正解！（+${q.points}点）`
                        : (!answered
                            ? `⚠️ 未解答（正解は ${corrNums}）`
                            : `❌ 不正解（正解は ${corrNums}）`);
                    const revHtml = (!isOk && q.reviewApp)
                        ? `<br><a class="inline-review-link" href="${q.reviewApp.url}" target="_blank" rel="noopener noreferrer">🚀 復習アプリ：${escapeHtml(q.reviewApp.title)} ↗</a>`
                        : '';
                    exp.innerHTML = `<strong>${headTxt}</strong><br>${escapeHtml(q.explain)}${revHtml}`;
                    card.appendChild(exp);
                }

                listEl.appendChild(card);
            });
        }

        if (navEl) {
            navEl.innerHTML = '';
            const visibleSecs = state.activeSectionIds.filter((sid) => {
                const s = DATA.sections.find((x) => x.id === sid);
                return s && s.questions.some((q) => !state.drillQIds || state.drillQIds.has(q.id));
            });
            const curIdx = visibleSecs.indexOf(sec.id);
            if (curIdx > 0) {
                const prevSec = DATA.sections.find((x) => x.id === visibleSecs[curIdx - 1]);
                const prevBtn = document.createElement('button');
                prevBtn.type = 'button';
                prevBtn.className = 'mini-ctrl-btn';
                prevBtn.textContent = `◀ 前の大問へ（${prevSec ? prevSec.shortTitle : ''}）`;
                prevBtn.addEventListener('click', () => {
                    sound.playClick();
                    state.currentSecId = visibleSecs[curIdx - 1];
                    renderExamView();
                });
                navEl.appendChild(prevBtn);
            }
            if (!isGraded && state.mode !== 'drill') {
                const gradeSecBottomBtn = document.createElement('button');
                gradeSecBottomBtn.type = 'button';
                gradeSecBottomBtn.id = 'btn-grade-sec-bottom';
                gradeSecBottomBtn.className = 'btn-grade-sec';
                gradeSecBottomBtn.textContent = `✅ ${sec.shortTitle}だけ採点する`;
                gradeSecBottomBtn.addEventListener('click', () => gradeSection(sec));
                navEl.appendChild(gradeSecBottomBtn);
            }
            if (curIdx >= 0 && curIdx < visibleSecs.length - 1) {
                const nextSec = DATA.sections.find((x) => x.id === visibleSecs[curIdx + 1]);
                const nextBtn = document.createElement('button');
                nextBtn.type = 'button';
                nextBtn.className = 'mini-ctrl-btn cyan';
                nextBtn.textContent = `次の大問へ（${nextSec ? nextSec.shortTitle : ''}） ▶`;
                nextBtn.addEventListener('click', () => {
                    sound.playClick();
                    state.currentSecId = visibleSecs[curIdx + 1];
                    renderExamView();
                });
                navEl.appendChild(nextBtn);
            } else {
                const finBtn = document.createElement('button');
                finBtn.type = 'button';
                finBtn.className = 'btn-submit-exam';
                finBtn.textContent = '✅ 全解答を総合採点して診断する';
                finBtn.addEventListener('click', () => submitExam(false));
                navEl.appendChild(finBtn);
            }
        }

        if (window.MockBoost && window.MockBoost.afterRenderQuestions) {
            window.MockBoost.afterRenderQuestions(sec);
        }
    }

    function submitExam(isTimeUp = false) {
        stopTimer();
        const activeList = getAllActiveQuestions();
        let score = 0;
        let maxScore = 0;
        const sectionStats = {};
        const wrongQs = [];
        const details = [];

        activeList.forEach(({ sec, q }) => {
            if (!sectionStats[sec.id]) {
                sectionStats[sec.id] = { sec, score: 0, max: 0, correctCnt: 0, totalCnt: 0 };
            }
            const sh = state.shuffledMap[q.id];
            const chosen = state.answers[q.id];
            const isCorrect = isQuestionCorrect(q);

            maxScore += q.points;
            sectionStats[sec.id].max += q.points;
            sectionStats[sec.id].totalCnt += 1;

            if (isCorrect) {
                score += q.points;
                sectionStats[sec.id].score += q.points;
                sectionStats[sec.id].correctCnt += 1;
            } else {
                wrongQs.push({ sec, q });
            }

            details.push({
                sec,
                q,
                isCorrect,
                chosen,
                correctIdx: sh.ans,
                chosenText: formatChosenText(sh, chosen),
                correctText: formatCorrectText(sh)
            });
        });

        const rate = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
        const usedSec = Math.max(0, state.timeLimitSec - state.timeLeftSec);

        let rank = 'C';
        let mutter = '「76行の長編DNCLと仮説検定は慣れると一気に得点源になるナス！下のトレース表と復習リンクで1つずつ攻略しよう！」';
        if (rate >= 90) {
            rank = 'SSS';
            mutter = '「9割超えのファイナル覇者だナス！！76行の長編DNCLも仮説検定も完全撃破、もうコタツで14時間爆睡して本番へ出陣だワン！」';
            sound.playFanfare();
        } else if (rate >= 80) {
            rank = 'SS';
            mutter = '「80点オーバー！長編プログラム読解とデータ分析の総合力が全国トップレベルだワン！残りのミスだけ再特訓すれば完全無敵！」';
            sound.playFanfare();
        } else if (rate >= 70) {
            rank = 'S';
            mutter = '「7割超えの好成績だナス！SQL・待ち行列・76行DNCLの柱がしっかり立っているぞ！トレース表で仕上げよう！」';
            sound.playSuccess();
        } else if (rate >= 57) {
            rank = 'A';
            mutter = '「2026年本試験の全国平均（56.59点）を突破したワン！間違えた問題だけ再特訓すれば一気に80点台へ届くナス！」';
            sound.playSuccess();
        } else if (rate >= 45) {
            rank = 'B';
            mutter = '「あと少しで全国平均超え！長編DNCLは関数ごとの入出力をメモしながら追うと急に読みやすくなるぞ！」';
            sound.playClick();
        } else {
            sound.playHarisen();
        }

        state.lastResult = { score, maxScore, rate, rank, mutter, usedSec, isTimeUp, sectionStats, wrongQs, details };
        renderResultScreen('all');
        if (window.MockBoost) window.MockBoost.onSubmitResult(state.lastResult);
        showScreen('screen-result');
    }

    function renderResultScreen(filterMode = 'all') {
        const res = state.lastResult;
        if (!res) return;

        const rankEl = $('res-rank-badge');
        const modeEl = $('res-mode-label');
        const numEl = $('res-score-num');
        const maxEl = $('res-score-max');
        const cmpEl = $('res-compare-msg');
        const timeEl = $('res-time-msg');
        const mutEl = $('res-mutter-text');

        if (rankEl) rankEl.textContent = `RANK ${res.rank}（正答率 ${res.rate}%）`;
        if (modeEl) {
            modeEl.textContent = state.mode === 'full'
                ? '第3回 ファイナル60分フル模試'
                : (state.mode === 'drill' ? '弱点再特訓モード' : '大問別集中演習');
        }
        if (numEl) numEl.textContent = String(res.score);
        if (maxEl) maxEl.textContent = String(res.maxScore);
        if (cmpEl) {
            const diff = (res.rate - DATA.meta.nationalAvgRef).toFixed(1);
            cmpEl.textContent = res.rate >= DATA.meta.nationalAvgRef
                ? `🔥 2026年本試験 全国平均（${DATA.meta.nationalAvgRef}点）を +${diff}pt 上回っています！`
                : `📈 2026年本試験 全国平均（${DATA.meta.nationalAvgRef}点）まで あと ${Math.abs(Number(diff)).toFixed(1)}pt！`;
        }
        if (timeEl) {
            timeEl.textContent = `${res.isTimeUp ? '⏰ 時間切れ自動採点 ／ ' : ''}所要時間：${formatTime(res.usedSec)} ／ 誤答・未解答：${res.wrongQs.length}問`;
        }
        if (mutEl) mutEl.textContent = res.mutter;

        const barsEl = $('res-section-bars');
        if (barsEl) {
            barsEl.innerHTML = '';
            Object.values(res.sectionStats).forEach((st) => {
                const pct = st.max > 0 ? Math.round((st.score / st.max) * 100) : 0;
                const card = document.createElement('div');
                card.className = 'sec-bar-card';
                card.innerHTML = `
                    <div class="sec-bar-top">
                        <span>${st.sec.shortTitle}</span>
                        <span>${st.score} / ${st.max}点（${st.correctCnt}/${st.totalCnt}問）</span>
                    </div>
                    <div class="sec-bar-track"><div class="sec-bar-fill" style="width:${pct}%"></div></div>
                `;
                barsEl.appendChild(card);
            });
        }

        const retryWrongBtn = $('btn-retry-wrong');
        if (retryWrongBtn) {
            if (res.wrongQs.length > 0) {
                retryWrongBtn.style.display = 'inline-block';
                retryWrongBtn.textContent = `🔥 間違えた問題だけ再特訓（${res.wrongQs.length}問）`;
            } else {
                retryWrongBtn.style.display = 'none';
            }
        }

        const linkGrid = $('res-review-links');
        if (linkGrid) {
            linkGrid.innerHTML = '';
            const appMap = new Map();
            res.wrongQs.forEach(({ q }) => {
                if (!q.reviewApp) return;
                const key = q.reviewApp.url;
                if (!appMap.has(key)) {
                    appMap.set(key, { ...q.reviewApp, units: new Set(), labels: [] });
                }
                const entry = appMap.get(key);
                entry.units.add(q.unit);
                entry.labels.push(`【${q.label}】`);
            });

            if (appMap.size === 0) {
                linkGrid.innerHTML = `
                    <div class="review-app-card" style="border-color:#22C55E;">
                        <div class="review-app-unit">✨ 全問正解・弱点ゼロ！</div>
                        <div class="review-app-title">第3回ファイナル模試・完全パーフェクト達成！76行DNCLトレース表とスマホ直前カンペPNGを保存して本番へ！</div>
                    </div>
                `;
            } else {
                appMap.forEach((info) => {
                    const card = document.createElement('div');
                    card.className = 'review-app-card';
                    card.innerHTML = `
                        <div>
                            <div class="review-app-unit">落とした空欄：${info.labels.join(' ')} ／ ${Array.from(info.units).join('・')}</div>
                            <div class="review-app-title">${info.title}</div>
                        </div>
                        <a class="review-app-link" href="${info.url}" target="_blank" rel="noopener noreferrer">🚀 この教材アプリで復習する ↗</a>
                    `;
                    linkGrid.appendChild(card);
                });
            }
        }

        const usedGuide = Boolean(window.MockBoost && window.MockBoost.wasGuideUsed());
        const earnedBadges = [];
        if (!usedGuide && res.rate >= 80) earnedBadges.push('★');
        if (!usedGuide && res.rate === 100 && state.mode === 'full') earnedBadges.push('👑');
        LegoUI.mountPasscodeBox('passcode-slot', DATA.meta.passcode, sound, {
            badges: earnedBadges,
            badgeDefs: [
                { icon: '★', label: '正答率80%超え（自力）', earned: !usedGuide && res.rate >= 80 },
                { icon: '👑', label: '第3回ファイナル100点満点（自力）', earned: !usedGuide && res.rate === 100 && state.mode === 'full' }
            ],
            skipAutoStamp: true
        });

        renderDetailList(filterMode);
    }

    function renderDetailList(filterMode) {
        const res = state.lastResult;
        const listEl = $('res-detail-list');
        if (!res || !listEl) return;
        listEl.innerHTML = '';

        const items = filterMode === 'wrong'
            ? res.details.filter((d) => !d.isCorrect)
            : res.details;

        if (items.length === 0) {
            listEl.innerHTML = '<div class="detail-item ok"><span class="detail-judge ok">✨ 不正解の問題はありません！完全パーフェクト！</span></div>';
            return;
        }

        items.forEach((d) => {
            const div = document.createElement('div');
            div.className = 'detail-item ' + (d.isCorrect ? 'ok' : 'ng');
            div.innerHTML = `
                <div class="detail-top">
                    <div class="q-badges">
                        <span class="q-label-pill">${d.sec.shortTitle} 【${d.q.label}】</span>
                        <span class="q-pts-pill">${d.isCorrect ? d.q.points : 0} / ${d.q.points}点</span>
                        <span class="q-unit-pill">${d.q.unit}</span>
                        ${window.MockBoost ? window.MockBoost.getDetailConfidenceBadgeHtml(d) : ''}
                    </div>
                    <span class="detail-judge ${d.isCorrect ? 'ok' : 'ng'}">${d.isCorrect ? '⭕ 正解' : '❌ 不正解'}</span>
                </div>
                <div class="detail-ans-row">
                    <strong>あなたの解答：</strong>${escapeHtml(d.chosenText)}<br>
                    <strong>正解：</strong>${escapeHtml(d.correctText)}
                </div>
                <div class="detail-exp">
                    <strong>🖊️ 解説：</strong>${escapeHtml(d.q.explain)}
                </div>
            `;
            listEl.appendChild(div);
        });

        if (window.MockBoost && window.MockBoost.afterRenderDetailList) {
            window.MockBoost.afterRenderDetailList(res, filterMode);
        }
    }

    function getTraceScenarios() {
        const list = [];
        DATA.sections.forEach((s) => {
            if (Array.isArray(s.traceScenarios)) {
                s.traceScenarios.forEach((sc) => list.push({ ...sc, secId: s.id }));
            }
        });
        return list;
    }

    function openTraceModal(scenarioIdx = 0) {
        sound.playClick();
        const modal = $('modal-trace');
        if (!modal) return;
        state.traceScenarioIdx = scenarioIdx;
        state.traceStep = 0;
        renderTraceModal();
        modal.classList.add('active');
    }

    function closeTraceModal() {
        sound.playClick();
        const modal = $('modal-trace');
        if (modal) modal.classList.remove('active');
    }

    function renderTraceModal() {
        const scenarios = getTraceScenarios();
        const sc = scenarios[state.traceScenarioIdx];
        if (!sc) return;

        const tabsEl = $('trace-tabs');
        if (tabsEl) {
            tabsEl.innerHTML = '';
            scenarios.forEach((s, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'trace-tab-btn' + (idx === state.traceScenarioIdx ? ' active' : '');
                btn.textContent = s.title;
                btn.addEventListener('click', () => {
                    sound.playClick();
                    state.traceScenarioIdx = idx;
                    state.traceStep = 0;
                    renderTraceModal();
                });
                tabsEl.appendChild(btn);
            });
        }

        const descEl = $('trace-desc');
        if (descEl) descEl.textContent = sc.desc;

        const labelEl = $('trace-step-label');
        if (labelEl) labelEl.textContent = `Step ${state.traceStep + 1} / ${sc.rows.length}`;

        const tbl = $('trace-table');
        if (tbl) {
            const theadHtml = `<thead><tr>${sc.cols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>`;
            const tbodyHtml = sc.rows.map((row, rIdx) => {
                let cls = '';
                if (rIdx === state.traceStep) cls = 'tr-current';
                else if (rIdx > state.traceStep) cls = 'tr-future';
                return `<tr class="${cls}">${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`;
            }).join('');
            tbl.innerHTML = `${theadHtml}<tbody>${tbodyHtml}</tbody>`;
        }
    }

    function bindEvents() {
        const audioBtn = $('btn-audio');
        if (audioBtn) {
            audioBtn.addEventListener('click', () => {
                const activeScene = $('screen-exam') && $('screen-exam').classList.contains('active') ? 'main' : 'title';
                sound.toggleMute(audioBtn, activeScene);
            });
        }

        const scratchBtn = $('btn-scratch');
        if (scratchBtn) scratchBtn.addEventListener('click', () => scratchpad.toggle());

        const toraBtn = $('btn-tora');
        if (toraBtn) toraBtn.addEventListener('click', () => toraModal.open(0));

        const traceTopBtn = $('btn-trace-top');
        if (traceTopBtn) traceTopBtn.addEventListener('click', () => openTraceModal(0));

        const startFullBtn = $('btn-start-full');
        if (startFullBtn) {
            startFullBtn.addEventListener('click', () => {
                startExam('full', ['sec1', 'sec2', 'sec3', 'sec4'], DATA.meta.timeLimitSec);
            });
        }

        const pauseBtn = $('btn-timer-pause');
        if (pauseBtn) {
            pauseBtn.addEventListener('click', () => {
                sound.playClick();
                state.timerPaused = !state.timerPaused;
                updateTimerUI();
            });
        }

        const flagFilterBtn = $('btn-filter-flag');
        if (flagFilterBtn) {
            flagFilterBtn.addEventListener('click', () => {
                sound.playClick();
                state.onlyFlagged = !state.onlyFlagged;
                flagFilterBtn.classList.toggle('active', state.onlyFlagged);
                const sec = DATA.sections.find((s) => s.id === state.currentSecId) || DATA.sections[0];
                renderQuestionCards(sec);
            });
        }

        const submitBtn = $('btn-submit-exam');
        if (submitBtn) submitBtn.addEventListener('click', () => submitExam(false));

        const backTitleBtn = $('btn-back-title');
        if (backTitleBtn) {
            backTitleBtn.addEventListener('click', () => {
                sound.playClick();
                stopTimer();
                showScreen('screen-title');
            });
        }

        const retryWrongBtn = $('btn-retry-wrong');
        if (retryWrongBtn) {
            retryWrongBtn.addEventListener('click', () => {
                if (!state.lastResult || state.lastResult.wrongQs.length === 0) return;
                const qIds = state.lastResult.wrongQs.map((x) => x.q.id);
                const secIds = Array.from(new Set(state.lastResult.wrongQs.map((x) => x.sec.id)));
                startExam('drill', secIds, Math.max(300, qIds.length * 90), qIds);
            });
        }

        const traceResBtn = $('btn-open-trace-res');
        if (traceResBtn) traceResBtn.addEventListener('click', () => openTraceModal(0));

        const cramBtn = $('btn-open-cram');
        if (cramBtn) {
            cramBtn.addEventListener('click', () => {
                const res = state.lastResult;
                const weakList = [];
                if (res && res.wrongQs.length > 0) {
                    const seen = new Set();
                    res.wrongQs.forEach(({ q }) => {
                        if (!seen.has(q.unit)) {
                            seen.add(q.unit);
                            weakList.push({ name: q.unit, tip: q.explain.slice(0, 68) });
                        }
                    });
                }
                LegoUI.openCramCardModal({
                    unitTitle: '2027 共通テスト「情報Ⅰ」第3回 直前カンペ',
                    subtitle: '長編DNCL76行 × ファイナル実戦 弱点カルテ連動',
                    mascotSrc: './exam3_hero.jpg',
                    mascotQuote: res ? `第3回スコア ${res.score}/${res.maxScore}点（RANK ${res.rank}）！76行DNCLも仮説検定も完璧だナス！` : '長編DNCL完全攻略だナス！',
                    formulas: DATA.cramFormulas,
                    weaknesses: weakList.slice(0, 2),
                    passcode: DATA.meta.passcode,
                    rank: res ? res.rank : 'AAA',
                    soundEngine: sound
                });
            });
        }

        const retryAllBtn = $('btn-retry-all');
        if (retryAllBtn) {
            retryAllBtn.addEventListener('click', () => {
                sound.playClick();
                showScreen('screen-title');
            });
        }

        const rfWrap = $('review-filter-btns');
        if (rfWrap) {
            rfWrap.querySelectorAll('.rf-btn').forEach((btn) => {
                btn.addEventListener('click', () => {
                    sound.playClick();
                    rfWrap.querySelectorAll('.rf-btn').forEach((b) => b.classList.toggle('active', b === btn));
                    renderDetailList(btn.dataset.rf);
                });
            });
        }

        const trClose1 = $('btn-trace-close');
        const trClose2 = $('btn-trace-close2');
        const trBackdrop = $('modal-trace');
        if (trClose1) trClose1.addEventListener('click', closeTraceModal);
        if (trClose2) trClose2.addEventListener('click', closeTraceModal);
        if (trBackdrop) {
            trBackdrop.addEventListener('click', (e) => {
                if (e.target === trBackdrop) closeTraceModal();
            });
        }

        const trFirst = $('btn-tr-first');
        const trPrev = $('btn-tr-prev');
        const trNext = $('btn-tr-next');
        const trAll = $('btn-tr-all');
        if (trFirst) trFirst.addEventListener('click', () => { sound.playClick(); state.traceStep = 0; renderTraceModal(); });
        if (trPrev) trPrev.addEventListener('click', () => {
            sound.playClick();
            state.traceStep = Math.max(0, state.traceStep - 1);
            renderTraceModal();
        });
        if (trNext) trNext.addEventListener('click', () => {
            sound.playLightOn();
            const sc = getTraceScenarios()[state.traceScenarioIdx];
            if (sc) state.traceStep = Math.min(sc.rows.length - 1, state.traceStep + 1);
            renderTraceModal();
        });
        if (trAll) trAll.addEventListener('click', () => {
            sound.playSuccess();
            const sc = getTraceScenarios()[state.traceScenarioIdx];
            if (sc) state.traceStep = sc.rows.length - 1;
            renderTraceModal();
        });
    }

    renderTitleCards();
    bindEvents();
    if (window.MockBoost) {
        window.MockBoost.init({
            volId: 'vol3',
            volShort: 'Vol.3',
            heroImg: './exam3_hero.jpg',
            data: DATA,
            state,
            sound,
            startExam,
            getAllActiveQuestions,
            isQuestionAnswered,
            isQuestionCorrect,
            updateTimerUI,
            rerenderQuestions: () => {
                const s = DATA.sections.find((x) => x.id === state.currentSecId) || DATA.sections[0];
                if (s) renderQuestionCards(s);
            },
            openTrace: () => openTraceModal(0),
            openTora: (tabIdx) => toraModal.open(tabIdx || 0)
        });
    }
})();

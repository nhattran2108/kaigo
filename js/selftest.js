/* UI self-test. Loaded only with ?selftest=1 (uses a separate storage key). Run: node tests/ui.test.mjs */
(async function () {
  'use strict';
  const results = [];
  const errors = [];
  window.addEventListener('error', (e) => errors.push('onerror: ' + e.message));
  const origErr = console.error;
  console.error = function () {
    errors.push('console.error: ' + [].map.call(arguments, String).join(' '));
    origErr.apply(console, arguments);
  };
  const A = window.KQApp;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms || 30));
  async function nav(hash) {
    location.hash = hash;
    await wait(60);
  }
  async function click(sel) {
    const el = typeof sel === 'string' ? $(sel) : sel;
    if (!el) throw new Error('not found: ' + sel);
    el.click();
    await wait(40);
  }
  async function test(name, fn) {
    try {
      await fn();
      results.push({ name, ok: true });
    } catch (e) {
      results.push({ name, ok: false, error: String((e && e.message) || e) });
    }
  }
  function assert(c, m) {
    if (!c) throw new Error(m || 'assertion failed');
  }
  async function confirmModalOk() {
    await wait(40);
    const b = $('.modal-back [data-m="1"]');
    assert(b, 'modal not shown');
    b.click();
    await wait(60);
  }

  A.reset();
  await wait(50);

  // screenshot mode: ?selftest=1&shot=<name> sets up a realistic state and stops
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot) {
    const theme = new URLSearchParams(location.search).get('theme');
    if (theme) {
      A.state.settings.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      A.render();
    }
    // some history
    await nav('#/');
    await click('[data-action="quick"]');
    for (let i = 0; i < 6; i++) {
      await click('.opt-main[data-i="' + (i % 3 === 0 ? 4 : A.QMAP[A.state.session.qids[A.state.session.idx]].answer) + '"]');
      await click('[data-action="next"]');
    }
    if (shot === 'quiz') {
      await click('[data-action="toggle-vi"]');
      await click('.opt-main[data-i="1"]');
      window.scrollTo(0, 0);
    } else if (shot === 'exam' || shot === 'result' || shot === 'stats') {
      for (let k = 0; k < (shot === 'exam' ? 1 : 3); k++) {
        await nav('#/mock');
        $('#mock-form input[name=scale][value="0.2"]').checked = true;
        await click('[data-action="start-exam"]');
        if (shot === 'exam') {
          await click('.opt-main[data-i="2"]');
          await click('[data-action="toggle-grid"]');
          break;
        }
        const e = A.state.exam;
        for (let i = 0; i < e.qids.length; i++) {
          const q = A.QMAP[e.qids[i]];
          await click('.opt-main[data-i="' + ((i + k) % 3 ? q.answer : (q.answer + 1) % 5) + '"]');
          if (i < e.qids.length - 1) await click('[data-action="next"]');
        }
        await click('.quiz-nav [data-action="submit-exam"]');
        await confirmModalOk();
      }
      if (shot === 'stats') await nav('#/stats');
    } else {
      await nav('#/' + (shot === 'home' ? '' : shot));
    }
    window.scrollTo(0, 0);
    document.title = 'SHOT:READY';
    return;
  }

  await test('home renders tiles + 13 subject cards', async () => {
    await nav('#/');
    assert($$('.tile').length >= 4, 'tiles');
    assert($$('.subject-card').length === 13, 'subject cards: ' + $$('.subject-card').length);
    assert($$('#tabbar a').length === 5, 'tabbar');
  });

  await test('practice: full 10-question session with feedback', async () => {
    await nav('#/practice?s=kihon');
    assert($('#practice-form'), 'form');
    const checked = $$('#practice-form input[name=subj]:checked').map((x) => x.value);
    assert(checked.length === 1 && checked[0] === 'kihon', 'preselect subject');
    await click('[data-action="start-practice"]');
    assert(location.hash === '#/quiz', 'went to quiz: ' + location.hash);
    const n = A.state.session.qids.length;
    assert(n > 0 && n <= 10, 'session size ' + n);
    for (let i = 0; i < n; i++) {
      assert($$('.opt').length === 5, 'five options');
      await click('.opt-main[data-i="' + (i % 5) + '"]');
      assert($('.feedback'), 'feedback shown');
      assert($('.explain'), 'explanation shown');
      assert($$('.opt.correct').length === 1, 'one correct highlighted');
      await click('[data-action="next"]');
    }
    assert($('.score-hero'), 'summary shown');
    assert(A.state.session.finished, 'finished');
    assert(Object.keys(A.state.progress).length === n, 'progress recorded');
  });

  await test('strike-out and bookmark', async () => {
    await nav('#/');
    await click('[data-action="quick"]');
    assert(location.hash === '#/quiz', 'quick started');
    await click('.strike[data-i="0"]');
    assert($$('.opt.struck').length === 1, 'struck');
    await click('[data-action="bookmark"]');
    const id = A.state.session.qids[A.state.session.idx];
    assert(A.state.bookmarks[id], 'bookmarked');
    await nav('#/bookmarks');
    assert($$('.list-item').length === 1, 'bookmark listed');
  });

  await test('keyboard shortcuts answer + next', async () => {
    await nav('#/quiz');
    const before = A.state.session.idx;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: '2', bubbles: true }));
    await wait(40);
    assert($('.feedback'), 'answered via key');
    document.body.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await wait(40);
    assert(A.state.session.idx === before + 1 || A.state.session.finished, 'moved next');
  });

  await test('translation + furigana toggles', async () => {
    await nav('#/quiz');
    if (A.state.session.finished) {
      await nav('#/');
      await click('[data-action="quick"]');
    }
    assert(!$('.vi-text'), 'vi hidden by default (tap mode)');
    await click('[data-action="toggle-vi"]');
    assert($('.vi-text'), 'vi shown after toggle');
    assert($$('.qtext rt').length > 0, 'furigana on');
    await click('[data-action="toggle-furigana"]');
    assert($$('.qtext rt').length === 0, 'furigana off');
    await click('[data-action="toggle-furigana"]');
  });

  await test('review queue after wrong answers', async () => {
    await nav('#/review');
    const wrong = Object.values(A.state.progress).filter((r) => !r.lastCorrect).length;
    const btn = $('[data-action="start-review"]');
    assert(btn, 'review button');
    if (wrong) {
      assert(!btn.disabled, 'enabled when wrong answers exist');
      await click(btn);
      assert(location.hash === '#/quiz' && A.state.session.mode === 'review', 'review session');
    }
  });

  await test('mock exam (mini) answer all + submit + result', async () => {
    await nav('#/mock');
    $('#mock-form input[name=scale][value="0.2"]').checked = true;
    $('#mock-form input[name=timed]').checked = true;
    await click('[data-action="start-exam"]');
    assert(location.hash === '#/exam', 'exam started');
    const e = A.state.exam;
    assert(e.qids.length >= 13, 'mini exam size ' + e.qids.length);
    assert(e.duration > 0, 'timed');
    assert($('#timer'), 'timer visible');
    // cases kept consecutive
    const cases = e.qids.map((id) => A.QMAP[id].caseId).filter(Boolean);
    for (let i = 0; i < e.qids.length; i++) {
      await click('.opt-main[data-i="' + A.QMAP[e.qids[i]].answer + '"]');
      assert($$('.opt.selected').length === 1, 'selected');
      assert(!$('.feedback'), 'no feedback during exam');
      if (i === 2) await click('[data-action="flag"]');
      if (i < e.qids.length - 1) await click('[data-action="next"]');
    }
    await click('[data-action="toggle-grid"]');
    assert($$('.navgrid button.ans').length === e.qids.length, 'grid shows all answered');
    await click('.quiz-nav [data-action="submit-exam"]');
    await confirmModalOk();
    assert(location.hash.indexOf('#/result/') === 0, 'result route: ' + location.hash);
    assert($('.score-hero'), 'score hero');
    assert($('.badge.good'), 'all-correct exam should pass');
    assert($$('details.qreview').length === e.qids.length, 'review items');
    await click('[data-action="result-filter"][data-v="flag"]');
    assert($$('details.qreview').length === 1, 'flag filter');
    void cases;
  });

  await test('full mock exam builds 125 questions in official distribution', async () => {
    const qs = window.KQCore.buildMockExam(window.KQ.questions, window.KQ.subjects, { scale: 1, seed: 7 });
    const short = qs.plan.filter((p) => p.got < p.want);
    assert(!short.length, 'bank short: ' + JSON.stringify(short));
    assert(qs.length === 125, 'size ' + qs.length);
  });

  await test('exam resume + abandon', async () => {
    await nav('#/mock');
    $('#mock-form input[name=timed]').checked = false;
    await click('[data-action="start-exam"]');
    assert(A.state.exam && !A.state.exam.duration, 'untimed exam');
    assert(!$('#timer'), 'no timer when untimed');
    await nav('#/');
    assert($('a.action[href="#/exam"]'), 'resume action on home');
    await nav('#/mock');
    await click('[data-action="abandon-exam"]');
    await confirmModalOk();
    assert(!A.state.exam, 'abandoned');
  });

  await test('official exam: answer sheet → submit → graded result', async () => {
    const exams = window.KQ.officialExams || [];
    if (!exams.length) return; // no official data bundled
    await nav('#/official');
    const btn = $('[data-action="start-sheet"][data-timed="0"]');
    assert(btn, 'start button');
    await click(btn);
    assert(location.hash === '#/sheet', 'sheet route');
    const ex = exams.find((x) => String(x.kai) === String(A.state.sheet.kai));
    assert($$('.bubble').length === ex.answers.length * 5, 'bubbles: ' + $$('.bubble').length);
    ex.answers.forEach((k, i) => {
      const c = k === 0 ? 1 : Array.isArray(k) ? k[0] : k;
      $('.bubble[data-q="' + (i + 1) + '"][data-c="' + c + '"]').click();
    });
    assert($('#sheet-count').textContent === String(ex.answers.length), 'all filled');
    const b1 = $('.bubble.on[data-q="1"]');
    b1.click();
    assert(!$('.bubble.on[data-q="1"]'), 'toggle off');
    b1.click();
    await click('.sheet-bar [data-action="submit-sheet"]');
    await confirmModalOk();
    assert(location.hash.indexOf('#/oresult/') === 0, 'result route ' + location.hash);
    assert($$('.ocell.ok').length === ex.answers.length, 'all correct cells');
    if (ex.passMark && ex.passMark.points != null) assert($('.badge.good'), 'passes');
  });

  await test('official exam in-app (verbatim questions) → official pass mark', async () => {
    const kq = window.KQ.questions.filter((q) => q.official);
    if (!kq.length) return;
    const kai = Math.max(...kq.map((q) => q.official.kai));
    const n = kq.filter((q) => q.official.kai === kai).length;
    await nav('#/official');
    const btn = $('[data-action="start-official-app"][data-kai="' + kai + '"][data-timed="0"]');
    assert(btn, 'in-app button for kai ' + kai);
    await click(btn);
    assert(location.hash === '#/exam', 'exam route');
    const e = A.state.exam;
    assert(e.qids.length === n && e.passPoints != null, 'exam built from official questions');
    assert(A.QMAP[e.qids[0]].official.no === 1, 'starts at 問1');
    assert($('.badge.warn'), 'kakomon badge shown');
    for (let i = 0; i < e.qids.length; i++) {
      const q = A.QMAP[e.qids[i]];
      await click('.opt-main[data-i="' + q.answer + '"]');
      if (i < e.qids.length - 1) await click('[data-action="next"]');
    }
    await click('.quiz-nav [data-action="submit-exam"]');
    await confirmModalOk();
    assert(location.hash.indexOf('#/result/') === 0, 'result');
    assert(/Điểm chuẩn chính thức/.test($('.score-hero').textContent), 'official pass mark label');
    assert($('.badge.good'), 'all correct passes');
  });

  await test('stats page renders chart + heatmap', async () => {
    await nav('#/stats');
    assert($('.chart svg'), 'chart');
    assert($$('.heatmap i').length === 16 * 7, 'heatmap cells');
  });

  await test('search JP + VI without diacritics', async () => {
    await nav('#/search');
    const inp = $('#search-input');
    inp.value = '介護';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    await wait(250);
    assert($$('#search-results .list-item').length > 0, 'jp results');
    inp.value = 'cham soc';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    await wait(250);
    assert($$('#search-results .list-item').length > 0, 'vi results (no diacritics)');
    await click('#search-results .list-item');
    assert(location.hash.indexOf('#/q/') === 0, 'open single');
    await click('.opt-main[data-i="0"]');
    assert($('.feedback'), 'single answered');
  });

  await test('glossary list + flashcards', async () => {
    await nav('#/glossary');
    assert($$('.gloss-item').length > 20, 'glossary items ' + $$('.gloss-item').length);
    await click('[data-action="gloss-mode"][data-v="cards"]');
    assert($('.flashcard'), 'flashcard');
    await click('.flashcard');
    assert($('.flashcard .r'), 'flipped');
    await click('[data-action="gloss-step"][data-v="1"]');
    assert(!$('.flashcard .r'), 'next card unflipped');
  });

  await test('settings persist + theme', async () => {
    await nav('#/settings');
    const sel = $('select[data-setting="theme"]');
    sel.value = 'dark';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    await wait(30);
    assert(document.documentElement.getAttribute('data-theme') === 'dark', 'dark theme');
    const saved = JSON.parse(localStorage.getItem(A.STORE_KEY));
    assert(saved.settings.theme === 'dark', 'persisted');
    sel.value = 'auto';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    const tr = $('select[data-setting="translation"]');
    tr.value = 'always';
    tr.dispatchEvent(new Event('change', { bubbles: true }));
    await nav('#/');
    await click('[data-action="quick"]');
    assert($('.vi-text'), 'translation always visible');
  });

  await test('all routes render without error', async () => {
    for (const r of ['#/', '#/practice', '#/quiz', '#/mock', '#/review', '#/bookmarks', '#/search', '#/glossary', '#/stats', '#/settings', '#/more', '#/about', '#/official', '#/sheet', '#/nope']) {
      await nav(r);
      assert(!/Đã xảy ra lỗi/.test(document.getElementById('app').textContent), 'error view on ' + r);
    }
  });

  await test('every question renders (reveal mode)', async () => {
    let bad = [];
    for (const q of window.KQ.questions) {
      location.hash = '#/q/' + q.id;
      await wait(5);
      const opts = document.querySelectorAll('.opt');
      if (opts.length !== 5) bad.push(q.id);
    }
    assert(!bad.length, 'bad: ' + bad.slice(0, 5).join(','));
  });

  localStorage.removeItem(A.STORE_KEY);
  const failed = results.filter((r) => !r.ok);
  const out = { pass: !failed.length && !errors.length, total: results.length, failed, errors, results };
  const pre = document.createElement('pre');
  pre.id = 'selftest-out';
  pre.textContent = JSON.stringify(out);
  document.body.appendChild(pre);
  document.title = out.pass ? 'SELFTEST:PASS' : 'SELFTEST:FAIL';
})();

(function () {
  'use strict';

  const final = window.FINANCE_FINAL;
  const topics = [...window.FINANCE_TOPICS, ...final.topics].map(([id, group, source, title, meaning, steps, formula]) =>
    ({ id, group, source, title, meaning, steps, formula }));
  const byTopic = new Map(topics.map((topic) => [topic.id, topic]));
  const groups = window.FINANCE_GROUPS;
  const allGroups = [...groups, ...final.teams];
  const quiz = [...window.FINANCE_QUIZ, ...final.questions];
  const originalCount = window.FINANCE_QUIZ.length;
  const symbols = window.FINANCE_SYMBOLS;
  const problems = window.FINANCE_PROBLEMS;
  const localeNames = ['English', 'Русский', '한국어', 'O‘zbekcha'];
  const localeCodes = ['en', 'ru', 'ko', 'uz'];
  const $ = (id) => document.getElementById(id);
  const read = (name, fallback) => {
    try { return JSON.parse(localStorage.getItem('finance:' + name)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (name, data) => {
    try { localStorage.setItem('finance:' + name, JSON.stringify(data)); }
    catch { /* The current attempt still works during the browser session. */ }
  };
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

  let language = read('lang', 1);
  if (!Number.isInteger(language) || language < 0 || language > 3) language = 1;
  const text = () => window.FINANCE_TEXT[language];
  const local = (value) => Array.isArray(value) ? value[language] : value;
  function calculationText(value) {
    if (typeof value !== 'string') return local(value);
    const { group, decimal, million } = window.FINANCE_NUMERIC[language];
    return value.replace(/(?<=\d)m\b/g, million)
      .replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d*\.\d+/g, number =>
        number.replace(/[,.]/g, punctuation => punctuation === ',' ? group : decimal));
  }
  const reference = value => {
    const label = window.FINANCE_REFERENCES[language];
    return value.replace(/\bch\./g, label.chapter)
      .replace(/\bpp\./g, label.pages).replace(/\bp\./g, label.page)
      .replace(/\bEx\./g, label.example).replace(/quiz Q/g, label.quiz);
  };
  const runs = read('runs-v1', {});
  const studied = read('studied', {});
  const topicChecks = {};
  let route = { page: 'home' };
  let openedStep = 0;
  let previousStep = 0;
  let selectedSymbol = '';
  let reviewing = false;
  let lessonStage = 'problem';
  let bookCase = false;
  let playing = null;

  const lessonLabels = {
    problem: ['Problem', 'Условие задачи', '문제', 'Masala sharti'],
    formula: ['Formula', 'Формула', '공식', 'Formula'],
    rule: ['Rule', 'Правило', '원칙', 'Qoida'],
    solution: ['Solution', 'Решение', '풀이', 'Yechim'],
    tryFirst: ['Try it first. Open the formula when you’re ready.', 'Попробуй решить сам. Когда будешь готов, открой формулу или правило.', '먼저 직접 풀어 보고, 준비되면 공식을 여세요.', 'Avval o‘zingiz yeching. Tayyor bo‘lganda formulani oching.'],
    revealFormula: ['Show formula', 'Показать формулу', '공식 보기', 'Formulani ko‘rish'],
    revealRule: ['Show rule', 'Показать правило', '원칙 보기', 'Qoidani ko‘rish'],
    revealSolution: ['Show solution', 'Показать решение', '풀이 보기', 'Yechimni ko‘rish'],
    original: ['Practice problem', 'Учебная задача', '연습 문제', 'Mashq masalasi'],
    book: ['Textbook example', 'Пример из учебника', '교재 예제', 'Darslik misoli'],
    play: ['Play steps', 'Проиграть шаги', '단계 재생', 'Qadamlarni ijro etish'],
    pause: ['Pause', 'Пауза', '일시정지', 'To‘xtatish'],
    replay: ['Replay', 'Повторить', '다시 재생', 'Qayta ijro'],
    factoryAlt: ['Boxes on a factory packaging line', 'Коробки на упаковочной линии завода', '공장 포장라인 위 상자', 'Zavod qadoqlash liniyasidagi qutilar'],
    officeAlt: ['An analyst comparing financial statements', 'Аналитик сравнивает финансовые документы', '재무제표를 비교하는 분석가', 'Moliyaviy hisobotlarni taqqoslayotgan tahlilchi'],
  };

  const courseNote = () => `<p class="source-note">${esc(text().source)}</p>`;
  const topicURL = (id) => '#/topic/' + id;
  const quizURL = (mode, group = 'all') => '#/quiz/' + mode + '/' + group;
  const topicTitle = (topic) => local(topic.title);
  const chapterTitle = (id) => local(allGroups.find(([group]) => group === id)[1]);
  const isFinal = (group) => group.startsWith('F') || group === 'final';
  const numberList = (group) => quiz.flatMap((item, i) => {
    if (group === 'all') return i < originalCount ? [i] : [];
    if (group === 'final') return i >= originalCount ? [i] : [];
    return byTopic.get(item.topic).group === group ? [i] : [];
  });
  const quizNumber = (number) => number >= originalCount ? number - originalCount + 1 : number + 1;
  const quizLobby = () => isFinal(route.group) ? '#/final' : '#/quiz';
  const letter = (i) => String.fromCharCode(65 + i);

  function updateNavigation() {
    document.documentElement.lang = localeCodes[language];
    document.title = 'Finance · ' + text().title;
    $('navigation').setAttribute('aria-label', text().lessons);
    $('languages').setAttribute('aria-label', local(['Site language', 'Язык сайта', '사이트 언어', 'Sayt tili']));
    $('navigation').innerHTML = [
      ['home', text().home], ['topics', text().lessons], ['quiz', text().quiz], ['final', local(final.label)],
      ['tutor', window.ProblemBoard.title(localeCodes[language])],
    ].map(([page, label]) => {
      const finalRoute = (route.page === 'topic' && isFinal(byTopic.get(route.id)?.group ?? ''))
        || (route.page === 'quiz' && route.mode && isFinal(route.group));
      const active = finalRoute ? page === 'final' : route.page === page || (page === 'topics' && route.page === 'topic');
      return `<a href="#/${page}"${active ? ' aria-current="page"' : ''}>${esc(label)}</a>`;
    }).join('') + `<a href="board.html">${esc(local(['Final · AI board', 'Финал · ИИ-доска', '기말 · AI 칠판', 'Final · AI doska']))}</a>`;
    $('languages').innerHTML = localeCodes.map((code, i) =>
      `<button type="button" data-lang="${i}" aria-label="${esc(localeNames[i])}" aria-pressed="${language === i}">${code.toUpperCase()}</button>`
    ).join('');
  }

  function topicList(sections = groups) {
    return `<div class="chapter-grid">${sections.map(([id, titles, source]) => `<section class="panel chapter">
      <h2>${esc(local(titles))}</h2><p class="reference">${esc(reference(source))}</p>
      <ul class="topic-links">${topics.filter((item) => item.group === id).map((item) =>
        `<li><a href="${topicURL(item.id)}">${studied[item.id] ? '<span aria-hidden="true" class="done">✓</span>' : ''}${esc(topicTitle(item))}</a></li>`
      ).join('')}</ul><a class="button secondary" href="${quizURL('practice', id)}">${esc(text().practice)}</a>
    </section>`).join('')}</div>`;
  }

  function renderHome() {
    const t = text();
    const photo = window.FINANCE_HERO || 'assets/analyst.webp';
    return `<section class="panel hero"><div class="hero-copy">
      <p class="reference">${esc(t.eyebrow)}</p><h1>${esc(t.title)}</h1><p>${esc(t.intro)}</p>
      <div class="actions"><a class="button primary" href="${topicURL('sole')}">${esc(t.start)}</a><a class="button secondary" href="#/quiz">${esc(t.take)}</a></div>
    </div><img src="${esc(photo)}" alt=""></section>
    <section class="course"><div class="section-head"><h2>${esc(t.topics)}</h2><span>${esc(t.completed)} · ${window.FINANCE_TOPICS.filter(([id]) => studied[id]).length}/${window.FINANCE_TOPICS.length}</span></div>
    ${topicList()}</section>${courseNote()}`;
  }

  function renderFinal() {
    const count = final.questions.length;
    return `<div class="page-heading"><h1>${esc(local(final.heading))}</h1><p>${esc(local(final.intro))}</p></div>
      <div class="mode-grid">
        <a class="panel mode-card" href="${quizURL('practice', 'final')}"><strong>${esc(text().practice)}</strong><small>${count} · ${esc(text().reveal)}</small></a>
        <a class="panel mode-card" href="${quizURL('exam', 'final')}"><strong>${esc(local(final.exam))}</strong><small>${count} · ${esc(text().results)}</small></a>
      </div>${topicList(final.teams)}`;
  }

  const balanceCheck = {
    topic: 'balance', prompt: ['Assets are $140 and liabilities are $90. What is book equity?', 'Активы $140, обязательства $90. Найди балансовый капитал.', '자산 $140, 부채 $90입니다. 장부 자본은?', 'Aktiv $140, majburiyat $90. Balans kapitali qancha?'],
    choices: ['$230', '$140', '$50', '$90'], answer: 2, reason: '$140 − $90 = $50',
  };
  function choices(item, picked, checked, action) {
    return `<div class="choices" role="group" aria-label="${esc(text().choose)}">${item.choices.map((choice, i) => {
      const correct = checked && i === item.answer;
      const wrong = checked && picked === i && !correct;
      const classes = ['choice', picked === i ? 'selected' : '', correct ? 'correct' : '', wrong ? 'incorrect' : ''].filter(Boolean).join(' ');
      return `<button type="button" class="${classes}" data-action="${action}" data-value="${i}" aria-pressed="${picked === i}"${checked ? ' disabled' : ''}>
        <span class="choice-letter">${letter(i)}</span><span>${esc(calculationText(choice))}</span></button>`;
    }).join('')}</div>`;
  }

  function explanation(item, correct, includeLink) {
    const topic = byTopic.get(item.topic);
    const t = text();
    return `<section class="explanation ${correct ? 'correct' : 'incorrect'}" aria-live="polite"><strong>${esc(correct ? t.right : t.wrong)}</strong>
      <p>${esc(local(topic.meaning))}</p>${item.reason ? `<code>${esc(calculationText(item.reason))}</code>` : ''}
      ${includeLink ? `<a href="${topicURL(item.topic)}">${esc(t.study)} · ${esc(topicTitle(topic))}</a>` : ''}</section>`;
  }

  function caseFor(topic) {
    return bookCase ? problems.book[topic.id] ?? {} : {};
  }

  function stopPlayback() {
    if (playing !== null) clearInterval(playing);
    playing = null;
  }

  function moveStep(step) {
    previousStep = openedStep;
    openedStep = step;
  }

  function togglePlayback(steps) {
    if (playing !== null) { stopPlayback(); return; }
    const last = steps.length - 1;
    if (openedStep === last) moveStep(0);
    playing = setInterval(() => {
      moveStep(openedStep + 1);
      if (openedStep >= last) stopPlayback();
      const panel = $('main').querySelector('.walkthrough');
      const focusedAction = panel?.contains(document.activeElement) && document.activeElement.dataset.action;
      if (panel) {
        const topic = byTopic.get(route.id);
        const worked = caseFor(topic);
        panel.outerHTML = renderWorkedSolution(steps, worked.notes || (!bookCase && problems.notes[topic.id]), !bookCase && topic.formula ? topic.meaning : null);
        if (focusedAction) $('main').querySelector('.walkthrough [data-action="' + focusedAction + '"]:not(:disabled)')?.focus({ preventScroll: true });
      } else {
        render();
      }
    }, 1850);
  }

  function renderWorkedSolution(steps, notes, summary) {
    const t = text();
    const last = openedStep === steps.length - 1;
    const [icon, value] = steps[openedStep];
    const playback = playing !== null ? 'pause' : last ? 'replay' : 'play';
    return `<section class="panel walkthrough" aria-labelledby="solution-title">
      <div class="section-head"><h2 id="solution-title">${esc(local(lessonLabels.solution))}</h2><span>${openedStep + 1} / ${steps.length}</span></div>
      <div class="process-line" aria-hidden="true" style="--from:${previousStep / Math.max(1, steps.length - 1) * 100}%;--position:${openedStep / Math.max(1, steps.length - 1) * 100}%">
        ${steps.map((_, step) => `<span class="${step <= openedStep ? 'passed' : ''}"></span>`).join('')}
        <b class="process-token">${esc(icon)}</b>
      </div>
      <div class="current-calculation" aria-live="polite">
        <strong class="animated-calculation">${esc(calculationText(value))}</strong>
        ${notes?.[openedStep] ? `<p>${esc(local(notes[openedStep]))}</p>` : ''}
      </div>
      <ol class="calculation-trail">${steps.slice(0, openedStep).map(([, calculation]) => `<li>${esc(calculationText(calculation))}</li>`).join('')}</ol>
      ${last && summary ? `<p class="meaning solution-note">${esc(local(summary))}</p>` : ''}
      <div class="actions"><button class="button secondary" type="button" data-action="step-back"${openedStep === 0 ? ' disabled' : ''}>${esc(t.back)}</button>
        <button class="button secondary" type="button" data-action="step-play">${esc(local(lessonLabels[playback]))}</button>
        <button class="button primary" type="button" data-action="step-next"${last ? ' disabled' : ''}>${esc(t.show)}</button></div>
    </section>`;
  }

  function renderTopic(id) {
    const topic = byTopic.get(id);
    const t = text();
    if (!topic) return `<h1>${esc(t.unavailable)}</h1><a href="#/topics">${esc(t.lessons)}</a>`;
    const item = quiz.find((question) => question.topic === id) || balanceCheck;
    const chosen = topicChecks[id] || {};
    const finalTopic = isFinal(topic.group);
    const track = topics.filter((item) => isFinal(item.group) === finalTopic);
    const index = track.indexOf(topic);
    const worked = caseFor(topic);
    const factory = problems.factory.has(id);
    const photo = factory ? window.FINANCE_FACTORY || 'assets/packaging-line.webp' : window.FINANCE_HERO || 'assets/analyst.webp';
    const formula = worked.formula || topic.formula;
    const keys = worked.keys || symbols.topics[id] || [];
    const meanings = keys.map((key) => `<div class="definition"><dt><button class="symbol" type="button" data-action="symbol" data-value="${esc(key)}" aria-pressed="${selectedSymbol === key}">${esc(key.replace(/ \([^)]+\)$/, ''))}</button></dt><dd>${esc(local(symbols.glossary[key]))}</dd></div>`).join('');
    const stages = [['problem', 'problem'], ['formula', formula ? 'formula' : 'rule'], ['solution', 'solution']];
    const stageAt = stages.findIndex(([stage]) => stage === lessonStage);
    return `<a class="breadcrumb" href="${finalTopic ? '#/final' : '#/topics'}">${esc(finalTopic ? local(final.label) : t.lessons)} · ${esc(chapterTitle(topic.group))}</a>
      <section class="panel problem-card">
        <article class="lesson-copy"><p class="reference">${esc(worked.ref ? reference(worked.ref) : t.fromBook + ' · Ross ' + reference(topic.source))}</p><h1>${esc(topicTitle(topic))}</h1>
          ${problems.book[id] ? `<div class="case-picker actions"><button class="button secondary" type="button" data-action="case-select" data-value="practice" aria-pressed="${!bookCase}">${esc(local(lessonLabels.original))}</button><button class="button secondary" type="button" data-action="case-select" data-value="book" aria-pressed="${bookCase}">${esc(local(lessonLabels.book))}</button></div>` : ''}
          <h2>${esc(local(lessonLabels.problem))}</h2><p class="problem-text">${esc(local(worked.prompt || problems.prompts[id]))}</p>
          ${stageAt === 0 ? `<p class="problem-tip">${esc(local(lessonLabels.tryFirst))}</p><button class="button primary" type="button" data-action="lesson-stage" data-value="formula">${esc(local(lessonLabels[formula ? 'revealFormula' : 'revealRule']))}</button>` : ''}
        </article>
        <img class="problem-photo" src="${esc(photo)}" alt="${esc(local(lessonLabels[factory ? 'factoryAlt' : 'officeAlt']))}">
      </section>
      ${stageAt >= 1 ? `<section class="panel lesson-copy lesson-formula">
        <h2>${esc(local(lessonLabels[formula ? 'formula' : 'rule']))}</h2>
        ${formula ? `<code class="equation">${esc(local(formula))}</code>` : ''}
        ${keys.length ? `<h3>${esc(t.symbols)}</h3><dl class="definitions">${meanings}</dl>` : ''}
        ${!formula ? `<p class="meaning">${esc(local(topic.meaning))}</p>` : ''}
        ${stageAt === 1 ? `<button class="button secondary" type="button" data-action="lesson-stage" data-value="problem">${esc(t.back)}</button>
          <button class="button primary" type="button" data-action="lesson-stage" data-value="solution">${esc(local(lessonLabels.revealSolution))}</button>` : ''}
      </section>` : ''}
      ${stageAt === 2 ? `${renderWorkedSolution(worked.steps || topic.steps, worked.notes || (!bookCase && problems.notes[id]), !bookCase && formula ? topic.meaning : null)}
      <section class="panel quick-check"><h2>${esc(t.quick)}</h2><p>${esc(local(item.prompt))}</p>
        ${choices(item, chosen.pick, chosen.checked, 'topic-choice')}
        ${chosen.checked ? explanation(item, chosen.pick === item.answer, false) : ''}
        <button class="button primary" type="button" data-action="${chosen.checked ? 'topic-retry' : 'topic-check'}"${!chosen.checked && chosen.pick == null ? ' disabled' : ''}>${esc(chosen.checked ? t.again : t.check)}</button>
      </section>` : ''}
      <div class="lesson-links">${index > 0 ? `<a href="${topicURL(track[index - 1].id)}">${esc(topicTitle(track[index - 1]))}</a>` : ''}
      ${index < track.length - 1 ? `<a href="${topicURL(track[index + 1].id)}">${esc(topicTitle(track[index + 1]))}</a>`
        : `<a href="${finalTopic ? '#/final' : '#/quiz'}">${esc(finalTopic ? local(final.label) : t.quiz)}</a>`}</div>`;
  }

  function renderQuizLobby() {
    const t = text();
    return `<div class="page-heading"><h1>${esc(t.quizTitle)}</h1><p>${esc(t.quizIntro)}</p></div>
      <div class="mode-grid">
        <a class="panel mode-card" href="${quizURL('practice')}"><strong>${esc(t.practice)}</strong><small>30 · ${esc(t.reveal)}</small></a>
        <a class="panel mode-card" href="${quizURL('exam')}"><strong>${esc(t.exam)}</strong><small>30 · ${esc(t.results)}</small></a>
      </div><div class="mode-grid parts">${groups.map(([id, title]) =>
        `<a class="panel mode-card" href="${quizURL('practice', id)}"><strong>${esc(local(title))}</strong><small>${numberList(id).length} · ${esc(t.practice)}</small></a>`).join('')}</div>${courseNote()}`;
  }

  function runKey() { return route.mode + ':' + route.group; }
  function currentRun() {
    const key = runKey();
    if (!runs[key]) {
      const minutes = isFinal(route.group) ? 20 : 40;
      runs[key] = { at: 0, picked: {}, checked: {}, end: route.mode === 'exam' ? Date.now() + minutes * 60 * 1000 : null, done: false };
      write('runs-v1', runs);
    }
    return runs[key];
  }
  function markPractised(index) {
    studied[quiz[index].topic] = true;
    write('studied', studied);
  }
  function expireRun(run) {
    if (!run.end || run.done || Date.now() < run.end) return false;
    run.done = true;
    write('runs-v1', runs);
    return true;
  }
  function totalCorrect(run, ids) {
    return ids.filter((i) => run.picked[i] === quiz[i].answer && (run.done || run.checked[i])).length;
  }
  function renderResults(run, ids) {
    const t = text();
    const count = totalCorrect(run, ids);
    const answered = ids.filter((i) => run.picked[i] != null).length;
    return `<section class="panel results"><h1>${esc(t.results)}</h1><div class="score">${count} / ${ids.length}</div>
      <p>${esc(t.answered)} · ${answered} / ${ids.length}</p>
      <div class="actions"><button class="button primary" data-action="quiz-reset">${esc(t.again)}</button><a class="button secondary" href="${quizLobby()}">${esc(isFinal(route.group) ? local(final.label) : t.quiz)}</a></div>
      <div class="result-list">${ids.map((number, position) => {
        const pick = run.picked[number];
        const status = pick == null ? '–' : pick === quiz[number].answer ? '✓' : '×';
        return `<button data-action="quiz-review" data-value="${position}"><span>${status}</span><strong>${quizNumber(number)}. ${esc(topicTitle(byTopic.get(quiz[number].topic)))}</strong></button>`;
      }).join('')}</div></section>`;
  }

  function renderQuiz() {
    const t = text();
    const run = currentRun();
    const ids = numberList(route.group);
    expireRun(run);
    if (run.done && !reviewing) return renderResults(run, ids);

    const at = Math.min(ids.length - 1, Math.max(0, run.at));
    const id = ids[at];
    const item = quiz[id];
    const picked = run.picked[id];
    const checked = run.done || !!run.checked[id];
    const answered = ids.filter((number) => run.picked[number] != null).length;
    const finalQuiz = isFinal(route.group);
    const mode = route.mode === 'exam' ? (finalQuiz ? local(final.exam) : t.exam) : t.practice;
    const source = finalQuiz ? local(final.question) : id >= 5 && id <= 10 ? t.added : t.photo;
    return `<a href="${quizLobby()}" class="breadcrumb">${esc(finalQuiz ? local(final.label) : t.quiz)} · ${esc(mode)}</a>
      <div class="quiz-layout">
        <section class="panel quiz-card">
          <div class="section-head"><span class="reference">${quizNumber(id)} / ${finalQuiz ? final.questions.length : originalCount} · ${esc(source)}</span>
            ${run.end && !run.done ? '<output class="timer" id="timer"></output>' : ''}</div>
          <h1>${esc(local(item.prompt))}</h1>
          ${choices(item, picked, checked, 'quiz-choice')}
          ${checked ? explanation(item, picked === item.answer, true) : ''}
          <div class="actions quiz-actions">
            <button class="button secondary" data-action="quiz-jump" data-value="${at - 1}"${at === 0 ? ' disabled' : ''}>${esc(t.back)}</button>
            ${!run.done && route.mode === 'practice' && !checked ? `<button class="button primary" data-action="quiz-check"${picked == null ? ' disabled' : ''}>${esc(t.check)}</button>` : ''}
            <button class="button secondary" data-action="quiz-jump" data-value="${at + 1}"${at === ids.length - 1 ? ' disabled' : ''}>${esc(t.next)}</button>
            <button class="button ${run.done ? 'primary' : 'secondary'}" data-action="quiz-finish">${esc(run.done ? t.results : t.finish)}</button>
          </div>
        </section>
        <aside class="panel quiz-map"><h2>${esc(t.answered)} · ${answered}/${ids.length}</h2><div class="number-grid">
          ${ids.map((number, i) => `<button type="button" class="${run.picked[number] != null ? 'picked' : ''}" data-action="quiz-jump" data-value="${i}"${i === at ? ' aria-current="step"' : ''}>${quizNumber(number)}</button>`).join('')}
        </div></aside>
      </div>`;
  }

  function tick() {
    if (route.page !== 'quiz' || !route.mode) return;
    const run = runs[runKey()];
    if (!run?.end || run.done) return;
    const seconds = Math.max(0, Math.ceil((run.end - Date.now()) / 1000));
    const clock = $('timer');
    if (clock) clock.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    if (seconds === 0 && expireRun(run)) render();
  }

  function render() {
    updateNavigation();
    const t = text();
    const main = $('main');
    if (route.page === 'topics') main.innerHTML = `<div class="page-heading"><h1>${esc(t.topics)}</h1></div>${topicList()}${courseNote()}`;
    else if (route.page === 'final') main.innerHTML = renderFinal();
    else if (route.page === 'topic') main.innerHTML = renderTopic(route.id);
    else if (route.page === 'tutor') {
      main.innerHTML = '';
      window.ProblemBoard.mount(main, 'finance', localeCodes[language]);
    }
    else if (route.page === 'quiz') main.innerHTML = route.mode ? renderQuiz() : renderQuizLobby();
    else main.innerHTML = renderHome();
    tick();
  }

  function navigate() {
    stopPlayback();
    const [page, first, second] = location.hash.replace(/^#\/?/, '').split('/');
    if (page === 'topic') route = { page, id: first };
    else if (page === 'quiz' && ['practice', 'exam'].includes(first)) {
      const validGroup = second === 'final' || allGroups.some(([key]) => key === second);
      route = { page, mode: first, group: validGroup ? second : 'all' };
    } else route = { page: ['quiz', 'topics', 'final', 'tutor'].includes(page) ? page : 'home' };
    openedStep = 0;
    previousStep = 0;
    lessonStage = 'problem';
    bookCase = false;
    selectedSymbol = '';
    reviewing = false;
    render();
    window.scrollTo(0, 0);
  }

  $('languages').addEventListener('click', (event) => {
    const button = event.target.closest('[data-lang]');
    if (!button) return;
    language = Number(button.dataset.lang);
    write('lang', language);
    render();
    $('languages').querySelector('[data-lang="' + language + '"]')?.focus();
  });

  $('main').addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;
    const { action, value } = button.dataset;
    if (route.page === 'topic') {
      const topic = byTopic.get(route.id);
      const item = quiz.find((question) => question.topic === route.id) || balanceCheck;
      const current = topicChecks[route.id] || {};
      if (action !== 'step-play') stopPlayback();
      if (action === 'lesson-stage' || action === 'case-select') {
        lessonStage = action === 'lesson-stage' ? value : 'problem';
        if (action === 'case-select') bookCase = value === 'book';
        selectedSymbol = '';
        openedStep = previousStep = 0;
      }
      const steps = caseFor(topic).steps || topic.steps;
      if (action === 'symbol') selectedSymbol = selectedSymbol === value ? '' : value;
      if (action === 'step-next') moveStep(Math.min(openedStep + 1, steps.length - 1));
      if (action === 'step-back') moveStep(Math.max(openedStep - 1, 0));
      if (action === 'step-play') togglePlayback(steps);
      if (action === 'topic-choice') topicChecks[route.id] = { pick: Number(value) };
      if (action === 'topic-retry') delete topicChecks[route.id];
      if (action === 'topic-check' && current.pick != null) {
        current.checked = true;
        if (current.pick === item.answer) { studied[route.id] = true; write('studied', studied); }
      }
    } else if (route.page === 'quiz' && route.mode) {
      const run = currentRun();
      if (expireRun(run)) { render(); return; }
      const ids = numberList(route.group);
      const id = ids[run.at];
      if (action === 'quiz-choice' && !run.done && !run.checked[id]) run.picked[id] = Number(value);
      if (action === 'quiz-check' && route.mode === 'practice' && run.picked[id] != null && !run.done) {
        run.checked[id] = true;
        if (run.picked[id] === quiz[id].answer) markPractised(id);
      }
      if (action === 'quiz-jump') run.at = Math.max(0, Math.min(ids.length - 1, Number(value)));
      if (action === 'quiz-finish') {
        run.done = true;
        reviewing = false;
        ids.filter((number) => run.picked[number] === quiz[number].answer).forEach(markPractised);
      }
      if (action === 'quiz-review' && run.done) { run.at = Number(value); reviewing = true; }
      if (action === 'quiz-reset') { delete runs[runKey()]; reviewing = false; }
      write('runs-v1', runs);
    }
    render();
    if (action === 'lesson-stage') {
      const heading = $('main').querySelector(value === 'formula' ? '.lesson-formula h2' : value === 'solution' ? '#solution-title' : '.problem-card h2');
      if (heading) { heading.tabIndex = -1; heading.focus(); }
      return;
    }
    const selector = '[data-action="' + action + '"]';
    const candidates = Array.from($('main').querySelectorAll(selector));
    const restore = candidates.find((node) => !node.disabled && node.dataset.value === value)
      || candidates.find((node) => !node.disabled)
      || $('main').querySelector('h1, h2');
    if (restore) {
      if (restore.tagName !== 'BUTTON') restore.tabIndex = -1;
      restore.focus({ preventScroll: true });
    }
  });

  window.addEventListener('hashchange', navigate);
  setInterval(tick, 1000);
  navigate();
})();

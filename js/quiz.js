/* One-question-at-a-time quiz engine shared by chapter quiz, practice quiz and lightning round. */
function mountQuiz(el, questions, opts = {}) {
  const qs = questions.map(q => {
    const idx = q.options.map((_, i) => i), order = opts.noShuffle ? idx : shuffleArray(idx);
    return { ...q, opts: order.map(i => q.options[i]), ans: order.indexOf(q.answer) };
  });
  let i = 0, firstTry = 0;

  function show() {
    const q = qs[i];
    let tries = 0;
    el.innerHTML = `
      <div class="flex items-center gap-1.5 mb-3" aria-hidden="true">
        ${qs.map((_, k) => `<span class="h-2.5 flex-1 rounded-full ${k < i ? 'bg-emerald-400' : k === i ? 'bg-indigo-500' : 'bg-slate-200'}"></span>`).join('')}
      </div>
      <p class="text-sm font-semibold text-indigo-700 mb-1">Question ${i + 1} of ${qs.length}</p>
      <p class="text-lg sm:text-xl font-bold text-slate-900 mb-4">${esc(q.q)}</p>
      <div class="grid gap-2.5">
        ${q.opts.map((o, j) => `<button type="button" class="qopt text-left px-4 py-3 rounded-xl border-2 border-slate-200 bg-white font-medium hover:bg-indigo-50 hover:border-indigo-300 transition" data-oi="${j}">${esc(o)}</button>`).join('')}
      </div>
      <p id="qFeedback" class="mt-3 text-slate-700 font-medium" aria-live="polite"></p>
      <button id="qNext" type="button" class="hidden mt-4 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold">${i === qs.length - 1 ? 'See my stars' : 'Next question'}</button>`;
    const fb = el.querySelector('#qFeedback'), next = el.querySelector('#qNext');
    const lock = () => el.querySelectorAll('.qopt').forEach(b => b.disabled = true);

    el.querySelectorAll('.qopt').forEach(btn => btn.addEventListener('click', () => {
      const ok = Number(btn.dataset.oi) === q.ans;
      if (ok) {
        btn.className = 'qopt text-left px-4 py-3 rounded-xl border-2 bg-emerald-100 border-emerald-400 font-bold';
        if (tries === 0) firstTry++;
        addXp(tries === 0 ? 5 : 2, null, `quiz-${opts.keyPrefix || ''}-${q.q}`);
        fb.innerHTML = `✅ ${esc(q.explain)}`; Juice.cheer(); lock(); next.classList.remove('hidden');
      } else {
        tries++;
        btn.disabled = true; btn.className = 'qopt text-left px-4 py-3 rounded-xl border-2 bg-rose-100 border-rose-300 shake';
        if (tries >= 2) {
          el.querySelectorAll('.qopt')[q.ans].className = 'qopt text-left px-4 py-3 rounded-xl border-2 bg-emerald-100 border-emerald-400 font-bold';
          fb.innerHTML = `The answer is shown in green. ${esc(q.explain)}`; Juice.oops('Good try! Now you know.'); lock(); next.classList.remove('hidden');
        } else { fb.textContent = 'Not quite. You can try once more!'; Juice.oops(); }
      }
    }));
    next.addEventListener('click', () => { i++; i < qs.length ? show() : finish(); });
  }

  function finish() {
    const pct = firstTry / qs.length;
    const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct >= 0.3 ? 1 : 0;
    el.innerHTML = `
      <div class="text-center py-4">
        <div class="text-5xl mb-2" aria-label="${stars} of 3 stars">${starsHtml(stars)}</div>
        <p class="text-xl font-bold text-slate-900 kid-title">${stars === 3 ? 'Perfect scientist!' : stars >= 2 ? 'Great job!' : 'Good start. Try again for more stars!'}</p>
        <p class="text-slate-600 mt-1">${firstTry} of ${qs.length} right on the first try.</p>
        <button id="qAgain" type="button" class="mt-4 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold">Play again</button>
      </div>`;
    if (stars >= 2) Juice.win(stars === 3 ? 'Three stars! Wow!' : 'Two stars! Great work!'); else Juice.say('Practice makes a scientist!', 'happy', 3000);
    el.querySelector('#qAgain').addEventListener('click', () => mountQuiz(el, questions, opts));
    if (opts.onFinish) opts.onFinish(stars, firstTry, qs.length);
  }
  show();
}

function renderQuizView(container) {
  const ch = getChapterById(state.quizChapterId || state.selectedChapterId);
  container.innerHTML = `
    <section class="bg-white rounded-2xl border border-slate-200 p-6 card-shadow">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h1 class="text-2xl font-bold text-slate-900 kid-title">📋 Practice Quiz</h1>
        <select id="quizChapterSelect" aria-label="Choose chapter" class="px-3 py-2 rounded-xl border border-slate-300 text-base">
          ${getAllChapters().map(c => `<option value="${c.id}" ${c.id === ch.id ? 'selected' : ''}>Ch ${c.number}: ${esc(c.title)}</option>`).join('')}
        </select>
      </div>
      <div id="quizMount"></div>
    </section>`;
  document.getElementById('quizChapterSelect').addEventListener('change', e => {
    state.quizChapterId = e.target.value; saveState(); renderApp();
  });
  mountQuiz(document.getElementById('quizMount'), ch.quizQuestions, { keyPrefix: 'practice' });
}

function renderLightningView(container) {
  container.innerHTML = `
    <section class="bg-white rounded-2xl border border-slate-200 p-6 card-shadow">
      <h1 class="text-2xl font-bold text-slate-900 kid-title mb-1">⚡ Mixed Lightning Quiz</h1>
      <p class="text-slate-600 mb-4">10 fast questions from all ${getAllChapters().length} chapters!</p>
      <div id="lightMount"></div>
    </section>`;
  const pool = shuffleArray(getAllChapters().flatMap(c => { const e = extraQuizItems(c); return [...c.quizQuestions, ...e.a, ...e.b]; })).slice(0, 10);
  mountQuiz(document.getElementById('lightMount'), pool, { keyPrefix: 'lightning' });
}

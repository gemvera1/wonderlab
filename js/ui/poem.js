/* Chapter view: one stage at a time.
   Predict & test -> Learn -> Explore -> Sort -> Spell -> Activities -> Book practice -> Star challenge. */
const STAGES = [['poe', '🔮', 'Predict & test'], ['learn', '📖', 'Learn it'], ['explore', '🧭', 'Explore'], ['sort', '🎮', 'Sort it'], ['words', '🔤', 'Spell it'], ['tasks', '🧩', 'Activities'], ['practice', '📝', 'Book practice'], ['quiz', '⭐', 'Star challenge']];

function renderChapterView(container) {
  const ch = getChapterById(state.selectedChapterId);
  const done = state.stageDone[ch.id] = state.stageDone[ch.id] || {};

  container.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 kid-title">${ch.unitIcon} Ch ${ch.number}: ${esc(ch.title)}</h1>
        <p class="text-slate-600">${ch.unitCode} • ${esc(ch.unitTitle)}</p>
      </div>
      <div id="chStars" class="text-3xl" aria-label="Chapter stars">${starsHtml(state.stars[ch.id] || 0)}</div>
    </div>
    <nav id="stageRail" class="flex gap-2 overflow-x-auto pb-2 mb-5" aria-label="Chapter steps"></nav>
    <div id="stageMount"></div>
    <div id="stageNext" class="mt-5 text-center"></div>`;

  const rail = document.getElementById('stageRail');
  const mount = document.getElementById('stageMount');
  const nextBox = document.getElementById('stageNext');
  let now = state.stageNow[ch.id] || 'poe';

  function drawRail() {
    rail.innerHTML = STAGES.map(([id, e, t]) => {
      const cls = id === now ? 'bg-indigo-600 text-white shadow-md' : done[id] ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50';
      return `<button type="button" data-stage="${id}" class="shrink-0 px-4 py-2.5 rounded-xl font-bold text-base ${cls}">${done[id] ? '✓' : e} ${t}</button>`;
    }).join('');
    rail.querySelectorAll('button').forEach(b => b.addEventListener('click', () => go(b.dataset.stage)));
  }
  function stageDone(id) {
    done[id] = 1; saveState(); drawRail();
    const idx = STAGES.findIndex(s => s[0] === id);
    const nx = STAGES[idx + 1];
    nextBox.innerHTML = nx ? `<button type="button" id="goNext" class="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-lg">Next: ${nx[1]} ${nx[2]}</button>` : '';
    if (nx) document.getElementById('goNext').addEventListener('click', () => { go(nx[0]); window.scrollTo({ top: 0 }); });
  }
  function go(id) {
    now = id; state.stageNow[ch.id] = id; saveState(); drawRail(); nextBox.innerHTML = '';
    if (id === 'poe') mountInquiry(mount, ch, () => stageDone('poe'));
    else if (id === 'learn') mountLearn(mount, ch, () => stageDone('learn'));
    else if (id === 'explore') mountExplore(mount, ch, () => stageDone('explore'));
    else if (id === 'tasks') mountTasks(mount, ch, () => stageDone('tasks'));
    else if (id === 'practice') mountPractice(mount, ch, () => stageDone('practice'));
    else if (id === 'sort') mountSorter(mount, ch, () => stageDone('sort'));
    else if (id === 'words') mountWords(mount, ch, () => stageDone('words'));
    else mountChallenge();
  }
  function mountChallenge() {
    mount.innerHTML = `
      <section class="bg-white rounded-2xl border-2 border-indigo-200 p-5 sm:p-6 card-shadow mb-6">
        <h2 class="text-2xl font-bold text-slate-900 kid-title mb-1">⭐ Star challenge</h2>
        <p class="text-slate-600 mb-4">Get 2 stars or more to master this chapter!</p>
        <div id="chQuizMount"></div>
      </section>
      <details class="bg-white rounded-2xl border border-slate-200 p-5 card-shadow">
        <summary class="cursor-pointer text-lg font-bold text-slate-800">✏️ Book-work checklist (tick when you finish)</summary>
        <ul class="mt-3 space-y-2">${ch.activitiesAndExercises.map((a, k) => `<li><label class="flex gap-3 items-start cursor-pointer"><input type="checkbox" class="mt-1.5 w-5 h-5" data-k="${ch.id}-${k}" ${state.ticks[`${ch.id}-${k}`] ? 'checked' : ''}><span>${esc(a)}</span></label></li>`).join('')}</ul>
      </details>`;
    mount.querySelectorAll('input[type=checkbox]').forEach(c => c.addEventListener('change', () => {
      state.ticks[c.dataset.k] = c.checked; saveState(); if (c.checked) playTone(600, 80);
    }));
    mountQuiz(document.getElementById('chQuizMount'), ch.quizQuestions, {
      keyPrefix: ch.id,
      onFinish: stars => {
        if (stars > (state.stars[ch.id] || 0)) state.stars[ch.id] = stars;
        document.getElementById('chStars').innerHTML = starsHtml(state.stars[ch.id] || 0);
        saveState();
        if (stars >= 2) {
          done.quiz = 1; saveState(); drawRail();
          if (!state.completedChapters.includes(ch.id)) {
            state.completedChapters.push(ch.id); saveState();
            addXp(50, `Mastered Ch ${ch.number}: ${ch.title}`);
            const unit = getUnitById(ch.unitId);
            if (isUnitMastered(unit)) { Juice.win(`Badge earned: ${unit.badgeName}!`); showBanner(`🏆 Badge earned: ${unit.badgeName}`); }
          }
        }
      }
    });
  }
  go(now);
  if (done[now] && now !== 'quiz') stageDone(now);
}

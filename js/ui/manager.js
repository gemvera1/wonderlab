function renderCoachView(container) {
  const allWords = getAllChapters().flatMap(c => c.newWords.map(w => ({ ...w, chTitle: c.title })));
  const idx = state.coachIndex % allWords.length;
  const item = allWords[idx];
  container.innerHTML = `
    <section class="bg-white rounded-2xl border border-slate-200 p-6 card-shadow mb-6">
      <h1 class="text-2xl font-bold text-slate-900 mb-2 kid-title">✏️ Book Practice &amp; Spelling Coach</h1>
      <p class="text-slate-600">Press 🔊, listen, then type the word you hear.</p>
    </section>
    <section class="bg-white rounded-2xl border border-slate-200 p-6 card-shadow">
      <div class="flex items-center justify-between mb-4">
        <div class="text-sm font-semibold text-indigo-700">Word ${idx + 1} of ${allWords.length}</div>
        <span class="text-xs px-2 py-1 rounded bg-slate-100 text-slate-600">${esc(item.chTitle)}</span>
      </div>
      <p class="text-slate-700 mb-4"><strong>Clue:</strong> ${esc(item.def.replace(new RegExp(item.word, 'ig'), '_____'))}</p>
      <div class="flex flex-wrap gap-2 mb-4">
        <button id="coachSpeakBtn" type="button" class="px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold">🔊 Hear word</button>
        <button id="coachNextBtn" type="button" class="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold">Next word</button>
      </div>
      <div class="flex flex-wrap gap-2 items-center">
        <input id="coachInput" type="text" autocomplete="off" aria-label="Type the word" placeholder="Type the word..." class="px-4 py-2 rounded-xl border border-slate-300 text-lg" />
        <button id="coachCheckBtn" type="button" class="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold">Check</button>
        <span id="coachResult" class="font-semibold" aria-live="polite"></span>
      </div>
    </section>`;
  const input = document.getElementById('coachInput');
  const res = document.getElementById('coachResult');
  const check = () => {
    if (input.value.trim().toLowerCase() === item.word.toLowerCase()) {
      res.textContent = '✅ Correct!'; res.className = 'font-semibold text-emerald-600';
      addXp(10, 'Spelled correctly!', `spell-${item.word}`); Juice.cheer();
    } else {
      res.textContent = `❌ Try again (starts with “${item.word[0].toUpperCase()}”)`; res.className = 'font-semibold text-rose-600';
      Juice.oops();
    }
  };
  document.getElementById('coachSpeakBtn').addEventListener('click', () => speakText(item.word));
  document.getElementById('coachNextBtn').addEventListener('click', () => { state.coachIndex++; saveState(); renderApp(); });
  document.getElementById('coachCheckBtn').addEventListener('click', check);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
}

function initResetProgress() {
  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (!confirm('Reset all saved progress?')) return;
    localStorage.removeItem(STORAGE_KEY);
    Object.assign(state, structuredClone(DEFAULT_STATE));
    updateStreak();
    showBanner('Saved progress reset.');
    renderApp();
  });
}

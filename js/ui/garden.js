/* Home screen: an adventure map. Each chapter is a stop on a winding path. */
function renderUnitsOverview(container) {
  const all = getAllChapters();
  const next = getNextChapter();
  const offsets = [0, 18, 30, 18, 0, -18, -30, -18];
  const gradients = ['#fb7185,#f43f5e', '#34d399,#10b981', '#fbbf24,#f59e0b', '#60a5fa,#3b82f6', '#a78bfa,#7c3aed', '#22d3ee,#06b6d4'];

  container.innerHTML = `
    <section class="hero-gradient rounded-2xl p-6 sm:p-8 text-white mb-8 card-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
      <div>
        <h1 class="text-3xl sm:text-4xl font-bold kid-title mb-2">Welcome to WonderLab! <span class="inline-block animate-floaty">🔬</span></h1>
        <p class="text-indigo-100 text-lg max-w-xl mb-4">Play a game, discover a secret, earn stars. Follow the glowing path!</p>
        <button id="continueBtn" type="button" class="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-lg">
          ${state.completedChapters.length ? 'Continue' : 'Start'}: Ch ${next.number} ${esc(next.title)}
        </button>
      </div>
      <div class="bg-white/15 border border-white/20 rounded-2xl px-6 py-4 text-center shrink-0">
        <div class="text-4xl font-extrabold leading-none">${state.completedChapters.length}/${all.length}</div>
        <div class="text-base text-indigo-100 font-medium mt-1.5">Chapters mastered</div>
      </div>
    </section>

    ${SYLLABUS.map((unit, ui) => `
      <section class="mb-10">
        <div class="flex items-center gap-3 mb-4 justify-center">
          <span class="w-12 h-12 rounded-xl ${unit.iconBg} flex items-center justify-center text-2xl">${unit.icon}</span>
          <div><h2 class="text-2xl font-bold kid-title text-slate-900">${unit.code}: ${esc(unit.title)}</h2>
          <p class="text-sm text-slate-600">${isUnitMastered(unit) ? '🏆 Unit mastered!' : esc(unit.badgeName)}</p></div>
        </div>
        <div class="flex flex-col items-center">
          ${unit.chapters.map((ch, ci) => {
            const done = state.completedChapters.includes(ch.id), isNext = ch.id === next.id;
            const grad = done ? '#4ade80,#16a34a' : gradients[(ui + ci) % gradients.length];
            return `
              ${ci ? '<div class="path-line" aria-hidden="true"></div>' : ''}
              <button type="button" data-open-ch="${ch.id}" data-open-unit="${unit.id}" class="open-ch-btn flex flex-col items-center gap-1" style="transform:translateX(${offsets[ci % offsets.length]}vw)" aria-label="Chapter ${ch.number}: ${esc(ch.title)}${done ? ', done' : ''}">
                <span class="path-node ${isNext ? 'next' : ''}" style="background:linear-gradient(135deg,${grad})">${done ? '✓' : unit.icon}</span>
                <span class="font-bold text-slate-800 text-base max-w-[14rem] text-center leading-tight">Ch ${ch.number}: ${esc(ch.title)}</span>
                <span class="text-xl leading-none">${starsHtml(state.stars[ch.id] || 0)}</span>
              </button>`;
          }).join('')}
        </div>
      </section>`).join('')}`;

  const open = (unitId, chId) => {
    state.selectedUnitId = unitId; state.selectedChapterId = chId; state.activeNav = 'chapter';
    saveState(); renderApp();
  };
  document.getElementById('continueBtn').addEventListener('click', () => open(next.unitId, next.id));
  container.querySelectorAll('.open-ch-btn').forEach(b => b.addEventListener('click', () =>
    open(b.getAttribute('data-open-unit'), b.getAttribute('data-open-ch'))));
  if (!state.completedChapters.length && !state.xp) Juice.say("Hi! I'm Sparky. Let's explore science together!", 'happy', 5000);
}

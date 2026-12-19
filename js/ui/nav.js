function renderHeader() {
  const level = Math.floor(state.xp / 100) + 1;
  document.getElementById('levelBadge').textContent = `L${level}`;
  document.getElementById('levelTitle').textContent = getLevelTitle(level);
  document.getElementById('xpText').textContent = `${state.xp} XP`;
  document.getElementById('xpBar').style.width = `${state.xp % 100}%`;
  document.getElementById('badgesCountText').textContent = `${SYLLABUS.filter(isUnitMastered).length}/${BADGE_TOTAL}`;
  document.getElementById('streakText').textContent = state.streak;
  document.getElementById('soundIcon').textContent = state.soundEnabled ? '🔊' : '🔇';
  document.querySelectorAll('.nav-pill').forEach(btn => {
    const active = state.activeNav === btn.getAttribute('data-nav');
    btn.className = active
      ? 'nav-pill px-4 py-2.5 rounded-lg text-base font-semibold flex items-center gap-1.5 shrink-0 transition bg-blue-600 text-white shadow-md'
      : 'nav-pill px-4 py-2.5 rounded-lg text-base font-semibold flex items-center gap-1.5 shrink-0 transition bg-white text-slate-700 border border-slate-200 hover:bg-slate-50';
  });
}

function initNav() {
  document.querySelectorAll('.nav-pill').forEach(btn => btn.addEventListener('click', () => {
    state.activeNav = btn.getAttribute('data-nav'); saveState(); renderApp();
  }));
  document.getElementById('brandHomeBtn').addEventListener('click', () => {
    state.activeNav = 'units'; saveState(); renderApp();
  });
  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled; saveState(); renderHeader();
    showBanner(state.soundEnabled ? 'Sound feedback ON 🔊' : 'Sound feedback OFF 🔇');
  });
  document.getElementById('badgesPillBtn').addEventListener('click', () => {
    showBanner(SYLLABUS.map(u => `${u.icon} ${u.code}: ${isUnitMastered(u) ? '🏆 Mastered' : 'In progress'}`).join('  •  '));
  });
  document.getElementById('streakPill').addEventListener('click', () => {
    showBanner(`🔥 ${state.streak}-day streak! Come back tomorrow to keep it going.`);
  });
  document.getElementById('dismissBannerBtn').addEventListener('click', () => {
    document.getElementById('statusBanner').classList.add('hidden');
  });
  renderHeader();
}

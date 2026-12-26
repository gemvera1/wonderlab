let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const merged = { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    if (!Array.isArray(merged.completedChapters)) merged.completedChapters = [];
    for (const k of ['revealedCards', 'stars', 'earned', 'stageDone', 'stageNow', 'ticks', 'tasksDone']) {
      if (!merged[k] || typeof merged[k] !== 'object') merged[k] = {};
    }
    return merged;
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try { window.recordMissionProgress?.('science', STORAGE_KEY, state); localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

/* Daily streak: +1 for each consecutive day the app is opened. */
function updateStreak() {
  const today = new Date().toDateString();
  if (state.lastDay === today) return;
  const yesterday = new Date(Date.now() - 864e5).toDateString();
  state.streak = state.lastDay === yesterday ? state.streak + 1 : 1;
  state.lastDay = today;
  saveState();
}

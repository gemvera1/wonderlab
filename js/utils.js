let _audioCtx = null;
function playTone(freq = 520, durationMs = 120) {
  if (!state.soundEnabled) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    _audioCtx = _audioCtx || new AC();
    if (_audioCtx.state === 'suspended') _audioCtx.resume();
    const osc = _audioCtx.createOscillator();
    const gain = _audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.06, _audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, _audioCtx.currentTime + durationMs / 1000);
    osc.connect(gain); gain.connect(_audioCtx.destination);
    osc.start(); osc.stop(_audioCtx.currentTime + durationMs / 1000);
  } catch (e) {}
}
function playWin() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, 140), i * 110)); }

function showBanner(msg) {
  document.getElementById('statusBannerText').textContent = msg;
  document.getElementById('statusBanner').classList.remove('hidden');
}

/* Adds XP. If onceKey is given, the same reward can only be earned once. */
function addXp(points, reasonMsg, onceKey) {
  if (onceKey) {
    if (state.earned[onceKey]) return false;
    state.earned[onceKey] = 1;
  }
  const before = Math.floor(state.xp / 100);
  state.xp += points;
  saveState();
  playTone(640, 110);
  if (reasonMsg) showBanner(`+${points} XP — ${reasonMsg}`);
  renderHeader();
  if (Math.floor(state.xp / 100) > before) {
    const lvl = Math.floor(state.xp / 100) + 1;
    Juice.confetti(160);
    playWin();
    Juice.say(`LEVEL UP! You are now ${getLevelTitle(lvl)}!`, 'wow', 5000);
  }
  return true;
}

function getAllChapters() {
  const list = [];
  for (const u of SYLLABUS) {
    for (const c of u.chapters) list.push({ ...c, unitId: u.id, unitCode: u.code, unitTitle: u.title, unitIcon: u.icon, unitBg: u.iconBg });
  }
  return list;
}
function getChapterById(chId) {
  const all = getAllChapters();
  return all.find(c => c.id === chId) || all[0];
}
function getUnitById(uId) { return SYLLABUS.find(u => u.id === uId) || SYLLABUS[0]; }
function getNextChapter() {
  const all = getAllChapters();
  return all.find(c => !state.completedChapters.includes(c.id)) || all[0];
}
function isUnitMastered(unit) {
  if (!unit || !Array.isArray(unit.chapters) || unit.chapters.length === 0) return false;
  return unit.chapters.every(ch => state.completedChapters.includes(ch.id));
}

function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function getLevelTitle(level) {
  return LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)] || 'Curious Kid';
}
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function starsHtml(n, max = 3) {
  return Array.from({ length: max }, (_, i) => `<span class="${i < n ? 'star-on' : 'star-off'}">★</span>`).join('');
}

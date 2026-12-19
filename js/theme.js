/* Colour themes: light, cream, mint, dusk (dark), midnight (darkest). Saved in localStorage. */
const THEMES = [['light', '☀️ Light', '#f4f6fb'], ['cream', '📜 Cream (paper)', '#f6efe0'], ['mint', '🌿 Mint (soft green)', '#e8f3ec'], ['dusk', '🌆 Dusk (dark blue)', '#1e2233'], ['midnight', '🌙 Midnight (darkest)', '#0b0d14']];
function applyTheme(t) {
  const d = document.documentElement;
  if (t === 'light') d.removeAttribute('data-theme'); else d.setAttribute('data-theme', t);
  if (t === 'dusk' || t === 'midnight') d.setAttribute('data-mode', 'dark'); else d.removeAttribute('data-mode');
  try { localStorage.setItem('wonderlab_theme', t); } catch (e) {}
}
function initTheme() {
  const btn = document.getElementById('themeBtn'), menu = document.getElementById('themeMenu');
  const cur = () => document.documentElement.getAttribute('data-theme') || 'light';
  const draw = () => {
    menu.innerHTML = THEMES.map(([id, name, c]) => `<button type="button" role="menuitemradio" aria-checked="${id === cur()}" data-t="${id}" class="w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg font-semibold hover:bg-slate-100 ${id === cur() ? 'bg-slate-100' : ''}"><span class="w-5 h-5 rounded-full border-2 border-slate-400" style="background:${c}"></span>${name}${id === cur() ? ' ✓' : ''}</button>`).join('');
    menu.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { applyTheme(b.dataset.t); draw(); }));
  };
  btn.addEventListener('click', e => { e.stopPropagation(); const open = menu.classList.toggle('hidden') === false; btn.setAttribute('aria-expanded', open); if (open) draw(); });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) { menu.classList.add('hidden'); btn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.classList.add('hidden'); });
}
document.addEventListener('DOMContentLoaded', initTheme);

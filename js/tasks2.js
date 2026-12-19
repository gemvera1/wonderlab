/* Puzzle & special widgets for the Activities stage: word search, crossword, maze, balloons,
   observation table, daily food chart, weather log, check-in, drawing pad, plant labels, heartbeat. */

/* ---------- Word search ---------- */
function buildSearch(words) {
  words = [...new Set(words.map(w => w.toUpperCase()))];
  const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1]], R = n => Math.floor(Math.random() * n);
  const longest = Math.max(...words.map(w => w.length));
  for (let size = Math.max(9, longest + 1); size <= 15; size++) {
    for (let attempt = 0; attempt < 30; attempt++) {
      const g = Array.from({ length: size }, () => Array(size).fill('')); let ok = true;
      for (const w of [...words].sort((a, b) => b.length - a.length)) {
        let placed = false;
        for (let tr = 0; tr < 250 && !placed; tr++) {
          const [dr, dc] = DIRS[R(DIRS.length)], r = R(size), c = R(size), er = r + dr * (w.length - 1), ec = c + dc * (w.length - 1);
          if (er < 0 || er >= size || ec < 0 || ec >= size) continue;
          let fits = true; for (let i = 0; i < w.length; i++) { const x = g[r + dr * i][c + dc * i]; if (x && x !== w[i]) { fits = false; break; } }
          if (!fits) continue;
          for (let i = 0; i < w.length; i++) g[r + dr * i][c + dc * i] = w[i];
          placed = true;
        }
        if (!placed) { ok = false; break; }
      }
      if (ok) { const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; for (const row of g) for (let c = 0; c < size; c++) if (!row[c]) row[c] = A[R(26)]; return { g, size, words }; }
    }
  }
  return null;
}
TASK_WIDGETS.wordsearch = (box, t, done) => {
  const S = buildSearch(t.words); if (!S) { box.innerHTML = '<p>Could not build the puzzle. Try again.</p>'; return; }
  const { g, size, words } = S, found = new Set(); let start = null;
  const HUES = ['bg-emerald-300', 'bg-sky-300', 'bg-amber-300', 'bg-pink-300', 'bg-violet-300', 'bg-orange-300', 'bg-teal-300', 'bg-lime-300', 'bg-rose-300', 'bg-cyan-300'];
  box.innerHTML = `<p class="text-slate-600 mb-3">Tap the first letter and then the last letter of a hidden word. Words go across, down or diagonally.</p>
    <div class="flex flex-wrap gap-2 mb-3" id="wl">${words.map(w => `<span class="wd px-3 py-1 rounded-full bg-white border-2 border-slate-300 font-bold tracking-wide" data-w="${w}">${w}</span>`).join('')}</div>
    <div class="grid gap-1 mx-auto select-none" style="grid-template-columns:repeat(${size},minmax(0,1fr));max-width:${Math.min(size * 2.6, 34)}rem">${g.map((row, r) => row.map((ch, c) => `<button type="button" class="wc aspect-square rounded-md bg-white border border-slate-300 font-extrabold text-lg uppercase" data-r="${r}" data-c="${c}" aria-label="${ch}">${ch}</button>`).join('')).join('')}</div>
    <p class="msg mt-3 font-bold text-center" aria-live="polite"></p>`;
  const cell = (r, c) => box.querySelector(`.wc[data-r="${r}"][data-c="${c}"]`), msg = box.querySelector('.msg');
  box.querySelectorAll('.wc').forEach(b => b.addEventListener('click', () => {
    const r = +b.dataset.r, c = +b.dataset.c;
    if (!start) { start = [r, c]; b.classList.add('ring-4', 'ring-indigo-400'); playTone(500, 50); return; }
    const [r0, c0] = start; cell(r0, c0).classList.remove('ring-4', 'ring-indigo-400'); start = null;
    const dr = Math.sign(r - r0), dc = Math.sign(c - c0), len = Math.max(Math.abs(r - r0), Math.abs(c - c0)) + 1;
    if ((r !== r0 && c !== c0 && Math.abs(r - r0) !== Math.abs(c - c0)) || len < 2) { Juice.oops('Pick a straight line!'); return; }
    const cells = Array.from({ length: len }, (_, i) => [r0 + dr * i, c0 + dc * i]), str = cells.map(([a, b2]) => g[a][b2]).join(''), rev = [...str].reverse().join('');
    const w = words.find(x => !found.has(x) && (x === str || x === rev));
    if (w) {
      const hue = HUES[found.size % HUES.length]; found.add(w);
      cells.forEach(([a, b2]) => { const el = cell(a, b2); el.classList.remove('bg-white'); el.classList.add(hue, 'text-slate-900'); });
      const chip = box.querySelector(`.wd[data-w="${w}"]`); chip.classList.add('line-through', 'bg-emerald-100', 'border-emerald-400', 'text-emerald-800');
      msg.textContent = `✅ You found ${w}! ${found.size}/${words.length}`; Juice.cheer();
      if (found.size === words.length) { msg.textContent = '🎉 You found them all!'; done(); }
    } else { Juice.oops('That is not one of the words. Try again!'); }
  }));
};

/* ---------- Crossword (layout built at runtime) ---------- */
function buildCross(words) {
  const ws = words.map(([a, clue]) => ({ a: a.toUpperCase(), clue })).sort((x, y) => y.a.length - x.a.length);
  const grid = new Map(), placed = [], key = (r, c) => r + ',' + c;
  const test = (w, r, c, dir) => {
    const dr = dir === 'down' ? 1 : 0, dc = dir === 'across' ? 1 : 0;
    if (grid.has(key(r - dr, c - dc)) || grid.has(key(r + dr * w.length, c + dc * w.length))) return -1;
    let inter = 0;
    for (let i = 0; i < w.length; i++) {
      const rr = r + dr * i, cc = c + dc * i, ex = grid.get(key(rr, cc));
      if (ex) { if (ex !== w[i]) return -1; inter++; } else if (grid.has(key(rr + dc, cc + dr)) || grid.has(key(rr - dc, cc - dr))) return -1;
    }
    return inter === w.length ? -1 : inter;
  };
  const put = (o, r, c, dir) => { const dr = dir === 'down' ? 1 : 0, dc = dir === 'across' ? 1 : 0; for (let i = 0; i < o.a.length; i++) grid.set(key(r + dr * i, c + dc * i), o.a[i]); placed.push({ ...o, r, c, dir }); };
  put(ws[0], 0, 0, 'across');
  let rest = ws.slice(1);
  for (let pass = 0; pass < 4 && rest.length; pass++) {
    const left = [];
    for (const o of rest) {
      let best = null;
      for (const p of placed) for (let i = 0; i < p.a.length; i++) for (let j = 0; j < o.a.length; j++) {
        if (p.a[i] !== o.a[j]) continue;
        const dir = p.dir === 'across' ? 'down' : 'across', ir = p.r + (p.dir === 'down' ? i : 0), ic = p.c + (p.dir === 'across' ? i : 0);
        const r = dir === 'down' ? ir - j : ir, c = dir === 'across' ? ic - j : ic, s = test(o.a, r, c, dir);
        if (s < 1) continue;
        const rs = [...placed.map(x => x.r), r], cs = [...placed.map(x => x.c), c], area = (Math.max(...rs, r + (dir === 'down' ? o.a.length : 1)) - Math.min(...rs)) * (Math.max(...cs, c + (dir === 'across' ? o.a.length : 1)) - Math.min(...cs)), score = s * 1000 - area;
        if (!best || score > best.score) best = { r, c, dir, score };
      }
      best ? put(o, best.r, best.c, best.dir) : left.push(o);
    }
    rest = left;
  }
  const minR = Math.min(...placed.map(p => p.r)), minC = Math.min(...placed.map(p => p.c));
  placed.forEach(p => { p.r -= minR; p.c -= minC; });
  let rows = 0, cols = 0; placed.forEach(p => { rows = Math.max(rows, p.r + (p.dir === 'down' ? p.a.length : 1)); cols = Math.max(cols, p.c + (p.dir === 'across' ? p.a.length : 1)); });
  const starts = [...new Set(placed.map(p => key(p.r, p.c)))].sort((a, b) => { const [ar, ac] = a.split(',').map(Number), [br, bc] = b.split(',').map(Number); return ar - br || ac - bc; });
  placed.forEach(p => { p.n = starts.indexOf(key(p.r, p.c)) + 1; });
  return { placed, rows, cols, extra: rest };
}
TASK_WIDGETS.crossword = (box, t, done) => {
  const X = buildCross(t.words), cells = new Map();
  X.placed.forEach(p => { for (let i = 0; i < p.a.length; i++) { const r = p.r + (p.dir === 'down' ? i : 0), c = p.c + (p.dir === 'across' ? i : 0), k = r + ',' + c; if (!cells.has(k)) cells.set(k, { r, c, a: p.a[i], n: '' }); if (i === 0) cells.get(k).n = p.n; } });
  const clues = d => X.placed.filter(p => p.dir === d).sort((a, b) => a.n - b.n).map(p => `<li><strong>${p.n}.</strong> ${esc(p.clue)} <span class="text-slate-400">(${p.a.length} letters)</span></li>`).join('');
  box.innerHTML = `<p class="text-slate-600 mb-3">Type one letter in each box. Numbers match the clues below.</p>
    <div class="overflow-x-auto pb-2"><div class="grid gap-0.5 mx-auto w-max" style="grid-template-columns:repeat(${X.cols},2.1rem);grid-template-rows:repeat(${X.rows},2.1rem)">
    ${Array.from({ length: X.rows }, (_, r) => Array.from({ length: X.cols }, (_, c) => { const x = cells.get(r + ',' + c); return x ? `<div class="relative"><input class="cw w-full h-full text-center font-extrabold uppercase rounded border-2 border-slate-400 bg-white p-0 text-lg" maxlength="1" data-k="${r},${c}" aria-label="Row ${r + 1} column ${c + 1}">${x.n ? `<span class="absolute top-0 left-0.5 text-[0.55rem] font-bold text-indigo-700 pointer-events-none leading-none pt-0.5">${x.n}</span>` : ''}</div>` : '<div></div>'; }).join('')).join('')}
    </div></div>
    <div class="grid sm:grid-cols-2 gap-4 mt-3"><div><h4 class="font-bold">Across ➡️</h4><ul class="space-y-1">${clues('across')}</ul></div><div><h4 class="font-bold">Down ⬇️</h4><ul class="space-y-1">${clues('down')}</ul></div></div>
    ${X.extra.length ? `<div class="mt-3"><h4 class="font-bold">More clues (type the whole word)</h4>${X.extra.map((o, i) => `<p class="flex flex-wrap gap-2 items-center my-1"><span>${esc(o.clue)}</span><input class="ex rounded border-2 border-slate-300 px-2 py-1 uppercase" data-i="${i}" aria-label="Answer"></p>`).join('')}</div>` : ''}
    <div class="flex flex-wrap gap-2 mt-4"><button type="button" class="chk ${BTN_GO}">Check</button><button type="button" class="hint ${BTN + 'bg-white border border-slate-300'}">💡 Give me a letter</button></div><p class="msg mt-2 font-bold" aria-live="polite"></p>`;
  const ins = [...box.querySelectorAll('.cw')], exs = [...box.querySelectorAll('.ex')], msg = box.querySelector('.msg');
  const at = k => cells.get(k).a;
  ins.forEach(inp => {
    inp.addEventListener('input', () => { inp.value = inp.value.replace(/[^a-z]/gi, '').toUpperCase(); inp.classList.remove('bg-rose-100'); const i = ins.indexOf(inp); if (inp.value && ins[i + 1]) ins[i + 1].focus(); });
    inp.addEventListener('keydown', e => { const i = ins.indexOf(inp); if (e.key === 'Backspace' && !inp.value && ins[i - 1]) ins[i - 1].focus(); });
  });
  box.querySelector('.hint').addEventListener('click', () => { const e = ins.find(i => i.value !== at(i.dataset.k)); if (e) { e.value = at(e.dataset.k); e.classList.add('bg-amber-100'); } });
  box.querySelector('.chk').addEventListener('click', () => {
    let wrong = 0; ins.forEach(i => { const ok = i.value === at(i.dataset.k); i.classList.toggle('bg-emerald-100', ok && !!i.value); i.classList.toggle('bg-rose-100', !ok && !!i.value); if (!ok) wrong++; });
    exs.forEach((e, i) => { if (normAns(e.value) !== normAns(X.extra[i].a)) wrong++; });
    if (!wrong) { msg.className = 'msg mt-2 font-bold text-emerald-700'; msg.textContent = '🎉 Crossword complete!'; done(); }
    else { msg.className = 'msg mt-2 font-bold text-rose-600'; msg.textContent = `${wrong} box${wrong > 1 ? 'es' : ''} still empty or wrong (red). Keep going!`; Juice.oops(); }
  });
};

/* ---------- Maze ---------- */
TASK_WIDGETS.maze = (box, t, done) => {
  const N = 7;
  function make() {
    const cells = Array.from({ length: N * N }, () => ({ n: 1, e: 1, s: 1, w: 1, v: 0 })), stack = [0]; cells[0].v = 1;
    const nb = i => { const r = Math.floor(i / N), c = i % N, o = []; if (r > 0) o.push([i - N, 'n', 's']); if (c < N - 1) o.push([i + 1, 'e', 'w']); if (r < N - 1) o.push([i + N, 's', 'n']); if (c > 0) o.push([i - 1, 'w', 'e']); return o; };
    while (stack.length) { const i = stack[stack.length - 1], o = shuffleArray(nb(i).filter(([j]) => !cells[j].v)); if (!o.length) { stack.pop(); continue; } const [j, a, b] = o[0]; cells[i][a] = 0; cells[j][b] = 0; cells[j].v = 1; stack.push(j); }
    return cells;
  }
  let cells = make(), me = 0, won = false;
  function draw() {
    box.innerHTML = `<p class="text-slate-600 mb-3">Help ${t.icon} reach ${t.goal}! Use the arrow buttons, your keyboard arrows, or tap a square next to you.</p>
      <div class="mx-auto grid" style="grid-template-columns:repeat(${N},1fr);max-width:22rem;border:3px solid #4361ee;border-radius:.5rem;overflow:hidden">${cells.map((c, i) => `<button type="button" class="mc aspect-square flex items-center justify-center text-2xl bg-white" data-i="${i}" aria-label="Maze square" style="border:2px solid transparent;${c.n ? 'border-top-color:#4361ee;' : ''}${c.e ? 'border-right-color:#4361ee;' : ''}${c.s ? 'border-bottom-color:#4361ee;' : ''}${c.w ? 'border-left-color:#4361ee;' : ''}">${i === me ? t.icon : i === N * N - 1 ? t.goal : ''}</button>`).join('')}</div>
      <div class="grid grid-cols-3 gap-2 w-40 mx-auto mt-4">${[['', ''], ['n', '⬆️'], ['', ''], ['w', '⬅️'], ['s', '⬇️'], ['e', '➡️']].map(([d, e]) => d ? `<button type="button" class="dp ${BTN} bg-white border-2 border-slate-300 text-xl" data-d="${d}" aria-label="Move ${d}">${e}</button>` : '<span></span>').join('')}</div>
      <p class="msg mt-3 font-bold text-center" aria-live="polite">${won ? `🎉 ${t.icon} found ${t.goal}!` : ''}</p>
      <div class="text-center mt-2"><button type="button" class="nm px-3 py-1.5 rounded-lg border border-slate-300 font-semibold">🔄 New maze</button></div>`;
    box.querySelectorAll('.dp').forEach(b => b.addEventListener('click', () => move(b.dataset.d)));
    box.querySelectorAll('.mc').forEach(b => b.addEventListener('click', () => { const j = +b.dataset.i, d = j === me - N ? 'n' : j === me + N ? 's' : j === me + 1 ? 'e' : j === me - 1 ? 'w' : null; if (d) move(d); }));
    box.querySelector('.nm').addEventListener('click', () => { cells = make(); me = 0; won = false; draw(); });
  }
  function move(d) {
    if (won || cells[me][d]) { if (!won) { Juice.oops('A wall! Try another way.'); } return; }
    me += { n: -N, s: N, e: 1, w: -1 }[d]; playTone(520, 40);
    if (me === N * N - 1) { won = true; Juice.cheer('You found the way!'); done(); }
    draw();
  }
  const onKey = e => { if (!document.body.contains(box)) { document.removeEventListener('keydown', onKey); return; } const d = { ArrowUp: 'n', ArrowDown: 's', ArrowLeft: 'w', ArrowRight: 'e' }[e.key]; if (d && box.offsetParent && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); move(d); } };
  document.addEventListener('keydown', onKey);
  draw();
};

/* ---------- Balloons (paint by group) ---------- */
TASK_WIDGETS.balloons = (box, t, done) => {
  const COL = { Herbivore: ['#22c55e', 'Green = Herbivore'], Carnivore: ['#ef4444', 'Red = Carnivore'], Omnivore: ['#facc15', 'Yellow = Omnivore'] };
  const items = shuffleArray(t.items); let pen = null, n = 0;
  box.innerHTML = `<p class="text-slate-600 mb-3">Pick a colour, then tap a balloon to paint it. Green is for herbivores, red for carnivores and yellow for omnivores!</p>
    <div class="flex flex-wrap gap-2 mb-4">${Object.entries(COL).map(([g, [c, l]]) => `<button type="button" class="pen px-4 py-2 rounded-full border-4 border-white font-bold shadow" style="background:${c}" data-g="${g}" aria-pressed="false">${l}</button>`).join('')}</div>
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">${items.map(([a, f], i) => `<button type="button" class="bl flex flex-col items-center" data-i="${i}" aria-label="Balloon: ${esc(a)}"><span class="bal w-28 h-32 rounded-[50%_50%_50%_50%/40%_40%_60%_60%] bg-slate-200 border-2 border-slate-300 flex flex-col items-center justify-center text-center px-2 transition"><span class="font-extrabold">${esc(a)}</span><span class="food hidden text-sm mt-1">🍽️ ${esc(f)}</span></span><span class="w-0.5 h-8 bg-slate-400"></span></button>`).join('')}</div>
    <p class="msg mt-3 font-bold text-center" aria-live="polite"></p>`;
  const pens = [...box.querySelectorAll('.pen')], msg = box.querySelector('.msg');
  pens.forEach(p => p.addEventListener('click', () => { pen = p.dataset.g; pens.forEach(x => { x.classList.remove('ring-4', 'ring-indigo-400'); x.setAttribute('aria-pressed', 'false'); }); p.classList.add('ring-4', 'ring-indigo-400'); p.setAttribute('aria-pressed', 'true'); playTone(500, 50); }));
  box.querySelectorAll('.bl').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i, bal = b.querySelector('.bal'); if (b.dataset.done) return;
    if (!pen) { Juice.say('Pick a colour first!', 'think', 1800); return; }
    if (items[i][2] === pen) { b.dataset.done = 1; bal.style.background = COL[pen][0]; bal.style.borderColor = COL[pen][0]; bal.querySelector('.food').classList.remove('hidden'); n++; Juice.cheer(); msg.textContent = `${n}/${items.length} balloons painted`; if (n === items.length) { msg.textContent = '🎈 All balloons painted!'; done(); } }
    else { shakeEl(bal); Juice.oops(`Hmm, think about what a ${items[i][0].toLowerCase()} eats.`); }
  }));
};

/* ---------- Observation table ---------- */
TASK_WIDGETS.obs = (box, t, done) => {
  const fin = new Set();
  box.innerHTML = `<p class="text-slate-600 mb-3">Watch the animal (or think about it), write what it eats and how it eats, then see what scientists say.</p>
    <div class="space-y-3">${t.rows.map(([e, n], i) => `<div class="rounded-xl border border-slate-200 p-3" data-i="${i}"><p class="text-lg font-bold mb-2"><span class="text-3xl align-middle">${e}</span> ${esc(n)}</p>
      <div class="grid sm:grid-cols-2 gap-2"><input class="rounded-lg border-2 border-slate-300 px-3 py-1.5" placeholder="What does it eat?" aria-label="${esc(n)}: what it eats"><input class="rounded-lg border-2 border-slate-300 px-3 py-1.5" placeholder="How does it eat?" aria-label="${esc(n)}: how it eats"></div>
      <button type="button" class="show mt-2 px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold">Show what scientists say</button>
      <p class="ans hidden mt-2 rounded-lg bg-emerald-50 border border-emerald-300 p-2">✅ <strong>Eats:</strong> ${esc(t.rows[i][2])}<br>👄 <strong>How:</strong> ${esc(t.rows[i][3])}</p></div>`).join('')}</div>`;
  box.querySelectorAll('.show').forEach(b => b.addEventListener('click', () => { b.nextElementSibling.classList.remove('hidden'); fin.add(b.parentElement.dataset.i); b.remove(); Juice.cheer(); if (fin.size === t.rows.length) done(); }));
};

/* ---------- Daily food chart (ch2) ---------- */
TASK_WIDGETS.foodchart = (box, t, done) => {
  const FOODS = [['🍚', 'Rice', 'E'], ['🫓', 'Chapati (wheat)', 'E'], ['🥔', 'Potato', 'E'], ['🧈', 'Butter', 'E'], ['🌰', 'Cashew nuts', 'E'], ['🥛', 'Milk', 'B'], ['🥚', 'Egg', 'B'], ['🫘', 'Dal (pulses)', 'B'], ['🐟', 'Fish', 'B'], ['🧆', 'Chickpeas (chana)', 'B'], ['🍎', 'Apple', 'P'], ['🥕', 'Carrot', 'P'], ['🍌', 'Banana', 'P'], ['🍅', 'Tomato', 'P'], ['🥬', 'Cabbage', 'P'], ['🥭', 'Mango', 'P']];
  const G = { E: ['Energy-giving', 'bg-yellow-100 border-yellow-400'], B: ['Body-building', 'bg-red-100 border-red-400'], P: ['Protective', 'bg-green-100 border-green-400'] };
  const meals = ['Breakfast', 'Lunch', 'Snack', 'Dinner'], plate = Object.fromEntries(meals.map(m => [m, []])); let cur = 'Breakfast', won = false;
  function draw() {
    const cnt = { E: 0, B: 0, P: 0 }; meals.forEach(m => plate[m].forEach(i => cnt[FOODS[i][2]]++));
    const miss = Object.keys(cnt).filter(k => !cnt[k]).map(k => G[k][0].toLowerCase());
    box.innerHTML = `<p class="text-slate-600 mb-3">Pick a meal, then tap foods to put on its plate. Tap a food on a plate to remove it. Can you eat all three food groups in one day?</p>
      <div class="flex flex-wrap gap-2 mb-3">${meals.map(m => `<button type="button" class="meal ${BTN} ${m === cur ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-300'}" data-m="${m}">${m}</button>`).join('')}</div>
      <div class="flex flex-wrap gap-2 mb-4">${FOODS.map(([e, n, g], i) => `<button type="button" class="fd px-3 py-1.5 rounded-full border-2 font-semibold ${G[g][1]}" data-i="${i}">${e} ${n}</button>`).join('')}</div>
      <div class="grid sm:grid-cols-2 gap-3 mb-3">${meals.map(m => `<div class="rounded-xl border-2 ${m === cur ? 'border-indigo-400' : 'border-slate-200'} p-3 min-h-[4.5rem]"><p class="font-bold mb-1">🍽️ ${m}</p><div class="flex flex-wrap gap-1.5">${plate[m].map((i, k) => `<button type="button" class="rm px-2 py-1 rounded-full border text-sm ${G[FOODS[i][2]][1]}" data-m="${m}" data-k="${k}" aria-label="Remove ${FOODS[i][1]}">${FOODS[i][0]} ${FOODS[i][1]} ✕</button>`).join('') || '<span class="text-slate-400">empty plate</span>'}</div></div>`).join('')}</div>
      <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><p class="font-bold mb-2">My day in food groups</p>${Object.keys(G).map(k => `<div class="flex items-center gap-2 mb-1"><span class="w-32 text-sm font-semibold">${G[k][0]}</span><span class="h-4 rounded ${G[k][1].split(' ')[0]} border ${G[k][1].split(' ')[1]}" style="width:${cnt[k] * 14}px"></span><span class="text-sm font-bold">${cnt[k]}</span></div>`).join('')}
      <p class="mt-2 font-bold ${miss.length ? 'text-amber-700' : 'text-emerald-700'}" aria-live="polite">${miss.length ? `Not balanced yet: add some ${miss.join(' and ')} foods.` : '🎉 A balanced day with all three groups! Do not forget water and roughage.'}</p></div>`;
    box.querySelectorAll('.meal').forEach(b => b.addEventListener('click', () => { cur = b.dataset.m; draw(); }));
    box.querySelectorAll('.fd').forEach(b => b.addEventListener('click', () => { plate[cur].push(+b.dataset.i); playTone(560, 50); draw(); }));
    box.querySelectorAll('.rm').forEach(b => b.addEventListener('click', () => { plate[b.dataset.m].splice(+b.dataset.k, 1); draw(); }));
    if (!miss.length && !won) { won = true; Juice.cheer('Balanced!'); done(); }
  }
  draw();
};

/* ---------- Weekly weather log (ch12), saved in the browser ---------- */
TASK_WIDGETS.weatherlog = (box, t, done) => {
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const SKY = ['☀️ Sunny', '⛅ Part cloudy', '☁️ Cloudy', '🌧️ Rainy', '⛈️ Storm'], FEEL = ['🥵 Hot', '😊 Warm', '🧥 Cool', '🥶 Cold'], WIND = ['😌 Calm', '🍃 Breeze', '💨 Windy'];
  const log = state.ticks.weatherlog = state.ticks.weatherlog || {};
  const sel = (d, f, list) => `<select class="wl rounded-lg border-2 border-slate-300 bg-white px-2 py-1" data-d="${d}" data-f="${f}" aria-label="${d} ${f}"><option value="">-</option>${list.map(o => `<option ${log[d] && log[d][f] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
  box.innerHTML = `<p class="text-slate-600 mb-3">Copy the weather from the newspaper (or look outside) for each day. Your chart is saved, so you can add a day each morning.</p>
    <div class="overflow-x-auto"><table class="w-full text-left"><thead><tr class="text-sm text-slate-500"><th class="p-1">Day</th><th class="p-1">Sky</th><th class="p-1">Feels</th><th class="p-1">Wind</th></tr></thead><tbody>
    ${DAYS.map(d => `<tr class="border-t border-slate-200"><td class="p-1 font-bold">${d}</td><td class="p-1">${sel(d, 'sky', SKY)}</td><td class="p-1">${sel(d, 'feel', FEEL)}</td><td class="p-1">${sel(d, 'wind', WIND)}</td></tr>`).join('')}</tbody></table></div>
    <p class="msg mt-3 font-bold" aria-live="polite"></p>`;
  const msg = box.querySelector('.msg');
  const upd = () => { const full = DAYS.filter(d => log[d] && log[d].sky && log[d].feel && log[d].wind).length; msg.textContent = full === 7 ? '🎉 Your weekly weather chart is complete!' : `${full}/7 days filled in.`; if (full === 7) done(); };
  box.querySelectorAll('.wl').forEach(s => s.addEventListener('change', () => { (log[s.dataset.d] = log[s.dataset.d] || {})[s.dataset.f] = s.value; saveState(); playTone(560, 50); upd(); }));
  upd();
};

/* ---------- Check-in (look outside) ---------- */
TASK_WIDGETS.checkin = (box, t, done) => {
  box.innerHTML = `<div class="grid sm:grid-cols-2 gap-3 mb-3">${t.fields.map(([l, o], i) => `<fieldset class="rounded-xl border border-slate-200 p-3"><legend class="font-bold px-1">${esc(l)}</legend><div class="flex flex-wrap gap-2">${o.map(x => `<button type="button" class="ci px-3 py-1.5 rounded-full border-2 border-slate-300 bg-white font-semibold" data-f="${i}" aria-pressed="false">${esc(x)}</button>`).join('')}</div></fieldset>`).join('')}</div>
    <p class="msg font-bold text-emerald-700" aria-live="polite"></p>`;
  const pick = {};
  box.querySelectorAll('.ci').forEach(b => b.addEventListener('click', () => {
    box.querySelectorAll(`.ci[data-f="${b.dataset.f}"]`).forEach(x => { x.classList.remove('bg-indigo-600', 'text-white'); x.setAttribute('aria-pressed', 'false'); }); b.classList.add('bg-indigo-600', 'text-white'); b.setAttribute('aria-pressed', 'true'); pick[b.dataset.f] = b.textContent; playTone(520, 50);
    if (Object.keys(pick).length === t.fields.length) { box.querySelector('.msg').textContent = '🌍 Today: ' + t.fields.map(([l], i) => `${l.toLowerCase()} ${pick[i].toLowerCase()}`).join(', ') + '.'; done(); }
  }));
};

/* ---------- Drawing pad ---------- */
TASK_WIDGETS.draw = (box, t, done) => {
  const COLORS = ['#111827', '#ef4444', '#f97316', '#facc15', '#22c55e', '#0ea5e9', '#6366f1', '#ec4899', '#92400e'];
  box.innerHTML = `<p class="font-semibold mb-2">${esc(t.prompt)}</p>
    <div class="flex flex-wrap items-center gap-2 mb-2">${COLORS.map((c, i) => `<button type="button" class="cl w-8 h-8 rounded-full border-4 ${i ? 'border-white' : 'border-indigo-400'} shadow" style="background:${c}" data-c="${c}" aria-label="Colour ${i + 1}"></button>`).join('')}
    <label class="ml-2 text-sm font-semibold">Brush <input type="range" min="2" max="24" value="6" class="sz align-middle"></label>
    <button type="button" class="eraser px-3 py-1.5 rounded-lg border border-slate-300 font-semibold">🧽 Eraser</button><button type="button" class="clear px-3 py-1.5 rounded-lg border border-slate-300 font-semibold">🗑️ Clear</button></div>
    <canvas class="cv w-full rounded-xl border-2 border-slate-300 bg-white" style="touch-action:none;aspect-ratio:16/9" aria-label="Drawing pad"></canvas>
    <div class="flex flex-wrap gap-2 mt-3"><button type="button" class="fin ${BTN_OK}">I finished my drawing ✓</button><a class="dl hidden ${BTN} bg-white border border-slate-300" download="my-drawing.png">⬇️ Save picture</a></div>`;
  const cv = box.querySelector('.cv'), ctx = cv.getContext('2d'); let col = COLORS[0], drawing = false, erase = false, last = null;
  const fit = () => { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = Math.max(300, r.width * d); cv.height = cv.width * 9 / 16; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.lineCap = ctx.lineJoin = 'round'; };
  requestAnimationFrame(fit);
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.addEventListener('pointerdown', e => { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); stroke(last, last); });
  cv.addEventListener('pointermove', e => { if (!drawing) return; const p = pos(e); stroke(last, p); last = p; });
  ['pointerup', 'pointercancel'].forEach(ev => cv.addEventListener(ev, () => { drawing = false; }));
  function stroke(a, b) { ctx.strokeStyle = erase ? '#fff' : col; ctx.lineWidth = box.querySelector('.sz').value * (cv.width / cv.getBoundingClientRect().width); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(b[0] + 0.01, b[1]); ctx.stroke(); }
  box.querySelectorAll('.cl').forEach(b => b.addEventListener('click', () => { col = b.dataset.c; erase = false; box.querySelectorAll('.cl').forEach(x => x.classList.replace('border-indigo-400', 'border-white')); b.classList.replace('border-white', 'border-indigo-400'); }));
  box.querySelector('.eraser').addEventListener('click', () => { erase = true; });
  box.querySelector('.clear').addEventListener('click', () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); });
  box.querySelector('.fin').addEventListener('click', () => { const a = box.querySelector('.dl'); try { a.href = cv.toDataURL('image/png'); a.classList.remove('hidden'); } catch (e) {} Juice.cheer('Beautiful drawing!'); done(); });
};

/* ---------- Label the plant (ch6 Exercise D) ---------- */
TASK_WIDGETS.plantlabel = (box, t, done) => {
  const petals = [0, 60, 120, 180, 240, 300].map(a => `<circle cx="${Math.round(Math.cos(a * Math.PI / 180) * 15)}" cy="${Math.round(Math.sin(a * Math.PI / 180) * 15)}" r="11" fill="#f9a8d4"/>`).join('');
  const PLANT = `<svg viewBox="0 0 320 400" class="w-full max-w-sm mx-auto" role="img" aria-label="A plant with root, stem, branch, leaves, bud, flower and fruit">
    <rect x="0" y="210" width="320" height="190" fill="#e9d8bd"/><path d="M0 210H320" stroke="#a16207" stroke-width="3"/>
    <g stroke="#92400e" stroke-width="6" stroke-linecap="round" fill="none"><path d="M160 210V345"/><path d="M160 250L118 288"/><path d="M160 275L204 305"/><path d="M160 305L122 335"/></g>
    <path d="M160 210V70" stroke="#4d7c0f" stroke-width="12" stroke-linecap="round"/><path d="M160 130Q205 120 240 90" stroke="#4d7c0f" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M160 175Q110 140 78 168Q115 198 160 175Z" fill="#65a30d"/><path d="M240 90Q280 60 302 85Q272 117 240 90Z" fill="#65a30d"/><path d="M160 165Q205 152 236 178Q200 198 160 165Z" fill="#84cc16"/>
    <path d="M160 100Q132 92 122 78" stroke="#4d7c0f" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="117" cy="68" rx="8" ry="12" fill="#ec4899" transform="rotate(-25 117 68)"/>
    <g transform="translate(160 55)">${petals}<circle r="9" fill="#facc15"/></g>
    <path d="M229 99V135" stroke="#4d7c0f" stroke-width="3"/><circle cx="229" cy="149" r="14" fill="#ef4444"/>%M%</svg>`;
  const LEAF = `<svg viewBox="0 0 320 240" class="w-full max-w-sm mx-auto" role="img" aria-label="A leaf with a flat blade, veins and a magnified tiny pore">
    <path d="M30 120Q130 5 270 120Q130 235 30 120Z" fill="#65a30d" stroke="#3f6212" stroke-width="3"/><path d="M30 120H270" stroke="#d9f99d" stroke-width="5"/>
    <path d="M100 120L140 78M100 120L140 162M150 120L190 82M150 120L190 158M200 120L228 96M200 120L228 144" stroke="#d9f99d" stroke-width="3" fill="none"/>
    <line x1="228" y1="86" x2="238" y2="66" stroke="#64748b" stroke-width="2" stroke-dasharray="4"/><circle cx="262" cy="42" r="36" fill="#f0fdf4" stroke="#64748b" stroke-width="3"/>
    <g fill="#16a34a"><ellipse cx="253" cy="42" rx="9" ry="15" /><ellipse cx="271" cy="42" rx="9" ry="15"/></g><ellipse cx="262" cy="42" rx="3" ry="10" fill="#f0fdf4"/>%M%</svg>`;
  const ROUNDS = [
    { title: 'Parts of a plant', svg: PLANT, parts: [['Root', 160, 322], ['Stem', 160, 195], ['Branch', 195, 114], ['Leaf', 110, 168], ['Bud', 117, 68], ['Flower', 207, 42], ['Fruit', 229, 150]] },
    { title: 'Parts of a leaf', svg: LEAF, parts: [['Lamina', 120, 72], ['Vein', 150, 120], ['Stomata', 262, 100]] }
  ];
  let r = 0;
  function show() {
    const R = ROUNDS[r], chips = shuffleArray(R.parts.map(p => p[0])), got = new Set(); let chip = null, mark = null;
    const marks = R.parts.map(([n, x, y], i) => `<g class="mk cursor-pointer" data-i="${i}" tabindex="0" role="button" aria-label="Label ${i + 1}"><circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="#4361ee" stroke-width="3"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="800" fill="#312e81">${i + 1}</text></g>`).join('');
    box.innerHTML = `<p class="text-sm font-semibold text-indigo-700 mb-1">Diagram ${r + 1} of ${ROUNDS.length}: ${R.title}</p><p class="text-slate-600 mb-3">Tap a name, then tap the matching number on the picture.${R.title.includes('leaf') ? ' (The circle shows a tiny part of the leaf, magnified.)' : ''}</p>
      <div class="flex flex-wrap gap-2 mb-3">${chips.map(c => `<button type="button" class="pc ${BTN} bg-white border-2 border-slate-300" data-n="${c}">${c}</button>`).join('')}</div>${R.svg.replace('%M%', marks)}<p class="msg mt-2 font-bold text-center" aria-live="polite"></p>`;
    const msg = box.querySelector('.msg');
    const tryMatch = () => {
      if (chip === null || mark === null) return;
      const [n, x, y] = R.parts[mark];
      if (chip.dataset.n === n) {
        const g = box.querySelector(`.mk[data-i="${mark}"]`), left = x > 160;
        g.querySelector('circle').setAttribute('fill', '#bbf7d0'); g.querySelector('circle').setAttribute('stroke', '#16a34a'); g.style.pointerEvents = 'none';
        g.insertAdjacentHTML('beforeend', `<text x="${left ? x + 19 : x - 19}" y="${y + 5}" text-anchor="${left ? 'start' : 'end'}" font-size="15" font-weight="800" fill="#14532d" stroke="#fff" stroke-width="4" paint-order="stroke">${n}</text>`);
        chip.disabled = true; chip.classList.add('opacity-40'); got.add(n); Juice.cheer(); chip = mark = null; box.querySelectorAll('.pc').forEach(c => c.classList.remove('ring-4', 'ring-indigo-300'));
        if (got.size === R.parts.length) { if (r < ROUNDS.length - 1) { msg.textContent = '✅ Great! Now the leaf...'; setTimeout(() => { r++; show(); }, 900); } else { msg.textContent = '🎉 You labelled it all!'; done(); } }
      } else { shakeEl(chip); Juice.oops(); mark = null; }
    };
    box.querySelectorAll('.pc').forEach(c => c.addEventListener('click', () => { if (c.disabled) return; box.querySelectorAll('.pc').forEach(x => x.classList.remove('ring-4', 'ring-indigo-300')); chip = c; c.classList.add('ring-4', 'ring-indigo-300'); tryMatch(); }));
    box.querySelectorAll('.mk').forEach(g => { const go = () => { mark = +g.dataset.i; if (!chip) Juice.say('Now pick a name!', 'think', 1600); tryMatch(); }; g.addEventListener('click', go); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
  }
  show();
};

/* ---------- Heartbeat (ch8) ---------- */
TASK_WIDGETS.heartbeat = (box, t, done) => {
  const res = {};
  function phase(name, intro) {
    box.innerHTML = `<p class="font-semibold mb-3">${intro}</p><div class="text-center"><button type="button" class="hb text-7xl w-36 h-36 rounded-full bg-rose-50 border-4 border-rose-300 disabled:opacity-50" disabled aria-label="Tap for each heartbeat">❤️</button>
      <p class="text-3xl font-extrabold mt-2"><span class="n">0</span> beats</p><p class="tm text-slate-600 mb-3">Press Start, then tap the heart each time you feel a beat. You have 15 seconds.</p><button type="button" class="st ${BTN_GO}">▶ Start (15 seconds)</button></div>`;
    const hb = box.querySelector('.hb'), nEl = box.querySelector('.n'), tm = box.querySelector('.tm'); let n = 0;
    box.querySelector('.st').addEventListener('click', e => {
      e.target.disabled = true; hb.disabled = false; n = 0; nEl.textContent = 0; let s = 15; tm.textContent = `⏱ ${s} seconds left`;
      const iv = setInterval(() => { s--; tm.textContent = `⏱ ${s} seconds left`; if (s <= 0) { clearInterval(iv); hb.disabled = true; res[name] = n * 4; next(); } }, 1000);
    });
    hb.addEventListener('click', () => { n++; nEl.textContent = n; hb.classList.add('animate-pop'); setTimeout(() => hb.classList.remove('animate-pop'), 300); playTone(300, 60); });
  }
  function next() {
    if (!('jump' in res)) { box.innerHTML = `<p class="text-center text-xl font-bold p-3">🛋️ Resting heart: about ${res.rest} beats in one minute (${res.rest / 4} × 4).</p><div class="text-center"><p class="mb-3">Now jump 50 times! Then press the button.</p><button type="button" class="go ${BTN_OK}">I jumped 50 times! ✓</button></div>`; box.querySelector('.go').addEventListener('click', () => phase('jump', '🏃 After jumping: tap again for every beat you feel.')); return; }
    const faster = res.jump > res.rest;
    box.innerHTML = `<div class="text-center p-3"><p class="text-xl font-bold mb-2">🛋️ Resting: ${res.rest} per minute &nbsp; 🏃 After jumping: ${res.jump} per minute</p>
      <p class="text-lg rounded-xl bg-emerald-50 border border-emerald-300 p-3">${faster ? '🧠 Your heart beats faster after exercise! It pumps more blood, with its oxygen and nutrients, to your busy muscles.' : '🤔 Your heart should beat faster after jumping. Try again: jump a little longer and count right away.'}</p>
      <button type="button" class="again mt-3 px-3 py-1.5 rounded-lg border border-slate-300 font-semibold">Try again</button></div>`;
    box.querySelector('.again').addEventListener('click', () => { delete res.rest; delete res.jump; phase('rest', '🛋️ Sit still for a minute first. Then count your resting heartbeat.'); });
    if (faster) done();
  }
  phase('rest', '🛋️ Sit still for a minute first. Then count your resting heartbeat.');
};

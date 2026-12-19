/* Activities stage: turns every textbook activity / exercise from the syllabus into a playable card.
   Data lives in taskdata1-3.js (TASKS['ch-N'] = { recall, items:[{t,k,type,...}] }), k = index into
   ch.activitiesAndExercises so finishing a card also ticks the Book-work checklist.
   Core widgets here; puzzle widgets (word search, crossword, maze, ...) are in tasks2.js. */
const TASKS = {};
const TASK_WIDGETS = {};
const TASK_ICON = { fill: '✍️', mcq: '🔘', tf: '✅', word: '⌨️', short: '📝', match: '🔗', sort: '🎮', multi: '☑️', order: '🔢', unscramble: '🔤', wordsearch: '🔎', crossword: '🧩', maze: '🌀', balloons: '🎈', obs: '🔍', foodchart: '🍽️', weatherlog: '📅', checkin: '🌤️', draw: '🎨', plantlabel: '🌿', heartbeat: '❤️', steps: '📋', brain: '💭' };
const BTN = 'px-4 py-2 rounded-xl font-bold ';
const BTN_GO = BTN + 'bg-indigo-600 text-white hover:bg-indigo-500';
const BTN_OK = BTN + 'bg-emerald-600 text-white hover:bg-emerald-500';
const normAns = s => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const PAIR_COLORS = ['bg-emerald-100 border-emerald-400', 'bg-sky-100 border-sky-400', 'bg-amber-100 border-amber-400', 'bg-pink-100 border-pink-400', 'bg-violet-100 border-violet-400', 'bg-orange-100 border-orange-400', 'bg-teal-100 border-teal-400', 'bg-lime-100 border-lime-400', 'bg-rose-100 border-rose-400', 'bg-cyan-100 border-cyan-400'];
function shakeEl(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

/* ---- Recall without looking (also used as a slide in Learn) ---- */
function mountRecall(box, ch, done) {
  const r = (TASKS[ch.id] || {}).recall; if (!r) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="rounded-xl border-2 border-fuchsia-300 bg-fuchsia-50 p-4 text-left">
    <p class="font-bold text-fuchsia-800 mb-1">🧠 Recall without looking</p>
    <p class="text-xl font-semibold mb-3">${esc(r.q)}</p>
    <textarea rows="2" class="w-full rounded-lg border border-slate-300 p-2 mb-2" placeholder="Say it out loud or type it here (no peeking at the lesson!)" aria-label="Your answer"></textarea>
    <button type="button" class="peek ${BTN_GO}">Show the answer</button>
    <div class="model hidden mt-3"><p class="rounded-lg bg-white border border-emerald-300 p-3 text-lg">✅ ${esc(r.a)}</p>
    <button type="button" class="got mt-2 ${BTN_OK}">I remembered it! +5 XP</button></div></div>`;
  box.querySelector('.peek').addEventListener('click', e => { box.querySelector('.model').classList.remove('hidden'); e.target.remove(); });
  box.querySelector('.got').addEventListener('click', e => { e.target.disabled = true; e.target.textContent = 'Great memory! ✓'; addXp(5, null, `recall-${ch.id}`); Juice.cheer('Great memory!'); if (done) done(); });
}

/* ---- Core widgets ---- */
TASK_WIDGETS.fill = (box, t, done) => {
  const bank = shuffleArray(t.bank);
  box.innerHTML = `<p class="mb-3 text-slate-600">Word bank: ${bank.map(w => `<span class="inline-block bg-amber-100 border border-amber-300 rounded-full px-3 py-0.5 mr-1 mb-1 font-semibold">${esc(w)}</span>`).join('')}</p>
    <ol class="space-y-3 mb-3">${t.items.map(([s], i) => { const [a, b] = s.split('____'); return `<li class="flex flex-wrap items-center gap-2 text-lg"><span class="font-bold text-slate-500">${i + 1}.</span><span>${esc(a)}</span>
      <select class="fsel rounded-lg border-2 border-slate-300 px-2 py-1 bg-white font-semibold" aria-label="Blank ${i + 1}"><option value="">choose...</option>${bank.map(w => `<option value="${esc(w)}">${esc(w)}</option>`).join('')}</select><span>${esc(b)}</span><span class="fmark text-xl"></span></li>`; }).join('')}</ol>
    <button type="button" class="chk ${BTN_GO}">Check my answers</button><p class="msg mt-2 font-bold" aria-live="polite"></p>`;
  const sels = [...box.querySelectorAll('.fsel')], marks = [...box.querySelectorAll('.fmark')], msg = box.querySelector('.msg');
  box.querySelector('.chk').addEventListener('click', () => {
    let right = 0;
    sels.forEach((s, i) => { const ok = s.value === t.items[i][1]; if (ok) right++; marks[i].textContent = s.value ? (ok ? '✅' : '❌') : '⬜'; s.classList.toggle('border-emerald-500', ok); if (!ok && s.value) shakeEl(s); });
    if (right === sels.length) { msg.className = 'msg mt-2 font-bold text-emerald-700'; msg.textContent = '🎉 All correct!'; Juice.cheer(); done(); }
    else { msg.className = 'msg mt-2 font-bold text-rose-600'; msg.textContent = `${right} of ${sels.length} right. Change the ❌ ones and check again!`; Juice.oops(); }
  });
};

TASK_WIDGETS.mcq = (box, t, done, c) => mountQuiz(box, t.items.map(([q, o]) => ({ q, options: o, answer: 0, explain: `The answer is “${o[0]}”.` })), { keyPrefix: c.key, onFinish: () => done() });
TASK_WIDGETS.tf = (box, t, done, c) => mountQuiz(box, t.items.map(([s, b]) => ({ q: s, options: ['True', 'False'], answer: b ? 0 : 1, explain: b ? 'That is true.' : 'That is false.' })), { keyPrefix: c.key, noShuffle: true, onFinish: () => done() });

TASK_WIDGETS.word = (box, t, done) => {
  const fin = new Set();
  box.innerHTML = `<ol class="space-y-3">${t.items.map(([q], i) => `<li class="rounded-xl border border-slate-200 p-3" data-i="${i}"><p class="font-semibold mb-2">${i + 1}. ${esc(q)}</p>
    <div class="flex flex-wrap gap-2 items-center"><input type="text" autocomplete="off" aria-label="Answer ${i + 1}" class="w rounded-lg border-2 border-slate-300 px-3 py-1.5 text-lg"><button type="button" class="go ${BTN_GO}">Check</button><span class="res font-bold"></span></div></li>`).join('')}</ol>`;
  box.querySelectorAll('li').forEach(li => {
    const i = +li.dataset.i, [, ans, alt = []] = t.items[i], ok = [ans, ...alt].map(normAns), inp = li.querySelector('.w'), res = li.querySelector('.res'); let tries = 0;
    const check = () => {
      if (fin.has(i)) return;
      if (ok.includes(normAns(inp.value))) { fin.add(i); inp.disabled = true; inp.classList.add('bg-emerald-50', 'border-emerald-400'); res.textContent = '✅ Yes!'; res.className = 'res font-bold text-emerald-700'; Juice.cheer(); if (fin.size === t.items.length) done(); }
      else { tries++; shakeEl(inp); Juice.oops();
        if (tries >= 3) { fin.add(i); inp.value = ans; inp.disabled = true; res.textContent = `The answer is “${ans}”.`; res.className = 'res font-bold text-indigo-700'; if (fin.size === t.items.length) done(); }
        else { res.textContent = tries === 2 ? `❌ Hint: it starts with “${ans[0].toUpperCase()}”.` : '❌ Try again!'; res.className = 'res font-bold text-rose-600'; } }
    };
    li.querySelector('.go').addEventListener('click', check); inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  });
};

TASK_WIDGETS.short = (box, t, done) => {
  const got = new Set();
  box.innerHTML = `<p class="text-slate-600 mb-3">Say or write your answer first. Then peek at the model answer.</p>` + t.items.map(([q, a], i) => `<div class="rounded-xl border border-slate-200 p-4 mb-3"><p class="font-bold mb-2">${i + 1}. ${esc(q)}</p>
    <textarea rows="2" class="w-full rounded-lg border border-slate-300 p-2 mb-2" placeholder="Write your answer here..." aria-label="Your answer ${i + 1}"></textarea>
    <button type="button" class="peek px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold">Show model answer</button>
    <div class="model hidden mt-2"><p class="rounded-lg bg-emerald-50 border border-emerald-300 p-3">✅ ${esc(a)}</p>
    <button type="button" class="gotit mt-2 px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold" data-i="${i}">My answer was good! ✓</button></div></div>`).join('');
  box.querySelectorAll('.peek').forEach(b => b.addEventListener('click', () => { b.nextElementSibling.classList.remove('hidden'); b.remove(); }));
  box.querySelectorAll('.gotit').forEach(b => b.addEventListener('click', () => { b.disabled = true; b.textContent = 'Nice! ✓'; got.add(b.dataset.i); Juice.cheer(); if (got.size === t.items.length) done(); }));
};

TASK_WIDGETS.match = (box, t, done) => {
  const L = t.pairs.map(p => p[0]), R = shuffleArray(t.pairs.map(p => p[1])), ans = Object.fromEntries(t.pairs);
  let sel = null, n = 0;
  box.innerHTML = `<p class="text-slate-600 mb-3">Tap one on the left, then tap its partner on the right.</p>
    <div class="grid grid-cols-2 gap-x-4 gap-y-2"><div class="space-y-2">${L.map((l, i) => `<button type="button" class="ml w-full text-left px-3 py-2.5 rounded-xl border-2 border-slate-300 bg-white font-semibold" data-i="${i}">${esc(l)}</button>`).join('')}</div>
    <div class="space-y-2">${R.map((r, i) => `<button type="button" class="mr w-full text-left px-3 py-2.5 rounded-xl border-2 border-slate-300 bg-white font-semibold" data-i="${i}">${esc(r)}</button>`).join('')}</div></div>`;
  const ls = [...box.querySelectorAll('.ml')], rs = [...box.querySelectorAll('.mr')];
  ls.forEach(b => b.addEventListener('click', () => { if (b.disabled) return; ls.forEach(x => x.classList.remove('ring-4', 'ring-indigo-300')); sel = b; b.classList.add('ring-4', 'ring-indigo-300'); playTone(500, 60); }));
  rs.forEach(b => b.addEventListener('click', () => {
    if (b.disabled) return; if (!sel) { Juice.say('Tap an item on the left first!', 'think', 1800); return; }
    if (ans[L[+sel.dataset.i]] === R[+b.dataset.i]) {
      const col = PAIR_COLORS[n % PAIR_COLORS.length]; n++;
      [sel, b].forEach(x => { x.disabled = true; x.className = x.className.replace('border-slate-300', '').replace('bg-white', '') + ' ' + col; x.classList.remove('ring-4', 'ring-indigo-300'); });
      sel = null; Juice.cheer(); if (n === L.length) done();
    } else { shakeEl(b); shakeEl(sel); Juice.oops(); }
  }));
};

TASK_WIDGETS.sort = (box, t, done, c) => mountSorter(box, c.ch, () => done(), { title: t.t, map: t.map, emoji: t.emoji, tag: c.idx });

TASK_WIDGETS.multi = (box, t, done) => {
  const opts = shuffleArray(t.options), on = new Set();
  box.innerHTML = `<p class="font-semibold mb-3">${esc(t.prompt)}</p><div class="flex flex-wrap gap-2 mb-3">${opts.map((o, i) => `<button type="button" class="opt px-4 py-2 rounded-xl border-2 border-slate-300 bg-white font-semibold" aria-pressed="false" data-i="${i}">${esc(o[0])}</button>`).join('')}</div>
    <button type="button" class="chk ${BTN_GO}">Check</button><p class="msg mt-2 font-bold" aria-live="polite"></p>`;
  const bs = [...box.querySelectorAll('.opt')], msg = box.querySelector('.msg');
  bs.forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); b.setAttribute('aria-pressed', on.has(i)); b.classList.toggle('bg-indigo-100', on.has(i)); b.classList.toggle('border-indigo-500', on.has(i)); b.classList.remove('bg-rose-100', 'border-rose-400'); playTone(480, 50); }));
  box.querySelector('.chk').addEventListener('click', () => {
    let wrong = 0;
    bs.forEach((b, i) => { const bad = on.has(i) !== opts[i][1]; if (bad) { wrong++; b.classList.add('bg-rose-100', 'border-rose-400'); shakeEl(b); } else if (opts[i][1]) { b.classList.add('bg-emerald-100', 'border-emerald-400'); } });
    if (!wrong) { msg.className = 'msg mt-2 font-bold text-emerald-700'; msg.textContent = '🎉 Perfect choices!'; Juice.cheer(); done(); }
    else { msg.className = 'msg mt-2 font-bold text-rose-600'; msg.textContent = `${wrong} to fix. Red ones are wrong: tap them to change your mind!`; Juice.oops(); }
  });
};

TASK_WIDGETS.order = (box, t, done) => {
  const steps = shuffleArray(t.steps); let next = 0;
  box.innerHTML = `<p class="text-slate-600 mb-3">Tap the steps in the right order.</p>
    <div class="grid sm:grid-cols-2 gap-4"><div class="pool space-y-2">${steps.map(s => `<button type="button" class="stp w-full text-left px-3 py-2.5 rounded-xl border-2 border-slate-300 bg-white font-semibold">${esc(s)}</button>`).join('')}</div>
    <ol class="out space-y-2 min-h-[4rem] rounded-xl border-2 border-dashed border-indigo-300 p-3 bg-indigo-50/50 list-decimal list-inside"></ol></div>`;
  box.querySelectorAll('.stp').forEach(b => b.addEventListener('click', () => {
    if (b.textContent === t.steps[next]) { b.disabled = true; b.classList.add('opacity-40'); box.querySelector('.out').insertAdjacentHTML('beforeend', `<li class="font-semibold text-emerald-800">${esc(b.textContent)}</li>`); next++; Juice.cheer(); if (next === t.steps.length) done(); }
    else { shakeEl(b); Juice.oops(`Not yet. Which step comes ${next === 0 ? 'first' : 'next'}?`); }
  }));
};

TASK_WIDGETS.unscramble = (box, t, done) => {
  let i = 0;
  const scramble = tok => { let a = shuffleArray(tok), k = 0; while (a.join('|') === tok.join('|') && tok.length > 1 && k++ < 12) a = shuffleArray(tok); return a; };
  function show() {
    const [ans, hint] = t.items[i], words = /\s/.test(ans.trim()), tok = words ? ans.trim().split(/\s+/) : ans.toUpperCase().split(''), pool = scramble(tok), picked = [];
    box.innerHTML = `<p class="text-sm font-semibold text-indigo-700 mb-1">Puzzle ${i + 1} of ${t.items.length}</p><p class="mb-3 text-slate-700"><strong>Clue:</strong> ${esc(hint)}</p>
      <div class="ans min-h-[3.2rem] flex flex-wrap gap-1.5 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 p-2 mb-3" aria-live="polite"></div>
      <div class="pool flex flex-wrap gap-2 mb-3">${pool.map((p, k) => `<button type="button" class="tk px-3 py-2 rounded-xl border-2 border-slate-300 bg-white font-extrabold text-xl" data-k="${k}">${esc(p)}</button>`).join('')}</div>
      <button type="button" class="clr px-3 py-1.5 rounded-lg border border-slate-300 font-semibold">↩ Start again</button><p class="msg mt-2 font-bold"></p>`;
    const out = box.querySelector('.ans'), msg = box.querySelector('.msg'), tks = [...box.querySelectorAll('.tk')];
    const redraw = () => { out.innerHTML = picked.map(k => `<span class="px-3 py-2 rounded-xl bg-white border-2 border-indigo-300 font-extrabold text-xl">${esc(pool[k])}</span>`).join(''); };
    tks.forEach(b => b.addEventListener('click', () => {
      picked.push(+b.dataset.k); b.disabled = true; b.classList.add('opacity-30'); redraw(); playTone(520, 50);
      if (picked.length === pool.length) {
        const got = picked.map(k => pool[k]).join(words ? ' ' : '');
        if (normAns(got) === normAns(ans)) { out.classList.add('bg-emerald-100'); msg.textContent = `✅ ${words ? ans : ans.toUpperCase()}!`; msg.className = 'msg mt-2 font-bold text-emerald-700'; Juice.cheer(); setTimeout(() => { if (++i < t.items.length) show(); else { box.innerHTML = '<p class="text-xl font-bold text-emerald-700 text-center p-4">🎉 All unscrambled!</p>'; done(); } }, 900); }
        else { shakeEl(out); msg.textContent = '❌ Not quite. Try again!'; msg.className = 'msg mt-2 font-bold text-rose-600'; Juice.oops(); setTimeout(reset, 700); }
      }
    }));
    const reset = () => { picked.length = 0; tks.forEach(b => { b.disabled = false; b.classList.remove('opacity-30'); }); redraw(); msg.textContent = ''; };
    box.querySelector('.clr').addEventListener('click', reset);
  }
  show();
};

TASK_WIDGETS.steps = (box, t, done, c) => {
  const keyOf = i => `step-${c.ch.id}-${c.idx}-${i}`;
  box.innerHTML = `${t.note ? `<p class="mb-3 rounded-lg bg-amber-50 border border-amber-200 p-3">💡 ${esc(t.note)}</p>` : ''}<p class="text-slate-600 mb-2">Tick each step when you finish it.</p>
    <ul class="space-y-2 mb-3">${t.steps.map((s, i) => `<li><label class="flex gap-3 items-start cursor-pointer"><input type="checkbox" class="stp mt-1.5 w-5 h-5" data-i="${i}" ${state.ticks[keyOf(i)] ? 'checked' : ''}><span class="text-lg">${esc(s)}</span></label></li>`).join('')}</ul>
    <p class="msg font-bold text-emerald-700" aria-live="polite"></p>`;
  const cbs = [...box.querySelectorAll('.stp')], msg = box.querySelector('.msg');
  const upd = () => { if (cbs.every(x => x.checked)) { msg.textContent = '🎉 You did it all!'; done(); } else msg.textContent = ''; };
  cbs.forEach(cb => cb.addEventListener('change', () => { state.ticks[keyOf(cb.dataset.i)] = cb.checked; saveState(); if (cb.checked) playTone(600, 70); upd(); }));
  if (cbs.length && cbs.every(x => x.checked)) msg.textContent = '🎉 You did it all!';
};

TASK_WIDGETS.brain = (box, t, done) => {
  box.innerHTML = `<p class="text-xl font-semibold mb-3">${esc(t.q)}</p>
    <textarea rows="3" class="w-full rounded-lg border border-slate-300 p-2 mb-2" placeholder="Write or say your ideas first..." aria-label="Your ideas"></textarea>
    <button type="button" class="peek ${BTN_GO}">Show ideas to think about</button>
    <div class="model hidden mt-3"><ul class="list-disc pl-6 space-y-1 rounded-lg bg-emerald-50 border border-emerald-300 p-3 pl-9">${t.ideas.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <button type="button" class="got mt-3 ${BTN_OK}">I thought about it! ✓</button></div>`;
  box.querySelector('.peek').addEventListener('click', e => { box.querySelector('.model').classList.remove('hidden'); e.target.remove(); });
  box.querySelector('.got').addEventListener('click', e => { e.target.disabled = true; e.target.textContent = 'Great thinking! ✓'; Juice.cheer(); done(); });
};

/* ---- The Activities stage ---- */
function mountTasks(mount, ch, onDone) {
  const T = TASKS[ch.id];
  if (!T) { mount.innerHTML = '<p class="p-6 text-center text-slate-600">No activities here yet.</p>'; onDone && onDone(); return; }
  const done = state.tasksDone[ch.id] = state.tasksDone[ch.id] || {};
  const items = T.items, total = items.length + 1;
  const isDone = i => !!done[i === 'r' ? 'r' : i];
  const count = () => Object.keys(done).length;
  mount.innerHTML = `<section class="rounded-2xl border-2 border-indigo-200 bg-white p-5 sm:p-6 card-shadow">
    <div class="flex flex-wrap items-center justify-between gap-2 mb-1"><h2 class="text-2xl font-bold kid-title">🧩 Activities &amp; Exercises</h2><span id="tkProg" class="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold text-sm"></span></div>
    <p class="text-slate-600 mb-4">Every activity from the book, made playable. Open a card, do it, and earn XP. Do them in any order!</p>
    <div id="tkList" class="space-y-3"></div></section>`;
  const list = mount.querySelector('#tkList'), prog = mount.querySelector('#tkProg');
  const cards = [{ id: 'r', title: 'Recall without looking', icon: '🧠', recall: true }, ...items.map((t, i) => ({ id: i, title: t.t, icon: t.icon || TASK_ICON[t.type] || '⭐', t }))];
  list.innerHTML = cards.map((c, n) => `<article class="rounded-xl border-2 border-slate-200 bg-white" data-id="${c.id}">
    <button type="button" class="hd w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl hover:bg-slate-50" aria-expanded="false">
      <span class="text-2xl" aria-hidden="true">${c.icon}</span><span class="flex-1"><span class="block text-sm text-slate-500 font-semibold">Activity ${n + 1}</span><span class="block text-lg font-bold">${esc(c.title)}</span></span>
      <span class="st text-sm font-bold px-2.5 py-1 rounded-full"></span></button>
    <div class="bd hidden px-4 pb-4"></div></article>`).join('');
  function paint() {
    prog.textContent = `${count()}/${total} done`;
    list.querySelectorAll('article').forEach(a => {
      const id = a.dataset.id === 'r' ? 'r' : +a.dataset.id, ok = isDone(id), st = a.querySelector('.st');
      st.textContent = ok ? '✓ Done' : 'Open'; st.className = 'st text-sm font-bold px-2.5 py-1 rounded-full ' + (ok ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-50 text-indigo-700');
      a.classList.toggle('border-emerald-300', ok);
    });
  }
  function finish(id, t) {
    if (done[id]) return;
    done[id] = 1; saveState();
    if (t) [].concat(t.k).forEach(k => { state.ticks[`${ch.id}-${k}`] = true; });
    addXp(10, null, `task-${ch.id}-${id}`); paint();
    if (count() === total) { addXp(30, 'All activities complete!', `tasks-${ch.id}`); Juice.win('You finished every activity!'); onDone && onDone(); }
  }
  list.querySelectorAll('article').forEach(a => {
    const id = a.dataset.id === 'r' ? 'r' : +a.dataset.id, hd = a.querySelector('.hd'), bd = a.querySelector('.bd'); let built = false;
    hd.addEventListener('click', () => {
      const open = bd.classList.toggle('hidden') === false; hd.setAttribute('aria-expanded', open);
      if (open && !built) {
        built = true;
        if (id === 'r') mountRecall(bd, ch, () => finish('r'));
        else {
          const t = items[id], w = TASK_WIDGETS[t.type];
          if (t.intro) bd.innerHTML = `<p class="mb-3 text-slate-600">${esc(t.intro)}</p><div class="wg"></div>`; else bd.innerHTML = '<div class="wg"></div>';
          try { w(bd.querySelector('.wg'), t, () => finish(id, t), { ch, idx: id, key: `${ch.id}-t${id}` }); } catch (e) { console.error(e); bd.innerHTML = '<p class="text-rose-600">Sorry, this activity could not load.</p>'; }
        }
      }
    });
  });
  paint();
  if (count() === total) onDone && onDone();
}

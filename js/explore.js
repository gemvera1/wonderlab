/* Explore (facts, riddles, home experiment) and Book practice (Exercise A / B / C). Content lives in EXTRA. */
function extraQuizItems(ch) {
  const x = EXTRA[ch.id]; if (!x) return { a: [], b: [] };
  return {
    a: x.A.map(([q, o]) => ({ q, options: o, answer: 0, explain: `The answer is “${o[0]}”.` })),
    b: x.B.map(([s, t]) => ({ q: `True or false? ${s}`, options: ['True', 'False'], answer: t ? 0 : 1, explain: t ? 'That is true.' : 'That is false.' }))
  };
}

function mountExplore(mount, ch, onDone) {
  const x = EXTRA[ch.id];
  if (!x) { mount.innerHTML = ''; onDone && onDone(); return; }
  const h = x.home, card = 'rounded-2xl border-2 p-5 sm:p-6 card-shadow mb-6';
  mount.innerHTML = `
    <section class="${card} border-amber-200 bg-amber-50/70">
      <h2 class="text-2xl font-bold kid-title mb-1">🤯 Did you know?</h2><p class="text-slate-600 mb-3">Tap a card to reveal a fun fact.</p>
      <div class="grid sm:grid-cols-2 gap-3">${x.facts.map((f, i) => `<button type="button" class="fact text-left rounded-xl border-2 border-amber-300 bg-white p-4 font-semibold hover:bg-amber-100" data-i="${i}"><span class="mask">🎁 Fact ${i + 1}: tap to open!</span><span class="txt hidden">${esc(f)}</span></button>`).join('')}</div>
    </section>
    <section class="${card} border-sky-200 bg-sky-50/70">
      <h2 class="text-2xl font-bold kid-title mb-1">🧩 Riddle time</h2><p class="text-slate-600 mb-3">Think first, then check your answer.</p>
      <div class="grid sm:grid-cols-2 gap-3">${x.riddles.map(([q, a], i) => `<div class="rounded-xl border-2 border-sky-300 bg-white p-4"><p class="font-semibold mb-3">${esc(q)}</p>
        <button type="button" class="riddle px-3 py-1.5 rounded-lg bg-sky-600 text-white font-bold" data-i="${i}">Show answer</button><p class="ans hidden mt-2 font-bold text-emerald-700">✅ ${esc(a)}</p></div>`).join('')}</div>
    </section>
    <section class="${card} border-emerald-200 bg-emerald-50/70">
      <h2 class="text-2xl font-bold kid-title mb-1">🏠 Try it at home: ${esc(h.t)}</h2>
      <p class="text-sm text-slate-600 mb-3">Ask a grown-up to help you. Tick each step as you do it.</p>
      <p class="mb-2"><strong>You need:</strong> ${h.mats.map(m => `<span class="inline-block bg-white border border-emerald-200 rounded-full px-3 py-0.5 mr-1 mb-1">${esc(m)}</span>`).join('')}</p>
      <ol class="space-y-2 mb-3">${h.steps.map((s, i) => `<li><label class="flex gap-3 items-start cursor-pointer"><input type="checkbox" class="hstep mt-1.5 w-5 h-5" data-i="${i}"><span class="text-lg">${esc(s)}</span></label></li>`).join('')}</ol>
      <button type="button" id="whyBtn" class="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold">What did we learn?</button>
      <p id="whyHome" class="hidden mt-3 rounded-xl bg-white border border-emerald-300 p-3 text-lg">🧠 ${esc(h.why)}</p>
    </section>
    <div class="text-center"><button type="button" id="expDone" class="px-6 py-3 rounded-xl bg-indigo-600 text-white font-extrabold text-lg">I explored it all! 🎉</button></div>`;
  mount.querySelectorAll('.fact').forEach(b => b.addEventListener('click', () => {
    b.querySelector('.mask').classList.add('hidden'); b.querySelector('.txt').classList.remove('hidden');
    addXp(2, null, `fact-${ch.id}-${b.dataset.i}`); playTone(600, 70);
  }));
  mount.querySelectorAll('.riddle').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelector('.ans').classList.remove('hidden'); b.remove(); addXp(3, null, `riddle-${ch.id}`); Juice.cheer('Riddle solved!');
  }));
  mount.querySelectorAll('.hstep').forEach(c => c.addEventListener('change', () => { if (c.checked) playTone(560, 60); }));
  document.getElementById('whyBtn').addEventListener('click', () => { document.getElementById('whyHome').classList.remove('hidden'); addXp(5, null, `home-${ch.id}`); });
  document.getElementById('expDone').addEventListener('click', () => { addXp(15, 'Explorer!', `explore-${ch.id}`); Juice.win('What a curious scientist!'); onDone && onDone(); });
}

/* Book practice: A = fill the blank, B = true/false, C = short answers with model answers. */
function mountPractice(mount, ch, onDone) {
  const x = EXTRA[ch.id]; if (!x) { mount.innerHTML = ''; onDone && onDone(); return; }
  const items = extraQuizItems(ch), doneSet = new Set();
  const check = () => { if (doneSet.size === 3) { addXp(25, 'Book practice complete!', `practice-${ch.id}`); Juice.win('Exercises A, B and C done!'); onDone && onDone(); } };
  const tabs = [['A', 'Exercise A: fill in the blanks'], ['B', 'Exercise B: true or false'], ['C', 'Exercise C: short answers']];
  let cur = 'A';
  function draw() {
    mount.innerHTML = `<section class="rounded-2xl border-2 border-indigo-200 bg-white p-5 sm:p-6 card-shadow">
      <h2 class="text-2xl font-bold kid-title mb-3">📝 Book practice</h2>
      <div class="flex flex-wrap gap-2 mb-4">${tabs.map(([k, t]) => `<button type="button" data-t="${k}" class="ptab px-4 py-2 rounded-xl font-bold ${k === cur ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-300'}">${doneSet.has(k) ? '✓ ' : ''}${t}</button>`).join('')}</div>
      <div id="pBody"></div></section>`;
    mount.querySelectorAll('.ptab').forEach(b => b.addEventListener('click', () => { cur = b.dataset.t; draw(); }));
    const body = document.getElementById('pBody');
    if (cur === 'A') mountQuiz(body, items.a, { keyPrefix: `exA-${ch.id}`, onFinish: () => { doneSet.add('A'); check(); } });
    else if (cur === 'B') mountQuiz(body, items.b, { keyPrefix: `exB-${ch.id}`, noShuffle: true, onFinish: () => { doneSet.add('B'); check(); } });
    else {
      const got = new Set();
      body.innerHTML = `<p class="text-slate-600 mb-3">Say or write your answer first. Then peek at the model answer.</p>` +
        x.C.map(([q, a], i) => `<div class="rounded-xl border border-slate-200 p-4 mb-3"><p class="font-bold mb-2">${i + 1}. ${esc(q)}</p>
          <textarea rows="2" class="w-full rounded-lg border border-slate-300 p-2 mb-2" placeholder="Write your answer here..." aria-label="Your answer"></textarea>
          <button type="button" class="peek px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold" data-i="${i}">Show model answer</button>
          <div class="model hidden mt-2"><p class="rounded-lg bg-emerald-50 border border-emerald-300 p-3">✅ ${esc(a)}</p>
          <button type="button" class="gotit mt-2 px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold" data-i="${i}">My answer was good! +5 XP</button></div></div>`).join('');
      body.querySelectorAll('.peek').forEach(b => b.addEventListener('click', () => { b.nextElementSibling.classList.remove('hidden'); b.remove(); }));
      body.querySelectorAll('.gotit').forEach(b => b.addEventListener('click', () => {
        b.disabled = true; b.textContent = 'Nice! ✓'; got.add(b.dataset.i); addXp(5, null, `exC-${ch.id}-${b.dataset.i}`); Juice.cheer();
        if (got.size === x.C.length) { doneSet.add('C'); check(); }
      }));
    }
  }
  draw();
}

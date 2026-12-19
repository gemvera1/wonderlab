/* Sorting game built from LAB_DATA (item -> correct group). Tap-then-tap, or drag and drop. */
const ITEM_EMOJI = {
  cow:'🐄', lion:'🦁', bear:'🐻', butterfly:'🦋', frog:'🐸', milk:'🥛', rice:'🍚', apple:'🍎', egg:'🥚', potato:'🥔', carrot:'🥕',
  cotton:'☁️', nylon:'🧵', wool:'🐑', polyester:'👕', silk:'🐛', rayon:'🧶', brick:'🧱', air:'💨', ice:'🧊', petrol:'⛽', steam:'♨️',
  dog:'🐕', rock:'🪨', tree:'🌳', 'toy car':'🚗', bird:'🐦', book:'📖', spinach:'🥬', rose:'🌹', mango:'🥭', wheat:'🌾',
  eagle:'🦅', hummingbird:'🐦', woodpecker:'🪶', duck:'🦆', sparrow:'🐤', kingfisher:'🐟', heart:'❤️', lungs:'🫁', brain:'🧠',
  stomach:'🍽️', kidneys:'🫘', bones:'🦴', sun:'☀️', moon:'🌙', 'electric bulb':'💡', table:'🪑', watermelon:'🍉', cauliflower:'🥦',
  raincoat:'🧥', umbrella:'☂️', 'smoke from vehicles':'🚗', 'loud horn':'📯', 'garbage in river':'🗑️', 'plastic on soil':'🛍️',
  'kicking a ball':'⚽', 'opening a drawer':'🗄️', 'bending a rod':'🔧', 'squeezing a sponge':'🧽'
};

function mountSorter(mount, ch, onDone, custom) {
  const rounds = custom ? [custom] : (LAB_DATA[ch.id] || []);
  const tag = custom ? 't' + custom.tag : '';
  if (custom && custom.emoji) Object.entries(custom.emoji).forEach(([k, v]) => { ITEM_EMOJI[k.toLowerCase()] = v; });
  if (!rounds.length) { mount.innerHTML = ''; return; }
  let r = 0;

  function draw() {
    const { title, map } = rounds[r];
    const items = shuffleArray(Object.keys(map));
    const cats = [...new Set(Object.values(map))];
    const misses = {};
    let selected = null, done = 0;

    mount.innerHTML = `
      <section class="rounded-2xl border-2 border-indigo-200 bg-indigo-50/70 p-5 mb-8 card-shadow">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900 kid-title">🎮 ${esc(title || 'Sorting Lab')}${rounds.length > 1 ? ` (round ${r + 1}/${rounds.length})` : ''}</h2>
          <span id="sortProgress" class="px-3 py-1 rounded-full bg-white border border-indigo-200 text-indigo-700 font-bold text-sm">0/${items.length}</span>
        </div>
        <p class="text-slate-600 mb-4">Tap an item, then tap where it belongs. You can drag it too!</p>
        <div id="sortBuckets" class="grid gap-3 mb-5" style="grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr))">
          ${cats.map(c => `<div class="bucket" role="button" tabindex="0" data-cat="${esc(c)}" aria-label="Group: ${esc(c)}">
            <div class="font-bold text-indigo-900 kid-title">${esc(c)}</div><div class="bucket-items"></div></div>`).join('')}
        </div>
        <div id="sortTray" class="flex flex-wrap gap-2 justify-center p-3 rounded-xl bg-white/70 border border-indigo-100 min-h-[3.5rem]">
          ${items.map(it => `<button type="button" class="chip" draggable="true" data-item="${esc(it)}">${ITEM_EMOJI[it.toLowerCase()] || '🔹'} ${esc(it)}</button>`).join('')}
        </div>
        <div id="sortDone" class="hidden mt-4 text-center"></div>
      </section>`;

    const chips = [...mount.querySelectorAll('.chip')];
    const chipOf = it => chips.find(c => c.dataset.item === it);

    function place(chip, bucket) {
      const it = chip.dataset.item;
      if (chip.classList.contains('placed')) return;
      if (map[it] === bucket.dataset.cat) {
        chip.classList.remove('selected'); chip.classList.add('placed'); chip.draggable = false; chip.disabled = true;
        bucket.querySelector('.bucket-items').appendChild(chip);
        selected = null; done++;
        document.getElementById('sortProgress').textContent = `${done}/${items.length}`;
        addXp(5, null, `lab-${ch.id}${tag}-${r}-${it}`);
        Juice.cheer();
        if (done === items.length) finish();
      } else {
        misses[it] = (misses[it] || 0) + 1;
        chip.classList.remove('shake'); void chip.offsetWidth; chip.classList.add('shake');
        const hint = misses[it] >= 2 ? `Hint: the group starts with “${map[it].slice(0, 2)}…”` : null;
        Juice.oops(hint);
      }
    }
    function finish() {
      addXp(20, 'Lab complete!', `lab-done-${ch.id}${tag}-${r}`);
      Juice.win("Sorted them all! Amazing!"); if (onDone) onDone();
      const box = document.getElementById('sortDone');
      box.classList.remove('hidden');
      const more = r < rounds.length - 1;
      box.innerHTML = `<p class="text-lg font-bold text-emerald-700 mb-2">🎉 All sorted!</p>
        <button id="sortNext" type="button" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold">${more ? 'Next round' : 'Play again'}</button>
        <p class="mt-2 text-slate-600">${more || custom ? '' : 'Now discover the cards below and take the challenge!'}</p>`;
      document.getElementById('sortNext').addEventListener('click', () => { r = more ? r + 1 : 0; draw(); });
    }

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        if (chip.classList.contains('placed')) return;
        chips.forEach(c => c.classList.remove('selected'));
        selected = chip; chip.classList.add('selected'); playTone(500, 60);
      });
      chip.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', chip.dataset.item); selected = chip; });
    });
    mount.querySelectorAll('.bucket').forEach(b => {
      const go = () => { if (selected) place(selected, b); else Juice.say('Pick an item first!', 'think', 1800); };
      b.addEventListener('click', go);
      b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      b.addEventListener('dragover', e => { e.preventDefault(); b.classList.add('over'); });
      b.addEventListener('dragleave', () => b.classList.remove('over'));
      b.addEventListener('drop', e => {
        e.preventDefault(); b.classList.remove('over');
        const chip = chipOf(e.dataTransfer.getData('text/plain'));
        if (chip) place(chip, b);
      });
    });
  }
  draw();
}

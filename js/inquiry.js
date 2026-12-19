/* Predict -> Experiment -> Observe -> Explain (POE) for every chapter.
   Data format: pred[0] and claims[0] are the CORRECT ones (shuffled when shown). */
const INQUIRY = {
 'ch-1': { q: 'A bear is hungry! What do you think a bear eats?',
  pred: ['Both plants and animals', 'Only plants', 'Only meat'],
  trials: [['🐄','Give grass to a cow','Munch munch! The cow eats it happily.'], ['🐄','Give meat to a cow','The cow turns away. Cows do not eat meat.'], ['🦁','Give meat to a lion','Chomp! The lion loves it.'], ['🐻','Give berries and fish to a bear','The bear eats both! It enjoys plants and animals.']],
  claims: ['Bears are omnivores because they eat both plants and animals.', 'Bears are herbivores because they eat only plants.', 'Bears are carnivores because they eat only meat.'],
  why: 'Herbivores eat plants, carnivores eat animals, and omnivores (bears, crows, humans) eat both.' },
 'ch-2': { q: 'You want strong muscles. Which food helps your body grow and repair?',
  pred: ['Egg', 'Rice', 'Apple'],
  trials: [['🍚','Eat rice before a race','Energy! Rice gives you power to run and play.'], ['🥚','Eat an egg','Strong! Eggs have proteins that build and repair your body.'], ['🍎','Eat an apple','Healthy! Fruits have vitamins that protect you from diseases.'], ['🥕','Eat a carrot','Great! Vegetables protect your body too.']],
  claims: ['Egg is a body-building food because proteins build the body.', 'Egg is an energy-giving food because it has starch.', 'Egg is a protective food because it has water.'],
  why: 'Proteins build and repair the body, carbohydrates and fats give energy, and vitamins and minerals protect us from diseases.' },
 'ch-3': { q: 'It is raining! Which cloth soaks up the most water?',
  pred: ['Cotton', 'Nylon', 'They soak up the same'],
  trials: [['👕','Pour water on a cotton shirt','Whoosh! It soaks in. Cotton absorbs water.'], ['☂️','Pour water on a nylon umbrella','Water rolls off in drops. Nylon does not soak it up.'], ['🧶','Pour water on a wool sweater','It soaks up water and gets heavy. Wool comes from sheep.'], ['👗','Pour water on polyester cloth','Drops stay on top and it dries fast. Polyester is made in factories.']],
  claims: ['Cotton is a natural fibre from plants and it absorbs water well.', 'Nylon soaks up water because it comes from plants.', 'Cotton does not soak up water because it is made in a factory.'],
  why: 'Natural fibres like cotton, wool and silk come from plants and animals. Synthetic fibres like nylon and polyester are made by people.' },
 'ch-4': { q: 'What happens to an ice cube if we warm it?',
  pred: ['It melts into water', 'It stays ice forever', 'It turns into a rock'],
  trials: [['🧊','Warm the ice cube','It melts! Solid ice turns into liquid water.'], ['♨️','Heat the water (with an adult)','Steam rises! Liquid water turns into a gas.'], ['🥛','Pour milk into a glass','It takes the shape of the glass. Liquids have no shape of their own.'], ['🧱','Look at a brick','It always keeps its own shape. Solids have a fixed shape.']],
  claims: ['Heat changes ice (a solid) into water (a liquid).', 'Heat changes ice into a gas straight away.', 'Ice melts because it gets heavier.'],
  why: 'Solids keep their shape, liquids take the shape of their container, and gases spread everywhere. Heating or cooling can change one state into another.' },
 'ch-5': { q: 'A toy car can move. Is it a living thing?',
  pred: ['No, it is non-living', 'Yes, because it moves', 'Yes, because it has wheels'],
  trials: [['🐕','Does the dog eat, breathe and grow?','Yes to all! The dog is living.'], ['🪨','Does a rock eat, breathe or grow?','No! Nothing happens. A rock is non-living.'], ['🌳','Does the tree grow and make seeds?','Yes! Plants grow and make new plants. Living!'], ['🚗','Does the toy car need food or air?','No! It only moves when pushed or with a battery. Non-living.']],
  claims: ['Living things need food and air, grow and have young ones, so the toy car is non-living.', 'Anything that moves is living.', 'Only animals are living things.'],
  why: 'Living things need food, air and water, grow and have young ones. Non-living things do not.' },
 'ch-6': { q: 'Which part of a plant drinks water from the soil?',
  pred: ['Root', 'Leaf', 'Flower'],
  trials: [['🌿','Put a plant in red-coloured water','After a day the stem and leaves turn pink! The stem carries water up.'], ['🥕','Look at a carrot','A carrot is a root! Roots hold the plant and take in water.'], ['🍃','Put a plant in the sunshine','Leaves use sunlight to make food for the plant.'], ['🌹','Look at a rose','The flower helps make seeds and fruits.']],
  claims: ['Roots take in water and hold the plant in the soil.', 'Leaves take in water from the soil.', 'Flowers take in water from the soil.'],
  why: 'Roots take in water, the stem carries it up, leaves make food and flowers make seeds.' },
 'ch-7': { q: 'Which beak is best for tearing meat?',
  pred: ['A hooked beak', 'A flat beak', 'A long thin beak'],
  trials: [['🦅','The eagle eats meat','Rip! The hooked beak tears meat easily.'], ['🐦','The hummingbird sips nectar','The long thin beak reaches deep into the flower.'], ['🪶','The woodpecker taps a tree','Tap tap! The strong chisel beak digs into wood.'], ['🦆','The duck eats water plants','The flat beak scoops food from the water.']],
  claims: ['A bird beak has the right shape for the food the bird eats.', 'All birds have the same kind of beak.', 'Birds change their beaks every season.'],
  why: 'Each bird has a beak that suits its food: hooked for meat, long for nectar, chisel for wood and flat for water plants.' },
 'ch-8': { q: 'What happens to your heartbeat after you jump 20 times?',
  pred: ['It beats faster', 'It beats slower', 'It stays the same'],
  trials: [['🪑','Sit still and count your pulse','Slow, steady beats.'], ['🤸','Jump 20 times, then count again','Faster beats! Your heart is working harder.'], ['🫁','Breathe on a cold mirror','It fogs up! Warm air comes out of your lungs.'], ['🧠','Touch a warm cup','Your nerves tell your brain it is warm. The brain controls the body.']],
  claims: ['The heart pumps blood faster so the muscles get what they need.', 'The heart stops after exercise.', 'The stomach makes the heart beat faster.'],
  why: 'The heart pumps blood around the body. Body parts work together in systems: circulatory, respiratory, nervous, digestive, excretory and skeletal.' },
 'ch-9': { q: 'Is it safe to touch a plug with wet hands?',
  pred: ['No, it is dangerous', 'Yes, always', 'Yes, if I am quick'],
  trials: [['🔥','Play with matchsticks','Fire can start fast and burn you. Unsafe!'], ['🚦','Cross at the zebra crossing','Cars stop and you cross safely. Safe!'], ['⛑️','Wear a helmet on a bicycle','It protects your head if you fall. Safe!'], ['🌊','Swim alone in deep water','No one can help if you need it. Unsafe!']],
  claims: ['Water can carry electricity, so wet hands near a plug are dangerous.', 'Wet hands are safe because water is cold.', 'Plugs only hurt at night.'],
  why: 'Follow safety rules at home, on the road and near fire, water and electricity. Ask a grown-up when you are not sure.' },
 'ch-10': { q: 'Which unit tells us how heavy a bag is?',
  pred: ['Kilogram (kg)', 'Centimetre (cm)', 'Litre (l)'],
  trials: [['✏️','Measure a pencil with a ruler','Use centimetres (cm) for short lengths.'], ['🎒','Put a bag on a weighing scale','Use kilograms (kg) for weight.'], ['🥛','Fill a jug with milk','Use litres (l) for liquids.'], ['⏱️','Time a race with a stopwatch','Use seconds for short times.']],
  claims: ['Weight is measured in kilograms.', 'Weight is measured in litres.', 'Weight is measured in centimetres.'],
  why: 'Length: cm and km. Weight: kg. Liquids: litres. Time: seconds. Temperature: °C.' },
 'ch-11': { q: 'Does the Moon make its own light like the Sun?',
  pred: ['No, it reflects sunlight', 'Yes, it is a big bulb', 'Only on full-moon nights'],
  trials: [['☀️','Look at the Sun','The Sun makes its own light. It is luminous!'], ['🌙','Look at the Moon','Sunlight bounces off the Moon. It is non-luminous.'], ['🔦','Shine a torch on a book','A dark shadow forms. Light cannot pass through the book.'], ['⚽','Kick a ball','A push moves things away. A pull brings things closer.']],
  claims: ['The Moon reflects the light of the Sun.', 'The Moon makes its own light.', 'The Moon is made of fire.'],
  why: 'Luminous things make their own light (Sun, bulb). Others only reflect it (Moon, table). Forces are pushes and pulls.' },
 'ch-12': { q: 'Which season is the hottest?',
  pred: ['Summer', 'Winter', 'Monsoon'],
  trials: [['🍉','Summer: long sunny days','Hot! We eat watermelon and mangoes.'], ['🧥','Winter: cold days','Brr! We wear sweaters and eat apples and cauliflower.'], ['☔','Monsoon: rainy days','Splash! We use raincoats and umbrellas.'], ['👕','Summer clothes','Light cotton clothes keep us cool.']],
  claims: ['Summer is hot, winter is cold and monsoon brings rain.', 'Winter is the hottest season.', 'Monsoon is the coldest season.'],
  why: 'Each season has its own weather, food and clothes: summer is hot, winter is cold and monsoon is rainy.' },
 'ch-13': { q: 'Which of these makes noise pollution?',
  pred: ['Loud horns', 'Trees', 'Clean rivers'],
  trials: [['🚗','Smoke from vehicles','Dirty air makes us cough. This is air pollution.'], ['📯','Loud horns','Too loud! Noise hurts our ears. This is noise pollution.'], ['🗑️','Garbage in a river','Fish get sick and water turns dirty. This is water pollution.'], ['🛍️','Plastic on the soil','Plants cannot grow well. This is soil pollution.']],
  claims: ['Loud sounds like horns are noise pollution and can hurt our ears.', 'Loud horns clean the air.', 'Noise helps plants grow.'],
  why: 'Pollution makes our air, water, soil and surroundings harmful. Plant trees, do not litter and keep noise low.' }
};

function mountInquiry(mount, ch, onDone) {
  const d = INQUIRY[ch.id];
  if (!d) { onDone && onDone(); mount.innerHTML = ''; return; }
  const STEPS = [['🔮', 'Predict'], ['🧪', 'Experiment'], ['👀', 'Observe'], ['💡', 'Explain']];
  let myPick = null;
  const ran = new Set();

  const rail = n => `<div class="flex gap-2 mb-5" aria-label="Scientist steps">${STEPS.map(([e, t], i) =>
    `<div class="flex-1 text-center rounded-xl py-2 text-sm font-bold ${i === n ? 'bg-indigo-600 text-white' : i < n ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}">${e} ${t}</div>`).join('')}</div>`;
  const wrap = (n, inner) => { mount.innerHTML = `<section class="rounded-2xl border-2 border-indigo-200 bg-white p-5 sm:p-7 card-shadow">${rail(n)}${inner}</section>`; };
  const optBtn = 'opt text-left px-4 py-3 rounded-xl border-2 border-slate-200 bg-white font-semibold text-lg hover:bg-indigo-50 hover:border-indigo-300 transition';

  function predict() {
    wrap(0, `<p class="text-sm font-bold text-indigo-700 mb-1">Step 1: Predict</p>
      <h2 class="text-2xl sm:text-3xl font-extrabold kid-title text-slate-900 mb-1">${esc(d.q)}</h2>
      <p class="text-slate-600 mb-4">Scientists always make a guess first. What do you think?</p>
      <div class="grid gap-2.5 mb-4">${shuffleArray(d.pred).map(o => `<button type="button" class="${optBtn}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <button id="lockBtn" type="button" disabled class="px-5 py-3 rounded-xl bg-indigo-600 text-white font-bold disabled:opacity-40">🔒 Lock in my prediction</button>`);
    mount.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
      mount.querySelectorAll('.opt').forEach(x => x.classList.remove('bg-indigo-100', 'border-indigo-500'));
      b.classList.add('bg-indigo-100', 'border-indigo-500'); myPick = b.dataset.o;
      document.getElementById('lockBtn').disabled = false; playTone(500, 60);
    }));
    document.getElementById('lockBtn').addEventListener('click', () => { Juice.say('Locked in! Now let us test it.', 'happy', 2500); experiment(); });
    Juice.say('Make a guess. Guessing is how science starts!', 'think', 3500);
  }

  function experiment() {
    wrap(1, `<p class="text-sm font-bold text-indigo-700 mb-1">Step 2: Experiment</p>
      <h2 class="text-2xl font-extrabold kid-title text-slate-900 mb-1">Run every test!</h2>
      <p class="text-slate-600 mb-4">Your prediction: <strong>${esc(myPick)}</strong>. Tap each card to try it.</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">${d.trials.map((t, i) => `
        <button type="button" class="trial text-left rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 hover:bg-amber-100 transition" data-i="${i}">
          <div class="text-4xl mb-1">${t[0]}</div><div class="font-bold text-slate-900">${esc(t[1])}</div>
          <div class="res mt-2 text-slate-700 hidden"></div><div class="tap text-sm text-amber-700 mt-1">Tap to test 🧪</div>
        </button>`).join('')}</div>
      <button id="obsBtn" type="button" disabled class="px-5 py-3 rounded-xl bg-indigo-600 text-white font-bold disabled:opacity-40">Observe my results 👀</button>`);
    mount.querySelectorAll('.trial').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i; ran.add(i);
      b.className = 'trial text-left rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4 shake';
      const r = b.querySelector('.res'); r.textContent = d.trials[i][2]; r.classList.remove('hidden'); b.querySelector('.tap').remove();
      Juice.cheer('Look at that!'); playTone(560 + i * 80, 90);
      if (ran.size === d.trials.length) document.getElementById('obsBtn').disabled = false;
    }));
    document.getElementById('obsBtn').addEventListener('click', observe);
  }

  function observe() {
    const right = myPick === d.pred[0];
    wrap(2, `<p class="text-sm font-bold text-indigo-700 mb-1">Step 3: Observe</p>
      <h2 class="text-2xl font-extrabold kid-title text-slate-900 mb-3">What did you see?</h2>
      <div class="overflow-x-auto mb-4"><table class="w-full text-left border-collapse">
        <thead><tr class="bg-indigo-50"><th class="p-2 border border-indigo-100">I tried</th><th class="p-2 border border-indigo-100">What happened</th></tr></thead>
        <tbody>${d.trials.map(t => `<tr><td class="p-2 border border-slate-200">${t[0]} ${esc(t[1])}</td><td class="p-2 border border-slate-200">${esc(t[2])}</td></tr>`).join('')}</tbody></table></div>
      <div class="rounded-xl p-4 mb-4 ${right ? 'bg-emerald-50 border border-emerald-300' : 'bg-amber-50 border border-amber-300'}">
        ${right ? `🎯 <strong>Your prediction was right:</strong> ${esc(myPick)}!` : `🤔 <strong>Surprise!</strong> You guessed “${esc(myPick)}”. The answer is “${esc(d.pred[0])}”. Great scientists change their minds when they see evidence.`}
      </div>
      <button id="expBtn" type="button" class="px-5 py-3 rounded-xl bg-indigo-600 text-white font-bold">Explain it 💡</button>`);
    right ? Juice.cheer('You predicted it!') : Juice.say('A surprise! Surprises teach us the most.', 'wow', 3500);
    document.getElementById('expBtn').addEventListener('click', explain);
  }

  function explain() {
    wrap(3, `<p class="text-sm font-bold text-indigo-700 mb-1">Step 4: Explain</p>
      <h2 class="text-2xl font-extrabold kid-title text-slate-900 mb-1">Which sentence explains what you saw?</h2>
      <p class="text-slate-600 mb-4">Use your results as proof.</p>
      <div class="grid gap-2.5">${shuffleArray(d.claims).map(c => `<button type="button" class="${optBtn}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <p id="whyBox" class="hidden mt-4 rounded-xl bg-emerald-50 border border-emerald-300 p-4 text-lg"></p>`);
    mount.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.c === d.claims[0]) {
        b.className = 'opt text-left px-4 py-3 rounded-xl border-2 border-emerald-400 bg-emerald-100 font-bold text-lg';
        mount.querySelectorAll('.opt').forEach(x => x.disabled = true);
        const w = document.getElementById('whyBox'); w.innerHTML = `🧠 <strong>Now you can explain it!</strong> ${esc(d.why)}`; w.classList.remove('hidden');
        addXp(30, 'You did a full experiment!', `poe-${ch.id}`);
        Juice.win('You thought like a real scientist!');
        onDone && onDone();
      } else { b.disabled = true; b.className += ' shake bg-rose-100'; Juice.oops('Check your results table again!'); }
    }));
  }
  predict();
}

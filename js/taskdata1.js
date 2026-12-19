/* Task data ch1-4 */
Object.assign(TASKS, {

'ch-1': {
 recall: { q: "Why does a tiger indirectly depend on plants?", a: "A tiger eats plant-eating animals, and those animals eat plants. So the tiger gets its food from plants in a roundabout way." },
 items: [
  { t: "Warm-up maze: guide the hungry monkey to the bananas", k: 0, type: 'maze', icon: '🐒', goal: '🍌', intro: "Use the arrow buttons or your keyboard arrows to help the monkey find its food." },
  { t: "Neighbourhood observation: 6 animals", k: 1, type: 'obs', intro: "Think about each animal. What does it eat and how does it eat? Write your idea, then check.", rows: [
    ['🐄', 'Cow', 'Grass and other plants', 'Swallows grass, then chews it again later (chewing the cud)'],
    ['🐕', 'Dog', 'Flesh (meat)', 'Tears and chews with sharp teeth, and laps water with its rough tongue'],
    ['🐈', 'Cat', 'Flesh (meat) and milk', 'Tears meat with sharp teeth and laps milk with its rough tongue'],
    ['🐔', 'Hen', 'Grains, seeds and small insects', 'Has no teeth, so it picks food with its beak and swallows it whole'],
    ['🦋', 'Butterfly', 'Nectar from flowers', 'Sucks it up through a straw-like tube called a proboscis'],
    ['🐸', 'Frog', 'Insects', 'Shoots out a long, sticky tongue to catch them']
  ] },
  { t: "Now You Know: fill in the blanks (page 3)", k: 2, type: 'fill', bank: ['food', 'energy', 'plants', 'grow', 'water', 'sleep'],
    items: [
      ["Animals need ____ to stay alive and healthy.", 'food'],
      ["Food gives animals ____ to move around and do work.", 'energy'],
      ["Plant-eaters such as goats and deer eat grass and leaves, which are ____.", 'plants'],
      ["Animals need food to ____ bigger.", 'grow']
    ] },
  { t: "Now You Know: fill in the blanks (page 6)", k: 3, type: 'fill', bank: ['tongue', 'cud', 'proboscis', 'teeth', 'trunk', 'beak'],
    items: [
      ["Frogs and lizards catch insects with a long, sticky ____.", 'tongue'],
      ["Cows bring swallowed grass back up to chew it. This is called chewing the ____.", 'cud'],
      ["A butterfly sucks nectar through a straw-like ____.", 'proboscis'],
      ["Birds do not have ____, so they swallow food whole.", 'teeth'],
      ["An elephant tears off grass and branches with its ____.", 'trunk']
    ] },
  { t: "Exercise A: fill in the blanks with the right choice", k: 4, type: 'fill', bank: ['herbivores', 'carnivores', 'omnivores', 'nibble', 'lap', 'snap'],
    items: [
      ["Zebras, goats and horses eat only plants, so they are ____.", 'herbivores'],
      ["Lions, tigers and sharks eat the flesh of other animals, so they are ____.", 'carnivores'],
      ["Bears, crows and human beings eat both plants and animals, so they are ____.", 'omnivores'],
      ["Mice and rabbits ____ their food in small bites.", 'nibble'],
      ["Cats and dogs ____ up water and milk with their rough tongues.", 'lap']
    ] },
  { t: "Exercise B: match the 5 animals to how they feed", k: 5, type: 'match', leftLabel: 'Animal', rightLabel: 'Feeding habit', pairs: [
    ['Frog', 'Catches insects with a sticky tongue'],
    ['Cow', 'Chews the cud'],
    ['Butterfly', 'Sucks nectar with a proboscis'],
    ['Cat', 'Laps milk with its tongue'],
    ['Rabbit', 'Nibbles with sharp front teeth']
  ] },
  { t: "Exercise C: answer 6 short-answer questions", k: 6, type: 'short', items: [
    ["What are herbivores? Give two examples.", "Herbivores are animals that eat only plants. Examples are the cow and the elephant."],
    ["What are carnivores? Give two examples.", "Carnivores are animals that eat the flesh of other animals. Examples are the lion and the tiger."],
    ["Name two omnivores.", "Bear and crow (human beings are omnivores too)."],
    ["How do snakes swallow prey that is bigger than their mouth?", "A snake can widen and separate its jaws, so it can swallow prey bigger than its mouth."],
    ["How do butterflies and mosquitoes feed?", "They have a straw-like tube called a proboscis. Butterflies suck nectar from flowers and mosquitoes suck blood."],
    ["What food and care do domestic animals need from us?", "Beasts of burden need extra energy-giving food, egg-laying animals need protein-rich food, and all need clean water in a clean vessel."]
  ] },
  { t: "Balloon task: colour each balloon by what the animal eats", k: 7, type: 'balloons', intro: "Pick a balloon, then paint it: green for herbivore, red for carnivore, yellow for omnivore.", items: [
    ['Cow', 'Grass', 'Herbivore'],
    ['Goat', 'Leaves', 'Herbivore'],
    ['Elephant', 'Branches and grass', 'Herbivore'],
    ['Lion', 'Flesh of a deer', 'Carnivore'],
    ['Eagle', 'Flesh of small animals', 'Carnivore'],
    ['Shark', 'Fish', 'Carnivore'],
    ['Bear', 'Fruits and fish', 'Omnivore'],
    ['Crow', 'Grains and insects', 'Omnivore'],
    ['Human being', 'Rice and eggs', 'Omnivore']
  ] },
  { t: "Brainstorm: difficulties for a tiger with a toothache", k: 8, type: 'brain', q: "What difficulties would a tiger with a toothache face?", ideas: [
    "A tiger tears meat with its sharp, pointed front teeth and chews with its strong back teeth, so a sore tooth would make eating painful.",
    "It might not be able to tear or chew its food properly, so it could go hungry.",
    "Without enough food it would become weak and would not have energy to hunt.",
    "Thinking idea: how do you feel when you have a toothache? Would you want to eat?"
  ] },
  { t: "Project: animals that chew and animals that swallow whole", k: 9, type: 'sort', cats: ['Chew', 'Swallow whole'], intro: "Sort the 8 animals into the project chart.",
    map: { 'Lion': 'Chew', 'Deer': 'Chew', 'Cow': 'Chew', 'Elephant': 'Chew', 'Sparrow': 'Swallow whole', 'Hen': 'Swallow whole', 'Snake': 'Swallow whole', 'Lizard': 'Swallow whole' },
    emoji: { 'Lion': '🦁', 'Deer': '🦌', 'Cow': '🐄', 'Elephant': '🐘', 'Sparrow': '🐦', 'Hen': '🐔', 'Snake': '🐍', 'Lizard': '🦎' } }
 ]
},

'ch-2': {
 recall: { q: "Name the three functional food groups and one job of roughage.", a: "The three groups are energy-giving foods, body-building foods and protective foods. Roughage (in vegetables and salads) helps our digestion." },
 items: [
  { t: "Warm-up: tick body-building, energy-giving and protective foods", k: 0, type: 'sort', cats: ['Energy-giving', 'Body-building', 'Protective'], intro: "Put each food in the group it belongs to.",
    map: { 'Rice': 'Energy-giving', 'Potato': 'Energy-giving', 'Butter': 'Energy-giving', 'Milk': 'Body-building', 'Egg': 'Body-building', 'Fish': 'Body-building', 'Orange': 'Protective', 'Carrot': 'Protective', 'Tomato': 'Protective' },
    emoji: { 'Rice': '🍚', 'Potato': '🥔', 'Butter': '🧈', 'Milk': '🥛', 'Egg': '🥚', 'Fish': '🐟', 'Orange': '🍊', 'Carrot': '🥕', 'Tomato': '🍅' } },
  { t: "Daily food chart: log what you eat in each meal", k: 1, type: 'foodchart', intro: "Pick foods for each meal and see whether your day has all three food groups." },
  { t: "Now You Know: fill in the blanks (page 12)", k: 2, type: 'fill', bank: ['energy', 'weak', 'nutrients', 'growth', 'cereals', 'pulses'],
    items: [
      ["Food gives us ____ and helps us grow.", 'energy'],
      ["Without enough proper food, a child becomes ____ and unhealthy.", 'weak'],
      ["The nourishing substances in food are called ____.", 'nutrients'],
      ["Wheat, maize and rice are ____.", 'cereals'],
      ["Chickpeas (chana) and arhar dal are ____.", 'pulses']
    ] },
  { t: "Now You Know: fill in the blanks (page 13)", k: 3, type: 'fill', bank: ['proteins', 'vitamins', 'roughage', 'water', 'milk', 'fats'],
    items: [
      ["Body-building foods are rich in ____.", 'proteins'],
      ["Fruits and vegetables give us ____ and minerals to fight diseases.", 'vitamins'],
      ["Vegetables and salads have ____ that helps digestion.", 'roughage'],
      ["____ is a complete food, especially for babies.", 'milk'],
      ["Oils, butter, cashew nuts and almonds give us ____ for energy.", 'fats']
    ] },
  { t: "Exercise A: 5 multiple-choice fill-in-the-blanks", k: 4, type: 'mcq', items: [
    ["Rice, wheat and maize are rich in ____.", ['starch (carbohydrates)', 'proteins', 'vitamins', 'roughage']],
    ["Egg, fish and meat help our body to ____.", ['grow and repair itself', 'taste sweet', 'stay dry', 'make light']],
    ["Cabbage and carrot are ____ foods.", ['protective', 'energy-giving', 'body-building', 'sugary']],
    ["Our permanent teeth ____ if they are broken or damaged.", ['do not grow back', 'grow back quickly', 'turn into milk teeth', 'become bigger']],
    ["An expert in diet and nutrition is called a ____.", ['dietician', 'dentist', 'plumber', 'pilot']]
  ] },
  { t: "Exercise B: 5 True or False statements", k: 5, type: 'tf', items: [
    ["Turmeric, cumin seeds and cardamom are spices.", true],
    ["Milk is a complete food, especially for babies.", true],
    ["Eating many sweets keeps our teeth healthy.", false],
    ["Raisins, cashew nuts and almonds are dry fruits.", true],
    ["Water is not needed by our body.", false]
  ] },
  { t: "Exercise C: answer 7 short-answer questions", k: 6, type: 'short', items: [
    ["Why do we need food?", "Food gives us energy and helps us grow and stay healthy."],
    ["What happens to a child who does not get enough proper food?", "The child becomes weak and unhealthy and cannot work well."],
    ["Name three energy-giving foods.", "Rice, potato and wheat (also sugar, butter and oil)."],
    ["Which nutrient do body-building foods have? Give two examples of such foods.", "They are rich in proteins. Examples are milk and eggs."],
    ["What are protective foods and why do we need them?", "Protective foods are fruits and vegetables rich in vitamins and minerals. They protect us from diseases."],
    ["What is a balanced diet?", "A diet that has carbohydrates, proteins, fats, vitamins and minerals, along with roughage and water."],
    ["Write three ways to take care of your teeth.", "Brush twice a day, rinse after eating, eat fewer sweets, eat crunchy raw foods like carrots and apples, and visit a dentist."]
  ] }
 ]
},

'ch-3': {
 recall: { q: "Why must stagnant water not collect around a house?", a: "Stagnant (still) water lets mosquitoes breed, and mosquitoes spread diseases like malaria and dengue." },
 items: [
  { t: "Warm-up: unscramble the homes", k: 0, type: 'unscramble', intro: "Put the letters in order to make a kind of home.", items: [
    ['CARAVAN', 'A home on wheels that can be pulled by a vehicle'],
    ['TENT', 'A cloth shelter used when camping'],
    ['HOUSEBOAT', 'A home that floats on water'],
    ['IGLOO', 'A round house made of blocks of ice and snow']
  ] },
  { t: "Now You Know: fill in the blanks (page 16)", k: 1, type: 'fill', bank: ['foundation', 'grills', 'wire mesh', 'drainage', 'plumbers', 'electricians', 'stagnant'],
    items: [
      ["A house needs a firm ____, strong walls and a strong roof.", 'foundation'],
      ["Windows have ____ for safety.", 'grills'],
      ["____ on windows keeps flies and mosquitoes out.", 'wire mesh'],
      ["Good ____ carries dirty water away from the house.", 'drainage'],
      ["____ fix water fittings and appliances.", 'plumbers']
    ] },
  { t: "Now You Know: sort natural and synthetic fibres (page 17)", k: 2, type: 'sort', cats: ['Natural fibre', 'Synthetic fibre'],
    map: { 'Cotton': 'Natural fibre', 'Jute': 'Natural fibre', 'Wool': 'Natural fibre', 'Silk': 'Natural fibre', 'Nylon': 'Synthetic fibre', 'Terylene': 'Synthetic fibre', 'Rayon': 'Synthetic fibre', 'Polyester': 'Synthetic fibre' },
    emoji: { 'Cotton': '☁️', 'Jute': '🌿', 'Wool': '🐑', 'Silk': '🐛', 'Nylon': '🧵', 'Terylene': '🧪', 'Rayon': '🧶', 'Polyester': '👕' } },
  { t: "Activity: 5 household clothes and the fibre they are made from", k: 3, type: 'match', leftLabel: 'Cloth', rightLabel: 'Fibre', pairs: [
    ['Cotton shirt', 'Cotton'],
    ['Warm sweater', 'Wool'],
    ['Silk saree', 'Silk'],
    ['Football jersey', 'Polyester'],
    ['Gunny bag', 'Jute']
  ] },
  { t: "Exercise A: fill in the blanks", k: 4, type: 'fill', bank: ['heat', 'bricks', 'cement', 'cocoons', 'yarn', 'mothballs'],
    items: [
      ["A house protects us from ____, cold, wind and rain.", 'heat'],
      ["Walls and roofs are often made with stone or ____ and cement.", 'bricks'],
      ["Silk comes from the ____ of silkworms.", 'cocoons'],
      ["Fibres are spun into ____ before cloth is woven.", 'yarn'],
      ["We store woollens with neem leaves or ____.", 'mothballs']
    ] },
  { t: "Exercise B: 5 True or False statements", k: 5, type: 'tf', items: [
    ["Nylon and polyester are natural fibres.", false],
    ["Water should not be allowed to collect around the house.", true],
    ["Wool comes from the hair of sheep, goats and camels.", true],
    ["We should lend our clothes to our friends.", false],
    ["Garbage should be thrown in covered bins.", true]
  ] },
  { t: "Exercise C: answer 5 short-answer questions", k: 6, type: 'short', items: [
    ["Why do we need a house?", "A house keeps us safe from heat, cold, wind, rain, animals and thieves."],
    ["Name three materials used to build a house.", "Bricks, stones, cement, steel and wood (any three)."],
    ["Why do we wear clothes?", "Clothes protect us from sun, wind, rain, cold, dust and insect bites, and they make us look smart."],
    ["What is the difference between natural and synthetic fibres?", "Natural fibres come from plants and animals, such as cotton and wool. Synthetic fibres are made by people, such as nylon and polyester."],
    ["How should we take care of woollen clothes?", "Air them in the sun after winter and store them with neem leaves or mothballs. Dry-clean delicate wool."]
  ] },
  { t: "Album: clothes worn in three different states", k: 7, type: 'steps', intro: "Make a small album about clothes in different places.", steps: [
    "Pick three different states or places (for example, a hot place, a cold place and a rainy place).",
    "Find or draw a picture of the clothes people wear in each place.",
    "Paste or draw each picture on its own page.",
    "Write one line under each picture about why people wear those clothes there.",
    "Show your album to your family."
  ], note: "Tick each step when you finish." },
  { t: "Brainstorm: give reasons for 4 house and clothing rules", k: 8, type: 'brain', q: "Why do we follow these 4 rules? (1) Wash the kitchen platform and bathrooms daily. (2) Keep garbage in covered bins. (3) Wash and rinse clothes well. (4) Do not share personal clothes.", ideas: [
    "Washing kitchens and bathrooms daily keeps the house clean and stops germs from growing.",
    "Covered bins keep flies and bad smells away and help stop mosquitoes.",
    "Washing and rinsing removes dirt and soap, so we do not get skin trouble.",
    "Not sharing clothes stops infections from passing from one person to another."
  ] },
  { t: "Project: two fabric charts (natural and synthetic fibres)", k: 9, type: 'sort', cats: ['Natural fibre chart', 'Synthetic fibre chart'], intro: "Which chart does each fibre go on?",
    map: { 'Cotton (from cotton bolls)': 'Natural fibre chart', 'Jute (from the jute plant)': 'Natural fibre chart', 'Wool (from sheep)': 'Natural fibre chart', 'Silk (from silkworm cocoons)': 'Natural fibre chart', 'Nylon': 'Synthetic fibre chart', 'Terylene': 'Synthetic fibre chart', 'Rayon': 'Synthetic fibre chart', 'Polyester': 'Synthetic fibre chart' } }
 ]
},

'ch-4': {
 recall: { q: "What happens to water when heated strongly vs. cooled in a freezer?", a: "When heated strongly, water evaporates into steam (water vapour). When cooled in a freezer, water freezes into ice." },
 items: [
  { t: "Warm-up: name the change (evaporation, condensation, freezing, melting)", k: 0, type: 'match', leftLabel: 'Change', rightLabel: 'What happens', pairs: [
    ['Evaporation', 'Water turns into steam when heated'],
    ['Condensation', 'Water vapour turns into droplets when cooled'],
    ['Freezing', 'Water turns into ice when cooled'],
    ['Melting', 'Ice turns into water when heated']
  ] },
  { t: "Activity: shape of a liquid in a cup, saucer and glass", k: 1, type: 'steps', steps: [
    "Ask a grown-up for a cup, a saucer and a glass, and some water.",
    "Pour the same water into the cup. Look at its shape.",
    "Pour it into the saucer, then into the glass. Look at the shape each time.",
    "Write what you see: a liquid takes the shape of its container."
  ] },
  { t: "Activity: ice, steam and water droplets (heating and cooling)", k: 2, type: 'steps', steps: [
    "Put an ice cube in a bowl and watch it melt into water as it warms up.",
    "Ask a grown-up to heat water in a pan. Watch the steam rise (stay far away, it is hot!).",
    "Ask the grown-up to hold a cold plate above the steam. Look for water droplets on it.",
    "Write which change was heating and which was cooling."
  ], note: "Only a grown-up should handle hot water." },
  { t: "Activity: salt and sand in water", k: 3, type: 'sort', cats: ['Soluble', 'Insoluble'], intro: "Which things dissolve in water, and which do not?",
    map: { 'Salt': 'Soluble', 'Sugar': 'Soluble', 'Sand': 'Insoluble', 'Stone': 'Insoluble', 'Glass': 'Insoluble', 'Plastic': 'Insoluble', 'Wood': 'Insoluble', 'Oil': 'Insoluble' } },
  { t: "Try it: mix salt and sand in water", k: 3, type: 'steps', steps: [
    "Fill two glasses with water.",
    "Stir one spoon of salt into the first glass. What happens?",
    "Stir one spoon of sand into the second glass. What happens?",
    "Write which one dissolved (soluble) and which did not (insoluble)."
  ] },
  { t: "Now You Know: fill in the blanks (page 20)", k: 4, type: 'fill', bank: ['solids', 'liquids', 'gases', 'shape', 'container', 'higher'],
    items: [
      ["Materials around us are ____, liquids or gases.", 'solids'],
      ["A solid has a definite ____.", 'shape'],
      ["A liquid takes the shape of its ____.", 'container'],
      ["A liquid flows from a ____ level to a lower level.", 'higher']
    ] },
  { t: "Now You Know: fill in the blanks (page 21)", k: 5, type: 'fill', bank: ['air', 'oxygen', 'furnace', 'moulds', 'balloons', 'invisible'],
    items: [
      ["____ is a mixture of gases.", 'air'],
      ["We breathe in ____ from the air.", 'oxygen'],
      ["Metals are heated in a ____ until they become liquid.", 'furnace'],
      ["The melted metal is poured into ____ to make shapes.", 'moulds'],
      ["Gases are kept in closed containers such as tyres, footballs and ____.", 'balloons']
    ] },
  { t: "Exercise A: 5 multiple-choice fill-in-the-blanks", k: 6, type: 'mcq', items: [
    ["Which of these is a solid?", ['Brick', 'Milk', 'Air', 'Steam']],
    ["Which of these has no definite shape and flows easily?", ['Water', 'Book', 'Stone', 'Chair']],
    ["Water changing into ice is called ____.", ['freezing', 'melting', 'evaporation', 'dissolving']],
    ["Which of these is soluble in water?", ['Sugar', 'Sand', 'Plastic', 'Wood']],
    ["Gases generally ____.", ['cannot be seen and spread in all directions', 'have a fixed shape', 'stay stacked without a container', 'are always heavy']]
  ] },
  { t: "Exercise B: 5 True or False statements", k: 7, type: 'tf', items: [
    ["A solid can be kept without a container.", true],
    ["Oil dissolves completely in water.", false],
    ["Steam is water in the form of gas (vapour).", true],
    ["Butter melts when it is cooled.", false],
    ["Coconut oil freezes in winter.", true]
  ] },
  { t: "Exercise C: answer 7 short-answer questions", k: 8, type: 'short', items: [
    ["Name the three states of materials.", "Solid, liquid and gas."],
    ["Give three examples of solids.", "Bricks, books and stones (also wood, glass and toys)."],
    ["What are the properties of a liquid?", "A liquid has no shape of its own, takes the shape of its container and flows from a higher to a lower level."],
    ["What is air?", "Air is a mixture of gases. It has no definite shape and spreads in all directions."],
    ["How is steam formed?", "When water is heated it evaporates and turns into steam (water vapour)."],
    ["What is the difference between soluble and insoluble substances?", "Soluble substances dissolve completely in a liquid, like salt and sugar in water. Insoluble substances do not, like sand and stone."],
    ["How are metal shapes made from gold, silver or iron?", "The metal is heated in a furnace until it becomes liquid, and then poured into a mould to take a shape."]
  ] },
  { t: "Task: heating or cooling? (4 changes of water)", k: 9, type: 'sort', cats: ['Heating', 'Cooling'],
    map: { 'Ice becomes water': 'Heating', 'Water becomes ice': 'Cooling', 'Water becomes steam': 'Heating', 'Steam becomes water droplets': 'Cooling' },
    emoji: { 'Ice becomes water': '🧊', 'Water becomes ice': '❄️', 'Water becomes steam': '♨️', 'Steam becomes water droplets': '💧' } },
  { t: "Brainstorm: solid and liquid foods we eat or drink", k: 10, type: 'sort', cats: ['Solid food', 'Liquid food'],
    map: { 'Bread': 'Solid food', 'Apple': 'Solid food', 'Biscuit': 'Solid food', 'Rice': 'Solid food', 'Milk': 'Liquid food', 'Juice': 'Liquid food', 'Soup': 'Liquid food', 'Tea': 'Liquid food' },
    emoji: { 'Bread': '🍞', 'Apple': '🍎', 'Biscuit': '🍪', 'Rice': '🍚', 'Milk': '🥛', 'Juice': '🧃', 'Soup': '🍲', 'Tea': '🍵' } },
  { t: "Project: chart of water in the freezer vs. heated water", k: 11, type: 'sort', cats: ['Water in the freezer', 'Heated water'], intro: "What happens to the water in each place?",
    map: { 'Becomes ice': 'Water in the freezer', 'Freezes': 'Water in the freezer', 'Changes from liquid to solid': 'Water in the freezer', 'Becomes steam': 'Heated water', 'Evaporates': 'Heated water', 'Changes from liquid to gas': 'Heated water' } }
 ]
}

});

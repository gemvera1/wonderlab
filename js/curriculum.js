const SYLLABUS = [
  {
    id: 'unit-1',
    code: 'Unit 1',
    title: 'Food',
    icon: '🍎',
    iconBg: 'bg-rose-100 text-rose-700',
    badgeName: 'Nutrition & Feeding Habits Explorer',
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Food and Feeding Habits of Animals',
        videoTitle: 'Feeding Habits of Animals',
        videoUrl: 'https://www.youtube.com/watch?v=56bVzQOydj8',
        concepts: [
          { heading: 'Why Animals Need Food', text: 'Animals are living things that need food to stay alive, grow bigger, stay healthy, and get energy to move around and do work.' },
          { heading: 'Sources of Food & Indirect Dependence on Plants', text: 'Animals get food from their surroundings. Plant-eaters (such as goats and deer) eat grass and leaves directly, while flesh-eaters (such as tigers and lions) eat plant-eating animals—so even meat-eating animals depend indirectly on plants for food.' },
          { heading: 'Herbivores: Plant-Only Eaters', text: 'Herbivores are animals that eat only plants, such as grass, leaves, fruits, nuts, or roots. Examples: zebra, goat, cow, buffalo, horse, elephant.' },
          { heading: 'Carnivores: Flesh-Eating Animals', text: 'Carnivores are animals that eat the flesh of other animals. Examples: dog, cat, lion, tiger, fox, snake, shark, eagle.' },
          { heading: 'Omnivores: Plant & Animal Eaters', text: 'Omnivores are animals that eat both plants and animals. Examples: bear, crow, human beings.' },
          { heading: 'Swallowing Food Whole (Birds, Snakes & Lizards)', text: 'Birds do not have teeth and swallow food whole (sometimes swallowing tiny stones to help crush grains). Snakes and lizards have small teeth used for holding prey rather than chewing; snakes can widen/separate their jaws to swallow prey bigger than their mouth.' },
          { heading: 'Using a Sticky Tongue (Frogs & Lizards)', text: 'Frogs and lizards shoot out long, sticky tongues to catch insects.' },
          { heading: 'Tearing, Grinding, and Chewing (Lions, Tigers, Crocodiles & Alligators)', text: 'Lions and tigers use sharp, pointed, curved front teeth to tear meat and strong back teeth to chew it; crocodiles and alligators snap at prey and use large, sharp teeth and powerful jaws to grab and tear flesh.' },
          { heading: 'Chewing and "Chewing the Cud" (Deer, Giraffes, Cows, Buffaloes & Elephants)', text: 'Deer and giraffes use broad, flat, sharp front teeth to cut grass and leaves. Cows and buffaloes swallow grass and later bring it back into their mouth to chew slowly—called chewing the cud. Elephants use their trunk to tear off grass and branches, put food in their mouth, and drink water, while grinding food with large teeth.' },
          { heading: 'Nibbling, Lapping Liquids & Sucking with a Proboscis', text: 'Nibbling: Mice and rabbits take small bites using sharp front teeth. Lapping liquids: Cats and dogs lap up liquids like water and milk using their rough tongues (which also help cats groom their fur). Sucking with a proboscis: Butterflies and mosquitoes have a straw-like feeding tube called a proboscis—butterflies suck nectar from flowers, and mosquitoes suck blood.' },
          { heading: 'Food & Care for Domestic Animals', text: 'We keep cows, goats, and camels for milk; goats, sheep, hens, and ducks for meat and eggs; and horses, donkeys, bullocks, buffaloes, and elephants for farming and carrying loads. Because domestic animals rely on us, beasts of burden need extra energy-giving food, egg-layers need protein-rich food, and all need clean water in a clean vessel.' }
        ],
        newWords: [
          { word: 'Herbivore', def: 'An animal that eats only plants (e.g., cow, deer, elephant, zebra, goat, buffalo, horse).' },
          { word: 'Carnivore', def: 'An animal that eats the flesh of other animals (e.g., lion, tiger, dog, cat, fox, snake, shark, eagle).' },
          { word: 'Omnivore', def: 'An animal that eats both plants and animals (e.g., bear, crow, human beings).' },
          { word: 'Snap', def: 'To bite or grab quickly with jaws, as crocodiles and alligators do when catching prey.' },
          { word: 'Proboscis', def: 'A long, straw-like feeding tube used by butterflies to suck nectar and mosquitoes to suck blood.' }
        ],
        pointsToRemember: [
          'Animals need food to stay alive, grow bigger, stay healthy, and get energy to move around and do work.',
          'Plant-eaters eat plants directly and flesh-eaters eat plant-eaters, so all animals depend directly or indirectly on plants.',
          'Animals eat different kinds of food and are grouped into herbivores, carnivores, and omnivores.',
          'Animals have different ways of eating: swallowing whole, sticky tongue, tearing/grinding/chewing, chewing the cud, nibbling, lapping liquids, and sucking with a proboscis.',
          'Domestic animals (milk animals, meat/egg animals, and beasts of burden) need proper food and clean water in a clean vessel from us.'
        ],
        activitiesAndExercises: [
          'Warm-up maze guiding a hungry monkey to bananas.',
          'Neighborhood observation activity for 6 animals: cow, dog, cat, hen, butterfly, frog.',
          'Now You Know fill-in-the-blanks (page 3).',
          'Now You Know fill-in-the-blanks (page 6).',
          'Exercise A: Fill in the blanks with choices.',
          'Exercise B: Match 5 animals to feeding habits.',
          'Exercise C: Answer 6 short-answer questions.',
          'Balloon task: Join dots, write an animal and one food inside each balloon, color green for herbivore, red for carnivore, yellow for omnivore.',
          'Brainstorm: Difficulties for a tiger with a toothache.',
          'Project Idea: Chart with 4 animals that chew and 4 that swallow whole.'
        ],
        quizQuestions: [
          { q: 'Why do meat-eating animals like tigers and lions depend indirectly on plants?', options: ['They eat grass at night', 'They eat plant-eating animals that depend on plants', 'They grow on trees', 'They drink only plant juice'], answer: 1, explain: 'Carnivores eat herbivores, and herbivores eat plants.' },
          { q: 'Which animal uses a straw-like tube called a proboscis to suck nectar from flowers?', options: ['Frog', 'Butterfly', 'Cow', 'Eagle'], answer: 1, explain: 'Butterflies and mosquitoes have a proboscis; butterflies suck nectar from flowers.' },
          { q: 'Swallowing grass and bringing it back into the mouth to chew slowly is called:', options: ['Nibbling', 'Lapping', 'Chewing the cud', 'Snapping'], answer: 2, explain: 'Cows and buffaloes swallow grass and bring it back to chew slowly—chewing the cud.' },
          { q: 'Which domestic animals are kept for farming and carrying loads (beasts of burden)?', options: ['Horses, donkeys, bullocks, buffaloes, and elephants', 'Butterflies and mosquitoes', 'Sharks and frogs', 'Crows and bears'], answer: 0, explain: 'Horses, donkeys, bullocks, buffaloes, and elephants are used for farming and carrying loads and need extra energy-giving food.' }
        ]
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Our Food',
        videoTitle: 'Why do We Brush Our Teeth?',
        videoUrl: 'https://www.youtube.com/watch?v=aOebfGGcjVw',
        concepts: [
          { heading: 'Importance of Food & Lack of Proper Food', text: 'Food is a basic need for survival that gives us energy and helps us grow; without enough proper food, a child becomes weak, unhealthy, and unable to work.' },
          { heading: 'Types of Food We Eat & Nutrients', text: 'Cereals (wheat, maize, rice), pulses (red gram/arhar dal, chickpeas/chana, black-eyed beans/lobia), vegetables (cabbage, tomato, carrot, pumpkin, brinjal, potato), fruits (mango, papaya, grapes, apple, banana, pears), oils (mustard, coconut, sunflower, sesame, groundnut), spices (turmeric, coriander seeds, cardamom, cumin seeds, fenugreek, chilli), dry fruits (raisins, cashew nuts, almonds, pistachios), and animal food (milk, butter, egg, meat, fish, honey). Foods contain nourishing substances called nutrients.' },
          { heading: 'Energy-Giving Foods', text: 'Energy-giving foods are rich in starch/carbohydrates and sugar (cereals, potatoes, sugar from sugarcane) plus fats and oils in small amounts (oils, butter, cashew nuts, almonds) to give energy for work.' },
          { heading: 'Body-Building Foods & Protective Foods', text: 'Body-building foods are rich in proteins (milk, eggs, split/sprouted pulses, meat, fish) needed for body growth and tissue repair. Protective foods are rich in vitamins and minerals (fruits and vegetables) to fight diseases and stay healthy, plus roughage in vegetables/salads to help digestion.' },
          { heading: 'Milk, Water, Balanced Diet & Dietician', text: 'Milk is a complete food (especially for babies). Water aids digestion and waste removal. Our diet should include carbohydrates, proteins, fats, vitamins, and minerals; a dietician is an expert in diet and nutrition.' },
          { heading: 'Milk Teeth, Permanent Teeth & Tooth Decay (Caries)', text: 'Babies are born without teeth, grow temporary milk teeth that start falling out around age six, and grow permanent teeth—which do not grow back if broken or damaged. Food particles stuck in teeth can rot, causing bad breath, painful decay (caries), and poor chewing and digestion.' },
          { heading: 'Taking Care of Teeth', text: 'Rinse with water after eating, brush twice a day (inner and outer sides), massage gums, avoid too many sweets, eat crunchy raw foods like carrots and apples, and visit a dentist regularly.' }
        ],
        newWords: [
          { word: 'Nutrient', def: 'A nourishing substance found in food that helps the body get energy, grow, and stay healthy.' },
          { word: 'Starch', def: 'A carbohydrate found in energy-giving foods such as cereals, potatoes, and sugarcane sugar.' },
          { word: 'Fats', def: 'Energy-giving nutrients found in oils, butter, cashew nuts, and almonds (needed in small amounts).' },
          { word: 'Proteins', def: 'Body-building nutrients needed for growth and tissue repair (found in milk, eggs, pulses, meat, fish).' },
          { word: 'Vitamins', def: 'Protective nutrients in fruits and vegetables that help fight diseases and keep us healthy.' },
          { word: 'Minerals', def: 'Protective nutrients that keep the body healthy and working properly.' },
          { word: 'Caries', def: 'Tooth decay caused when stuck food particles rot, leading to pain, bad breath, and chewing trouble.' }
        ],
        pointsToRemember: [
          'Food gives energy and growth; without enough proper food, a child becomes weak, unhealthy, and unable to work.',
          'Different foods have different nutrients (carbohydrates/starch, proteins, fats, vitamins, minerals) plus roughage and water.',
          'Carbohydrates and fats give energy; proteins build the body and repair tissues; vitamins and minerals protect us from diseases.',
          'Milk teeth start falling out around age six and are replaced by permanent teeth, which do not grow back if broken or damaged.',
          'Poor care causes tooth decay (caries), bad breath, and poor chewing and digestion.'
        ],
        activitiesAndExercises: [
          'Warm-up picture-tick activity for body-building, energy-giving, and protective foods.',
          'Daily food chart activity.',
          'Now You Know fill-in-the-blanks (page 12).',
          'Now You Know fill-in-the-blanks (page 13).',
          'Exercise A: 5 multiple-choice fill-in-the-blanks.',
          'Exercise B: 5 True/False questions.',
          'Exercise C: 7 short-answer questions.'
        ],
        quizQuestions: [
          { q: 'Which group of foods is rich in proteins for growth and tissue repair?', options: ['Milk, eggs, split/sprouted pulses, meat, and fish', 'Sugar, salt, and chilli', 'Only watermelon and litchi', 'Dry leaves and stones'], answer: 0, explain: 'Body-building foods are rich in proteins such as milk, eggs, split/sprouted pulses, meat, and fish.' },
          { q: 'What happens if a permanent tooth breaks or gets damaged?', options: ['It grows back in two weeks', 'It does not grow back', 'It turns into a milk tooth', 'It melts away'], answer: 1, explain: 'Permanent teeth do not grow back if broken or damaged.' },
          { q: 'What helps digestion and waste removal alongside a balanced diet?', options: ['Roughage in vegetables/salads and water', 'Only sweets and candies', 'Dry stones', 'Uncooked coal'], answer: 0, explain: 'Roughage in vegetables/salads helps digestion, and water aids digestion and waste removal.' }
        ]
      }
    ]
  },
  {
    id: 'unit-2',
    code: 'Unit 2',
    title: 'Materials',
    icon: '🧱',
    iconBg: 'bg-amber-100 text-amber-800',
    badgeName: 'Materials & States Specialist',
    chapters: [
      {
        id: 'ch-3',
        number: 3,
        title: 'Housing and Clothing',
        videoTitle: 'Housing and Clothing Full Chapter',
        videoUrl: 'https://www.youtube.com/watch?v=GGH7zLWjq6g',
        concepts: [
          { heading: 'Our House & Building Materials', text: 'A house keeps us safe from heat, cold, wind, rain, animals, and thieves, and needs a firm foundation, strong walls, and a strong roof. Houses are built with bricks, stones, cement, steel, or wood; walls/roofs often use stone or brick with cement and plaster, doors/windows use wood, glass, or metal, and floors use cement, marble, tiles, or wood (with paints/tiles for beauty; interior designers design indoor spaces).' },
          { heading: 'Features of a Good House & Helpers', text: 'Needs windows (with grills for safety and wire mesh to keep out flies and mosquitoes) for sunlight and fresh air, open spaces like balconies and verandahs, a strong main door with a lock and peephole, fresh water supply/storage tanks, proper electrical connections, good drainage for dirty water, and plants around the house for fresh air. Plumbers fix water fittings/appliances, and electricians install/maintain electrical equipment.' },
          { heading: 'Care of a Good House & Preventing Mosquitoes', text: 'Keep the house clean and tidy; wash kitchen platforms, sinks, bathrooms, toilets, and washbasins daily; throw garbage in covered bins; and stop water from collecting around the house to prevent mosquito breeding (malaria and dengue).' },
          { heading: 'Clothing, Spinning, Weaving & Fibres (Natural vs. Synthetic)', text: 'Clothes protect us from sun, wind, rain, cold, dust, and insect bites, and make us look smart. Early humans wore animal skins and leaves; modern cloth is made by spinning fibres into yarn (using spindles or spinning wheels/charkha) and weaving on handlooms or machines. Natural fibres come from plants and animals—cotton (from cotton bolls), jute (from outer skin/stem of jute plant), wool (from sheep, goat, camel hair), and silk (from silkworm cocoons). Synthetic fibres are human-made fibres such as nylon, terylene, rayon, and polyester.' },
          { heading: 'Care of Clothes & Personal Cleanliness', text: 'Wash with soap or detergent and rinse thoroughly; do not squeeze synthetic clothes hard after rinsing; air woollens in the sun after winter and store with neem leaves or mothballs; dry-clean delicate wool and silk. Wear clean clothes to avoid skin trouble and infections, and do not lend/share personal clothes.' }
        ],
        newWords: [
          { word: 'Foundation', def: 'The firm base of a house that supports strong walls and a strong roof.' },
          { word: 'Grills', def: 'Metal bars fitted on windows for safety.' },
          { word: 'Wire mesh', def: 'Fine net/screen on windows that lets fresh air in while keeping flies and mosquitoes out.' },
          { word: 'Drainage', def: 'Channels or pipes that carry dirty water away cleanly from a house.' },
          { word: 'Stagnant', def: 'Still, standing water that does not flow and can allow mosquitoes (spreading malaria and dengue) to breed.' },
          { word: 'Rinse', def: 'To wash out soap or detergent with clean water.' },
          { word: 'Appliance', def: 'A device or fitting used for household or water/electrical tasks.' },
          { word: 'Pedestrian', def: 'A person walking along a road or footpath.' },
          { word: 'First aid', def: 'Immediate help given to an injured person before doctor or hospital care.' }
        ],
        pointsToRemember: [
          'Houses protect us from heat, cold, wind, rain, animals, and thieves, must be strong, and need daily care and proper drainage.',
          'Preventing stagnant water and using covered bins stops mosquitoes from spreading malaria and dengue.',
          'Clothes protect us; fibres are natural (cotton, jute, wool, silk) or synthetic (nylon, terylene, rayon, polyester) and are spun into yarn and woven into cloth.',
          'Take care of clothes (rinse well, do not wring synthetic clothes hard, store woollens with neem leaves/mothballs, dry-clean delicate wool/silk) and always wear clean, unshared clothes.'
        ],
        activitiesAndExercises: [
          'Warm-up word unscramble for caravan, tent, houseboat, and igloo.',
          'Now You Know fill-in-the-blanks (page 16).',
          'Now You Know sorting natural vs. synthetic fibres (page 17).',
          'Activity listing five household clothes and their fibres.',
          'Exercise A: 5 fill-in-the-blanks.',
          'Exercise B: 5 True/False questions.',
          'Exercise C: 5 short-answer questions.',
          'Album task: Draw/paste clothes worn in three different states.',
          'Brainstorm: Give reasons for 4 house/clothing rules.',
          'Project Idea: Two fabric charts for natural and synthetic fibres with fibre names.'
        ],
        quizQuestions: [
          { q: 'What do wire mesh screens on windows keep out?', options: ['Sunlight and breeze', 'Flies and mosquitoes', 'Rainwater only', 'Floor tiles'], answer: 1, explain: 'Wire mesh on windows keeps out flies and mosquitoes.' },
          { q: 'Which of these is a natural fibre and which is synthetic?', options: ['Cotton is natural; nylon is synthetic', 'Nylon is natural; wool is synthetic', 'Silk is synthetic; polyester is natural', 'Jute is synthetic; terylene is natural'], answer: 0, explain: 'Cotton, jute, wool, and silk are natural fibres; nylon, terylene, rayon, and polyester are synthetic.' },
          { q: 'How should woollen clothes be stored after winter?', options: ['Aired in the sun and stored with neem leaves or mothballs', 'Soaked in stagnant water', 'Left on the floor', 'Burned in a stove'], answer: 0, explain: 'Air woollens in the sun after winter and store them with neem leaves or mothballs.' }
        ]
      },
      {
        id: 'ch-4',
        number: 4,
        title: 'Solids, Liquids and Gases',
        videoTitle: 'Characteristics of Solid, Liquid and Gas',
        videoUrl: 'https://www.youtube.com/watch?v=EtSQDdbMTQI',
        concepts: [
          { heading: 'Three States of Materials', text: 'Materials around us (rocks, soil, wood, water, air, etc.) are divided into solids, liquids, and gases.' },
          { heading: 'Solids', text: 'Solids have a definite shape, can be kept/stacked without a container, and include blocks, books, candles, furniture, bricks, stones, wood, glass, utensils, vehicles, and toys.' },
          { heading: 'Liquids & Melting Metals in Furnaces/Moulds', text: 'Liquids have no definite shape of their own, take the shape of their container, and flow easily from a higher level to a lower level (examples: water, milk, oil, petrol). Metals like gold, silver, and iron can be heated in a furnace into liquid and poured into moulds to make shapes.' },
          { heading: 'Gases', text: 'Air is a mixture of gases; gases have no definite shape, generally cannot be seen, spread out in all directions, and must be kept in closed containers (used in tyres, footballs, balloons; we breathe oxygen).' },
          { heading: 'Change of State (Freezing, Melting, Evaporating, Condensing)', text: 'Heating or cooling changes materials between states—such as water freezing into ice, ice/butter/metals melting on heating, water evaporating into steam/water vapour on heating, and vapour condensing into water droplets on cooling. Coconut oil is liquid at room temperature and freezes in winter.' },
          { heading: 'Solubility: Soluble vs. Insoluble Substances', text: 'Substances that dissolve completely in a liquid are soluble (salt and sugar in water), while those that do not are insoluble (sand, stone, glass, plastic, wood, and oil, which floats on water).' }
        ],
        newWords: [
          { word: 'Furnace', def: 'A high-heat chamber used to heat metals like gold, silver, and iron until they melt into liquid.' },
          { word: 'Mould', def: 'A shaped hollow form into which melted liquid material is poured to take a shape.' },
          { word: 'Freeze', def: 'To change from a liquid to a solid on cooling (e.g., water freezing into ice, coconut oil freezing in winter).' },
          { word: 'Melt', def: 'To change from a solid to a liquid on heating (e.g., ice, butter, or metals).' },
          { word: 'Dissolve', def: 'To mix evenly into a liquid so it forms a clear/uniform mixture.' },
          { word: 'Soluble', def: 'Able to dissolve completely in a liquid (such as salt and sugar in water).' },
          { word: 'Insoluble', def: 'Not able to dissolve in a liquid (such as sand, stone, glass, plastic, wood, and oil).' }
        ],
        pointsToRemember: [
          'Materials around us are solids, liquids, or gases.',
          'Solids have a definite shape; liquids have no definite shape, take the container shape, and flow from higher to lower level; gases have no definite shape, usually cannot be seen, and spread in all directions.',
          'Ice, water, and steam/water vapour are states of water and change on heating or cooling (freezing, melting, evaporating, condensing).',
          'Salt and sugar are soluble in water, while sand, stone, glass, plastic, wood, and oil (which floats) are insoluble.'
        ],
        activitiesAndExercises: [
          'Warm-up naming evaporation, condensation, freezing, and melting.',
          'Liquid-shape activity with cup, saucer, and glass.',
          'Ice/steam/droplet heating-and-cooling activity.',
          'Salt-and-sand solubility activity.',
          'Now You Know activity (page 20).',
          'Now You Know activity (page 21).',
          'Exercise A: 5 multiple-choice fill-in-the-blanks.',
          'Exercise B: 5 True/False questions.',
          'Exercise C: 7 short-answer questions.',
          'Task: Identify heating or cooling for 4 water changes.',
          'Brainstorm: Solid and liquid foods eaten/drunk.',
          'Project Idea: Two-part chart on water in freezer vs. heated water.'
        ],
        quizQuestions: [
          { q: 'Which substances are soluble in water?', options: ['Salt and sugar', 'Sand and stone', 'Glass and plastic', 'Wood and oil'], answer: 0, explain: 'Salt and sugar dissolve completely in water (soluble), while sand, stone, glass, plastic, wood, and oil are insoluble.' },
          { q: 'What happens to oil when placed in water?', options: ['It dissolves completely', 'It is insoluble and floats on water', 'It turns into a solid block', 'It disappears into gas'], answer: 1, explain: 'Oil is insoluble in water and floats on water.' }
        ]
      }
    ]
  },
  {
    id: 'unit-3',
    code: 'Unit 3',
    title: 'The World of the Living',
    icon: '🌿',
    iconBg: 'bg-emerald-100 text-emerald-700',
    badgeName: 'Living World & Body Systems Scholar',
    chapters: [
      {
        id: 'ch-5',
        number: 5,
        title: 'Living and Non-Living Things',
        videoTitle: 'Living and Non-Living Things for Kids',
        videoUrl: 'https://www.youtube.com/watch?v=yW5VbMEDRJk',
        concepts: [
          { heading: 'Living vs. Non-Living Things', text: 'Human beings, plants, and animals are living things; toys, vehicles, books, furniture, buildings, sun, moon, stars, mountains, rocks, sand, soil, air, and water are non-living things.' },
          { heading: 'Natural vs. Man-Made Non-Living Things', text: 'Sun, moon, stars, mountains, rocks, sand, soil, air, and water are natural non-living things; toys, vehicles, books, furniture, and buildings are man-made non-living things.' },
          { heading: 'Characteristic 1: Move', text: 'Animals move from place to place for food, shelter, or safety (legs to walk/run, scales to crawl like snakes, wings to fly like birds, fins/tail to swim like fish; cheetahs are fast on land). Plants stay in one place but show slow movements (sunflowers turning toward the sun, buds opening) or fast movements (Mimosa / touch-me-not leaves folding when touched). Non-living things do not move on their own.' },
          { heading: 'Characteristic 2: Grow & Characteristic 3: Need Food', text: 'Grow: Babies grow into adults, fawns into deer, saplings into trees, and buds into flowers; non-living things like tables or computers do not grow. Need food: Animals eat plants or other animals for energy and growth; plants make their own food using air, water, sunlight, and soil nutrients. Non-living things like dolls or teddy bears do not eat.' },
          { heading: 'Characteristic 4: Breathe & Characteristic 5: Reproduce', text: 'Breathe: Humans and most land animals breathe through their nose, fish use gills, insects use air holes, and plants take in air through tiny pores in leaves; non-living things do not breathe. Reproduce: Living things produce young ones—some animals give birth to young ones (humans, elephants, cats), some lay eggs that hatch (birds, fish, snakes; ostrich egg is the largest), and most plants grow from seeds.' },
          { heading: 'Characteristic 6: Feel', text: 'Animals and humans use sense organs (eyes, ears, nose, tongue, skin) to feel surroundings, pain, temperature, and touch; plants sense sunlight (branches grow toward light) and water (roots grow toward water). Non-living things have no feelings.' }
        ],
        newWords: [
          { word: 'Sapling', def: 'A young tree growing from a seed or shoot.' },
          { word: 'Gills', def: 'Breathing organs used by fish to take in air/oxygen in water.' },
          { word: 'Suffocated', def: 'Unable to breathe properly due to lack of air.' },
          { word: 'Hatch', def: 'To break out of an egg as a young animal emerges.' },
          { word: 'Reproduction', def: 'The process by which living things produce young ones of their own kind.' },
          { word: 'Pinch', def: 'To squeeze or nip tightly between thumb and finger.' }
        ],
        pointsToRemember: [
          'Humans, plants, and animals are living things; sun, moon, stars, mountains, rocks, sand, soil, air, and water are natural non-living things; toys, vehicles, books, furniture, and buildings are man-made non-living things.',
          'Plants and animals differ in how they move, get food, breathe, reproduce, and sense.',
          'Living things move, grow, need food, breathe, reproduce, and feel.'
        ],
        activitiesAndExercises: [
          'Warm-up riddles with drawing/pasting boxes.',
          'Picture activity identifying natural vs. man-made items.',
          'Now You Know fill-in-the-blanks.',
          'Now You Know word unscrambling ("Living things move and feel").',
          'Observation activity with two living and two non-living things.',
          'Exercise A: 5 fill-in-the-blanks.',
          'Exercise B: 5 one-sentence answers.',
          'Exercise C: 3 short-answer questions.',
          'Snake word search task.',
          'Feelings/emotions matching task for 4 situations (Happy, Surprised, Sad, Angry).',
          'Brainstorm: 3 similarities and 3 differences between a rabbit and a rose plant.',
          'Project Idea: Living things vs. non-living things collages.'
        ],
        quizQuestions: [
          { q: 'Which egg is mentioned as the largest egg?', options: ['Ostrich egg', 'Hen egg', 'Duck egg', 'Sparrow egg'], answer: 0, explain: 'The ostrich egg is the largest egg.' },
          { q: 'How do plants sense their surroundings?', options: ['Branches grow toward sunlight and roots grow toward water', 'They bark and run', 'They wear glasses', 'They drive vehicles'], answer: 0, explain: 'Plants sense light (branches grow toward light) and water (roots grow toward water).' }
        ]
      },
      {
        id: 'ch-6',
        number: 6,
        title: 'Parts of a Plant',
        videoTitle: 'Parts of a Plant – Roots, Stems and Leaves',
        videoUrl: 'https://www.youtube.com/watch?v=cEX3x4-dQJI',
        concepts: [
          { heading: 'Plant Parts & Root System (Tap vs. Fibrous)', text: 'Plants differ in size, branches, leaves, flowers, and fruits, and most have roots, stems, leaves, flowers, and fruits. A plant has an underground root and an above-ground shoot (stem, branches, leaves, buds, flowers, fruits). Tap roots have one main root with smaller side roots (e.g., hibiscus, tomato), while fibrous roots are a bunch of thin, thread-like roots (e.g., corn, wheat, rice). Roots fix the plant in soil, absorb water and minerals, and sometimes store food (e.g., carrot, radish, turnip; potato is a stem).' },
          { heading: 'Stems: Trees, Shrubs, Herbs, Climbers & Creepers', text: 'Stems hold branches, leaves, buds, flowers, and fruits; trees have woody trunks (neem, mango, banyan; trunk rings show yearly growth), shrubs have hard woody stems near the ground (rose), and herbs have soft stems—including climbers needing support (pea, money plant) and creepers spreading on the ground (pumpkin, watermelon). Stems carry water/minerals from roots, transport food from leaves, and sometimes store food (potato, sugarcane).' },
          { heading: 'Leaves, Stomata & Photosynthesis', text: 'Leaves have a flat blade/lamina, veins, and tiny pores called stomata (for air exchange and releasing extra water), and use green chlorophyll, sunlight, water, and carbon dioxide to make food (photosynthesis) while giving off oxygen.' },
          { heading: 'Flowers, Fruits & Seeds', text: 'Flowers help in reproduction and turn into fruits containing seeds (one seed like mango/peach or many seeds like custard apple/orange/apple/watermelon/papaya). Seeds need water and warmth to grow into a new plant (and some plants like potato grow from "eyes").' }
        ],
        newWords: [
          { word: 'Tap root', def: 'One main root with smaller side roots growing from it (e.g., hibiscus, tomato).' },
          { word: 'Fibrous root', def: 'A bunch of thin, thread-like roots growing from the base of the stem (e.g., corn, wheat, rice).' },
          { word: 'Lamina', def: 'The flat, broad blade of a leaf.' },
          { word: 'Vein', def: 'A line/vessel in a leaf blade that carries water and food.' },
          { word: 'Stomata', def: 'Tiny pores on leaves used for air exchange and releasing extra water.' },
          { word: 'Fragrance', def: 'A pleasant, sweet smell, such as from flowers.' }
        ],
        pointsToRemember: [
          'A plant has an underground root system and an above-ground shoot system (stem, branches, leaves, buds, flowers, fruits).',
          'Tap roots vs. fibrous roots; trees (woody trunk, rings show yearly growth), shrubs, herbs, climbers, and creepers.',
          'Roots absorb water/minerals and anchor the plant (sometimes storing food like carrot, radish, turnip); stems transport water/food and sometimes store food (potato, sugarcane).',
          'Leaves perform photosynthesis using chlorophyll, sunlight, water, and carbon dioxide, giving off oxygen; flowers form fruits with seeds that grow with water and warmth.'
        ],
        activitiesAndExercises: [
          'Warm-up picture-pair ticking.',
          'Now You Know fill-in-the-blanks (page 29).',
          'Now You Know fill-in-the-blanks (page 30).',
          'Now You Know fill-in-the-blanks (page 41).',
          'Exercise A: 5 fill-in-the-blanks.',
          'Exercise B: 5 one-word answers.',
          'Exercise C: 6 short-answer questions.',
          'Exercise D: Draw and label different parts of a plant and a leaf.',
          'Word search task for 8 plant parts: Root, Shoot, Stem, Branch, Flower, Fruit, Leaf, Bud.',
          'Brainstorm: Polythene bag tied around all leaves.',
          'Project Idea 1: Sorting 10 leaves by size and edges.',
          'Project Idea 2: White gladioli stems in blue-ink water.'
        ],
        quizQuestions: [
          { q: 'Which of these plants has a fibrous root system?', options: ['Wheat, corn, or rice', 'Carrot, radish, or turnip', 'Mango tree', 'Rose shrub'], answer: 0, explain: 'Corn, wheat, and rice have fibrous roots; carrot, radish, and turnip are roots that store food.' },
          { q: 'What do seeds need to grow into a new plant?', options: ['Water and warmth', 'Only dark stones', 'Salt water and ice', 'Metal cans'], answer: 0, explain: 'Seeds need water and warmth to grow into a new plant.' }
        ]
      },
      {
        id: 'ch-7',
        number: 7,
        title: 'Birds: Food and More',
        videoTitle: 'Birds (Beaks / Nests / Claws / Food)',
        videoUrl: 'https://www.youtube.com/watch?v=ngsO5iQtVN4',
        concepts: [
          { heading: 'Food & Beaks Matched to Diet', text: 'Birds eat grains, fruits, seeds, insects, fish, and small animals using beaks and claws rather than teeth. Beak shapes match food: short, hard, pointed beaks in sparrow/pigeon/peacock crack seeds/grains; strong, curved beaks in parakeets crack fruits/nuts; short, broad, sticky beaks in swallows catch insects in flight; strong, chisel-like pointed beaks in woodpeckers tap bark and use a long sticky tongue for insects; long, thin, pointed beaks in hummingbirds sip nectar; long, thin, slightly curved beaks in hoopoes pull insects from soil; broad, flat beaks with side holes in ducks/swans strain muddy water for plants/insects; long, broad, pointed beaks in kingfishers/herons catch fish; and strong, sharp, hooked beaks in eagles/hawks/kites/vultures tear flesh.' },
          { heading: 'Feet, Claws, Flight & Feathers', text: 'Feet and claws help birds catch/hold food, fight, and move: perching birds (sparrows, crows) have three toes in front and one behind to grip branches even while sleeping; scratching birds (hens) have strong legs with three front toes and one back toe with sharp, hard claws for digging seeds/worms; climbing birds (woodpeckers) have two toes in front and two behind with sharp claws to grip tree trunks; wading birds (herons, cranes) have long legs with spread-out toes to walk in shallow water; swimming birds (ducks) have webbed toes; and birds of prey have strong, sharp, curved claws called talons. Small birds like sparrows/hummingbirds flap wings, kites glide, and ostriches/kiwis cannot fly. Down feathers keep birds warm, and flight feathers on wings and tail help them fly.' },
          { heading: 'Nests & Caring for Young', text: 'Birds build nests from grass, twigs, mud, moss, feathers, or wool—such as the tailor bird sewing large leaves with plant fibres, the weaver bird weaving a bottle-shaped grass nest hanging upside down with a bottom tunnel opening, the woodpecker pecking a tree hole lined with wood chips, and the penguin making a pebble/stone nest on the ground and holding its egg on its feet. Parents keep eggs warm, feed hatched chicks (which start with eyes closed and no feathers), and teach them to fly.' }
        ],
        newWords: [
          { word: 'Down feathers', def: 'Soft, fluffy feathers that keep a bird warm.' },
          { word: 'Flight feathers', def: 'Strong feathers on a bird\'s wings and tail that help it fly and steer.' }
        ],
        pointsToRemember: [
          'Birds have no teeth and use beaks and claws suited to their food, movement, and habitat.',
          'Down feathers keep birds warm and flight feathers help them fly; ostriches and kiwis cannot fly.',
          'Birds build different nests (tailor bird, weaver bird, woodpecker, penguin) and parents warm eggs, feed chicks, and teach them to fly.'
        ],
        activitiesAndExercises: [
          'Warm-up bird coloring.',
          'Bird-feeding observation activity.',
          'Now You Know fill-in-the-blanks.',
          'Exercise A: 5 fill-in-the-blanks.',
          'Exercise B: Name two birds for 5 types.',
          'Exercise C: Match feet/claws to 4 birds.',
          'Exercise D: 7 short-answer questions.',
          'Odd-one-out task.',
          'Brainstorm: Observing 4 bird beaks and which cannot eat meat.',
          'Project Idea: Bird Study research and drawing/pasting.'
        ],
        quizQuestions: [
          { q: 'Which birds cannot fly?', options: ['Ostriches and kiwis', 'Sparrows and swallows', 'Eagles and kites', 'Hummingbirds and ducks'], answer: 0, explain: 'Ostriches and kiwis are flightless birds mentioned in the syllabus.' },
          { q: 'Which bird sews large leaves together using plant fibres to make its nest?', options: ['Tailor bird', 'Penguin', 'Woodpecker', 'Peacock'], answer: 0, explain: 'The tailor bird sews large leaves with plant fibres to build its nest.' }
        ]
      },
      {
        id: 'ch-8',
        number: 8,
        title: 'Man: The Living Machine',
        videoTitle: 'Human body organs for kids',
        videoUrl: 'https://www.youtube.com/watch?v=i5aXwiC3wWc',
        concepts: [
          { heading: 'External Organs, Internal Organs & Organ Systems', text: 'Body parts performing special tasks are organs—including external organs outside the body (arms, legs, eyes, nose, ears) and internal organs inside the body (brain, heart, lungs, liver, stomach, kidneys). Organs working together as a group form an organ system.' },
          { heading: 'Skeletal System & Muscular System', text: 'Skeletal system: 206 bones in an adult human body (babies start with more than 300 bones that fuse as they grow) joined together to give shape, support, movement, and protection to internal organs (skull, neck bones, ribs, arm bones, backbone, hip bone, hand bones, leg bones, foot bones). Muscular system: Muscles under the skin attached to bones that allow movement.' },
          { heading: 'Digestive System', text: 'Digestive system breaks food into simple forms for the body—from mouth (teeth chew and saliva mixes with food) down the food pipe to the stomach (mixes with digestive juices) and small intestine (blood absorbs useful nutrients), while undigested waste passes through the large intestine and out the anus.' },
          { heading: 'Respiratory, Circulatory & Nervous Systems', text: 'Respiratory system: Nose, windpipe, and balloon-like lungs take in oxygen and breathe out carbon dioxide. Circulatory system: Heart, blood, and blood vessels pump and carry blood (with nutrients and oxygen) throughout the body. Nervous system: Brain, spinal cord, and nerves act like message lines connecting sense organs (eyes, ears, nose, tongue, skin) to the brain to control actions and understand sensations.' },
          { heading: 'Excretory & Reproductive Systems', text: 'Excretory system: Kidneys remove urine, skin removes sweat, large intestine removes solid waste, and lungs remove carbon dioxide. Reproductive system: Helps produce babies.' }
        ],
        newWords: [
          { word: 'Organ', def: 'A body part that performs a special task (external like eyes/ears/arms/legs or internal like brain/heart/lungs/liver/stomach/kidneys).' },
          { word: 'Organ System', def: 'A group of organs working together to perform a major body function.' },
          { word: 'Oxygen', def: 'A gas taken in by the respiratory system and carried by blood to body parts.' },
          { word: 'Carbon dioxide', def: 'A waste gas breathed out by the lungs.' },
          { word: 'Saliva', def: 'Liquid in the mouth that mixes with chewed food to start digestion.' }
        ],
        pointsToRemember: [
          'Our body works like a machine with external and internal organs and organ systems working together.',
          'Adults have 206 bones (babies start with more than 300), muscles attach to bones for movement, and digestion absorbs nutrients in the small intestine.',
          'Lungs take in oxygen and release carbon dioxide; heart pumps blood with nutrients and oxygen; brain, spinal cord, and nerves carry messages; kidneys, skin, large intestine, and lungs remove wastes.'
        ],
        activitiesAndExercises: [
          'Warm-up naming 5 body parts.',
          'Heartbeat activity before and after jumping 50 times.',
          'Now You Know fill-in-the-blanks.',
          'Exercise A: 5 fill-in-the-blanks.',
          'Exercise B: Match 5 organ systems.',
          'Exercise C: 5 one-word answers.',
          'Exercise D: 6 short-answer questions.',
          'Organ-system crossword puzzle task.',
          'Brainstorm: Body actions like a machine.',
          'Project Idea: 5 sense/observation experiments.'
        ],
        quizQuestions: [
          { q: 'Where does blood absorb useful nutrients from digested food?', options: ['Small intestine', 'Skull', 'Windpipe', 'Outer ear'], answer: 0, explain: 'In the small intestine, blood absorbs useful nutrients, while undigested waste goes through the large intestine and out the anus.' },
          { q: 'Which parts make up the nervous system?', options: ['Brain, spinal cord, and nerves', 'Stomach, liver, and kidneys', 'Ribs, hip bone, and foot bones', 'Lungs and windpipe'], answer: 0, explain: 'The brain, spinal cord, and nerves form the nervous system.' }
        ]
      },
      {
        id: 'ch-9',
        number: 9,
        title: 'Safety',
        videoTitle: 'First Aid Quiz for Kids',
        videoUrl: 'https://www.youtube.com/watch?v=5E9g7VVHXeA',
        concepts: [
          { heading: 'Safety at Home', text: 'Handle sharp objects like knives and scissors carefully; keep toys and shoes off the floor so nobody trips; never touch switches/plugs with wet hands or play with electrical appliances; do not play with matchsticks or go near gas stoves, hot utensils, or boiling water; do not hide in cupboards or cover your face with polythene bags; take medicines only with an adult.' },
          { heading: 'Safety in the Classroom & While Playing', text: 'In the classroom: Do not run in class or climb on desks; avoid fighting; keep sharp/pointed objects like pencils away from eyes, ears, nose, and mouth and never poke friends; do not throw things or leave water/banana peels on the floor. While playing: Do not push others, wait your turn, follow game rules, avoid hitting with equipment, and swim only in shallow water with an adult.' },
          { heading: 'Safety on the Road', text: 'Walk on the footpath, cross at zebra crossings or green pedestrian signals, never run/play on the road or get into/out of a moving vehicle, keep arms/head inside vehicles, avoid strangers, wear a helmet on a bicycle/two-wheeler, and wear a car seat belt.' },
          { heading: 'First Aid & First-Aid Box Contents', text: 'First aid is immediate help given to an injured person before doctor/hospital care. Wash a minor wound first before applying medicine; for burns, pour cold water to cool it and relieve pain, then apply burn ointment; do not crowd an injured person, and help them sit or lie down. A first-aid box typically holds band-aids, absorbent cotton, sterile gauze pads, gauze bandages, antiseptic lotion (like Dettol), antiseptic cream, burn ointment (like Burnol), small scissors, thermometer, small torch, small soap, tweezers, and emergency phone numbers.' }
        ],
        newWords: [
          { word: 'Appliance', def: 'A household or electrical device that must be used safely and never played with.' },
          { word: 'Pedestrian', def: 'Someone walking on foot; should walk on footpaths and cross at zebra crossings or green pedestrian signals.' },
          { word: 'First aid', def: 'Immediate care given to an injured person before doctor or hospital treatment.' }
        ],
        pointsToRemember: [
          'Useful things can cause accidents if used carelessly, and accidents happen suddenly.',
          'Follow safety rules at home, in class, on the playground, and on the road.',
          'Give first aid immediately when someone is hurt, cool burns with cold water, and do not crowd the injured person.'
        ],
        activitiesAndExercises: [
          'Warm-up word unscramble for knife, scissor, and fire.',
          'Family doctor contact activity.',
          'Now You Know tick/cross activity.',
          'Exercise A: 5 fill-in-the-blanks.',
          'Exercise B: 5 True/False questions.',
          'Exercise C: 5 short-answer questions.',
          'Making a first-aid box task (6 steps).',
          'Brainstorm: Community helpers who keep us safe.',
          'Project Idea: School safety rules list and banners.'
        ],
        quizQuestions: [
          { q: 'Which items belong in a first-aid box?', options: ['Band-aids, cotton, sterile gauze, antiseptic lotion/cream, burn ointment, thermometer, emergency numbers', 'Matches, wet plugs, and loose nails', 'Only heavy stones', 'Loose sweets'], answer: 0, explain: 'A first-aid box holds band-aids, absorbent cotton, sterile gauze pads, bandages, antiseptic lotion/cream, burn ointment, small scissors, thermometer, small torch, small soap, tweezers, and emergency numbers.' },
          { q: 'Never touch electrical switches or plugs with:', options: ['Wet hands', 'Dry clean hands', 'A thermometer', 'A pencil'], answer: 0, explain: 'Never touch switches or plugs with wet hands or play with electrical appliances.' }
        ]
      }
    ]
  },
  {
    id: 'unit-4',
    code: 'Unit 4',
    title: 'Moving Things, People and Ideas',
    icon: '📏',
    iconBg: 'bg-sky-100 text-sky-700',
    badgeName: 'Measurement & Forces Investigator',
    chapters: [
      {
        id: 'ch-10',
        number: 10,
        title: 'Measurement',
        videoTitle: 'Units of Measurement',
        videoUrl: 'https://www.youtube.com/watch?v=Z0CcUyFzeZ4',
        concepts: [
          { heading: 'Why We Need Standard Units', text: 'Measurement tells us "how much" quantity or amount something has (length, weight, capacity/volume, time, temperature). Long ago people used body parts (handspan, footspan, cubit, stride), stones, or pots, which varied by person and caused confusion—so people adopted fixed units.' },
          { heading: 'Length, Weight & Capacity Units and Tools', text: 'Length: Standard unit is the metre (m); longer distances use kilometres (km) [1 km = 1000 m] and shorter lengths use centimetres (cm) [1 m = 100 cm], measured with measuring tapes, metre rods, or rulers. Weight: Measured in kilograms (kg) for heavier weights and grams (g) for lighter weights [1 kg = 1000 g] using weighing machines, common/two-pan balances, spring balances, or digital balances. Capacity: Amount of liquid a container can hold, measured in litres (l) and millilitres (ml) [1 l = 1000 ml] using measuring cylinders and cans.' },
          { heading: 'Time & Temperature Units and Tools', text: 'Time: Measured in hours, minutes, and seconds [1 hour = 60 minutes, 1 minute = 60 seconds] on a watch or clock. Temperature: How hot or cold something is, measured with a thermometer in degree Celsius (°C) or degree Fahrenheit (°F).' }
        ],
        newWords: [
          { word: 'Quantity', def: 'An amount or how much of something there is (such as length, weight, capacity, time, or temperature).' },
          { word: 'Capacity', def: 'The amount of liquid a container can hold, measured in litres (l) and millilitres (ml).' },
          { word: 'Thermometer', def: 'An instrument used to measure temperature in degree Celsius (°C) or degree Fahrenheit (°F).' },
          { word: 'Units', def: 'Fixed standard amounts used to measure quantities clearly and accurately.' }
        ],
        pointsToRemember: [
          'Measurements are important and use fixed standard units instead of varying body parts or vessels.',
          'Metre (m) is the standard unit for length (1 km = 1000 m, 1 m = 100 cm); gram (g) and kilogram (kg) for weight (1 kg = 1000 g); litre (l) and millilitre (ml) for capacity (1 l = 1000 ml); hours, minutes, and seconds for time (1 hr = 60 min, 1 min = 60 sec); thermometers measure temperature in °C or °F.'
        ],
        activitiesAndExercises: [
          'Warm-up choosing weight, temperature, length, and time.',
          'Pencil-and-eraser measurement activity.',
          'Vegetable-weighing activity.',
          'Liquid-capacity activity (milk packet, medicine bottle, oil can).',
          'School-time questions.',
          'Daily habit fill-in-the-blanks.',
          'Exercise A: 5 multiple-choice fill-in-the-blanks.',
          'Exercise B: Match 5 instruments.',
          'Exercise C: 6 short-answer questions.',
          'Exercise D: Identify instrument in 2 pictures.',
          'Boat A vs. Boat B weight task.',
          'Brainstorm: Choose measurement units for 5 items.',
          'Project Idea: Estimating vs. measuring 5 classmates\' heights.'
        ],
        quizQuestions: [
          { q: 'How many millilitres (ml) equal 1 litre (l), and how many grams (g) equal 1 kilogram (kg)?', options: ['1000 ml = 1 l and 1000 g = 1 kg', '10 ml = 1 l and 10 g = 1 kg', '60 ml = 1 l and 60 g = 1 kg', '100 ml = 1 l and 100 g = 1 kg'], answer: 0, explain: '1 l = 1000 ml, 1 kg = 1000 g, 1 km = 1000 m, and 1 m = 100 cm.' },
          { q: 'How many minutes are in 1 hour, and how many seconds in 1 minute?', options: ['60 minutes in 1 hour; 60 seconds in 1 minute', '100 minutes in 1 hour; 100 seconds in 1 minute', '24 minutes in 1 hour; 12 seconds in 1 minute', '10 minutes in 1 hour; 10 seconds in 1 minute'], answer: 0, explain: '1 hour = 60 minutes and 1 minute = 60 seconds.' }
        ]
      },
      {
        id: 'ch-11',
        number: 11,
        title: 'Light, Sound and Force',
        videoTitle: 'Force and Friction',
        videoUrl: 'https://www.youtube.com/watch?v=D23SNc61cRA',
        concepts: [
          { heading: 'Light, Luminous vs. Non-Luminous Objects & Shadows', text: 'We see objects when light hits them and bounces into our eyes. Objects that give out light are luminous objects (Sun—the main light source—electric bulb, candle, torch, lamp, plus glow-worms/fireflies), while those that do not are non-luminous objects. Light travels in a straight line; when an object blocks light\'s path, a dark shadow forms on a surface or ground behind it.' },
          { heading: 'Sound, Vibrations & Noise', text: 'Sound is produced by fast to-and-fro movements called vibrations and heard when vibrations reach our ears. Sounds help us communicate and recognize things; soft/pleasant sounds (like music) are agreeable, while loud, unpleasant sounds (like crackers or vehicle horns) are noise. Speak softly and avoid unnecessary loud horns or music during festivals/parties.' },
          { heading: 'Force: Push or Pull, Effects & Natural/Machine Forces', text: 'A push or pull is a force. Force can move an object, stop a moving object, change a moving object\'s direction, and lift, break, bend, twist, squeeze, or change the shape of things. Natural forces (like wind and water) and machines (like cranes) can also move things.' }
        ],
        newWords: [
          { word: 'Luminous object', def: 'An object that gives out its own light (e.g., Sun, electric bulb, candle, torch, lamp, glow-worms/fireflies).' },
          { word: 'Vibration', def: 'Fast to-and-fro movement that produces sound.' }
        ],
        pointsToRemember: [
          'We see when light hits objects and enters our eyes; luminous objects give out light, light travels in a straight line, and blocking it forms a shadow.',
          'Vibrations produce sound; soft pleasant sounds differ from loud unpleasant noise.',
          'A push or pull is a force that can start/stop motion, change direction, or lift, break, bend, twist, squeeze, or change shape; wind, water, and machines like cranes also apply force.'
        ],
        activitiesAndExercises: [
          'Warm-up sense-organ questions for 4 items.',
          'Hand-shadow puppet activity (10 shadow shapes).',
          'Now You Know activities (page 61).',
          'Push-and-pull coloring/circling activity.',
          'Exercise A: 5 multiple-choice fill-in-the-blanks.',
          'Exercise B: 4 True/False questions.',
          'Exercise C: Match 5 force actions.',
          'Exercise D: 10 short-answer questions.',
          'Animal-sounds task for 8 animals.',
          'Brainstorm: Morning walk pleasant vs. unpleasant sounds.',
          'Project Idea: Draw a moving machine and make a chart on 5 important uses of force.'
        ],
        quizQuestions: [
          { q: 'What happens when an object blocks light traveling in a straight line?', options: ['A dark shadow forms behind it', 'The object turns into a candle', 'Sound stops everywhere', 'Water freezes'], answer: 0, explain: 'Light travels in a straight line, and blocking its path forms a dark shadow on a surface or ground behind the object.' },
          { q: 'Which of these can a force do?', options: ['Move, stop, change direction, lift, break, bend, twist, squeeze, or change shape', 'Only make things invisible', 'Turn night into day', 'Measure temperature'], answer: 0, explain: 'A push or pull (force) can move, stop, change direction, and lift, break, bend, twist, squeeze, or change the shape of objects.' }
        ]
      }
    ]
  },
  {
    id: 'unit-5',
    code: 'Unit 5',
    title: 'Natural Phenomena',
    icon: '🌦️',
    iconBg: 'bg-cyan-100 text-cyan-800',
    badgeName: 'Weather & Seasons Observer',
    chapters: [
      {
        id: 'ch-12',
        number: 12,
        title: 'Weather',
        videoTitle: 'Air, Water And Weather',
        videoUrl: 'https://www.youtube.com/watch?v=kVO4UeqwQlg',
        concepts: [
          { heading: 'Weather & Daily Changes', text: 'Weather is the condition of a place at a given time regarding heat, cloudiness, wind, rain, and cold, and changes day to day and across the day (mornings and evenings are pleasant with slanting sun rays, afternoons are hottest with overhead direct sunlight, nights are cooler).' },
          { heading: 'Sun, Humidity, Clouds, Rain & Wind', text: 'Weather depends on the Sun (main heat/light source), humidity (amount of water vapour in the air—more heat increases evaporation and humidity, making humid days feel warm), clouds and rains (warm air and rising water vapour form clouds; dark clouds bring rain and cool the day), and wind (moving air caused by warm air rising and cool air rushing in; slow wind is a breeze, strong wind is windy, and strong wind with thunder/rain is a storm that can uproot trees and damage weak buildings).' },
          { heading: 'Three Main Seasons: Summer, Monsoon & Winter', text: 'Weather staying similar for a few months is a season; in the sub-continent there are three main seasons—summer (hot, sunny days; too little rain can cause drought and crop failure/famine), monsoon (cloudy, rainy days; too much rain causes floods), and winter (cold days, snowfall in some areas).' },
          { heading: 'How Weather Affects Food, Clothing, Housing & Movement', text: 'Weather affects our food (summer fruits/vegetables like watermelon, litchi, mango, pumpkin, lady\'s finger, bottle gourd, cucumber vs. winter produce like cauliflower, cabbage, carrot, tomato, peas, radish, oranges, grapes, apples, guava), clothing (warm woollens/blankets in cold weather, light clothes in hot weather, raincoats/umbrellas in rain), housing (sloping roofs in mountains/rainy areas, thick walls/roofs in hot/dry areas), and movement (bad weather makes outdoor work, play, or travel harder and can make us sick).' }
        ],
        newWords: [
          { word: 'Humidity', def: 'The amount of water vapour present in the air; higher heat increases evaporation and humidity.' },
          { word: 'Drought', def: 'A long period with too little rain, which can cause water shortage, crop failure, and famine.' }
        ],
        pointsToRemember: [
          'Weather is the condition of heat, cloudiness, wind, rain, and cold at a place and time, changing across the day and day to day.',
          'Weather depends on the Sun, humidity, clouds, rain, and wind (breeze, windy, or storm).',
          'The three main seasons are summer (drought risk with too little rain), monsoon (flood risk with too much rain), and winter, shaping food, clothes, houses, and movement.'
        ],
        activitiesAndExercises: [
          'Warm-up looking outside to check sky, rain, warmth/chill, and wind.',
          'Storm-safety drawing activity.',
          'Now You Know fill-in-the-blanks.',
          'Exercise A: 5 multiple-choice fill-in-the-blanks.',
          'Exercise B: 5 one-sentence answers.',
          'Exercise C: 5 short-answer questions.',
          'Weekly newspaper weather-chart task.'
        ],
        quizQuestions: [
          { q: 'Why do mountainous and rainy areas often have houses with sloping roofs?', options: ['So rain and snow slide off easily', 'To block all sunlight', 'To store dry leaves on top', 'To stop wind from blowing'], answer: 0, explain: 'Weather affects housing: sloping roofs suit mountains and rainy areas, while thick walls/roofs suit hot/dry areas.' },
          { q: 'Which items are listed as summer vs. winter produce?', options: ['Summer: watermelon, litchi, mango, pumpkin, lady\'s finger, bottle gourd, cucumber; Winter: cauliflower, cabbage, carrot, tomato, peas, radish, oranges, grapes, apples, guava', 'Both are the exact same single fruit', 'Only winter has mango and litchi', 'Neither has fruits or vegetables'], answer: 0, explain: 'Summer produce includes watermelon, litchi, mango, pumpkin, lady\'s finger, bottle gourd, and cucumber; winter produce includes cauliflower, cabbage, carrot, tomato, peas, radish, oranges, grapes, apples, and guava.' }
        ]
      }
    ]
  },
  {
    id: 'unit-6',
    code: 'Unit 6',
    title: 'Natural Resources',
    icon: '♻️',
    iconBg: 'bg-teal-100 text-teal-800',
    badgeName: 'Clean Environment Steward',
    chapters: [
      {
        id: 'ch-13',
        number: 13,
        title: 'Pollution',
        videoTitle: 'Types of POLLUTION - Air | Water | Soil | Noise',
        videoUrl: 'https://www.youtube.com/watch?v=7qkaz8ChelI',
        concepts: [
          { heading: 'What Pollution Is', text: 'Clean nature brings pleasant smells, birdsong, rustling leaves, and scenic views, whereas smoke, garbage, dirty drains, and loud noise make surroundings dirty and unpleasant. Adding dirty or harmful substances that make the environment impure/harmful is called pollution.' },
          { heading: 'Air Pollution', text: 'Smoke and poisonous gases from burning wood, coal, garbage, or paper, from vehicles, and from factories pollute the air. Air pollution causes breathing trouble, illness, warmer air temperatures, and weather changes. Smoking also harms the people nearby.' },
          { heading: 'Water Pollution', text: 'Factory chemicals and hot water, farm fertilizers and pesticides washed in by rain, sewage, garbage, plastic bags, washing clothes and animals in water, and oil spills all pollute water bodies. Water pollution kills aquatic life and spreads waterborne diseases like diarrhoea, cholera, typhoid, and jaundice.' },
          { heading: 'Soil Pollution', text: 'Garbage, harmful chemicals, and crop pesticides/insecticides pollute the soil. Soil pollution harms plants, helpful soil organisms, and people who eat unwashed produce sprayed with chemicals.' },
          { heading: 'Noise Pollution', text: 'Loud sounds from crackers, continuous horns, loudspeakers, traffic, construction, or machines cause headaches and hearing loss.' },
          { heading: 'Cities vs. Villages', text: 'Cities are usually more crowded and polluted than villages, though villages can still have smoke from wood and cow-dung fires and polluted ponds and wells.' },
          { heading: 'Saving the Earth', text: 'Do not litter—use covered dustbins. Use school transport, carpools, or public transport to cut private car use. Do not waste paper (it is made from trees) and plant trees. Pollution raises the Earth\'s temperature and melts polar ice.' }
        ],
        newWords: [
          { word: 'Pollute', def: 'To make air, water, or soil dirty and harmful.' },
          { word: 'Fragrance', def: 'A pleasant, sweet smell, such as from flowers.' },
          { word: 'Chirp', def: 'The short, sharp sound a small bird makes.' },
          { word: 'Rustle', def: 'The soft sound of dry leaves moving in the wind.' },
          { word: 'Sewage', def: 'Dirty waste water and waste from homes and toilets that must be carried away.' },
          { word: 'Garbage', def: 'Waste things that are thrown away, such as rubbish.' },
          { word: 'Spill', def: 'To let a liquid, such as oil, flow out by accident.' },
          { word: 'Fume', def: 'Smoke or gas with a harmful smell, such as from vehicles and factories.' }
        ],
        pointsToRemember: [
          'Clean nature has pleasant smells, birdsong, rustling leaves, and scenic views; adding dirty or harmful substances that make the environment impure is pollution.',
          'The main types are air, water, soil, and noise pollution.',
          'Smoke, chemicals, garbage, plastic, and oil spills harm air, water, and soil, our health, and living things.',
          'Loud noise causes headaches and hearing loss.',
          'Cities are usually more polluted than villages. We can help by not littering, using public transport, saving paper, and planting trees.'
        ],
        activitiesAndExercises: [
          'Warm-up: tick the wanted items and cross the unwanted ones.',
          'Neighborhood observation table: what looks dirty, smells dirty, or sounds noisy.',
          'Now You Know fill-in-the-blanks.',
          'Neighborhood vehicle smoke and leakage table activity.',
          'Exercise A: 5 multiple-choice fill-in-the-blanks.',
          'Exercise B: 5 multiple-choice questions.',
          'Exercise C: 8 short-answer questions.'
        ],
        quizQuestions: [
          { q: 'What is pollution?', options: ['Adding dirty or harmful substances that make the environment impure or harmful', 'Planting trees in a park', 'Washing hands with soap', 'Reading a science book'], answer: 0, explain: 'Pollution is adding dirty or harmful substances that make the environment impure or harmful.' },
          { q: 'Which diseases can polluted water spread?', options: ['Diarrhoea, cholera, typhoid, and jaundice', 'Only a broken leg', 'Sunburn only', 'Nothing at all'], answer: 0, explain: 'Water pollution spreads waterborne diseases like diarrhoea, cholera, typhoid, and jaundice.' },
          { q: 'Loud sounds from crackers, horns, and machines cause which kind of pollution?', options: ['Noise pollution', 'Soil pollution', 'Water pollution', 'No pollution'], answer: 0, explain: 'Loud sounds are noise pollution and can cause headaches and hearing loss.' },
          { q: 'Which is a good way to help save the Earth?', options: ['Use public transport or carpools and plant trees', 'Burn garbage', 'Throw plastic bags in the pond', 'Waste paper'], answer: 0, explain: 'Using school transport, carpools, or public transport and planting trees helps cut pollution.' }
        ]
      }
    ]
  },
  {
    id: 'unit-7',
    code: 'Unit 7',
    title: 'Our Universe',
    icon: '🪐',
    iconBg: 'bg-violet-100 text-violet-800',
    badgeName: 'Space Explorer',
    chapters: [
      {
        id: 'ch-14',
        number: 14,
        title: 'Our Earth and Its Neighbours',
        videoTitle: '',
        videoUrl: '',
        concepts: [
          { heading: 'The Shape of the Earth', text: 'Long ago people thought the Earth was flat, until voyages and space photos showed that the Earth is round. It looks flat up close only because we see a tiny part of a huge round body.' },
          { heading: 'The Solar System', text: 'The Earth is part of the solar system, with the Sun at the centre and eight planets orbiting it in fixed paths called orbits. In order from the Sun they are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. Pluto is now classified as a dwarf planet. The Sun is huge: about 1,000,000 Earths could fit inside it.' },
          { heading: 'Rotation: Day and Night', text: 'The Earth spins on its slightly tilted imaginary axis from west to east (anti-clockwise). This is called rotation. One rotation takes 24 hours and causes day and night.' },
          { heading: 'Revolution: One Year', text: 'The Earth also travels around the Sun in its orbit. This is called revolution. One revolution takes 365¼ days, or one year.' },
          { heading: 'The Sun and the Moon', text: 'The Sun is our nearest star and our main source of heat and light. The Moon is the Earth\'s natural satellite. It takes about 28–29 days to rotate and to orbit the Earth, it has craters, and it reflects sunlight. The Moon shows phases: new moon, waxing crescent, first quarter (half moon), waxing gibbous, full moon, waning gibbous, third (fourth) quarter, and waning crescent.' },
          { heading: 'Stars and Constellations', text: 'Stars are huge glowing balls of fire that we see at night; bright sunlight hides them by day. Stars form patterns called constellations, such as Ursa Major, Aquarius, Leo, and Orion.' },
          { heading: 'Studying the Sky', text: 'Astronomers study celestial bodies using a telescope. The Italian scientist Galileo Galilei made the first telescope and made key discoveries about the sky. The Greek thinker Pythagoras contributed to science, music, and astronomy.' }
        ],
        newWords: [
          { word: 'Planet', def: 'A large round body that orbits the Sun, such as the Earth.' },
          { word: 'Orbit', def: 'The fixed path a planet or satellite takes around another body.' },
          { word: 'Rotation', def: 'The spinning of the Earth on its axis once in 24 hours, causing day and night.' },
          { word: 'Revolution', def: 'The Earth\'s journey around the Sun in its orbit, taking 365¼ days.' },
          { word: 'Eclipse', def: 'When one space body moves in front of another and hides its light for a while.' },
          { word: 'Satellite', def: 'A body that moves around a planet, such as the Moon around the Earth.' },
          { word: 'Gibbous moon', def: 'A moon phase when more than half of the Moon is lit, but it is not yet full.' },
          { word: 'Crescent moon', def: 'A moon phase when only a thin curved slice of the Moon is lit.' },
          { word: 'Waxing', def: 'Growing bigger, as the lit part of the Moon does after the new moon.' },
          { word: 'Waning', def: 'Growing smaller, as the lit part of the Moon does after the full moon.' },
          { word: 'Constellation', def: 'A pattern of stars in the night sky, such as Orion.' },
          { word: 'Astronomer', def: 'A scientist who studies the Sun, Moon, planets, and stars.' },
          { word: 'Telescope', def: 'An instrument used to see faraway objects like stars and planets.' }
        ],
        pointsToRemember: [
          'The Earth is round and is one of eight planets that orbit the Sun in the solar system.',
          'Rotation (24 hours) causes day and night; revolution (365¼ days) makes one year.',
          'The Sun is our nearest star; the Moon is the Earth\'s satellite and shows phases.',
          'Stars form constellations, and astronomers use telescopes to study the sky.'
        ],
        activitiesAndExercises: [
          'Warm-up: name a neighbouring town, state, country, and continent.',
          'Ball-and-pencil activity to show the Earth\'s axis rotation.',
          'Now You Know fill-in-the-blanks and moon-phase matching (pages 74 and 75).',
          'Exercise A: 5 multiple-choice fill-in-the-blanks.',
          'Exercise B: 5 one-word answers.',
          'Exercise C: 6 short-answer questions.',
          'Drawing task: the Earth from daytime to night-time.',
          'Brainstorm: the red planet, the evening star, the ringed planet, and planet facts.',
          'Project Idea: make a solar system chart diagram.'
        ],
        quizQuestions: [
          { q: 'What causes day and night on Earth?', options: ['The Earth\'s rotation, which takes 24 hours', 'The Earth\'s revolution around the Sun', 'The Moon covering the Sun', 'Stars switching off'], answer: 0, explain: 'The Earth spins on its axis (rotation) once in 24 hours, causing day and night.' },
          { q: 'How long does one revolution of the Earth around the Sun take?', options: ['365¼ days (one year)', '24 hours', '28 days', '1,000 years'], answer: 0, explain: 'Revolution takes 365¼ days, or one year.' },
          { q: 'Which is the correct order of the first four planets from the Sun?', options: ['Mercury, Venus, Earth, Mars', 'Earth, Mars, Venus, Mercury', 'Mars, Earth, Venus, Mercury', 'Venus, Mercury, Mars, Earth'], answer: 0, explain: 'The order is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.' },
          { q: 'Who made the first telescope?', options: ['Galileo Galilei', 'Pythagoras', 'Neil Armstrong', 'Yuri Gagarin'], answer: 0, explain: 'The Italian scientist Galileo Galilei made the first telescope.' }
        ]
      },
      {
        id: 'ch-15',
        number: 15,
        title: 'Going into Space',
        videoTitle: '',
        videoUrl: '',
        concepts: [
          { heading: 'Atmosphere and Space', text: 'The Earth is surrounded by a thick layer of air called the atmosphere. Beyond it lies the never-ending region called space. Space has no air to breathe, a very low temperature, and no gravity.' },
          { heading: 'Gravity and Weightlessness', text: 'The Earth\'s pull is called gravity. It keeps things on the Earth and gives us weight. In space there is no gravity, so people and objects feel weightless.' },
          { heading: 'Astronauts and Spacesuits', text: 'People travel into space in spacecraft, such as a space shuttle, and are called astronauts (cosmonauts in Russian and taikonauts in Chinese). They wear special spacesuits that give them oxygen, control the temperature, and protect them.' },
          { heading: 'Space Milestones', text: 'The Russian cosmonaut Yuri Gagarin became the first human in space in 1961. The American astronaut Neil Armstrong became the first person to set foot on the Moon on 20 July 1969, aboard Apollo 11.' }
        ],
        newWords: [
          { word: 'Atmosphere', def: 'The thick layer of air that surrounds the Earth.' },
          { word: 'Space', def: 'The never-ending region beyond the Earth\'s atmosphere, with no air and no gravity.' },
          { word: 'Gravity', def: 'The Earth\'s pull that keeps things on the Earth and gives us weight.' },
          { word: 'Astronaut', def: 'A person who travels into space in a spacecraft.' },
          { word: 'Spacecraft', def: 'A vehicle, such as a space shuttle, that travels into space.' },
          { word: 'Instrument', def: 'A tool or device used to measure, observe, or do a special job.' }
        ],
        pointsToRemember: [
          'Space is the region beyond the Earth\'s atmosphere.',
          'Space has no air, no gravity, and a very low temperature, so people feel weightless and wear spacesuits.',
          'People who travel into space are called astronauts; Yuri Gagarin was first in space (1961) and Neil Armstrong first on the Moon (1969).'
        ],
        activitiesAndExercises: [
          'Warm-up: pick the items needed to go to the Moon.',
          'Now You Know fill-in-the-blanks.',
          'Exercise A: 3 multiple-choice fill-in-the-blanks.',
          'Exercise B: 2 one-word answers.',
          'Exercise C: 3 short-answer questions.',
          'Space-shuttle tracing and colouring task.'
        ],
        quizQuestions: [
          { q: 'What do we call the layer of air that surrounds the Earth?', options: ['The atmosphere', 'Space', 'An orbit', 'A constellation'], answer: 0, explain: 'The Earth is surrounded by a thick layer of air called the atmosphere.' },
          { q: 'Why do astronauts feel weightless in space?', options: ['There is no gravity in space', 'They are too light', 'Spacesuits are heavy', 'There is too much air'], answer: 0, explain: 'Gravity gives us weight. In space there is no gravity, so things feel weightless.' },
          { q: 'Who was the first person to walk on the Moon?', options: ['Neil Armstrong', 'Yuri Gagarin', 'Galileo Galilei', 'Pythagoras'], answer: 0, explain: 'Neil Armstrong set foot on the Moon on 20 July 1969, aboard Apollo 11.' }
        ]
      }
    ]
  }
];
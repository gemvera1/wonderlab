/* Task data ch5-8 */
Object.assign(TASKS, {

 'ch-5': {
  recall: { q: "How do a cheetah and a Mimosa plant both show movement?", a: "A cheetah runs fast on land to find food or stay safe, and a Mimosa (touch-me-not) plant folds its leaves quickly when touched. Both are living things, and living things move." },
  items: [
   { t: "Warm-up riddles", k: 0, type: "mcq", icon: "🧩", intro: "Read each riddle and pick the answer. Then draw or paste a picture of it in your book!",
     items: [
      ["I have leaves and roots, I grow from a seed, and I make my own food. What am I?", ["A plant", "A toy car", "A stone", "A book"]],
      ["I can run and eat. I breathe and I grow from a baby into an adult. What am I?", ["An animal", "A chair", "A mountain", "A cloud"]],
      ["I shine in the sky, but I do not eat, grow or breathe. What am I?", ["The Sun", "A bird", "A tree", "A fish"]],
      ["I am made by people, I have wheels and I can move, but I cannot eat or grow. What am I?", ["A toy car", "A puppy", "A sapling", "A butterfly"]]
     ] },
   { t: "Natural or man-made? Sort the non-living things", k: 1, type: "sort", icon: "🏞️", intro: "All of these are non-living. Which ones are made by nature and which ones are made by people?",
     cats: ["Natural", "Man-made"],
     map: { "Sun": "Natural", "Moon": "Natural", "Stars": "Natural", "Mountain": "Natural", "Rock": "Natural", "Sand": "Natural", "Soil": "Natural", "Water": "Natural", "Toy": "Man-made", "Vehicle": "Man-made", "Book": "Man-made", "Furniture": "Man-made", "Building": "Man-made" },
     emoji: { "Sun": "☀️", "Moon": "🌙", "Stars": "⭐", "Mountain": "⛰️", "Rock": "🪨", "Sand": "🏖️", "Soil": "🟤", "Water": "💧", "Toy": "🧸", "Vehicle": "🚌", "Book": "📖", "Furniture": "🪑", "Building": "🏢" } },
   { t: "Now You Know: fill in the blanks", k: 2, type: "fill", icon: "✏️",
     bank: ["living", "non-living", "natural", "man-made", "grow", "reproduce"],
     items: [
      ["Humans, plants and animals are ____ things.", "living"],
      ["Rocks, sand, soil, air and water are ____ non-living things.", "natural"],
      ["Toys, vehicles, books and buildings are ____ non-living things.", "man-made"],
      ["Babies ____ into adults and saplings grow into trees.", "grow"]
     ] },
   { t: "Unscramble the sentence", k: 3, type: "unscramble", icon: "🔀", intro: "Tap the words in the right order to make a sentence.",
     items: [["Living things move and feel", "This sentence tells two things that all living things do."]] },
   { t: "Observe two living and two non-living things", k: 4, type: "steps", icon: "🔍",
     steps: [
      "Look around your home or garden and find 2 living things (for example a plant and an ant or a pet).",
      "Find 2 non-living things (for example a table and a stone).",
      "For each one, ask: Does it move? Does it grow? Does it need food? Does it breathe? Does it feel?",
      "Write down your answers in a table in your notebook.",
      "Tell a friend which things are living and why."
     ], note: "Living things can do all six things. Non-living things cannot." },
   { t: "Living or non-living? Sort them", k: 4, type: "sort", icon: "🐾",
     cats: ["Living", "Non-living"],
     map: { "Rabbit": "Living", "Rose plant": "Living", "Fish": "Living", "Sapling": "Living", "Teddy bear": "Non-living", "Computer": "Non-living", "Table": "Non-living", "Stone": "Non-living" },
     emoji: { "Rabbit": "🐇", "Rose plant": "🌹", "Fish": "🐟", "Sapling": "🌱", "Teddy bear": "🧸", "Computer": "💻", "Table": "🪑", "Stone": "🪨" } },
   { t: "Exercise A: fill in the blanks", k: 5, type: "fill", icon: "📝",
     bank: ["gills", "hatch", "seeds", "nose", "sense organs", "wings", "roots"],
     items: [
      ["Fish breathe through ____.", "gills"],
      ["Most plants grow from ____.", "seeds"],
      ["Birds lay eggs, and the baby birds ____ from them.", "hatch"],
      ["Humans and most land animals breathe through the ____.", "nose"],
      ["Animals use their eyes, ears, nose, tongue and skin as ____.", "sense organs"]
     ] },
   { t: "Exercise B: answer in one sentence", k: 6, type: "short", icon: "💬",
     items: [
      ["Name two living things.", "A dog and a tree are living things. (Humans, plants and animals are all living.)"],
      ["Name two natural non-living things.", "The Sun and water are natural non-living things. (Moon, stars, rocks, sand, soil and air are others.)"],
      ["How does a snake move?", "A snake uses its scales to crawl along the ground."],
      ["How do fish breathe?", "Fish breathe through gills."],
      ["Which egg is the largest?", "The ostrich egg is the largest egg."]
     ] },
   { t: "Exercise C: short answers", k: 7, type: "short", icon: "📚",
     items: [
      ["Name the six characteristics of living things.", "Living things move, grow, need food, breathe, reproduce and feel."],
      ["How are plants different from animals in the way they move?", "Animals move from place to place, but plants stay in one place. Plants show only slow movements (a sunflower turning to the Sun) or fast movements (a Mimosa leaf folding)."],
      ["Why is a teddy bear non-living?", "A teddy bear does not move on its own, grow, eat, breathe, reproduce or feel, so it is non-living."]
     ] },
   { t: "Snake word search", k: 8, type: "wordsearch", icon: "🐍", intro: "Find the hidden words. They are all in this chapter!",
     words: ["MOVE", "GROW", "BREATHE", "FEEL", "FOOD", "LIVING", "SNAKE", "SAPLING"] },
   { t: "Match the feeling to the situation", k: 9, type: "match", icon: "😀", intro: "Match each feeling to the situation that could cause it.",
     pairs: [
      ["Happy 😀", "You get a surprise gift on your birthday"],
      ["Surprised 😲", "A jack-in-the-box suddenly pops open"],
      ["Sad 😢", "Your pet bird flies away"],
      ["Angry 😠", "Someone breaks your toy on purpose"]
     ] },
   { t: "Brainstorm: a rabbit and a rose plant", k: 10, type: "brain", icon: "🧠",
     q: "Write 3 ways a rabbit and a rose plant are the same and 3 ways they are different.",
     ideas: [
      "Same: both are living, both grow, both need food and air, both reproduce, both feel (a rose branch grows toward light).",
      "Different: a rabbit moves from place to place, but a rose plant stays rooted in one place.",
      "Different: a rabbit eats plants, but a rose plant makes its own food using air, water, sunlight and soil nutrients.",
      "Different: a rabbit breathes through its nose, but a rose plant breathes through tiny pores in its leaves.",
      "Different: a rabbit gives birth to babies, but a rose plant grows from seeds."
     ] },
   { t: "Project: living and non-living collages", k: 11, type: "steps", icon: "✂️",
     steps: [
      "Ask a grown-up for old magazines or newspapers and a pair of safe scissors.",
      "Cut out pictures of living things (humans, plants, animals).",
      "Cut out pictures of non-living things (toys, vehicles, books, mountains, water).",
      "Stick the living pictures on one chart and the non-living pictures on another.",
      "Give each collage a title and show it to your class."
     ] }
  ]
 },

 'ch-6': {
  recall: { q: "Why is a potato classified as a stem even though it grows underground?", a: "A potato is a stem because it stores food, and stems can store food (like potato and sugarcane). Roots like carrot, radish and turnip store food too, but a potato grows from \"eyes\" and is a stem." },
  items: [
   { t: "Warm-up: tick the picture pairs", k: 0, type: "match", icon: "🖼️", intro: "Match each plant part to its picture.",
     pairs: [["Root 🥕", "Grows under the ground"], ["Leaf 🍃", "Flat and green"], ["Flower 🌸", "Smells sweet and has colourful petals"], ["Fruit 🍎", "Has seeds inside"]] },
   { t: "Now You Know (page 29): fill in the blanks", k: 1, type: "fill", icon: "✏️",
     bank: ["root", "shoot", "tap root", "fibrous roots", "stem"],
     items: [
      ["The part of a plant under the ground is the ____.", "root"],
      ["The part of a plant above the ground is the ____.", "shoot"],
      ["Hibiscus and tomato plants have a ____ with smaller side roots.", "tap root"],
      ["Corn, wheat and rice have a bunch of thin, thread-like ____.", "fibrous roots"]
     ] },
   { t: "Now You Know (page 30): fill in the blanks", k: 2, type: "fill", icon: "✏️",
     bank: ["trees", "shrubs", "herbs", "climbers", "creepers", "rings"],
     items: [
      ["Neem, mango and banyan are ____ with woody trunks.", "trees"],
      ["A rose plant is a ____ with hard woody stems near the ground.", "shrubs"],
      ["Pea and money plants are ____ that need support.", "climbers"],
      ["Pumpkin and watermelon are ____ that spread on the ground.", "creepers"],
      ["The ____ in a tree trunk show its yearly growth.", "rings"]
     ] },
   { t: "Now You Know (page 41): fill in the blanks", k: 3, type: "fill", icon: "✏️",
     bank: ["stomata", "lamina", "chlorophyll", "photosynthesis", "oxygen", "seeds", "veins"],
     items: [
      ["The flat blade of a leaf is called the ____.", "lamina"],
      ["Tiny pores on a leaf are called ____.", "stomata"],
      ["Leaves use green ____ and sunlight to make food.", "chlorophyll"],
      ["Making food in leaves is called ____.", "photosynthesis"],
      ["Fruits have ____ inside them.", "seeds"]
     ] },
   { t: "Exercise A: fill in the blanks", k: 4, type: "fill", icon: "📝",
     bank: ["roots", "stem", "leaves", "flowers", "water", "warmth", "potato"],
     items: [
      ["____ fix the plant in the soil and take in water and minerals.", "roots"],
      ["The ____ carries water from the roots up to the leaves.", "stem"],
      ["Food is made in the ____ of a plant.", "leaves"],
      ["____ become fruits that hold seeds.", "flowers"],
      ["Seeds need water and ____ to grow.", "warmth"]
     ] },
   { t: "Exercise B: one-word answers", k: 5, type: "word", icon: "🔤", intro: "Type a one-word answer for each question.",
     items: [
      ["What do we call the underground part of a plant?", "root", ["roots"]],
      ["Which part of a plant makes food?", "leaf", ["leaves"]],
      ["What gas do leaves give out during photosynthesis?", "oxygen"],
      ["What is the green colour in leaves called?", "chlorophyll"],
      ["Which part of a flower plant becomes a fruit?", "flower", ["flowers"]]
     ] },
   { t: "Exercise C: short answers", k: 6, type: "short", icon: "📚",
     items: [
      ["What are the two main parts of a plant?", "A plant has a root (under the ground) and a shoot (above the ground)."],
      ["How is a tap root different from fibrous roots?", "A tap root has one main root with smaller side roots. Fibrous roots are a bunch of thin, thread-like roots."],
      ["Write two jobs of roots.", "Roots fix the plant in the soil and take in water and minerals. Some also store food, like carrot and radish."],
      ["What is the difference between a climber and a creeper?", "A climber needs support to climb up (pea, money plant). A creeper spreads along the ground (pumpkin, watermelon)."],
      ["What is photosynthesis?", "It is how leaves make food using chlorophyll, sunlight, water and carbon dioxide, and give out oxygen."],
      ["What do seeds need to grow into a new plant?", "Seeds need water and warmth to grow."]
     ] },
   { t: "Exercise D: label the plant and leaf", k: 7, type: "plantlabel", icon: "🏷️" },
   { t: "Exercise D: draw a plant and a leaf", k: 7, type: "draw", icon: "🎨",
     prompt: "Draw a whole plant with its root, stem, branches, leaves, bud, flower and fruit. Then draw a leaf with its lamina and veins." },
   { t: "Word search: find the 8 plant parts", k: 8, type: "wordsearch", icon: "🔎",
     words: ["ROOT", "SHOOT", "STEM", "BRANCH", "FLOWER", "FRUIT", "LEAF", "BUD"] },
   { t: "Brainstorm: a polythene bag around the leaves", k: 9, type: "brain", icon: "🧠",
     q: "What do you think will happen if a polythene bag is tied around all the leaves of a plant?",
     ideas: [
      "Leaves have tiny pores called stomata that let air in and out.",
      "Leaves need air (carbon dioxide) and sunlight to make food.",
      "A bag would block the air and make the leaves unable to make food well.",
      "The plant may become weak and its leaves may wither."
     ] },
   { t: "Project 1: sort 10 leaves", k: 10, type: "steps", icon: "🍂",
     steps: [
      "Collect 10 different fallen leaves from a garden or park (never pull leaves off living plants without asking).",
      "Put them in order from the smallest to the biggest.",
      "Look at the edges: are they smooth or do they have zigzag edges?",
      "Make groups of leaves with smooth edges and leaves with zigzag edges.",
      "Stick them on a chart and write the name of each group."
     ] },
   { t: "Project 2: white gladioli in blue ink — predict", k: 11, type: "mcq", icon: "🔮",
     items: [["You place white gladioli stems in blue-ink water. What will you see after a day?", ["The flowers turn bluish because the stem carries water up", "Nothing changes at all", "The flowers turn red", "The stem grows roots"]]] },
   { t: "Project 2: white gladioli in blue-ink water", k: 11, type: "steps", icon: "🌸",
     steps: [
      "Ask a grown-up to help you. Mix a few drops of blue ink in a glass of water.",
      "Put the stems of white gladioli flowers into the blue water.",
      "Look at the flowers after a few hours and again after a day.",
      "Draw what you see and write what colour the petals turned.",
      "Write why this happened: the stems carry water up from the roots."
     ] }
  ]
 },

 'ch-7': {
  recall: { q: "How do a duck's beak and feet match living and feeding in water?", a: "A duck has a broad, flat beak with side holes to strain muddy water for plants and insects, and webbed toes to swim." },
  items: [
   { t: "Warm-up: colour the bird", k: 0, type: "draw", icon: "🎨",
     prompt: "Colour in your favourite bird! Draw its beak, feet and feathers." },
   { t: "Observe birds feeding", k: 1, type: "steps", icon: "👀",
     steps: [
      "Find a safe place where birds come, such as a balcony, garden or park. Ask a grown-up to come with you.",
      "Sit quietly and watch a bird eating. Do not disturb or touch it.",
      "Look at its beak. Is it short, long, curved or flat?",
      "Write what it ate and how it held or ate its food.",
      "Draw the bird and its beak in your notebook."
     ] },
   { t: "Now You Know: fill in the blanks", k: 2, type: "fill", icon: "✏️",
     bank: ["teeth", "beaks", "talons", "down feathers", "flight feathers", "claws"],
     items: [
      ["Birds do not have ____.", "teeth"],
      ["Birds eat their food with their ____ and claws.", "beaks"],
      ["____ keep a bird warm.", "down feathers"],
      ["____ on the wings and tail help a bird fly.", "flight feathers"]
     ] },
   { t: "Exercise A: fill in the blanks", k: 3, type: "fill", icon: "📝",
     bank: ["seeds", "nectar", "fish", "insects", "flesh", "webbed", "talons"],
     items: [
      ["Sparrows and pigeons have short, hard, pointed beaks to crack ____.", "seeds"],
      ["A hummingbird sips ____ from flowers.", "nectar"],
      ["Kingfishers and herons catch ____.", "fish"],
      ["Eagles and hawks tear ____ with their hooked beaks.", "flesh"],
      ["Birds of prey hold food with sharp, curved claws called ____.", "talons"]
     ] },
   { t: "Exercise B: name two birds for each type", k: 4, type: "short", icon: "🐦",
     items: [
      ["Name two birds that eat seeds and grains.", "Sparrow, pigeon (peacock also eats seeds and grains)."],
      ["Name two birds that eat fish.", "Kingfisher and heron."],
      ["Name two birds of prey that tear flesh.", "Eagle and hawk (kites and vultures also tear flesh)."],
      ["Name two birds that cannot fly.", "Ostrich and kiwi."],
      ["Name two birds that have webbed toes for swimming.", "Duck and swan (a duck has webbed toes)."]
     ] },
   { t: "Exercise C: match the bird to its feet and claws", k: 5, type: "match", icon: "🦶",
     pairs: [
      ["Sparrow 🐦", "Perching feet: 3 toes in front, 1 behind"],
      ["Hen 🐔", "Strong legs and sharp claws for scratching"],
      ["Woodpecker 🪶", "2 toes in front, 2 behind to climb"],
      ["Duck 🦆", "Webbed toes for swimming"]
     ] },
   { t: "Exercise D: short answers", k: 6, type: "short", icon: "📚",
     items: [
      ["Why do birds not need teeth?", "Birds have beaks and swallow food whole. Sometimes tiny stones help crush grains."],
      ["Why does a woodpecker have a strong, chisel-like beak?", "It taps tree bark with it, and uses its long sticky tongue to catch insects."],
      ["How does a perching bird sleep on a branch without falling?", "It has 3 toes in front and 1 behind that grip the branch."],
      ["Why do wading birds like herons have long legs?", "Their long legs and spread-out toes help them walk in shallow water."],
      ["What are talons?", "Talons are the strong, sharp, curved claws of birds of prey."],
      ["What is the use of down feathers and flight feathers?", "Down feathers keep a bird warm. Flight feathers on the wings and tail help it fly."],
      ["How do parent birds look after their chicks?", "They keep the eggs warm, feed the chicks (born with closed eyes and no feathers) and teach them to fly."]
     ] },
   { t: "Odd one out", k: 7, type: "mcq", icon: "🧐",
     items: [
      ["Which bird is the odd one out?", ["Ostrich (cannot fly)", "Sparrow", "Kite", "Hummingbird"]],
      ["Which bird is the odd one out?", ["Duck (swims)", "Eagle", "Hawk", "Vulture"]],
      ["Which bird is the odd one out?", ["Hummingbird (sips nectar)", "Kingfisher", "Heron", "Eagle"]],
      ["Which nest builder is the odd one out?", ["Penguin (nest of pebbles on the ground)", "Tailor bird", "Weaver bird", "Woodpecker"]]
     ] },
   { t: "Brainstorm: which beak cannot eat meat?", k: 8, type: "multi", icon: "🧠",
     prompt: "Look at the beaks. Tick the beaks that CANNOT be used to eat meat.",
     options: [
      ["Short, hard, pointed beak (sparrow)", true],
      ["Strong, curved beak (parakeet)", true],
      ["Long, thin, pointed beak (hummingbird)", true],
      ["Strong, sharp, hooked beak (eagle)", false]
     ] },
   { t: "Project: bird study", k: 9, type: "steps", icon: "📒",
     steps: [
      "Choose one bird you like, such as a sparrow, duck, kingfisher or woodpecker.",
      "Find out what it eats and what its beak and feet are like.",
      "Find out what kind of nest it builds.",
      "Draw the bird or paste its picture on a sheet of paper.",
      "Write 4 sentences about your bird and show it to your class."
     ] }
  ]
 },

 'ch-8': {
  recall: { q: "Trace food from the mouth to where nutrients enter the blood.", a: "Food goes from the mouth (teeth chew it and saliva mixes in) down the food pipe to the stomach, then to the small intestine, where the blood absorbs the useful nutrients." },
  items: [
   { t: "Warm-up: name 5 body parts", k: 0, type: "word", icon: "🧍", intro: "Read each clue and type the body part.",
     items: [
      ["I pump blood around the body. What am I?", "heart"],
      ["We help you see. What are we?", "eyes", ["eye"]],
      ["We help you hear. What are we?", "ears", ["ear"]],
      ["We help you walk and run. What are we?", "legs", ["leg"]],
      ["I help you smell. What am I?", "nose"]
     ] },
   { t: "Count your heartbeat", k: 1, type: "heartbeat", icon: "💓" },
   { t: "Now You Know: fill in the blanks", k: 2, type: "fill", icon: "✏️",
     bank: ["organs", "organ system", "bones", "muscles", "saliva", "oxygen"],
     items: [
      ["Body parts that do special jobs are called ____.", "organs"],
      ["Organs that work together form an ____.", "organ system"],
      ["An adult has 206 ____ in the body.", "bones"],
      ["____ are attached to bones and help us move.", "muscles"]
     ] },
   { t: "Exercise A: fill in the blanks", k: 3, type: "fill", icon: "📝",
     bank: ["oxygen", "carbon dioxide", "stomach", "brain", "heart", "small intestine", "kidneys"],
     items: [
      ["The lungs take in ____ and breathe out carbon dioxide.", "oxygen"],
      ["The ____ pumps blood around the body.", "heart"],
      ["Food mixes with digestive juices in the ____.", "stomach"],
      ["The blood takes in useful nutrients in the ____.", "small intestine"],
      ["The ____ is joined to the spinal cord and nerves and controls our actions.", "brain"]
     ] },
   { t: "Exercise B: match the organ system to its job", k: 4, type: "match", icon: "🔗",
     pairs: [
      ["Skeletal system 🦴", "Gives shape, support and protection"],
      ["Muscular system 💪", "Helps the body move"],
      ["Digestive system 🍽️", "Breaks food down so the body can use it"],
      ["Respiratory system 🫁", "Takes in oxygen and gives out carbon dioxide"],
      ["Circulatory system ❤️", "Carries blood around the body"]
     ] },
   { t: "Exercise C: one-word answers", k: 5, type: "word", icon: "🔤",
     items: [
      ["Which organ pumps blood?", "heart"],
      ["What is the liquid in the mouth that mixes with food called?", "saliva"],
      ["Which gas do we breathe in?", "oxygen"],
      ["Which organs are like balloons and help us breathe?", "lungs", ["lung"]],
      ["Which organs remove urine from the body?", "kidneys", ["kidney"]]
     ] },
   { t: "Exercise D: short answers", k: 6, type: "short", icon: "📚",
     items: [
      ["What is an organ? Give one example.", "An organ is a body part that does a special task, such as the heart, brain or lungs."],
      ["What is an organ system?", "A group of organs working together is called an organ system."],
      ["How many bones does an adult have? How is a baby different?", "An adult has 206 bones. A baby has more than 300 bones, which join together as the baby grows."],
      ["What does the nervous system do?", "The brain, spinal cord and nerves carry messages between the sense organs and the brain to control actions and understand feelings."],
      ["Name four ways our body removes waste.", "Kidneys remove urine, skin removes sweat, the large intestine removes solid waste and the lungs remove carbon dioxide."],
      ["Which system helps to produce babies?", "The reproductive system."]
     ] },
   { t: "Organ-system crossword", k: 7, type: "crossword", icon: "🧩",
     words: [
      ["SKELETAL", "The system of 206 bones in an adult"],
      ["MUSCULAR", "The system of muscles that lets us move"],
      ["DIGESTIVE", "The system that breaks food down, from mouth to anus"],
      ["RESPIRATORY", "The system of nose, windpipe and lungs"],
      ["CIRCULATORY", "The system of heart, blood and blood vessels"],
      ["NERVOUS", "The system with the brain, spinal cord and nerves"],
      ["EXCRETORY", "The system that removes wastes like urine and sweat"],
      ["ORGAN", "A body part that does a special task"],
      ["HEART", "It pumps blood around the body"],
      ["LUNGS", "Balloon-like organs that take in oxygen"]
     ] },
   { t: "Brainstorm: our body is like a machine", k: 8, type: "brain", icon: "⚙️",
     q: "How are some of the things your body does like the work of a machine?",
     ideas: [
      "Your heart pumps blood, just like a pump pushes water.",
      "Your bones and muscles work together like the parts of a crane to move things.",
      "Your stomach mixes food like a mixer or grinder.",
      "Your brain sends messages like a control panel sends signals to every part.",
      "A machine needs fuel and your body needs food."
     ] },
   { t: "Project: 5 sense and observation experiments", k: 9, type: "steps", icon: "🔬",
     steps: [
      "See: Look at a few objects for 10 seconds, then look away and write down the ones you remember. (eyes)",
      "Hear: Close your eyes while a friend taps different objects. Guess what each sound is. (ears)",
      "Smell: With your eyes closed, smell safe things like an orange, a flower or soap and guess them. (nose)",
      "Taste: Ask a grown-up for tiny safe tastes of sugar, salt and a slice of lemon and say how each tastes. (tongue)",
      "Touch: Feel a rough cloth, a smooth stone and a soft cotton ball without looking and describe them. (skin)"
     ], note: "Ask a grown-up to help with the smell and taste experiments." }
  ]
 }

});

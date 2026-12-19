/* Extra data for the new/expanded chapters: ch-13 (full pollution), ch-14 (Earth and neighbours), ch-15 (space).
   Loaded after games.js so it can add emoji. Overrides the earlier short ch-13 entries. */
Object.assign(EXTRA, {
'ch-13': {
 facts: ["Trees take in carbon dioxide and give out oxygen, which helps keep the air clean.", "Paper is made from trees, so saving paper saves trees.", "Polluted water can spread diseases like diarrhoea, cholera, typhoid and jaundice.", "Very loud noise can cause headaches and hearing loss.", "Pollution raises the Earth's temperature and melts polar ice."],
 riddles: [["I come out of chimneys and vehicles and make the air dirty. What am I?", "Smoke"], ["We are green helpers that clean the air and we are planted to save the Earth. Who are we?", "Trees"], ["I am a loud sound from crackers, horns and machines. I cause headaches. What am I?", "Noise (noise pollution)"]],
 home: { t: "Neighbourhood pollution detective", mats: ["Notebook", "Pencil", "A grown-up helper"], steps: ["Walk with a grown-up and stay on the footpath.", "Write what looks dirty, what smells dirty and what sounds noisy.", "Count how many vehicles give out smoke in five minutes.", "Think of one thing you can do to help, such as using a dustbin."], why: "Looking carefully helps us find the sources of air, water, soil and noise pollution so we can reduce them." },
 A: [["Smoke and poisonous gases from vehicles and factories cause ____ pollution.", ["air", "soil", "water", "light"]], ["Factory chemicals, sewage and oil spills cause ____ pollution.", ["water", "air", "noise", "sky"]], ["Pesticides and garbage on the ground cause ____ pollution.", ["soil", "air", "noise", "water"]], ["Crackers, continuous horns and loudspeakers cause ____ pollution.", ["noise", "air", "soil", "water"]], ["Cities are usually ____ polluted than villages.", ["more", "less", "never", "equally"]]],
 B: [["Burning garbage pollutes the air.", true], ["Washing clothes and animals in ponds keeps the water clean.", false], ["Pesticides can pollute the soil.", true], ["Loud noise can cause hearing loss.", true], ["We should plant trees and use dustbins to save the Earth.", true]],
 C: [["What is pollution?", "Adding dirty or harmful substances that make the environment impure or harmful."], ["Name the four types of pollution.", "Air, water, soil and noise pollution."], ["Give two causes of air pollution.", "Smoke from burning wood, coal, garbage or paper, and fumes from vehicles and factories."], ["How does water pollution harm living things?", "It kills fish and other aquatic life and spreads diseases like diarrhoea, cholera, typhoid and jaundice."], ["Give two ways to help save the Earth.", "Do not litter, use public transport or carpools, save paper and plant trees."]]
},
'ch-14': {
 facts: ["About 1,000,000 Earths could fit inside the Sun.", "The Moon takes about 28 to 29 days to go around the Earth.", "Pluto is now called a dwarf planet.", "The Earth spins once in 24 hours, which gives us day and night.", "Galileo Galilei made the first telescope."],
 riddles: [["I am a huge glowing ball of fire. I give the Earth heat and light. Who am I?", "The Sun (our nearest star)"], ["I go around the Earth and reflect sunlight. I have craters. Who am I?", "The Moon"], ["I take 24 hours to happen and I bring day and night. What am I?", "Rotation of the Earth"]],
 home: { t: "Spin the Earth", mats: ["A ball", "A pencil", "A torch or lamp"], steps: ["Push the pencil through the ball. This is the Earth's axis.", "Hold the pencil a little tilted and spin the ball slowly from west to east.", "Shine the torch (the Sun) on the ball in a dark room.", "Notice that one side is bright (day) and the other is dark (night)."], why: "The Earth rotates on its axis, so the side facing the Sun has day and the other side has night." },
 A: [["The Earth is part of the ____ system.", ["solar", "lunar", "starry", "airy"]], ["The Earth spins on its axis. This is called ____.", ["rotation", "revolution", "orbit", "eclipse"]], ["The Earth going around the Sun is called ____.", ["revolution", "rotation", "gravity", "phase"]], ["The Moon is the Earth's natural ____.", ["satellite", "planet", "star", "constellation"]], ["A scientist who studies stars and planets is an ____.", ["astronomer", "engineer", "farmer", "dietician"]]],
 B: [["The Earth is flat.", false], ["The Earth is the third planet from the Sun.", true], ["Rotation takes 24 hours.", true], ["The Sun is a planet.", false], ["Stars make patterns called constellations.", true]],
 C: [["Why does the Earth look flat?", "We only see a tiny part of a huge round body, so it looks flat up close."], ["Name the eight planets in order from the Sun.", "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune."], ["What is the difference between rotation and revolution?", "Rotation is the Earth spinning on its axis in 24 hours; revolution is its journey around the Sun in 365 and a quarter days."], ["Name some phases of the Moon.", "New moon, waxing crescent, first quarter, waxing gibbous, full moon, waning gibbous, third quarter and waning crescent."], ["What do astronomers use to study the sky?", "A telescope."], ["Name two constellations.", "Ursa Major, Aquarius, Leo or Orion."]]
},
'ch-15': {
 facts: ["Yuri Gagarin became the first human in space in 1961.", "Neil Armstrong first stepped on the Moon on 20 July 1969.", "In space there is no gravity, so astronauts float.", "Russian space travellers are called cosmonauts and Chinese ones are called taikonauts."],
 riddles: [["I am the layer of air that surrounds the Earth. What am I?", "The atmosphere"], ["I pull everything toward the Earth and give you weight. What am I?", "Gravity"], ["I am a person who travels into space. Who am I?", "An astronaut"]],
 home: { t: "Float like an astronaut", mats: ["A balloon", "A feather", "A small stone"], steps: ["Drop the feather and the stone and watch them fall to the ground.", "Gravity pulls everything down. Imagine there is no gravity.", "Draw yourself floating inside a spacecraft.", "List three things an astronaut needs: oxygen, a spacesuit and a spacecraft."], why: "On Earth gravity pulls things down and gives us weight. In space there is no gravity, so things feel weightless." },
 A: [["The thick layer of air around the Earth is the ____.", ["atmosphere", "orbit", "gravity", "satellite"]], ["The Earth's pull is called ____.", ["gravity", "space", "weight", "rotation"]], ["People who travel into space are called ____.", ["astronauts", "astronomers", "pilots", "sailors"]]],
 B: [["There is air to breathe in space.", false], ["Yuri Gagarin was the first human in space.", true], ["Neil Armstrong was the first person to walk on the Moon.", true], ["Space has a very low temperature.", true], ["There is a lot of gravity in space.", false]],
 C: [["What is the atmosphere?", "The thick layer of air that surrounds the Earth."], ["Why do astronauts wear spacesuits?", "Spacesuits give them oxygen, control the temperature and protect them."], ["Who were the first human in space and the first person on the Moon?", "Yuri Gagarin (1961) and Neil Armstrong (20 July 1969)."]]
}
});

Object.assign(INQUIRY, {
'ch-14': { q: 'Why do we have day and night?',
  pred: ['The Earth spins (rotates)', 'The Sun switches off', 'The Moon covers the Sun'],
  trials: [['🌍','Spin the ball (Earth) slowly','The part facing the torch (Sun) is bright. That is day.'], ['🔦','Look at the side turned away from the torch','It is dark. That is night.'], ['⏱️','Wait for one full spin','One full spin of the Earth takes 24 hours: one day and one night.'], ['🪐','Move the ball around the torch','The Earth also travels around the Sun. A full trip takes 365¼ days, one year.']],
  claims: ['The Earth rotates once in 24 hours, so places face the Sun and then turn away.', 'The Sun goes to sleep at night.', 'Clouds make the night.'],
  why: 'Rotation (24 hours) causes day and night. Revolution around the Sun (365¼ days) makes one year.' },
'ch-15': { q: 'What would happen if you dropped a stone in space where there is no gravity?',
  pred: ['It would float', 'It would fall down fast', 'It would turn into water'],
  trials: [['🪨','Drop a stone on Earth','It falls down. Gravity pulls it to the Earth.'], ['🧑‍🚀','An astronaut lets go of a pen in space','The pen floats! There is no gravity in space.'], ['⚖️','Weigh yourself on Earth','Gravity gives you weight.'], ['🚀','Look at an astronaut in a spacesuit','The suit gives oxygen, keeps the right temperature and protects the astronaut.']],
  claims: ['In space there is no gravity, so things feel weightless and float.', 'Things fall faster in space.', 'Space has plenty of air to breathe.'],
  why: 'Gravity keeps things on the Earth and gives us weight. In space there is no gravity, no air and it is very cold, so astronauts wear spacesuits.' }
});

Object.assign(LAB_DATA, {
 'ch-13': [
  { title: 'Pollution Sorter', map: { 'Smoke from vehicles': 'Air Pollution', 'Burning garbage': 'Air Pollution', 'Factory fumes': 'Air Pollution', 'Garbage in river': 'Water Pollution', 'Oil spill in the sea': 'Water Pollution', 'Sewage in a pond': 'Water Pollution', 'Plastic on soil': 'Soil Pollution', 'Pesticides on soil': 'Soil Pollution', 'Loud horn': 'Noise Pollution', 'Loudspeaker': 'Noise Pollution', 'Crackers': 'Noise Pollution' } }
 ],
 'ch-14': [
  { title: 'Rotation or Revolution?', map: { 'Earth spins on its axis': 'Rotation', 'Takes 24 hours': 'Rotation', 'Causes day and night': 'Rotation', 'Earth goes around the Sun': 'Revolution', 'Takes 365¼ days': 'Revolution', 'Makes one year': 'Revolution' } },
  { title: 'Sun, Moon or Star?', map: { 'Our nearest star': 'Sun', 'Main source of heat and light': 'Sun', 'Earth\'s natural satellite': 'Moon', 'Has craters': 'Moon', 'Shows phases': 'Moon', 'Orion': 'Constellation', 'Ursa Major': 'Constellation', 'Leo': 'Constellation' } }
 ],
 'ch-15': [
  { title: 'On Earth or in Space?', map: { 'Gravity pulls things down': 'On Earth', 'We have air to breathe': 'On Earth', 'We have weight': 'On Earth', 'No air to breathe': 'In Space', 'No gravity': 'In Space', 'Very low temperature': 'In Space', 'Everything feels weightless': 'In Space' } }
 ]
});
Object.assign(ITEM_EMOJI, { 'smoke from vehicles': '🚗', 'burning garbage': '🔥', 'factory fumes': '🏭', 'oil spill in the sea': '🛢️', 'sewage in a pond': '🚰', 'pesticides on soil': '🧪', 'loudspeaker': '📢', crackers: '🧨', 'earth spins on its axis': '🌍', 'takes 24 hours': '⏱️', 'causes day and night': '🌗', 'earth goes around the sun': '🪐', 'takes 365¼ days': '📅', 'makes one year': '🎂', 'our nearest star': '⭐', 'main source of heat and light': '☀️', 'has craters': '🌕', 'shows phases': '🌓', orion: '✨', 'ursa major': '🐻', leo: '🦁', 'no air to breathe': '😮‍💨', 'no gravity': '🧑‍🚀', 'we have weight': '⚖️' });

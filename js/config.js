const STORAGE_KEY = 'wonderlab_g3_science_state_v1';
const BADGE_TOTAL = 7;

const LEVEL_TITLES = [
  'Curious Kid', 'Little Explorer', 'Science Sprout', 'Lab Learner',
  'Bright Investigator', 'Wonder Scientist', 'Master Explorer'
];

const DEFAULT_STATE = {
  xp: 0,
  soundEnabled: true,
  activeNav: 'units',
  selectedUnitId: 'unit-1',
  selectedChapterId: 'ch-1',
  completedChapters: [],
  revealedCards: {},
  quizChapterId: 'ch-1',
  coachIndex: 0,
  // v2 additions
  stars: {},        // chapterId -> 0..3 (best chapter-quiz result)
  earned: {},       // one-time XP keys, so points can't be farmed by re-clicking
  streak: 0,
  lastDay: '',
  stageDone: {},    // chapterId -> { poe, learn, sort, words, quiz }
  stageNow: {},     // chapterId -> current stage
  ticks: {},        // book-work checklist ticks
  tasksDone: {}     // chapterId -> { taskIndex|'r': 1 } for the Activities stage
};

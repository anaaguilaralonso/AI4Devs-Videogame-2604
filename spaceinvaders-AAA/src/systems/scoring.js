// === CONSTANTS ===

const BASE_ROWS = 2;
const COLS = 5;
const BASE_SPEED = 1;
const MAX_ROWS = 5;
const SPEED_MULTIPLIER = 1.2;
const SCORE_PER_INVADER = 10;

// === STATE ===

let currentLevel = 1;
let currentScore = 0;

// === LEVEL CONFIG ===

function getLevelParams(level = currentLevel) {
  const rows = Math.min(BASE_ROWS + level - 1, MAX_ROWS);
  const speed = BASE_SPEED * Math.pow(SPEED_MULTIPLIER, level - 1);

  return { rows, cols: COLS, speed };
}

// === SCORING ===

function addPoints(points) {
  currentScore += points;
}

function nextLevel() {
  currentLevel += 1;
}

// === EXPORT ===

export const scoring = {
  get currentLevel() {
    return currentLevel;
  },
  get currentScore() {
    return currentScore;
  },
  SCORE_PER_INVADER,
  getLevelParams,
  addPoints,
  nextLevel,
};

// === SETUP ===

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const CANVAS_WIDTH = canvas.width;
const CANVAS_HEIGHT = canvas.height;

// === CONSTANTS ===

const HORIZONTAL_SPACING = 80;
const VERTICAL_SPACING = 60;
const TOP_MARGIN = 60;
const INVADER_COLOR = '#AA00FF';
const DROP_DISTANCE = 20;
const CELL_SIZE = 4;
const SPEED_INCREASE = 1.1;

const SPRITE = [
  [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
  [0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0],
];

const SPRITE_WIDTH = SPRITE[0].length * CELL_SIZE;
const SPRITE_HEIGHT = SPRITE.length * CELL_SIZE;

// === STATE ===

let groupX = 0;
let groupY = TOP_MARGIN;
let direction = 1;
let speed = 1;

const invaderList = [];

// === INIT ===

function initLevel(rows, cols, initialSpeed) {
  invaderList.length = 0;
  groupY = TOP_MARGIN;
  direction = 1;
  speed = initialSpeed;

  const gridWidth = (cols - 1) * HORIZONTAL_SPACING + SPRITE_WIDTH;
  groupX = (CANVAS_WIDTH - gridWidth) / 2;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      invaderList.push({
        offsetX: col * HORIZONTAL_SPACING,
        offsetY: row * VERTICAL_SPACING,
        alive: true,
      });
    }
  }
}

// === INVADER LOGIC ===

function killInvader(index) {
  if (!invaderList[index].alive) {
    return;
  }

  invaderList[index].alive = false;
  speed *= SPEED_INCREASE;
}

function checkEdgeCollision() {
  for (const invader of invaderList) {
    if (!invader.alive) {
      continue;
    }

    const left = groupX + invader.offsetX;
    const right = left + SPRITE_WIDTH;

    if (direction > 0 && right >= CANVAS_WIDTH) {
      return true;
    }

    if (direction < 0 && left <= 0) {
      return true;
    }
  }

  return false;
}

function update() {
  groupX += speed * direction;

  if (checkEdgeCollision()) {
    groupX -= speed * direction;
    groupY += DROP_DISTANCE;
    direction *= -1;
  }
}

function drawSprite(x, y) {
  ctx.fillStyle = INVADER_COLOR;

  for (let row = 0; row < SPRITE.length; row++) {
    for (let col = 0; col < SPRITE[row].length; col++) {
      if (SPRITE[row][col] === 1) {
        ctx.fillRect(
          x + col * CELL_SIZE,
          y + row * CELL_SIZE,
          CELL_SIZE,
          CELL_SIZE,
        );
      }
    }
  }
}

function draw() {
  for (const invader of invaderList) {
    if (!invader.alive) {
      continue;
    }

    drawSprite(groupX + invader.offsetX, groupY + invader.offsetY);
  }
}

function areAllEliminated() {
  return invaderList.length > 0 && invaderList.every((invader) => !invader.alive);
}

// === ACCESSORS ===

function getAll() {
  return invaderList;
}

function getGroupPosition() {
  return { x: groupX, y: groupY };
}

// === EXPORT ===

export const invaders = {
  initLevel,
  update,
  draw,
  killInvader,
  getAll,
  getGroupPosition,
  areAllEliminated,
  SPRITE_WIDTH,
  SPRITE_HEIGHT,
};

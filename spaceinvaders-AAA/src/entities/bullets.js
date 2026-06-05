// === SETUP ===

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// === CONSTANTS ===

const BULLET_WIDTH = 4;
const BULLET_HEIGHT = 12;
const BULLET_COLOR = '#AAFF00';
const BULLET_SPEED = 6;
const MAX_BULLETS = 3;

// === STATE ===

const bulletList = [];

// === BULLET LOGIC ===

function shoot(x, y) {
  if (bulletList.length >= MAX_BULLETS) {
    return;
  }

  bulletList.push({ x, y });
}

function update() {
  for (let i = bulletList.length - 1; i >= 0; i--) {
    bulletList[i].y -= BULLET_SPEED;

    if (bulletList[i].y + BULLET_HEIGHT < 0) {
      bulletList.splice(i, 1);
    }
  }
}

function draw() {
  ctx.fillStyle = BULLET_COLOR;

  for (const bullet of bulletList) {
    ctx.fillRect(bullet.x, bullet.y, BULLET_WIDTH, BULLET_HEIGHT);
  }
}

// === ACCESSORS ===

function getAll() {
  return bulletList;
}

function removeAt(index) {
  bulletList.splice(index, 1);
}

// === EXPORT ===

export const bullets = {
  update,
  draw,
  shoot,
  getAll,
  removeAt,
  BULLET_WIDTH,
  BULLET_HEIGHT,
};

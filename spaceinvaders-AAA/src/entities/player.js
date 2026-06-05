import { bullets } from './bullets.js';

// === SETUP ===

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const CANVAS_WIDTH = canvas.width;
const CANVAS_HEIGHT = canvas.height;

// === CONSTANTS ===

const BODY_WIDTH = 40;
const BODY_HEIGHT = 15;
const TURRET_WIDTH = 8;
const TURRET_HEIGHT = 12;
const PLAYER_COLOR = '#00FF41';
const MOVE_SPEED = 4;
const BOTTOM_MARGIN = 30;
const BULLET_WIDTH = 4;
const BULLET_HEIGHT = 12;

// === STATE ===

let x = (CANVAS_WIDTH - BODY_WIDTH) / 2;
const y = CANVAS_HEIGHT - BOTTOM_MARGIN - BODY_HEIGHT;

const keys = {
  ArrowLeft: false,
  ArrowRight: false,
};

// === INPUT ===

window.addEventListener('keydown', (e) => {
  if (e.key in keys) {
    keys[e.key] = true;
  }
});

window.addEventListener('keyup', (e) => {
  if (e.key in keys) {
    keys[e.key] = false;
  }
});

window.addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || e.repeat) {
    return;
  }

  e.preventDefault();

  const turretX = x + (BODY_WIDTH - TURRET_WIDTH) / 2;
  const turretY = y - TURRET_HEIGHT;
  const bulletX = turretX + (TURRET_WIDTH - BULLET_WIDTH) / 2;
  const bulletY = turretY - BULLET_HEIGHT;

  bullets.shoot(bulletX, bulletY);
});

function handleInput() {
  if (keys.ArrowLeft) {
    x = Math.max(0, x - MOVE_SPEED);
  }
  if (keys.ArrowRight) {
    x = Math.min(CANVAS_WIDTH - BODY_WIDTH, x + MOVE_SPEED);
  }
}

// === DRAW ===

function draw() {
  const turretX = x + (BODY_WIDTH - TURRET_WIDTH) / 2;
  const turretY = y - TURRET_HEIGHT;

  ctx.fillStyle = PLAYER_COLOR;
  ctx.fillRect(x, y, BODY_WIDTH, BODY_HEIGHT);
  ctx.fillRect(turretX, turretY, TURRET_WIDTH, TURRET_HEIGHT);
}

// === ACCESSORS ===

function getBounds() {
  return {
    x,
    y: y - TURRET_HEIGHT,
    width: BODY_WIDTH,
    height: TURRET_HEIGHT + BODY_HEIGHT,
  };
}

// === EXPORT ===

export const player = {
  draw,
  handleInput,
  getBounds,
};

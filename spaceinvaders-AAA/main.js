import { player } from './src/entities/player.js';
import { bullets } from './src/entities/bullets.js';
import { invaders } from './src/entities/invaders.js';
import { collisions } from './src/systems/collisions.js';
import { scoring } from './src/systems/scoring.js';
import { hud } from './src/ui/hud.js';

// === SETUP ===

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const STAR_COUNT = 120;
const STAR_SIZE_MIN = 0.3;
const STAR_SIZE_MAX = 1.8;
const STAR_SPEED_MIN = 0.5;
const STAR_SPEED_MAX = 3;

const LEVEL_COMPLETE_FONT = '48px monospace';
const LEVEL_COMPLETE_COLOR = '#00FF41';
const HUD_COLOR = '#FFFFFF';
const SCORE_TRANSITION_FONT = '24px monospace';
const CONTINUE_FONT = '20px monospace';
const CONTINUE_COLOR = '#888888';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// === STATE ===

let gameOver = false;
let levelTransition = false;
let completedLevel = 1;
let animationId = null;

// === STARS ===

const stars = [];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createStar() {
  return {
    x: Math.random() * CANVAS_WIDTH,
    y: Math.random() * CANVAS_HEIGHT,
    size: randomBetween(STAR_SIZE_MIN, STAR_SIZE_MAX),
    speed: randomBetween(STAR_SPEED_MIN, STAR_SPEED_MAX),
    opacity: Math.random(),
  };
}

function initStars() {
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push(createStar());
  }
}

function updateStars() {
  for (const star of stars) {
    star.y += star.speed;

    if (star.y > CANVAS_HEIGHT) {
      star.y = 0;
      star.x = Math.random() * CANVAS_WIDTH;
    }
  }
}

function drawStars() {
  for (const star of stars) {
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.fillRect(star.x, star.y, star.size, star.size);
  }
}

// === COLLISIONS ===

function checkCollisions() {
  const result = collisions.check(
    bullets,
    invaders,
    player,
    scoring.SCORE_PER_INVADER,
  );

  scoring.addPoints(result.scoreDelta);

  if (result.gameOver) {
    gameOver = true;
    cancelAnimationFrame(animationId);
    draw();
    return;
  }

  if (result.levelComplete) {
    completedLevel = scoring.currentLevel;
    levelTransition = true;
    cancelAnimationFrame(animationId);
    draw();
  }
}

// === LEVEL TRANSITION ===

function drawLevelComplete() {
  const centerY = CANVAS_HEIGHT / 2;

  ctx.font = LEVEL_COMPLETE_FONT;
  ctx.fillStyle = LEVEL_COMPLETE_COLOR;
  ctx.textAlign = 'center';
  ctx.fillText(`NIVEL ${completedLevel} COMPLETADO`, CANVAS_WIDTH / 2, centerY - 40);

  ctx.font = SCORE_TRANSITION_FONT;
  ctx.fillStyle = HUD_COLOR;
  ctx.fillText(`Puntuación: ${scoring.currentScore}`, CANVAS_WIDTH / 2, centerY + 20);

  ctx.font = CONTINUE_FONT;
  ctx.fillStyle = CONTINUE_COLOR;
  ctx.fillText('Pulsa ESPACIO para continuar', CANVAS_WIDTH / 2, centerY + 60);

  ctx.textAlign = 'left';
}

function startNextLevel() {
  scoring.nextLevel();

  const { rows, cols, speed } = scoring.getLevelParams();
  invaders.initLevel(rows, cols, speed);

  levelTransition = false;
  gameLoop();
}

function handleKeyDown(event) {
  if (event.code !== 'Space' || !levelTransition) {
    return;
  }

  event.preventDefault();
  event.stopImmediatePropagation();
  startNextLevel();
}

// === GAME LOOP ===

function update() {
  if (gameOver || levelTransition) {
    return;
  }

  updateStars();
  player.handleInput();
  bullets.update();
  invaders.update();
  checkCollisions();
}

function draw() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  drawStars();
  invaders.draw();
  player.draw();
  bullets.draw();
  hud.drawScore();
  hud.drawLevel();

  if (gameOver) {
    hud.drawGameOver();
  } else if (levelTransition) {
    drawLevelComplete();
  }
}

function gameLoop() {
  update();
  draw();

  if (!gameOver && !levelTransition) {
    animationId = requestAnimationFrame(gameLoop);
  }
}

// === INIT ===

function initGame() {
  const { rows, cols, speed } = scoring.getLevelParams();
  invaders.initLevel(rows, cols, speed);
}

initStars();
initGame();
window.addEventListener('keydown', handleKeyDown, true);
gameLoop();

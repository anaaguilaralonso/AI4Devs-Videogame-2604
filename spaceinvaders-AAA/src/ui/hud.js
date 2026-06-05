import { scoring } from '../systems/scoring.js';

// === SETUP ===

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const CANVAS_WIDTH = canvas.width;
const CANVAS_HEIGHT = canvas.height;

// === CONSTANTS ===

const HUD_FONT = '20px monospace';
const HUD_COLOR = '#FFFFFF';
const GAME_OVER_FONT = '48px monospace';
const GAME_OVER_COLOR = '#FF0000';

// === HUD DRAW ===

function drawScore() {
  ctx.font = HUD_FONT;
  ctx.fillStyle = HUD_COLOR;
  ctx.textAlign = 'left';
  ctx.fillText(`SCORE: ${scoring.currentScore}`, 10, 25);
}

function drawLevel() {
  ctx.font = HUD_FONT;
  ctx.fillStyle = HUD_COLOR;
  ctx.textAlign = 'right';
  ctx.fillText(`NIVEL: ${scoring.currentLevel}`, CANVAS_WIDTH - 10, 25);
  ctx.textAlign = 'left';
}

function drawGameOver() {
  ctx.font = GAME_OVER_FONT;
  ctx.fillStyle = GAME_OVER_COLOR;
  ctx.textAlign = 'center';
  ctx.fillText('GAME OVER', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);

  ctx.font = HUD_FONT;
  ctx.fillStyle = HUD_COLOR;
  ctx.fillText(`Score: ${scoring.currentScore}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 50);
  ctx.textAlign = 'left';
}

// === EXPORT ===

export const hud = {
  drawScore,
  drawLevel,
  drawGameOver,
};

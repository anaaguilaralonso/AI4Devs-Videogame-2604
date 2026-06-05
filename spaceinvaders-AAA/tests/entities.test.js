import { player } from '../src/entities/player.js';
import { bullets } from '../src/entities/bullets.js';
import { invaders } from '../src/entities/invaders.js';
import { scoring } from '../src/systems/scoring.js';

// === CONSTANTS ===

const CANVAS_WIDTH = 800;
const BODY_WIDTH = 40;
const MOVE_STEPS = 200;

// === HELPERS ===

const results = [];

function record(name, passed, detail = '') {
  results.push({ name, passed, detail });
  console.assert(passed, `${name}${detail ? `: ${detail}` : ''}`);
}

function pressKey(key) {
  window.dispatchEvent(new KeyboardEvent('keydown', { key }));
}

function releaseKey(key) {
  window.dispatchEvent(new KeyboardEvent('keyup', { key }));
}

function moveLeft(steps = MOVE_STEPS) {
  pressKey('ArrowLeft');
  for (let i = 0; i < steps; i++) {
    player.handleInput();
  }
  releaseKey('ArrowLeft');
}

function moveRight(steps = MOVE_STEPS) {
  pressKey('ArrowRight');
  for (let i = 0; i < steps; i++) {
    player.handleInput();
  }
  releaseKey('ArrowRight');
}

// === ENTITY TESTS ===

function test_player_posicion_inicial_centrada() {
  const expected = (CANVAS_WIDTH - BODY_WIDTH) / 2;
  const actual = player.getBounds().x;
  record(
    'player: posición inicial centrada horizontalmente',
    actual === expected,
    `esperado ${expected}, obtenido ${actual}`,
  );
}

function test_player_no_sale_borde_izquierdo() {
  moveLeft();
  const actual = player.getBounds().x;
  record(
    'player: no puede salir del borde izquierdo del canvas',
    actual === 0,
    `esperado 0, obtenido ${actual}`,
  );
}

function test_player_no_sale_borde_derecho() {
  moveRight();
  const expected = CANVAS_WIDTH - BODY_WIDTH;
  const actual = player.getBounds().x;
  record(
    'player: no puede salir del borde derecho del canvas',
    actual === expected,
    `esperado ${expected}, obtenido ${actual}`,
  );
}

function test_bullets_no_anade_si_hay_tres() {
  const startCount = bullets.getAll().length;
  const slotsAvailable = Math.max(0, 3 - startCount);

  for (let i = 0; i < slotsAvailable; i++) {
    bullets.shoot(100, 500);
  }

  const countBeforeFourth = bullets.getAll().length;
  bullets.shoot(100, 500);
  const countAfterFourth = bullets.getAll().length;

  record(
    'bullets: no se añade bala si ya hay 3 en pantalla',
    countBeforeFourth === 3 && countAfterFourth === 3,
    `antes ${countBeforeFourth}, después ${countAfterFourth}`,
  );
}

function test_bullets_elimina_al_salir_por_arriba() {
  const countBefore = bullets.getAll().length;
  bullets.shoot(100, 5);
  const countAfterShoot = bullets.getAll().length;

  for (let i = 0; i < 10; i++) {
    bullets.update();
  }

  const countAfter = bullets.getAll().length;
  record(
    'bullets: la bala se elimina al salir del canvas por arriba',
    countAfterShoot === countBefore + 1 && countAfter === countBefore,
    `disparo ${countBefore}→${countAfterShoot}, final ${countAfter}`,
  );
}

function test_invaders_grid_inicial_correcto() {
  const { rows, cols } = scoring.getLevelParams();
  invaders.initLevel(rows, cols, 1);

  const list = invaders.getAll();
  const passed = list.length === rows * cols && list.every((inv) => inv.alive);

  record(
    'invaders: grid inicial tiene filas x columnas correctas',
    passed,
    `esperado ${rows * cols}, obtenido ${list.length}`,
  );
}

function test_invaders_velocidad_aumenta_al_eliminar() {
  invaders.initLevel(1, 1, 1);

  const beforeFirst = invaders.getGroupPosition();
  invaders.update();
  const afterFirst = invaders.getGroupPosition();
  const deltaBefore = afterFirst.x - beforeFirst.x;

  invaders.killInvader(0);

  const beforeSecond = invaders.getGroupPosition();
  invaders.update();
  const afterSecond = invaders.getGroupPosition();
  const deltaAfter = afterSecond.x - beforeSecond.x;

  const passed = Math.abs(deltaAfter - deltaBefore * 1.1) < 0.001;

  record(
    'invaders: velocidad aumenta al eliminar un invader',
    passed,
    `delta antes ${deltaBefore}, delta después ${deltaAfter}`,
  );
}

// === RUNNER ===

export function runEntityTests() {
  test_player_posicion_inicial_centrada();
  test_player_no_sale_borde_izquierdo();
  test_player_no_sale_borde_derecho();
  test_bullets_elimina_al_salir_por_arriba();
  test_bullets_no_anade_si_hay_tres();
  test_invaders_grid_inicial_correcto();
  test_invaders_velocidad_aumenta_al_eliminar();

  return results;
}

import { bullets } from '../src/entities/bullets.js';
import { invaders } from '../src/entities/invaders.js';
import { player } from '../src/entities/player.js';
import { collisions } from '../src/systems/collisions.js';
import { scoring } from '../src/systems/scoring.js';

// === HELPERS ===

const results = [];

function record(name, passed, detail = '') {
  results.push({ name, passed, detail });
  console.assert(passed, `${name}${detail ? `: ${detail}` : ''}`);
}

// === SYSTEM TESTS ===

function test_collisions_bala_impacta_invader_ambos_desaparecen() {
  invaders.initLevel(1, 1, 1);

  const { x: groupX, y: groupY } = invaders.getGroupPosition();
  const invader = invaders.getAll()[0];

  bullets.shoot(groupX + invader.offsetX, groupY + invader.offsetY);

  const bulletsBefore = bullets.getAll().length;

  collisions.check(bullets, invaders, player, scoring.SCORE_PER_INVADER);

  const bulletsAfter = bullets.getAll().length;
  const invaderAlive = invaders.getAll()[0].alive;

  record(
    'collisions: bala impacta invader → ambos desaparecen',
    bulletsAfter === bulletsBefore - 1 && !invaderAlive,
    `balas ${bulletsBefore}→${bulletsAfter}, invader vivo: ${invaderAlive}`,
  );
}

function test_collisions_bala_impacta_invader_suma_puntos() {
  invaders.initLevel(1, 1, 1);

  const { x: groupX, y: groupY } = invaders.getGroupPosition();
  const invader = invaders.getAll()[0];

  bullets.shoot(groupX + invader.offsetX, groupY + invader.offsetY);

  const result = collisions.check(bullets, invaders, player, scoring.SCORE_PER_INVADER);

  record(
    'collisions: bala impacta invader → score suma 10 puntos',
    result.scoreDelta === 10,
    `scoreDelta ${result.scoreDelta}`,
  );
}

function test_collisions_sin_impacto_no_modifica_arrays() {
  invaders.initLevel(1, 1, 1);

  const bulletsBefore = bullets.getAll().length;
  const aliveBefore = invaders.getAll().filter((inv) => inv.alive).length;

  bullets.shoot(10, 10);

  const result = collisions.check(bullets, invaders, player, scoring.SCORE_PER_INVADER);

  const bulletsAfter = bullets.getAll().length;
  const aliveAfter = invaders.getAll().filter((inv) => inv.alive).length;

  record(
    'collisions: sin impacto → arrays no se modifican',
    result.scoreDelta === 0
      && bulletsAfter === bulletsBefore + 1
      && aliveAfter === aliveBefore,
    `scoreDelta ${result.scoreDelta}, balas ${bulletsBefore}→${bulletsAfter}, vivos ${aliveBefore}→${aliveAfter}`,
  );
}

function test_scoring_next_level_incrementa_nivel() {
  const levelBefore = scoring.currentLevel;
  scoring.nextLevel();
  const levelAfter = scoring.currentLevel;

  record(
    'scoring: nextLevel() incrementa currentLevel en 1',
    levelAfter === levelBefore + 1,
    `antes ${levelBefore}, después ${levelAfter}`,
  );
}

function test_scoring_add_points_acumula() {
  const scoreBefore = scoring.currentScore;
  scoring.addPoints(25);
  const scoreAfter = scoring.currentScore;

  record(
    'scoring: addPoints() acumula puntos correctamente',
    scoreAfter === scoreBefore + 25,
    `antes ${scoreBefore}, después ${scoreAfter}`,
  );
}

// === RUNNER ===

export function runSystemTests() {
  test_collisions_bala_impacta_invader_ambos_desaparecen();
  test_collisions_bala_impacta_invader_suma_puntos();
  test_collisions_sin_impacto_no_modifica_arrays();
  test_scoring_next_level_incrementa_nivel();
  test_scoring_add_points_acumula();

  return results;
}

// === CONSTANTS ===

const canvas = document.getElementById('gameCanvas');
const CANVAS_HEIGHT = canvas.height;

// === AABB ===

function isColliding(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

// === COLLISION CHECK ===

function check(bulletsModule, invadersModule, playerModule, scorePerInvader) {
  let scoreDelta = 0;

  const bulletList = bulletsModule.getAll();
  const invaderList = invadersModule.getAll();
  const { x: groupX, y: groupY } = invadersModule.getGroupPosition();
  const invaderWidth = invadersModule.SPRITE_WIDTH;
  const invaderHeight = invadersModule.SPRITE_HEIGHT;
  const bulletWidth = bulletsModule.BULLET_WIDTH;
  const bulletHeight = bulletsModule.BULLET_HEIGHT;
  const playerBounds = playerModule.getBounds();

  for (const invader of invaderList) {
    if (!invader.alive) {
      continue;
    }

    const bottom = groupY + invader.offsetY + invaderHeight;

    if (bottom >= CANVAS_HEIGHT) {
      return { gameOver: true, scoreDelta: 0, levelComplete: false };
    }
  }

  for (let bi = bulletList.length - 1; bi >= 0; bi--) {
    const bullet = bulletList[bi];
    const bulletRect = {
      x: bullet.x,
      y: bullet.y,
      width: bulletWidth,
      height: bulletHeight,
    };

    if (bullet.fromInvader) {
      if (isColliding(bulletRect, playerBounds)) {
        return { gameOver: true, scoreDelta: 0, levelComplete: false };
      }
      continue;
    }

    for (let ii = invaderList.length - 1; ii >= 0; ii--) {
      if (!invaderList[ii].alive) {
        continue;
      }

      const invaderRect = {
        x: groupX + invaderList[ii].offsetX,
        y: groupY + invaderList[ii].offsetY,
        width: invaderWidth,
        height: invaderHeight,
      };

      if (isColliding(bulletRect, invaderRect)) {
        invadersModule.killInvader(ii);
        bulletsModule.removeAt(bi);
        scoreDelta += scorePerInvader;
        break;
      }
    }
  }

  const levelComplete = invadersModule.areAllEliminated();

  return { gameOver: false, scoreDelta, levelComplete };
}

// === EXPORT ===

export const collisions = {
  check,
};

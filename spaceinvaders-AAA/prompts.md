# Space Invaders — Prompts de construcción paso a paso

Colección de prompts utilizados para construir un Space Invaders en HTML5 Canvas con vanilla JavaScript, siguiendo una metodología de meta-prompting incremental.

---

## Paso 1 — Background animado

```
Eres un desarrollador de videojuegos web experto en HTML5 Canvas y vanilla JavaScript.

Estoy construyendo un Space Invaders clásico paso a paso.
Este es el PASO 1: solo quiero el background animado, nada más.

ESTRUCTURA DE FICHEROS:
- index.html (canvas 800x600, centrado en pantalla, fondo negro, importa main.js)
- main.js (toda la lógica del juego)

REQUISITOS TÉCNICOS:
- Vanilla JS, sin frameworks ni dependencias externas
- Game loop con requestAnimationFrame
- Canvas limpiado en cada frame con fillRect negro

REQUISITOS DEL BACKGROUND:
- Campo de estrellas animado (~120 estrellas)
- Cada estrella tiene: posición aleatoria, tamaño aleatorio (0.3–1.8px),
  velocidad aleatoria de caída vertical (sensación de movimiento espacial),
  opacidad aleatoria
- Cuando una estrella sale por abajo, reaparece arriba en X aleatoria

ESTILO DE CÓDIGO:
- Código limpio y comentado por secciones con // ===
- Constantes en UPPER_CASE
- Cada sección separada (SETUP, STARS, GAME LOOP)
- Sin clases por ahora, funciones simples

Genera SOLO index.html y main.js. Nada más.
```

---

## Paso 2 — Cañón base del jugador

```
Eres un desarrollador de videojuegos web experto en HTML5 Canvas
y vanilla JavaScript.

Estoy construyendo un Space Invaders clásico paso a paso.
El PASO 1 fue el background animado de estrellas.
Este es el PASO 2: añadir el cañón base del jugador con movimiento
lateral. El disparo va en el Paso 3, no lo implementes aún.

ESTRUCTURA DE FICHEROS:
- index.html — no modificar
- main.js — añadir imports y llamadas al game loop, no tocar
  lo existente (stars, game loop, canvas setup)
- player.js — nuevo fichero, toda la lógica del jugador aquí

CÓDIGO EXISTENTE EN main.js QUE NO DEBES TOCAR:
- Canvas setup (WIDTH, HEIGHT)
- Array stars y función drawStars()
- Game loop con requestAnimationFrame y fillRect negro
Solo añade: import de player.js en index.html, y las llamadas
player.handleInput(), player.draw() dentro del game loop.

REQUISITOS DEL JUGADOR:
- Cuerpo: rectángulo 40x15px, centrado horizontalmente,
  a 30px del borde inferior
- Torreta: rectángulo 8x12px centrado encima del cuerpo
- Color: verde #00FF41
- Movimiento lateral con flechas ← → a 4px por frame
- No puede salir de los límites del canvas

ESTILO DE CÓDIGO:
- Mismo estilo que main.js: secciones con // ===,
  constantes en UPPER_CASE
- player.js exporta un objeto `player` con métodos
  draw() y handleInput()
- Sin clases, funciones simples
```

---

## Paso 3 — Disparo del cañón

```
Eres un desarrollador de videojuegos web experto en HTML5 Canvas
y vanilla JavaScript.

Estoy construyendo un Space Invaders clásico paso a paso.
El PASO 1 fue el background animado de estrellas.
El PASO 2 fue el cañón base del jugador con movimiento lateral.
Este es el PASO 3: añadir disparo al cañón.

ESTRUCTURA DE FICHEROS:
- index.html — no modificar
- main.js — no tocar lo existente, solo añadir bullets.update()
  y bullets.draw() en el game loop
- player.js — MODIFICAR el existente, añadir lógica de disparo
  sin romper el movimiento lateral ya implementado
- bullets.js — nuevo fichero, toda la lógica de proyectiles aquí

CÓDIGO EXISTENTE QUE NO DEBES TOCAR:
- Canvas setup (WIDTH, HEIGHT)
- Array stars y función drawStars()
- Game loop con requestAnimationFrame y fillRect negro
- Movimiento lateral del jugador en player.js

REQUISITOS DEL DISPARO:
- Proyectil: rectángulo 4x12px centrado encima de la torreta
- Color: verde claro #AAFF00
- Movimiento ascendente a velocidad constante (6px/frame)
- Máximo 3 proyectiles simultáneos en pantalla
- Se almacenan en array bullets[]
- Al salir del canvas por arriba se eliminan del array
- Se dispara con Espacio (event.code === 'Space')

ESTILO DE CÓDIGO:
- Secciones con // ===, constantes en UPPER_CASE
- bullets.js exporta objeto `bullets` con métodos
  update() y draw()
- Sin clases, funciones simples
```

---

## Paso 4 — Invaders con sprite y movimiento

```
Eres un desarrollador de videojuegos web experto en HTML5 Canvas
y vanilla JavaScript.

Estoy construyendo un Space Invaders clásico paso a paso.
El PASO 1 fue el background animado de estrellas.
El PASO 2 fue el cañón base del jugador con movimiento lateral.
El PASO 3 fue el disparo del cañón.
Este es el PASO 4: pintar los invaders en pantalla con su sprite
y movimiento lateral en grupo. Sin colisiones, eso es el Paso 5.

ESTRUCTURA DE FICHEROS:
- index.html — no modificar
- main.js — añadir invaders.update() e invaders.draw()
  en el game loop, no tocar lo demás
- player.js — no modificar
- bullets.js — no modificar
- invaders.js — nuevo fichero, toda la lógica de invaders aquí

CÓDIGO EXISTENTE QUE NO DEBES TOCAR:
- Canvas setup (WIDTH, HEIGHT)
- Array stars y función drawStars()
- Game loop con requestAnimationFrame y fillRect negro
- Movimiento lateral del jugador en player.js
- Lógica de proyectiles en bullets.js

REQUISITOS DE LOS INVADERS:
- Grid de 2 filas x 5 columnas = 10 invaders
- Separación horizontal: 80px, vertical: 60px
- Posición inicial: top 60px, centrado horizontalmente en canvas
- Color: morado #AA00FF

SPRITE (matriz pixel art, cada celda = 4x4px):
[0,0,1,0,0,0,0,0,1,0,0],
[0,0,0,1,0,0,0,1,0,0,0],
[0,0,1,1,1,1,1,1,1,0,0],
[0,1,1,0,1,1,1,0,1,1,0],
[1,1,1,1,1,1,1,1,1,1,1],
[1,0,1,1,1,1,1,1,1,0,1],
[1,0,1,0,0,0,0,0,1,0,1],
[0,0,0,1,1,0,1,1,0,0,0],

MOVIMIENTO:
- Todo el grupo se mueve lateralmente a 1px/frame
- Al tocar el borde del canvas, bajan 20px y cambian dirección
- La velocidad aumenta un 10% cada vez que un invader muere

ESTILO DE CÓDIGO:
- Secciones con // ===, constantes en UPPER_CASE
- invaders.js exporta objeto `invaders` con métodos
  update() y draw()
- Sin clases, funciones simples
```

---

## Paso 5 — Colisiones y scoring

```
Eres un desarrollador de videojuegos web experto en HTML5 Canvas
y vanilla JavaScript.

Estoy construyendo un Space Invaders clásico paso a paso.
El PASO 1 fue el background animado de estrellas.
El PASO 2 fue el cañón base del jugador con movimiento lateral.
El PASO 3 fue el disparo del cañón.
El PASO 4 fue los invaders con sprite pixel art y movimiento grupal.
Este es el PASO 5: detección de colisiones. Sin añadir nada más.

ESTRUCTURA DE FICHEROS:
- index.html — no modificar
- player.js — no modificar
- bullets.js — no modificar
- invaders.js — no modificar
- main.js — MODIFICAR: añadir checkCollisions() en el game loop
- collisions.js — nuevo fichero, toda la lógica de colisiones aquí

CÓDIGO EXISTENTE QUE NO DEBES TOCAR:
- Canvas setup (WIDTH, HEIGHT)
- Game loop con requestAnimationFrame
- Lógica de estrellas, jugador, balas e invaders en sus ficheros

REQUISITOS DE COLISIONES:
- Bala del jugador impacta invader: invader desaparece del array,
  bala desaparece del array, suma 10 puntos al score
- Invader llega al borde inferior del canvas: game over
- Bala de invader impacta jugador: game over
- AABB collision detection (bounding box rectangular, sin pixel perfect)
- El score se pinta en canvas: top-left, fuente monospace,
  color blanco, tamaño 20px

GAME OVER:
- Para el game loop (cancelAnimationFrame)
- Pinta en canvas centrado: "GAME OVER" en rojo #FF0000, 48px
- Debajo del texto: score final
- No hace falta pantalla de restart por ahora

ESTILO DE CÓDIGO:
- Secciones con // ===, constantes en UPPER_CASE
- collisions.js exporta objeto `collisions` con método check()
  que recibe como parámetros: bullets, invaders, player
- Sin clases, funciones simples
```

---

## Paso 6 — Sistema de niveles

```
Eres un desarrollador de videojuegos web experto en HTML5 Canvas
y vanilla JavaScript.

Estoy construyendo un Space Invaders clásico paso a paso.
El PASO 1 fue el background animado de estrellas.
El PASO 2 fue el cañón base del jugador con movimiento lateral.
El PASO 3 fue el disparo del cañón.
El PASO 4 fue los invaders con sprite pixel art y movimiento grupal.
El PASO 5 fue la detección de colisiones y scoring básico.
Este es el PASO 6: sistema de niveles. Sin tocar nada más.

ESTRUCTURA DE FICHEROS:
- index.html — no modificar
- player.js — no modificar
- bullets.js — no modificar
- invaders.js — MODIFICAR: aceptar parámetros de nivel
  (número de invaders, velocidad inicial)
- collisions.js — MODIFICAR: detectar cuando todos los invaders
  están eliminados y notificar a main.js
- main.js — MODIFICAR: gestionar el estado de nivel y
  la pantalla de transición
- scoring.js — nuevo fichero, toda la lógica de niveles
  y scoring aquí

CÓDIGO EXISTENTE QUE NO DEBES TOCAR:
- Canvas setup (WIDTH, HEIGHT)
- Game loop base con requestAnimationFrame
- Lógica de estrellas, movimiento de jugador y balas

REQUISITOS DE NIVELES:
- Nivel 1: grid 2x5 (10 invaders), velocidad base 1px/frame
- Cada nivel nuevo: +1 fila de invaders (nivel 2 = 3x5,
  nivel 3 = 4x5...), velocidad +20% respecto al nivel anterior
- Máximo 5 filas (nivel 4 en adelante solo aumenta velocidad)
- Condición de paso de nivel: array de invaders vacío

TRANSICIÓN ENTRE NIVELES:
- Pausar el game loop
- Pintar en canvas centrado:
    "NIVEL X COMPLETADO" en verde #00FF41, 48px
    "Puntuación: XXXX" debajo, blanco, 24px
    "Pulsa ESPACIO para continuar" debajo, gris #888888, 20px
- Al pulsar Espacio: resetear invaders con parámetros
  del nuevo nivel y reanudar game loop

HUD (parte superior del canvas):
- Top-left: "SCORE: XXXX"
- Top-right: "NIVEL: X"
- Fuente monospace, color blanco, tamaño 20px

ESTILO DE CÓDIGO:
- Secciones con // ===, constantes en UPPER_CASE
- scoring.js exporta objeto `scoring` con:
  currentLevel, currentScore, nextLevel(), addPoints()
- Sin clases, funciones simples
```

---

## Paso 7 — Refactor de estructura y testing

```
Eres un desarrollador de videojuegos web experto en HTML5 Canvas
y vanilla JavaScript.

Hemos construido un Space Invaders completo en 6 pasos.
Este es el PASO 7: refactorizar la estructura de carpetas para
mejor separación de capas, y añadir tests. Sin tocar lógica
de juego, solo reorganizar y testear.

ESTRUCTURA ACTUAL (ficheros raíz):
- index.html
- main.js
- player.js
- bullets.js
- invaders.js
- collisions.js
- scoring.js

NUEVA ESTRUCTURA DE CARPETAS:
/space-invaders
  index.html              ← actualizar imports
  main.js                 ← actualizar imports
  /src
    /entities
      player.js           ← mover desde raíz
      invaders.js         ← mover desde raíz
      bullets.js          ← mover desde raíz
    /systems
      collisions.js       ← mover desde raíz
      scoring.js          ← mover desde raíz
    /ui
      hud.js              ← extraer de main.js el pintado
                             de score, nivel y game over
  /tests
    entities.test.js      ← tests de entidades
    systems.test.js       ← tests de sistemas
    index.html            ← runner de tests en browser

REQUISITOS DE REFACTOR:
- Mover ficheros a sus carpetas sin modificar su lógica interna
- Actualizar TODOS los imports en index.html y main.js
- Extraer el pintado de HUD (score, nivel, game over) de main.js
  a src/ui/hud.js — main.js solo orquesta, no pinta texto
- hud.js exporta objeto `hud` con métodos:
  drawScore(), drawLevel(), drawGameOver()

REQUISITOS DE TESTING:
- Sin frameworks externos, usar solo la API nativa
  del browser: console.assert() + reporte visual en canvas
- tests/index.html carga los tests y muestra resultados
  en pantalla: verde ✓ si pasa, rojo ✗ si falla

CASOS DE TEST MÍNIMOS EN entities.test.js:
- player: posición inicial centrada horizontalmente
- player: no puede salir del borde izquierdo del canvas
- player: no puede salir del borde derecho del canvas
- bullets: no se añade bala si ya hay 3 en pantalla
- bullets: la bala se elimina al salir del canvas por arriba
- invaders: grid inicial tiene filas x columnas correctas
- invaders: velocidad aumenta al eliminar un invader

CASOS DE TEST MÍNIMOS EN systems.test.js:
- collisions: bala impacta invader → ambos desaparecen
- collisions: bala impacta invader → score suma 10 puntos
- collisions: sin impacto → arrays no se modifican
- scoring: nextLevel() incrementa currentLevel en 1
- scoring: addPoints() acumula puntos correctamente

ESTILO DE CÓDIGO:
- Secciones con // ===, constantes en UPPER_CASE
- Sin clases, funciones simples
- Los tests son funciones nombradas descriptivamente:
  test_player_no_sale_borde_izquierdo(), etc.

IMPORTANTE:
- No modificar lógica interna de ningún fichero
- Solo mover, actualizar imports y añadir tests
- El juego debe seguir funcionando exactamente igual
  abriendo index.html raíz en el browser
```

---

## Patrón de meta-prompting utilizado

Cada prompt sigue esta estructura de 4 partes:

1. **Rol** — ancla el contexto: *"Eres un desarrollador experto en..."*
2. **Scope** — qué es este paso y qué NO hacer: *"Este es el PASO N... sin implementar X"*
3. **Requisitos técnicos** — sin ambigüedad, sin que la IA decida por ti
4. **Estilo de código** — garantiza consistencia entre pasos

### Regla crítica
Cada prompt siempre incluye la sección **"CÓDIGO EXISTENTE QUE NO DEBES TOCAR"**.
Sin ella, la IA reescribe lo anterior y pierdes el hilo entre pasos.

### Ficheros generados por paso
| Paso | Fichero nuevo | Ficheros modificados |
|------|--------------|----------------------|
| 1 | `index.html`, `main.js` | — |
| 2 | `player.js` | `index.html`, `main.js` |
| 3 | `bullets.js` | `player.js`, `main.js` |
| 4 | `invaders.js` | `main.js` |
| 5 | `collisions.js` | `main.js` |
| 6 | `scoring.js` | `invaders.js`, `collisions.js`, `main.js` |
| 7 | `src/ui/hud.js`, `tests/entities.test.js`, `tests/systems.test.js` | `index.html`, `main.js`, todos los ficheros movidos |

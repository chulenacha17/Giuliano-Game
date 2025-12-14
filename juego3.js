const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");

const tile = 40;

// Laberinto: 10x10
// 1 = pared, 0 = camino
const maze = [
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 1, 0, 1],
  [1, 1, 1, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 0, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 1, 1, 1, 0, 0], // meta abajo a la derecha
];

// Jugador
let player = { x: 0, y: 0 };

function drawMaze() {
  for (let y = 0; y < maze.length; y++) {
    for (let x = 0; x < maze[y].length; x++) {
      if (maze[y][x] === 1) {
        ctx.fillStyle = "#003566";
      } else {
        ctx.fillStyle = "#001f3f";
      }
      ctx.fillRect(x * tile, y * tile, tile, tile);
    }
  }

  // Dibujar jugador
  ctx.fillStyle = "#00d9ff";
  ctx.fillRect(player.x * tile, player.y * tile, tile, tile);

  // Meta (objetivo)
  ctx.fillStyle = "#00ff95";
  ctx.fillRect(9 * tile, 9 * tile, tile, tile);
}

document.addEventListener("keydown", movePlayer);

// 🎮 Controles táctiles para Laberinto
crearControles4Direcciones(
  () => move("UP"),
  () => move("DOWN"),
  () => move("LEFT"),
  () => move("RIGHT")
);

function movePlayer(ev) {
  if (ev.key === "ArrowUp") move("UP");
  if (ev.key === "ArrowDown") move("DOWN");
  if (ev.key === "ArrowLeft") move("LEFT");
  if (ev.key === "ArrowRight") move("RIGHT");
}

function move(direction) {
  let nx = player.x;
  let ny = player.y;

  if (direction === "UP") ny--;
  if (direction === "DOWN") ny++;
  if (direction === "LEFT") nx--;
  if (direction === "RIGHT") nx++;

  if (nx < 0 || ny < 0 || nx >= 10 || ny >= 10) return;
  if (maze[ny][nx] === 1) return;

  player.x = nx;
  player.y = ny;

  if (player.x === 9 && player.y === 9) {
    setTimeout(() => {
      alert("🎉 ¡Ganaste el laberinto!");
      volverMenu();
    }, 100);
  }

  drawMaze();
}

function volverMenu() {
  window.location.href = "../menu.html";
}

drawMaze();

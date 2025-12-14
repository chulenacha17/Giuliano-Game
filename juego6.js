const canvas = document.getElementById("dodgeCanvas");
const ctx = canvas.getContext("2d");

let player = { x: 180, y: 360, size: 30 };
let obstacles = [];
let score = 0;
let gameOver = false;

const scoreText = document.getElementById("score6");
const restartBtn = document.getElementById("restart6");

// Movimiento jugador
document.addEventListener("keydown", (e) => {
  if (!gameOver) {
    if (e.key === "ArrowLeft" && player.x > 0) player.x -= 20;
    if (e.key === "ArrowRight" && player.x < canvas.width - player.size)
      player.x += 20;
  }
});
// Controles táctiles
crearControlesHorizontales(
  () => {
    if (!gameOver && player.x > 0) player.x -= 20;
  },
  () => {
    if (!gameOver && player.x < canvas.width - player.size) player.x += 20;
  }
);

// Generar obstáculos
function createObstacle() {
  obstacles.push({
    x: Math.random() * (canvas.width - 30),
    y: -30,
    size: 30,
  });
}

// Detectar colisión
function collision(a, b) {
  return (
    a.x < b.x + b.size &&
    a.x + a.size > b.x &&
    a.y < b.y + b.size &&
    a.y + a.size > b.y
  );
}

function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dibujar jugador
  ctx.fillStyle = "#00ff95";
  ctx.fillRect(player.x, player.y, player.size, player.size);

  // Dibujar obstáculos
  ctx.fillStyle = "#ff3333";
  obstacles.forEach((o) => {
    o.y += 3; // Velocidad del obstáculo
    ctx.fillRect(o.x, o.y, o.size, o.size);

    if (collision(player, o)) {
      endGame();
    }

    if (o.y > canvas.height) {
      score++;
      scoreText.textContent = score;
    }
  });

  // Eliminar obstáculos que pasan
  obstacles = obstacles.filter((o) => o.y <= canvas.height);

  requestAnimationFrame(update);
}

// Cada 800 ms crear un nuevo obstáculo
let obstacleInterval = setInterval(createObstacle, 800);

function endGame() {
  gameOver = true;
  clearInterval(obstacleInterval);
  restartBtn.style.display = "block";
  alert("💥 ¡Has perdido! Puntos: " + score);
}

restartBtn.addEventListener("click", () => {
  location.reload();
});

function volverMenu() {
  window.location.href = "../menu.html";
}

update();

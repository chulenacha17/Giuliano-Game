const canvas = document.getElementById("carCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let speed = 3;
let gameOver = false;

const scoreText = document.getElementById("score10");
const restartBtn = document.getElementById("restart10");

let player = { x: 180, y: 350, width: 40, height: 60 };

let enemies = [];

// Generar autos enemigos
function createEnemy() {
  enemies.push({
    x: Math.random() * (canvas.width - 40),
    y: -60,
    width: 40,
    height: 60,
  });
}

// Movimiento jugador
document.addEventListener("keydown", (e) => {
  if (!gameOver) {
    if (e.key === "ArrowLeft" && player.x > 0) player.x -= 25;
    if (e.key === "ArrowRight" && player.x < canvas.width - player.width)
      player.x += 25;
  }
});
// Controles táctiles
crearControlesHorizontales(
  () => {
    if (!gameOver && player.x > 0) player.x -= 25;
  },
  () => {
    if (!gameOver && player.x < canvas.width - player.width) player.x += 25;
  }
);

document.getElementById("btnRight").addEventListener("click", () => {
  if (!gameOver && player.x < canvas.width - player.width) player.x += 25;
});

// Dibujo jugador
function drawPlayer() {
  ctx.fillStyle = "#00ff95";
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

// Dibujo enemigos
function drawEnemies() {
  ctx.fillStyle = "#ff3333";
  enemies.forEach((e) => {
    e.y += speed;
    ctx.fillRect(e.x, e.y, e.width, e.height);

    if (collision(player, e)) endGame();
    if (e.y > canvas.height) score++;
  });

  enemies = enemies.filter((e) => e.y <= canvas.height);
  scoreText.textContent = score;
}

// Detectar choque
function collision(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPlayer();
  drawEnemies();
  speed += 0.001; // velocidad aumenta poco a poco
}

function endGame() {
  gameOver = true;
  clearInterval(enemyInterval);
  alert("💥 ¡Choque! Puntos: " + score);
  restartBtn.style.display = "block";
}

restartBtn.addEventListener("click", () => {
  location.reload();
});

function volverMenu() {
  window.location.href = "../menu.html";
}

function gameLoop() {
  if (!gameOver) {
    update();
    requestAnimationFrame(gameLoop);
  }
}

let enemyInterval = setInterval(createEnemy, 700);

gameLoop();

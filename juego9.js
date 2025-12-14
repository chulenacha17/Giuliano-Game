const canvas = document.getElementById("breakoutCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
const scoreText = document.getElementById("score9");
const restartBtn = document.getElementById("restart9");

let ball = { x: 200, y: 200, dx: 3, dy: -3, size: 8 };
let paddle = { x: 160, y: 380, width: 80, height: 10 };

let blocks = [];
const rows = 4;
const cols = 6;
const blockW = 60;
const blockH = 20;

// Crear bloques
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    blocks.push({
      x: 20 + c * (blockW + 5),
      y: 30 + r * (blockH + 5),
      visible: true,
    });
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && paddle.x > 0) paddle.x -= 20;
  if (e.key === "ArrowRight" && paddle.x < canvas.width - paddle.width)
    paddle.x += 20;
});

function drawBlocks() {
  blocks.forEach((b) => {
    if (!b.visible) return;
    ctx.fillStyle = "#00d9ff";
    ctx.fillRect(b.x, b.y, blockW, blockH);
  });
}

function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
  ctx.fillStyle = "#ffdd00";
  ctx.fill();
}

function drawPaddle() {
  ctx.fillStyle = "#00ff95";
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
}

function move() {
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Golpes en bordes
  if (ball.x <= ball.size || ball.x >= canvas.width - ball.size) ball.dx *= -1;
  if (ball.y <= ball.size) ball.dy *= -1;

  // Golpe en paleta
  if (
    ball.y + ball.size >= paddle.y &&
    ball.x > paddle.x &&
    ball.x < paddle.x + paddle.width
  ) {
    ball.dy *= -1;
  }

  // Si se cae → perder
  if (ball.y >= canvas.height) {
    gameOver("💥 Perdiste!");
  }

  // Golpe en bloques
  blocks.forEach((b) => {
    if (b.visible) {
      if (
        ball.x > b.x &&
        ball.x < b.x + blockW &&
        ball.y > b.y &&
        ball.y < b.y + blockH
      ) {
        ball.dy *= -1;
        b.visible = false;
        score++;
        scoreText.textContent = score;

        if (score === rows * cols) {
          gameOver("🎉 ¡Ganaste!");
        }
      }
    }
  });
}

function gameOver(msg) {
  alert(msg + " Puntos: " + score);
  restartBtn.style.display = "block";
  cancelAnimationFrame(loop);
}

restartBtn.addEventListener("click", () => {
  location.reload();
});

function volverMenu() {
  window.location.href = "../menu.html";
}

// Animación del juego
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBlocks();
  drawBall();
  drawPaddle();
  move();
}

function gameLoop() {
  update();
  loop = requestAnimationFrame(gameLoop);
}

gameLoop();

const canvas = document.getElementById("targetCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let timeLeft = 20;
const targetSize = 30;
let targetX, targetY;

const scoreText = document.getElementById("score5");
const timerText = document.getElementById("timer5");
const restartBtn = document.getElementById("restart5");

// Genera una nueva posición random
function newTarget() {
  targetX = Math.random() * (canvas.width - targetSize);
  targetY = Math.random() * (canvas.height - targetSize);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // dibuja la diana
  ctx.fillStyle = "#ff3333";
  ctx.beginPath();
  ctx.arc(targetX, targetY, targetSize, 0, Math.PI * 2);
  ctx.fill();
}

canvas.addEventListener("click", (e) => {
  const dist = Math.hypot(e.offsetX - targetX, e.offsetY - targetY);
  if (dist < targetSize) {
    score++;
    scoreText.textContent = score;
    newTarget();
    draw();
  }
});

function startTimer() {
  let countdown = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(countdown);
      endGame();
    }
  }, 1000);
}

function endGame() {
  canvas.removeEventListener("click", () => {});
  restartBtn.style.display = "block";
  alert("🎯 Tiempo terminado! Puntos: " + score);
}

restartBtn.addEventListener("click", () => {
  score = 0;
  timeLeft = 20;
  scoreText.textContent = score;
  timerText.textContent = timeLeft;
  restartBtn.style.display = "none";
  newTarget();
  draw();
  startTimer();
});

function volverMenu() {
  window.location.href = "../menu.html";
}

// INICIO DEL JUEGO
newTarget();
draw();
startTimer();

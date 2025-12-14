const canvas = document.getElementById("clickCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let timeLeft = 15;
let targetSize = 35;
let targetX, targetY;
let speed = 900;

const scoreText = document.getElementById("score7");
const timerText = document.getElementById("timer7");
const restartBtn = document.getElementById("restart7");

// Nueva posición
function newTarget() {
  targetX = Math.random() * (canvas.width - targetSize * 2) + targetSize;
  targetY = Math.random() * (canvas.height - targetSize * 2) + targetSize;
}

// Dibujar objetivo
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffdd00";
  ctx.beginPath();
  ctx.arc(targetX, targetY, targetSize, 0, Math.PI * 2);
  ctx.fill();
}

canvas.addEventListener("click", (e) => {
  const dist = Math.hypot(e.offsetX - targetX, e.offsetY - targetY);

  if (dist < targetSize) {
    score++;
    scoreText.textContent = score;
    speed *= 0.95; // más rápido
    changeTarget();
  }
});

function changeTarget() {
  newTarget();
  draw();
}

function startGame() {
  newTarget();
  draw();
  moveInterval = setInterval(changeTarget, speed);
}

function startTimer() {
  let countdown = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(countdown);
      clearInterval(moveInterval);
      endGame();
    }
  }, 1000);
}

function endGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  restartBtn.style.display = "block";
  alert("⚡ Tiempo terminado! Puntos: " + score);
}

restartBtn.addEventListener("click", () => {
  location.reload();
});

function volverMenu() {
  window.location.href = "../menu.html";
}

// INICIO DEL JUEGO
startGame();
startTimer();

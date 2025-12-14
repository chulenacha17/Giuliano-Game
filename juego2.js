const canvas = document.getElementById("snakeCanvas");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");

// tamaño de cuadrito
const box = 20;

// Snake inicial
let snake = [{ x: 9 * box, y: 10 * box }];

// Comida inicial
let food = {
  x: Math.floor(Math.random() * 19) * box,
  y: Math.floor(Math.random() * 19) * box,
};

// Dirección
let dir = "";
let score = 0;

// Controles con teclado
document.addEventListener("keydown", direction);

function direction(event) {
  if (event.key === "ArrowUp" && dir !== "DOWN") dir = "UP";
  else if (event.key === "ArrowDown" && dir !== "UP") dir = "DOWN";
  else if (event.key === "ArrowLeft" && dir !== "RIGHT") dir = "LEFT";
  else if (event.key === "ArrowRight" && dir !== "LEFT") dir = "RIGHT";
}

// 🎮 Controles táctiles para móvil
crearControles4Direcciones(
  () => {
    if (dir !== "DOWN") dir = "UP";
  },
  () => {
    if (dir !== "UP") dir = "DOWN";
  },
  () => {
    if (dir !== "RIGHT") dir = "LEFT";
  },
  () => {
    if (dir !== "LEFT") dir = "RIGHT";
  }
);

function drawGame() {
  ctx.fillStyle = "#001f3f";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // dibuja comida
  ctx.fillStyle = "#ffdd00";
  ctx.fillRect(food.x, food.y, box, box);

  // dibuja snake
  ctx.fillStyle = "#00d9ff";
  snake.forEach((part) => {
    ctx.fillRect(part.x, part.y, box, box);
  });

  // movimiento
  let head = { ...snake[0] };

  if (dir === "UP") head.y -= box;
  if (dir === "DOWN") head.y += box;
  if (dir === "LEFT") head.x -= box;
  if (dir === "RIGHT") head.x += box;

  // Si come
  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreText.textContent = score;

    food = {
      x: Math.floor(Math.random() * 19) * box,
      y: Math.floor(Math.random() * 19) * box,
    };
  } else {
    snake.pop();
  }

  // Muerte por bordes
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= canvas.width ||
    head.y >= canvas.height
  ) {
    gameOver();
  }

  // Muerte por chocarse a sí mismo
  for (let i = 0; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      gameOver();
    }
  }

  snake.unshift(head);
}

function gameOver() {
  clearInterval(game);
  alert("💥 ¡Perdiste! Puntuación: " + score);
  document.location.reload();
}

let game = setInterval(drawGame, 100);

function volverMenu() {
  window.location.href = "../menu.html";
}

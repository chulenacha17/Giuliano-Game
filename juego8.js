const grid = document.getElementById("grid");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restart8");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

// Crear celdas
board.forEach((_, index) => {
  const cell = document.createElement("div");
  cell.classList.add("tic-tac-cell");
  cell.addEventListener("click", () => play(index, cell));
  grid.appendChild(cell);
});

function play(index, cell) {
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  cell.innerText = currentPlayer;

  if (checkWin()) {
    gameActive = false;
    statusText.innerText = `🎉 Ganó: ${currentPlayer}!`;
    restartBtn.style.display = "block";
    return;
  }

  if (board.every((c) => c !== "")) {
    gameActive = false;
    statusText.innerText = "🤝 ¡Empate!";
    restartBtn.style.display = "block";
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Turno: ${currentPlayer}`;
}

function checkWin() {
  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // filas
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columnas
    [0, 4, 8],
    [2, 4, 6], // diagonales
  ];

  return wins.some((combo) => combo.every((i) => board[i] === currentPlayer));
}

restartBtn.addEventListener("click", () => {
  board.fill("");
  currentPlayer = "X";
  statusText.innerText = "Turno: X";
  gameActive = true;
  restartBtn.style.display = "none";

  Array.from(grid.children).forEach((cell) => (cell.innerText = ""));
});

function volverMenu() {
  window.location.href = "../menu.html";
}

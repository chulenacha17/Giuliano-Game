let secretNumber = Math.floor(Math.random() * 50) + 1;
let attempts = 0;

const input = document.getElementById("guessInput");
const msg = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const restartBtn = document.getElementById("restartBtn");

document.getElementById("guessBtn").addEventListener("click", () => {
  const guess = Number(input.value);

  if (!guess) {
    msg.innerText = "⛔ Ingresa un número válido!";
    return;
  }

  attempts++;
  attemptsText.innerText = attempts;

  if (guess === secretNumber) {
    msg.innerText = "🎉 ¡Correcto! Ganaste!";
    input.disabled = true;
    restartBtn.style.display = "block";
  } else if (guess < secretNumber) {
    msg.innerText = "📉 El número secreto es más grande";
  } else {
    msg.innerText = "📈 El número secreto es más pequeño";
  }
});

restartBtn.addEventListener("click", () => {
  secretNumber = Math.floor(Math.random() * 50) + 1;
  attempts = 0;
  attemptsText.innerText = attempts;
  msg.innerText = "";
  input.value = "";
  input.disabled = false;
  restartBtn.style.display = "none";
});

function volverMenu() {
  window.location.href = "../menu.html";
}

const board = document.getElementById("memory-board");

const icons = ["⭐", "⭐", "🔥", "🔥", "🎮", "🎮", "🧠", "🧠"];
let firstCard = null;
let secondCard = null;
let bloqueo = false;

function generarCartas() {
  const baraja = [...icons].sort(() => 0.5 - Math.random());

  baraja.forEach((icon) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("span");
    img.innerText = icon;
    card.appendChild(img);

    card.addEventListener("click", () => voltearCarta(card));

    board.appendChild(card);
  });
}

function voltearCarta(card) {
  if (bloqueo || card === firstCard) return;

  card.classList.add("flip");

  if (!firstCard) {
    firstCard = card;
  } else {
    secondCard = card;
    comparar();
  }
}

function comparar() {
  bloqueo = true;

  const img1 = firstCard.innerText;
  const img2 = secondCard.innerText;

  if (img1 === img2) {
    desactivarCartas();
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flip");
      secondCard.classList.remove("flip");
      reset();
    }, 800);
  }
}

function desactivarCartas() {
  firstCard.style.pointerEvents = "none";
  secondCard.style.pointerEvents = "none";
  reset();
}

function reset() {
  firstCard = null;
  secondCard = null;
  bloqueo = false;
}

function volverMenu() {
  window.location.href = "../menu.html";
}

generarCartas();

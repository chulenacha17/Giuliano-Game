console.log("menu.js cargado correctamente");

// Elementos
const saveButton = document.getElementById("save-name");
const nameInput = document.getElementById("player-name");
const welcomeText = document.getElementById("welcome");

// Guardar nombre
saveButton.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name !== "") {
    localStorage.setItem("playerName", name);
    updateWelcome();
  }
});

// Mostrar nombre guardado
function updateWelcome() {
  const storedName = localStorage.getItem("playerName");
  if (storedName) {
    welcomeText.innerText = `Bienvenido ${storedName} 🎮`;
  }
}
updateWelcome();

// Abrir juegos
function openGame(num) {
  window.location.href = `juegos/juego${num}.html`;
}

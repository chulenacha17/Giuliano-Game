console.log("main.js cargado");

// Efecto partículas portada
for (let i = 0; i < 60; i++) {
  const star = document.createElement("div");
  star.classList.add("particle");
  star.style.left = Math.random() * 100 + "vw";
  star.style.animationDuration = 7 + Math.random() * 8 + "s";
  document.body.appendChild(star);
}

// Click en "Giuliano" → ir al menú
document.getElementById("start-btn").addEventListener("click", () => {
  window.location.href = "menu.html";
});

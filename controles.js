// Crea botones táctiles para mover izquierda/derecha
function crearControlesHorizontales(onLeft, onRight) {
  const controls = document.createElement("div");
  controls.className = "mobile-controls";

  const btnLeft = document.createElement("button");
  btnLeft.className = "btn-move";
  btnLeft.innerText = "⬅️";

  const btnRight = document.createElement("button");
  btnRight.className = "btn-move";
  btnRight.innerText = "➡️";

  btnLeft.addEventListener("click", onLeft);
  btnRight.addEventListener("click", onRight);

  controls.appendChild(btnLeft);
  controls.appendChild(btnRight);

  document.body.appendChild(controls);
}
// Controles táctiles para 4 direcciones (Snake / Laberinto)
function crearControles4Direcciones(onUp, onDown, onLeft, onRight) {
  const controls = document.createElement("div");
  controls.className = "mobile-controls";

  const btnUp = document.createElement("button");
  const btnDown = document.createElement("button");
  const btnLeft = document.createElement("button");
  const btnRight = document.createElement("button");

  btnUp.className =
    btnDown.className =
    btnLeft.className =
    btnRight.className =
      "btn-move";

  btnUp.innerText = "⬆️";
  btnDown.innerText = "⬇️";
  btnLeft.innerText = "⬅️";
  btnRight.innerText = "➡️";

  btnUp.addEventListener("click", onUp);
  btnDown.addEventListener("click", onDown);
  btnLeft.addEventListener("click", onLeft);
  btnRight.addEventListener("click", onRight);

  // Distribución estilo cruceta
  controls.style.flexWrap = "wrap";
  btnUp.style.width = btnDown.style.width = "60px";
  btnLeft.style.width = btnRight.style.width = "60px";

  controls.appendChild(btnUp);
  controls.appendChild(btnLeft);
  controls.appendChild(btnRight);
  controls.appendChild(btnDown);

  document.body.appendChild(controls);
}

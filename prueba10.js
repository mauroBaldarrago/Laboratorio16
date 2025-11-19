const cuadro = document.getElementById("cuadro");
const btnMover = document.getElementById("btn-mover");
const btnReset = document.getElementById("btn-reset");

btnMover.addEventListener("click", () => {
  cuadro.classList.add("mover");
});

btnReset.addEventListener("click", () => {
  cuadro.classList.remove("mover");
});

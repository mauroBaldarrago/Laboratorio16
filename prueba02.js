const boton = document.getElementById("btn-cambiar");
const parrafo = document.getElementById("mi-parrafo");

boton.addEventListener("click", () => {
  if (parrafo.textContent === "Texto original") {
    parrafo.textContent = "Texto cambiado";
  } else {
    parrafo.textContent = "Texto original";
  }
});

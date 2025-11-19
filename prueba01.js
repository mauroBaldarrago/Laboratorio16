const boton = document.getElementById("btn-cambiar");
const parrafo = document.getElementById("mi-parrafo");

boton.addEventListener("click", () => {
  parrafo.textContent = "Texto cambiado"
});

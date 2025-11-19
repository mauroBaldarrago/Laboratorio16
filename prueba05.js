const input = document.getElementById("texto");
const btnAgregar = document.getElementById("btn-agregar");
const btnBorrar = document.getElementById("btn-borrar");
const lista = document.getElementById("lista");

btnAgregar.addEventListener("click", () => {
  const texto = input.value.trim();

  if (texto === "") return;

  const li = document.createElement("li");
  li.textContent = texto;
  lista.appendChild(li);

  input.value = "";
});

btnBorrar.addEventListener("click", () => {
  const ultimo = lista.lastElementChild;

  if (ultimo) {
    lista.removeChild(ultimo);
  }
});

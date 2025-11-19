const form = document.getElementById("form");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const errorNombre = document.getElementById("error-nombre");
const errorCorreo = document.getElementById("error-correo");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  errorNombre.innerHTML = "";
  errorCorreo.innerHTML = "";

  let valido = true;

  if (nombre.value.trim() === "") {
    const span = document.createElement("span");
    span.classList.add("error");
    span.textContent = "El nombre no puede estar vacío.";
    errorNombre.appendChild(span);
    valido = false;
  }

  if (correo.value.trim() === "") {
    const span = document.createElement("span");
    span.classList.add("error");
    span.textContent = "El correo no puede estar vacío.";
    errorCorreo.appendChild(span);
    valido = false;
  }

  if (valido) {
    alert("Formulario válido.");
  }
});

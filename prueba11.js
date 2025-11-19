const form = document.getElementById("form");
const nombreInput = document.getElementById("nombre");
const edadInput = document.getElementById("edad");
const tbody = document.getElementById("tbody");

let modoEditar = false;
let idEditar = null;
let idAuto = 1;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = nombreInput.value.trim();
  const edad = edadInput.value.trim();

  if (nombre === "" || edad === "") return;

  if (modoEditar) {
    actualizarFila(idEditar, nombre, edad);
  } else {
    agregarFila(nombre, edad);
  }

  form.reset();
  modoEditar = false;
  idEditar = null;
});

function agregarFila(nombre, edad) {
  const tr = document.createElement("tr");

  tr.dataset.id = idAuto;

  tr.innerHTML = `
    <td>${nombre}</td>
    <td>${edad}</td>
    <td>
      <button class="btn editar" data-id="${idAuto}">Editar</button>
      <button class="btn eliminar" data-id="${idAuto}">Eliminar</button>
    </td>
  `;

  tbody.appendChild(tr);
  idAuto++;
}

function actualizarFila(id, nombre, edad) {
  const fila = document.querySelector(`tr[data-id='${id}']`);

  fila.children[0].textContent = nombre;
  fila.children[1].textContent = edad;
}

tbody.addEventListener("click", (event) => {
  const btn = event.target;

  if (btn.classList.contains("eliminar")) {
    const id = btn.dataset.id;
    const fila = document.querySelector(`tr[data-id='${id}']`);
    fila.remove();
  }

  if (btn.classList.contains("editar")) {
    const id = btn.dataset.id;
    const fila = document.querySelector(`tr[data-id='${id}']`);

    nombreInput.value = fila.children[0].textContent;
    edadInput.value = fila.children[1].textContent;

    modoEditar = true;
    idEditar = id;
  }
});

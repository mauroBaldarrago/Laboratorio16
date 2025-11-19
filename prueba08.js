const productos = [
  { nombre: "Laptop", precio: 3500 },
  { nombre: "Mouse", precio: 80 }
];

const btn = document.getElementById("btn-tabla");
const contenedor = document.getElementById("contenedor");

btn.addEventListener("click", () => {
  contenedor.innerHTML = "";

  const tabla = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  const filaEncabezado = document.createElement("tr");
  const thNombre = document.createElement("th");
  const thPrecio = document.createElement("th");

  thNombre.textContent = "Nombre";
  thPrecio.textContent = "Precio";

  filaEncabezado.appendChild(thNombre);
  filaEncabezado.appendChild(thPrecio);
  thead.appendChild(filaEncabezado);

  productos.forEach(prod => {
    const fila = document.createElement("tr");

    const tdNombre = document.createElement("td");
    const tdPrecio = document.createElement("td");

    tdNombre.textContent = prod.nombre;
    tdPrecio.textContent = prod.precio;

    fila.appendChild(tdNombre);
    fila.appendChild(tdPrecio);
    tbody.appendChild(fila);
  });

  tabla.appendChild(thead);
  tabla.appendChild(tbody);

  contenedor.appendChild(tabla);
});

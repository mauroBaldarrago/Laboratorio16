const btnMas = document.getElementById("btn-mas");
const btnMenos = document.getElementById("btn-menos");
const valor = document.getElementById("valor");
const mensaje = document.getElementById("mensaje");

let contador = 0;

btnMas.addEventListener("click", () => {
  contador++;
  valor.textContent = contador;
  mensaje.textContent = "";
});

btnMenos.addEventListener("click", () => {
  if (contador > 0) {
    contador--;
    valor.textContent = contador;
    mensaje.textContent = "";
  } else {
    mensaje.textContent = "No puede bajar de cero";
  }
});

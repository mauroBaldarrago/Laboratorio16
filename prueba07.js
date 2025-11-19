const imgGrande = document.getElementById("img-grande");
const minis = document.querySelectorAll(".mini");

minis.forEach(mini => {
  mini.addEventListener("click", () => {
    imgGrande.src = mini.src;
  });
});

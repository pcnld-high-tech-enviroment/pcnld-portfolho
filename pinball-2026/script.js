// Zoom nas imagens da galeria das páginas de projeto
const imagensGaleria = document.querySelectorAll(".galeria img");

imagensGaleria.forEach(img => {
  img.addEventListener("click", () => {
    img.classList.toggle("zoom");
  });
});
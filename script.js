// Pega o ano atual e coloca no rodapé
const agora = new Date();
const anoAtual = agora.getFullYear();
const spanAno = document.querySelector("#ano");

if (spanAno) {
  spanAno.textContent = anoAtual;
}

// Seleciona todos os cards de projetos
const cards = document.querySelectorAll(".card-projeto");

// Efeito de destaque quando o mouse passa por cima do card
cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.05)";
    card.style.transition = "0.2s";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});

// Filtro de projetos pelo título
const campoBusca = document.querySelector("#busca");

if (campoBusca) {
  campoBusca.addEventListener("input", () => {
    const texto = campoBusca.value.toLowerCase();

    cards.forEach(card => {
      const titulo = card.querySelector("h2").textContent.toLowerCase();

      // Se o título inclui o texto digitado, mostra o card; se não, esconde
      if (titulo.includes(texto)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}
const whatsappLigado = true;

if (whatsappLigado) {
  document.querySelectorAll("[data-msg]").forEach(botao => {
    const texto = "Olá, DS Cont! " + botao.dataset.msg + ".";
    botao.href = "https://wa.me/5573982357546?text=" + encodeURIComponent(texto);
  });
  document.querySelectorAll("[data-tel]").forEach(link => {
    link.href = "https://wa.me/" + link.dataset.tel;
  });
}

const observador = new IntersectionObserver(itens => {
  itens.forEach(item => {
    if (item.isIntersecting) {
      item.target.classList.add("visivel");
      observador.unobserve(item.target);
    }
  });
});

document.querySelectorAll("h2, .foto, .opcao, li")
  .forEach(el => observador.observe(el));
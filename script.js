const whatsappLigado = true;

if (whatsappLigado) {
  document.querySelectorAll("[data-msg]").forEach(botao => {
    const texto = "Olá, DS Cont! Vim pelo site. " + botao.dataset.msg + ".";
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
document.querySelectorAll("main h2, .foto, .opcao, li")
  .forEach(el => observador.observe(el));

const raiz = document.documentElement;
const salvo = localStorage.getItem("tema");
if (salvo) raiz.dataset.tema = salvo;
document.querySelector("#tema").addEventListener("click", () => {
  const escuroAgora = raiz.dataset.tema
    ? raiz.dataset.tema === "escuro"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  raiz.dataset.tema = escuroAgora ? "claro" : "escuro";
  localStorage.setItem("tema", raiz.dataset.tema);
});
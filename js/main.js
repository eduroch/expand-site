/* =========================================================
   Expand Monitoramento — scripts
   ========================================================= */

/* Contatos da Expand.
   whatsapp: só números, com DDI 55 + DDD (ex.: "5511999998888") */
const CONTATO = {
  whatsapp: "559831961881",
  email: "contato@expandmonitoramento.com.br",
};

document.addEventListener("DOMContentLoaded", () => {
  // Ano atual no rodapé
  document.getElementById("ano").textContent = new Date().getFullYear();

  // Links de contato
  const waLink = CONTATO.whatsapp ? `https://wa.me/${CONTATO.whatsapp}` : "#contato";
  document.querySelectorAll('[data-contact="whatsapp"]').forEach((a) => {
    a.href = waLink;
    if (CONTATO.whatsapp) { a.target = "_blank"; a.rel = "noopener"; }
  });
  document.querySelectorAll('[data-contact="email"]').forEach((a) => {
    a.href = `mailto:${CONTATO.email}`;
    a.textContent = CONTATO.email;
  });

  // Sombra do cabeçalho ao rolar
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menu mobile
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("menu");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Animação de entrada
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }

  // Formulário → mensagem pronta no WhatsApp (ou e-mail, se não houver WhatsApp)
  const form = document.getElementById("form-contato");
  const msg = form.querySelector(".form__msg");
  if (!CONTATO.whatsapp) form.querySelector('[type="submit"]').textContent = "Enviar por e-mail";
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    let ok = true;
    ["nome", "telefone"].forEach((name) => {
      const field = form.elements[name];
      const invalid = !field.value.trim();
      field.classList.toggle("is-invalid", invalid);
      if (invalid) ok = false;
    });
    if (!ok) {
      msg.textContent = "Preencha nome e telefone para continuar.";
      msg.className = "form__msg is-error";
      return;
    }
    msg.textContent = "";
    msg.className = "form__msg";

    const texto =
      `Olá, Expand! Gostaria de um orçamento.\n\n` +
      `Nome: ${data.nome}\nTelefone: ${data.telefone}\n` +
      (data.email ? `E-mail: ${data.email}\n` : "") +
      `Serviço: ${data.servico}\n` +
      (data.mensagem ? `Mensagem: ${data.mensagem}` : "");

    if (CONTATO.whatsapp) {
      window.open(`https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    } else {
      window.location.href =
        `mailto:${CONTATO.email}?subject=${encodeURIComponent("Orçamento - " + data.servico)}&body=${encodeURIComponent(texto)}`;
    }
  });
});

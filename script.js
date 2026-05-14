// Interações da landing page da Semi-Extensiva de Física
// Não existem chaves de API neste arquivo. Links públicos de matrícula e WhatsApp ficam no HTML.

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".video-card").forEach((card) => {
    const activate = () => card.classList.add("is-active");
    const deactivate = () => card.classList.remove("is-active");

    card.addEventListener("mouseenter", activate);
    card.addEventListener("focus", activate);
    card.addEventListener("click", () => card.classList.toggle("is-active"));
    card.addEventListener("mouseleave", deactivate);
    card.addEventListener("blur", deactivate);
  });
});

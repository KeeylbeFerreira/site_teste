// Efeito de aparecer suave ao rolar a página
document.addEventListener("scroll", () => {
    const elements = document.querySelectorAll(".section, .card, .dica");
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            el.style.transition = "all 0.8s ease-in-out";
        }
    });
});

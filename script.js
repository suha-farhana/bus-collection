// Simple fade animation for gallery items
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".gallery div");

    cards.forEach((card, i) => {
        card.style.opacity = 0;
        setTimeout(() => {
            card.style.transition = "1s";
            card.style.opacity = 1;
        }, 200 * i);
    });
});

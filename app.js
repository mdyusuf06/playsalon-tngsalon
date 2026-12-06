(() => {
  "use strict";

  const cards = document.querySelectorAll(".branch-card");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  cards.forEach((card) => {
    // Subtle desktop spotlight tracking
    if (!prefersReducedMotion) {
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    }

    // Tactile press state for mobile touch feedback
    card.addEventListener("pointerdown", () => {
      card.classList.add("is-pressed");
    });

    const release = () => card.classList.remove("is-pressed");
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
    card.addEventListener("pointerleave", release);
  });
})();

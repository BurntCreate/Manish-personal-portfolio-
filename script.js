// work-section.js
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".work-slider");
  const cards = Array.from(document.querySelectorAll(".work-card"));

  if (!slider || cards.length === 0) return;

  // Disable any CSS snap just in case
  slider.style.scrollSnapType = "none";

  let activeCard = null;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio > 0.6) {
          if (activeCard !== entry.target) {
            if (activeCard) {
              activeCard.classList.remove("is-focused");
            }
            activeCard = entry.target;
            activeCard.classList.add("is-focused");
          }
        }
      });
    },
    {
      root: slider,
      threshold: [0.6],
    }
  );

  cards.forEach((card) => observer.observe(card));

  // ---- OPTIONAL: 1 scroll = 1 slide (smooth, no jitter) ----
  let isScrolling = false;

  slider.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (isScrolling) return;

      isScrolling = true;

      const direction = e.deltaY > 0 ? 1 : -1;
      const cardWidth = cards[0].offsetWidth;
      const gap = parseInt(getComputedStyle(slider).gap || 0, 10);

      slider.scrollBy({
        left: direction * (cardWidth + gap),
        behavior: "smooth",
      });

      setTimeout(() => {
        isScrolling = false;
      }, 400);
    },
    { passive: false }
  );
});
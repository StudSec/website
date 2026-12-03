const modalOpeners = document.querySelectorAll("[data-open-modal]");
const modals = document.querySelectorAll("[data-modal]");
let activeOpener = null;

function closeModal(modal) {
  modal.hidden = true;
  activeOpener?.focus();
  activeOpener = null;
}

modalOpeners.forEach((opener) => {
  opener.addEventListener("click", () => {
    const modal = document.querySelector(
      `[data-modal="${opener.dataset.openModal}"]`,
    );
    if (!modal) return;

    activeOpener = opener;
    modal.hidden = false;
    modal.querySelector("[role='dialog'] button")?.focus();
  });
});

modals.forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (
      event.target === modal ||
      (event.target instanceof Element &&
        event.target.closest("[data-close-modal]"))
    ) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const openModal = Array.from(modals).find((modal) => !modal.hidden);
  if (openModal) closeModal(openModal);
});

const carousel = document.querySelector("[data-carousel-items]");
if (carousel) {
  const events = JSON.parse(carousel.dataset.carouselItems || "[]");
  const image = carousel.querySelector("[data-carousel-image]");
  const title = carousel.querySelector("[data-carousel-title]");
  const detail = carousel.querySelector("[data-carousel-detail]");
  const count = document.querySelector("[data-carousel-count]");
  const previous = document.querySelector("[data-carousel-previous]");
  const next = document.querySelector("[data-carousel-next]");

  if (events.length && image && title && detail && count) {
    let currentIndex = 0;

    const renderEvent = () => {
      const event = events[currentIndex];
      image.src = event.image;
      title.textContent = event.title;
      detail.textContent = event.detail;
      count.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${
        String(events.length).padStart(2, "0")
      }`;
    };

    previous?.addEventListener("click", () => {
      currentIndex = (currentIndex + events.length - 1) % events.length;
      renderEvent();
    });

    next?.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % events.length;
      renderEvent();
    });
  }
}

let cartCount = 0;
const cartCountLabel = document.querySelector("[data-cart-count]");
document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
  button.addEventListener("click", () => {
    cartCount += 1;
    if (cartCountLabel) cartCountLabel.textContent = String(cartCount);
  });
});

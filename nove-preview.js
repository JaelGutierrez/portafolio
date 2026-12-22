(() => {
  "use strict";
  const store = document.getElementById("store");
  document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => {
      store.dataset.size = button.dataset.view;
      document.querySelectorAll("[data-view]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    });
  });
  const image = document.getElementById("product-image");
  document.querySelectorAll("[data-image]").forEach(button => {
    button.addEventListener("click", () => {
      image.src = button.dataset.image;
      image.alt = button.dataset.alt;
      document.querySelectorAll("[data-image]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    });
  });
})();

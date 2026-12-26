document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const level = button.dataset.level;
    document.querySelectorAll(".grammar-card").forEach((card) => {
      card.hidden = level !== "all" && card.dataset.level !== level;
    });
  });
});
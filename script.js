const chips = document.querySelectorAll(".filter-chip");
const cards = document.querySelectorAll(".resource-card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((button) => button.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter;

    cards.forEach((card) => {
      const kind = card.dataset.kind;
      const shouldShow = filter === "all" || kind === filter;
      card.style.display = shouldShow ? "" : "none";
    });
  });
});

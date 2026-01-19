document.addEventListener("DOMContentLoaded", () => {
  const accordionCard = document.querySelector(".accordion-card");
  if (!accordionCard) return;

  const accordionItems = accordionCard.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-item-header");

    header.addEventListener("click", () => {
      const currentlyOpen = accordionCard.querySelector(
        ".accordion-item.is-open"
      );

      // If another item is open, close it first
      if (currentlyOpen && currentlyOpen !== item) {
        currentlyOpen.classList.remove("is-open");
        currentlyOpen
          .querySelector(".accordion-item-header")
          .setAttribute("aria-expanded", "false");
      }

      // Then, toggle the clicked item
      item.classList.toggle("is-open");
      const isNowOpen = item.classList.contains("is-open");
      header.setAttribute("aria-expanded", isNowOpen);
    });
  });
});

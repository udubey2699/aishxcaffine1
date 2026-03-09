// Smooth scroll for in-page CTA buttons
document.querySelectorAll("[data-scroll-to]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    const targetSelector = trigger.getAttribute("data-scroll-to");
    const target = document.querySelector(targetSelector);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// FAQ accordion behaviour
const faqButtons = document.querySelectorAll(".faq-item");

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    const panel = button.nextElementSibling;

    button.setAttribute("aria-expanded", String(!expanded));
    if (!expanded) {
      panel.hidden = false;
      panel.style.maxHeight = panel.scrollHeight + "px";
      const icon = button.querySelector(".faq-item__icon");
      if (icon) icon.textContent = "–";
    } else {
      panel.hidden = true;
      panel.style.maxHeight = "";
      const icon = button.querySelector(".faq-item__icon");
      if (icon) icon.textContent = "+";
    }
  });
});




const quotes = [
  "Empowered teams create truly amazing products. Set the north star and let them follow it.",
  "Great teams build great products together.",
  "Success comes from trust, teamwork and collaboration."
];

const quoteText = document.querySelector("#quote-text");
const quoteDots = document.querySelectorAll(".quote-dot");

function changeQuote(index) {
  quoteText.textContent = quotes[index];

  quoteDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
    dot.setAttribute("aria-pressed", i === index);
  });
}

quoteDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    changeQuote(index);
  });
});

changeQuote(0);

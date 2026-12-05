/* ==========================================================================
   main.js — quote section (About page)
   Plain JavaScript, no styling. Works with markup that is already in the
   HTML, and builds a plain (unstyled) quote block itself if there is none.
   ========================================================================== */

(function () {
  "use strict";

  // Quotes. Replace quotes 2 and 3 with the real texts from the Figma design.
  const quotes = [
    "\u201CEmpowered teams create truly amazing products. Set the north star and let them follow it.\u201D",
    "\u201CTODO: second quote from Figma.\u201D",
    "\u201CTODO: third quote from Figma.\u201D",
  ];

  // Where to look for existing markup (change here if your HTML uses other names).
  const TEXT_SELECTOR = "[data-quote-text], .quote__text, #quote-text";
  const CONTROLS_SELECTOR =
    "[data-quote-controls], .quote-controls, .quote__controls, #quote-controls";

  function init() {
    if (quotes.length === 0) {
      return;
    }

    let textEl = document.querySelector(TEXT_SELECTOR);
    let controlsEl = document.querySelector(CONTROLS_SELECTOR);

    // No quote markup in the HTML: build it, but only on the About page
    // (this file is loaded on every page and must not touch the others).
    if (!textEl || !controlsEl) {
      if (!/about/i.test(window.location.pathname)) {
        return;
      }
      const built = buildQuoteBlock();
      textEl = built.textEl;
      controlsEl = built.controlsEl;
    }

    const prevBtn = document.querySelector("[data-quote-prev]");
    const nextBtn = document.querySelector("[data-quote-next]");

    let activeIndex = 0;

    // Use controls that already exist in the HTML, otherwise create one per quote.
    let dots = Array.prototype.slice.call(
      controlsEl.querySelectorAll("button")
    );
    if (dots.length === 0) {
      dots = quotes.map(function (_, index) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "quote-dot";
        dot.setAttribute(
          "aria-label",
          "Show quote " + (index + 1) + " of " + quotes.length
        );
        controlsEl.appendChild(dot);
        return dot;
      });
    }

    dots.forEach(function (dot, index) {
      dot.addEventListener("click", function () {
        showQuote(index);
      });
    });

    function showQuote(index) {
      // The modulo makes the quotes wrap: last -> first, first -> last.
      activeIndex = (index + quotes.length) % quotes.length;
      textEl.textContent = quotes[activeIndex];

      dots.forEach(function (dot, i) {
        const isActive = i === activeIndex;
        dot.classList.toggle("active", isActive);
        if (isActive) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }

    // Optional arrows: used only if they exist in the HTML.
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showQuote(activeIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showQuote(activeIndex + 1);
      });
    }

    // Show the first quote when the page loads.
    showQuote(0);
  }

  // Plain, unstyled quote block, inserted after the directors section.
  function buildQuoteBlock() {
    const section = document.createElement("section");
    section.className = "quote";
    section.setAttribute("aria-label", "Quote");

    const blockquote = document.createElement("blockquote");
    const textEl = document.createElement("p");
    textEl.setAttribute("data-quote-text", "");
    textEl.setAttribute("aria-live", "polite");
    blockquote.appendChild(textEl);

    const controlsEl = document.createElement("div");
    controlsEl.className = "quote-controls";
    controlsEl.setAttribute("data-quote-controls", "");

    section.appendChild(blockquote);
    section.appendChild(controlsEl);

    const anchor = document.querySelector(".directors");
    if (anchor) {
      anchor.insertAdjacentElement("afterend", section);
    } else {
      (document.querySelector("main") || document.body).appendChild(section);
    }

    return { textEl: textEl, controlsEl: controlsEl };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
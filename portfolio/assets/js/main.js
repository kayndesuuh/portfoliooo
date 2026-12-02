/**
 * Site-wide behaviour, loaded on every page with <script defer>.
 *
 * Each feature is its own init function and quietly does nothing when the
 * current page doesn't need it, so one script can safely serve every page.
 * (Plain script, not an ES module, so the site also works when opened
 * straight from disk via file://.)
 */
(function () {
  "use strict";

  const BACK_TO_TOP_THRESHOLD_PX = 300;

  /** Fills the footer's copyright year. */
  function initFooterYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /** Greets the visitor based on their local time (home page only). */
  function initGreeting() {
    const el = document.getElementById("greeting");
    if (!el) return;

    const hour = new Date().getHours();
    if (hour < 12) el.textContent = "Good morning!";
    else if (hour < 18) el.textContent = "Good afternoon!";
    else el.textContent = "Good evening!";
  }

  /** Adds a floating "back to top" button that appears after scrolling down. */
  function initBackToTop() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "to-top";
    button.setAttribute("aria-label", "Back to top");
    button.textContent = "↑";
    document.body.append(button);

    window.addEventListener(
      "scroll",
      () => button.classList.toggle("show", window.scrollY > BACK_TO_TOP_THRESHOLD_PX),
      { passive: true }
    );
    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /** Opens any screenshot inside a .gallery in a full-size overlay. */
  function initLightbox() {
    const images = document.querySelectorAll(".gallery img");
    if (images.length === 0) return;

    const overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Enlarged image");

    const fullImage = document.createElement("img");
    overlay.append(fullImage);
    document.body.append(overlay);

    const open = (img) => {
      fullImage.src = img.src;
      fullImage.alt = img.alt;
      overlay.hidden = false;
    };
    const close = () => {
      overlay.hidden = true;
    };

    images.forEach((img) => {
      img.tabIndex = 0; // keyboard accessible
      img.addEventListener("click", () => open(img));
      img.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(img);
        }
      });
    });

    overlay.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  initFooterYear();
  initGreeting();
  initBackToTop();
  initLightbox();
})();

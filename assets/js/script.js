// AOS Init
AOS.init({
  duration: 1000,
  once: true
});

// Navbar Toggle
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");

  if (btn && menu) {
    const spans = btn.querySelectorAll("span");

    btn.addEventListener("click", () => {

      if (menu.classList.contains("h-0")) {
        menu.classList.remove("h-0");
        menu.classList.add("h-screen");
      } else {
        menu.classList.remove("h-screen");
        menu.classList.add("h-0");
      }

      spans[0].classList.toggle("rotate-45");
      spans[0].classList.toggle("translate-y-1.5");

      spans[1].classList.toggle("opacity-0");

      spans[2].classList.toggle("-rotate-45");
      spans[2].classList.toggle("-translate-y-1.5");
    });

    // Close on link click
    document.querySelectorAll("#mobile-menu a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.add("h-0");
        menu.classList.remove("h-screen");
      });
    });
  }
});

// Vertical Before-After Slider
const container = document.getElementById("slider-container");
const beforeLayer = document.getElementById("before-layer");
const handle = document.getElementById("slider-handle");
const line = document.getElementById("slider-line");

if (container) {
  let isDragging = false;

  const moveSlider = (y) => {
    const rect = container.getBoundingClientRect();
    let position = y - rect.top;

    if (position < 0) position = 0;
    if (position > rect.height) position = rect.height;

    beforeLayer.style.height = position + "px";
    line.style.top = position + "px";
    handle.style.top = position + "px";
  };

  handle.addEventListener("mousedown", () => isDragging = true);
  window.addEventListener("mouseup", () => isDragging = false);

  window.addEventListener("mousemove", (e) => {
    if (isDragging) moveSlider(e.clientY);
  });

  // Mobile support
  handle.addEventListener("touchstart", () => isDragging = true);
  window.addEventListener("touchend", () => isDragging = false);

  window.addEventListener("touchmove", (e) => {
    if (isDragging) moveSlider(e.touches[0].clientY);
  });
}

// Premium Loader Animation
document.addEventListener("DOMContentLoaded", () => {
  const progressBar = document.getElementById("progress-bar");
  const loadingText = document.getElementById("loading-text");
  const preloader = document.getElementById("preloader");

  let progress = 0;

  const interval = setInterval(() => {
    progress++;

    // Update UI
    progressBar.style.width = progress + "%";
    loadingText.innerText = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);

      // Smooth fade out
      setTimeout(() => {
        preloader.classList.add("fade-out");

        setTimeout(() => {
          preloader.style.display = "none";
        }, 800);

      }, 400);
    }

  }, 20); // speed control (lower = faster)
});
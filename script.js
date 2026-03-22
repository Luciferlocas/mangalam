document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("image-container");
  const img = document.getElementById("main-image");
  const lens = document.getElementById("zoom-lens");
  const result = document.getElementById("zoom-result");

  // Safety check in case elements are missing
  if (!container || !img || !lens || !result) return;

  // Trigger zoom entry
  container.addEventListener("mouseenter", () => {
    if (window.innerWidth < 1024) return; // Desktop only

    // Set the background image to match the current main image source
    result.style.backgroundImage = `url('${img.src}')`;

    result.classList.add("is-active");
    lens.classList.add("is-active");

    // Calculate and set the background size dynamically based on rendered size
    const imgBounds = img.getBoundingClientRect();
    const cx = result.offsetWidth / lens.offsetWidth;
    const cy = result.offsetHeight / lens.offsetHeight;

    result.style.backgroundSize = `${imgBounds.width * cx}px ${imgBounds.height * cy}px`;
  });

  // Trigger zoom exit
  container.addEventListener("mouseleave", () => {
    result.classList.remove("is-active");
    lens.classList.remove("is-active");
  });

  // Move the lens and update the background position
  container.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 1024) return; // Desktop only

    e.preventDefault();
    const imgBounds = img.getBoundingClientRect();

    // Calculate cursor position relative to the image
    let x = e.pageX - imgBounds.left - window.scrollX;
    let y = e.pageY - imgBounds.top - window.scrollY;

    // Subtract half the lens size to center it on the cursor
    x = x - lens.offsetWidth / 2;
    y = y - lens.offsetHeight / 2;

    // Prevent lens from going outside the image boundaries
    if (x > imgBounds.width - lens.offsetWidth) {
      x = imgBounds.width - lens.offsetWidth;
    }
    if (x < 0) {
      x = 0;
    }
    if (y > imgBounds.height - lens.offsetHeight) {
      y = imgBounds.height - lens.offsetHeight;
    }
    if (y < 0) {
      y = 0;
    }

    // Position the lens
    lens.style.left = x + "px";
    lens.style.top = y + "px";

    // Calculate ratios for the background position
    const cx = result.offsetWidth / lens.offsetWidth;
    const cy = result.offsetHeight / lens.offsetHeight;

    // Shift the background image negatively to show the magnified area
    result.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
  });
});

// Sticky Header Logic
const header = document.getElementById("main-header");
const spacer = document.getElementById("header-spacer");

// Define the "First Fold" height (usually the height of the viewport)
const firstFoldHeight = window.innerHeight;

window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY;

  // Trigger sticky header when user scrolls past the first fold
  // Many designs prefer sticking earlier (e.g., > 100px) for better UX
  if (scrollPosition > firstFoldHeight) { 
    if (!header.classList.contains("is-sticky")) {
      header.classList.add("is-sticky");
      spacer.style.display = "block";
      spacer.style.height = `${header.offsetHeight}px`;
    }
  } else {
    if (header.classList.contains("is-sticky")) {
      header.classList.remove("is-sticky");
      spacer.style.display = "none";
    }
  }
});
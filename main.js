// Cullery website motion. No libraries, nothing loaded from elsewhere. With reduced motion
// nothing moves: sections show at once and the App Preview waits on its first frame.

const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Until scripts/site-fill.sh puts the App Store link in, the Download buttons say so.
document.querySelectorAll('a.button[href^="[["], a.pill[href^="[["]').forEach((button) => {
  button.textContent = "Coming soon to the App Store";
  button.removeAttribute("href");
  button.setAttribute("aria-disabled", "true");
});

// Header shadow once the page scrolls.
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// The App Preview plays only when motion is welcome and it is on screen.
const preview = document.getElementById("preview");
if (preview) {
  if (still) {
    preview.removeAttribute("autoplay");
    preview.pause();
  } else {
    new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) preview.play().catch(() => {});
        else preview.pause();
      }
    }).observe(preview);
  }
}

// Sections rise in as they arrive.
if (!still && "IntersectionObserver" in window) {
  const targets = document.querySelectorAll(".section-head, .step, .checks-device, .checks-text, .tile, .formats, .closing-panel");
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -6% 0px" });
  targets.forEach((el, index) => {
    el.classList.add("js-reveal");
    el.style.transitionDelay = `${(index % 3) * 60}ms`;
    reveal.observe(el);
  });
}

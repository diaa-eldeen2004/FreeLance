// Theme (saved across user pages)
(() => {
  const path = (window.location.pathname || "").toLowerCase();
  const isAdminPage = path.includes("admin-") || path.includes("admin-dashboard");
  if (isAdminPage) return;

  const saved = localStorage.getItem("flh_theme");
  const theme = saved === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
})();

// Smooth scroll for in-page anchors and side shortcuts
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const anchor = target.closest("a[href^='#']");
  if (!anchor) return;

  const href = anchor.getAttribute("href");
  if (!href || href === "#") return;

  const section = document.querySelector(href);
  if (!section) return;

  event.preventDefault();
  section.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// Close mobile nav when clicking a link
if (navLinks) {
  navLinks.addEventListener("click", (e) => {
    const target = e.target;
    if (target instanceof HTMLAnchorElement && navLinks.classList.contains("show")) {
      navLinks.classList.remove("show");
    }
  });
}

// Lightweight 3D tilt effect for cards
const tiltElements = document.querySelectorAll("[data-tilt]");

tiltElements.forEach((card) => {
  const maxRotate = 10;

  const handleMove = (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateY = ((x - midX) / midX) * maxRotate;
    const rotateX = ((midY - y) / midY) * maxRotate;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const reset = () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  card.addEventListener("mousemove", handleMove);
  card.addEventListener("mouseleave", reset);
});

// Simple scroll-reveal for sections (progressive opacity)
const revealSections = document.querySelectorAll("section.section, .hero-section");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity = "1";
        revealObserver.unobserve(el);
      }
    });
  },
  {
    rootMargin: "0px 0px -15% 0px",
    threshold: 0.1,
  }
);

revealSections.forEach((section) => revealObserver.observe(section));

// Theme toggle (Settings page)
const themeToggle = document.querySelector("#themeToggle");
if (themeToggle instanceof HTMLInputElement) {
  const currentTheme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  themeToggle.checked = currentTheme === "light";

  themeToggle.addEventListener("change", () => {
    const nextTheme = themeToggle.checked ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("flh_theme", nextTheme);
  });
}


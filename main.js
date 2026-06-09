const header = document.querySelector("[data-header]");
const menu = document.querySelector("[data-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const contactForm = document.querySelector("[data-contact-form]");
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav__links a")];
const studioWhatsApp = "525585768803";
const progressBar = document.querySelector("[data-progress]");
const backTop = document.querySelector("[data-back-top]");

const updateScrollUI = () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && total > 0) progressBar.style.width = `${(scrolled / total) * 100}%`;
  backTop?.toggleAttribute("hidden", scrolled < 400);
};

updateScrollUI();
window.addEventListener("scroll", updateScrollUI, { passive: true });

backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menu?.classList.toggle("is-open", !isOpen);
});

menu?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menu.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const message = [
    "Hola, quiero informes de Gynium Dance Studio.",
    `Nombre: ${formData.get("nombre")}`,
    `Telefono: ${formData.get("telefono")}`,
    `Servicio: ${formData.get("servicio")}`,
    `Mensaje: ${formData.get("mensaje")}`
  ].join("\n");

  window.open(`https://wa.me/${studioWhatsApp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.querySelectorAll(".cards .card").forEach((el, i) => {
  el.style.setProperty("--reveal-delay", `${i * 80}ms`);
});
document.querySelectorAll(".schedule__item").forEach((el, i) => {
  el.style.setProperty("--reveal-delay", `${i * 80}ms`);
});

const animateCounter = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || "";
  const duration = 1600;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

if ("IntersectionObserver" in window) {
  const statsEl = document.querySelector(".stats");
  if (statsEl) {
    new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    ).observe(statsEl);
  }
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });

  const activeSectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      navLinks.forEach((link) => {
        link.toggleAttribute("aria-current", link.hash === `#${visible.target.id}`);
      });
    },
    {
      rootMargin: "-30% 0px -55% 0px",
      threshold: [0.1, 0.4, 0.7]
    }
  );

  sections.forEach((section) => activeSectionObserver.observe(section));
} else {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("is-visible");
  });
}

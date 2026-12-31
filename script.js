
document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.innerHTML = open ? "&times;" : "&#9776;";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = "&#9776;";
      });
    });
  }

  // Reveal animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => {
    observer.observe(el);
  });

  // Page transition
  const transition = document.querySelector(".page-transition");

  document.querySelectorAll('a[data-transition]').forEach(link => {
    link.addEventListener("click", e => {
      const url = link.getAttribute("href");

      if (!url || url.startsWith("#") ||
          url.startsWith("http") || url.startsWith("mailto:")) return;

      e.preventDefault();

      if (transition) transition.classList.add("active");

      setTimeout(() => {
        window.location.href = url;
      }, 350);
    });
  });

  // Contact form -> WhatsApp
  const form = document.getElementById("whatsappForm");

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      if (!form.reportValidity()) return;

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const service = document.getElementById("service").value;
      const message = document.getElementById("message").value.trim();

      const text =
        `Hello DEV ENTERPRISES,%0A%0A` +
        `I want to make an enquiry.%0A%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Service: ${encodeURIComponent(service)}%0A` +
        `Message: ${encodeURIComponent(message)}`;

      window.open(
        `https://wa.me/919555210417?text=${text}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  // Intro animation only on homepage, once per browser session
  const intro = document.querySelector(".intro-screen");

  if (intro) {
    if (sessionStorage.getItem("devIntroSeen")) {
      intro.remove();
    } else {
      sessionStorage.setItem("devIntroSeen", "yes");
      setTimeout(() => intro.remove(), 3500);
    }
  }

});

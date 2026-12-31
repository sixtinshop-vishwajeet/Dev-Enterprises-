document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.innerHTML = open ? "&times;" : "&#9776;";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = "&#9776;";
    }));
  }

  // Scroll reveals, with a graceful fallback for older browsers
  const motionTargets = document.querySelectorAll(
    ".reveal, .section-tag, .section-title, .section-desc, .service-card, .project-card, .stat, .split-image, .contact-box, .cta"
  );
  motionTargets.forEach(el => {
    if (!el.classList.contains("reveal")) el.classList.add("motion-reveal");
    const siblings = el.parentElement ? Array.from(el.parentElement.children).filter(child =>
      child.matches(".service-card, .project-card, .stat")) : [];
    const siblingIndex = siblings.indexOf(el);
    if (siblingIndex >= 0) el.style.setProperty("--motion-delay", `${Math.min(siblingIndex * 90, 360)}ms`);
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add(entry.target.classList.contains("reveal") ? "show" : "motion-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    motionTargets.forEach(el => observer.observe(el));
  } else {
    motionTargets.forEach(el => el.classList.add(el.classList.contains("reveal") ? "show" : "motion-visible"));
  }

  // Smooth gold page transition for links explicitly marked for it
  const transition = document.querySelector(".page-transition");
  document.querySelectorAll('a[data-transition]').forEach(link => link.addEventListener("click", event => {
    const url = link.getAttribute("href");
    if (!url || url.startsWith("#") || /^(https?:|mailto:|tel:)/i.test(url) || link.target === "_blank" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (transition) transition.classList.add("active");
    window.setTimeout(() => { window.location.href = url; }, 350);
  }));

  // Contact form -> WhatsApp
  const form = document.getElementById("whatsappForm");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const value = id => document.getElementById(id)?.value?.trim() || "";
    const params = new URLSearchParams({
      text: `Hello DEV ENTERPRISES,\n\nI want to make an enquiry.\n\nName: ${value("name")}\nPhone: ${value("phone")}\nService: ${value("service")}\nMessage: ${value("message")}`
    });
    window.open(`https://wa.me/919555210417?${params.toString()}`, "_blank", "noopener,noreferrer");
  });

  // Show the cinematic intro once per browser session, on whichever page opens first
  const intro = document.querySelector(".intro-screen");
  if (intro) {
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem("devIntroSeen") === "yes"; } catch (_) {}
    if (alreadySeen) intro.remove();
    else {
      try { sessionStorage.setItem("devIntroSeen", "yes"); } catch (_) {}
      window.setTimeout(() => intro.remove(), 4050);
    }
  }
});

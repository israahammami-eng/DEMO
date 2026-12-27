/* ============================================================
   Script principal — CV Portfolio
   - Toggle mode sombre/clair (localStorage)
   - Menu mobile
   - Animation des barres de compétences (IntersectionObserver)
   - Validation du formulaire de contact
   - Bouton "retour en haut"
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. MODE SOMBRE / CLAIR ---------- */
  const themeToggle = document.querySelector(".theme-toggle");
  const themeIcon = document.querySelector(".theme-icon");
  const htmlEl = document.documentElement;

  // Restauration du thème sauvegardé
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  applyTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"
    );
  }

  /* ---------- 2. MENU MOBILE ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("nav-menu");

  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
  });

  // Fermer le menu après clic sur un lien (mobile)
  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navList.classList.contains("open")) {
        navList.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* ---------- 3. ANIMATION DES COMPÉTENCES ---------- */
  const skillItems = document.querySelectorAll(".skill-item");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const item = entry.target;
            const level = item.getAttribute("data-level") || 0;
            const fill = item.querySelector(".skill-fill");
            if (fill) {
              fill.style.width = level + "%";
            }
            obs.unobserve(item);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillItems.forEach((item) => observer.observe(item));
  } else {
    // Fallback : afficher directement
    skillItems.forEach((item) => {
      const level = item.getAttribute("data-level") || 0;
      const fill = item.querySelector(".skill-fill");
      if (fill) fill.style.width = level + "%";
    });
  }

  /* ---------- 4. VALIDATION DU FORMULAIRE ---------- */
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  const fields = {
    name: {
      el: document.getElementById("name"),
      err: document.getElementById("name-error"),
      validate: (v) => {
        if (!v.trim()) return "Veuillez saisir votre nom.";
        if (v.trim().length < 2)
          return "Le nom doit contenir au moins 2 caractères.";
        return "";
      },
    },
    email: {
      el: document.getElementById("email"),
      err: document.getElementById("email-error"),
      validate: (v) => {
        if (!v.trim()) return "Veuillez saisir votre email.";
        // Regex simple mais robuste pour un TP
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(v.trim())) return "Adresse email invalide.";
        return "";
      },
    },
    message: {
      el: document.getElementById("message"),
      err: document.getElementById("message-error"),
      validate: (v) => {
        if (!v.trim()) return "Veuillez saisir un message.";
        if (v.trim().length < 10)
          return "Le message doit contenir au moins 10 caractères.";
        return "";
      },
    },
  };

  // Validation en temps réel (au blur)
  Object.values(fields).forEach((field) => {
    field.el.addEventListener("blur", () => validateField(field));
    field.el.addEventListener("input", () => {
      if (field.err.textContent) validateField(field);
    });
  });

  function validateField(field) {
    const message = field.validate(field.el.value);
    field.err.textContent = message;
    field.el.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let allValid = true;
    Object.values(fields).forEach((field) => {
      if (!validateField(field)) allValid = false;
    });

    if (!allValid) {
      statusEl.textContent = "Veuillez corriger les erreurs ci-dessus.";
      statusEl.className = "form-status error";
      return;
    }

    // Simulation d'envoi (pas de backend)
    statusEl.textContent = "✓ Message envoyé avec succès ! (simulation)";
    statusEl.className = "form-status success";
    form.reset();

    // Effacement du statut après 5 secondes
    setTimeout(() => {
      statusEl.textContent = "";
      statusEl.className = "form-status";
    }, 5000);
  });

  /* ---------- 5. BOUTON RETOUR EN HAUT ---------- */
  const backToTop = document.getElementById("back-to-top");

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 400) {
        backToTop.classList.add("visible");
        backToTop.hidden = false;
      } else {
        backToTop.classList.remove("visible");
        // On retire hidden après la transition
        setTimeout(() => {
          if (!backToTop.classList.contains("visible")) backToTop.hidden = true;
        }, 300);
      }
    },
    { passive: true }
  );

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

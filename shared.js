/* ============================================
   YOKOSO NIPPON - Shared JavaScript
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  // ============================================
  // 1. SCROLL REVEAL OBSERVER
  // ============================================
  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-scale, .timeline-line"
  );
  const revealOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach((el) => revealObserver.observe(el));

  // Immediate reveal for elements already visible on load
  requestAnimationFrame(() => {
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("active");
      }
    });
  });

  // ============================================
  // 2. MOBILE MENU
  // ============================================
  const menuBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("mobile-menu-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileOverlay = document.getElementById("mobile-overlay");

  function openMobileMenu() {
    if (mobileMenu) mobileMenu.classList.add("open");
    if (mobileOverlay) mobileOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    if (mobileMenu) mobileMenu.classList.remove("open");
    if (mobileOverlay) mobileOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (menuBtn) menuBtn.addEventListener("click", openMobileMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMobileMenu);
  if (mobileOverlay) mobileOverlay.addEventListener("click", closeMobileMenu);

  // Close menu on link click
  document.querySelectorAll("#mobile-menu a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // ============================================
  // 3. FAQ ACCORDION
  // ============================================
  window.toggleFaq = function (element) {
    document.querySelectorAll(".faq-item").forEach((item) => {
      if (item !== element) item.classList.remove("active");
    });
    element.classList.toggle("active");
  };

  // Grid-based accordion (contact page)
  document.querySelectorAll(".accordion-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".group").classList.toggle("open");
    });
  });

  // ============================================
  // 4. BUTTON CLICK FEEDBACK
  // ============================================
  document.querySelectorAll(".btn-hover").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.style.transform = "scale(0.95)";
      setTimeout(() => (btn.style.transform = ""), 150);
    });
  });

  // ============================================
  // 5. LAZY LOAD IMAGE FADE-IN
  // ============================================
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    if (img.complete) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("loaded"));
    }
  });

  // ============================================
  // 6. NAVBAR SCROLL SHADOW
  // ============================================
  const header = document.querySelector("header, nav.sticky");
  if (header) {
    let lastScroll = 0;
    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 10) {
        header.classList.add("shadow-md");
      } else {
        header.classList.remove("shadow-md");
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  // ============================================
  // 7. ANIMATED COUNTER (for stats)
  // ============================================
  document.querySelectorAll("[data-counter]").forEach((el) => {
    const target = parseInt(el.dataset.counter);
    const suffix = el.dataset.suffix || "";
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(el, target, suffix);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(el);
  });

  function animateCounter(el, target, suffix) {
    const duration = 2000;
    const start = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }

  // ============================================
  // 8. COPYRIGHT YEAR
  // ============================================
  document.querySelectorAll(".copyright-year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // ============================================
  // 9. FORM VALIDATION FEEDBACK
  // ============================================
  document.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("blur", function () {
      if (this.value.trim() !== "") {
        this.classList.add("border-primary/30");
      } else {
        this.classList.remove("border-primary/30");
      }
    });
  });

  // ============================================
  // 10. SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});

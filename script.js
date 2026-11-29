/* =========================================================
   Jaii Mukundh A — Portfolio Interactions
   ========================================================= */

(() => {
  const header = document.getElementById("nav");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const brand = document.querySelector(".brand");
  const pageMain = document.getElementById("main-content");
  const pageFooter = document.querySelector(".footer");

  /* ---------- Sticky Header Scroll-State Fallback ---------- */
  if (header && !CSS.supports("container-type", "scroll-state")) {
    let lastY = window.scrollY;
    window.addEventListener(
      "scroll",
      () => {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const y = Math.max(0, Math.min(window.scrollY, maxScroll));
        if (y === lastY) return;
        const shouldHide = !header.classList.contains("open") && y > lastY && y > header.offsetHeight;
        header.classList.toggle("is-hidden", shouldHide);
        lastY = y;
      },
      { passive: true }
    );
  }

  /* ---------- Mobile Menu ---------- */
  const closeMenu = () => {
    if (!header || !menuToggle) return;
    header.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    if (pageMain) pageMain.inert = false;
    if (pageFooter) pageFooter.inert = false;
  };

  if (header && menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("open");
      header.classList.remove("is-hidden");
      document.body.classList.toggle("menu-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      if (pageMain) pageMain.inert = isOpen;
      if (pageFooter) pageFooter.inert = isOpen;
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    if (brand) brand.addEventListener("click", closeMenu);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 928) closeMenu();
    });
  }

  /* ---------- Scrollspy (native :target-current + fallback) ---------- */
  if (navLinks) {
    const anchors = Array.from(navLinks.querySelectorAll('a[href^="#"]'));
    if (CSS.supports("scroll-target-group: auto")) {
      const syncAriaCurrent = () => {
        const currentLink = navLinks.querySelector("a:target-current");
        anchors.forEach((link) => {
          link.setAttribute("aria-current", link === currentLink ? "true" : "false");
        });
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent, { passive: true });
    } else if ("IntersectionObserver" in window) {
      const sections = anchors
        .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
        .filter(Boolean);

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = entry.target.getAttribute("id");
            anchors.forEach((link) => {
              const active = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("target-current", active);
              link.setAttribute("aria-current", String(active));
            });
          }
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ---------- Project Track Filter ---------- */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const caseCards = Array.from(document.querySelectorAll(".case-card[data-tracks]"));
  const filterStatus = document.getElementById("filter-status");

  if (filterButtons.length && caseCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

        let visibleCount = 0;
        caseCards.forEach((card) => {
          const tracks = (card.dataset.tracks || "").split(/\s+/);
          const show = filter === "all" || tracks.includes(filter);
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        if (filterStatus) {
          filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}.`;
        }
      });
    });
  }

  /* ---------- Copy Email Button ---------- */
  const copyBtn = document.getElementById("copy-email");
  const copyStatus = document.getElementById("copy-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      try {
        await navigator.clipboard.writeText(email);
        if (copyStatus) copyStatus.textContent = "Copied to clipboard";
        setTimeout(() => {
          if (copyStatus) copyStatus.textContent = "";
        }, 2500);
      } catch {
        if (copyStatus) copyStatus.textContent = email;
      }
    });
  }

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

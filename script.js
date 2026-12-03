/**
 * ============================================================================
 * ARTEMISYUS PORTFOLIO // Interactive Engine & UI Controller
 * ============================================================================
 */

(() => {
  "use strict";

  const state = {
    lang: localStorage.getItem("portfolio_lang") || "tr",
    filter: "all",
    activeProjectId: null,
    typedTimer: null,
  };

  const els = {
    scrollProgress: document.getElementById("scrollProgress"),
    navbar: document.getElementById("navbar"),
    navLinks: document.getElementById("navLinks"),
    menuToggle: document.getElementById("menuToggle"),
    langToggle: document.getElementById("langToggle"),
    typedRole: document.getElementById("typedRole"),
    projectsGrid: document.getElementById("projectsGrid"),
    filterBar: document.getElementById("filterBar"),
    infoGrid: document.getElementById("infoGrid"),
    modal: document.getElementById("projectModal"),
    modalClose: document.getElementById("modalClose"),
    modalImage: document.getElementById("modalImage"),
    modalCategory: document.getElementById("modalCategory"),
    modalStatus: document.getElementById("modalStatus"),
    modalMeta: document.getElementById("modalMeta"),
    modalTitle: document.getElementById("modalTitle"),
    modalDesc: document.getElementById("modalDesc"),
    modalHighlights: document.getElementById("modalHighlights"),
    modalTech: document.getElementById("modalTech"),
    modalActions: document.getElementById("modalActions"),
    cursorSpotlight: document.getElementById("cursorSpotlight"),
    canvas: document.getElementById("bgCanvas"),
  };

  /* --------------------------------------------------------------------------
     Helper: Nested Translation Lookup
  -------------------------------------------------------------------------- */
  function t(key) {
    return key
      .split(".")
      .reduce(
        (acc, part) => (acc && acc[part] !== undefined ? acc[part] : key),
        PORTFOLIO_DATA.i18n[state.lang]
      );
  }

  /* --------------------------------------------------------------------------
     Language Switching (TR / EN)
  -------------------------------------------------------------------------- */
  function applyTranslations() {
    document.documentElement.lang = state.lang;
    els.langToggle.setAttribute("data-active", state.lang);
    els.langToggle.querySelectorAll(".lang-option").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.lang === state.lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });

    renderProjects();
    renderHighlights();
    startTypingEffect();

    if (state.activeProjectId && els.modal.classList.contains("open")) {
      openProjectModal(state.activeProjectId);
    }
  }

  els.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "tr" ? "en" : "tr";
    localStorage.setItem("portfolio_lang", state.lang);
    applyTranslations();
  });

  /* --------------------------------------------------------------------------
     Typing Role Subtitle Effect
  -------------------------------------------------------------------------- */
  function startTypingEffect() {
    clearTimeout(state.typedTimer);
    const roles = PORTFOLIO_DATA.roles[state.lang];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        els.typedRole.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          state.typedTimer = setTimeout(tick, 1900);
          return;
        }
        state.typedTimer = setTimeout(tick, 48);
      } else {
        charIdx--;
        els.typedRole.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          state.typedTimer = setTimeout(tick, 360);
          return;
        }
        state.typedTimer = setTimeout(tick, 26);
      }
    }

    tick();
  }

  /* --------------------------------------------------------------------------
     Render Projects Grid + Filtering
  -------------------------------------------------------------------------- */
  function renderProjects() {
    const items = PORTFOLIO_DATA.projects.filter(
      (p) => state.filter === "all" || p.category === state.filter
    );

    els.projectsGrid.innerHTML = items
      .map((project, idx) => {
        const loc = project[state.lang];
        return `
          <article class="project-card glass-card tilt-card reveal visible" data-id="${project.id}" tabindex="0" role="button" style="--reveal-delay: ${idx * 70}ms;">
            <div class="project-media">
              <img src="${project.image}" alt="${loc.title}" loading="lazy" />
              <div class="project-badges">
                <span class="badge badge-cyan">${loc.categoryLabel}</span>
                <span class="badge badge-status">${loc.status}</span>
              </div>
            </div>
            <div class="project-body">
              <div class="project-meta-row mono">
                <span>${project.platforms}</span>
                <span class="lang-chip">${project.languages}</span>
              </div>
              <h3 class="project-title">${loc.title}</h3>
              <p class="project-desc">${loc.shortDesc}</p>
              <div class="tech-tags">
                ${project.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join("")}
              </div>
              <div class="project-footer">
                <span>${t("projects.inspect")}</span>
                <span class="arrow">→</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    bindInteractiveCards();
  }

  els.filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    els.filterBar.querySelectorAll(".filter-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderProjects();
  });

  /* --------------------------------------------------------------------------
     Project Detail Modal
  -------------------------------------------------------------------------- */
  function openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    if (!project) return;
    state.activeProjectId = projectId;
    const loc = project[state.lang];

    els.modalImage.src = project.image;
    els.modalImage.alt = loc.title;
    els.modalCategory.textContent = loc.categoryLabel;
    els.modalStatus.textContent = loc.status;
    els.modalMeta.textContent = `${project.platforms}  •  ${project.languages}`;
    els.modalTitle.textContent = loc.title;
    els.modalDesc.textContent = loc.fullDesc;

    els.modalHighlights.innerHTML = loc.highlights.map((h) => `<li>${h}</li>`).join("");
    els.modalTech.innerHTML = project.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join("");

    els.modalActions.innerHTML = `
      <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-glow">${t("projects.openItch")}</a>
    `;

    els.modal.classList.add("open");
    els.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    els.modal.classList.remove("open");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  els.modalClose.addEventListener("click", closeModal);
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && els.modal.classList.contains("open")) closeModal();
  });

  /* --------------------------------------------------------------------------
     Render Highlights (Language Support, Platforms & Engines)
  -------------------------------------------------------------------------- */
  function renderHighlights() {
    els.infoGrid.innerHTML = PORTFOLIO_DATA.highlights
      .map((card, idx) => {
        const loc = card[state.lang];
        return `
          <div class="info-card glass-card reveal visible" data-accent="${card.accent}" style="--reveal-delay: ${idx * 80}ms;">
            <div class="skill-icon">${card.icon}</div>
            <h3>${loc.title}</h3>
            <p class="info-desc">${loc.desc}</p>
            <div class="tech-tags">
              ${loc.pills.map((p) => `<span class="tech-tag">${p}</span>`).join("")}
            </div>
          </div>
        `;
      })
      .join("");

    bindInteractiveCards();
  }

  /* --------------------------------------------------------------------------
     Navbar Scroll, Mobile Drawer & Scroll Progress
  -------------------------------------------------------------------------- */
  els.menuToggle.addEventListener("click", () => {
    const isOpen = els.navLinks.classList.toggle("open");
    els.menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  els.navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      els.navLinks.classList.remove("open");
      els.menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      els.navbar.classList.toggle("scrolled", scrollY > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      els.scrollProgress.style.width = `${progress}%`;
    },
    { passive: true }
  );

  /* --------------------------------------------------------------------------
     Scroll Reveal
  -------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* --------------------------------------------------------------------------
     Cursor Spotlight, Glass Card Glow & 3D Tilt Effect
  -------------------------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        els.cursorSpotlight.style.opacity = "1";
        els.cursorSpotlight.style.left = `${e.clientX}px`;
        els.cursorSpotlight.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );
  }

  function bindInteractiveCards() {
    document.querySelectorAll(".glass-card").forEach((card) => {
      if (card.dataset.bound) return;
      card.dataset.bound = "true";

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);

        if (!prefersReducedMotion && card.classList.contains("tilt-card")) {
          const rotateY = ((x / rect.width) - 0.5) * 7;
          const rotateX = ((y / rect.height) - 0.5) * -7;
          card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        }
      });

      card.addEventListener("pointerleave", () => {
        if (card.classList.contains("tilt-card")) {
          card.style.transform = "";
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Interactive Neon Particle Constellation Canvas
  -------------------------------------------------------------------------- */
  function initParticleCanvas() {
    if (prefersReducedMotion || !els.canvas) return;
    const ctx = els.canvas.getContext("2d");
    let width = (els.canvas.width = window.innerWidth);
    let height = (els.canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("pointerleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    window.addEventListener("resize", () => {
      width = els.canvas.width = window.innerWidth;
      height = els.canvas.height = window.innerHeight;
    });

    const count = Math.min(65, Math.floor((width * height) / 22000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8,
      color: Math.random() > 0.45 ? "0, 240, 255" : "139, 92, 246",
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.65)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 170) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - mdist / 170) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(draw);
    }

    draw();
  }

  /* --------------------------------------------------------------------------
     Initialize App
  -------------------------------------------------------------------------- */
  applyTranslations();
  bindInteractiveCards();
  initParticleCanvas();
})();

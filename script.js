(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const saved = localStorage.getItem("abindie_lang");
  const state = {
    lang: saved || ((navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en"),
    filter: "all",
    game: null,
    shot: 0,
  };

  const ui = (key) => SITE.ui[state.lang][key] ?? key;
  const byId = (id) => SITE.games.find((g) => g.id === id);
  const images = (g) => [g.cover, ...g.shots];

  const ICON_EXT = '<span class="arr" aria-hidden="true">↗</span>';
  const ICON_ARR = '<span class="arr" aria-hidden="true">→</span>';

  function storeButtons(g, cls = "") {
    let html = "";
    if (g.playUrl) {
      html += `<a class="btn btn-light ${cls}" href="${esc(g.playUrl)}" target="_blank" rel="noopener">${ui("googlePlay")} ${ICON_EXT}</a>`;
    }
    html += `<a class="btn ${g.playUrl ? "btn-line" : "btn-light"} ${cls}" href="${esc(g.url)}" target="_blank" rel="noopener">${ui("getOnItch")} ${ICON_EXT}</a>`;
    return html;
  }

  /* ---------------------------------------------------------------- Hero */
  function renderHero() {
    const g = byId(SITE.featured) || SITE.games[0];
    const L = g[state.lang];
    $("#heroBg").src = g.cover;
    $("#heroImg").src = g.cover;
    $("#heroImg").alt = g.title;
    $("#heroStatus").textContent = L.status;
    $("#heroTitle").textContent = g.title;
    $("#heroLead").textContent = L.tagline;

    const specs = Object.fromEntries(L.specs);
    const meta = [L.kicker, specs.Platform, specs.Dil || specs.Language].filter(Boolean);
    $("#heroMeta").innerHTML = meta.map((m) => `<span>${esc(m)}</span>`).join("");

    $("#heroActions").innerHTML =
      storeButtons(g) +
      `<button class="btn btn-line" type="button" data-open="${g.id}">${ui("viewGame")} ${ICON_ARR}</button>`;
    $("#heroArt").dataset.open = g.id;
    $("#heroArt").style.aspectRatio = g.coverRatio || "";
    $("#heroArt").setAttribute("aria-label", `${g.title} — ${ui("details")}`);

    const news = SITE.news && byId(SITE.news);
    const bar = $("#newsbar");
    if (news && news.id !== g.id) {
      bar.hidden = false;
      bar.dataset.open = news.id;
      $("#newsTitle").textContent = news.title;
    } else {
      bar.hidden = true;
    }
  }

  /* ---------------------------------------------------------------- Games */
  function renderGames() {
    const list = SITE.games.filter((g) => state.filter === "all" || g.type === state.filter);
    $("#gameCount").textContent = String(list.length).padStart(2, "0");

    $("#gameList").innerHTML = list
      .map((g) => {
        const L = g[state.lang];
        const n = String(SITE.games.indexOf(g) + 1).padStart(2, "0");
        return `
        <article class="game reveal">
          <div class="game-index">${n}</div>
          <button class="game-media" type="button" data-open="${g.id}"${g.coverRatio ? ` style="aspect-ratio:${esc(g.coverRatio)}"` : ""} aria-label="${esc(g.title)} — ${ui("details")}">
            <img src="${esc(g.cover)}" alt="${esc(g.title)}" loading="lazy" decoding="async" />
          </button>
          <div class="game-body">
            <div class="game-top">
              <span class="status status--${g.statusType}">${esc(L.status)}</span>
              <span class="game-kicker">${esc(L.kicker)}</span>
            </div>
            <h3 class="game-title" lang="en"><button type="button" data-open="${g.id}">${esc(g.title)}</button></h3>
            <p class="game-desc">${esc(L.tagline)}</p>
            <dl class="specs">
              ${L.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
            </dl>
            <div class="game-actions">
              <button class="btn btn-line" type="button" data-open="${g.id}">${ui("details")} ${ICON_ARR}</button>
              ${storeButtons(g)}
            </div>
          </div>
        </article>`;
      })
      .join("");

    observeReveals();
  }

  $("#tabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (!tab) return;
    state.filter = tab.dataset.filter;
    $$(".tab").forEach((t) => t.classList.toggle("is-active", t === tab));
    renderGames();
  });

  /* ---------------------------------------------------------------- Detail sheet */
  const sheet = $("#sheet");

  function showShot(i) {
    const imgs = images(state.game);
    state.shot = (i + imgs.length) % imgs.length;
    const img = $("#galleryImg");
    const nextSrc = imgs[state.shot];
    if (img.getAttribute("src") !== nextSrc) {
      img.classList.add("is-loading");
      img.onload = () => img.classList.remove("is-loading");
      img.onerror = () => img.classList.remove("is-loading");
      img.src = nextSrc;
      if (img.complete && img.naturalWidth) img.classList.remove("is-loading");
    } else {
      img.classList.remove("is-loading");
    }
    img.alt = `${state.game.title} — ${state.shot + 1}`;
    $("#galleryCount").textContent = `${state.shot + 1} / ${imgs.length}`;
    $$(".thumb").forEach((t, idx) => t.classList.toggle("is-active", idx === state.shot));
    const active = $(".thumb.is-active");
    if (active) active.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }

  function fillSheet() {
    const g = state.game;
    const L = g[state.lang];
    $("#sheetKicker").textContent = L.kicker;
    $("#sheetTitle").textContent = g.title;
    $("#sheetStatus").textContent = L.status;
    $("#sheetDesc").innerHTML = L.desc.map((p) => `<p>${esc(p)}</p>`).join("");
    $("#sheetHighlightsWrap").hidden = !L.highlights.length;
    $("#sheetHighlights").innerHTML = L.highlights.map((h) => `<li>${esc(h)}</li>`).join("");
    $("#sheetSpecs").innerHTML = L.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#sheetActions").innerHTML = storeButtons(g);
    $("#sheetClose").setAttribute("aria-label", ui("close"));
    $("#galleryPrev").setAttribute("aria-label", ui("prev"));
    $("#galleryNext").setAttribute("aria-label", ui("next"));
  }

  function openGame(id) {
    const g = byId(id);
    if (!g) return;
    state.game = g;
    fillSheet();
    $("#thumbs").innerHTML = images(g)
      .map((src, i) => `<button class="thumb" type="button" data-shot="${i}" aria-label="${i + 1}"><img src="${esc(src)}" alt="" loading="lazy" /></button>`)
      .join("");
    showShot(0);
    sheet.showModal();
    sheet.focus({ preventScroll: true });
    sheet.scrollTop = 0;
    document.body.style.overflow = "hidden";
    history.replaceState(null, "", `#${g.id}`);
  }

  function closeGame() {
    if (sheet.open) sheet.close();
  }

  sheet.addEventListener("close", () => {
    document.body.style.overflow = "";
    state.game = null;
    history.replaceState(null, "", location.pathname + location.search);
  });

  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) closeGame();
  });

  $("#sheetClose").addEventListener("click", closeGame);
  $("#galleryPrev").addEventListener("click", () => showShot(state.shot - 1));
  $("#galleryNext").addEventListener("click", () => showShot(state.shot + 1));
  $("#thumbs").addEventListener("click", (e) => {
    const t = e.target.closest(".thumb");
    if (t) showShot(Number(t.dataset.shot));
  });

  sheet.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") showShot(state.shot + 1);
    if (e.key === "ArrowLeft") showShot(state.shot - 1);
  });

  // swipe on gallery
  let touchX = null;
  $(".gallery-stage").addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  $(".gallery-stage").addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showShot(state.shot + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open]");
    if (trigger) {
      e.preventDefault();
      openGame(trigger.dataset.open);
    }
  });

  /* ---------------------------------------------------------------- Language */
  function applyLang() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((el) => (el.textContent = ui(el.dataset.i18n)));
    $$("#langToggle [data-lang]").forEach((el) => el.classList.toggle("is-active", el.dataset.lang === state.lang));
    renderHero();
    renderGames();
    if (state.game) fillSheet();
  }

  $("#langToggle").addEventListener("click", () => {
    state.lang = state.lang === "tr" ? "en" : "tr";
    localStorage.setItem("abindie_lang", state.lang);
    applyLang();
  });

  /* ---------------------------------------------------------------- Header & menu */
  const header = $("#siteHeader");
  const menuBtn = $("#menuBtn");
  const nav = $("#nav");

  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------------------------------------------------------------- Reveal */
  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add("is-in");
                io.unobserve(en.target);
              }
            }),
          { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        )
      : null;

  function observeReveals() {
    $$(".reveal:not(.is-in)").forEach((el) => (io ? io.observe(el) : el.classList.add("is-in")));
  }

  /* ---------------------------------------------------------------- Init */
  $("#year").textContent = new Date().getFullYear();
  applyLang();
  observeReveals();

  const hashGame = location.hash.slice(1);
  if (byId(hashGame)) openGame(hashGame);
})();

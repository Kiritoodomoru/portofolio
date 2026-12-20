/**
 * Portfolio Application Logic
 * Renders all sections from window.PORTFOLIO_DATA + window.PORTFOLIO_I18N
 * and handles EN / 繁體中文 (Taiwan) switching, filtering, lightbox viewing,
 * video screening room, mobile menu, scroll reveals, and reduced-motion-safe parallax.
 */

(function () {
  "use strict";

  const rawData = window.PORTFOLIO_DATA;
  if (!rawData) return;

  const i18n = window.PORTFOLIO_I18N || {};
  const LANG_STORAGE_KEY = "portfolio_lang";

  function readSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "zh-TW") return saved;
    } catch (_) {
      // Ignore storage errors in private browsing
    }
    return "en";
  }

  let currentLang = readSavedLang();

  function getUi() {
    const fallback = {
      htmlLang: "en",
      nav: {
        home: "Home",
        work: "Work",
        about: "About",
        film: "Film",
        contact: "Contact",
        menu: "Menu",
        close: "Close",
      },
      preloader: {
        loading: "Loading visual archive",
        downloading: "Downloading assets",
        ready: "Ready",
      },
      hero: { scroll: "Scroll" },
      design: {
        viewProject: "View Project",
        workSingular: "Work",
        workPlural: "Works",
      },
      shotWith: "Shot With",
      modal: {
        close: "Close ✕",
        closePlain: "Close",
        prev: "← Previous",
        next: "Next →",
        filmScreening: "Film Screening",
      },
      footer: { backToTop: "Back to top ↑" },
    };
    if (i18n.ui && i18n.ui[currentLang]) return i18n.ui[currentLang];
    if (i18n.ui && i18n.ui.en) return i18n.ui.en;
    return fallback;
  }

  function getLocalizedData() {
    const loc = currentLang !== "en" ? i18n[currentLang] : null;
    if (!loc) return rawData;

    const mergeById = (items, overrides) =>
      (items || []).map((item) =>
        overrides && overrides[item.id] ? Object.assign({}, item, overrides[item.id]) : item
      );

    return {
      site: Object.assign({}, rawData.site, loc.site || {}),
      hero: Object.assign({}, rawData.hero, loc.hero || {}),
      graphicDesign: Object.assign({}, rawData.graphicDesign, loc.graphicDesign || {}, {
        projects: mergeById(
          rawData.graphicDesign.projects,
          loc.graphicDesign && loc.graphicDesign.projects
        ),
      }),
      cocards: rawData.cocards
        ? Object.assign({}, rawData.cocards, loc.cocards || {}, {
            projects: mergeById(
              rawData.cocards.projects,
              loc.cocards && loc.cocards.projects
            ),
          })
        : null,
      logos: rawData.logos
        ? Object.assign({}, rawData.logos, loc.logos || {}, {
            projects: mergeById(
              rawData.logos.projects,
              loc.logos && loc.logos.projects
            ),
          })
        : null,
      bannersFlyers: rawData.bannersFlyers
        ? Object.assign({}, rawData.bannersFlyers, loc.bannersFlyers || {})
        : null,
      eventIdentity: rawData.eventIdentity
        ? Object.assign({}, rawData.eventIdentity, loc.eventIdentity || {}, {
            plates: (rawData.eventIdentity.plates || []).map((plate, idx) =>
              loc.eventIdentity &&
              Array.isArray(loc.eventIdentity.plates) &&
              loc.eventIdentity.plates[idx]
                ? Object.assign({}, plate, loc.eventIdentity.plates[idx])
                : plate
            ),
          })
        : null,
      photography: rawData.photography
        ? Object.assign({}, rawData.photography, loc.photography || {})
        : null,
      eventPhotography: rawData.eventPhotography
        ? Object.assign({}, rawData.eventPhotography, loc.eventPhotography || {})
        : null,
      film: Object.assign({}, rawData.film, loc.film || {}, {
        projects: mergeById(rawData.film.projects, loc.film && loc.film.projects),
      }),
      contact: Object.assign({}, rawData.contact, loc.contact || {}),
    };
  }

  let data = getLocalizedData();

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // State
  let activeCategory = "All";
  let currentProjectIndex = -1;
  let coverflowProgress = 0;
  let mobileActiveIndex = 0;
  let cocardUnitProgress = 0;
  let mobileCocardIndex = 0;
  let mobileCocardFlipped = false;
  let logoProgress = 0;
  let mobileLogoIndex = 0;
  let activeFilm = null;
  let previewTimer = null;
  let previewProgress = 0;
  let lastFocusedElement = null;

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function lookupPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  function applyUiTranslations() {
    const ui = getUi();
    document.documentElement.lang = ui.htmlLang || "en";

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const val = lookupPath(ui, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    $$(".lang-btn[data-lang]").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.site && data.site.description) {
      metaDesc.setAttribute("content", data.site.description);
    }
  }

  /* ------------------------------------------------------------------------
     Render Sections from PORTFOLIO_DATA
     ------------------------------------------------------------------------ */

  function renderSiteMeta() {
    document.title = data.site.title;
    const brandEls = $$("[data-brand-name]");
    brandEls.forEach((el) => {
      el.textContent = data.site.name;
    });

    const footerMeta = $("#footer-copyright");
    if (footerMeta) {
      footerMeta.textContent = `© ${data.site.copyrightYear} ${data.site.name}`;
    }

    const mobileLoc = $("#mobile-menu-location");
    if (mobileLoc) {
      mobileLoc.textContent = `${data.site.name} · ${data.site.location}`;
    }
  }

  function renderHero() {
    const heroImg = $("#hero-img");
    if (heroImg) {
      heroImg.src = data.hero.image;
      heroImg.alt = data.hero.imageAlt;
    }

    const greeting = $("#hero-greeting");
    if (greeting) {
      greeting.textContent = data.hero.greeting;
      greeting.setAttribute("aria-label", data.hero.greetingAriaLabel);
    }

    const intro = $("#hero-intro");
    if (intro) intro.textContent = data.hero.intro;

    const disciplines = $("#hero-disciplines");
    if (disciplines) {
      disciplines.innerHTML = data.hero.disciplines
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
    }

    const credit = $("#hero-plate-credit");
    if (credit) credit.textContent = data.hero.plateCaption;
  }

  function getFilteredProjects() {
    if (activeCategory === "All") {
      return data.graphicDesign.projects;
    }
    return data.graphicDesign.projects.filter(
      (p) => p.category === activeCategory
    );
  }

  function renderDesignFilters() {
    const container = $("#design-filters");
    if (!container) return;

    container.innerHTML = data.graphicDesign.categories
      .map((cat) => {
        const isActive = cat === activeCategory;
        return `<button type="button" class="filter-btn${
          isActive ? " is-active" : ""
        }" data-category="${escapeHtml(cat)}" aria-pressed="${isActive}">${escapeHtml(
          cat
        )}</button>`;
      })
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category") || "All";
        renderDesignFilters();
        renderDesignGallery();
      });
    });
  }

  function isMobileCoverflow() {
    return window.innerWidth <= 960;
  }

  function updateDesignSectionHeight(count) {
    const section = $("#work");
    if (!section) return;
    if (isMobileCoverflow()) {
      section.style.minHeight = "";
      return;
    }
    const steps = Math.max(count - 1, 0);
    // ~68vh of smooth vertical scroll travel per transition
    section.style.minHeight = `${100 + steps * 68}vh`;
  }

  function updateCoverflowTransforms(activePos) {
    const gallery = $("#design-gallery");
    const counterEl = $("#coverflow-counter");
    if (!gallery) return;

    const items = Array.from(gallery.querySelectorAll(".coverflow-item"));
    const count = items.length;
    if (count === 0) return;

    const clamped = Math.min(Math.max(activePos, 0), Math.max(count - 1, 0));
    coverflowProgress = clamped;
    const focusedIdx = Math.round(clamped);

    if (counterEl) {
      const cur = String(focusedIdx + 1).padStart(2, "0");
      const tot = String(count).padStart(2, "0");
      counterEl.textContent = `${cur} / ${tot}`;
    }

    const mobile = isMobileCoverflow();
    const spacingX = mobile ? Math.min(window.innerWidth * 0.58, 270) : Math.min(window.innerWidth * 0.31, 460);
    const reduced = prefersReducedMotion.matches;

    items.forEach((el, idx) => {
      const delta = idx - clamped;
      const absDelta = Math.abs(delta);
      const isFocused = idx === focusedIdx && absDelta < 0.48;

      const scale = Math.max(0.58, 1.08 - absDelta * 0.24);
      const translateX = delta * spacingX - (delta < 0 ? Math.min(absDelta * 26, 70) : 0);
      const translateZ = -absDelta * (mobile ? 130 : 210);
      const rotateY = reduced ? 0 : Math.max(-44, Math.min(44, -delta * 28));
      const translateY = -50;

      let opacity;
      if (absDelta < 0.35) {
        opacity = 1;
      } else if (delta < 0) {
        opacity = Math.max(0.18, 0.68 - absDelta * 0.22);
      } else {
        opacity = Math.max(0.16, 0.72 - absDelta * 0.24);
      }
      if (absDelta > 2.8) opacity = 0;

      el.style.transform = `translate3d(calc(-50% + ${translateX.toFixed(1)}px), ${translateY}%, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(50 - absDelta * 10));
      el.classList.toggle("is-focused", isFocused);
    });

    const captionStack = $("#design-caption-stack");
    if (captionStack) {
      const slides = Array.from(captionStack.querySelectorAll(".design-caption-slide"));
      slides.forEach((slide, idx) => {
        const delta = idx - clamped;
        const absDelta = Math.abs(delta);
        const slideOpacity = Math.max(0, 1 - absDelta * 1.55);
        const isActive = idx === focusedIdx && absDelta < 0.48;

        slide.style.opacity = slideOpacity.toFixed(3);
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", isActive ? "false" : "true");
      });
    }
  }

  function scrollToCoverflowIndex(targetIndex) {
    const projects = getFilteredProjects();
    const count = projects.length;
    if (count === 0) return;
    const clamped = Math.min(Math.max(targetIndex, 0), count - 1);

    if (isMobileCoverflow() || count === 1) {
      mobileActiveIndex = clamped;
      updateCoverflowTransforms(clamped);
      return;
    }

    const section = $("#work");
    if (!section) return;
    const sectionTop = section.offsetTop;
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const targetScrollY = sectionTop + (clamped / (count - 1)) * scrollable;

    window.scrollTo({
      top: targetScrollY,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  }

  function syncCoverflowWithScroll() {
    const projects = getFilteredProjects();
    const count = projects.length;
    if (count <= 1) {
      updateCoverflowTransforms(0);
      return;
    }
    if (isMobileCoverflow()) {
      updateCoverflowTransforms(mobileActiveIndex);
      return;
    }

    const section = $("#work");
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    updateCoverflowTransforms(progress * (count - 1));
  }

  function renderDesignGallery(preserveIndex) {
    const gallery = $("#design-gallery");
    const countEl = $("#design-count");
    if (!gallery) return;

    const ui = getUi();
    const projects = getFilteredProjects();
    if (!preserveIndex) mobileActiveIndex = 0;
    else mobileActiveIndex = Math.min(mobileActiveIndex, Math.max(projects.length - 1, 0));
    updateDesignSectionHeight(projects.length);

    if (countEl) {
      const padded = String(projects.length).padStart(2, "0");
      countEl.textContent = `${padded} ${
        projects.length === 1 ? ui.design.workSingular : ui.design.workPlural
      }`;
    }

    gallery.innerHTML = projects
      .map(
        (project, idx) => `
          <figure class="coverflow-item" data-index="${idx}">
            <button
              type="button"
              class="design-trigger"
              data-project-id="${escapeHtml(project.id)}"
              data-index="${idx}"
              aria-label="${escapeHtml(project.title)}"
            >
              <div class="design-frame">
                <img
                  src="${escapeHtml(project.image)}"
                  alt="${escapeHtml(project.alt)}"
                  width="${project.width}"
                  height="${project.height}"
                  loading="eager"
                  decoding="async"
                />
                <div class="design-hover-bar" aria-hidden="true">
                  <span>${escapeHtml(ui.design.viewProject)}</span>
                  <span>→</span>
                </div>
              </div>
            </button>
          </figure>
        `
      )
      .join("");

    const captionStack = $("#design-caption-stack");
    if (captionStack) {
      captionStack.innerHTML = projects
        .map(
          (project, idx) => `
            <article class="design-caption-slide" data-index="${idx}" aria-hidden="${idx !== 0}">
              <h3 class="design-slide-title">${escapeHtml(project.title)}</h3>
              <p class="design-slide-desc">${escapeHtml(project.summary)}</p>
            </article>
          `
        )
        .join("");
    }

    gallery.querySelectorAll(".design-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-index"));
        const id = btn.getAttribute("data-project-id");
        if (Math.abs(idx - coverflowProgress) < 0.35) {
          openProjectModal(id);
        } else {
          scrollToCoverflowIndex(idx);
        }
      });
    });

    syncCoverflowWithScroll();
  }

  function renderDesignSection(preserveIndex) {
    const eyebrow = $("#design-eyebrow");
    const heading = $("#design-heading");
    const intro = $("#design-intro");
    const subnote = $("#design-subnote");

    if (eyebrow) eyebrow.textContent = data.graphicDesign.indexLabel;
    if (heading) heading.textContent = data.graphicDesign.heading;
    if (intro) intro.textContent = data.graphicDesign.intro;
    if (subnote) subnote.textContent = data.graphicDesign.scopeNote;

    renderDesignFilters();
    renderDesignGallery(preserveIndex);
  }

  /* ------------------------------------------------------------------------
     SECTION 02B — Co-Card Mirrored 3D Front & Back Rotation Showcase
     ------------------------------------------------------------------------ */

  const COCARD_FLIP_SPAN = 1.0;
  const COCARD_SWAP_SPAN = 0.85;
  const COCARD_STRIDE = COCARD_FLIP_SPAN + COCARD_SWAP_SPAN;

  function getCocardTotalUnits(count) {
    if (count <= 0) return 0;
    return count * COCARD_FLIP_SPAN + Math.max(count - 1, 0) * COCARD_SWAP_SPAN;
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
    return t * t * (3 - 2 * t);
  }

  function updateCocardSectionHeight(count) {
    const section = $("#cocards");
    if (!section) return;
    if (isMobileCoverflow()) {
      section.style.minHeight = "";
      return;
    }
    const totalUnits = getCocardTotalUnits(count);
    section.style.minHeight = `${100 + Math.round(totalUnits * 85)}vh`;
  }

  function updateCocardTransforms(unitPos) {
    const gallery = $("#cocard-gallery");
    if (!gallery || !data.cocards) return;

    const items = Array.from(gallery.querySelectorAll(".cocard-item"));
    const count = items.length;
    if (count === 0) return;

    const totalUnits = getCocardTotalUnits(count);
    const u = Math.min(Math.max(unitPos, 0), totalUnits);
    cocardUnitProgress = u;

    let cardProgress = count - 1;
    for (let i = 0; i < count; i++) {
      const start = i * COCARD_STRIDE;
      const flipEnd = start + COCARD_FLIP_SPAN;
      const nextStart = (i + 1) * COCARD_STRIDE;
      if (u <= flipEnd || i === count - 1) {
        cardProgress = i;
        break;
      }
      if (u < nextStart) {
        cardProgress = i + (u - flipEnd) / COCARD_SWAP_SPAN;
        break;
      }
    }

    const focusedIdx = Math.round(cardProgress);
    const mobile = isMobileCoverflow();
    const spacingX = mobile
      ? Math.min(window.innerWidth * 0.62, 260)
      : Math.min(window.innerWidth * 0.30, 440);
    const reduced = prefersReducedMotion.matches;

    items.forEach((el, idx) => {
      const delta = idx - cardProgress;
      const absDelta = Math.abs(delta);
      const isFocused = idx === focusedIdx && absDelta < 0.48;

      const scale = Math.max(0.62, 1.04 - absDelta * 0.24);
      const translateX = -delta * spacingX + (delta < 0 ? Math.min(absDelta * 24, 65) : 0);
      const translateZ = -absDelta * (mobile ? 130 : 210);
      const stageTiltY = reduced ? 0 : Math.max(-34, Math.min(34, delta * 24));

      let opacity;
      if (absDelta < 0.35) {
        opacity = 1;
      } else if (delta < 0) {
        opacity = Math.max(0.18, 0.66 - absDelta * 0.22);
      } else {
        opacity = Math.max(0.16, 0.70 - absDelta * 0.24);
      }
      if (absDelta > 2.6) opacity = 0;

      el.style.transform = `translate3d(calc(-50% + ${translateX.toFixed(1)}px), -50%, ${translateZ.toFixed(1)}px) rotateY(${stageTiltY.toFixed(1)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(50 - absDelta * 10));
      el.classList.toggle("is-focused", isFocused);

      const flipper = el.querySelector(".cocard-flipper");
      if (flipper) {
        let flipDeg = 0;
        if (mobile) {
          flipDeg = idx === mobileCocardIndex && mobileCocardFlipped ? 180 : 0;
        } else {
          const cardStart = idx * COCARD_STRIDE;
          const cardEnd = cardStart + COCARD_FLIP_SPAN;
          if (u <= cardStart) {
            flipDeg = 0;
          } else if (u >= cardEnd) {
            flipDeg = 180;
          } else {
            const rawT = (u - cardStart) / COCARD_FLIP_SPAN;
            const eased = smoothstep(0.12, 0.88, rawT);
            flipDeg = eased * 180;
          }
        }
        flipper.style.transform = `rotateY(${flipDeg.toFixed(2)}deg)`;
      }
    });

    const captionStack = $("#cocard-caption-stack");
    if (captionStack) {
      const slides = Array.from(captionStack.querySelectorAll(".cocard-caption-slide"));
      slides.forEach((slide, idx) => {
        const delta = idx - cardProgress;
        const absDelta = Math.abs(delta);
        const slideOpacity = Math.max(0, 1 - absDelta * 1.55);
        const isActive = idx === focusedIdx && absDelta < 0.48;

        slide.style.opacity = slideOpacity.toFixed(3);
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", isActive ? "false" : "true");
      });
    }
  }

  function scrollToCocardUnit(targetUnit) {
    if (!data.cocards) return;
    const count = data.cocards.projects.length;
    if (count === 0) return;
    const totalUnits = getCocardTotalUnits(count);
    const clamped = Math.min(Math.max(targetUnit, 0), totalUnits);

    if (isMobileCoverflow()) {
      updateCocardTransforms(clamped);
      return;
    }

    const section = $("#cocards");
    if (!section || totalUnits === 0) return;
    const sectionTop = section.offsetTop;
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const targetScrollY = sectionTop + (clamped / totalUnits) * scrollable;

    window.scrollTo({
      top: targetScrollY,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  }

  function syncCocardWithScroll() {
    if (!data.cocards) return;
    const count = data.cocards.projects.length;
    if (count === 0) return;

    if (isMobileCoverflow()) {
      const unit = mobileCocardIndex * COCARD_STRIDE + (mobileCocardFlipped ? COCARD_FLIP_SPAN : 0);
      updateCocardTransforms(unit);
      return;
    }

    const section = $("#cocards");
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    updateCocardTransforms(progress * getCocardTotalUnits(count));
  }

  function renderCocardSection(preserveIndex) {
    if (!data.cocards) return;
    const gallery = $("#cocard-gallery");
    const captionStack = $("#cocard-caption-stack");
    if (!gallery) return;

    const projects = data.cocards.projects;
    if (!preserveIndex) {
      mobileCocardIndex = 0;
      mobileCocardFlipped = false;
    }
    updateCocardSectionHeight(projects.length);

    gallery.innerHTML = projects
      .map(
        (card, idx) => `
          <figure class="cocard-item" data-index="${idx}">
            <button
              type="button"
              class="cocard-trigger"
              data-index="${idx}"
              aria-label="${escapeHtml(card.title.replace(/\n/g, " "))}"
            >
              <div class="cocard-flipper">
                <div class="cocard-face cocard-face--front">
                  <img
                    src="${escapeHtml(card.frontImage)}"
                    alt="${escapeHtml(card.frontAlt)}"
                    width="${card.width}"
                    height="${card.height}"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div class="cocard-face cocard-face--back">
                  <img
                    src="${escapeHtml(card.backImage)}"
                    alt="${escapeHtml(card.backAlt)}"
                    width="${card.width}"
                    height="${card.height}"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </button>
          </figure>
        `
      )
      .join("");

    if (captionStack) {
      captionStack.innerHTML = projects
        .map(
          (card, idx) => `
            <article class="cocard-caption-slide" data-index="${idx}" aria-hidden="${idx !== 0}">
              <h3 class="design-slide-title">${escapeHtml(card.title).replace(/\n/g, "<br />").replace(/Co-Card/g, '<span style="white-space:nowrap">Co-Card</span>')}</h3>
              <p class="design-slide-desc">${escapeHtml(card.summary)}</p>
            </article>
          `
        )
        .join("");
    }

    gallery.querySelectorAll(".cocard-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-index"));
        if (isMobileCoverflow()) {
          if (idx === mobileCocardIndex) {
            mobileCocardFlipped = !mobileCocardFlipped;
          } else {
            mobileCocardIndex = idx;
            mobileCocardFlipped = false;
          }
          syncCocardWithScroll();
          return;
        }
        const cardStart = idx * COCARD_STRIDE;
        const cardEnd = cardStart + COCARD_FLIP_SPAN;
        const mid = cardStart + COCARD_FLIP_SPAN * 0.5;
        if (cocardUnitProgress >= cardStart - 0.25 && cocardUnitProgress <= cardEnd + 0.25) {
          scrollToCocardUnit(cocardUnitProgress < mid ? cardEnd : cardStart);
        } else {
          scrollToCocardUnit(cardStart);
        }
      });
    });

    syncCocardWithScroll();
  }

  /* ------------------------------------------------------------------------
     SECTION 02C — Logo Making (3D Cover Flow + Semi-Transparent Real-Life BG)
     ------------------------------------------------------------------------ */

  function updateLogoSectionHeight(count) {
    const section = $("#logos");
    if (!section) return;
    if (isMobileCoverflow()) {
      section.style.minHeight = "";
      return;
    }
    const steps = Math.max(count - 1, 0);
    section.style.minHeight = `${100 + steps * 68}vh`;
  }

  function updateLogoTransforms(activePos) {
    const gallery = $("#logo-gallery");
    if (!gallery || !data.logos) return;

    const items = Array.from(gallery.querySelectorAll(".coverflow-item"));
    const count = items.length;
    if (count === 0) return;

    const clamped = Math.min(Math.max(activePos, 0), Math.max(count - 1, 0));
    logoProgress = clamped;
    const focusedIdx = Math.round(clamped);

    const mobile = isMobileCoverflow();
    const spacingX = mobile
      ? Math.min(window.innerWidth * 0.58, 270)
      : Math.min(window.innerWidth * 0.31, 460);
    const reduced = prefersReducedMotion.matches;

    items.forEach((el, idx) => {
      const delta = idx - clamped;
      const absDelta = Math.abs(delta);
      const isFocused = idx === focusedIdx && absDelta < 0.48;

      const scale = Math.max(0.50, 1.16 - absDelta * 0.36);
      const translateX = delta * spacingX - (delta < 0 ? Math.min(absDelta * 26, 70) : 0);
      const translateZ = -absDelta * (mobile ? 130 : 210);
      const rotateY = reduced ? 0 : Math.max(-44, Math.min(44, -delta * 28));

      const opacity = absDelta >= 2.0 ? 0 : Math.pow(Math.max(0, 1 - absDelta / 2.0), 2.6);

      el.style.transform = `translate3d(calc(-50% + ${translateX.toFixed(1)}px), -50%, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(50 - absDelta * 10));
      el.classList.toggle("is-focused", isFocused);
    });

    const bgStack = $("#logo-bg-stack");
    if (bgStack) {
      const layers = Array.from(bgStack.querySelectorAll(".logo-bg-layer"));
      layers.forEach((layer, idx) => {
        const absDelta = Math.abs(idx - clamped);
        const bgOpacity = Math.max(0, 1 - absDelta * 1.25) * 0.38;
        const bgScale = reduced ? 1 : 1.04 - Math.min(absDelta, 1) * 0.03;
        layer.style.opacity = bgOpacity.toFixed(3);
        layer.style.transform = `scale(${bgScale.toFixed(4)})`;
      });
    }

    const captionStack = $("#logo-caption-stack");
    if (captionStack) {
      const slides = Array.from(captionStack.querySelectorAll(".design-caption-slide"));
      slides.forEach((slide, idx) => {
        const absDelta = Math.abs(idx - clamped);
        const slideOpacity = Math.max(0, 1 - absDelta * 1.55);
        const isActive = idx === focusedIdx && absDelta < 0.48;

        slide.style.opacity = slideOpacity.toFixed(3);
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", isActive ? "false" : "true");
      });
    }
  }

  function scrollToLogoIndex(targetIndex) {
    if (!data.logos) return;
    const count = data.logos.projects.length;
    if (count === 0) return;
    const clamped = Math.min(Math.max(targetIndex, 0), count - 1);

    if (isMobileCoverflow() || count === 1) {
      mobileLogoIndex = clamped;
      updateLogoTransforms(clamped);
      return;
    }

    const section = $("#logos");
    if (!section) return;
    const sectionTop = section.offsetTop;
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const targetScrollY = sectionTop + (clamped / (count - 1)) * scrollable;

    window.scrollTo({
      top: targetScrollY,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  }

  function syncLogoWithScroll() {
    if (!data.logos) return;
    const count = data.logos.projects.length;
    if (count <= 1) {
      updateLogoTransforms(0);
      return;
    }
    if (isMobileCoverflow()) {
      updateLogoTransforms(mobileLogoIndex);
      return;
    }

    const section = $("#logos");
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    updateLogoTransforms(progress * (count - 1));
  }

  function renderLogoSection(preserveIndex) {
    if (!data.logos) return;
    const gallery = $("#logo-gallery");
    const bgStack = $("#logo-bg-stack");
    const captionStack = $("#logo-caption-stack");
    if (!gallery) return;

    const projects = data.logos.projects;
    if (!preserveIndex) mobileLogoIndex = 0;
    updateLogoSectionHeight(projects.length);

    if (bgStack) {
      bgStack.innerHTML = projects
        .map(
          (logo, idx) => `
            <div class="logo-bg-layer" data-index="${idx}">
              <img
                src="${escapeHtml(logo.bgImage)}"
                alt="${escapeHtml(logo.bgAlt)}"
                width="1344"
                height="756"
                loading="eager"
                decoding="async"
              />
            </div>
          `
        )
        .join("");
    }

    gallery.innerHTML = projects
      .map(
        (logo, idx) => `
          <figure class="coverflow-item logo-item" data-index="${idx}">
            <button
              type="button"
              class="design-trigger"
              data-index="${idx}"
              aria-label="${escapeHtml(logo.title)}"
            >
              <div class="logo-frame">
                <img
                  src="${escapeHtml(logo.image)}"
                  alt="${escapeHtml(logo.alt)}"
                  width="${logo.width}"
                  height="${logo.height}"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </button>
          </figure>
        `
      )
      .join("");

    if (captionStack) {
      captionStack.innerHTML = projects
        .map(
          (logo, idx) => `
            <article class="design-caption-slide" data-index="${idx}" aria-hidden="${idx !== 0}">
              <h3 class="design-slide-title">${escapeHtml(logo.title)}</h3>
              <p class="design-slide-desc">${escapeHtml(logo.summary)}</p>
            </article>
          `
        )
        .join("");
    }

    gallery.querySelectorAll(".design-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-index"));
        if (Math.abs(idx - logoProgress) >= 0.25) {
          scrollToLogoIndex(idx);
        }
      });
    });

    syncLogoWithScroll();
  }

  function syncLensCollageWithScroll() {
    const section = $("#about");
    const grid = $("#lens-grid");
    const viewport = $("#lens-viewport");
    if (!section || !grid || !viewport) return;

    const cols = Array.from(grid.querySelectorAll(".lens-col"));
    if (cols.length === 0) return;

    const reduced = prefersReducedMotion.matches;
    if (reduced) {
      cols.forEach((col) => {
        col.style.transform = "none";
      });
      return;
    }

    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    const viewH = viewport.clientHeight || window.innerHeight;

    cols.forEach((col, idx) => {
      const colH = col.scrollHeight;
      const maxShift = Math.max(colH - viewH, 160);
      let y;
      if (idx % 2 === 1) {
        y = -(1 - progress) * maxShift;
      } else {
        y = -progress * maxShift;
      }
      col.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
  }

  /* ------------------------------------------------------------------------
     SECTION 02D — Banners & Flyers Justified-Row Editorial Wall + Lightbox
     ------------------------------------------------------------------------ */

  function renderBannersFlyersSection() {
    if (!data.bannersFlyers) return;
    const bf = data.bannersFlyers;
    const heading = $("#banners-flyers-heading");
    const wall = $("#bf-loose-wall");

    if (heading) heading.textContent = bf.heading;

    const b = bf.banners || [];
    const f = bf.flyers || [];

    const curated = [];
    const maxLen = Math.max(b.length, f.length);
    for (let i = 0; i < maxLen; i++) {
      if (b[i]) curated.push(b[i]);
      if (f[i]) curated.push(f[i]);
    }

    let lastLayoutBucket = "";

    function layoutJustifiedRows() {
      if (!wall || curated.length === 0) return;
      const w = window.innerWidth;
      const wallWidth = wall.clientWidth || Math.min(w - 40, 1480);
      const targetH = w <= 680 ? 150 : w <= 1100 ? 185 : 225;
      const bucket = `${Math.round(wallWidth / 80)}-${targetH}`;
      if (bucket === lastLayoutBucket) return;
      lastLayoutBucket = bucket;

      const style = window.getComputedStyle(wall);
      const gap = parseFloat(style.rowGap) || 12;
      const n = curated.length;
      const aspects = curated.map((item) =>
        item.width && item.height ? item.width / item.height : 1.25
      );

      const dp = new Array(n + 1).fill(Infinity);
      const prev = new Array(n + 1).fill(0);
      dp[0] = 0;

      for (let i = 0; i < n; i++) {
        if (!Number.isFinite(dp[i])) continue;
        let aspectSum = 0;
        for (let j = i + 1; j <= n; j++) {
          aspectSum += aspects[j - 1];
          const count = j - i;
          const availW = Math.max(wallWidth - gap * (count - 1), 120);
          const rowH = availW / aspectSum;
          const logDiff = Math.log(Math.max(rowH, 1) / targetH);
          const cost = logDiff * logDiff;
          if (dp[i] + cost < dp[j]) {
            dp[j] = dp[i] + cost;
            prev[j] = i;
          }
          if (count > 1 && rowH < targetH * 0.48) break;
        }
      }

      const rows = [];
      let cur = n;
      while (cur > 0) {
        const start = prev[cur];
        rows.push(curated.slice(start, cur));
        cur = start;
      }
      rows.reverse();

      wall.innerHTML = rows
        .map(
          (row) => `
            <div class="bf-row">
              ${row
                .map((item) => {
                  const aspect =
                    item.width && item.height ? item.width / item.height : 1.25;
                  return `
                    <figure
                      class="bf-piece"
                      style="flex: ${aspect.toFixed(6)} 1 0%; aspect-ratio: ${item.width} / ${item.height};"
                      data-reveal
                    >
                      <button
                        type="button"
                        class="bf-card-trigger"
                        data-bf-src="${escapeHtml(item.src)}"
                        data-bf-alt="${escapeHtml(item.alt)}"
                        aria-label="Inspect ${escapeHtml(item.title)}"
                      >
                        <img
                          src="${escapeHtml(item.src)}"
                          alt="${escapeHtml(item.alt)}"
                          width="${item.width}"
                          height="${item.height}"
                          loading="eager"
                          decoding="async"
                        />
                      </button>
                    </figure>
                  `;
                })
                .join("")}
            </div>
          `
        )
        .join("");
    }

    layoutJustifiedRows();
    window.addEventListener("resize", layoutJustifiedRows, { passive: true });

    const lightbox = $("#bf-lightbox");
    const lbImg = $("#bf-lightbox-img");
    const lbClose = $("#bf-lightbox-close");

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    const section = $("#banners-flyers");
    if (section && lightbox && lbImg) {
      section.addEventListener("click", (e) => {
        const trigger = e.target.closest(".bf-card-trigger");
        if (!trigger) return;
        lbImg.src = trigger.getAttribute("data-bf-src") || "";
        lbImg.alt = trigger.getAttribute("data-bf-alt") || "";
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
      });

      if (lbClose) lbClose.addEventListener("click", closeLightbox);
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
          closeLightbox();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     SECTION 02D — Event Visual Identity (Complete Event Graphic System)
     ------------------------------------------------------------------------ */

  function renderEventIdentitySection() {
    if (!data.eventIdentity) return;
    const ev = data.eventIdentity;
    const eyebrow = $("#event-identity-eyebrow");
    const heading = $("#event-identity-heading");
    const meta = $("#event-identity-meta");
    const spread = $("#event-spread");

    if (eyebrow) eyebrow.textContent = ev.indexLabel;
    if (heading) heading.textContent = ev.heading;
    if (meta) {
      meta.textContent =
        currentLang === "zh-TW" ? ev.meta : `${ev.eventName} · ${ev.meta}`;
    }

    if (spread && Array.isArray(ev.plates)) {
      spread.innerHTML = ev.plates
        .map(
          (plate) => `
            <figure class="event-plate${plate.featured ? " event-plate--featured" : ""}" data-reveal>
              <div class="event-plate-frame">
                <img
                  src="${escapeHtml(plate.src)}"
                  alt="${escapeHtml(plate.alt)}"
                  width="${plate.width}"
                  height="${plate.height}"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <figcaption class="event-plate-caption">
                <div class="event-plate-text">
                  <span class="event-plate-label">${escapeHtml(plate.label)}</span>
                  <span class="event-plate-desc">${escapeHtml(plate.caption)}</span>
                </div>
              </figcaption>
            </figure>
          `
        )
        .join("");
    }
  }

  function renderAboutSection() {
    const p = data.photography;
    const heading = $("#about-heading");
    const grid = $("#lens-grid");

    if (heading && p.heading) heading.textContent = p.heading;
    if (!grid || !p.columns) return;

    grid.innerHTML = p.columns
      .map(
        (colPhotos, colIdx) => `
          <div class="lens-col" data-col="${colIdx}">
            ${colPhotos
              .map(
                (photo) => `
                  <figure class="lens-tile">
                    <img
                      src="${escapeHtml(photo.src)}"
                      alt="${escapeHtml(photo.alt)}"
                      width="${photo.width}"
                      height="${photo.height}"
                      loading="eager"
                      decoding="async"
                    />
                  </figure>
                `
              )
              .join("")}
          </div>
        `
      )
      .join("");

    syncLensCollageWithScroll();
    grid.querySelectorAll("img").forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", syncLensCollageWithScroll, { once: true });
      }
    });
  }

  function renderEventPhotographySection() {
    if (!data.eventPhotography) return;
    const ep = data.eventPhotography;
    const heading = $("#event-photography-heading");
    const wall = $("#ep-masonry");
    const photos = ep.photos || [];

    if (heading && ep.heading) heading.textContent = ep.heading;
    if (!wall || photos.length === 0) return;

    const portraits = photos.filter((p) => p.height > p.width);
    const landscapes = photos.filter((p) => p.width >= p.height);

    let currentColCount = 0;

    function updateRowHeight(colCount) {
      const style = window.getComputedStyle(wall);
      const gap = parseFloat(style.columnGap) || 12;
      const wallWidth = wall.clientWidth || Math.min(window.innerWidth, 1560);
      const colWidth = (wallWidth - gap * (colCount - 1)) / colCount;
      const rowH = Math.max(80, Math.round((colWidth * 2) / 3));
      wall.style.setProperty("--ep-row-h", `${rowH}px`);
    }

    function layoutMasonry() {
      const w = window.innerWidth;
      const colCount = w <= 680 ? 2 : w <= 1100 ? 3 : 4;
      updateRowHeight(colCount);
      if (colCount === currentColCount) return;
      currentColCount = colCount;

      const totalUnits = portraits.length * 2 + landscapes.length;
      const targetUnits = Math.ceil(totalUnits / colCount);

      const colBuckets = Array.from({ length: colCount }, () => ({
        portraits: [],
        landscapes: [],
        units: 0,
      }));

      portraits.forEach((p, idx) => {
        const b = colBuckets[idx % colCount];
        b.portraits.push(p);
        b.units += 2;
      });

      let lIdx = 0;
      colBuckets.forEach((b) => {
        while (b.units < targetUnits && lIdx < landscapes.length) {
          b.landscapes.push(landscapes[lIdx++]);
          b.units += 1;
        }
      });
      while (lIdx < landscapes.length) {
        let shortest = colBuckets[0];
        for (let i = 1; i < colBuckets.length; i++) {
          if (colBuckets[i].units < shortest.units) shortest = colBuckets[i];
        }
        shortest.landscapes.push(landscapes[lIdx++]);
        shortest.units += 1;
      }

      const tilesHtml = [];
      colBuckets.forEach((b, colIdx) => {
        const pList = b.portraits.slice();
        const lList = b.landscapes.slice();
        const ordered = [];
        let preferPortrait = colIdx % 2 === 0;

        while (pList.length || lList.length) {
          if (preferPortrait && pList.length) {
            ordered.push({ photo: pList.shift(), span: 2 });
          } else if (lList.length) {
            ordered.push({ photo: lList.shift(), span: 1 });
          } else if (pList.length) {
            ordered.push({ photo: pList.shift(), span: 2 });
          }
          preferPortrait = !preferPortrait;
        }

        let rowCursor = 1;
        ordered.forEach(({ photo, span }) => {
          tilesHtml.push(`
            <figure
              class="ep-piece ep-piece--${span === 2 ? "portrait" : "landscape"}"
              style="grid-column: ${colIdx + 1}; grid-row: ${rowCursor} / span ${span};"
              data-reveal
            >
              <button
                type="button"
                class="ep-card-trigger"
                data-bf-src="${escapeHtml(photo.src)}"
                data-bf-alt="${escapeHtml(photo.alt)}"
                aria-label="Inspect ${escapeHtml(photo.alt)}"
              >
                <img
                  src="${escapeHtml(photo.src)}"
                  alt="${escapeHtml(photo.alt)}"
                  width="${photo.width}"
                  height="${photo.height}"
                  loading="eager"
                  decoding="async"
                />
              </button>
            </figure>
          `);
          rowCursor += span;
        });
      });

      wall.innerHTML = tilesHtml.join("");
    }

    layoutMasonry();
    window.addEventListener("resize", layoutMasonry, { passive: true });

    const section = $("#event-photography");
    const lightbox = $("#bf-lightbox");
    const lbImg = $("#bf-lightbox-img");
    if (section && lightbox && lbImg) {
      section.addEventListener("click", (e) => {
        const trigger = e.target.closest(".ep-card-trigger");
        if (!trigger) return;
        lbImg.src = trigger.getAttribute("data-bf-src") || "";
        lbImg.alt = trigger.getAttribute("data-bf-alt") || "";
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
      });
    }
  }

  function renderFilmSection(markVisible) {
    const f = data.film;
    const eyebrow = $("#film-eyebrow");
    const heading = $("#film-heading");
    const intro = $("#film-intro");
    const list = $("#film-list");

    if (eyebrow) eyebrow.textContent = f.indexLabel;
    if (heading) heading.textContent = f.heading;
    if (intro) intro.textContent = f.intro;

    if (!list) return;
    list.innerHTML = f.projects
      .map(
        (film) => `
          <article class="film-entry reveal${markVisible ? " is-visible" : ""}">
            <button
              type="button"
              class="film-trigger"
              data-film-id="${escapeHtml(film.id)}"
              aria-label="${escapeHtml(film.title)}"
            >
              <div class="film-frame">
                <img
                  src="${escapeHtml(film.thumbnail)}"
                  alt="${escapeHtml(film.thumbnailAlt)}"
                  width="1344"
                  height="756"
                  loading="eager"
                  decoding="async"
                />
                <span class="film-duration-badge">${escapeHtml(
                  film.duration
                )}</span>
              </div>
            </button>
            <div class="film-meta">
              <div>
                <div class="film-title-row">
                  <h3 class="film-title">${escapeHtml(film.title)}</h3>
                </div>
                <p class="film-role">${escapeHtml(film.role)}</p>
              </div>
              <div>
                <p class="film-desc">${escapeHtml(film.description)}</p>
                <p class="film-specs">${escapeHtml(film.year)} · ${escapeHtml(
                  film.format
                )}</p>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    list.querySelectorAll(".film-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-film-id");
        openVideoModal(id);
      });
    });
  }

  const SOCIAL_ICON_PATHS = {
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    line: "M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314",
  };

  function renderContactSection() {
    const c = data.contact;
    const heading = $("#contact-heading");
    const note = $("#contact-note");
    const emailLink = $("#contact-email");
    const emailText = $("#contact-email-text");
    const socials = $("#contact-socials");

    if (heading) heading.textContent = c.heading;
    if (note) note.textContent = c.note;
    if (emailLink) {
      emailLink.href = `mailto:${c.email}`;
    }
    if (emailText) {
      emailText.textContent = c.email;
    }

    if (socials) {
      socials.innerHTML = c.socials
        .map((item) => {
          const pathD = SOCIAL_ICON_PATHS[item.platform] || "";
          const iconSvg = pathD
            ? `<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${pathD}"/></svg>`
            : "";
          return `
            <li>
              <a
                class="social-link"
                href="${escapeHtml(item.href)}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="${escapeHtml(item.ariaLabel || item.label)}"
              >
                ${iconSvg}
                <span>${escapeHtml(item.label)}</span>
              </a>
            </li>
          `;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Project Detail Lightbox Modal
     ------------------------------------------------------------------------ */

  const projectModal = $("#project-modal");

  function renderProjectModalContent(project) {
    $("#project-modal-eyebrow").textContent = `${project.category} · ${project.year}`;
    const img = $("#project-modal-img");
    img.src = project.image;
    img.alt = project.alt;
    $("#project-modal-title").textContent = project.title;
    $("#project-modal-summary").textContent = project.summary;
    $("#project-modal-details").innerHTML = project.details
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");
  }

  function openProjectModal(projectId) {
    const list = data.graphicDesign.projects;
    const idx = list.findIndex((p) => p.id === projectId);
    if (idx === -1 || !projectModal) return;

    lastFocusedElement = document.activeElement;
    currentProjectIndex = idx;
    renderProjectModalContent(list[idx]);

    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $("#project-modal-close").focus();
  }

  function closeProjectModal() {
    if (!projectModal || !projectModal.classList.contains("is-open")) return;
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    currentProjectIndex = -1;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function stepProject(delta) {
    const list = data.graphicDesign.projects;
    if (currentProjectIndex < 0 || list.length === 0) return;
    currentProjectIndex = (currentProjectIndex + delta + list.length) % list.length;
    renderProjectModalContent(list[currentProjectIndex]);
  }

  /* ------------------------------------------------------------------------
     Focused Film Screening Modal
     ------------------------------------------------------------------------ */

  const videoModal = $("#video-modal");

  function stopPreviewPlayback() {
    if (previewTimer) {
      clearInterval(previewTimer);
      previewTimer = null;
    }
    const canvas = $("#video-preview-canvas");
    const toggle = $("#video-preview-toggle");
    if (canvas) canvas.classList.remove("is-playing");
    if (toggle) toggle.textContent = "Preview Reel";
  }

  function renderVideoModalMeta(film) {
    const ui = getUi();
    $("#video-modal-eyebrow").textContent = `${ui.modal.filmScreening} · ${film.year}`;
    $("#video-modal-title").textContent = film.title;
    $("#video-modal-desc").textContent = film.description;
    $("#video-modal-credits").innerHTML = film.credits
      .map(
        (row) => `
          <div class="video-credit-row">
            <dt>${escapeHtml(row.label)}</dt>
            <dd>${escapeHtml(row.value)}</dd>
          </div>
        `
      )
      .join("");
  }

  function openVideoModal(filmId) {
    const film = data.film.projects.find((f) => f.id === filmId);
    if (!film || !videoModal) return;

    lastFocusedElement = document.activeElement;
    activeFilm = film;
    previewProgress = 0;
    stopPreviewPlayback();

    renderVideoModalMeta(film);

    const stage = $("#video-stage");
    if (film.videoSrc) {
      stage.innerHTML = `
        <video controls autoplay playsinline poster="${escapeHtml(film.thumbnail)}">
          <source src="${escapeHtml(film.videoSrc)}" type="video/mp4" />
        </video>
      `;
    } else if (film.embedUrl) {
      stage.innerHTML = `
        <iframe
          src="${escapeHtml(film.embedUrl)}"
          title="${escapeHtml(film.title)}"
          allow="autoplay; fullscreen; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
    } else {
      stage.innerHTML = `
        <div class="video-preview-canvas" id="video-preview-canvas">
          <img src="${escapeHtml(film.thumbnail)}" alt="${escapeHtml(film.thumbnailAlt)}" />
          <div class="video-preview-hud">
            <span class="video-preview-tag">Placeholder Screening Frame · ${escapeHtml(
              film.duration
            )}</span>
            <div class="video-preview-controls">
              <div class="video-scrubber" aria-hidden="true">
                <div class="video-scrubber-fill" id="video-scrubber-fill"></div>
              </div>
              <div class="video-controls-row">
                <button type="button" class="video-play-toggle" id="video-preview-toggle">
                  Preview Reel
                </button>
                <p class="video-source-hint">
                  Add <code>videoSrc</code> (.mp4) or <code>embedUrl</code> (Vimeo / YouTube) in <code>js/data.js</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      `;

      const toggleBtn = $("#video-preview-toggle");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          const canvas = $("#video-preview-canvas");
          const fill = $("#video-scrubber-fill");
          if (previewTimer) {
            stopPreviewPlayback();
          } else {
            if (canvas) canvas.classList.add("is-playing");
            toggleBtn.textContent = "Pause Preview";
            previewTimer = setInterval(() => {
              previewProgress = (previewProgress + 2) % 102;
              if (fill) fill.style.width = `${Math.min(previewProgress, 100)}%`;
            }, 200);
          }
        });
      }
    }

    videoModal.classList.add("is-open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $("#video-modal-close").focus();
  }

  function closeVideoModal() {
    if (!videoModal || !videoModal.classList.contains("is-open")) return;
    stopPreviewPlayback();
    const stage = $("#video-stage");
    if (stage) stage.innerHTML = "";
    videoModal.classList.remove("is-open");
    videoModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    activeFilm = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Language Switcher (EN / 繁中)
     ------------------------------------------------------------------------ */

  function setLanguage(lang) {
    if (lang !== "en" && lang !== "zh-TW") return;
    if (lang === currentLang) return;

    currentLang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage errors
    }

    data = getLocalizedData();
    applyUiTranslations();
    renderSiteMeta();
    renderHero();
    renderDesignSection(true);
    renderCocardSection(true);
    renderLogoSection(true);

    const bfHeading = $("#banners-flyers-heading");
    if (bfHeading && data.bannersFlyers) bfHeading.textContent = data.bannersFlyers.heading;

    renderEventIdentitySection();

    const epHeading = $("#event-photography-heading");
    if (epHeading && data.eventPhotography) epHeading.textContent = data.eventPhotography.heading;

    const aboutHeading = $("#about-heading");
    if (aboutHeading && data.photography) aboutHeading.textContent = data.photography.heading;

    renderFilmSection(true);
    renderContactSection();

    if (projectModal && projectModal.classList.contains("is-open") && currentProjectIndex >= 0) {
      const proj = data.graphicDesign.projects[currentProjectIndex];
      if (proj) renderProjectModalContent(proj);
    }

    if (videoModal && videoModal.classList.contains("is-open") && activeFilm) {
      const updatedFilm = data.film.projects.find((f) => f.id === activeFilm.id);
      if (updatedFilm) {
        activeFilm = updatedFilm;
        renderVideoModalMeta(updatedFilm);
      }
    }

    syncCoverflowWithScroll();
    syncCocardWithScroll();
    syncLogoWithScroll();
    syncLensCollageWithScroll();
  }

  function initLanguageSwitcher() {
    $$(".lang-btn[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetLang = btn.getAttribute("data-lang");
        if (targetLang) setLanguage(targetLang);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Navigation, Scroll State, Mobile Menu & Subtle Parallax
     ------------------------------------------------------------------------ */

  function initHeaderAndScroll() {
    const header = $("#site-header");
    const hero = $("#home");
    const heroMedia = $("#hero-media");
    const heroCopy = $("#hero-copy");
    const heroBottomBar = $("#hero-bottom-bar");
    const navLinks = $$(".nav-link");
    const sections = ["#home", "#work", "#about", "#contact"]
      .map((id) => $(id))
      .filter(Boolean);

    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY || window.pageYOffset;
        const heroHeight = hero ? hero.offsetHeight : 640;

        if (header) {
          const transitionEl = $("#hero-transition");
          const transitionMid = transitionEl ? transitionEl.offsetHeight * 0.45 : 0;
          header.classList.toggle("is-scrolled", scrollY > heroHeight + transitionMid - 80);
        }

        if (heroMedia && !prefersReducedMotion.matches) {
          const clampedY = Math.min(Math.max(scrollY, 0), heroHeight * 1.2);
          const progress = Math.min(Math.max(scrollY / Math.max(heroHeight, 1), 0), 1);
          const mediaY = clampedY * 0.42;
          const mediaScale = 1 + progress * 0.14;
          heroMedia.style.transform = `translate3d(0, ${mediaY.toFixed(1)}px, 0) scale(${mediaScale.toFixed(4)})`;

          if (heroCopy) {
            const copyY = -clampedY * 0.22;
            const copyOpacity = Math.max(0, 1 - progress * 1.25);
            heroCopy.style.transform = `translate3d(0, ${copyY.toFixed(1)}px, 0)`;
            heroCopy.style.opacity = copyOpacity.toFixed(3);
          }

          if (heroBottomBar) {
            const barOpacity = Math.max(0, 1 - progress * 2.4);
            heroBottomBar.style.opacity = barOpacity.toFixed(3);
          }
        } else if (prefersReducedMotion.matches) {
          if (heroMedia) heroMedia.style.transform = "none";
          if (heroCopy) {
            heroCopy.style.transform = "none";
            heroCopy.style.opacity = "1";
          }
          if (heroBottomBar) heroBottomBar.style.opacity = "1";
        }

        let activeId = "home";
        const triggerLine = scrollY + window.innerHeight * 0.35;
        sections.forEach((sec) => {
          if (sec.offsetTop <= triggerLine) {
            activeId = sec.id;
          }
        });

        navLinks.forEach((link) => {
          const target = (link.getAttribute("href") || "").replace("#", "");
          link.classList.toggle("is-active", target === activeId);
        });

        syncCoverflowWithScroll();
        syncCocardWithScroll();
        syncLogoWithScroll();
        syncLensCollageWithScroll();

        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(
      "resize",
      () => {
        updateDesignSectionHeight(getFilteredProjects().length);
        syncCoverflowWithScroll();
        if (data.cocards) {
          updateCocardSectionHeight(data.cocards.projects.length);
          syncCocardWithScroll();
        }
        if (data.logos) {
          updateLogoSectionHeight(data.logos.projects.length);
          syncLogoWithScroll();
        }
        syncLensCollageWithScroll();
      },
      { passive: true }
    );
    onScroll();
  }

  function initMobileMenu() {
    const menu = $("#mobile-menu");
    const openBtn = $("#mobile-menu-open");
    const closeBtn = $("#mobile-menu-close");
    if (!menu || !openBtn || !closeBtn) return;

    function openMenu() {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    function closeMenu() {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("modal-open");
    }

    openBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);

    menu.querySelectorAll(".mobile-menu-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  function initRevealObserver() {
    const items = $$(".reveal");
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initInteractions() {
    const pmClose = $("#project-modal-close");
    const pmPrev = $("#project-modal-prev");
    const pmNext = $("#project-modal-next");
    const vmClose = $("#video-modal-close");

    if (pmClose) pmClose.addEventListener("click", closeProjectModal);
    if (pmPrev) pmPrev.addEventListener("click", () => stepProject(-1));
    if (pmNext) pmNext.addEventListener("click", () => stepProject(1));
    if (vmClose) vmClose.addEventListener("click", closeVideoModal);

    if (projectModal) {
      projectModal.addEventListener("click", (e) => {
        if (e.target === projectModal) closeProjectModal();
      });
    }

    if (videoModal) {
      videoModal.addEventListener("click", (e) => {
        if (e.target === videoModal) closeVideoModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (projectModal && projectModal.classList.contains("is-open")) {
        if (e.key === "Escape") closeProjectModal();
        if (e.key === "ArrowLeft") stepProject(-1);
        if (e.key === "ArrowRight") stepProject(1);
      } else if (videoModal && videoModal.classList.contains("is-open")) {
        if (e.key === "Escape") closeVideoModal();
      }
    });

    const copyBtn = $("#copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const email = data.contact.email;
        const confirmCopy = () => {
          copyBtn.textContent = "Copied";
          setTimeout(() => {
            copyBtn.textContent = "Copy Email";
          }, 1800);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(email)
            .then(confirmCopy)
            .catch(() => fallbackCopy(email, confirmCopy));
        } else {
          fallbackCopy(email, confirmCopy);
        }
      });
    }

    const cfPrev = $("#coverflow-prev");
    const cfNext = $("#coverflow-next");
    if (cfPrev) {
      cfPrev.addEventListener("click", () => {
        scrollToCoverflowIndex(Math.round(coverflowProgress) - 1);
      });
    }
    if (cfNext) {
      cfNext.addEventListener("click", () => {
        scrollToCoverflowIndex(Math.round(coverflowProgress) + 1);
      });
    }

    const cfViewport = $("#coverflow-viewport");
    if (cfViewport) {
      let touchStartX = 0;
      cfViewport.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
        },
        { passive: true }
      );
      cfViewport.addEventListener(
        "touchend",
        (e) => {
          if (!isMobileCoverflow() || !e.changedTouches || !e.changedTouches[0]) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 40) {
            scrollToCoverflowIndex(Math.round(coverflowProgress) + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true }
      );
    }

    const ccViewport = $("#cocard-viewport");
    if (ccViewport && data.cocards) {
      let ccTouchStartX = 0;
      ccViewport.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches && e.touches[0]) ccTouchStartX = e.touches[0].clientX;
        },
        { passive: true }
      );
      ccViewport.addEventListener(
        "touchend",
        (e) => {
          if (!isMobileCoverflow() || !e.changedTouches || !e.changedTouches[0]) return;
          const dx = e.changedTouches[0].clientX - ccTouchStartX;
          if (Math.abs(dx) > 40) {
            const count = data.cocards.projects.length;
            const nextIdx = Math.min(Math.max(mobileCocardIndex + (dx < 0 ? 1 : -1), 0), count - 1);
            if (nextIdx !== mobileCocardIndex) {
              mobileCocardIndex = nextIdx;
              mobileCocardFlipped = false;
              syncCocardWithScroll();
            }
          }
        },
        { passive: true }
      );
    }

    const logoViewport = $("#logo-viewport");
    if (logoViewport && data.logos) {
      let logoTouchStartX = 0;
      logoViewport.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches && e.touches[0]) logoTouchStartX = e.touches[0].clientX;
        },
        { passive: true }
      );
      logoViewport.addEventListener(
        "touchend",
        (e) => {
          if (!isMobileCoverflow() || !e.changedTouches || !e.changedTouches[0]) return;
          const dx = e.changedTouches[0].clientX - logoTouchStartX;
          if (Math.abs(dx) > 40) {
            scrollToLogoIndex(Math.round(logoProgress) + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true }
      );
    }

    const topBtn = $("#back-to-top");
    if (topBtn) {
      topBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        });
      });
    }
  }

  function fallbackCopy(text, onDone) {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // Ignore copy failure in restricted contexts
    }
    document.body.removeChild(input);
    if (onDone) onDone();
  }

  /* ------------------------------------------------------------------------
     Editorial Asset Preloader (Downloads & decodes all graphics before scroll)
     ------------------------------------------------------------------------ */

  function collectPortfolioImageUrls() {
    const urls = new Set();
    const add = (src) => {
      if (src && typeof src === "string") urls.add(src);
    };

    if (rawData.hero) add(rawData.hero.image);
    if (rawData.graphicDesign && Array.isArray(rawData.graphicDesign.projects)) {
      rawData.graphicDesign.projects.forEach((p) => add(p.image));
    }
    if (rawData.cocards && Array.isArray(rawData.cocards.projects)) {
      rawData.cocards.projects.forEach((c) => {
        add(c.frontImage);
        add(c.backImage);
      });
    }
    if (rawData.logos && Array.isArray(rawData.logos.projects)) {
      rawData.logos.projects.forEach((l) => {
        add(l.image);
        add(l.bgImage);
      });
    }
    if (rawData.bannersFlyers) {
      (rawData.bannersFlyers.banners || []).forEach((b) => add(b.src));
      (rawData.bannersFlyers.flyers || []).forEach((f) => add(f.src));
    }
    if (rawData.eventIdentity && Array.isArray(rawData.eventIdentity.plates)) {
      rawData.eventIdentity.plates.forEach((p) => add(p.src));
    }
    if (rawData.photography && Array.isArray(rawData.photography.columns)) {
      rawData.photography.columns.forEach((col) => {
        col.forEach((photo) => add(photo.src));
      });
    }
    if (rawData.eventPhotography && Array.isArray(rawData.eventPhotography.photos)) {
      rawData.eventPhotography.photos.forEach((photo) => add(photo.src));
    }
    return Array.from(urls);
  }

  function preloadSingleImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        resolve();
      };
      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(done, done);
        } else {
          done();
        }
      };
      img.onerror = done;
      img.src = src;
      if (img.complete) {
        if (typeof img.decode === "function") {
          img.decode().then(done, done);
        } else {
          done();
        }
      }
    });
  }

  function initPreloader() {
    const overlay = $("#site-preloader");
    if (!overlay) {
      document.documentElement.classList.remove("is-preloading");
      document.body.classList.remove("is-preloading");
      return;
    }

    const fillEl = $("#preloader-fill");
    const percentEl = $("#preloader-percent");
    const statusEl = $("#preloader-status");

    window.scrollTo(0, 0);
    const preventScroll = (e) => e.preventDefault();
    const preventKeyScroll = (e) => {
      if (
        ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Space", "Home", "End"].includes(e.code) ||
        e.key === " "
      ) {
        e.preventDefault();
      }
    };
    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventKeyScroll, { passive: false });

    const urls = collectPortfolioImageUrls();
    const total = urls.length;
    let loaded = 0;
    let finished = false;

    const updateUI = () => {
      const ui = getUi();
      const ratio = total > 0 ? Math.min(loaded / total, 1) : 1;
      const pct = Math.round(ratio * 100);
      if (fillEl) fillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
      if (percentEl) percentEl.textContent = `${String(pct).padStart(2, "0")}%`;
      if (statusEl) {
        statusEl.textContent =
          loaded >= total
            ? ui.preloader.ready
            : `${ui.preloader.downloading} · ${loaded} / ${total}`;
      }
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      loaded = total;
      updateUI();

      syncCoverflowWithScroll();
      syncCocardWithScroll();
      syncLogoWithScroll();
      syncLensCollageWithScroll();

      window.requestAnimationFrame(() => {
        setTimeout(() => {
          window.scrollTo(0, 0);
          window.removeEventListener("wheel", preventScroll);
          window.removeEventListener("touchmove", preventScroll);
          window.removeEventListener("keydown", preventKeyScroll);
          document.documentElement.classList.remove("is-preloading");
          document.body.classList.remove("is-preloading");
          overlay.classList.add("is-done");
          setTimeout(() => {
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
          }, 700);
        }, 180);
      });
    };

    if (total === 0) {
      finish();
      return;
    }

    updateUI();

    const CONCURRENCY = 10;
    let cursor = 0;

    function worker() {
      if (cursor >= total) return Promise.resolve();
      const src = urls[cursor++];
      return preloadSingleImage(src).then(() => {
        loaded += 1;
        updateUI();
        return worker();
      });
    }

    const workers = Array.from(
      { length: Math.min(CONCURRENCY, total) },
      () => worker()
    );

    Promise.all(workers).then(() => {
      if (document.fonts && document.fonts.ready) {
        Promise.race([
          document.fonts.ready,
          new Promise((r) => setTimeout(r, 1500)),
        ]).then(finish);
      } else {
        finish();
      }
    });
  }

  function init() {
    applyUiTranslations();
    renderSiteMeta();
    renderHero();
    renderDesignSection();
    renderCocardSection();
    renderLogoSection();
    renderBannersFlyersSection();
    renderEventIdentitySection();
    renderAboutSection();
    renderEventPhotographySection();
    renderFilmSection();
    renderContactSection();
    initLanguageSwitcher();
    initHeaderAndScroll();
    initMobileMenu();
    initRevealObserver();
    initInteractions();
    initPreloader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

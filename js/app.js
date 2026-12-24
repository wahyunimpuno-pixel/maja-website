/**
 * MAJA Corporate Website — Interactive Application Layer
 * Features: ID/EN/ZH localization, Skeleton Shimmer, Button Ripple, Scroll Reveal,
 * Parallax Hero, Interactive Global Supply Network SVG, 12-Article CMS Reader,
 * Buyer Inquiry & Supplier Partnership forms -> WhatsApp 628557320054.
 */
(function () {
  "use strict";

  const IMG_DEFAULT = {
    hero: "assets/hero-network.jpg",
    agriculture: "assets/ind-agriculture.jpg",
    spices: "assets/ind-spices.jpg",
    coffee: "assets/ind-coffee.jpg",
    fisheries: "assets/ind-fisheries.jpg",
    industrial: "assets/ind-industrial.jpg"
  };

  function getImg(key) {
    if (window.MAJA_IMAGES && window.MAJA_IMAGES[key]) return window.MAJA_IMAGES[key];
    return IMG_DEFAULT[key] || IMG_DEFAULT.hero;
  }

  const state = {
    lang: (window.MAJA_CONFIG && window.MAJA_CONFIG.defaultLocale) || "id",
    articleCat: "all",
    articleQuery: "",
    articleView: "grid",
    articlesLoading: false,
    networkFilter: "all",
    selectedNodeId: "java",
    formTab: "buyer",
    activeProcessIdx: 0,
    processTimer: null
  };

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const t = () => window.MAJA_I18N[state.lang] || window.MAJA_I18N.id;
  const cfg = () => window.MAJA_CONFIG;
  const cms = () => window.MAJA_CMS;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function waUrl(message) {
    const base = cfg().whatsappBase;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  /* ------------------------------------------------------------------------
     SEO & hreflang updates on locale change
     ------------------------------------------------------------------------ */
  function updateSeo() {
    const dict = t();
    document.documentElement.lang = cfg().hreflangMap[state.lang] || "id";
    document.title = dict.seoTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", dict.seoDesc);
    try {
      const targetHash = `#/${state.lang}`;
      if (window.location.hash !== targetHash && !window.location.hash.startsWith("#/article")) {
        history.replaceState(null, "", targetHash);
      }
    } catch (_) {
      // Safe fallback in sandboxed iframes
    }
  }

  /* ------------------------------------------------------------------------
     Render Skeleton Shimmer Cards for Insights
     ------------------------------------------------------------------------ */
  function renderArticleSkeletons(count = 6) {
    const grid = document.getElementById("articles-grid");
    if (!grid) return;
    grid.className = "articles-grid" + (state.articleView === "compact" ? " compact" : "");
    grid.innerHTML = Array.from({ length: count })
      .map(
        () => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton skeleton-card-img"></div>
        <div class="skeleton-card-body">
          <div class="skeleton skeleton-line-sm"></div>
          <div class="skeleton skeleton-line-lg"></div>
          <div class="skeleton skeleton-line-md"></div>
          <div class="skeleton skeleton-line-body"></div>
          <div class="skeleton skeleton-line-body short"></div>
          <div class="skeleton-foot">
            <div class="skeleton" style="height:12px;width:28%;"></div>
            <div class="skeleton" style="height:12px;width:22%;"></div>
          </div>
        </div>
      </div>`
      )
      .join("");
  }

  let shimmerTimer = null;
  function triggerInsightsShimmer(ms = 620) {
    state.articlesLoading = true;
    const status = document.getElementById("articles-count");
    if (status) status.textContent = t().insights.loadingLabel;
    renderArticleSkeletons(6);
    if (shimmerTimer) clearTimeout(shimmerTimer);
    shimmerTimer = setTimeout(() => {
      state.articlesLoading = false;
      renderArticles();
    }, ms);
  }

  /* ------------------------------------------------------------------------
     Render Navigation & Language Switcher
     ------------------------------------------------------------------------ */
  function renderNav() {
    const d = t().nav;
    const items = [
      { href: "#home", label: d.home },
      { href: "#about", label: d.about },
      { href: "#solutions", label: d.solutions },
      { href: "#industries", label: d.industries },
      { href: "#network", label: d.network },
      { href: "#insights", label: d.insights },
      { href: "#partnership", label: d.partnership },
      { href: "#contact", label: d.contact }
    ];
    const html = items.map((i) => `<li><a href="${i.href}">${esc(i.label)}</a></li>`).join("");
    const navList = document.getElementById("desktop-nav-links");
    if (navList) navList.innerHTML = html;

    const mobileList = document.getElementById("mobile-drawer-links");
    if (mobileList) {
      mobileList.innerHTML =
        items.map((i) => `<a href="${i.href}" data-close-drawer>${esc(i.label)}</a>`).join("") +
        `<a href="${waUrl("Halo MAJA, saya ingin berdiskusi mengenai pengadaan / sourcing.")}" target="_blank" rel="noopener noreferrer" style="color:#6EA8FF;font-weight:600;border-bottom:0;">WhatsApp +62 855-7320-054</a>`;
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
    });

    setText("header-wa-text", t().cta.buyerInquiry);
  }

  /* ------------------------------------------------------------------------
     Render Hero
     ------------------------------------------------------------------------ */
  function renderHero() {
    const h = t().hero;
    const cta = t().cta;
    setText("hero-kicker", h.badgeNote);
    setText("hero-title", h.title);
    setText("hero-subtitle", h.subtitle);
    setText("hero-cta-primary", cta.buyerInquiry);
    setText("hero-cta-secondary", cta.exploreInsights);
    setText("hero-network-caption", h.networkCaption);

    const heroBg = document.getElementById("hero-bg-img");
    if (heroBg) heroBg.src = getImg("hero");

    const stats = document.getElementById("hero-meta-bar");
    if (stats) {
      stats.innerHTML = h.quickStats
        .map(
          (s) => `
        <div class="hero-meta-item">
          <small>${esc(s.label)}</small>
          <strong>${esc(s.value)}</strong>
        </div>`
        )
        .join("");
    }

    renderHeroMiniNetwork();
  }

  function renderHeroMiniNetwork() {
    const box = document.getElementById("hero-svg-box");
    if (!box) return;
    const nodes = [
      { id: "sumatra", x: 120, y: 165, label: "Sumatra", kind: "origin" },
      { id: "java", x: 195, y: 195, label: "Java Hub", kind: "hub" },
      { id: "sulawesi", x: 268, y: 145, label: "Sulawesi", kind: "origin" },
      { id: "maluku", x: 332, y: 170, label: "Maluku", kind: "origin" },
      { id: "east", x: 350, y: 65, label: "East Asia", kind: "market" },
      { id: "global", x: 78, y: 70, label: "Global Markets", kind: "market" }
    ];
    const arcs = [
      "M120,165 Q155,155 195,195",
      "M268,145 Q235,155 195,195",
      "M332,170 Q270,198 195,195",
      "M195,195 Q275,112 350,65",
      "M195,195 Q118,125 78,70"
    ];
    box.innerHTML = `
      <svg viewBox="0 0 420 250" width="100%" role="img" aria-label="MAJA conceptual sourcing ecosystem">
        <defs>
          <linearGradient id="majaArcG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#2878FF" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#AAB7C8" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        ${arcs
          .map(
            (d, i) =>
              `<path d="${d}" fill="none" stroke="url(#majaArcG)" stroke-width="1.6" class="arc-flow" style="animation-delay:${-i * 2.1}s"/>`
          )
          .join("")}
        ${nodes
          .map((n) => {
            const fill = n.kind === "hub" ? "#2878FF" : n.kind === "origin" ? "#6EA8FF" : "#FFFFFF";
            const r = n.kind === "hub" ? 7 : 5;
            return `
            <g class="map-node-btn" data-jump-node="${n.id === "east" ? "east-asia" : n.id === "global" ? "europe" : n.id}">
              <circle cx="${n.x}" cy="${n.y}" r="${r + 7}" fill="${fill}" opacity="0.22" class="node-pulse"/>
              <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${fill}" class="node-core"/>
              <text x="${n.x}" y="${n.y + 20}" text-anchor="middle" fill="#D7E0EC" font-size="11" font-family="Space Grotesk, sans-serif">${esc(n.label)}</text>
            </g>`;
          })
          .join("")}
      </svg>`;

    box.querySelectorAll("[data-jump-node]").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedNodeId = el.getAttribute("data-jump-node");
        state.networkFilter = "all";
        renderNetwork();
        document.getElementById("network")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Render About, Legal/NIB, Principles & Roadmap
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const a = t().about;
    setText("about-eyebrow", a.eyebrow);
    setText("about-title", a.title);
    setText("about-lead", a.lead);
    setText("about-p1", a.p1);
    setText("about-p2", a.p2);
    setText("legal-title", a.legalTitle);
    setText("nib-label", a.nibLabel);
    setText("phone-label", a.phoneLabel);
    setText("location-label", a.locationLabel);
    setText("location-value", a.locationValue);

    const nibContainer = document.getElementById("nib-value-wrap");
    if (nibContainer) {
      if (cfg().nib) {
        nibContainer.innerHTML = `<div class="legal-val">${esc(cfg().nib)}</div>`;
      } else {
        nibContainer.innerHTML = `
          <span class="nib-pending-badge">${esc(a.nibPending)}</span>
          <p class="nib-hint">${esc(a.nibHint)}</p>`;
      }
    }

    const contactNib = document.getElementById("contact-nib-status");
    if (contactNib) {
      if (cfg().nib) {
        contactNib.textContent = cfg().nib;
        contactNib.style.color = "#FFFFFF";
        contactNib.style.fontSize = "1.04rem";
      } else {
        contactNib.textContent = a.nibPending;
        contactNib.style.color = "#FFD180";
        contactNib.style.fontSize = "0.88rem";
      }
    }

    const phoneLink = document.getElementById("legal-phone-link");
    if (phoneLink) {
      phoneLink.textContent = `${cfg().phoneDisplay} (${cfg().phoneRaw})`;
      phoneLink.href = waUrl();
    }

    const principles = document.getElementById("principles-grid");
    if (principles) {
      principles.innerHTML = a.principles
        .map(
          (p) => `
        <div class="principle-card card-hover">
          <h4>${esc(p.title)}</h4>
          <p>${esc(p.desc)}</p>
        </div>`
        )
        .join("");
    }

    setText("roadmap-title", a.roadmapTitle);
    setText("roadmap-current-label", a.currentLabel);
    setText("roadmap-future-label", a.futureLabel);

    const curList = document.getElementById("roadmap-current-list");
    if (curList) {
      curList.innerHTML = a.currentItems
        .map((x) => `<li><span class="check-dot green"></span><span>${esc(x)}</span></li>`)
        .join("");
    }
    const futList = document.getElementById("roadmap-future-list");
    if (futList) {
      futList.innerHTML = a.futureItems
        .map((x) => `<li><span class="check-dot"></span><span>${esc(x)}</span></li>`)
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Render Solutions & Animated Process Flow
     ------------------------------------------------------------------------ */
  function renderSolutions() {
    const s = t().solutions;
    setText("solutions-eyebrow", s.eyebrow);
    setText("solutions-title", s.title);
    setText("solutions-subtitle", s.subtitle);
    setText("process-title", s.processTitle);

    const grid = document.getElementById("solutions-grid");
    if (grid) {
      grid.innerHTML = cms()
        .services.map((srv) => {
          const isCurrent = srv.maturity === "current";
          const badge = isCurrent ? s.currentBadge : s.futureBadge;
          const items = srv.deliverables[state.lang]
            .map((d) => `<li><span class="check-dot ${isCurrent ? "green" : ""}"></span><span>${esc(d)}</span></li>`)
            .join("");
          return `
          <article class="solution-card card-hover">
            <div class="solution-top">
              <span class="solution-num">${esc(srv.num)}</span>
              <span class="status-tag ${isCurrent ? "current" : "roadmap"}">${esc(badge)}</span>
            </div>
            <h3>${esc(srv.title[state.lang])}</h3>
            <p>${esc(srv.summary[state.lang])}</p>
            <ul class="solution-list">${items}</ul>
          </article>`;
        })
        .join("");
    }

    const track = document.getElementById("process-track");
    if (track) {
      track.innerHTML = s.processSteps
        .map(
          (st, idx) => `
        <div class="process-step ${idx === state.activeProcessIdx ? "active-step" : ""}" data-step-idx="${idx}">
          <div class="process-step-num">${esc(st.step)}</div>
          <h4>${esc(st.title)}</h4>
          <p>${esc(st.desc)}</p>
        </div>`
        )
        .join("");

      track.querySelectorAll(".process-step").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          state.activeProcessIdx = Number(el.dataset.stepIdx);
          updateProcessHighlight();
        });
        el.addEventListener("click", () => {
          state.activeProcessIdx = Number(el.dataset.stepIdx);
          updateProcessHighlight();
        });
      });
    }
    updateProcessHighlight();
  }

  function updateProcessHighlight() {
    document.querySelectorAll(".process-step").forEach((el) => {
      el.classList.toggle("active-step", Number(el.dataset.stepIdx) === state.activeProcessIdx);
    });
    const bar = document.getElementById("process-progress-bar");
    if (bar) bar.style.width = `${(state.activeProcessIdx + 1) * 25}%`;
  }

  function startProcessLoop() {
    if (state.processTimer) clearInterval(state.processTimer);
    if (prefersReducedMotion()) return;
    state.processTimer = setInterval(() => {
      state.activeProcessIdx = (state.activeProcessIdx + 1) % 4;
      updateProcessHighlight();
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     Render Industries
     ------------------------------------------------------------------------ */
  function renderIndustries() {
    const indText = t().industries;
    setText("industries-eyebrow", indText.eyebrow);
    setText("industries-title", indText.title);
    setText("industries-subtitle", indText.subtitle);

    const grid = document.getElementById("industries-grid");
    if (!grid) return;
    grid.innerHTML = cms()
      .industries.map((ind, idx) => {
        const wideClass = idx === 4 ? " wide" : "";
        return `
        <article class="industry-card card-hover${wideClass}">
          <div class="industry-img-wrap">
            <img src="${getImg(ind.imageKey)}" alt="${esc(ind.title[state.lang])}" loading="lazy" />
            <span class="industry-origin">${esc(ind.origin[state.lang])}</span>
          </div>
          <div class="industry-body">
            <h3>${esc(ind.title[state.lang])}</h3>
            <p>${esc(ind.summary[state.lang])}</p>
            <div class="industry-spec">
              <strong>${esc(indText.qualityLabel)}</strong>
              ${esc(ind.quality[state.lang])}
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-filter-cat="${esc(ind.articleCategory)}">
              ${esc(indText.readMoreIndustry)} <span class="btn-arrow">→</span>
            </button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-filter-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.articleCat = btn.dataset.filterCat;
        renderCategoryStrip();
        triggerInsightsShimmer(500);
        document.getElementById("insights")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Supply Network Map
     ------------------------------------------------------------------------ */
  function renderNetwork() {
    const nText = t().network;
    setText("network-eyebrow", nText.eyebrow);
    setText("network-title", nText.title);
    setText("network-subtitle", nText.subtitle);
    setText("network-disclaimer", nText.disclaimer);

    const filtersWrap = document.getElementById("network-filters");
    if (filtersWrap) {
      const filters = [
        { id: "all", label: nText.filterAll },
        { id: "origin", label: nText.filterOrigin },
        { id: "hub", label: nText.filterHub },
        { id: "market", label: nText.filterMarket }
      ];
      filtersWrap.innerHTML = filters
        .map(
          (f) =>
            `<button type="button" class="filter-pill ${state.networkFilter === f.id ? "active" : ""}" data-net-filter="${f.id}">${esc(f.label)}</button>`
        )
        .join("");

      filtersWrap.querySelectorAll("[data-net-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.networkFilter = btn.dataset.netFilter;
          renderNetwork();
        });
      });
    }

    const allNodes = cms().networkNodes;
    const visibleNodes =
      state.networkFilter === "all"
        ? allNodes
        : allNodes.filter((n) => n.type === state.networkFilter);

    const javaHub = allNodes.find((n) => n.id === "java");
    const arcs = allNodes
      .filter((n) => n.id !== "java")
      .map((n) => {
        const mx = (javaHub.x + n.x) / 2;
        const my = Math.min(javaHub.y, n.y) - Math.abs(javaHub.x - n.x) * 0.14;
        return { to: n.id, type: n.type, d: `M${javaHub.x},${javaHub.y} Q${mx},${my} ${n.x},${n.y}` };
      });

    const svgWrap = document.getElementById("network-svg-wrap");
    if (svgWrap) {
      svgWrap.innerHTML = `
        <svg viewBox="0 0 1000 420" width="100%" role="img" aria-label="MAJA Interactive Sourcing Ecosystem Map">
          <defs>
            <linearGradient id="netArc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#2878FF" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#6EA8FF" stop-opacity="0.35"/>
            </linearGradient>
          </defs>
          <!-- Stylized minimalist continental silhouettes -->
          <g fill="rgba(170,183,200,0.09)" stroke="rgba(170,183,200,0.14)" stroke-width="0.8">
            <path d="M90,95 L230,80 L285,125 L250,185 L210,205 L165,190 L130,155 Z"/>
            <path d="M235,235 L295,250 L280,355 L245,380 L225,310 Z"/>
            <path d="M390,90 L470,78 L505,125 L465,162 L405,148 Z"/>
            <path d="M405,175 L510,175 L535,260 L485,350 L435,340 L405,255 Z"/>
            <path d="M510,95 L790,75 L845,145 L795,215 L690,235 L585,220 L525,180 Z"/>
            <path d="M625,270 L668,295 L660,305 L618,280 Z"/>
            <path d="M675,307 L740,315 L736,324 L672,316 Z"/>
            <path d="M722,268 L748,272 L742,296 L724,292 Z"/>
            <path d="M770,278 L792,282 L788,298 L768,295 Z"/>
            <path d="M750,335 L865,330 L880,382 L765,392 Z"/>
          </g>
          ${arcs
            .map((a) => {
              const active = a.to === state.selectedNodeId;
              const dimmed =
                state.networkFilter !== "all" && a.type !== state.networkFilter && !active;
              return `<path d="${a.d}" fill="none" stroke="${active ? "#2878FF" : "url(#netArc)"}" stroke-width="${active ? 2.4 : 1.35}" opacity="${dimmed ? 0.14 : active ? 1 : 0.6}" class="arc-flow"/>`;
            })
            .join("")}
          ${allNodes
            .map((n) => {
              const inFilter = state.networkFilter === "all" || n.type === state.networkFilter;
              const isSelected = n.id === state.selectedNodeId;
              const color =
                n.type === "hub" ? "#2878FF" : n.type === "origin" ? "#6EA8FF" : "#FFFFFF";
              const labelY = n.id === "singapore" ? n.y - 12 : n.y + 18;
              return `
              <g class="map-node-btn" data-node-id="${n.id}" opacity="${inFilter ? 1 : 0.25}" tabindex="0" role="button" aria-label="${esc(n.name[state.lang])}">
                ${isSelected ? `<circle cx="${n.x}" cy="${n.y}" r="14" fill="${color}" opacity="0.26" class="node-pulse"/>` : ""}
                <circle cx="${n.x}" cy="${n.y}" r="${isSelected ? 7.5 : 5.2}" fill="${color}" stroke="#071426" stroke-width="1.5" class="node-core"/>
                <text x="${n.x}" y="${labelY}" text-anchor="middle" fill="${isSelected ? "#FFFFFF" : "#C5D2E2"}" font-size="11.5" font-weight="${isSelected ? "700" : "500"}" font-family="Space Grotesk, sans-serif">${esc(n.name[state.lang])}</text>
              </g>`;
            })
            .join("")}
        </svg>`;

      svgWrap.querySelectorAll("[data-node-id]").forEach((el) => {
        const pick = () => {
          state.selectedNodeId = el.getAttribute("data-node-id");
          renderNetwork();
        };
        el.addEventListener("click", pick);
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            pick();
          }
        });
      });
    }

    const selected = allNodes.find((n) => n.id === state.selectedNodeId) || allNodes[0];
    const detailType =
      selected.type === "hub"
        ? nText.filterHub
        : selected.type === "origin"
          ? nText.filterOrigin
          : nText.filterMarket;

    setText("network-detail-type", detailType);
    setText("network-detail-title", selected.name[state.lang]);
    setText("network-detail-desc", selected.desc[state.lang]);

    const listWrap = document.getElementById("network-node-list");
    if (listWrap) {
      listWrap.innerHTML = visibleNodes
        .map(
          (n) => `
        <button type="button" class="network-node-item ${n.id === state.selectedNodeId ? "active" : ""}" data-list-node="${n.id}">
          <span>${esc(n.name[state.lang])}</span>
          <span>→</span>
        </button>`
        )
        .join("");

      listWrap.querySelectorAll("[data-list-node]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedNodeId = btn.dataset.listNode;
          renderNetwork();
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Insights / 12-Article CMS Library
     ------------------------------------------------------------------------ */
  function renderCategoryStrip() {
    const strip = document.getElementById("cat-strip");
    if (!strip) return;
    strip.innerHTML = cms()
      .categories.map(
        (c) =>
          `<button type="button" class="cat-btn ${state.articleCat === c.id ? "active" : ""}" data-cat="${c.id}">${esc(c.label[state.lang])}</button>`
      )
      .join("");

    strip.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.articleCat = btn.dataset.cat;
        renderCategoryStrip();
        triggerInsightsShimmer(420);
      });
    });
  }

  function renderInsightsShell() {
    const ins = t().insights;
    setText("insights-eyebrow", ins.eyebrow);
    setText("insights-title", ins.title);
    setText("insights-subtitle", ins.subtitle);
    setText("btn-shimmer-demo", t().cta.previewLoading);
    setText("btn-view-grid", ins.viewModeGrid);
    setText("btn-view-compact", ins.viewModeCompact);
    const searchInput = document.getElementById("article-search");
    if (searchInput) searchInput.placeholder = ins.searchPlaceholder;
    renderCategoryStrip();
  }

  function getFilteredArticles() {
    const q = state.articleQuery.trim().toLowerCase();
    return cms().articles.filter((a) => {
      const catOk = state.articleCat === "all" || a.category === state.articleCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${a.title[state.lang]} ${a.excerpt[state.lang]} ${a.category}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderArticles() {
    if (state.articlesLoading) {
      renderArticleSkeletons(6);
      return;
    }
    const ins = t().insights;
    const filtered = getFilteredArticles();
    const countEl = document.getElementById("articles-count");
    if (countEl) countEl.textContent = `${filtered.length} ${ins.countSuffix}`;

    const grid = document.getElementById("articles-grid");
    if (!grid) return;
    grid.className = "articles-grid" + (state.articleView === "compact" ? " compact" : "");

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>${esc(ins.emptyTitle)}</h3>
          <p style="color:var(--ink-muted);margin:0.5rem 0 1.25rem;">${esc(ins.emptyDesc)}</p>
          <button type="button" class="btn btn-secondary-light btn-sm" id="reset-article-filter">${esc(t().cta.resetFilter)}</button>
        </div>`;
      document.getElementById("reset-article-filter")?.addEventListener("click", () => {
        state.articleCat = "all";
        state.articleQuery = "";
        const s = document.getElementById("article-search");
        if (s) s.value = "";
        renderCategoryStrip();
        renderArticles();
      });
      return;
    }

    grid.innerHTML = filtered
      .map((a) => {
        const catObj = cms().categories.find((c) => c.id === a.category);
        const catLabel = catObj ? catObj.label[state.lang] : a.category;
        return `
        <article class="article-card card-hover" data-article-id="${a.id}" tabindex="0" role="button">
          <div class="article-thumb">
            <img src="${getImg(a.imageKey)}" alt="${esc(a.title[state.lang])}" loading="lazy" />
          </div>
          <div class="article-body">
            <div class="article-meta">
              <span class="article-cat-tag">${esc(catLabel)}</span>
              <span>${a.readTime} ${esc(ins.minRead)}</span>
            </div>
            <h3>${esc(a.title[state.lang])}</h3>
            <p class="article-excerpt">${esc(a.excerpt[state.lang])}</p>
            <div class="article-footer">
              <span>${esc(t().cta.readArticle)}</span>
              <span class="read-arrow">→</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-article-id]").forEach((card) => {
      const open = () => openArticleModal(card.dataset.articleId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openArticleModal(articleId) {
    const a = cms().articles.find((x) => x.id === articleId);
    if (!a) return;
    const ins = t().insights;
    const author = cms().authors.find((au) => au.id === a.authorId);
    const catObj = cms().categories.find((c) => c.id === a.category);
    const related = (a.related || [])
      .map((id) => cms().articles.find((x) => x.id === id))
      .filter(Boolean);

    const dialog = document.getElementById("modal-dialog");
    if (dialog) {
      dialog.innerHTML = `
        <img class="modal-hero-img" src="${getImg(a.imageKey)}" alt="${esc(a.title[state.lang])}" />
        <div class="modal-content">
          <div class="modal-close-row">
            <span class="status-tag roadmap" style="margin:0;">${esc(catObj ? catObj.label[state.lang] : a.category)}</span>
            <button type="button" class="btn btn-secondary-light btn-sm" id="modal-close-btn">${esc(t().cta.close)} ✕</button>
          </div>
          <h2>${esc(a.title[state.lang])}</h2>
          <div class="modal-meta">
            <span><strong>${esc(ins.writtenBy)}:</strong> ${esc(author ? author.name[state.lang] : "MAJA")}</span>
            <span><strong>${esc(ins.published)}:</strong> ${esc(a.date)}</span>
            <span>${a.readTime} ${esc(ins.minRead)}</span>
          </div>
          <div class="takeaways-box">
            <h4>${esc(ins.keyTakeaways)}</h4>
            <ul class="check-list">
              ${a.takeaways[state.lang].map((k) => `<li><span class="check-dot"></span><span>${esc(k)}</span></li>`).join("")}
            </ul>
          </div>
          ${a.sections[state.lang]
            .map(
              (sec) => `
            <div class="article-section-block">
              <h3>${esc(sec.h)}</h3>
              <p>${esc(sec.p)}</p>
            </div>`
            )
            .join("")}
          <p style="font-size:0.78rem;color:var(--silver-dark);background:var(--surface);padding:0.85rem;border-radius:8px;">
            ${esc(ins.modalNote)}
          </p>
          ${
            related.length
              ? `<div class="related-row">
                   <h4>${esc(ins.relatedArticles)}</h4>
                   <div class="related-chips">
                     ${related
                       .map(
                         (r) => `
                       <button type="button" class="related-chip" data-open-related="${r.id}">
                         <strong>${esc(r.title[state.lang])}</strong>
                         <span>${r.readTime} ${esc(ins.minRead)} →</span>
                       </button>`
                       )
                       .join("")}
                   </div>
                 </div>`
              : ""
          }
        </div>`;
      dialog.scrollTop = 0;
      dialog.querySelector("#modal-close-btn")?.addEventListener("click", closeArticleModal);
      dialog.querySelectorAll("[data-open-related]").forEach((btn) => {
        btn.addEventListener("click", () => openArticleModal(btn.dataset.openRelated));
      });
    }

    const backdrop = document.getElementById("article-modal");
    if (backdrop) {
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  }

  function closeArticleModal() {
    const backdrop = document.getElementById("article-modal");
    if (backdrop) {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  }

  /* ------------------------------------------------------------------------
     Partnership & Conversion Forms (Buyer Inquiry + Supplier Partnership)
     ------------------------------------------------------------------------ */
  function renderPartnership() {
    const p = t().partnership;
    setText("partner-eyebrow", p.eyebrow);
    setText("partner-title", p.title);
    setText("partner-subtitle", p.subtitle);
    setText("partner-buyer-title", p.buyerTitle);
    setText("partner-buyer-desc", p.buyerDesc);
    setText("partner-supplier-title", p.supplierTitle);
    setText("partner-supplier-desc", p.supplierDesc);
    setText("partner-buyer-btn", t().cta.buyerInquiry);
    setText("partner-supplier-btn", t().cta.supplierJoin);

    const bp = document.getElementById("partner-buyer-points");
    if (bp) {
      bp.innerHTML = p.buyerPoints
        .map((x) => `<li><span class="check-dot"></span><span>${esc(x)}</span></li>`)
        .join("");
    }
    const sp = document.getElementById("partner-supplier-points");
    if (sp) {
      sp.innerHTML = p.supplierPoints
        .map((x) => `<li><span class="check-dot green"></span><span>${esc(x)}</span></li>`)
        .join("");
    }
  }

  function renderContactForms() {
    const c = t().contact;
    setText("contact-eyebrow", c.eyebrow);
    setText("contact-title", c.title);
    setText("contact-subtitle", c.subtitle);
    setText("contact-direct-title", c.directCardTitle);
    setText("contact-direct-desc", c.directCardDesc);
    setText("contact-nib-title", c.nibNoteTitle);
    setText("tab-buyer-btn", c.tabBuyer);
    setText("tab-supplier-btn", c.tabSupplier);

    document.getElementById("tab-buyer-btn")?.classList.toggle("active", state.formTab === "buyer");
    document.getElementById("tab-supplier-btn")?.classList.toggle("active", state.formTab === "supplier");

    const mount = document.getElementById("form-mount");
    if (!mount) return;

    if (state.formTab === "buyer") {
      const f = c.buyerFields;
      mount.innerHTML = `
        <form id="maja-inquiry-form" novalidate>
          <div class="form-grid">
            <div class="field">
              <label for="b-company">${esc(f.company)} *</label>
              <input id="b-company" required placeholder="${esc(f.companyPh)}" />
            </div>
            <div class="field">
              <label for="b-contact">${esc(f.contactPerson)} *</label>
              <input id="b-contact" required placeholder="${esc(f.contactPh)}" />
            </div>
            <div class="field">
              <label for="b-email">${esc(f.email)} *</label>
              <input id="b-email" type="email" required placeholder="${esc(f.emailPh)}" />
            </div>
            <div class="field">
              <label for="b-product">${esc(f.product)} *</label>
              <input id="b-product" required placeholder="${esc(f.productPh)}" />
            </div>
            <div class="field">
              <label for="b-qty">${esc(f.quantity)} *</label>
              <input id="b-qty" required placeholder="${esc(f.quantityPh)}" />
            </div>
            <div class="field">
              <label for="b-dest">${esc(f.destination)} *</label>
              <input id="b-dest" required placeholder="${esc(f.destinationPh)}" />
            </div>
            <div class="field full">
              <label for="b-price">${esc(f.targetPrice)}</label>
              <input id="b-price" placeholder="${esc(f.targetPricePh)}" />
            </div>
            <div class="field full">
              <label for="b-specs">${esc(f.specs)}</label>
              <textarea id="b-specs" placeholder="${esc(f.specsPh)}"></textarea>
            </div>
          </div>
          <div style="margin-top:1.25rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
            <button type="submit" class="btn btn-primary">${esc(c.submitBuyer)} <span class="btn-arrow">→</span></button>
          </div>
          <p class="form-note">${esc(c.privacyNote)}</p>
        </form>
        <div id="form-result-slot"></div>`;
    } else {
      const f = c.supplierFields;
      mount.innerHTML = `
        <form id="maja-inquiry-form" novalidate>
          <div class="form-grid">
            <div class="field">
              <label for="s-company">${esc(f.company)} *</label>
              <input id="s-company" required placeholder="${esc(f.companyPh)}" />
            </div>
            <div class="field">
              <label for="s-category">${esc(f.category)} *</label>
              <select id="s-category">
                ${c.categories.map((cat) => `<option value="${esc(cat)}">${esc(cat)}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="s-capacity">${esc(f.capacity)} *</label>
              <input id="s-capacity" required placeholder="${esc(f.capacityPh)}" />
            </div>
            <div class="field">
              <label for="s-location">${esc(f.location)} *</label>
              <input id="s-location" required placeholder="${esc(f.locationPh)}" />
            </div>
            <div class="field full">
              <label for="s-contact">${esc(f.contact)} *</label>
              <input id="s-contact" required placeholder="${esc(f.contactPh)}" />
            </div>
            <div class="field full">
              <label for="s-supporting">${esc(f.supporting)}</label>
              <textarea id="s-supporting" placeholder="${esc(f.supportingPh)}"></textarea>
            </div>
          </div>
          <div style="margin-top:1.25rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
            <button type="submit" class="btn btn-primary">${esc(c.submitSupplier)} <span class="btn-arrow">→</span></button>
          </div>
          <p class="form-note">${esc(c.privacyNote)}</p>
        </form>
        <div id="form-result-slot"></div>`;
    }

    document.getElementById("maja-inquiry-form")?.addEventListener("submit", handleFormSubmit);
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const c = t().contact;
    let summary = "";
    if (state.formTab === "buyer") {
      summary = [
        "[MAJA — BUYER INQUIRY]",
        `Company: ${document.getElementById("b-company").value.trim()}`,
        `Contact Person: ${document.getElementById("b-contact").value.trim()}`,
        `Email: ${document.getElementById("b-email").value.trim()}`,
        `Product: ${document.getElementById("b-product").value.trim()}`,
        `Quantity: ${document.getElementById("b-qty").value.trim()}`,
        `Destination: ${document.getElementById("b-dest").value.trim()}`,
        `Target Price: ${document.getElementById("b-price").value.trim() || "-"}`,
        `Specs: ${document.getElementById("b-specs").value.trim() || "-"}`
      ].join("\n");
    } else {
      summary = [
        "[MAJA — SUPPLIER PARTNERSHIP]",
        `Company/Supplier: ${document.getElementById("s-company").value.trim()}`,
        `Category: ${document.getElementById("s-category").value}`,
        `Capacity: ${document.getElementById("s-capacity").value.trim()}`,
        `Location: ${document.getElementById("s-location").value.trim()}`,
        `Contact: ${document.getElementById("s-contact").value.trim()}`,
        `Supporting Info: ${document.getElementById("s-supporting").value.trim() || "-"}`
      ].join("\n");
    }

    const slot = document.getElementById("form-result-slot");
    if (slot) {
      slot.innerHTML = `
        <div class="form-result">
          <h4>${esc(c.successTitle)}</h4>
          <p style="margin:0;font-size:0.86rem;color:var(--ink-muted);">${esc(c.successDesc)}</p>
          <pre id="summary-pre">${esc(summary)}</pre>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <a href="${waUrl(summary)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              ${esc(t().cta.sendWhatsApp)} (628557320054)
            </a>
            <button type="button" class="btn btn-secondary-light btn-sm" id="copy-summary-btn">${esc(c.copySummary)}</button>
          </div>
        </div>`;

      document.getElementById("copy-summary-btn")?.addEventListener("click", (ev) => {
        const btn = ev.currentTarget;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(summary).catch(() => {});
        }
        btn.textContent = c.copied;
        setTimeout(() => {
          btn.textContent = c.copySummary;
        }, 1800);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Footer
     ------------------------------------------------------------------------ */
  function renderFooter() {
    const f = t().footer;
    const n = t().nav;
    const a = t().about;
    setText("footer-desc", f.desc);
    setText("footer-nav-col", f.navCol);
    setText("footer-legal-col", f.legalCol);
    setText("footer-connect-col", f.connectCol);
    setText("footer-rights", `© ${new Date().getFullYear()} MAJA. ${f.rights}`);
    setText("footer-blueprint", f.blueprintNote);

    const navEl = document.getElementById("footer-nav-links");
    if (navEl) {
      navEl.innerHTML = [
        ["#about", n.about],
        ["#solutions", n.solutions],
        ["#industries", n.industries],
        ["#network", n.network],
        ["#insights", n.insights],
        ["#partnership", n.partnership],
        ["#contact", n.contact]
      ]
        .map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`)
        .join("");
    }

    const legalEl = document.getElementById("footer-legal-links");
    if (legalEl) {
      const nibColor = cfg().nib ? "#FFFFFF" : "#FFD180";
      legalEl.innerHTML = `
        <li style="font-size:0.86rem;"><strong>${esc(a.nibLabel)}:</strong><br/><span style="color:${nibColor};font-weight:${cfg().nib ? "600" : "400"};">${esc(cfg().nib || a.nibPending)}</span></li>
        <li style="font-size:0.86rem;"><strong>${esc(a.locationLabel)}:</strong><br/>${esc(a.locationValue)}</li>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Full Re-Render
     ------------------------------------------------------------------------ */
  function renderAll(withShimmer = false) {
    updateSeo();
    renderNav();
    renderHero();
    renderAbout();
    renderSolutions();
    renderIndustries();
    renderNetwork();
    renderInsightsShell();
    renderPartnership();
    renderContactForms();
    renderFooter();
    if (withShimmer) {
      triggerInsightsShimmer(650);
    } else {
      renderArticles();
    }
  }

  /* ------------------------------------------------------------------------
     Global Effects: Ripple, Scroll Reveal, Header Shadow, Parallax
     ------------------------------------------------------------------------ */
  function bindEffects() {
    // Button ripple animation
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn");
      if (!btn || btn.classList.contains("btn-ghost") || prefersReducedMotion()) return;
      const rect = btn.getBoundingClientRect();
      const span = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      span.className = "btn-ripple";
      span.style.width = span.style.height = `${size}px`;
      span.style.left = `${e.clientX - rect.left - size / 2}px`;
      span.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(span);
      setTimeout(() => span.remove(), 620);
    });

    // Header scrolled state + subtle hero parallax
    const header = document.getElementById("site-header");
    const heroImg = document.getElementById("hero-bg-img");
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          header?.classList.toggle("scrolled", y > 24);
          if (heroImg && !prefersReducedMotion() && y < 1000) {
            heroImg.style.setProperty("--parallax-y", `${(y * 0.14).toFixed(1)}px`);
          }
          ticking = false;
        });
      },
      { passive: true }
    );

    // Scroll reveal IntersectionObserver
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !prefersReducedMotion()) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("visible");
              obs.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      reveals.forEach((r) => obs.observe(r));
    } else {
      reveals.forEach((r) => r.classList.add("visible"));
    }
  }

  /* ------------------------------------------------------------------------
     Init & Event Bindings
     ------------------------------------------------------------------------ */
  function init() {
    // Support initial language hash like #/en or #/zh
    const hash = window.location.hash;
    if (hash === "#/en") state.lang = "en";
    else if (hash === "#/zh") state.lang = "zh";

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.lang;
        if (!next || next === state.lang) return;
        state.lang = next;
        renderAll(true);
      });
    });

    // Mobile drawer toggle
    const menuBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    menuBtn?.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer?.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-drawer]")) {
        drawer.classList.remove("open");
        menuBtn?.setAttribute("aria-expanded", "false");
      }
    });

    // Insights search
    let searchDebounce = null;
    document.getElementById("article-search")?.addEventListener("input", (e) => {
      state.articleQuery = e.target.value;
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => triggerInsightsShimmer(320), 220);
    });

    // Shimmer preview button
    document.getElementById("btn-shimmer-demo")?.addEventListener("click", () => {
      triggerInsightsShimmer(1350);
    });

    // View mode toggle
    document.getElementById("btn-view-grid")?.addEventListener("click", () => {
      state.articleView = "grid";
      document.getElementById("btn-view-grid").classList.add("active");
      document.getElementById("btn-view-compact").classList.remove("active");
      renderArticles();
    });
    document.getElementById("btn-view-compact")?.addEventListener("click", () => {
      state.articleView = "compact";
      document.getElementById("btn-view-compact").classList.add("active");
      document.getElementById("btn-view-grid").classList.remove("active");
      renderArticles();
    });

    // Partnership CTAs switch form tab
    document.getElementById("partner-buyer-btn")?.addEventListener("click", () => {
      state.formTab = "buyer";
      renderContactForms();
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("partner-supplier-btn")?.addEventListener("click", () => {
      state.formTab = "supplier";
      renderContactForms();
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });

    // Contact form tabs
    document.getElementById("tab-buyer-btn")?.addEventListener("click", () => {
      state.formTab = "buyer";
      renderContactForms();
    });
    document.getElementById("tab-supplier-btn")?.addEventListener("click", () => {
      state.formTab = "supplier";
      renderContactForms();
    });

    // Modal backdrop & Escape close
    document.getElementById("article-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "article-modal") closeArticleModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeArticleModal();
    });

    bindEffects();
    renderAll(true);
    startProcessLoop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

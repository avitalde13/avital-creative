/* Renders the whole site from window.SITE_CONFIG (config.js). */
(() => {
  const C = window.SITE_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lang = localStorage.getItem("lang") || C.defaultLang || "he";

  const t = (v) => (v == null ? "" : typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.he ?? "" : v);
  const get = (path) => path.split(".").reduce((o, k) => o?.[k], C);
  const rich = (txt) => esc(txt).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); // **מודגש**
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const el = (html) => { const d = document.createElement("template"); d.innerHTML = html.trim(); return d.content.firstElementChild; };

  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8.6H3.8V20h3.1V8.6ZM5.3 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.2 13.4c0-3-1.6-4.9-4.2-4.9a3.6 3.6 0 0 0-3.2 1.8V8.6H9.8V20h3.1v-6c0-1.5.6-2.7 2.1-2.7s2 1.1 2 2.8V20h3.2v-6.6Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.8 2 2 0 0 1 3.1 1.6h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.4a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  };

  /* ---------- simple bindings ---------- */
  function bindTexts() {
    $$("[data-bind]").forEach((n) => {
      const v = t(get(n.dataset.bind));
      if (typeof v === "string" && v.includes("**")) n.innerHTML = rich(v); // **מודגש**
      else n.textContent = v;
    });
    $$("[data-i18n]").forEach((n) => (n.textContent = t(get(n.dataset.i18n))));
  }

  function placeholder(hue, label, icon = "▶") {
    return `<div class="placeholder" style="--h:${hue ?? 330}"><div><span class="ph-icon">${icon}</span>${esc(label)}<small>9:16</small></div></div>`;
  }

  function media916(item, { autoplay = false } = {}) {
    const poster = item.poster ? `<img src="${esc(item.poster)}" alt="" loading="lazy" decoding="async">` : placeholder(item.hue, t(C.ui.placeholder));
    const video = item.video
      ? `<video muted playsinline loop preload="none" ${autoplay ? "data-autoplay" : ""} ${item.poster ? `poster="${esc(item.poster)}"` : ""} data-src="${esc(item.video)}"></video>`
      : "";
    return `<div class="media-916">${poster}${video}</div>`;
  }

  /* ---------- header / nav ---------- */
  function renderNav() {
    $(".nav-list").innerHTML = C.nav.map((n) => `<li><a href="${n.href ? esc(n.href) : "#" + n.id}"${n.highlight ? ' class="nav-cv"' : ""}>${esc(t(n.label))}</a></li>`).join("");
    const btn = $(".lang-toggle");
    btn.hidden = !C.showLangToggle;
    btn.textContent = lang === "he" ? "EN" : "עב";
  }

  /* ---------- hero phone ---------- */
  let phoneTimer;
  function renderHero() {
    const ICON_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
    const ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>';
    $("#cta-primary").innerHTML = `<span class="cta-label">${esc(t(C.hero.ctaPrimary.label))}</span><span class="cta-icon" aria-hidden="true">${ICON_DOWN}</span>`;
    $("#cta-primary").href = C.hero.ctaPrimary.href;
    const cvGo = $("#hero-cv .cv-go"); if (cvGo) cvGo.textContent = lang === "he" ? "←" : "→";
    $("#cta-secondary").innerHTML = `<span class="cta-label">${esc(t(C.hero.ctaSecondary.label))}</span><span class="cta-icon" aria-hidden="true">${ICON_CHAT}</span>`;
    $("#cta-secondary").href = C.hero.ctaSecondary.href;

    const slides = C.hero.phoneReel;
    const screen = $("#phone-screen");
    const prog = $("#phone-progress");
    screen.innerHTML = slides.map((s, k) => {
      const lazy = k > 1 ? ' loading="lazy"' : "";
      const media = s.fit === "contain" && s.poster
        ? `<div class="media-916 fit-contain"><img class="bg-blur" src="${esc(s.poster)}" alt=""${lazy}><img class="fg" src="${esc(s.poster)}" alt=""${lazy}></div>`
        : media916(s, { autoplay: true });
      return `<div class="phone-slide">${media}<p class="phone-caption">${esc(t(s.caption))}</p></div>`;
    }).join("");
    prog.innerHTML = slides.map(() => "<span><i></i></span>").join("");
    const nodes = $$(".phone-slide", screen), bars = $$("span", prog);
    let i = 0;
    clearTimeout(phoneTimer);
    const show = () => {
      nodes.forEach((n, k) => {
        n.classList.toggle("active", k === i);
        const v = $("video", n);
        if (v) { if (k === i) loadVideo(v) && v.play().catch(() => {}); else v.pause(); }
      });
      bars.forEach((b, k) => { b.className = k < i ? "done" : k === i ? "run" : ""; });
      i = (i + 1) % nodes.length;
      phoneTimer = setTimeout(show, 3500);
    };
    show();
  }

  function loadVideo(v) {
    if (v && !v.src && v.dataset.src) v.src = v.dataset.src;
    return v;
  }

  /* ---------- about ---------- */
  function renderAbout() {
    const p = $("#about-photo");
    p.innerHTML = C.about.photo ? `<img src="${esc(C.about.photo)}" alt="${esc(t(C.brand.name))}" loading="lazy">` : "A";
    const paras = C.about.paragraphs.map((x, k) => `<p class="reveal" style="--d:${k * 0.1}s">${rich(t(x))}</p>`);
    const photos = (C.about.photos || []).length ? `<div class="degree-photos reveal">${C.about.photos.map((ph, k) =>
      `<figure class="polaroid" style="--r:${[-4, 2.5, -1.5][k % 3]}deg"><img src="${esc(ph.src)}" alt="${esc(t(ph.alt))}" loading="lazy" decoding="async"><figcaption>${esc(t(ph.caption))}</figcaption></figure>`).join("")}</div>` : "";
    paras.splice(1, 0, photos); // right after the paragraph that mentions the degree
    $("#about-text").innerHTML = paras.join("");
    $("#about-highlights").hidden = !C.about.highlights?.length;
    $("#about-highlights").innerHTML = C.about.highlights.map((h) => `<li><span aria-hidden="true">${h.icon}</span>${esc(t(h.label))}</li>`).join("");
  }

  /* ---------- services ---------- */
  function renderServices() {
    $("#services-list").innerHTML = C.services.items.map((s, k) => `
      <article class="service-card glass reveal" data-tint="${s.tint}" style="--d:${k * 0.12}s">
        <div class="service-icon" aria-hidden="true">${s.icon}</div>
        <h3>${esc(t(s.title))}</h3>
        <p>${rich(t(s.text))}</p>
        <div class="tags">${(t(s.tags) || []).map((x) => `<span>${esc(x)}</span>`).join("")}</div>
        ${s.examples?.length ? `<div class="examples"><p class="ex-title">${lang === "he" ? "דוגמאות מהעבודה שלי" : "Examples of my work"}</p><ul>${s.examples.map((e) => {
          const ext = /^https?:/.test(e.url);
          return `<li><a href="${esc(e.url)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(t(e.text))} <span aria-hidden="true">${ext ? "↗" : "↓"}</span></a></li>`;
        }).join("")}</ul></div>` : ""}
      </article>`).join("");
  }

  /* ---------- work ---------- */
  let activeFilter = "all";
  function renderWork() {
    $("#work-filters").innerHTML = C.work.filters.map((f) =>
      `<button class="filter-btn" role="tab" data-filter="${f.id}" aria-selected="${f.id === activeFilter}">${esc(t(f.label))}</button>`).join("");

    $("#work-grid").innerHTML = C.work.items.map((w) => {
      const tags = w.tags.join(" ");
      if (w.type === "site") {
        const shot = w.screenshot
          ? `<img src="${esc(w.screenshot)}" alt="${esc(t(w.title))}" loading="lazy" decoding="async">`
          : placeholder(w.hue, t(C.ui.placeholderSite), "🖥️");
        return `<a class="work-card site-card" data-tags="${tags}" href="${esc(w.link || "#")}" target="_blank" rel="noopener">
          <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="site-shot">${shot}</div>
          <div class="site-info"><h3>${esc(t(w.title))}</h3><div class="meta"><span>${esc(w.client || "")}</span><span class="visit">${esc(t(C.ui.visitSite))} ↗</span></div></div>
        </a>`;
      }
      const Tag = w.link ? "a" : "article";
      const href = w.link ? ` href="${esc(w.link)}" target="_blank" rel="noopener"` : "";
      return `<${Tag} class="work-card video-card" data-tags="${tags}"${href}>
        ${w.views ? `<span class="views-badge">▶ ${esc(w.views)} <span class="sr-only">${esc(t(C.ui.views))}</span></span>` : ""}
        ${media916(w)}
        ${w.video ? '<span class="play-badge" aria-hidden="true">▶</span>' : ""}
        <div class="card-overlay"><h3>${esc(t(w.title))}</h3><div class="meta"><span>${esc(w.client || "")}</span>${w.views ? `<span>${esc(w.views)} ${esc(t(C.ui.views))}</span>` : ""}</div></div>
      </${Tag}>`;
    }).join("");
    renderProjects();
    applyFilter(false);
    bindHoverPlay();
  }

  /* ---------- sites & projects (cards with a preview square + description) ---------- */
  function renderProjects() {
    const P = C.projects || [];
    $("#projects-title").textContent = lang === "he" ? "אתרים ופרויקטים שבניתי" : "Sites & projects I built";
    $("#projects-grid").innerHTML = P.map((p, k) => {
      const cover = p.screenshot
        ? `<img src="${esc(p.screenshot)}" alt="${esc(t(p.title))}" loading="lazy" decoding="async">`
        : `<div class="proj-cover" style="--h:${p.hue ?? 330}"><span class="pc-icon">${p.icon || "✨"}</span><span class="pc-name" dir="ltr">${esc((t(p.title).split("–")[0] || "").trim())}</span></div>`;
      const links = (p.links || []).map((l, i) =>
        `<a class="pl ${i === 0 ? "pl-main" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(t(l.label))} ↗</a>`).join("");
      return `<article class="project-card reveal" style="--d:${(k % 3) * 0.08}s">
        <div class="pc-shot${p.art ? " is-art" : ""}">${p.screenshot && !p.art ? '<div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></div>' : ""}${cover}</div>
        <div class="pc-body">
          <div class="pc-top"><h3>${esc(t(p.title))}</h3><span class="pc-year" dir="ltr">${esc(p.year || "")}</span></div>
          <p>${esc(t(p.desc))}</p>
          <div class="pc-stack">${(p.stack || []).map((x) => `<span dir="ltr">${esc(x)}</span>`).join("")}</div>
          <div class="pc-links">${links || (p.note ? `<span class="pl-note">🔒 ${esc(t(p.note))}</span>` : "")}</div>
        </div>
      </article>`;
    }).join("");
  }

  function applyFilter(animate = true) {
    if (C.work.showVideoGrid === false) {
      $("#work-filters").hidden = true; $("#work-grid").hidden = true;
      const pw = $("#projects-wrap"); if (pw) pw.hidden = false;
      return;
    }
    $$(".filter-btn").forEach((b) => b.setAttribute("aria-selected", b.dataset.filter === activeFilter));
    $$(".work-card").forEach((c) => {
      const show = activeFilter === "all" || c.dataset.tags.split(" ").includes(activeFilter);
      c.classList.toggle("hidden", !show);
      if (show && animate) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
    });
    const projWrap = $("#projects-wrap");
    if (projWrap) projWrap.hidden = !(activeFilter === "all" || activeFilter === "site");
  }

  function bindHoverPlay() {
    const touch = matchMedia("(hover: none)").matches;
    $$(".video-card").forEach((card) => {
      const v = $("video", card);
      if (!v) return;
      const play = () => { loadVideo(v); v.play().then(() => card.classList.add("playing")).catch(() => {}); };
      const stop = () => { v.pause(); card.classList.remove("playing"); };
      if (touch) {
        // On phones: play while the card is mostly on screen
        new IntersectionObserver(([e]) => (e.intersectionRatio > 0.7 ? play() : stop()), { threshold: [0, 0.7] }).observe(card);
      } else {
        card.addEventListener("mouseenter", play);
        card.addEventListener("mouseleave", stop);
        card.addEventListener("focusin", play);
        card.addEventListener("focusout", stop);
      }
    });
  }

  /* ---------- campaigns ---------- */
  function renderCampaigns() {
    const F = C.campaigns.featured;
    $("#campaign-media").innerHTML = F.videos?.length
      ? `<div class="campaign-videos">${F.videos.map((v) => `
          <article class="tt-card">
            <button type="button" class="tt-facade" data-id="${esc(v.id)}" aria-label="${esc(t(v.caption))}">
              <img src="${esc(v.cover)}" alt="" loading="lazy" decoding="async">
              <span class="tt-views">▶ ${esc(v.views)}</span>
              <span class="tt-play" aria-hidden="true"></span>
              <span class="tt-caption">${esc(t(v.caption))}</span>
            </button>
          </article>`).join("")}</div>`
      : media916(F, { autoplay: true });
    const logo = $("#campaign-logo");
    logo.hidden = !F.logo;
    if (F.logo) { logo.href = F.brandLink || "#"; logo.innerHTML = `<img src="${esc(F.logo)}" alt="${esc(F.brand || "")}">`; }
    $("#campaign-tags").innerHTML = (t(F.tags) || []).map((x) => `<span>${esc(x)}</span>`).join("");
    $("#stats").hidden = !C.campaigns.stats?.length;
    $("#stats").innerHTML = C.campaigns.stats.map((s, k) => `
      <div class="stat reveal" style="--d:${k * 0.1}s">
        <span class="stat-num" data-count="${s.value}" data-suffix="${esc(s.suffix || "")}">0${esc(s.suffix || "")}</span>
        <p class="stat-label">${esc(t(s.label))}</p>
      </div>`).join("");
    const showBrands = C.campaigns.showBrands !== false && C.campaigns.brands?.length;
    $("#brands").hidden = !showBrands; $(".brands-title").hidden = !showBrands;
    $("#brands").innerHTML = C.campaigns.brands.map((b) => {
      const inner = b.logo ? `<img src="${esc(b.logo)}" alt="${esc(b.name)}" loading="lazy">` : esc(b.name);
      return b.link
        ? `<a class="brand ${b.logo ? "has-logo" : ""}" href="${esc(b.link)}" target="_blank" rel="noopener">${inner}</a>`
        : `<div class="brand ${b.logo ? "has-logo" : ""}">${inner}</div>`;
    }).join("");
  }

  function countUp(node) {
    const end = +node.dataset.count, suf = node.dataset.suffix, dur = reduceMotion ? 1 : 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      node.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- why / tools ---------- */
  function renderWhy() {
    $("#why-list").innerHTML = C.why.items.map((w, k) => `
      <article class="why-card reveal" style="--d:${k * 0.1}s">
        <div class="why-media">
          ${w.poster ? `<img src="${esc(w.poster)}" alt="" loading="lazy" decoding="async">` : ""}
          ${w.video ? `<video muted loop playsinline preload="none" data-src="${esc(w.video)}" ${w.poster ? `poster="${esc(w.poster)}"` : ""}></video>` : ""}
          <span class="why-num">0${k + 1}</span>
          <span class="why-icon" aria-hidden="true">${w.icon}</span>
        </div>
        <div class="why-body"><h3>${esc(t(w.title))}</h3><p>${esc(t(w.text))}</p></div>
      </article>`).join("");
    // play each scene only while it's on screen
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = $("video", e.target); if (!v) return;
      if (e.isIntersecting) { loadVideo(v); v.play().then(() => e.target.classList.add("playing")).catch(() => {}); }
      else v.pause();
    }), { threshold: 0.35 });
    $$(".why-card").forEach((c) => io.observe(c));
  }

  /* ---------- TikTok highlights ---------- */
  function renderTikTok() {
    const T = C.tiktok, sec = $("#tiktok");
    if (!T || !T.items?.length) { sec.hidden = true; return; }
    $("#tiktok-stats").innerHTML = (T.stats || []).map((s) =>
      `<div class="tt-stat"><b dir="ltr">${esc(s.value)}</b><span>${esc(t(s.label))}</span></div>`).join("");
    $("#tiktok-grid").innerHTML = T.items.map((v, k) => `
      <article class="tt-card reveal ${k === 0 ? "tt-featured" : ""}" style="--d:${k * 0.08}s">
        <button type="button" class="tt-facade" data-id="${esc(v.id)}" aria-label="${esc(t(v.caption))} – ${esc(v.views)} ${esc(t(C.ui.views))}">
          <img src="${esc(v.cover)}" alt="" loading="${k === 0 ? "eager" : "lazy"}" decoding="async">
          <span class="tt-views">▶ ${esc(v.views)}</span>
          ${k === 0 ? `<span class="tt-badge">🔥 ${lang === "he" ? "הכי נצפה" : "Top video"}</span>` : ""}
          <span class="tt-play" aria-hidden="true"></span>
          <span class="tt-caption">${esc(t(v.caption))}</span>
        </button>
      </article>`).join("");
    const cta = $("#tiktok-cta");
    cta.href = T.profile;
    cta.innerHTML = `<span class="tt-logo" aria-hidden="true"></span>${esc(t(T.cta))} ↗`;
  }

  // swap the cover for TikTok's official player when tapped
  document.addEventListener("click", (e) => {
    const f = e.target.closest(".tt-facade"); if (!f) return;
    const card = f.parentElement;
    card.innerHTML = `<iframe src="https://www.tiktok.com/player/v1/${f.dataset.id}?autoplay=1&description=0&music_info=0&rel=0&native_context_menu=0&closed_caption=0" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen title="TikTok video"></iframe>`;
    card.classList.add("tt-live");
  });

  function renderTools() {
    $("#tools-grid").innerHTML = C.tools.items.map((x, k) => {
      const initials = x.name.replace(/[^A-Za-z]/g, "").slice(0, 2);
      const logo = x.logo ? `<img src="${esc(x.logo)}" alt="" loading="lazy" decoding="async">` : `<b>${esc(initials)}</b>`;
      return `<li class="tool-tile reveal" style="--d:${(k % 6) * 0.06}s">
        <span class="tool-tile-logo" aria-hidden="true">${logo}</span>
        <span class="tool-tile-name" dir="ltr">${esc(x.name)}</span>
        ${x.use ? `<span class="tool-tile-use">${esc(t(x.use))}</span>` : ""}
      </li>`;
    }).join("");
  }

  /* ---------- contact ---------- */
  function renderContact() {
    const c = C.contact;
    const L = c.labels;
    const tiles = [
      c.whatsapp && { k: "whatsapp", href: `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t(c.whatsappMessage))}`, title: t(L.whatsapp), sub: t(L.whatsappSub), ext: true },
      c.email && { k: "email", href: `mailto:${c.email}?subject=${encodeURIComponent(t(c.emailSubject) || "")}&body=${encodeURIComponent(t(c.emailBody) || "")}`, title: t(L.email), sub: c.email },
      c.phone && { k: "phone", href: `tel:${c.phoneIntl || c.phone}`, title: t(L.phone), sub: c.phone },
    ].filter(Boolean);
    $("#contact-main").innerHTML = tiles.map((x) => `
      <a class="contact-tile tile-${x.k}" href="${esc(x.href)}" ${x.ext ? 'target="_blank" rel="noopener"' : ""}>
        <span class="tile-icon" aria-hidden="true">${ICONS[x.k]}</span>
        <span class="tile-title">${esc(x.title)}</span>
        <span class="tile-sub" dir="ltr">${esc(x.sub)}</span>
      </a>`).join("");
    const links = [
      ["instagram", c.instagram, "Instagram"],
      ["tiktok", c.tiktok, "TikTok"],
      ["linkedin", c.linkedin, "LinkedIn"],
      ["github", c.github, "GitHub"],
    ].filter(([, href]) => href);
    // on a computer a phone link does nothing, so copy the number; the email also gets copied as a fallback
    const toast = (msg) => {
      let n = $("#copy-toast");
      if (!n) { n = document.createElement("div"); n.id = "copy-toast"; n.className = "copy-toast"; n.setAttribute("role", "status"); document.body.append(n); }
      n.textContent = msg; n.classList.add("show"); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove("show"), 2600);
    };
    const desktop = matchMedia("(hover: hover) and (pointer: fine)").matches;
    document.querySelectorAll("#contact-main .tile-phone, #contact-main .tile-email").forEach((el) => el.addEventListener("click", (e) => {
      if (!desktop) return; // phones: let the dialer / mail app open
      const isPhone = el.classList.contains("tile-phone");
      if (isPhone) e.preventDefault();
      navigator.clipboard?.writeText(isPhone ? c.phone : c.email).catch(() => {});
      toast(t(isPhone ? c.copied.phone : c.copied.email));
    }));
    $("#socials").innerHTML = links.map(([k, href, label]) =>
      `<li><a href="${esc(href)}" ${k !== "email" ? 'target="_blank" rel="noopener"' : ""} aria-label="${label}">${ICONS[k]}</a></li>`).join("");
  }

  function bindForm() {
    const form = $("#contact-form"); if (!form) return; // the form was removed from the page
    const status = $(".form-status", form), btn = $("button[type=submit]", form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let ok = true;
      $$("input, textarea", form).forEach((f) => {
        const valid = f.checkValidity() && f.value.trim();
        f.setAttribute("aria-invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) { $("[aria-invalid=true]", form).focus(); return; }
      const data = Object.fromEntries(new FormData(form));
      const F = C.contact.form;
      if (!C.contact.formEndpoint) {
        const body = `${data.message}\n\n— ${data.name} (${data.email})`;
        location.href = `mailto:${C.contact.email}?subject=${encodeURIComponent("פנייה מהאתר – " + data.name)}&body=${encodeURIComponent(body)}`;
        return;
      }
      btn.disabled = true; btn.textContent = t(F.sending);
      try {
        const r = await fetch(C.contact.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw 0;
        status.className = "form-status ok"; status.textContent = t(F.success); form.reset();
      } catch { status.className = "form-status err"; status.textContent = t(F.error); }
      btn.disabled = false; btn.textContent = t(F.submit);
    });
  }

  /* ---------- AI host bubble ----------
     Each chapter plays its video with sound. If a chapter also has "audio",
     the video is muted and loops while that audio file is the voice. */
  let hostIdx = 0;
  const hostAudio = new Audio();
  hostAudio.preload = "none";
  const hostMedia = () => (C.host.chapters[hostIdx].audio ? hostAudio : $("#host-video"));

  function renderHost() {
    const H = C.host;
    const root = $("#host");
    if (!H || !H.enabled || !H.chapters?.length) { root.hidden = true; return; }
    root.hidden = false;
    $("#host-label").textContent = t(H.label);
    $("#host-hint").textContent = t(H.hint);
    $("#host-bubble").setAttribute("aria-label", t(H.hint));
    const chips = H.chapters.map((c, k) =>
      `<button type="button" class="host-chip" data-k="${k}">${esc(t(c.label))}</button>`).join("");
    $("#host-chapters").innerHTML = chips;
    // the big copy in the About section
    $("#ah-chips").innerHTML = chips;
    $("#ah-hint").textContent = t(H.hint);
    $("#ah-tag").textContent = t(H.label);
    $("#ah-stage").setAttribute("aria-label", t(H.hint));
    setChapter(hostIdx, false);
  }

  function setChapter(k, autoplay) {
    const H = C.host, ch = H.chapters[k], v = $("#host-video");
    v.pause(); hostAudio.pause();
    hostIdx = k;
    v.poster = ch.poster || H.poster || "";
    const still = $("#host-still"); if (still && (H.poster || ch.poster)) still.src = ch.poster || H.poster;
    v.src = ch.video;
    v.muted = !!ch.audio;
    v.loop = !!ch.audio;
    if (ch.audio) hostAudio.src = ch.audio; else hostAudio.removeAttribute("src");
    $("#host-caption").textContent = t(ch.transcript);
    $("#ah-caption").textContent = t(ch.transcript);
    const av = $("#ah-video"); if (av && av.getAttribute("src") !== ch.video) av.src = ch.video;
    $$(".host-chip").forEach((b, i) => b.setAttribute("aria-pressed", i === k));
    if (autoplay) playHost();
  }

  function playHost() {
    const v = $("#host-video"), m = hostMedia();
    if (m.ended) m.currentTime = 0;
    if (m === hostAudio) v.play().catch(() => {});
    else v.muted = false;
    m.play().catch(() => {});
  }
  function pauseHost() { $("#host-video").pause(); hostAudio.pause(); }

  function bindHost() {
    const root = $("#host"), v = $("#host-video"), toggle = $("#host-play"), bubble = $("#host-bubble");
    const sync = () => {
      const m = hostMedia(), playing = !m.paused && !m.ended;
      root.classList.toggle("is-playing", playing);
      toggle.setAttribute("aria-label", playing ? "Pause" : "Play");
      toggle.textContent = playing ? "❚❚" : "▶";
      window.CafeMusic?.duck(playing); // quieter music while she talks
      // mirror the state on the big character in "About"
      const about = $("#about-host"), av = $("#ah-video");
      about.classList.toggle("is-playing", playing);
      about.classList.toggle("has-played", playing || about.classList.contains("has-played"));
      $("#ah-play").textContent = playing ? "❚❚" : "▶";
      if (playing) av.play().catch(() => {}); else av.pause();
    };
    const toggleHost = () => { root.classList.add("open"); hostMedia().paused ? playHost() : pauseHost(); };
    bubble.addEventListener("click", toggleHost);
    toggle.addEventListener("click", (e) => { e.stopPropagation(); toggleHost(); });
    // ✕ only minimizes the host to a small tab; tapping the tab brings her back
    $("#host-close").addEventListener("click", (e) => { e.stopPropagation(); pauseHost(); root.classList.remove("open", "peek"); root.classList.add("minimized"); });
    $("#host-reopen").addEventListener("click", () => { root.classList.remove("minimized"); root.classList.add("peek"); });
    // big character in "About": plays the same voice without opening the floating one
    $("#ah-stage").addEventListener("click", () => { hostMedia().paused ? playHost() : pauseHost(); });
    $("#ah-chips").addEventListener("click", (e) => {
      const b = e.target.closest(".host-chip"); if (!b) return;
      setChapter(+b.dataset.k, true);
    });
    $("#host-chapters").addEventListener("click", (e) => {
      const b = e.target.closest(".host-chip"); if (!b) return;
      root.classList.add("open"); setChapter(+b.dataset.k, true);
    });
    const onEnded = (e) => {
      if (e.target !== hostMedia()) return;
      if (hostIdx < C.host.chapters.length - 1) setChapter(hostIdx + 1, true);
      else { root.classList.remove("open"); setChapter(0, false); }
      sync();
    };
    const onTime = (e) => {
      const m = hostMedia(); if (e.target !== m) return;
      $("#host-progress").style.setProperty("--p", m.duration ? m.currentTime / m.duration : 0);
    };
    [v, hostAudio].forEach((m) => {
      m.addEventListener("play", sync); m.addEventListener("pause", sync);
      m.addEventListener("ended", onEnded); m.addEventListener("timeupdate", onTime);
    });
    // entrance: show the greeting for a few seconds, then shrink to just the bubble
    setTimeout(() => root.classList.add("ready", "peek"), 1200);
    setTimeout(() => root.classList.remove("peek"), 9000);
    root.addEventListener("mouseenter", () => root.classList.add("peek"));
    root.addEventListener("mouseleave", () => root.classList.remove("peek"));
    // tuck the greeting away as soon as the visitor starts scrolling, so it never sits on the content
    let peekTimer;
    addEventListener("scroll", () => {
      root.classList.toggle("compact", scrollY > 300 && !root.classList.contains("open"));
      if (root.classList.contains("open")) return;
      root.classList.remove("peek"); clearTimeout(peekTimer);
    }, { passive: true });
  }

  /* ---------- interactions ---------- */
  function observeReveals() {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      if (e.target.matches("[data-count]")) countUp(e.target);
      io.unobserve(e.target);
    }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal:not(.in)").forEach((n) => io.observe(n));
  }

  function bindHeader() {
    const header = $(".site-header");
    const onScroll = () => header.classList.toggle("scrolled", scrollY > 30);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    const menuBtn = $(".menu-toggle"), nav = $("#nav");
    const close = () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
    menuBtn.addEventListener("click", () => {
      const open = !nav.classList.contains("open");
      nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : "";
    });
    nav.addEventListener("click", (e) => e.target.closest("a") && close());
    addEventListener("keydown", (e) => e.key === "Escape" && close());

    // active link
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) $$(".nav-list a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    C.nav.forEach((n) => { const s = n.id && document.getElementById(n.id); s && io.observe(s); });

    $(".lang-toggle").addEventListener("click", () => { lang = lang === "he" ? "en" : "he"; localStorage.setItem("lang", lang); renderAll(); });
    $("#work-filters").addEventListener("click", (e) => {
      const b = e.target.closest(".filter-btn"); if (!b) return;
      activeFilter = b.dataset.filter; applyFilter(true);
    });
  }

  function bindCursor() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || reduceMotion) return;
    document.body.classList.add("has-cursor");
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; document.body.classList.add("cursor-on"); dot.style.transform = `translate(${x - 4}px, ${y - 4}px)`; });
    document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-on"));
    addEventListener("mousedown", () => ring.classList.add("is-down"));
    addEventListener("mouseup", () => ring.classList.remove("is-down"));
    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("a, button, .work-card, .tool, .brand, #host-bubble");
      ring.classList.toggle("is-hover", !!target);
      ring.classList.toggle("is-play", !!e.target.closest(".video-card, #host-bubble"));
    });
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    dot.style.transform = "translate(-100px,-100px)";
    loop();
  }

  function renderAll() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
    bindTexts(); renderNav(); renderHero(); renderAbout(); renderServices(); renderWork();
    renderTikTok(); renderCampaigns(); renderWhy(); renderTools(); renderContact(); renderHost();
    $$(".reveal").forEach((n) => n.classList.remove("in"));
    requestAnimationFrame(observeReveals);
  }

  /* ---------- café background music toggle ---------- */
  function bindMusic() {
    const btn = $("#music-toggle"); if (!btn || !window.CafeMusic) return;
    const label = (on) => lang === "he" ? (on ? "השתקת מוזיקת הרקע" : "הפעלת מוזיקת רקע") : (on ? "Mute background music" : "Play background music");
    const set = (on) => { btn.setAttribute("aria-pressed", on); btn.classList.toggle("on", on); btn.classList.toggle("playing", on && CafeMusic.playing); if (CafeMusic.playing) btn.classList.remove("armed"); btn.setAttribute("aria-label", label(on)); };
    btn.addEventListener("click", async () => {
      disarm();
      if (CafeMusic.playing) { CafeMusic.stop(); set(false); localStorage.setItem("music", "off"); }
      else { await CafeMusic.start(); set(true); localStorage.setItem("music", "on"); }
    });
    // Music is on by default. Browsers only allow sound after the visitor interacts,
    // so it starts on the first click / tap / key press anywhere (unless they turned it off before).
    const EVENTS = ["pointerdown", "touchstart", "touchend", "click", "keydown"];
    const firstTouch = async (e) => {
      if (e.target.closest && e.target.closest("#music-toggle")) return; // the button handles itself
      disarm();
      try { await CafeMusic.start(); set(true); } catch (_) {}
    };
    function disarm() { EVENTS.forEach((ev) => removeEventListener(ev, firstTouch, true)); }
    if (localStorage.getItem("music") !== "off") {
      // some browsers allow sound right away (e.g. sites the visitor already played sound on)
      if (CafeMusic.tryAutoStart()) { set(true); return; }
      set(true); btn.classList.add("armed"); // otherwise it starts on the very first touch
      EVENTS.forEach((ev) => addEventListener(ev, firstTouch, { capture: true, passive: true }));
    }
  }

  renderAll();
  bindHeader(); bindMusic(); bindForm(); bindCursor(); bindHost();
})();

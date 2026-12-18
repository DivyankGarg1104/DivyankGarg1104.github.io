/* Builds the page from content.js and runs the scroll story. You shouldn't need to edit this. */
(function () {
  "use strict";
  const D = window.PORTFOLIO, P = D.profile;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const visible = (a) => (a || []).filter((x) => !x.hidden);
  const tags = (t) => (t && t.length ? `<ul class="tags">${t.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
  const pad = (n) => String(n).padStart(2, "0");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const icon = {
    ext: '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>'
  };

  /* ================= RENDER ================= */
  $$("[data-bind]").forEach((el) => { const v = P[el.dataset.bind]; if (v) el.textContent = v; else el.remove(); });
  $("#year").textContent = new Date().getFullYear();

  // Hero buttons
  const acts = [`<a class="btn btn--primary magnet" href="#experience">See my work</a>`];
  if (P.resume) acts.push(`<a class="btn magnet" id="resume-btn" href="${esc(P.resume)}" target="_blank" rel="noopener">Resume ${icon.down}</a>`);
  if (P.linkedin) acts.push(`<a class="btn magnet" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ${icon.ext}</a>`);
  if (P.github) acts.push(`<a class="btn magnet" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub ${icon.ext}</a>`);
  $("#hero-actions").innerHTML = acts.join("");
  if (P.resume && location.protocol.startsWith("http")) {
    fetch(P.resume, { method: "HEAD" }).then((r) => { if (!r.ok) $("#resume-btn")?.remove(); }).catch(() => $("#resume-btn")?.remove());
  }

  // Stats
  $("#stats").innerHTML = (D.stats || []).map((s) => `
    <li class="stat fx">
      <p class="stat__num"><span class="grad" data-count="${s.value}" data-dec="${s.decimals || 0}">${s.value}</span><span class="grad">${esc(s.suffix)}</span></p>
      <p class="stat__label">${esc(s.label)}</p>
    </li>`).join("");

  // About + photo
  const A = D.about;
  $("#about-body").innerHTML = `
    <p class="eyebrow">About me</p>
    <p class="about__lead split-lines">${esc(A.summary[0])}</p>
    ${A.summary.slice(1).map((p) => `<p class="about__p">${esc(p)}</p>`).join("")}
    <blockquote class="about__quote fx"><p>${esc(A.philosophy)}</p><span>${esc(A.approach)}</span></blockquote>
    <h3 class="minor">Where I'm headed</h3>
    <p class="about__p">${esc(A.vision)}</p>
    <ul class="mission">${A.mission.map((m) => `<li class="fx">${esc(m)}</li>`).join("")}</ul>`;
  const about = $("#about"), photo = $("#photo");
  $("#profile-body").innerHTML = `
    <h3 class="profile__name">${esc(P.name)}</h3>
    <p class="profile__role">${esc(P.role)}</p>
    <p class="profile__meta">${esc(P.location)}</p>
    <p class="profile__open"><i></i>${esc(P.openTo)}</p>
    <ul class="profile__facts">
      <li><span>Experience</span>ZS Associates</li>
      <li><span>Education</span>SRM Institute of Science and Technology</li>
      <li><span>Building</span>CronHire</li>
    </ul>
    <div class="profile__links">
      ${P.linkedin ? `<a class="btn btn--primary" href="${esc(P.linkedin)}" target="_blank" rel="noopener">Connect on LinkedIn ${icon.ext}</a>` : ""}
      ${P.github ? `<a class="btn" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub ${icon.ext}</a>` : ""}
    </div>`;
  if (P.photo) {
    photo.addEventListener("error", () => { about.classList.add("no-photo"); window.ScrollTrigger && ScrollTrigger.refresh(); });
    photo.src = P.photo;
  } else about.classList.add("no-photo");

  // Experience slides
  const slides = [];
  visible(D.experience).forEach((e) => {
    slides.push(`
      <article class="slide slide--lead">
        <p class="slide__tag">${esc(e.type)}</p>
        <h3 class="lead__role">${esc(e.role)}</h3>
        <p class="lead__org">${esc(e.org)}</p>
        <p class="lead__dates">${esc(e.dates)}, ${esc(e.location)}</p>
        ${e.engagements ? `<p class="lead__sum">${esc(e.summary)}</p>` : ""}
      </article>`);
    if (e.engagements) {
      e.engagements.forEach((g) => slides.push(`
        <article class="slide">
          <div class="slide__meta"><span class="slide__tag">${esc(e.org)}</span><span>${esc(e.dates)}</span></div>
          <p class="slide__client">${esc(g.client)}</p>
          <h3 class="slide__title">${esc(g.title)}</h3>
          <ul class="slide__pts">${g.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          ${tags(g.tech)}
        </article>`));
    } else {
      slides.push(`
        <article class="slide">
          <div class="slide__meta"><span class="slide__tag">${esc(e.org)}</span><span>${esc(e.dates)}</span></div>
          <p class="slide__client">What I did</p>
          <h3 class="slide__title">${esc(e.summary)}</h3>
          <ul class="slide__pts">${(e.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          ${tags(e.tech)}
        </article>`);
    }
  });
  $("#exp-track").innerHTML = slides.join("");
  $("#exp-total").textContent = pad(slides.length);

  // Projects
  const projectBody = (p) => p.featured ? `
      ${p.tagline ? `<p class="card__tagline">${esc(p.tagline)}</p>` : ""}
      ${p.callout ? `<div class="card__callout"><span class="card__callout-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M19 15l.8 1.9 1.9.8-1.9.8L19 20.4l-.8-1.9-1.9-.8 1.9-.8z"/></svg></span><div><h4>${esc(p.callout.title)}</h4><p>${esc(p.callout.text)}</p></div></div>` : ""}
      ${p.highlights ? `<ul class="card__stats">${p.highlights.map((h) => `<li><b class="grad">${esc(h.value)}</b><span>${esc(h.label)}</span></li>`).join("")}</ul>` : ""}
      <div class="card__sections">
        ${(p.sections || []).map((sec) => `
          <div class="card__sec">
            <h4>${esc(sec.title)}</h4>
            ${sec.text ? `<p>${esc(sec.text)}</p>` : ""}
            ${sec.list ? `<ul>${sec.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          </div>`).join("")}
      </div>
      ${p.stack ? `<div class="card__stack"><h4>Tech stack</h4>${p.stack.map((g) => `<div class="card__stackrow"><span>${esc(g.group)}</span>${tags(g.items)}</div>`).join("")}</div>` : ""}` : `
      <div class="card__story">
        <div><h4>Problem</h4><p>${esc(p.problem)}</p></div>
        <div><h4>Approach</h4><ul>${p.approach.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
        <div><h4>Outcome</h4><p>${esc(p.outcome)}</p></div>
      </div>
      ${tags(p.tech)}`;
  $("#project-list").innerHTML = visible(D.projects).map((p) => `
    <article class="card${p.featured ? " card--featured" : ""}">
      <header class="card__head">
        <div>
          <p class="card__kind">${esc(p.kind)}${p.dates ? `, ${esc(p.dates)}` : ""}</p>
          <h3 class="card__title">${esc(p.title)}</h3>
        </div>
        <span class="status ${["In progress", "Launching", "Live"].includes(p.status) ? "status--live" : ""}">${esc(p.status)}</span>
      </header>
      ${projectBody(p)}
      ${p.links && p.links.length ? `<div class="card__links">${p.links.map((l) => `<a class="btn btn--primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ${icon.ext}</a>`).join("")}</div>` : ""}
    </article>`).join("");

  // Research & learning
  $("#research-body").innerHTML = `
    ${visible(D.research).map((r) => `
      <article class="panel talk fx">
        <p class="talk__kind">${esc(r.kind)}, ${esc(r.date)}</p>
        <h3 class="talk__title">${esc(r.title)}</h3>
        <p class="talk__venue">${esc(r.venue)}</p>
        <p>${esc(r.summary)}</p>
        <p class="talk__host">${esc(r.host)}</p>
        ${r.link || r.certificate ? `<p class="talk__actions">${r.certificate ? `<button class="btn" data-open-src="${esc(r.certificate)}">View certificate</button>` : ""}${r.link ? `<a class="btn" href="${esc(r.link)}" target="_blank" rel="noopener">Read more ${icon.ext}</a>` : ""}</p>` : ""}
      </article>`).join("")}
    <div class="panel fx">
      <h3 class="minor">Learning now</h3>
      <ul class="now">${D.learning.map((l) => `<li><i></i>${esc(l)}</li>`).join("")}</ul>
      <h3 class="minor">Interests</h3>
      ${tags(D.interests)}
    </div>`;

  // Certificates
  const CAT_ICON = {
    "Machine learning": '<svg viewBox="0 0 24 24"><circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><path d="M7 6.8l3.3 4M7 17.2l3.3-4M14 12h3"/></svg>',
    "Data & analytics": '<svg viewBox="0 0 24 24"><path d="M5 20V11M10 20V5M15 20v-7M20 20V9"/></svg>',
    "Cloud": '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z"/></svg>',
    "Geospatial": '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z"/></svg>',
    "Workshops & recognition": '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5"/></svg>'
  };
  const copyIcon = '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>';
  const idRows = (ids) => ids && ids.length ? `<ul class="ids">${ids.map((d) => `
      <li><span class="ids__label">${esc(d.label)}</span><code class="ids__val" title="${esc(d.value)}">${esc(d.value)}</code>
      <button class="copy" type="button" data-copy="${esc(d.value)}" aria-label="Copy ${esc(d.label)}">${copyIcon}<span>Copy</span></button></li>`).join("")}</ul>` : "";
  const certs = visible(D.certificates);
  const cats = D.certificateCategories.filter((c) => certs.some((x) => x.category === c));
  $("#cert-filters").innerHTML = ["All", ...cats].map((c, i) => `<button class="chip" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  $("#cert-list").innerHTML = certs.map((c, i) => `
    <li class="cert" data-cat="${esc(c.category)}" data-i="${i}">
      ${c.image
        ? `<button class="cert__thumb" data-open="${i}" aria-label="Open certificate: ${esc(c.title)}"><img src="${esc(c.thumb || c.image)}" alt="" loading="lazy" draggable="false"><span class="cert__zoom">View certificate</span></button>`
        : `<span class="cert__badge" aria-hidden="true">${CAT_ICON[c.category] || ""}</span>`}
      <p class="cert__issuer">${esc(c.issuer)}${c.platform ? `, via ${esc(c.platform)}` : ""}</p>
      <h3 class="cert__title">${esc(c.title)}</h3>
      ${c.detail ? `<p class="cert__detail">${esc(c.detail)}</p>` : ""}
      ${idRows(c.ids)}
      <div class="cert__foot">
        <time>${esc(c.date)}</time>
        <span class="cert__links">${c.image ? `<button class="linkbtn" data-open="${i}">View</button>` : ""}${c.verify ? `<a href="${esc(c.verify)}" target="_blank" rel="noopener">Verify</a>` : ""}</span>
      </div>
    </li>`).join("");

  // Skills
  const LV = { core: "Used professionally", working: "Working knowledge", exploring: "Exploring" };
  $("#skill-filters").innerHTML = `<button class="chip" aria-pressed="true" data-level="all">All</button>` +
    Object.entries(LV).map(([k, v]) => `<button class="chip" aria-pressed="false" data-level="${k}"><i class="dot dot--${k}" aria-hidden="true"></i>${v}</button>`).join("");
  $("#skill-list").innerHTML = D.skills.map((g) => `
    <div class="sgroup fx">
      <h3>${esc(g.group)}</h3>
      <ul>${g.items.map(([n, l]) => `<li class="skill skill--${l}"><i class="dot dot--${l}" aria-hidden="true"></i>${esc(n)}<span class="sr">, ${LV[l]}</span></li>`).join("")}</ul>
    </div>`).join("");

  // Education
  const E = D.education;
  $("#education-body").innerHTML = `
    <div class="edu__card fx">
      <div>
        <h3 class="edu__degree">${esc(E.degree)}</h3>
        <p class="edu__school">${esc(E.school)}<span>${esc(E.place)}, ${esc(E.dates)}</span></p>
      </div>
      <p class="edu__score"><span class="edu__num grad" data-count="${esc(E.score)}" data-dec="2">${esc(E.score)}</span><span class="edu__of">out of ${esc(E.scoreOf)} ${esc(E.scoreLabel)}</span></p>
    </div>
    <details class="course fx">
      <summary>Relevant coursework and grades <i aria-hidden="true"></i></summary>
      <div class="course__grid">
        ${E.coursework.map((g) => `<div><h4>${esc(g.group)}</h4><ul class="grades">${g.items.map(([c, gr]) => `<li><span>${esc(c)}</span><b>${esc(gr)}</b></li>`).join("")}</ul></div>`).join("")}
      </div>
    </details>`;

  // Contact
  const cl = [];
  if (P.email) cl.push(`<a class="btn btn--primary btn--big magnet" href="mailto:${esc(P.email)}">${icon.mail} ${esc(P.email)}</a>`);
  if (P.linkedin) cl.push(`<a class="btn btn--big magnet" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ${icon.ext}</a>`);
  if (P.github) cl.push(`<a class="btn btn--big magnet" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub ${icon.ext}</a>`);
  $("#contact-links").innerHTML = cl.join("");

  /* ================= INTERACTION (works without GSAP) ================= */
  // Mobile menu
  const toggle = $("#nav-toggle"), links = $("#nav-links");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open)); links.classList.toggle("is-open", open);
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
  });

  // Cert filters + counter
  const rail = $("#cert-rail"), certList = $("#cert-list");
  const visibleCards = () => $$("#cert-list .cert:not([hidden])");
  const setCertCount = (i) => {
    const n = visibleCards().length;
    $("#cert-index").textContent = pad(Math.max(1, Math.min(n, i)));
    $("#cert-total").textContent = pad(n);
  };
  setCertCount(1);
  $("#cert-filters").addEventListener("click", (ev) => {
    const b = ev.target.closest(".chip"); if (!b) return;
    $$("#cert-filters .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$("#cert-list .cert").forEach((li) => (li.hidden = !(b.dataset.cat === "All" || li.dataset.cat === b.dataset.cat)));
    rail.scrollTo({ left: 0 });
    setCertCount(1);
    window.dispatchEvent(new CustomEvent("certs:filtered"));
  });
  // Mobile: native swipe, update counter as you swipe
  rail.addEventListener("scroll", () => {
    const first = visibleCards()[0]; if (!first) return;
    setCertCount(1 + Math.round(rail.scrollLeft / (first.offsetWidth + 16)));
  }, { passive: true });

  // Certificate viewer
  const viewer = $("#viewer");
  let vIndex = 0;
  const shown = () => $$("#cert-list .cert:not([hidden])").map((li) => +li.dataset.i).filter((i) => certs[i].image);
  function openCert(i) {
    const c = certs[i]; if (!c || !c.image) return;
    vIndex = i;
    const img = $("#viewer-img");
    img.classList.remove("is-ready");
    img.onload = () => img.classList.add("is-ready");
    img.src = c.image; img.alt = `Certificate: ${c.title}`;
    $("#viewer-issuer").textContent = c.issuer + (c.platform ? `, via ${c.platform}` : "");
    $("#viewer-title").textContent = c.title;
    $("#viewer-meta").innerHTML = `
      ${c.date ? `<p class="viewer__date">${esc(c.date)}</p>` : ""}
      ${c.detail ? `<p>${esc(c.detail)}</p>` : ""}
      ${c.verifyNote ? `<p class="viewer__note">${esc(c.verifyNote)}</p>` : ""}
      ${idRows(c.ids)}
      <div class="viewer__actions">
        ${c.verify ? `<a class="btn btn--primary" href="${esc(c.verify)}" target="_blank" rel="noopener">Verify ${icon.ext}</a>` : ""}
        ${c.file ? `<a class="btn" href="${esc(c.file)}" target="_blank" rel="noopener">Open PDF ${icon.ext}</a>` : ""}
        <a class="btn" href="${esc(c.image)}" target="_blank" rel="noopener">Full size ${icon.ext}</a>
      </div>`;
    const list = shown(), pos = list.indexOf(i);
    $("#viewer-count").textContent = list.length > 1 ? `${pos + 1} of ${list.length}` : "";
    $("#viewer-prev").hidden = $("#viewer-next").hidden = list.length < 2;
    if (!viewer.open) { viewer.showModal(); window.__lenis && window.__lenis.stop(); }
  }
  const step = (d) => { const list = shown(), pos = list.indexOf(vIndex); if (list.length) openCert(list[(pos + d + list.length) % list.length]); };
  $("#viewer-prev").addEventListener("click", () => step(-1));
  $("#viewer-next").addEventListener("click", () => step(1));
  viewer.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  const closeViewer = () => viewer.close();
  $("#viewer-close").addEventListener("click", closeViewer);
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer(); });
  viewer.addEventListener("close", () => window.__lenis && window.__lenis.start());
  // swipe between certificates on touch screens
  let sx = null;
  $("#viewer-stage").addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  $("#viewer-stage").addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); sx = null; });

  // Click anywhere on a card (except its links) to open it
  $("#cert-list").addEventListener("click", (ev) => {
        if (ev.target.closest("a, .copy")) return;
    const li = ev.target.closest(".cert"); if (li) openCert(+li.dataset.i);
  });
  // Research card button opens the matching certificate
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-open-src]"); if (!b) return;
    const i = certs.findIndex((c) => c.image === b.dataset.openSrc); if (i > -1) openCert(i);
  });

  // Copy buttons
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; }
    catch { const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove(); return ok; }
  }
  document.addEventListener("click", async (ev) => {
    const b = ev.target.closest(".copy"); if (!b) return;
    ev.stopPropagation();
    const ok = await copyText(b.dataset.copy);
    const label = b.querySelector("span");
    b.classList.toggle("is-done", ok); label.textContent = ok ? "Copied" : "Press Ctrl+C";
    clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove("is-done"); label.textContent = "Copy"; }, 1800);
  });

  // Skill level focus
  $("#skill-filters").addEventListener("click", (ev) => {
    const b = ev.target.closest(".chip"); if (!b) return;
    $$("#skill-filters .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("#skill-list").dataset.focus = b.dataset.level;
  });

  // Mobile experience carousel counter
  const track = $("#exp-track");
  track.addEventListener("scroll", () => {
    const first = track.children[0]; if (!first) return;
    const i = Math.round(track.scrollLeft / (first.offsetWidth + 20));
    $("#exp-index").textContent = pad(Math.min(slides.length, i + 1));
  }, { passive: true });

  /* ================= MOTION ================= */
  const hasGsap = window.gsap && window.ScrollTrigger;
  document.body.classList.remove("is-loading");
  window.Field && window.Field.start();
  if (!hasGsap) return;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  // Anchor links go through Lenis so they glide
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute("href"); const el = id === "#top" ? document.body : $(id); if (!el) return;
    e.preventDefault();
    toggle.setAttribute("aria-expanded", "false"); links.classList.remove("is-open"); lenis && lenis.start();
    if (lenis) lenis.scrollTo(id === "#top" ? 0 : el, { offset: 0, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  // Nav: progress, hide on scroll down, current section
  const nav = $("#nav"), prog = $("#progress");
  let lastY = 0;
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate(self) {
      prog.style.transform = `scaleX(${self.progress})`;
      const y = self.scroll();
      nav.classList.toggle("is-scrolled", y > 20);
      nav.classList.toggle("is-hidden", y > 500 && y > lastY && !links.classList.contains("is-open"));
      lastY = y;
    }
  });
  ["about", "experience", "projects", "certificates", "skills"].forEach((id) => {
    ScrollTrigger.create({
      trigger: "#" + id, start: "top 50%", end: "bottom 50%",
      onToggle: (s) => { if (s.isActive) $$("#nav-links a").forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + id)); }
    });
  });

  // Particle field scenes
  $$("[data-scene]").forEach((sec) => {
    ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && window.Field && Field.scene(+sec.dataset.scene) });
  });

  if (reduce) { $$(".statement__text").forEach((el) => (el.style.opacity = 1)); return; }

  // Word splitter
  function splitWords(el, cls) {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => cls === "sw" ? `<span class="sw">${esc(w)}</span>` : `<span class="w"><span>${esc(w)}</span></span>`).join(" ");
    return $$(cls === "sw" ? ".sw" : ".w > span", el);
  }

  // Intro: name rises letter by letter, then the rest settles in
  const nameLines = $$("#hero-name .line");
  nameLines.forEach((l) => { l.innerHTML = [...l.textContent].map((c) => `<span class="ch">${esc(c)}</span>`).join(""); });
  const intro = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
  intro.from("#hero-name .ch", { yPercent: 115, duration: 1.4, stagger: 0.045 })
       .from(".hero .reveal-up", { y: 28, opacity: 0, duration: 1.1, stagger: 0.09 }, 0.55);
  // Hero drifts up and fades as you leave
  gsap.to(".hero__inner", { yPercent: -18, opacity: 0.1, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Statement: words light up with scroll
  const sw = splitWords($("#statement-text"), "sw");
  gsap.to(sw, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".statement", start: "top top", end: "bottom bottom", scrub: 0.6 } });

  // Impact: 3 months is struck out and replaced by 15 minutes
  const before = $("#impact-before"), line = $("#impact-line"), after = $("#impact-after"), cap = $("#impact-caption");
  const setLine = () => (line.style.width = before.offsetWidth * 1.04 + "px");
  setLine(); window.addEventListener("resize", setLine);
  gsap.set(after, { yPercent: 60, opacity: 0 });
  gsap.set(cap, { opacity: 0, y: 20 });
  gsap.set(line, { scaleX: 0, transformOrigin: "0 50%" });
  gsap.timeline({ scrollTrigger: { trigger: ".impact__stage", start: "top top", end: "bottom bottom", scrub: 0.8 } })
    .from(before, { opacity: 0, yPercent: 40, duration: 0.6 })
    .to(line, { scaleX: 1, duration: 0.6 }, "+=0.2")
    .to([before, line], { yPercent: -70, opacity: 0, duration: 0.7 }, "+=0.25")
    .to(after, { yPercent: 0, opacity: 1, duration: 0.7 }, "<0.15")
    .to(cap, { opacity: 1, y: 0, duration: 0.5 }, "<0.3")
    .to({}, { duration: 0.6 });

  // Counters
  $$("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    ScrollTrigger.create({ trigger: el, start: "top 88%", once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 2, ease: "power3.out", onUpdate: () => (el.textContent = o.v.toFixed(dec)) }) });
  });

  // Headings: words rise from a mask
  $$(".split").forEach((h) => {
    const w = splitWords(h, "w");
    gsap.from(w, { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: h, start: "top 85%" } });
  });
  // About lead: same rise, line by line feel
  const lead = $(".about__lead");
  if (lead) { const w = splitWords(lead, "w"); gsap.from(w, { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.015, scrollTrigger: { trigger: lead, start: "top 82%" } }); }

  // Blocks appear one by one
  ScrollTrigger.batch(".fx", {
    start: "top 88%", once: true,
    onEnter: (els) => gsap.fromTo(els, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.09, overwrite: true })
  });
  gsap.set(".fx", { opacity: 0 });

  // Photo: gentle parallax inside its frame, frame scales in
  if (!about.classList.contains("no-photo")) {
    gsap.fromTo("#banner", { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: "#about-photo", start: "top bottom", end: "bottom top", scrub: true } });
    const ptl = gsap.timeline({ scrollTrigger: { trigger: "#about-photo", start: "top 82%" }, defaults: { ease: "expo.out" } });
    ptl.from("#about-photo", { y: 60, opacity: 0, duration: 1.3 })
       .from(".profile__avatar", { scale: 0.6, opacity: 0, duration: 1.2 }, 0.25)
       .from(".profile__body > *", { y: 18, opacity: 0, duration: 0.9, stagger: 0.06 }, 0.4);
  }

  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    let cleanup = [];
    // Experience: vertical scroll drives horizontal slides
    const pin = $(".exp__pin"), bar = $("#exp-bar"), idx = $("#exp-index");
    const dist = () => track.scrollWidth - window.innerWidth;
    const tw = gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: {
        trigger: pin, start: "top top", end: () => "+=" + dist() * 1.05, pin: true, scrub: 0.9, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => {
          bar.style.transform = `scaleX(${s.progress})`;
          idx.textContent = pad(Math.min(slides.length, 1 + Math.floor(s.progress * slides.length * 0.999)));
        }
      }
    });
    // Each slide lifts slightly as it reaches centre
    $$(".slide:not(.slide--lead)", track).forEach((sl) => {
      gsap.from(sl, { opacity: 0.35, scale: 0.94, ease: "none",
        scrollTrigger: { trigger: sl, containerAnimation: tw, start: "left 95%", end: "left 55%", scrub: true } });
    });

    // Certificates: same sideways scroll as Experience
    const cpin = $(".certs__pin"), cbar = $("#cert-bar");
    const cdist = () => Math.max(1, certList.scrollWidth - window.innerWidth);
    const ctw = gsap.to(certList, {
      x: () => -cdist(), ease: "none",
      scrollTrigger: {
        trigger: cpin, start: "top top", end: () => "+=" + Math.max(cdist(), window.innerHeight * 0.35), pin: true, scrub: 0.9,
        invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => {
          cbar.style.transform = `scaleX(${s.progress})`;
          const n = visibleCards().length;
          setCertCount(1 + Math.floor(s.progress * n * 0.999));
        }
      }
    });
    const onFilter = () => {
      const st = ctw.scrollTrigger, startY = st.start;
      gsap.set(certList, { x: 0 });
      ScrollTrigger.refresh();
      if (window.__lenis) window.__lenis.scrollTo(startY, { immediate: true }); else window.scrollTo(0, startY);
    };
    window.addEventListener("certs:filtered", onFilter);
    cleanup.push(() => window.removeEventListener("certs:filtered", onFilter));

    // Projects: earlier cards sink back as the next one slides over
    const cards = $$(".card");
    cards.forEach((c, i) => {
      if (i === cards.length - 1 || c.classList.contains("card--featured")) return;
      gsap.to(c, { scale: 0.92, opacity: 0.45, ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 7rem", scrub: true } });
    });

    // Magnetic buttons
    $$(".magnet").forEach((b) => {
      const xTo = gsap.quickTo(b, "x", { duration: 0.6, ease: "power3" }), yTo = gsap.quickTo(b, "y", { duration: 0.6, ease: "power3" });
      b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.25); yTo((e.clientY - r.top - r.height / 2) * 0.35); });
      b.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
    return () => cleanup.forEach((f) => f());
  });

  // Recalculate once fonts and images settle
  document.fonts && document.fonts.ready.then(() => { setLine(); ScrollTrigger.refresh(); });
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();

/* Ahmed Hefzy — site logic. Content lives in content.js */
(() => {
  "use strict";
  const S = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const html = document.documentElement;
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Icons ---------------- */
  const st = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const fl = (d) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    arrow: st('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    play: fl('<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>'),
    captions: st('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 11h10M7 15h4M13 15h4"/>'),
    sound: st('<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>'),
    motion: st('<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"/>'),
    edit: st('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/>'),
    pin: st('<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    mail: st('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>'),
    copy: st('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>'),
    external: st('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
    close: st('<path d="M6 6l12 12M18 6L6 18"/>'),
    up: st('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    linkedin: fl('<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-1.75 3.4-1.75 3.6 0 4.25 2.2 4.25 5.1v6.15h-4v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.86v5.49H9.5z"/>'),
    instagram: st('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>'),
    behance: fl('<path d="M8.2 11.3c.9-.4 1.5-1.2 1.5-2.3C9.7 7 8.2 6 6.3 6H1v12h5.5c2.1 0 4-1 4-3.4 0-1.5-.8-2.8-2.3-3.3zM3.6 8.1h2.3c.9 0 1.6.3 1.6 1.2 0 .9-.6 1.3-1.5 1.3H3.6zm2.5 7.8H3.6v-3.2h2.6c1.1 0 1.8.4 1.8 1.6 0 1.2-.9 1.6-1.9 1.6zM17.6 9.4c-2.6 0-4.4 2-4.4 4.6 0 2.7 1.7 4.5 4.4 4.5 2 0 3.4-.9 4.1-2.9h-2.1c-.3.7-1 1.1-1.9 1.1-1.4 0-2.2-.8-2.2-2.2h6.4c.1-2.9-1.4-5.1-4.3-5.1zm-2.1 3.7c.1-1.1.8-1.9 2-1.9 1.1 0 1.8.7 1.9 1.9zM15 7h5v1.3h-5z"/>'),
    youtube: fl('<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.02V8.98L15.5 12z"/>'),
    tiktok: fl('<path d="M16.6 3c.4 2.3 1.9 3.9 4.4 4.1v3.1c-1.6.1-3-.4-4.4-1.3v6.2c0 3.6-2.6 6-6 6a5.8 5.8 0 0 1-5.9-5.8c0-3.6 3.1-6.2 6.8-5.7v3.2c-1.7-.5-3.5.7-3.5 2.5 0 1.5 1.2 2.7 2.7 2.7 1.6 0 2.7-1.1 2.7-3V3z"/>'),
    x: fl('<path d="M17.8 3h3.3l-7.2 8.2L22.4 21h-6.6l-5.2-6.8L4.7 21H1.4l7.7-8.8L1 3h6.8l4.7 6.2zm-1.2 16.1h1.8L6.5 4.8H4.6z"/>'),
    facebook: fl('<path d="M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2A21 21 0 0 0 14.6 2C12 2 10.5 3.6 10.5 6.3v2.2H8v3.4h2.5V22H14V11.9h2.7l.4-3.4z"/>'),
    whatsapp: fl('<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.16 1.75 2.67 4.24 3.74 1.57.68 2.19.74 2.98.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/>')
  };
  const icon = (name) => `<i class="ico" data-icon="${name}">${ICONS[name] || ""}</i>`;
  const fillIcons = (root = document) => $$("[data-icon]", root).forEach((el) => { if (!el.innerHTML) el.innerHTML = ICONS[el.dataset.icon] || ""; });

  /* ---------------- Text ---------------- */
  const T = {
    en: {
      "meta.title": "{name} ({other}) — Motion Designer & Video Editor",
      "meta.desc": "{name} ({other}) is a motion designer and video editor from Egypt — short-form edits, motion graphics, captions and sound for Reels, TikTok and Shorts.",
      "a11y.skip": "Skip to content",
      "lang.switch": "Switch to Arabic",
      "nav.work": "Work", "nav.services": "Services", "nav.process": "Process", "nav.about": "About", "nav.cta": "Let's talk",
      "hero.badge": "Available for new projects",
      "hero.title": "Motion that <em>stops the scroll.</em>",
      "hero.sub": "Motion designer & video editor for short-form video.",
      "hero.cta1": "See my work", "hero.cta2": "Start a project", "hero.portfolio": "Full portfolio", "work.portfolio": "See the full portfolio",
      "hero.reel": "Showreel", "hero.latest": "Latest work", "hero.play": "Play",
      "chip.captions": "Captions", "chip.sound": "Sound",
      "work.kicker": "Selected work", "work.title": "Latest work",
      "work.sub": "Tap any video to play it.",
      "work.all": "All", "work.soon": "Coming soon", "work.soonTitle": "New project",
      "work.more": "Show more", "work.less": "Show less", "work.latest": "Latest",
      "services.kicker": "Services", "services.title": "What I can do for you",
      "process.kicker": "Process", "process.title": "From raw footage to a finished video",
      "about.kicker": "About", "about.title": "Hi, I'm {first}.",
      "about.p1": "I'm a motion designer and video editor. I take short vertical videos from raw footage to the final cut: editing, captions, sound and motion graphics.",
      "about.p2": "What I love most is turning an idea into a visual, so viewers get it without extra text on screen. Most of my work is tech and AI videos for creators and brands.",
      "about.loc": "Based in Egypt · Working remotely", "about.focus": "Short-form · Motion · Editing", "about.tools": "Toolkit",
      "contact.kicker": "Contact", "contact.title": "Got a video that needs to <em>move?</em>",
      "contact.sub": "Tell me about your project and I'll get back to you with ideas.",
      "contact.email": "Email me", "contact.wa": "Chat on WhatsApp", "contact.copy": "Copy email", "contact.copied": "Email copied", "contact.subject": "New project inquiry",
      "footer.rights": "All rights reserved.", "footer.top": "Back to top",
      "modal.close": "Close", "modal.open": "Open original",
      marquee: ["Motion Graphics", "Video Editing", "Short-form Video", "Color Grading", "Captions", "Sound Design", "Reels · TikTok · Shorts"]
    },
    ar: {
      "meta.title": "{name} ({other}) — موشن ديزاينر ومونتير",
      "meta.desc": "{name} ({other}) موشن ديزاينر ومونتير من مصر — مونتاج فيديوهات قصيرة وموشن جرافيك وكابشن وصوت لريلز وتيك توك وشورتس.",
      "a11y.skip": "روح للمحتوى",
      "lang.switch": "Switch to English",
      "nav.work": "الأعمال", "nav.services": "الخدمات", "nav.process": "إزاي بشتغل", "nav.about": "عني", "nav.cta": "كلمني",
      "hero.badge": "متاح لمشاريع جديدة",
      "hero.title": "فيديوهات <em>تخطف العين</em> من أول ثانية.",
      "hero.sub": "موشن ديزاينر ومونتير للفيديوهات القصيرة.",
      "hero.cta1": "شوف أعمالي", "hero.cta2": "يلا نبدأ مشروعك", "hero.portfolio": "البورتفوليو كامل", "work.portfolio": "شوف البورتفوليو كامل",
      "hero.reel": "الشوريل", "hero.latest": "أحدث الأعمال", "hero.play": "شغّل",
      "chip.captions": "كابشن", "chip.sound": "صوت",
      "work.kicker": "من أعمالي", "work.title": "أحدث الأعمال",
      "work.sub": "دوس على أي فيديو عشان تشوفه.",
      "work.all": "الكل", "work.soon": "قريب", "work.soonTitle": "مشروع جديد",
      "work.more": "اعرض أكتر", "work.less": "اعرض أقل", "work.latest": "الأحدث",
      "services.kicker": "الخدمات", "services.title": "أقدر أساعدك في إيه",
      "process.kicker": "إزاي بشتغل", "process.title": "من الفوتيج الخام لفيديو جاهز للنشر",
      "about.kicker": "عني", "about.title": "أهلًا، أنا {first}.",
      "about.p1": "أنا موشن ديزاينر ومونتير. بستلم الفيديو القصير من الفوتيج الخام لحد النسخة النهائية: مونتاج وكابشن وصوت وموشن جرافيك.",
      "about.p2": "أكتر حاجة بحبها إني أحوّل الفكرة لصورة، عشان اللي بيتفرج يفهمها من غير كلام كتير على الشاشة. وأغلب شغلي فيديوهات تك وذكاء اصطناعي لصناع محتوى وبراندات.",
      "about.loc": "من مصر · بشتغل أونلاين", "about.focus": "فيديوهات قصيرة · موشن · مونتاج", "about.tools": "الأدوات",
      "contact.kicker": "كلمني", "contact.title": "عندك فيديو محتاج <em>يتحرّك؟</em>",
      "contact.sub": "احكيلي عن مشروعك، وهرد عليك بأفكار.",
      "contact.email": "ابعتلي إيميل", "contact.wa": "كلمني واتساب", "contact.copy": "انسخ الإيميل", "contact.copied": "الإيميل اتنسخ", "contact.subject": "مشروع جديد",
      "footer.rights": "كل الحقوق محفوظة.", "footer.top": "لفوق",
      "modal.close": "اقفل", "modal.open": "افتح الأصلي",
      marquee: ["موشن جرافيك", "مونتاج فيديو", "فيديوهات قصيرة", "تلوين", "كابشن", "ساوند ديزاين", "ريلز · تيك توك · شورتس", "مونتاج"]
    }
  };

  let lang = "en";
  const tr = (v) => (v && typeof v === "object" ? (v[lang] ?? v.en ?? "") : (v ?? ""));
  const fullName = () => tr(S.name) || "Ahmed Hefzy";
  const t = (key) => {
    let s = T[lang][key] ?? T.en[key] ?? "";
    if (key === "brand.name") return fullName();
    if (typeof s === "string") {
      const other = S.name && typeof S.name === "object" ? (lang === "ar" ? S.name.en : S.name.ar) || "" : "";
      s = s.replace(/\{name\}/g, fullName()).replace(/\{first\}/g, fullName().split(/\s+/)[0]).replace(/\{other\}/g, other).replace(/ \(\)/g, "");
    }
    return s;
  };

  /* ---------------- Video links ---------------- */
  function parseVideo(url) {
    if (!url) return null;
    let u;
    try { u = new URL(url); } catch { return null; }
    const h = u.hostname.replace(/^(www\.|m\.)/, "");
    let m;
    const yt = (id) => {
      id = id.split(/[?&/#]/)[0];
      return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` };
    };
    if (h === "youtu.be") return yt(u.pathname.slice(1));
    if (h.endsWith("youtube.com")) {
      if (u.searchParams.get("v")) return yt(u.searchParams.get("v"));
      if ((m = u.pathname.match(/\/(shorts|embed|live)\/([\w-]{6,})/))) return yt(m[2]);
    }
    if (h.endsWith("vimeo.com") && (m = u.pathname.match(/\/(\d+)/))) return { type: "iframe", src: `https://player.vimeo.com/video/${m[1]}?autoplay=1` };
    if (h === "drive.google.com") {
      const id = (m = u.pathname.match(/\/file\/d\/([^/]+)/)) ? m[1] : u.searchParams.get("id");
      if (id) return { type: "iframe", src: `https://drive.google.com/file/d/${id}/preview`, thumb: `https://lh3.googleusercontent.com/d/${id}=w720` };
    }
    if (h.endsWith("instagram.com") && (m = u.pathname.match(/\/(p|reel|reels|tv)\/([\w-]+)/))) return { type: "iframe", src: `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed` };
    if (h.endsWith("tiktok.com") && (m = u.pathname.match(/\/video\/(\d+)/))) return { type: "iframe", src: `https://www.tiktok.com/embed/v2/${m[1]}` };
    if (/\.(mp4|webm|mov)$/i.test(u.pathname)) return { type: "video", src: url };
    return { type: "link", src: url };
  }

  /* ---------------- Modal ---------------- */
  const modal = $("#modal");
  const modalMedia = $("#modalMedia");
  const modalDialog = $(".modal-dialog", modal);
  let lastFocus = null;

  function openPlayer({ title, url, ratio }) {
    const v = parseVideo(url);
    if (!v) return;
    if (v.type === "link") { window.open(v.src, "_blank", "noopener"); return; }
    lastFocus = document.activeElement;
    $("#modalTitle").textContent = title || "";
    $("#modalOpen").href = url;
    modalDialog.classList.toggle("vertical", ratio !== "16:9" && ratio !== "1:1");
    modalDialog.classList.toggle("square", ratio === "1:1");
    modalMedia.innerHTML = v.type === "video"
      ? `<video src="${esc(v.src)}" controls autoplay playsinline></video>`
      : `<iframe src="${esc(v.src)}" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("[data-close].icon-btn", modal).focus();
  }
  function closePlayer() {
    if (modal.hidden) return;
    modal.hidden = true;
    modalMedia.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closePlayer(); });

  /* ---------------- Rendering ---------------- */
  const PALETTES = [["#F5D06F", "#6D28D9"], ["#A78BFA", "#FFE7A3"], ["#6D28D9", "#F5D06F"], ["#FFE7A3", "#7C3AED"]];
  let activeTrack = "all";

  function renderMarquee() {
    const words = T[lang].marquee;
    const row = words.map((w) => `<span class="${/[؀-ۿ]/.test(w) ? "ar" : ""}">${esc(w)}</span>`).join("");
    $("#marquee").innerHTML = row + row + row + row;
  }

  let WORKS = [];
  const expanded = {};
  const THUMB_W = { tall: 540, wide: 960 };

  function thumbFor(w, layout) {
    if (w.thumb) return w.thumb;
    const v = parseVideo(w.url);
    if (!v || !v.thumb) return "";
    return v.thumb.replace(/=w\d+$/, "=w" + (THUMB_W[layout] || 720));
  }

  function fmtDate(d) {
    const [y, m] = String(d || "").split("-").map(Number);
    if (!y) return "";
    if (!m) return String(y);
    try {
      return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en", { month: "short", year: "numeric" }).format(new Date(y, m - 1, 1));
    } catch { return `${m}/${y}`; }
  }

  /* Wide cards sit on a 6-column grid: rows of 2 big cards first, then rows of 3, so no row is left half empty */
  function wideSpans(n) {
    if (n === 1) return [6];
    const spans = [];
    for (let k = 0; k < (3 - n % 3) % 3; k++) spans.push(3, 3);
    while (spans.length < n) spans.push(2);
    return spans.slice(0, n);
  }

  function groupsOf(works) {
    const tracks = (S.tracks || []).slice();
    const known = new Set(tracks.map((x) => x.id));
    if (works.some((w) => !known.has(w.track))) tracks.push({ id: "_other", label: { en: "More work", ar: "أعمال أخرى" } });
    return tracks
      .map((tk) => ({ tk, items: works.map((w, i) => ({ w, i })).filter(({ w }) => (known.has(w.track) ? w.track : "_other") === tk.id) }))
      .filter((g) => g.items.length);
  }

  function cardHTML(w, i, layout, k, opts) {
    const thumb = thumbFor(w, layout);
    const title = tr(w.title);
    const sub = [tr(w.client), fmtDate(w.date)].filter(Boolean).join(" · ");
    const [a1, a2] = PALETTES[i % PALETTES.length];
    const cols = layout === "wide" ? 3 : 4;
    return `<button type="button" class="card${opts.extra ? " extra" : ""}" data-i="${i}"${w.ratio ? ` data-shape="${esc(w.ratio)}"` : ""} data-reveal style="--d:${k % cols};--a1:${a1};--a2:${a2}${opts.span ? `;--span:${opts.span}` : ""}" aria-label="${esc(title)}">
          ${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : `<span class="card-art"></span>`}
          <span class="card-shade"></span>
          <span class="card-play">${icon("play")}</span>
          ${opts.latest ? `<span class="card-badge"><i></i>${esc(t("work.latest"))}</span>` : ""}
          <span class="card-meta"><span class="card-title">${esc(title)}</span>${sub ? `<span class="card-client">${esc(sub)}</span>` : ""}</span></button>`;
  }

  function renderWorks() {
    WORKS = (S.works || []).filter((w) => w && w.url);
    const box = $("#workGroups");
    if (!WORKS.length) {
      const tracks = S.tracks && S.tracks.length ? S.tracks : [{ id: "", label: "" }];
      let cards = "";
      for (let i = 0; i < 4; i++) {
        const tk = tracks[i % tracks.length];
        const [a1, a2] = PALETTES[i % PALETTES.length];
        cards += `<div class="card soon" data-reveal style="--d:${i};--a1:${a1};--a2:${a2}">
          <span class="card-art"></span><span class="shimmer"></span><span class="card-shade"></span>
          <span class="card-meta"><span class="card-title">${esc(t("work.soonTitle"))}</span>
          <span class="card-client">${esc(tk.label ? tr(tk.label) : t("work.soon"))}</span></span></div>`;
      }
      box.innerHTML = `<div class="works tall">${cards}</div>`;
      renderFilters([]);
      return;
    }

    const groups = groupsOf(WORKS);
    box.innerHTML = groups.map(({ tk, items }, gi) => {
      const layout = tk.layout === "wide" ? "wide" : "tall";
      const limit = layout === "tall" && tk.show && items.length > tk.show ? tk.show : 0;
      const spans = layout === "wide" ? wideSpans(items.length) : [];
      const cards = items.map(({ w, i }, k) => cardHTML(w, i, layout, limit && k >= limit ? k - limit : k, {
        span: spans[k], extra: limit && k >= limit, latest: gi === 0 && k === 0
      })).join("");
      const id = esc(tk.id);
      return `<section class="work-group${limit && !expanded[tk.id] ? " collapsed" : ""}" data-track="${id}" aria-labelledby="g-${id}">
        <div class="group-head" data-reveal>
          <span class="group-num">${String(gi + 1).padStart(2, "0")}</span>
          <div><h3 class="group-title" id="g-${id}">${esc(tr(tk.label))}<span class="n">${items.length}</span></h3>
          ${tk.note ? `<p class="group-note">${esc(tr(tk.note))}</p>` : ""}</div>
        </div>
        <div class="works ${layout}">${cards}</div>
        ${limit ? `<button type="button" class="btn btn-glass more" data-more="${id}"></button>` : ""}
      </section>`;
    }).join("");

    $$(".card[data-i]", box).forEach((c) => c.addEventListener("click", () => {
      const w = WORKS[+c.dataset.i];
      openPlayer({ title: tr(w.title), url: w.url, ratio: w.ratio || c.dataset.shape || "9:16" });
    }));
    $$(".card[data-i] img", box).forEach((img) => {
      if (img.complete && img.naturalWidth) fitThumb(img);
      else {
        img.addEventListener("load", () => fitThumb(img), { once: true });
        img.addEventListener("error", () => { const art = document.createElement("span"); art.className = "card-art"; img.replaceWith(art); }, { once: true });
      }
    });
    $$("[data-more]", box).forEach((btn) => {
      const group = btn.closest(".work-group");
      const label = () => {
        const open = !group.classList.contains("collapsed");
        const n = $$(".card.extra", group).length;
        btn.innerHTML = open ? esc(t("work.less")) : `${esc(t("work.more"))}<span class="n">+${n}</span>`;
        btn.setAttribute("aria-expanded", open);
      };
      label();
      btn.addEventListener("click", () => {
        const open = group.classList.toggle("collapsed") === false;
        expanded[group.dataset.track] = open;
        label();
        if (!open) group.scrollIntoView({ block: "start" });
      });
    });
    renderFilters(groups);
    applyFilter(false);
  }

  /* A thumbnail whose shape differs from its card: show the whole frame over a blurred copy, and remember the shape for the player */
  function fitThumb(img) {
    const card = img.closest(".card");
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!card || !w || !h) return;
    const ir = w / h;
    if (!card.dataset.shape) card.dataset.shape = ir > 1.2 ? "16:9" : ir > 0.85 ? "1:1" : "9:16";
    const cr = card.parentElement && card.parentElement.classList.contains("wide") ? 16 / 9 : 9 / 16;
    if (Math.abs(Math.log(ir / cr)) < 0.12 || card.classList.contains("fit")) return;
    card.classList.add("fit");
    img.classList.add("fg");
    const bg = img.cloneNode();
    bg.className = "bg";
    bg.removeAttribute("loading");
    img.before(bg);
  }

  function renderFilters(groups) {
    const box = $("#filters");
    if (groups.length < 2) { box.innerHTML = ""; box.style.display = "none"; activeTrack = "all"; return; }
    box.style.display = "";
    const items = [{ id: "all", label: t("work.all"), n: WORKS.length }]
      .concat(groups.map(({ tk, items: it }) => ({ id: tk.id, label: tr(tk.label), n: it.length })));
    if (!items.some((x) => x.id === activeTrack)) activeTrack = "all";
    box.innerHTML = items.map((x) => `<button type="button" role="tab" data-track="${esc(x.id)}" aria-selected="${x.id === activeTrack}">${esc(x.label)}<span class="n">${x.n}</span></button>`).join("");
    $$("button", box).forEach((b) => b.addEventListener("click", () => {
      activeTrack = b.dataset.track;
      $$("button", box).forEach((x) => x.setAttribute("aria-selected", x === b));
      applyFilter(true);
    }));
  }

  function applyFilter(animate) {
    $$("#workGroups .work-group").forEach((g) => {
      const show = activeTrack === "all" || g.dataset.track === activeTrack;
      g.classList.toggle("hide", !show);
      if (show && animate) {
        $$("[data-reveal]", g).forEach((el) => {
          el.classList.remove("in");
          requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
        });
      }
    });
  }
  function renderServices() {
    $("#servicesGrid").innerHTML = (S.services || []).map((s, i) => `
      <article class="service glass spot" data-reveal style="--d:${i % 2}">
        <div class="service-ico">${icon(s.icon || "motion")}</div>
        <h3>${esc(tr(s.title))}</h3>
        <p>${esc(tr(s.text))}</p>
        <div class="tags">${(s.tags || []).map((x) => `<span>${esc(tr(x))}</span>`).join("")}</div>
      </article>`).join("");
  }

  function renderProcess() {
    const grid = $("#processGrid");
    if (!grid) return;
    const line = $(".process-line", grid);
    $$(".step", grid).forEach((x) => x.remove());
    (S.process || []).forEach((p, i) => {
      const el = document.createElement("article");
      el.className = "step glass spot";
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--d", i);
      el.innerHTML = `<span class="step-num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(tr(p.title))}</h3><p>${esc(tr(p.text))}</p>`;
      grid.appendChild(el);
    });
    if (line) grid.prepend(line);
  }

  function renderAbout() {
    $("#tools").innerHTML = (S.toolkit || []).map((x) => `<span>${esc(x)}</span>`).join("");
  }

  function renderContact() {
    const email = S.email ? `${S.email.user}@${S.email.domain}` : "";
    const big = $("#emailBig");
    if (email) {
      const href = `mailto:${email}?subject=${encodeURIComponent(t("contact.subject"))}`;
      big.textContent = email; big.href = href;
      $("#emailBtn").href = href;
    } else {
      big.style.display = "none"; $("#emailBtn").style.display = "none"; $("#copyBtn").style.display = "none";
    }
    const wa = (S.socials || {}).whatsapp;
    const waBtn = $("#waBtn");
    if (wa) { waBtn.href = wa; waBtn.style.display = ""; } else waBtn.style.display = "none";
    const names = { whatsapp: "WhatsApp", facebook: "Facebook", linkedin: "LinkedIn", instagram: "Instagram", behance: "Behance", youtube: "YouTube", tiktok: "TikTok", x: "X" };
    $("#socials").innerHTML = Object.entries(S.socials || {})
      .filter(([k, url]) => url && k !== "whatsapp")
      .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener me" aria-label="${names[k] || k}" title="${names[k] || k}">${icon(ICONS[k] ? k : "external")}</a>`)
      .join("");
  }

  function renderPhone() {
    const btn = $("#reelBtn");
    const firstTrack = (S.tracks || [])[0];
    const latest = WORKS.find((w) => firstTrack && w.track === firstTrack.id) || WORKS[0];
    let feat = null;
    const vid = $("#reelVideo");
    ["#portfolioBtn", "#portfolioBtn2"].forEach((s) => { const a = $(s); if (a) { if (S.portfolio) a.href = S.portfolio; else a.style.display = "none"; } });
    if (S.showreel && S.showreel.video && vid) {
      const src = new URL(S.showreel.video, location.href).href;
      if (vid.getAttribute("src") !== S.showreel.video) {
        if (S.showreel.poster) vid.poster = S.showreel.poster;
        vid.addEventListener("playing", () => vid.classList.add("ok"), { once: true });
        // progress bar follows the video
        const bar = $(".scr-bar i");
        btn.classList.add("live");
        const tick = () => {
          if (vid.duration && !vid.paused) bar.style.transform = `scaleX(${(vid.currentTime / vid.duration).toFixed(4)})`;
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        vid.src = S.showreel.video;
        if (!reduceMotion) vid.play().catch(() => {});
      }
      feat = { reel: true, tag: t("hero.reel"), title: tr(S.name), url: src, ratio: S.showreel.ratio || "9:16", thumb: S.showreel.poster };
    } else if (S.showreel && S.showreel.url) {
      feat = { reel: true, tag: t("hero.reel"), title: tr(S.name), url: S.showreel.url, ratio: S.showreel.ratio || "9:16", thumb: S.showreel.thumb || thumbFor(S.showreel, "tall") };
    } else if (latest) {
      feat = { tag: t("hero.latest"), title: tr(latest.title), sub: tr(latest.client), url: latest.url, ratio: latest.ratio || "9:16", thumb: thumbFor(latest, "tall") };
    }
    const img = $("#reelImg");
    btn.classList.toggle("has-reel", !!feat);
    if (!feat) { img.removeAttribute("src"); img.classList.remove("ok"); $("#reelTag").textContent = t("work.soon"); $("#reelLabel").textContent = ""; btn.onclick = null; return; }
    if (feat.thumb && img.getAttribute("src") !== feat.thumb) {
      img.classList.remove("ok");
      img.onload = () => img.classList.add("ok");
      img.onerror = () => img.classList.remove("ok");
      img.src = feat.thumb;
    }
    $("#reelTag").textContent = feat.tag;
    $("#reelLabel").innerHTML = feat.reel ? "" : `${feat.sub ? `<small>${esc(feat.sub)}</small>` : ""}${esc(feat.title)}`;
    btn.setAttribute("aria-label", `${t("hero.play")}: ${feat.title}`);
    btn.onclick = () => openPlayer({ title: feat.title, url: feat.url, ratio: feat.ratio });
  }
  function splitHero() {
    const h = $("#heroTitle");
    h.classList.remove("go");
    let i = 0;
    [...h.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(" ")); return; }
          const s = document.createElement("span");
          s.className = "w"; s.style.setProperty("--i", i++); s.textContent = part;
          frag.append(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) {
        n.classList.add("w"); n.style.setProperty("--i", i++);
      }
    });
    requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add("go")));
  }

  /* ---------------- Language ---------------- */
  function applyLang(l) {
    lang = T[l] ? l : "en";
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.title = t("meta.title");
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
    const lb = $("#langBtn");
    lb.textContent = lang === "en" ? "عربي" : "EN";
    lb.setAttribute("aria-label", t("lang.switch"));
    lb.lang = lang === "en" ? "ar" : "en";
    $(".icon-btn[data-close]").setAttribute("aria-label", t("modal.close"));
    $("#modalOpen").setAttribute("aria-label", t("modal.open"));

    renderMarquee(); renderWorks(); renderServices(); renderProcess(); renderAbout(); renderContact(); renderPhone();
    fillIcons();
    splitHero();
    observeReveals(true);
    try { sessionStorage.setItem("lang", lang); } catch {}
  }
  $("#langBtn").addEventListener("click", () => applyLang(lang === "en" ? "ar" : "en"));

  /* ---------------- Reveal on scroll (down and up) ---------------- */
  // Plays when an element comes into view: from below when scrolling down, from above when scrolling up.
  // Only opacity + transform are animated, so the browser does it on the GPU and scrolling stays smooth.
  const canObserve = "IntersectionObserver" in window && !reduceMotion;
  const io = canObserve ? new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.toggle("from-top", e.boundingClientRect.top < 0);
    e.target.classList.add("in");
  }), { threshold: 0, rootMargin: "0px 0px -6% 0px" }) : null;
  // once it is well off screen, reset it so it plays again next time
  // (the 100px margin stops it from resetting while its own slide-in nudges it past the edge)
  const out = canObserve ? new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) e.target.classList.remove("in");
  }), { threshold: 0, rootMargin: "100px 0px 100px 0px" }) : null;
  function observeReveals() {
    $$("[data-reveal]").forEach((el) => {
      if (!canObserve) { el.classList.add("in"); return; }
      if (el.dataset.watch) return;
      el.dataset.watch = "1";
      io.observe(el); out.observe(el);
    });
  }

  /* ---------------- Nav ---------------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#burger").addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    $("#burger").setAttribute("aria-expanded", open);
  });
  $$("#navLinks a, .nav-actions .btn").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); $("#burger").setAttribute("aria-expanded", false); }));
  if ("IntersectionObserver" in window) {
    const links = $$("#navLinks a");
    const so = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["work", "services", "process", "about", "contact"].forEach((id) => { const s = document.getElementById(id); if (s) so.observe(s); });
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape") { closePlayer(); nav.classList.remove("open"); } });

  /* ---------------- Copy email ---------------- */
  const toast = $("#toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }
  $("#copyBtn").addEventListener("click", async () => {
    const email = `${S.email.user}@${S.email.domain}`;
    try { await navigator.clipboard.writeText(email); }
    catch {
      const ta = document.createElement("textarea"); ta.value = email; document.body.append(ta); ta.select();
      try { document.execCommand("copy"); } catch {} ta.remove();
    }
    showToast(t("contact.copied"));
  });

  /* ---------------- Pointer effects ---------------- */
  if (canHover && !reduceMotion) {
    document.addEventListener("pointermove", (e) => {
      const el = e.target.closest && e.target.closest(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });

    const hero = $(".hero"), stage = $("#stage");
    const chips = $$(".chip", stage);
    const depth = [18, -14, 12, -20];
    hero.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (innerHeight / 2)));
      stage.style.setProperty("--ry", `${dx * 12}deg`);
      stage.style.setProperty("--rx", `${-dy * 9}deg`);
      chips.forEach((c, i) => { c.style.setProperty("--tx", `${dx * depth[i]}px`); c.style.setProperty("--ty", `${dy * depth[i]}px`); });
    }, { passive: true });
    hero.addEventListener("pointerleave", () => {
      ["--rx", "--ry"].forEach((p) => stage.style.setProperty(p, "0deg"));
      chips.forEach((c) => { c.style.setProperty("--tx", "0px"); c.style.setProperty("--ty", "0px"); });
    });
  }

  /* ---------------- Particles rising in the background ---------------- */
  const embers = $("#embers");
  if (embers && !reduceMotion) {
    const n = innerWidth < 700 ? 12 : 22;
    const rnd = (a, b) => a + Math.random() * (b - a);
    let html = "";
    for (let i = 0; i < n; i++) {
      const t = rnd(5, 10);
      html += `<i style="--x:${rnd(0, 100).toFixed(1)}%;--s:${rnd(2, 4.5).toFixed(1)}px;--t:${t.toFixed(1)}s;--d:${(-rnd(0, t)).toFixed(1)}s;--dx:${rnd(-12, 12).toFixed(1)}vw;--o:${rnd(.35, .9).toFixed(2)}"></i>`;
    }
    embers.innerHTML = html;
  }

  /* ---------------- Logo: the playhead plays through the letters ---------------- */
  const playMark = (svg) => $$("animate, animateTransform", svg).forEach((an) => an.beginElement());
  const rewindMark = (svg) => { $("clipPath rect", svg).setAttribute("width", "0"); $(".ph", svg).setAttribute("transform", "translate(0 0)"); };
  const navMark = $(".brand .scrub"), aboutMark = $(".monogram .scrub");
  if (!reduceMotion && navMark && navMark.pauseAnimations) {
    rewindMark(navMark);
    setTimeout(() => playMark(navMark), 350);
    let last = 0;
    $(".brand").addEventListener("mouseenter", () => { const n = Date.now(); if (n - last > 1700) { last = n; playMark(navMark); } });
    let aboutSeen = false;
    if (aboutMark) {
      rewindMark(aboutMark);
      const io = new IntersectionObserver((es) => es.forEach((e) => { aboutSeen = e.isIntersecting; if (aboutSeen) playMark(aboutMark); }), { threshold: 0.6 });
      io.observe(aboutMark);
    }
    // replay every 7 seconds (only while the tab is open in front; the About logo only while it is on screen)
    setInterval(() => {
      if (document.hidden) return;
      last = Date.now(); playMark(navMark);
      if (aboutMark && aboutSeen) playMark(aboutMark);
    }, 7000);
  }

  /* ---------------- Glow that follows the mouse ---------------- */
  const glow = $("#cursorGlow");
  if (glow && !reduceMotion && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty, s = 1, ts = 1, lx = tx, ly = ty, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.075; y += (ty - y) * 0.075;
      ts += (1 - ts) * 0.035; s += (ts - s) * 0.08;
      glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(1 - s) > 0.4 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const v = Math.hypot(e.clientX - lx, e.clientY - ly);
      lx = tx = e.clientX; ly = ty = e.clientY;
      ts = Math.min(1.45, Math.max(ts, 1 + v / 140));
      glow.classList.add("on");
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => glow.classList.remove("on"));
  }

  /* ---------------- Start ---------------- */
  $("#year").textContent = new Date().getFullYear();
  // Every new visit opens in English (defaultLang). A switch to Arabic is kept only while the tab is open.
  // A link ending in ?lang=ar opens straight in Arabic.
  let start = S.defaultLang || "en";
  try {
    const q = new URLSearchParams(location.search).get("lang");
    const saved = sessionStorage.getItem("lang");
    if (q === "ar" || q === "en") start = q;
    else if (saved) start = saved;
    localStorage.removeItem("lang");
  } catch {}
  applyLang(start);
})();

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
      "hero.sub": "I'm Ahmed, a motion designer and video editor crafting short-form content for creators and brands. From raw footage to final cut, I handle the edit, captions, sound and motion graphics, built to hold attention to the last second.",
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
      "about.p1": "I'm Ahmed, a motion designer and video editor specializing in short-form video. I work with creators and brands on editing and motion graphics, delivering every video polished down to the details and ready to publish.",
      "about.p2": "I've worked with clients across Egypt and the Gulf on reels, ads, motion graphics and color grading, and every project has the same goal: a video that holds the viewer from the first second to the last.",
      "about.loc": "Based in Egypt · Working remotely", "about.focus": "Short-form · Motion · Editing", "about.tools": "Toolkit",
      "contact.kicker": "Contact", "contact.title": "Got a video that needs to <em>move?</em>",
      "contact.sub": "Tell me about your project and I'll get back to you with ideas.",
      "contact.email": "Email me", "contact.wa": "Chat on WhatsApp", "contact.copy": "Copy email", "contact.copied": "Email copied", "contact.subject": "New project inquiry",
      "footer.rights": "All rights reserved.", "footer.top": "Back to top",
      "footer.tag": "Motion designer & video editor. Short-form videos that hold the viewer to the last second.",
      "footer.browse": "Browse", "footer.connect": "Connect", "footer.made": "Made frame by frame", "footer.email": "Email",
      "social.whatsapp": "WhatsApp", "social.linkedin": "LinkedIn", "social.facebook": "Facebook", "social.instagram": "Instagram", "social.behance": "Behance", "social.youtube": "YouTube", "social.tiktok": "TikTok", "social.x": "X",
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
      "hero.title": "فيديوهات <em>تخطف العين</em><br>من أول ثانية.",
      "hero.sub": "أنا أحمد، موشن ديزاينر ومونتير متخصص في الفيديوهات القصيرة لصناع المحتوى والبراندات. بستلم الفوتيج الخام وبسلّمه نسخة نهائية جاهزة للنشر: مونتاج وكابشن وصوت وموشن جرافيك، معمولة عشان تمسك المشاهد لآخر ثانية.",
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
      "about.p1": "أنا أحمد، موشن ديزاينر ومونتير متخصص في الفيديوهات القصيرة. بشتغل مع صنّاع المحتوى والبراندات على المونتاج والموشن جرافيك، وبسلّم كل فيديو متظبط في كل تفاصيله وجاهز للنشر.",
      "about.p2": "اشتغلت مع عملاء في مصر والخليج على ريلز وإعلانات وموشن جرافيك وتلوين، وفي كل مشروع هدفي واحد: فيديو يشد المشاهد من أول ثانية لحد آخر ثانية.",
      "about.loc": "من مصر · بشتغل أونلاين", "about.focus": "فيديوهات قصيرة · موشن · مونتاج", "about.tools": "الأدوات",
      "contact.kicker": "كلمني", "contact.title": "عندك فيديو محتاج <em>يتحرّك؟</em>",
      "contact.sub": "احكيلي عن مشروعك، وهرد عليك بأفكار.",
      "contact.email": "ابعتلي إيميل", "contact.wa": "كلمني واتساب", "contact.copy": "انسخ الإيميل", "contact.copied": "الإيميل اتنسخ", "contact.subject": "مشروع جديد",
      "footer.rights": "كل الحقوق محفوظة.", "footer.top": "لفوق",
      "footer.tag": "موشن ديزاينر ومونتير. فيديوهات قصيرة بتمسك المشاهد لحد آخر ثانية.",
      "footer.browse": "تصفّح", "footer.connect": "تواصل", "footer.made": "معمول فريم بفريم", "footer.email": "إيميل",
      "social.whatsapp": "واتساب", "social.linkedin": "لينكدإن", "social.facebook": "فيسبوك", "social.instagram": "انستجرام", "social.behance": "بيهانس", "social.youtube": "يوتيوب", "social.tiktok": "تيك توك", "social.x": "إكس",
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

  // Visitor counter (Umami, loaded in index.html): notes which video or button was used.
  // If the counter is missing or blocked, nothing happens.
  const hit = (what) => { try { window.umami.track(String(what).slice(0, 50)); } catch {} };

  function openPlayer({ title, url, ratio, name }) {
    const v = parseVideo(url);
    if (!v) return;
    hit("Video: " + (name || title));   // English name in both languages, so one video is one line in the report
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
    html.classList.add("playing"); playReel();   // the page behind the window rests, so the video gets all the power
    document.body.style.overflow = "hidden";
    $("[data-close].icon-btn", modal).focus();
  }
  function closePlayer() {
    if (modal.hidden) return;
    modal.hidden = true;
    modalMedia.innerHTML = "";
    html.classList.remove("playing"); playReel();
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closePlayer(); });

  /* ---------------- Rendering ---------------- */
  const PALETTES = [["rgb(var(--A1))", "rgb(var(--P1))"], ["rgb(var(--S1))", "rgb(var(--A2))"], ["rgb(var(--P1))", "rgb(var(--A1))"], ["rgb(var(--A2))", "rgb(var(--P2))"]];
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
      openPlayer({ title: tr(w.title), url: w.url, ratio: w.ratio || c.dataset.shape || "9:16", name: (w.title && w.title.en) || w.title });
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
  /* ---------- Service cards: tap and the text blurs out, a small demo blurs in (Ahmed's blur in / blur out) ---------- */
  const SVC_TXT = {
    en: { views: "views", cap: [["Ideas", "you", "can", "see"], ["without", "extra", "text"]] },
    ar: { views: "مشاهدة", cap: [["الفكرة", "بتوصل"], ["من", "غير"], ["كلام", "كتير"]] }
  };
  const ACCENT = "rgb(var(--A1))";
  const SVC_ICONS = {
    // After Effects graph editor: an eased speed curve with its two handles
    motion: `<svg class="si i-motion" viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 26C14 26 18 6 27 6"/><path d="M5 26h7M27 6h-7" stroke-opacity=".55"/>
      <circle cx="5" cy="26" r="2" fill="#fff"/><circle cx="27" cy="6" r="2" fill="#fff"/>
      <circle class="acc" cx="12.5" cy="26" r="2.2" fill="${ACCENT}" stroke="none"/><circle class="acc" cx="19.5" cy="6" r="2.2" fill="${ACCENT}" stroke="none"/></svg>`,
    // a vertical video with its progress bar
    edit: `<svg class="si i-edit" viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="9" y="3.5" width="14" height="21" rx="3.5"/><path d="M14 10.8v6.4l5-3.2z" fill="#fff"/>
      <path d="M5 28.5h22" stroke-opacity=".35"/><path class="prog acc" d="M5 28.5h13" stroke="${ACCENT}" stroke-width="2.2"/></svg>`,
    // a caption line under a speaker, one word in gold
    captions: `<svg class="si i-cap" viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="16" cy="9" r="4"/><path d="M8.5 20c1.3-3.3 4.2-5 7.5-5s6.2 1.7 7.5 5" stroke-opacity=".55"/>
      <rect x="3.5" y="23" width="10" height="5" rx="2" fill="#fff" stroke="none"/><rect class="w2 acc" x="15.5" y="23" width="13" height="5" rx="2" fill="${ACCENT}" stroke="none"/></svg>`,
    // a clean waveform, the loud middle in gold
    sound: `<svg class="si i-sound" viewBox="0 0 32 32" fill="none" stroke-width="2.3" stroke-linecap="round" aria-hidden="true">
      ${[[4, 4], [8.5, 10], [13, 17], [17.5, 22], [22, 13], [26.5, 7]].map(([x, h], i) =>
        `<path${i === 2 || i === 3 ? ' class="acc"' : ""} d="M${x} ${16 - h / 2}V${16 + h / 2}" stroke="${i === 2 || i === 3 ? ACCENT : "#fff"}" style="--i:${i}"/>`).join("")}</svg>`
  };

  const rawH = (i) => .1 + ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
  // sound card: a mirrored waveform like in an audio editor. The ±6 dB lines sit at 76 % of full height:
  // the clean mix stays inside them, the raw take is uneven and clips past them.
  const SND_N = 48, SND_LIM = .76;
  const sndX = (i) => i / (SND_N - 1);
  const sndEnv = (i) => Math.pow(Math.sin(Math.PI * (.04 + .92 * sndX(i))), .7);   // quiet edges, full in the middle
  const sndClean = (i) => Math.min(SND_LIM - .04, .16 + .52 * sndEnv(i) * (.84 + .16 * Math.sin(i * 2.7)) + .035 * Math.sin(i * 5.3));
  const sndRaw = (i) => Math.max(.05, Math.min(1, (.12 + .98 * sndEnv(i)) * (.2 + .85 * (rawH(i * 3 + 1) - .1))));
  const sndGold = (i) => Math.abs(i - (SND_N - 1) / 2) < 3.5;   // the loud middle, in gold

  // the simple person icon (round head + rounded shoulders, no neck), drawn once so it never stretches
  const BUST = `<svg class="bust" viewBox="0 0 100 110" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path class="b-body" d="M16 110V96C16 80 31 70 50 70S84 80 84 96V110Z"/>
      <circle class="b-head" cx="50" cy="44" r="18"/></svg>`;

  function sceneHTML(k) {
    const D = SVC_TXT[lang] || SVC_TXT.en;
    if (k === "motion") return `<div class="s-motion">
        <div class="sv-num" data-bi><b>1.2M</b><small>${esc(D.views)}</small></div>
        <div class="sv-bars">${[.32, .48, .4, .62, .8, 1].map((h, i) => `<i class="lg${i === 5 ? " gold" : ""}" style="--h:${h}" data-bi></i>`).join("")}</div></div>`;
    if (k === "edit") return `<div class="s-edit">
        <div class="sv-frame lg" data-bi><div class="sv-shot">${BUST}</div><span class="sv-zoom">ZOOM</span></div>
        <div class="sv-track">${[1.2, .8, 1, 1.4, .9].map((w) => `<i class="lg" style="--w:${w}" data-bi></i>`).join("")}<b class="sv-ph" data-bi></b></div></div>`;
    if (k === "captions") return `<div class="s-cap"><span class="sv-who" data-bi>${BUST}</span>
        <div class="sv-line lg" data-bi>${D.cap[0].map((w) => `<span>${esc(w)}</span>`).join("")}</div></div>`;
    if (k === "sound") return `<div class="s-sound"><div class="sv-wave" data-bi>
        <span class="sv-lim"></span><span class="sv-lim lo"></span><span class="sv-db"><bdi dir="ltr">−6 dB</bdi></span>
        <div class="sv-wv">${Array.from({ length: SND_N }, (_, i) => `<i class="${sndGold(i) ? "pk" : ""}" style="--h:${sndClean(i).toFixed(3)};--k:${(sndRaw(i) / sndClean(i)).toFixed(3)};--i:${Math.abs(i - (SND_N - 1) / 2).toFixed(1)}"></i>`).join("")}</div></div></div>`;
    return "";
  }

  /* blur in: the blur holds for the first 30 %, opacity rises over the whole In; no scale, no slide */
  // A blur under BLUR_MIN can't be seen, but for it the graphics chip had to stop and prepare two extra programs
  // (the whole page froze for about a second in total the first time the cards played). So it jumps over that part.
  const BLUR = 14, BLUR_MIN = .7, BLUR_CUT = BLUR_MIN / BLUR;
  const blurIn = (el, delay = 0, dur = 420) => el.animate([
    { filter: `blur(${BLUR}px)`, opacity: 0 },
    { filter: `blur(${BLUR}px)`, opacity: .3, offset: .3 },
    { filter: `blur(${BLUR_MIN}px)`, opacity: 1 - .7 * BLUR_CUT, offset: 1 - .7 * BLUR_CUT },
    { filter: "blur(0px)", opacity: 1 - .7 * BLUR_CUT, offset: 1 - .7 * BLUR_CUT },
    { filter: "blur(0px)", opacity: 1 }], { duration: reduceMotion ? 1 : dur, delay: reduceMotion ? 0 : delay, easing: "cubic-bezier(.33,0,.2,1)", fill: "both" });
  const blurOut = (el, delay = 0, dur = 160) => el.animate([
    { filter: "blur(0px)", opacity: 1 },
    { filter: "blur(0px)", opacity: 1 - BLUR_CUT, offset: BLUR_CUT },
    { filter: `blur(${BLUR_MIN}px)`, opacity: 1 - BLUR_CUT, offset: BLUR_CUT },
    { filter: `blur(${BLUR}px)`, opacity: 0 }], { duration: reduceMotion ? 1 : dur, delay: reduceMotion ? 0 : delay, easing: "ease-in", fill: "both" });
  const later = (card, fn, ms) => { const t = setTimeout(fn, ms); (card._t = card._t || []).push(t); };
  // stops the demo's own animations only: the icon's CSS loop must keep running (cancelling it would freeze the icon for good)
  const isCssLoop = (a) => typeof CSSAnimation !== "undefined" && a instanceof CSSAnimation;
  const stopCard = (card) => { (card._t || []).forEach(clearTimeout); card._t = []; card.getAnimations({ subtree: true }).forEach((a) => { if (!isCssLoop(a)) a.cancel(); }); };

  function openService(card) {
    stopCard(card);
    card.classList.add("open"); card.setAttribute("aria-expanded", "true");
    const scene = $(".sv-scene", card);
    scene.innerHTML = sceneHTML(card.dataset.demo);
    if (!reduceMotion && card.dataset.demo === "sound") $(".s-sound", scene).classList.add("raw");   // start raw, so nothing snaps
    const items = $$("[data-bi]", $(".svc-stage", card));
    items.forEach((e) => (e.style.opacity = 0));
    blurOut($(".svc-content", card), 0, 180);
    items.forEach((e, i) => blurIn(e, 200 + Math.min(i, 8) * 90));
    if (!reduceMotion) later(card, () => playScene(card), 450);
  }

  function closeService(card) {
    stopCard(card);
    $$("[data-bi]", $(".svc-stage", card)).forEach((e) => blurOut(e, 0, 140));
    blurIn($(".svc-content", card), 140, 380);
    later(card, () => { card.classList.remove("open"); card.setAttribute("aria-expanded", "false"); }, 360);
  }

  function playScene(card) {
    const k = card.dataset.demo, s = $(".sv-scene", card), D = SVC_TXT[lang] || SVC_TXT.en;
    if (k === "motion") {
      const b = $(".sv-num b", s), t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 1600), n = 1.2e6 * (1 - Math.pow(1 - p, 3));
        b.textContent = n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : String(Math.round(n));
        if (p < 1 && card.classList.contains("open")) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      $$(".sv-bars i", s).forEach((bar, i) => bar.animate([{ transform: "scaleY(.05)" }, { transform: `scaleY(${bar.style.getPropertyValue("--h")})` }],
        { duration: 900, delay: i * 110, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }));
      later(card, () => {
        const g = $(".sv-bars i.gold", s); g.classList.add("glint", "go");
        g.animate([{ transform: "scaleY(1)" }, { transform: "scale(1.06,.96)" }, { transform: "scaleY(1)" }], { duration: 420, easing: "ease-out" });
      }, 1250);
    }
    if (k === "edit") {
      const clips = $$(".sv-track i", s), ph = $(".sv-ph", s), shot = $(".sv-shot", s), zoom = $(".sv-zoom", s), track = $(".sv-track", s);
      const SH = ["rgb(var(--P2) / .55)", "rgb(var(--S1) / .45)", "rgb(var(--A1) / .45)", "rgb(var(--P1) / .6)", "rgb(var(--S2) / .4)"];
      const dir = document.documentElement.dir === "rtl" ? -1 : 1;
      const sweep = 2000, total = clips.reduce((a, x) => a + parseFloat(x.style.getPropertyValue("--w")), 0);
      ph.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dir * (track.clientWidth - 2)}px)` }], { duration: sweep, easing: "linear", fill: "forwards" });
      let acc = 0;
      clips.forEach((x, i) => {
        const at = sweep * acc / total;
        later(card, () => { clips.forEach((y) => y.classList.toggle("on", y === x)); shot.style.setProperty("--shot", SH[i]); }, at);
        if (i === 3) later(card, () => {
          shot.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)", offset: .3 }, { transform: "scale(1.3)", offset: .7 }, { transform: "scale(1)" }], { duration: 900, easing: "cubic-bezier(.65,0,.35,1)" });
          blurIn(zoom, 0, 300); later(card, () => blurOut(zoom, 0, 160), 700);
        }, at + 60);
        acc += parseFloat(x.style.getPropertyValue("--w"));
      });
      later(card, () => clips.forEach((y) => y.classList.remove("on")), sweep + 300);
    }
    if (k === "captions") {
      const line = $(".sv-line", s);
      let t = 100;
      D.cap.forEach((ch, ci) => {
        later(card, () => { line.innerHTML = ch.map((w) => `<span style="opacity:0">${esc(w)}</span>`).join(""); }, t);
        ch.forEach((_, wi) => later(card, () => {
          const ws = $$("span", line);
          ws.forEach((x, j) => x.classList.toggle("now", j === wi));
          blurIn(ws[wi], 0, 260);
        }, t + 40 + wi * 320));
        t += 40 + ch.length * 320 + 380;
      });
    }
    if (k === "sound") {
      // the card opened in its raw look (see openService). Simple and smooth: the uneven grey take eases, in one calm
      // move, into the clean white-and-gold mix inside the ±6 dB lines (middle bars first). No words.
      // Both the move and the colour are plain CSS transitions, see .sv-wave i / .sv-wv (not .sv-bars: that is the motion card's).
      const d = $(".s-sound", s);
      later(card, () => d.classList.remove("raw"), 300);
    }
  }

  function renderServices() {
    $("#servicesGrid").innerHTML = (S.services || []).map((s, i) => {
      const k = s.icon || "motion", title = esc(tr(s.title));
      return `
      <article class="service glass spot" data-reveal style="--d:${i % 2}" data-demo="${esc(k)}" tabindex="0" role="button" aria-expanded="false" aria-label="${title}">
        <span class="svc-toggle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 6.5v11M6.5 12h11"/></svg></span>
        <div class="svc-content">
          <div class="service-ico">${SVC_ICONS[k] || icon(k)}</div>
          <h3>${title}</h3>
          <p>${esc(tr(s.text))}</p>
          <div class="tags">${(s.tags || []).map((x) => `<span>${esc(tr(x))}</span>`).join("")}</div>
        </div>
        <div class="svc-stage" aria-hidden="true"><div class="sv-scene"></div><div class="sv-foot"><span class="sv-title" data-bi>${title}</span></div></div>
      </article>`;
    }).join("");
    $$("#servicesGrid .service").forEach((card) => {
      $$("[data-bi]", card).forEach((e) => (e.style.opacity = 0));
      const toggle = () => {
        // a tap while the card is playing by itself keeps it open (it stops closing on its own)
        if (card._auto) { endAuto(card); return; }
        card.classList.contains("open") ? closeService(card) : openService(card);
      };
      card.addEventListener("click", (e) => { if (!e.target.closest("a")) toggle(); });
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });
    watchServices();
  }

  /* Scrolling to a card plays its demo once by itself, then it goes back to the text.
     It plays again the next time it scrolls into view. Tapping still opens and closes it. */
  const SVC_PLAY_MS = { motion: 3300, edit: 3500, captions: 5200, sound: 3300 };
  let svcIO = null;
  const endAuto = (card) => { clearTimeout(card._autoT); card._auto = false; };
  function autoPlay(card) {
    card._auto = true;
    openService(card);
    card._autoT = setTimeout(() => { if (card._auto) { card._auto = false; closeService(card); } }, SVC_PLAY_MS[card.dataset.demo] || 3500);
  }
  // A card has to stay in view for 0.5 s before it may play. Cards then play together, each starting a moment
  // after the one before it, always in page order (motion, editing, captions, sound).
  const SVC_GAP = 350;
  let svcNextAt = 0;
  function pumpServices() {
    $$("#servicesGrid .service").forEach((c) => {
      if (!c._ready || c._seen || c.classList.contains("open")) return;
      c._seen = true;
      const now = performance.now(), at = Math.max(now, svcNextAt);
      svcNextAt = at + SVC_GAP;
      c._wait = setTimeout(() => { if (c._ready) autoPlay(c); }, at - now);
    });
  }
  function watchServices() {
    if (svcIO) svcIO.disconnect();
    svcNextAt = 0;
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    svcIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const card = en.target;
        card.classList.toggle("live", en.isIntersecting);   // the small icon moves by itself while the card is on screen
        if (en.isIntersecting && en.intersectionRatio >= .6) {
          if (card._ready || card._visT) return;
          card._visT = setTimeout(() => { card._visT = 0; card._ready = true; pumpServices(); }, 500);
        } else if (!en.isIntersecting) {
          clearTimeout(card._visT); clearTimeout(card._wait); card._visT = 0; card._ready = false; card._seen = false;
          // scrolled away: any open card (played by itself or tapped) goes back to its text,
          // so it is normal again when you come back
          endAuto(card);
          if (card.classList.contains("open")) closeService(card);
        }
      });
    }, { threshold: [0, .6] });
    $$("#servicesGrid .service").forEach((c) => svcIO.observe(c));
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

  /* ---------------- Ahmed's photo: in the hero (instead of the phone) or in About ----------------
     content.js photo.where picks the spot; ?photo=hero|about|none in the address overrides it (for comparing). */
  const PHOTO_SPOT = (() => {
    const q = new URLSearchParams(location.search).get("photo");
    const w = q != null ? q : (S.photo && S.photo.where) || "";
    return S.photo && S.photo.src && (w === "hero" || w === "about") ? w : "";
  })();
  function renderPhoto() {
    const alt = tr(S.name);
    const stage = $("#stage");
    if (stage) {
      stage.classList.toggle("has-photo", PHOTO_SPOT === "hero");
      let fig = $(".portrait", stage);
      if (PHOTO_SPOT === "hero" && !fig) {
        fig = document.createElement("figure");
        fig.className = "portrait";
        fig.innerHTML = `<img src="${esc(S.photo.src)}" alt="" width="960" height="1200" decoding="async" fetchpriority="high">`;
        $("#reelBtn").before(fig);
      }
      if (fig) $("img", fig).alt = alt;
    }
    const mono = $(".about-card .monogram");
    if (mono) {
      mono.classList.toggle("has-photo", PHOTO_SPOT === "about");
      let img = $("img", mono);
      if (PHOTO_SPOT === "about" && !img) {
        img = document.createElement("img");
        img.src = S.photo.src; img.width = 960; img.height = 1200; img.loading = "lazy"; img.decoding = "async";
        mono.append(img);
        mono.removeAttribute("aria-hidden");
      }
      if (img) img.alt = alt;
    }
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
    const sname = (k) => esc(t("social." + k) || k);   // in the page's language (واتساب، لينكدإن… in Arabic)
    $("#socials").innerHTML = Object.entries(S.socials || {})
      .filter(([k, url]) => url && k !== "whatsapp")
      .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener me" aria-label="${sname(k)}" title="${sname(k)}">${icon(ICONS[k] ? k : "external")}</a>`)
      .join("");
    // footer "Connect" column: email first, then every social that has a link (WhatsApp included)
    const foot = $("#footLinks");
    if (foot) {
      const links = [];
      if (email) links.push(`<li><a href="mailto:${esc(email)}">${esc(t("footer.email"))}</a></li>`);
      Object.entries(S.socials || {}).filter(([, url]) => url)
        .forEach(([k, url]) => links.push(`<li><a href="${esc(url)}" target="_blank" rel="noopener me">${sname(k)}</a></li>`));
      foot.innerHTML = links.join("");
    }
  }

  let playReel = () => {};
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
        // (one animation the GPU runs by itself; it is only set again when the video starts, stops, loops or jumps)
        let run = null;
        const sync = (e) => {
          if (!bar.animate || !(vid.duration > 0) || !isFinite(vid.duration)) return;
          if (!run) run = bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: vid.duration * 1000, iterations: Infinity });
          run.currentTime = vid.currentTime * 1000;
          if (vid.paused || e.type === "waiting") run.pause(); else run.play();
        };
        ["loadedmetadata", "playing", "pause", "waiting", "seeked"].forEach((n) => vid.addEventListener(n, sync));
        vid.src = S.showreel.video;
        // it plays only while the phone is on screen and no video window is open
        let seen = true;
        playReel = () => { if (!reduceMotion && seen && modal.hidden) vid.play().catch(() => {}); else vid.pause(); };
        if ("IntersectionObserver" in window) new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; playReel(); }).observe(btn);
        else playReel();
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
    btn.onclick = () => openPlayer({ title: feat.title, url: feat.url, ratio: feat.ratio, name: feat.reel ? "Showreel" : feat.title });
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
      } else if (n.nodeType === 1 && n.tagName !== "BR") {   // a <br> stays a plain line break
        n.classList.add("w"); n.style.setProperty("--i", i++);
      }
    });
    // while the logo intro is on screen, the words wait; the intro adds "go" when it leaves
    if (!html.classList.contains("intro")) requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add("go")));
  }

  /* ---------------- Numbers under the bio ---------------- */
  const fmtNum = (n) => String(n);   // Western digits in both languages, like the dates
  function renderStats() {
    const box = $("#heroStats");
    if (!box) return;
    const list = S.stats || [];
    box.hidden = !list.length;
    box.innerHTML = list.map((s) => `<div class="stat"><dt><bdi dir="${lang === "ar" ? "rtl" : "ltr"}"><b data-n="${+s.n || 0}">${fmtNum(+s.n || 0)}</b>${s.plus ? "<i>+</i>" : ""}</bdi></dt><dd>${esc(tr(s.label))}</dd></div>`).join("");
  }
  // The numbers count up from 0 (once, when the hero first shows). They are small, so every step has to stay long enough
  // to be read: the count waits until the opening screen has left (WAIT), goes slowly (RUN), and all of them land together.
  function countStats() {
    const nums = $$("#heroStats b[data-n]");
    if (reduceMotion || !nums.length) return;
    const t0 = performance.now(), WAIT = 500, RUN = 2200;
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0 - WAIT) / RUN)), e = Math.pow(p, .74);
      nums.forEach((b) => { const v = fmtNum(Math.floor(+b.dataset.n * e + .001)); if (b.textContent !== v) b.textContent = v; });
      if (p < 1) requestAnimationFrame(step);
    };
    nums.forEach((b) => { b.textContent = fmtNum(0); });
    requestAnimationFrame(step);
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

    renderMarquee(); renderWorks(); renderServices(); renderProcess(); renderAbout(); renderContact(); renderPhone(); renderStats(); renderPhoto();
    fillIcons();
    splitHero();
    observeReveals(true);
    try { sessionStorage.setItem("lang", lang); } catch {}
  }

  // Switching the language leaves you exactly where you were: the part you are looking at stays at the same height on the screen,
  // and at the very bottom you stay at the very bottom.
  const LANDMARKS = ".hero, .marquee, main > .section, .section-head, .filters, .group-head, .works .card, .service, .about-copy > *, .about-card, .contact, .footer";
  function keepPlace(change) {
    const marks = $$(LANDMARKS), from = nav.getBoundingClientRect().bottom, to = innerHeight * .55;
    const atEnd = html.scrollHeight - innerHeight - scrollY < 8;
    let k = -1, at = 0, line = to;
    marks.forEach((m, i) => {   // the first part that starts on the screen, under the bar, keeps its top where it is
      const b = m.getBoundingClientRect();
      if (b.height && b.top >= from && b.top < line) { k = i; line = b.top; }
    });
    if (k < 0) {
      line = innerHeight * .4;
      marks.forEach((m, i) => {   // nothing starts here: you are inside a part, so stay equally far down it (the last hit is the smallest part)
        const b = m.getBoundingClientRect();
        if (b.height && b.top <= line && b.bottom > line) { k = i; at = (line - b.top) / b.height; }
      });
    }
    const pictures = new Map($$(".works .card[data-i]").map((c) => [c.dataset.i, c]));
    html.style.overflowAnchor = "none";      // the browser's own correction would come on top of this one
    html.style.scrollBehavior = "auto";
    change();
    // the thumbnails that are already loaded move over to the new cards, so none of them blinks
    $$(".works .card[data-i]").forEach((c) => {
      const was = pictures.get(c.dataset.i), now = $("img", c), old = was ? $$("img", was) : [];
      if (!now || !old.length || !old.every((x) => x.complete && x.naturalWidth)) return;
      now.replaceWith(...old);
      if (was.dataset.shape) c.dataset.shape = was.dataset.shape;
      c.classList.toggle("fit", was.classList.contains("fit"));
    });
    const after = $$(LANDMARKS), el = after.length === marks.length ? after[k] : null;
    const put = () => {
      const b = el && el.getBoundingClientRect();
      if (atEnd) scrollTo(0, html.scrollHeight);
      else if (b && b.height && scrollY > 0) scrollTo(0, scrollY + b.top + b.height * at - line);
      return scrollY;
    };
    const y = put();
    $$("[data-reveal]:not(.in)").forEach((m) => {   // what is on screen is simply there in the other language, it doesn't come in again
      const b = m.getBoundingClientRect();
      if (b.bottom > 0 && b.top < innerHeight) m.classList.add("in", "still");
    });
    const done = () => { html.style.overflowAnchor = html.style.scrollBehavior = ""; };
    // a font that arrives late can still change a height: once more then, unless you have scrolled in the meantime
    if (document.fonts && document.fonts.status === "loading") document.fonts.ready.then(() => { if (Math.abs(scrollY - y) < 2) put(); done(); });
    else requestAnimationFrame(done);
  }
  // the other language's fonts are fetched first (when the button is touched), so its text doesn't change shape after it shows
  const FONTS = { ar: ["400", "500", "600", "700"].map((w) => `${w} 1em Alexandria`), en: ["400 1em Inter", "500 1em Inter", "600 1em Inter", "500 1em Unbounded", "600 1em Unbounded"] };
  const other = () => (lang === "en" ? "ar" : "en");
  const fonts = (l) => (document.fonts && document.fonts.load ? Promise.all(FONTS[l].map((x) => document.fonts.load(x, l === "ar" ? "ع1" : "a1"))).catch(() => {}) : Promise.resolve());
  let switching = false;
  ["pointerenter", "pointerdown", "focus"].forEach((e) => $("#langBtn").addEventListener(e, () => fonts(other()), { passive: true }));
  $("#langBtn").addEventListener("click", () => {
    if (switching) return;
    switching = true;
    const l = other();
    Promise.race([fonts(l), new Promise((d) => setTimeout(d, 350))]).then(() => { switching = false; keepPlace(() => applyLang(l)); });
  });

  /* ---------------- Reveal on scroll (down and up) ---------------- */
  // Plays when an element comes into view: from below when scrolling down, from above when scrolling up.
  // Only opacity + transform are animated, so the browser does it on the GPU and scrolling stays smooth.
  const canObserve = "IntersectionObserver" in window && !reduceMotion;
  const io = canObserve ? new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.toggle("from-top", e.boundingClientRect.top < 0);
    e.target.classList.add("in");
  }), { threshold: 0, rootMargin: "40px 0px 40px 0px" }) : null;   // starts just before it reaches the screen edge, so nothing waits to appear
  // once it is well off screen, reset it so it plays again next time
  // (the 100px margin stops it from resetting while its own slide-in nudges it past the edge)
  const out = canObserve ? new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) e.target.classList.remove("in", "still");
  }), { threshold: 0, rootMargin: "100px 0px 100px 0px" }) : null;
  function observeReveals() {
    $$("[data-reveal]").forEach((el) => {
      if (!canObserve) { el.classList.add("in"); return; }
      if (el.dataset.watch) return;
      el.dataset.watch = "1";
      io.observe(el); out.observe(el);
    });
  }

  // the parts that move all the time rest while they are off screen
  if (canObserve) {
    const rest = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("rest", !e.isIntersecting)));
    $$(".hero, .marquee").forEach((el) => rest.observe(el));
  }

  /* ---------------- Nav ---------------- */
  const nav = $("#nav");
  if ("IntersectionObserver" in window) {   // a mark at the top of the page says when it has been scrolled, so nothing runs on every scroll step
    const top = document.createElement("i");
    top.style.cssText = "position:absolute;top:0;left:0;width:1px;height:10px;pointer-events:none";
    document.body.prepend(top);
    new IntersectionObserver((es) => nav.classList.toggle("scrolled", !es[es.length - 1].isIntersecting)).observe(top);
  } else {
    const onScroll = () => nav.classList.toggle("scrolled", scrollY > 10);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  // scroll line at the top: fill + playhead follow the scroll position. New browsers do it by themselves (styles.css, scrub-fill);
  // this is for the others (transform only, once per frame)
  const scrub = $("#scrubLine");
  if (scrub && !(window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()"))) {
    const fill = scrub.firstElementChild, head = scrub.lastElementChild;
    let queued = 0;
    const draw = () => {
      queued = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      fill.style.transform = `scaleX(${p.toFixed(4)})`;
      head.style.transform = `translateX(${(p * scrub.clientWidth).toFixed(1)}px)`;
    };
    const schedule = () => { if (!queued) queued = requestAnimationFrame(draw); };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(document.body);   // "show more" etc. change the page height
    draw();
  }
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
  // "Let's talk": bring the whole contact card into view. Jumping to the section left its top padding above the card,
  // so on phones the card's bottom (the buttons) was cut off. Centre the card under the header, or if it is taller
  // than the space, put its top just under the header.
  $$('a[href="#contact"]').forEach((a) => a.addEventListener("click", (e) => {
    const card = $("#contact .contact");
    // the card's own email and WhatsApp buttons also start as "#contact" in the page and get their real link later: those must open it
    if (!card || a.getAttribute("href") !== "#contact") return;
    e.preventDefault();
    // runs right away (the menu-closing listener above already ran), never waiting on a frame
    const head = Math.max(0, nav.getBoundingClientRect().bottom), free = innerHeight - head, h = card.offsetHeight;
    const top = card.getBoundingClientRect().top + scrollY - (h + 24 <= free ? head + (free - h) / 2 : head + 12);
    const here = Math.abs(top - scrollY) < 40;
    scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
    // already at the card: its buttons answer with a small lift, one after the other
    if (here && !reduceMotion) $$(".contact-ctas .btn").forEach((b, i) => { if (b.animate) b.animate([{ scale: "1" }, { scale: "1.06" }, { scale: "1" }], { duration: 520, delay: i * 90, easing: "ease-in-out" }); });
    if (location.hash !== "#contact") history.replaceState(null, "", "#contact");
  }));
  addEventListener("keydown", (e) => { if (e.key === "Escape") { closePlayer(); nav.classList.remove("open"); } });

  /* ---------------- Copy email ---------------- */
  const toast = $("#toast");
  let toastTimer;
  function showToast(msg, ms = 2200) {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), ms);
  }
  async function copyEmail() {
    const email = `${S.email.user}@${S.email.domain}`;
    try { await navigator.clipboard.writeText(email); }
    catch {
      const ta = document.createElement("textarea"); ta.value = email; document.body.append(ta); ta.select();
      try { document.execCommand("copy"); } catch {} ta.remove();
    }
    showToast(t("contact.copied"));
  }
  $("#copyBtn").addEventListener("click", copyEmail);
  // An email link opens the visitor's mail program. Where there is none, nothing would happen at all: then the address is copied instead.
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || !S.email || !(e.target.closest && e.target.closest('a[href^="mailto:"]'))) return;
    let left = false;
    const gone = () => { left = true; };
    addEventListener("blur", gone, { once: true });
    document.addEventListener("visibilitychange", gone, { once: true });
    setTimeout(() => {
      removeEventListener("blur", gone); document.removeEventListener("visibilitychange", gone);
      if (!left && document.hasFocus()) copyEmail();
    }, 1200);
  });

  /* ---------------- Visitor counter ---------------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("a[href], #copyBtn");
    if (!el) return;
    const url = el.getAttribute("href") || "", links = S.socials || {};
    const social = Object.keys(links).find((k) => links[k] && links[k] === url);
    if (social) hit(T.en["social." + social] || social);
    else if (el.id === "copyBtn" || url.startsWith("mailto:")) hit("Email");
    else if (S.portfolio && url === S.portfolio) hit("Full portfolio");
  }, true);
  // Ahmed's own devices: opening ahmedhefzy.com/?me=1 once stops counting his visits there (?me=0 counts them again).
  try {
    const me = new URLSearchParams(location.search).get("me");
    if (me === "1" || me === "0") {
      if (me === "1") localStorage.setItem("umami.disabled", "1"); else localStorage.removeItem("umami.disabled");
      history.replaceState(null, "", location.pathname + location.hash);   // so this address is never copied to a client
      const tell = () => showToast(me === "1" ? "تمام، زياراتك من الجهاز ده مش هتتحسب" : "زياراتك من الجهاز ده هتتحسب تاني", 5000);
      if (html.classList.contains("intro") && !window.__introDone) document.addEventListener("introdone", () => setTimeout(tell, 900), { once: true });
      else tell();
    }
  } catch {}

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
  // The logo in the bar plays every 7 seconds. As one drawing it had to be drawn again 60 times a second meanwhile, and the
  // whole page stuttered. So while it plays, stacked layers lie over it and the GPU only slides them:
  // glow, outline, the filled letters inside a window that opens from the left, playhead.
  const splitMark = (svg) => {
    const copy = (...drop) => { const c = svg.cloneNode(true); c.removeAttribute("class"); ["defs", "animateTransform", ...drop].forEach((d) => $$(d, c).forEach((x) => x.remove())); return c; };
    const layer = (cls, ...kids) => { const s = document.createElement("span"); s.className = cls; s.append(...kids); return s; };
    const LINES = "g > g:first-child", LETTERS = "[clip-path]", HEAD = ".ph";
    const letters = copy(LINES, HEAD); $(LETTERS, letters).removeAttribute("clip-path");
    const head = copy(LINES, LETTERS), glow = layer("mp-glow", copy()), win = layer("mp-win", letters);
    const box = layer("mark-play", glow, copy(LETTERS, HEAD), win, head);
    svg.before(box);
    const W = 46 / 56 * 100, slide = (el, from) => [el, { transform: `translateX(${from}%)` }, { transform: "translateX(0%)" }];
    let runs = [];
    const start = (hold) => {
      runs.forEach((a) => a.cancel());
      box.classList.add("on");
      runs = [[glow, { opacity: .5 }, { opacity: 1 }], slide(win, -100), slide(letters, W), slide(head, -W)]
        .map(([el, a, b]) => el.animate([a, b], { duration: 1600, easing: "cubic-bezier(.65,0,.25,1)", fill: "both" }));
      if (hold) runs.forEach((a) => a.pause());
      else runs[0].onfinish = () => { box.classList.remove("on"); runs.forEach((a) => a.cancel()); runs = []; };
    };
    return { rewind: () => start(true), play: () => start(false) };
  };
  /* ---------------- Logo intro (every page load) ----------------
     The big AH fills as the playhead runs and a timecode counts, then the screen blurs away
     and the hero comes in. The <head> script adds html.intro on every load, but never with reduced motion; a CSS fallback hides the screen after 5 s if this code fails. */
  /* The intro itself runs from the inline script right after #intro in index.html (it starts while
     the page is still loading). Here we only wait for its "introdone" signal, then bring the hero in. */
  const introEl = $("#intro");
  const introOn = html.classList.contains("intro") && !!introEl && !window.__introDone;
  const heroIn = () => { $("#heroTitle").classList.add("go"); countStats(); };
  if (introOn) {
    document.addEventListener("introdone", heroIn, { once: true });
  } else {
    if (introEl && !introEl.classList.contains("out")) introEl.remove();   // leave a fading intro to finish
    setTimeout(countStats, 0);   // after applyLang (below) has drawn the numbers
  }

  if (!reduceMotion && navMark && navMark.pauseAnimations && navMark.animate) {
    const mark = splitMark(navMark);
    mark.rewind();
    if (introOn) document.addEventListener("introdone", () => setTimeout(mark.play, 250), { once: true });
    else setTimeout(mark.play, 350);
    let last = 0;
    $(".brand").addEventListener("mouseenter", () => { const n = Date.now(); if (n - last > 1700) { last = n; mark.play(); } });
    let aboutSeen = false;
    if (aboutMark) {
      rewindMark(aboutMark);
      const io = new IntersectionObserver((es) => es.forEach((e) => { aboutSeen = e.isIntersecting; if (aboutSeen) playMark(aboutMark); }), { threshold: 0.6 });
      io.observe(aboutMark);
    }
    // replay every 7 seconds (only while the tab is open in front; the About logo only while it is on screen)
    setInterval(() => {
      if (document.hidden) return;
      last = Date.now(); mark.play();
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
  // Every new entry (a typed address, a link, a Google result) opens in English (defaultLang).
  // A switch to Arabic is kept only on a refresh or when coming back with the Back button.
  // A link ending in ?lang=ar opens straight in Arabic.
  let start = S.defaultLang || "en";
  try {
    const q = new URLSearchParams(location.search).get("lang");
    const nav = performance.getEntriesByType("navigation")[0];
    const sameVisit = nav && (nav.type === "reload" || nav.type === "back_forward");
    const saved = sessionStorage.getItem("lang");
    if (q === "ar" || q === "en") start = q;
    else if (saved && sameVisit) start = saved;
    localStorage.removeItem("lang");
  } catch {}
  applyLang(start);
})();

/* תפריט, כותרת תחתונה והצגת התוכן מתוך content/data.js
   האתר מוכן לשפה נוספת: השפה נקבעת לפי <html lang>, והטקסטים הקבועים נמצאים ב-STRINGS.
   הגרסה האנגלית נמצאת בתיקייה en/ (lang="en" dir="ltr"); הנתונים שלה ב-content/data-en.js. */
(function () {
  const DATA = window.SITE_DATA || {};
  const C = DATA.contact || {};
  const body = document.body;
  const ROOT = body.dataset.root || "";   // "" בעמודים הראשיים, "../" בעמודים שבתוך תיקייה
  const PAGE = body.dataset.page || "";
  const LROOT = body.dataset.lroot ?? ROOT;   // שורש השפה: בעברית זהה ל-ROOT, באנגלית התיקייה en/ (קישורי ניווט ומאמרים)
  const ALT = body.dataset.alt || "";          // הנתיב לעמוד המקביל בשפה השנייה
  const LANG = (document.documentElement.lang || "he").slice(0, 2);

  // ---------- טקסטים קבועים לפי שפה ----------
  const STRINGS = {
    he: {
      locale: "he-IL",
      menu: "תפריט",
      navLabel: "ניווט ראשי",
      homeLabel: "Idan Levy, לעמוד הבית",
      types: { article: "מאמר", analysis: "ניתוח", video: "סרטון", interview: "ראיון", podcast: "פודקאסט", guide: "מדריך" },
      typesPlural: { article: "מאמרים", analysis: "ניתוחים", video: "סרטונים", interview: "ראיונות", podcast: "פודקאסטים", guide: "מדריכים" },
      read: "לקריאה", readArticle: "לקריאת המאמר", watch: "לצפייה", listen: "להאזנה", open: "לפרטים",
      play: "הפעלת הסרטון",
      enlarge: "הגדלת התמונה", close: "סגירה", prev: "התמונה הקודמת", next: "התמונה הבאה",
      online: "מקוון",
      eventSite: "לאתר האירוע",
      talkLink: "לפרטים על האירוע",
      photo: "צילום",
      all: "הכול", allTopics: "כל הנושאים",
      results: (n, art) => art ? (n === 1 ? "מאמר אחד" : `${n} מאמרים`) : (n === 1 ? "פריט אחד" : `${n} פריטים`),
      noResults: "לא נמצאו פריטים מתאימים. אפשר לנקות את הסינון ולנסות שוב.",
      disclaimer: "התוכן באתר והליווי המקצועי אינם מהווים ייעוץ השקעות, שיווק השקעות או הצעה לגיוס הון.",
      a11y: "הצהרת נגישות", privacy: "מדיניות פרטיות",
      readinessSubject: "Family Office Readiness Check",
      talkSubject: "תיאום הרצאה או סדנה",
      talkBody: "שם:\nארגון:\nאימייל:\nתיאור קצר של הקהל או האירוע:\n",
      typeGroup: "סוג תוכן", topicGroup: "קטגוריה", search: "חיפוש", listenFeedback: "האזנה למשוב",
      switchTo: "EN", switchLang: "en", switchLabel: "English"
    },
    en: {
      locale: "en-US",
      menu: "Menu",
      navLabel: "Main navigation",
      homeLabel: "Idan Levy, home page",
      types: { article: "Article", analysis: "Analysis", video: "Video", interview: "Interview", podcast: "Podcast", guide: "Guide" },
      typesPlural: { article: "Articles", analysis: "Analyses", video: "Videos", interview: "Interviews", podcast: "Podcasts", guide: "Guides" },
      read: "Read", readArticle: "Read the article", watch: "Watch", listen: "Listen", open: "Details",
      play: "Play video",
      enlarge: "Enlarge image", close: "Close", prev: "Previous image", next: "Next image",
      online: "Online",
      eventSite: "Event website",
      talkLink: "Event details",
      photo: "Photo",
      all: "All", allTopics: "All topics",
      results: (n, art) => art ? (n === 1 ? "1 article" : `${n} articles`) : (n === 1 ? "1 item" : `${n} items`),
      noResults: "No matching items found. Clear the filter and try again.",
      disclaimer: "The content of this website and any professional support do not constitute investment advice, investment marketing or an offer to raise capital.",
      a11y: "Accessibility statement", privacy: "Privacy policy",
      readinessSubject: "Family Office Readiness Check",
      talkSubject: "Booking a talk or workshop",
      talkBody: "Name:\nOrganization:\nEmail:\nShort description of the audience or event:\n",
      typeGroup: "Content type", topicGroup: "Category", search: "Search", listenFeedback: "Listen to the feedback",
      switchTo: "עברית", switchLang: "he", switchLabel: "עברית"
    }
  };
  const T = STRINGS[LANG] || STRINGS.he;

  // ---------- תפריט לפי שפה ----------
  const NAV = {
    he: [
      { id: "home", href: "index.html", label: "בית", footerOnly: true },
      { id: "family-office", href: "family-office.html", label: "עולם הפמילי אופיס" },
      { id: "library", href: "library.html", label: "מאמרים ותובנות", requires: "library" },
      { id: "events", href: "events.html", label: "אירועים", requires: "events" },
      { id: "speaking", href: "speaking.html", label: "הרצאות וסדנאות" },
      { id: "readiness", href: "readiness.html", label: "ליווי לחברות" },
      { id: "about", href: "about.html", label: "אודות" },
      { id: "contact", href: "contact.html", label: "יצירת קשר", small: true }
    ],
    en: [
      { id: "home", href: "index.html", label: "Home", footerOnly: true },
      { id: "family-office", href: "family-office.html", label: "The Family Office World" },
      { id: "library", href: "library.html", label: "Articles & Insights", requires: "library" },
      { id: "events", href: "events.html", label: "Events", requires: "events" },
      { id: "speaking", href: "speaking.html", label: "Talks & Workshops" },
      { id: "readiness", href: "readiness.html", label: "Support for Companies" },
      { id: "about", href: "about.html", label: "About" },
      { id: "contact", href: "contact.html", label: "Contact", small: true }
    ]
  }[LANG] || [];

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = p => /^(https?:|mailto:|tel:)/.test(p) ? p : ROOT + p;
  const lurl = p => /^(https?:|mailto:|tel:)/.test(p) ? p : LROOT + p;   // קישור לעמוד באותה שפה
  const ofLang = x => (x.lang || "he") === LANG;

  // ---------- נתונים ----------
  const TOPICS = {};
  (DATA.topics || []).forEach(t => { TOPICS[t.id] = t[LANG] || t.he || t.id; });

  const GALLERY = (LANG === "en" && DATA.gallery_en) || DATA.gallery || [];
  const HOSTS = (LANG === "en" && DATA.hosts_en) || DATA.hosts || [];

  function library() {
    // draft: true = טיוטה מוסתרת. בלי תאריך, הסדר נקבע לפי order (לא ממציאים תאריכים)
    return (DATA.library || []).concat(DATA.articles || [])   // articles = שם ישן, נתמך
      .filter(ofLang).filter(a => !a.draft)
      .slice().sort((a, b) => (a.date && b.date && a.date !== b.date) ? b.date.localeCompare(a.date) : (a.order ?? 999) - (b.order ?? 999));
  }
  // מאמרים נבחרים: שדה מספרי (home / fo) קובע אילו מופיעים ובאיזה סדר
  const featured = k => library().filter(a => a[k]).sort((a, b) => a[k] - b[k]);
  function upcomingEvents() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return (DATA.events || []).filter(ofLang)
      .filter(e => new Date(e.date + "T00:00:00") >= today)
      .sort((a, b) => a.date.localeCompare(b.date));
  }
  const has = {
    library: library().length > 0,
    featuredHome: featured("home").length > 0,
    featuredFo: featured("fo").length > 0,
    events: upcomingEvents().length > 0,
    hosts: HOSTS.some(h => h.logo),
    gallery: GALLERY.length > 0,
    testimonials: (DATA.testimonials || []).filter(ofLang).length > 0
  };

  function fmtDate(iso) {
    try { return new Date(iso + "T00:00:00").toLocaleDateString(T.locale, { day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return iso; }
  }

  // ---------- וידאו: תמונה מקדימה, והנגן נטען רק בלחיצה ----------
  function videoSrc(v) {
    if (!v || !/^[\w-]+$/.test(String(v.id || ""))) return "";
    if (v.provider === "vimeo") return `https://player.vimeo.com/video/${v.id}?dnt=1&autoplay=1`;
    if (v.provider === "youtube") return `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;
    return "";
  }
  function videoPoster(v, thumb) {
    if (thumb) return url(thumb);
    if (v && v.provider === "youtube" && /^[\w-]+$/.test(v.id)) return `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
    return "";
  }
  function videoEmbed(v, title, thumb) {
    const src = videoSrc(v);
    if (!src) return "";
    const poster = videoPoster(v, thumb);
    return `<div class="video">
      <button type="button" class="video-play" data-src="${esc(src)}" data-title="${esc(title)}" aria-label="${esc(T.play)}: ${esc(title)}">
        ${poster ? `<img src="${esc(poster)}" alt="" loading="lazy">` : ""}
        <span class="play-icon" aria-hidden="true"></span>
      </button>
    </div>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest(".video-play");
    if (!b) return;
    const f = document.createElement("iframe");
    f.src = b.dataset.src;
    f.title = b.dataset.title || "video";
    f.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
    f.allowFullscreen = true;
    b.replaceWith(f);
    f.focus();
  });

  // ---------- כותרת עליונה ----------
  const visibleNav = NAV.filter(n => !n.requires || has[n.requires]);
  const header = document.getElementById("site-header");
  if (header) {
    const items = visibleNav.filter(n => !n.footerOnly).map(n =>
      `<li${n.small ? ' class="nav-small"' : ""}><a href="${lurl(n.href)}"${n.id === PAGE ? ' aria-current="page"' : ""}>${n.label}</a></li>`
    ).join("");
    const langLink = ALT ? `<a class="lang-switch" href="${esc(ALT)}" lang="${T.switchLang}" hreflang="${T.switchLang}" aria-label="${T.switchLabel}">${T.switchTo}</a>` : "";
    header.className = "site";
    header.innerHTML =
      `<nav class="wrap nav" aria-label="${T.navLabel}">
        <a href="${lurl("index.html")}" class="logo" aria-label="${T.homeLabel}"><b>IDAN LEVY</b><span>Family Offices · Private Capital</span></a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links">${T.menu}</button>
        <ul id="nav-links">${items}</ul>
        ${langLink}
      </nav>`;
    const btn = header.querySelector(".menu-btn"), ul = header.querySelector("#nav-links");
    btn.addEventListener("click", () => btn.setAttribute("aria-expanded", ul.classList.toggle("open")));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && ul.classList.contains("open")) { ul.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); }
    });
  }

  // ---------- כותרת תחתונה ----------
  const footer = document.getElementById("site-footer");
  if (footer) {
    const links = visibleNav.map(n => `<li><a href="${lurl(n.href)}">${n.label}</a></li>`).join("");
    footer.className = "site";
    footer.innerHTML =
      `<div class="wrap">
        <div class="foot-grid">
          <div class="foot-name"><b>IDAN LEVY</b>${LANG === "he" ? "עידן לוי" : "Family Offices · Private Capital"}</div>
          <ul>${links}</ul>
          <ul>
            <li><a href="${esc(C.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>
            <li><a href="${esc(C.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></li>
          </ul>
        </div>
        <div class="foot-legal">
          <p>${T.disclaimer}</p>
          <p>© ${new Date().getFullYear()} Idan Levy · <a href="${lurl("accessibility.html")}">${T.a11y}</a> · <a href="${lurl("privacy.html")}">${T.privacy}</a></p>
        </div>
      </div>`;
  }

  // ---------- קישורים שתלויים בנתונים ----------
  const readinessHref = C.readinessForm || `mailto:${C.email}?subject=${encodeURIComponent(T.readinessSubject)}`;
  document.querySelectorAll("[data-link='readiness']").forEach(a => {
    a.href = readinessHref;
    if (C.readinessForm) { a.target = "_blank"; a.rel = "noopener"; }
  });
  document.querySelectorAll("[data-link='book-talk']").forEach(a => {
    a.href = `mailto:${C.email}?subject=${encodeURIComponent(T.talkSubject)}&body=${encodeURIComponent(T.talkBody)}`;
  });

  // ---------- הצגה והסתרה לפי תוכן ----------
  document.querySelectorAll("[data-show-if]").forEach(el => { if (!has[el.dataset.showIf]) el.hidden = true; });
  document.querySelectorAll("[data-show-if-not]").forEach(el => { if (has[el.dataset.showIfNot]) el.hidden = true; });

  // ---------- תבניות תצוגה ----------
  function itemHref(a) { return a.url ? lurl(a.url) : (a.externalUrl || a.listenUrl || ""); }
  function itemCard(a) {
    const href = itemHref(a);
    const ext = !a.url && href;
    const action = { video: T.watch, podcast: T.listen }[a.type] || (a.type === "interview" && a.video ? T.watch : T.read);
    const topics = (a.topics || []).filter(t => TOPICS[t]).map(t => TOPICS[t]);
    // סרטון בלי עמוד נפרד מתנגן בתוך הכרטיס; אחרת התמונה מובילה לעמוד
    const media = a.video && !href ? videoEmbed(a.video, a.title, a.image)
      : (a.image || a.video) ? `<a class="media" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""} tabindex="-1" aria-hidden="true">
          <img src="${esc(a.image ? url(a.image) : videoPoster(a.video))}" alt="" loading="lazy">${a.video ? '<span class="play-icon"></span>' : ""}</a>`
      : "";
    return `<article class="item" data-type="${esc(a.type || "article")}" data-topics="${esc((a.topics || []).join(" "))}">
      ${media}
      <div class="item-body">
        <p class="meta"><span class="type">${a.type === "article" && topics.length ? esc(topics[0]) : (T.types[a.type] || T.types.article)}</span>${a.date ? ` · ${fmtDate(a.date)}` : ""}${a.duration ? ` · ${esc(a.duration)}` : ""}</p>
        <h3>${href ? `<a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(a.title)}</a>` : esc(a.title)}</h3>
        ${a.excerpt ? `<p>${esc(a.excerpt)}</p>` : ""}
        ${topics.length && a.type !== "article" ? `<p class="topics">${topics.map(esc).join(" · ")}</p>` : ""}
        ${a.type === "podcast" && a.audio ? `<audio controls preload="none" src="${url(a.audio)}"></audio>` : ""}
        ${href ? `<a class="text-link" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${a.type === "article" ? T.readArticle : action}</a>` : ""}
      </div>
    </article>`;
  }
  function eventRow(e) {
    const where = e.online ? T.online : esc(e.location || "");
    return `<div class="event">
      <div class="date">${e.dateLabel ? esc(e.dateLabel) : fmtDate(e.date)}</div>
      <div><h3>${esc(e.title)}</h3><p>${where}${e.organizer ? ` · ${esc(e.organizer)}` : ""}</p></div>
      ${e.url ? `<a class="text-link" href="${esc(e.url)}" target="_blank" rel="noopener">${T.eventSite}</a>` : ""}
    </div>`;
  }
  function talkCard(t) {
    const q = t.quote && t.quote.text;
    const vid = t.video ? videoEmbed(t.video, t.title, t.image) : "";
    const visual = vid || (t.image ? `<img class="talk-img" src="${url(t.image)}" alt="${esc(t.title)}" loading="lazy">` : "");
    return `<article class="talk${visual ? " has-img" : ""}">
      ${visual}
      <div class="talk-body">
        <p class="talk-meta"><span class="fmt">${esc(t.format)}</span> · ${esc(t.dateLabel)}</p>
        <h3>${esc(t.title)}</h3>
        <div class="talk-host">
          ${t.logo ? `<img class="talk-logo" src="${url(t.logo)}" alt="" loading="lazy">` : ""}
          <div><span class="host">${esc(t.host)}</span>${t.hostNote ? `<div class="host-note">${esc(t.hostNote)}</div>` : ""}</div>
        </div>
        ${t.description ? `<p class="desc">${esc(t.description)}</p>` : ""}
        ${t.gallery && t.gallery.length ? `<div class="gallery">${t.gallery.map(g => `<img src="${url(g)}" alt="" loading="lazy">`).join("")}</div>` : ""}
        ${t.photoCredit ? `<span class="credit">${T.photo}: ${esc(t.photoCredit)}</span>` : ""}
        ${q ? `<blockquote>${esc(t.quote.text)}<cite>${esc(t.quote.name)}${t.quote.role ? `, ${esc(t.quote.role)}` : ""}</cite></blockquote>` : ""}
        ${t.link ? `<a class="text-link talk-link" href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.linkLabel || T.talkLink)}</a>` : ""}
      </div>
    </article>`;
  }

  function hostLogo(h) {
    const img = `<img src="${url(h.logo)}" alt="${esc(h.name)}" loading="lazy">`;
    return `<li>${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener">${img}</a>` : img}</li>`;
  }
  function galleryItem(g, i) {
    return `<figure class="shot${g.fit ? " fit-" + g.fit : ""}">
      <button type="button" class="shot-open" data-index="${i}" aria-label="${T.enlarge}: ${esc(g.alt)}">
        <img src="${url(g.src)}" alt="${esc(g.alt)}" loading="lazy"${g.w ? ` width="${g.w}" height="${g.h}"` : ""}>
      </button>
      ${g.event || g.credit ? `<figcaption>${esc(g.event || "")}${g.credit ? ` · ${T.photo}: ${esc(g.credit)}` : ""}</figcaption>` : ""}
    </figure>`;
  }
  function testimonialItem(t) {
    const who = [t.role, t.org].filter(Boolean).map(esc).join(", ");
    return `<figure class="testimonial">
      <blockquote>${esc(t.text)}</blockquote>
      <figcaption><b>${esc(t.name)}</b>${who ? `<span>${who}</span>` : ""}${t.audio ? `<audio controls preload="none" src="${url(t.audio)}" aria-label="${T.listenFeedback}"></audio>` : ""}${t.pending ? `<em class="pending">${esc(t.pending)}</em>` : ""}</figcaption>
    </figure>`;
  }

  document.querySelectorAll("[data-render]").forEach(el => {
    const limit = parseInt(el.dataset.limit || "0", 10) || undefined;
    switch (el.dataset.render) {
      case "latest":
      case "library": el.innerHTML = library().slice(0, limit).map(itemCard).join(""); break;
      case "featured-home": el.innerHTML = featured("home").slice(0, limit).map(itemCard).join(""); break;
      case "featured-fo": el.innerHTML = featured("fo").slice(0, limit).map(itemCard).join(""); break;
      case "events": el.innerHTML = upcomingEvents().slice(0, limit).map(eventRow).join(""); break;
      case "hosts": el.innerHTML = HOSTS.filter(h => h.logo).map(hostLogo).join(""); break;
      case "gallery": el.innerHTML = GALLERY.map(galleryItem).join(""); break;
      case "testimonials": el.innerHTML = (DATA.testimonials || []).filter(ofLang).map(testimonialItem).join(""); break;
      case "talks":
        el.innerHTML = (DATA.talks || []).filter(ofLang).slice().sort((a, b) => b.sortDate.localeCompare(a.sortDate)).slice(0, limit).map(talkCard).join("");
        break;
    }
  });

  // ---------- הגדלת תמונה מהגלריה ----------
  const shots = GALLERY;
  if (document.querySelector(".shot-open")) {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.innerHTML = `<figure><img alt=""><figcaption></figcaption></figure>
      <button type="button" class="lb-close">${T.close}</button>
      ${shots.length > 1 ? `<button type="button" class="lb-prev" aria-label="${T.prev}">›</button><button type="button" class="lb-next" aria-label="${T.next}">‹</button>` : ""}`;
    document.body.appendChild(dlg);
    const im = dlg.querySelector("img"), cap = dlg.querySelector("figcaption");
    let cur = 0, opener = null;
    const show = i => {
      cur = (i + shots.length) % shots.length;
      const g = shots[cur];
      im.src = url(g.src); im.alt = g.alt || ""; cap.textContent = g.event || "";
    };
    document.addEventListener("click", e => {
      const b = e.target.closest(".shot-open");
      if (b) { opener = b; show(+b.dataset.index); dlg.showModal(); return; }
      if (e.target === dlg || e.target.closest(".lb-close")) dlg.close();
      else if (e.target.closest(".lb-prev")) show(cur - 1);
      else if (e.target.closest(".lb-next")) show(cur + 1);
    });
    dlg.addEventListener("keydown", e => {
      // בעברית החץ השמאלי מתקדם קדימה
      if (e.key === "ArrowLeft") show(LANG === "he" ? cur + 1 : cur - 1);
      if (e.key === "ArrowRight") show(LANG === "he" ? cur - 1 : cur + 1);
    });
    dlg.addEventListener("close", () => { if (opener) opener.focus(); });
  }

  // סרטון בתוך עמוד מאמר: <div data-video="youtube:ID" data-title="שם הסרטון"></div>
  document.querySelectorAll("[data-video]").forEach(el => {
    const [provider, id] = el.dataset.video.split(":");
    el.outerHTML = videoEmbed({ provider, id }, el.dataset.title || document.title, el.dataset.thumb);
  });

  // ---------- ספריית תוכן: מיון לפי סוג ונושא, וחיפוש ----------
  const lib = document.getElementById("library-list");
  if (lib) {
    const items = library();
    const cards = [...lib.querySelectorAll(".item")];
    const SI = window.SEARCH_INDEX || {};
    const text = items.map(a => [a.title, a.excerpt, (a.topics || []).map(t => TOPICS[t]).join(" "), T.types[a.type], SI[a.url] || ""].join(" ").toLowerCase());
    const PAGE = 12; let limit = PAGE;
    const more = document.getElementById("library-more");
    const types = [...new Set(items.map(a => a.type || "article"))];
    const topics = [...new Set(items.flatMap(a => a.topics || []))].filter(t => TOPICS[t]);
    const params = new URLSearchParams(location.search);
    const state = { type: params.get("type") || "", topic: params.get("topic") || "", q: params.get("q") || "" };
    const controls = document.getElementById("library-controls");
    const count = document.getElementById("library-count");
    const none = document.getElementById("library-empty");

    let html = "";
    if (types.length > 1) {
      html += `<div class="chips" role="group" aria-label="${T.typeGroup}">
        <button type="button" data-type="">${T.all}</button>
        ${types.map(t => `<button type="button" data-type="${esc(t)}">${T.typesPlural[t] || t}</button>`).join("")}
      </div>`;
    }
    if (topics.length > 1) {
      html += `<div class="chips" role="group" aria-label="${T.topicGroup}">
        <button type="button" data-topic="">${T.all}</button>
        ${topics.map(t => `<button type="button" data-topic="${esc(t)}">${esc(TOPICS[t])}</button>`).join("")}
      </div>`;
    }
    if (items.length >= 6) {
      html += `<label class="field search"><span class="sr-only">${T.search}</span><input id="library-search" type="search" placeholder="${T.search}" autocomplete="off"></label>`;
    }
    if (html && controls) controls.innerHTML = html; else if (controls) controls.hidden = true;

    const search = document.getElementById("library-search");
    if (search) search.value = state.q;

    function apply(push) {
      let n = 0, shown = 0;
      cards.forEach((c, i) => {
        const a = items[i];
        const ok = (!state.type || (a.type || "article") === state.type)
          && (!state.topic || (a.topics || []).includes(state.topic))
          && (!state.q || text[i].includes(state.q.toLowerCase()));
        if (ok) n++;
        c.hidden = !(ok && shown < limit); if (!c.hidden) shown++;
      });
      if (more) more.hidden = shown >= n;
      controls && controls.querySelectorAll("[data-type]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.type === state.type)));
      controls && controls.querySelectorAll("[data-topic]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.topic === state.topic)));
      if (count) count.textContent = T.results(n, types.length === 1 && types[0] === "article");
      if (none) none.hidden = n > 0;
      if (push) {
        const p = new URLSearchParams();
        Object.entries(state).forEach(([k, v]) => v && p.set(k, v));
        history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
      }
    }
    more && more.addEventListener("click", () => { limit += PAGE; apply(false); });
    controls && controls.addEventListener("click", e => {
      const b = e.target.closest("[data-type],[data-topic]"); if (!b) return;
      limit = PAGE;
      if (b.hasAttribute("data-topic")) state.topic = b.dataset.topic; else state.type = b.dataset.type;
      apply(true);
    });
    search && search.addEventListener("input", () => { state.q = search.value.trim(); limit = PAGE; apply(true); });
    apply(false);
  }
})();

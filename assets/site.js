/* תפריט, כותרת תחתונה והצגת התוכן מתוך content/data.js */
(function () {
  const DATA = window.SITE_DATA || {};
  const C = DATA.contact || {};
  const body = document.body;
  const ROOT = body.dataset.root || "";   // "" בעמודים הראשיים, "../" בעמודי מאמרים
  const PAGE = body.dataset.page || "";

  const NAV = [
    { id: "home", href: "index.html", label: "בית" },
    { id: "family-office", href: "family-office.html", label: "עולם הפמילי אופיס" },
    { id: "insights", href: "insights.html", label: "מאמרים ותובנות", requires: "articles" },
    { id: "events", href: "events.html", label: "אירועים בתחום", requires: "events" },
    { id: "speaking", href: "speaking.html", label: "הרצאות וסדנאות" },
    { id: "readiness", href: "readiness.html", label: "ליווי לחברות" },
    { id: "about", href: "about.html", label: "אודות" },
    { id: "contact", href: "contact.html", label: "יצירת קשר", small: true }
  ];

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = p => /^(https?:|mailto:|tel:)/.test(p) ? p : ROOT + p;

  function upcomingEvents() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return (DATA.events || [])
      .filter(e => new Date(e.date + "T00:00:00") >= today)
      .sort((a, b) => a.date.localeCompare(b.date));
  }
  function articles() {
    return (DATA.articles || []).slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }
  const has = { articles: articles().length > 0, events: upcomingEvents().length > 0 };

  function fmtDate(iso) {
    try { return new Date(iso + "T00:00:00").toLocaleDateString("he-IL", { day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return iso; }
  }

  // ---------- header ----------
  const header = document.getElementById("site-header");
  if (header) {
    const items = NAV.filter(n => !n.requires || has[n.requires]).map(n =>
      `<li${n.small ? ' class="nav-small"' : ""}><a href="${url(n.href)}"${n.id === PAGE ? ' aria-current="page"' : ""}>${n.label}</a></li>`
    ).join("");
    header.className = "site";
    header.innerHTML =
      `<nav class="wrap nav" aria-label="ניווט ראשי">
        <a href="${url("index.html")}" class="logo" aria-label="Idan Levy, לעמוד הבית"><b>IDAN LEVY</b><span>Family Offices · Private Capital</span></a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links">תפריט</button>
        <ul id="nav-links">${items}</ul>
      </nav>`;
    const btn = header.querySelector(".menu-btn"), ul = header.querySelector("#nav-links");
    btn.addEventListener("click", () => btn.setAttribute("aria-expanded", ul.classList.toggle("open")));
  }

  // ---------- footer ----------
  const footer = document.getElementById("site-footer");
  if (footer) {
    const links = NAV.filter(n => !n.requires || has[n.requires])
      .map(n => `<li><a href="${url(n.href)}">${n.label}</a></li>`).join("");
    footer.className = "site";
    footer.innerHTML =
      `<div class="wrap">
        <div class="foot-grid">
          <div class="foot-name"><b>IDAN LEVY</b>עידן לוי</div>
          <ul>${links}</ul>
          <ul>
            <li><a href="${esc(C.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>
            <li><a href="${esc(C.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></li>
          </ul>
        </div>
        <div class="foot-legal">
          <p>התוכן באתר והליווי המקצועי אינם מהווים ייעוץ השקעות, שיווק השקעות או הצעה לגיוס הון.</p>
          <p>© ${new Date().getFullYear()} Idan Levy · <a href="${url("accessibility.html")}">הצהרת נגישות</a> · <a href="${url("privacy.html")}">מדיניות פרטיות</a></p>
        </div>
      </div>`;
  }

  // ---------- links that depend on data ----------
  const readinessHref = C.readinessForm || `mailto:${C.email}?subject=${encodeURIComponent("Family Office Readiness Check")}`;
  document.querySelectorAll("[data-link='readiness']").forEach(a => {
    a.href = readinessHref;
    if (C.readinessForm) { a.target = "_blank"; a.rel = "noopener"; }
  });
  const talkBody = "שם:\nארגון:\nאימייל:\nתיאור קצר של הקהל או האירוע:\n";
  document.querySelectorAll("[data-link='book-talk']").forEach(a => {
    a.href = `mailto:${C.email}?subject=${encodeURIComponent("תיאום הרצאה או סדנה")}&body=${encodeURIComponent(talkBody)}`;
  });

  // ---------- show/hide by content ----------
  document.querySelectorAll("[data-show-if]").forEach(el => { if (!has[el.dataset.showIf]) el.hidden = true; });
  document.querySelectorAll("[data-show-if-not]").forEach(el => { if (has[el.dataset.showIfNot]) el.hidden = true; });

  // ---------- renderers ----------
  function articleCard(a) {
    const label = { article: "מאמר", interview: "ראיון", podcast: "פודקאסט" }[a.type] || "מאמר";
    const href = a.url ? url(a.url) : (a.listenUrl || "");
    const ext = !a.url && a.listenUrl;
    return `<article class="card">
      ${a.image ? `<img class="cover" src="${url(a.image)}" alt="" loading="lazy">` : ""}
      <span class="meta">${label}${a.category ? ` · <span class="ltr">${esc(a.category)}</span>` : ""}${a.date ? ` · ${fmtDate(a.date)}` : ""}</span>
      <h3>${esc(a.title)}</h3>
      ${a.excerpt ? `<p>${esc(a.excerpt)}</p>` : ""}
      ${a.type === "podcast" && a.audio ? `<audio controls preload="none" src="${url(a.audio)}"></audio>` : ""}
      ${href ? `<a class="text-link card-link" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${a.type === "podcast" ? "להאזנה" : "לקריאה"}</a>` : ""}
    </article>`;
  }
  function eventRow(e) {
    const where = e.online ? "מקוון" : esc(e.location || "");
    return `<div class="event">
      <div class="date">${e.dateLabel ? esc(e.dateLabel) : fmtDate(e.date)}</div>
      <div><h3>${esc(e.title)}</h3><p>${where}${e.organizer ? ` · ${esc(e.organizer)}` : ""}</p></div>
      ${e.url ? `<a class="text-link" href="${esc(e.url)}" target="_blank" rel="noopener">לאתר האירוע</a>` : ""}
    </div>`;
  }
  function talkCard(t) {
    const q = t.quote && t.quote.text;
    return `<article class="talk${t.image ? " has-img" : ""}">
      ${t.image ? `<img class="talk-img" src="${url(t.image)}" alt="${esc(t.title)}" loading="lazy">` : ""}
      <div class="talk-body">
        <p class="talk-meta"><span class="fmt">${esc(t.format)}</span> · ${esc(t.dateLabel)}</p>
        <h3>${esc(t.title)}</h3>
        <div class="talk-host">
          ${t.logo ? `<img class="talk-logo" src="${url(t.logo)}" alt="" loading="lazy">` : ""}
          <div><span class="host">${esc(t.host)}</span>${t.hostNote ? `<div class="host-note">${esc(t.hostNote)}</div>` : ""}</div>
        </div>
        ${t.description ? `<p class="desc">${esc(t.description)}</p>` : ""}
        ${t.gallery && t.gallery.length ? `<div class="gallery">${t.gallery.map(g => `<img src="${url(g)}" alt="" loading="lazy">`).join("")}</div>` : ""}
        ${t.photoCredit ? `<span class="credit">צילום: ${esc(t.photoCredit)}</span>` : ""}
        ${q ? `<blockquote>${esc(t.quote.text)}<cite>${esc(t.quote.name)}${t.quote.role ? `, ${esc(t.quote.role)}` : ""}</cite></blockquote>` : ""}
        ${t.link ? `<a class="text-link talk-link" href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.linkLabel || "לפרטים על האירוע")}</a>` : ""}
      </div>
    </article>`;
  }

  document.querySelectorAll("[data-render]").forEach(el => {
    const limit = parseInt(el.dataset.limit || "0", 10) || undefined;
    switch (el.dataset.render) {
      case "articles": el.innerHTML = articles().slice(0, limit).map(articleCard).join(""); break;
      case "events": el.innerHTML = upcomingEvents().slice(0, limit).map(eventRow).join(""); break;
      case "talks":
        el.innerHTML = (DATA.talks || []).slice().sort((a, b) => b.sortDate.localeCompare(a.sortDate)).slice(0, limit).map(talkCard).join("");
        break;
    }
  });
})();

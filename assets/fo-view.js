/* תצוגה של מדריך כנסי ה־Family Office: פונקציות שמחזירות HTML.
   משמש גם את בניית העמודים הסטטיים (Node) וגם את העמוד בדפדפן, כך שהתוכן זהה בשניהם. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.FOView = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MONTHS = ["בינואר", "בפברואר", "במרץ", "באפריל", "במאי", "ביוני", "ביולי", "באוגוסט", "בספטמבר", "באוקטובר", "בנובמבר", "בדצמבר"];
  const parts = iso => { const [y, m, d] = iso.split("-").map(Number); return { y, m, d }; };

  function dateRange(s, e) {
    if (!s) return "ללא מועד";
    const a = parts(s), b = parts(e || s);
    if (s === (e || s)) return `${a.d} ${MONTHS[a.m - 1]} ${a.y}`;
    if (a.y === b.y && a.m === b.m) return `${a.d}–${b.d} ${MONTHS[a.m - 1]} ${a.y}`;
    if (a.y === b.y) return `${a.d} ${MONTHS[a.m - 1]} – ${b.d} ${MONTHS[b.m - 1]} ${a.y}`;
    return `${a.d} ${MONTHS[a.m - 1]} ${a.y} – ${b.d} ${MONTHS[b.m - 1]} ${b.y}`;
  }
  const dateOne = iso => { if (!iso) return "—"; const a = parts(iso); return `${a.d}.${a.m}.${a.y}`; };

  const CUR = { USD: "$", GBP: "£" };
  function money(n, cur) {
    if (n == null) return "";
    const v = Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
    return `<bdi class="ltr">${cur ? (CUR[cur] || cur + " ") : ""}${v}</bdi>`;
  }
  const L = {
    date_status: { published: "מועד פורסם", conflict: "מועד בבדיקה", tentative: "מועד זמני", undated: "ללא מועד" },
    status_class: { published: "ok", conflict: "warn", tentative: "warn", undated: "gap" },
    plan: { full: "כנס מלא", day: "יום אחד", meeting_bundle: "חבילת פגישות" },
    customer: { commercial_delegate: "נציג מסחרי או חברה", manager_or_provider: "מנהל או ספק" },
    rate: { standard: "מחיר רגיל", early: "מחיר מוקדם" },
    budget: { base_only: "מחיר בסיס בלבד", confirm_deadline: "נדרש אימות תוקף", confirm_currency: "נדרש אימות מטבע", confirm_year: "נדרש אימות שנה" },
    preview: { target_only: "קהל יעד בלבד", speaker_profiles: "פרופילי דוברים", past_speakers: "דוברי עבר", pre_event_package_list: "רשימה שמית במסגרת חבילה", mixed_profiles: "פרופילים מעורבים", unknown: "לא ידוע" },
    meeting: { time_slot: "זמן ייעודי לשיחות אישיות", self_schedule: "תיאום מראש ביוזמת המשתתף", coordinated: "תיאום מטעם המארגן" },
    israel: { host_only: "אירוח בישראל בלבד", past_speaker: "דובר עבר מישראל", past_speaker_portfolio: "דובר עבר עם תיק הכולל ישראל", travel_review: "נדרשת בדיקת נסיעה עדכנית", unknown: "לא אומת" },
    origin_basis: { declared_target: "יעד מוצהר של המארגן", example: "דוגמה בלבד", unknown: "לא ידוע" },
    fit: { "גבוהה": "גבוהה", "בינונית": "בינונית", "אין מספיק מידע": "אין מספיק מידע" },
    signal: { portfolio_example: "דוגמה מתיק השקעות", access_rule: "כלל זכאות", format: "התאמת פורמט", organizer_background: "רקע של המארגן" },
    region: { EUROPE: "אירופה", ME: "המפרץ והמזרח התיכון", NA: "צפון אמריקה", ASIA: "אסיה", LATAM: "אמריקה הלטינית", OCEANIA: "אוקיאניה", AFRICA: "אפריקה" },
    country: { GB: "בריטניה", AE: "איחוד האמירויות", US: "ארה״ב", SA: "סעודיה", SG: "סינגפור", MX: "מקסיקו", IN: "הודו", CA: "קנדה", ES: "ספרד", IT: "איטליה", CH: "שווייץ", IL: "ישראל", HK: "הונג קונג", AU: "אוסטרליה", DE: "גרמניה", CN: "סין", BM: "ברמודה", ZA: "דרום אפריקה" },
    req: { supported: "נתמך", contradicted: "נשלל", missing: "חסר", topic_only: "נושא בלבד", disputed: "במחלוקת" }
  };
  const REQ_CLASS = { supported: "ok", contradicted: "no", missing: "gap", topic_only: "gap", disputed: "warn" };

  const indexBy = (a, k) => { const m = {}; (a || []).forEach(x => { m[x[k]] = x; }); return m; };
  function ctx(data) {
    if (data._v) return data._v;
    const v = { org: indexBy(data.organizers, "organizer_id"), ev: indexBy(data.events, "event_id"), sig: indexBy(data.signals, "event_id"), sec: indexBy(data.sectors, "sector_code"), offers: {}, match: {} };
    (data.offers || []).forEach(o => (v.offers[o.event_id] = v.offers[o.event_id] || []).push(o));
    (data.sector_match || []).forEach(m => (v.match[m.event_id] = v.match[m.event_id] || []).push(m));
    data._v = v; return v;
  }
  const secName = (c, code) => (c.sec[code] ? c.sec[code].sector_he.replace(/־/g, " ") : code);
  const evHref = (id, base) => `${base || ""}event-${id.toLowerCase()}.html`;

  const pill = (cls, text) => `<span class="fo-pill fo-${cls}">${esc(text)}</span>`;
  const place = e => [e.city, L.country[e.country_code] || e.country].filter(Boolean).join(", ");

  /* מחיר בקצרה לשורה בלוח */
  function priceShort(data, e) {
    const o = ctx(data).offers[e.event_id] || [];
    if (!o.length) return `<span class="fo-muted">לא פורסם מחיר מאומת</span>`;
    const std = o.filter(x => x.rate === "standard"), pool = std.length ? std : o;
    const known = pool.filter(x => x.currency);
    if (!known.length) return `<span class="fo-muted">יש מחיר, מטבע לא מאומת</span>`;
    const min = known.reduce((a, b) => (b.amount < a.amount ? b : a));
    return `מ־${money(min.amount, min.currency)} <span class="fo-muted">${esc(L.plan[min.plan] || "")}${min.plan === "meeting_bundle" ? "" : " לנציג"}, בסיס</span>`;
  }

  /* ---------- שורת לוח ---------- */
  function eventRow(data, id, base) {
    const c = ctx(data), e = c.ev[id], org = c.org[e.organizer_id];
    const alt = e.alternate_start ? `<span class="fo-alt">חלופה: ${esc(dateRange(e.alternate_start, e.alternate_end))}</span>` : "";
    return `<article class="fo-row" data-event="${esc(id)}">
      <div class="fo-when"><strong>${esc(dateRange(e.start_date, e.end_date))}</strong>${pill(L.status_class[e.date_status] || "gap", L.date_status[e.date_status] || e.date_status)}${alt}</div>
      <div class="fo-what"><h3><a href="${evHref(id, base)}">${esc(e.event_name)}</a></h3>
        <p class="fo-sub">${esc(org.organizer_name)} · ${esc(place(e))}${e.scope === "adjacent" ? " · " + pill("gap", "אירוע משיק") : ""}${e.name_type === "editorial" ? " · " + pill("gap", "שם תיאורי") : ""}</p>
        ${e.target_audience ? `<p class="fo-aud"><span class="fo-lbl">קהל יעד מוצהר</span> ${esc(e.target_audience)}</p>` : ""}</div>
      <div class="fo-price">${priceShort(data, e)}</div>
    </article>`;
  }

  /* ---------- כרטיס מארגן ---------- */
  const CMP = [["history", "היסטוריה"], ["reputation", "מוניטין"], ["geography", "גאוגרפיה"], ["audience", "קהל"], ["clients", "התאמה ללקוחות"], ["networking", "פגישות והיכרויות"], ["transparency", "שקיפות"], ["prices", "מחירים"], ["israel", "חברות ישראליות"]];
  function organizerCard(data, o, base) {
    const dl = CMP.map(([k, lab]) => `<div><dt>${lab}</dt><dd>${esc(o.comparison[k])}</dd></div>`).join("");
    return `<article class="fo-card" id="org-${o.slug}">
      <h3><a href="${base || ""}${o.slug}.html"><span class="ltr">${esc(o.organizer_name)}</span></a></h3>
      <p class="fo-sub">${o.event_count} אירועים בלוח הראשי</p>
      <dl class="fo-dl">${dl}</dl>
      <p class="fo-links"><a class="text-link" href="${base || ""}${o.slug}.html">פרופיל מורחב</a> <a class="text-link" href="${base ? "" : "../"}conferences.html?organizer=${o.organizer_id}#calendar" data-filter-org="${o.organizer_id}">הכנסים שלו בלוח</a></p>
    </article>`;
  }

  function comparisonTable(data) {
    const head = data.organizers.map(o => `<th scope="col"><span class="ltr">${esc(o.organizer_name)}</span></th>`).join("");
    const rows = CMP.map(([k, lab]) => `<tr><th scope="row">${lab}</th>${data.organizers.map(o => `<td data-label="${esc(o.organizer_name)}">${esc(o.comparison[k])}</td>`).join("")}</tr>`).join("");
    return `<div class="fo-table-wrap" tabindex="0" role="region" aria-label="טבלת השוואה בין המארגנים"><table class="fo-table"><thead><tr><th scope="col">קריטריון</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  /* ---------- כרטיס תוצאה במנוע ---------- */
  function resultCard(data, r, group, base) {
    const c = ctx(data), e = c.ev[r.id], org = c.org[e.organizer_id];
    const reqs = r.reqs.map(x => `<li class="fo-req"><span class="fo-pill fo-${REQ_CLASS[x.status]}">${L.req[x.status]}${x.must ? " · חובה" : ""}</span> <span>${esc(x.label)}${x.detail ? `<small>${esc(x.detail)}</small>` : ""}</span></li>`).join("");
    const p = r.price;
    let cost = "";
    if (p && p.best) cost = `<p><span class="fo-lbl">עלות לצוות</span> ${money(p.min, p.currency)} ${p.kind === "base_only" ? "· מחיר בסיס בלבד" : "· כולל מס מאומת"} <small class="fo-muted">(${esc(L.plan[p.best.plan] || "")}, ${esc(L.rate[p.best.rate] || "")}, ${esc(L.customer[p.best.customer] || "")})</small></p>`;
    else cost = `<p><span class="fo-lbl">עלות לצוות</span> <span class="fo-muted">${esc(p ? p.note || "לא ידועה" : "לא ידועה")}. עלות וזכויות טרם נקבעו</span></p>`;
    const q = r.questions.length ? `<p class="fo-q"><span class="fo-lbl">שאלות בירור</span> ${r.questions.map(esc).join(" · ")}</p>` : "";
    const note = r.notes.length ? `<p class="fo-muted">${esc(r.notes.join(", "))}</p>` : "";
    const badge = { established: pill("ok", "התאמה מבוססת"), potential: pill("warn", "התאמה פוטנציאלית הדורשת בירור"), clarify: pill("gap", "אפשרות לבירור"), insufficient: pill("gap", e.sector_codes && r.topicOnly ? "הנושא בתוכנית בלבד" : "אין מספיק מידע לקביעת התאמה") }[group] || "";
    return `<article class="fo-result">
      <div class="fo-result-head">${badge}<h4><a href="${evHref(r.id, base)}">${esc(e.event_name)}</a></h4>
      <p class="fo-sub">${esc(dateRange(e.start_date, e.end_date))} · ${esc(place(e))} · <span class="ltr">${esc(org.organizer_name)}</span>${e.scope === "adjacent" ? " · אירוע משיק" : ""}</p></div>
      ${reqs ? `<ul class="fo-reqs">${reqs}</ul>` : ""}
      ${cost}${q}${note}
      <p class="fo-foot">מידע נבדק ב־${esc(dateOne(e.verified_on))} · <a class="text-link" href="${evHref(r.id, base)}">פרטי האירוע והמקורות</a></p>
    </article>`;
  }

  /* ---------- מקורות ---------- */
  function sourceList(data, ids) {
    const s = data.sources || {};
    const items = (ids || []).filter(i => s[i]).map(i => {
      const x = s[i];
      const t = x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>` : esc(x.title);
      return `<li>${t} <small class="fo-muted">· ${esc(x.evidence_type || "")}${x.verified_on ? " · נבדק " + esc(dateOne(x.verified_on)) : ""}${x.access === "prior_research" ? " · ממחקר קודם, נדרשת בדיקה מחדש" : ""}${x.access === "unavailable_in_check" ? " · לא נפתח בבדיקה" : ""}</small></li>`;
    });
    return items.length ? `<ul class="fo-sources">${items.join("")}</ul>` : `<p class="fo-muted">אין מקורות מורשים להצגה.</p>`;
  }

  /* ---------- עמוד אירוע ---------- */
  function offerTable(data, id) {
    const o = ctx(data).offers[id] || [];
    if (!o.length) return `<p class="fo-muted">לא נמצאה הצעה מתועדת למהדורה זו. אין להסיק מחיר ממהדורות או כנסים אחרים.</p>`;
    const rows = o.map(x => `<tr><td>${esc(L.plan[x.plan] || x.plan)}</td><td>${esc(L.customer[x.customer_type] || x.customer_type)}</td><td>${esc(L.rate[x.rate] || x.rate)}${x.deadline_text ? `<small class="fo-muted"> עד ${esc(x.deadline_text)}</small>` : ""}</td><td>${x.currency ? money(x.amount, x.currency) : money(x.amount, null) + ' <small class="fo-muted">מטבע לא מאומת</small>'}</td><td>${x.plan === "meeting_bundle" ? `חבילה ל־${x.seats} נציגים` : "לנציג"}</td><td>${x.tax_mode === "additional" ? (x.tax_pct != null ? `בתוספת ${x.tax_pct}% מס` : "בתוספת מס, שיעור לא מאומת") : "מס לא ידוע"}</td><td>${esc(L.budget[x.budget_status] || x.budget_status)}</td></tr>`).join("");
    return `<div class="fo-table-wrap" tabindex="0" role="region" aria-label="הצעות מחיר"><table class="fo-table"><thead><tr><th>מסלול</th><th>סוג משתתף</th><th>תעריף</th><th>מחיר</th><th>יחידת חיוב</th><th>מס</th><th>מצב אימות</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="fo-muted">אין שערי המרה בין מטבעות. מחיר בסיס אינו כולל מס, לינה ונסיעות. אין להעתיק מחיר מכנס אחר.</p>`;
  }

  function eventFacts(data, e) {
    const c = ctx(data), s = c.sig[e.event_id] || {};
    const row = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : "";
    const origin = (s.investor_origin_codes || []).length ? `${esc(s.investor_origin_codes.join(", "))} <small class="fo-muted">(${esc(L.origin_basis[s.origin_basis] || "")})</small>` : "";
    return `<dl class="fo-dl">
      ${row("מי צפוי להגיע", esc(e.target_audience) + ` <small class="fo-muted">(קהל יעד מוצהר. מספר המשתתפים בפועל אינו ידוע)</small>`)}
      ${row("מוצא משקיעים (יעד מוצהר)", origin || esc(e.investor_origin || ""))}
      ${row("נושאי התוכנית", esc(e.topics))}
      ${row("התאמה עסקית (הערכה)", esc(e.business_fit))}
      ${row("פגישות", esc(e.one_on_one) + (s.meeting_mode && s.meeting_mode !== "unknown" ? ` <small class="fo-muted">(${esc(L.meeting[s.meeting_mode])})</small>` : ""))}
      ${row("שקיפות לפני רכישה", esc(e.audience_preview) + (s.preview_type ? ` <small class="fo-muted">(${esc(L.preview[s.preview_type] || "")})</small>` : ""))}
      ${row("חברות ישראליות", esc(e.israel_evidence) + (s.israel_signal && s.israel_signal !== "unknown" ? ` <small class="fo-muted">(${esc(L.israel[s.israel_signal])})</small>` : ""))}
      ${row("אפשרויות מסחריות", esc(e.commercial_options))}
    </dl>`;
  }

  function sectorTable(data, id) {
    const c = ctx(data), m = c.match[id] || [];
    if (!m.length) return `<p class="fo-muted">לא תועדה הערכת התאמה ענפית ברמת האירוע. נושא שמופיע בתוכנית אינו ראיה לעניין משקיעים.</p>`;
    return `<div class="fo-table-wrap" tabindex="0" role="region" aria-label="התאמה ענפית"><table class="fo-table"><thead><tr><th>תחום</th><th>התאמה</th><th>בסיס</th><th>הערה</th></tr></thead><tbody>${m.map(x => `<tr><td>${esc(secName(c, x.sector_code))}</td><td>${esc(L.fit[x.fit])} <small class="fo-muted">(ודאות ${esc(x.confidence)})</small></td><td>${esc(L.signal[x.signal] || x.signal)}</td><td>${esc(x.rationale)}</td></tr>`).join("")}</tbody></table></div>`;
  }

  function eventPage(data, id) {
    const c = ctx(data), e = c.ev[id], org = c.org[e.organizer_id];
    const alt = e.alternate_start ? `<p class="fo-note"><strong>מועד בבדיקה.</strong> מקורות רשמיים מציגים תאריכים שונים: ${esc(dateRange(e.start_date, e.end_date))} ו־${esc(dateRange(e.alternate_start, e.alternate_end))}. מומלץ להמתין לאישור לפני הזמנת נסיעה.</p>` : (e.date_status === "tentative" ? `<p class="fo-note"><strong>מועד זמני.</strong> התאריך מופיע בניווט האתר בלבד. מומלץ להמתין לאישור לפני הזמנה.</p>` : (e.date_status === "undated" ? `<p class="fo-note"><strong>טרם נקבע מועד.</strong> האירוע במעקב בלבד ואינו נכלל בהמלצות.</p>` : ""));
    const adj = e.scope === "adjacent" ? `<p class="fo-note">אירוע משיק: מתמקד בתחום מסוים ומשפחות הן חלק מהקהל. הוא אינו כנס Family Office מובהק.</p>` : "";
    const link = e.official_url ? `<p><a class="btn btn-gold" href="${esc(e.official_url)}" target="_blank" rel="noopener noreferrer">${e.organizer_id === "CG" ? "לאתר הרשמי של המארגן (דף הבית)" : "לעמוד הרשמי של האירוע"}</a></p>` : "";
    const series = `<h2>רקע על הסדרה</h2><p class="fo-muted">מידע על המארגן בכללותו. יש לבדוק אם הוא תקף גם לכנס ולמסלול הזה.</p><dl class="fo-dl">${[["audience", "קהל"], ["networking", "פגישות והיכרויות"], ["transparency", "שקיפות"], ["prices", "מחירים"]].map(([k, l]) => `<div><dt>${l}</dt><dd>${esc(org.comparison[k])}</dd></div>`).join("")}</dl><p><a class="text-link" href="${org.slug}.html">פרופיל מלא של ${esc(org.organizer_name)}</a></p>`;
    return `<section><div class="wrap narrow fo-prose">
      <p class="fo-meta">${pill(L.status_class[e.date_status], L.date_status[e.date_status])} ${e.name_type === "editorial" ? pill("gap", "שם תיאורי אחיד לפי היעד") : ""}</p>
      ${alt}${adj}
      <dl class="fo-dl fo-dl-top"><div><dt>תאריך</dt><dd>${esc(dateRange(e.start_date, e.end_date))}</dd></div><div><dt>מקום</dt><dd>${esc(place(e))}${e.venue ? ", " + esc(e.venue) : ""}</dd></div><div><dt>מארגן</dt><dd><span class="ltr">${esc(org.organizer_name)}</span></dd></div><div><dt>סוג</dt><dd>${esc(e.event_type)}</dd></div></dl>
      <h2>מה פורסם על האירוע</h2>${eventFacts(data, e)}
      <h2>מחיר ויחידת חיוב</h2>${offerTable(data, id)}
      <h2>התאמה ענפית ברמת האירוע</h2>${sectorTable(data, id)}
      ${series}
      <h2>מקורות ובדיקה</h2>${sourceList(data, e.source_ids)}
      <p class="fo-muted">רשומה נבדקה ב־${esc(dateOne(e.verified_on))}, עודכנה ב־${esc(dateOne(e.updated_on))}. תאריך עדכון אינו בהכרח יום פרסום אצל המארגן.</p>
      ${link}
      <p class="fo-disclaimer">אין התחייבות לפגישה, לגיוס הון או לתוצאה עסקית. הזכויות בפועל נקבעות לפי מסלול ההשתתפות והסכם המארגן.</p>
      <p><a class="text-link" href="../conferences.html#match" data-back-to-match>חזרה לתוצאות ההתאמה</a> · <a class="text-link" href="../conferences.html#calendar">חזרה ללוח</a></p>
    </div></section>`;
  }

  function organizerPage(data, o) {
    const c = ctx(data), p = o.profile;
    const L2 = [["background", "רקע"], ["reputation", "התמחות ומוניטין"], ["geography", "פריסה"], ["audience", "קהל"], ["fit", "למי עשוי להתאים"], ["meetings", "פגישות והיכרויות"], ["before_payment", "לפני התשלום"], ["israel", "לחברות ישראליות"], ["price", "מחיר לדוגמה"], ["pros_cons", "יתרון ומגבלה"]];
    const evs = data.events.filter(e => e.organizer_id === o.organizer_id).sort((a, b) => (a.start_date || "9").localeCompare(b.start_date || "9"));
    const main = evs.filter(e => e.calendar_bucket === "main"), other = evs.filter(e => e.calendar_bucket !== "main");
    return `<section><div class="wrap narrow fo-prose">
      <dl class="fo-dl">${L2.map(([k, l]) => p[k] ? `<div><dt>${l}</dt><dd>${esc(p[k])}</dd></div>` : "").join("")}</dl>
      ${p.question ? `<p class="fo-q"><span class="fo-lbl">שאלה למארגן לפני רכישה</span> ${esc(p.question)}</p>` : ""}
      <h2>הכנסים בלוח</h2>
      <div class="fo-list">${main.map(e => eventRow(data, e.event_id, "")).join("")}</div>
      ${other.length ? `<h3>מועד בבדיקה או ללא מועד</h3><div class="fo-list">${other.map(e => eventRow(data, e.event_id, "")).join("")}</div>` : ""}
      <h2>מקורות במחקר</h2>${sourceList(data, o.source_ids)}
      <p class="fo-muted">נבדק ב־${esc(dateOne(o.verified_on))}. אזכור מארגן אינו מעיד על שותפות עמו.</p>
      <p><a class="btn btn-gold" href="${esc(o.official_url)}" target="_blank" rel="noopener noreferrer">אתר רשמי</a></p>
      <p><a class="text-link" href="../conferences.html#organizers">חזרה להשוואת המארגנים</a></p>
    </div></section>`;
  }

  return { esc, dateRange, dateOne, money, L, ctx, pill, place, eventRow, organizerCard, comparisonTable, resultCard, sourceList, eventPage, organizerPage, offerTable, CMP, secName, evHref, priceShort };
});

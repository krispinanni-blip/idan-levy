/* מדריך כנסי ה־Family Office: מנוע התאמה ולוח אינטראקטיביים (שיפור הדרגתי מעל התוכן הסטטי) */
(function () {
  "use strict";
  const D = window.FO_DATA, E = window.FOEngine, V = window.FOView;
  if (!D || !E || !V) return;
  const esc = V.esc, L = V.L, C = V.ctx(D);
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const KEY_M = "fo-match-v1", KEY_C = "fo-cal-v1";
  const PAGE = 12;

  const uniqSorted = (a, f) => Array.from(new Set(a)).sort(f || ((x, y) => String(x).localeCompare(String(y), "he")));
  const chip = (name, val, text, checked) => `<label class="fo-chip"><input type="checkbox" name="${name}" value="${esc(val)}"${checked ? " checked" : ""}><span>${esc(text)}</span></label>`;
  const opt = (v, t, sel) => `<option value="${esc(v)}"${sel ? " selected" : ""}>${esc(t)}</option>`;
  const modeSel = (k, label) => `<label class="fo-mode"><span class="sr-only">רמת חשיבות: ${esc(label)}</span><select data-mode="${k}" aria-label="רמת חשיבות: ${esc(label)}"><option value="prefer">עדיפות</option><option value="must">חובה</option><option value="none">ללא העדפה</option></select></label>`;

  const eventsAll = D.events;
  const regions = uniqSorted(eventsAll.map(e => e.host_region));
  const countries = uniqSorted(eventsAll.map(e => e.country_code), (a, b) => (L.country[a] || a).localeCompare(L.country[b] || b, "he"));

  /* ===================== מנוע ההתאמה ===================== */
  const matchRoot = $("#fo-match-app");
  function buildMatchForm() {
    const sectors = D.sectors.map(s => chip("sector", s.sector_code, s.sector_he.replace(/־/g, " "))).join("");
    const goals = Object.keys(E.GOALS).map(k => opt(k, E.GOALS[k])).join("");
    const aud = Object.keys(E.AUDIENCE).map(k => chip("aud", k, E.AUDIENCE[k])).join("");
    const org = Object.keys(E.ORIGIN).map(k => chip("origin", k, E.ORIGIN[k][0])).join("");
    const meet = Object.keys(E.MEETING_LABEL).map(k => opt(k, E.MEETING_LABEL[k])).join("");
    const trans = Object.keys(E.TRANSPARENCY).map(k => chip("trans", k, E.TRANSPARENCY[k])).join("");
    matchRoot.innerHTML = `<form id="fo-match-form" class="fo-form" novalidate>
      <fieldset><legend>1. מה אתם מציעים?</legend>
        <p class="fo-hint">בחירת תחום עיקרי או כמה תחומים. התחומים נפרדים: טכנולוגיה, סייבר ובינה מלאכותית אינם אותו דבר, וכך גם יזם נדל״ן וקרן נדל״ן.</p>
        <div class="fo-chips">${sectors}</div>${modeSel("sector", "תחום")}</fieldset>
      <fieldset><legend>2. מה המטרה העיקרית?</legend>
        <div class="fo-grid2"><label>מטרה עיקרית<select name="goal"><option value="">ללא בחירה</option>${goals}</select></label>
        <label>מטרה משנית (אפשרית)<select name="goal2"><option value="">ללא בחירה</option>${goals}</select></label></div>${modeSel("goal", "מטרה")}</fieldset>
      <fieldset><legend>3. מי הקהל שחשוב לפגוש?</legend>
        <div class="fo-chips">${aud}</div>
        <label class="fo-inline"><input type="checkbox" name="audAll"> נדרשים כל הסוגים שנבחרו (ברירת המחדל: מספיק אחד)</label>${modeSel("audience", "קהל")}</fieldset>
      <fieldset><legend>4. מאיפה המשקיעים?</legend>
        <p class="fo-hint">מוצא המשקיעים נפרד ממקום הכנס וממדינות ההשקעה. דוגמה אחת אינה מעידה על רוב אזורי.</p>
        <div class="fo-chips">${org}</div>${modeSel("origin", "מוצא משקיעים")}</fieldset>
      <fieldset><legend>5. תקציב לכל הצוות</legend>
        <div class="fo-grid4">
          <label>מספר נציגים<input type="number" name="seats" min="1" step="1" inputmode="numeric" placeholder="1"></label>
          <label>מטבע<select name="currency"><option value="">לא נבחר</option><option value="USD">דולר ($)</option><option value="GBP">ליש״ט (£)</option></select></label>
          <label>תקרה כוללת<input type="number" name="maxPrice" min="0" step="1" inputmode="numeric" placeholder="סכום"></label>
          <label>מסלול<select name="track"><option value="">מלא (ברירת מחדל)</option><option value="day">יום אחד</option><option value="meeting_bundle">חבילת פגישות</option></select></label>
        </div>
        <label>סוג משתתף<select name="customer"><option value="">לא משנה</option><option value="company">חברה או נציג מסחרי</option><option value="manager">מנהל נכסים או ספק</option></select></label>
        <p class="fo-hint">אין המרה בין מטבעות. מחיר בסיס אינו כולל מס, לינה ונסיעות. תקרה שנבחרה נחשבת חובה.</p></fieldset>
      <fieldset><legend>6. מה נדרש בפגישות?</legend>
        <label>רמת פגישות<select name="meetings"><option value="">ללא העדפה</option>${meet}</select></label>
        <p class="fo-hint">שיחה חופשית, יוזמה עצמית, תיאום מטעם המארגן והתחייבות בכתב הם יכולות נפרדות.</p>${modeSel("meetings", "פגישות")}</fieldset>
      <fieldset><legend>7. חברה ישראלית?</legend>
        <label class="fo-inline"><input type="checkbox" name="israeli"> כן, הוסיפו נתוני זיקה לישראל ושאלות בירור</label>
        <p class="fo-hint">הסימון מוסיף מידע בלבד. הוא אינו מניח שהמשקיעים פתוחים להשקעה בישראל.</p></fieldset>
      <details class="fo-adv"><summary>חיפוש מתקדם</summary>
        <div class="fo-grid4">
          <label>מתאריך<input type="date" name="from"></label><label>עד תאריך<input type="date" name="to"></label>
          <label>אזור<select name="region"><option value="">הכול</option>${regions.map(r => opt(r, L.region[r] || r)).join("")}</select></label>
          <label>מדינה<select name="country"><option value="">הכול</option>${countries.map(c => opt(c, L.country[c] || c)).join("")}</select></label>
          <label>עיר<select name="city"><option value="">הכול</option></select></label>
          <label>מארגן<select name="organizer"><option value="">הכול</option>${D.organizers.map(o => opt(o.organizer_id, o.organizer_name)).join("")}</select></label>
          <label>היקף<select name="scope"><option value="">כולל אירועים משיקים</option><option value="core">כנסי Family Office בלבד</option></select></label>
        </div>
        <fieldset class="fo-sub-fs"><legend>שקיפות לפני רכישה</legend><div class="fo-chips">${trans}</div>${modeSel("transparency", "שקיפות")}</fieldset>
        <label class="fo-inline"><input type="checkbox" name="israelActive"> נדרש משקיע פעיל בישראל (מנדט מאומת בלבד, היעדרו אינו שלילה)</label>
        <fieldset class="fo-sub-fs"><legend>פרטים לבירור (אינם מסננים)</legend>
          <div class="fo-grid2"><label>תיאור המוצר או ההצעה<input type="text" name="d_product" maxlength="120"></label><label>שלב החברה<input type="text" name="d_stage" maxlength="60"></label>
          <label>גודל השקעה רצוי<input type="text" name="d_size" maxlength="60"></label><label>מדינת הנכס או השוק הנדרש<input type="text" name="d_market" maxlength="60"></label></div>
          <p class="fo-hint">הפרטים האלה אינם נשמרים בשרת ואינם משפיעים על הדירוג. נתוני המאגר אינם כוללים אותם, ולכן הם מוצגים כשאלות לבירור מול המארגן.</p></fieldset>
      </details>
      <div class="fo-actions"><button type="submit" class="btn btn-primary">הצגת התאמות</button><button type="button" class="btn btn-ghost" id="fo-match-reset">איפוס הבחירות</button></div>
    </form>
    <div id="fo-match-out" class="fo-out" aria-live="polite"></div>`;
  }

  function readMatch() {
    const f = $("#fo-match-form");
    const g = n => f.elements[n];
    const vals = n => $$(`input[name="${n}"]:checked`, f).map(x => x.value);
    const modes = {};
    $$("[data-mode]", f).forEach(s => { modes[s.dataset.mode] = s.value; });
    const num = n => { const v = g(n).value.trim(); return v === "" ? null : Number(v); };
    const q = {
      sectors: modes.sector === "none" ? [] : vals("sector"), goal: modes.goal === "none" ? "" : g("goal").value, goal2: modes.goal === "none" ? "" : g("goal2").value,
      audiences: modes.audience === "none" ? [] : vals("aud"), audienceAll: g("audAll").checked,
      origins: modes.origin === "none" ? [] : vals("origin"),
      seats: num("seats"), currency: g("currency").value, maxPrice: num("maxPrice"), track: g("track").value, customer: g("customer").value,
      meetings: modes.meetings === "none" ? "" : g("meetings").value, israeli: g("israeli").checked, israelActive: g("israelActive").checked,
      from: g("from").value, to: g("to").value, region: g("region").value, country: g("country").value, city: g("city").value, organizer: g("organizer").value, scope: g("scope").value,
      transparency: modes.transparency === "none" ? [] : vals("trans"), modes,
      details: { product: g("d_product").value.trim(), stage: g("d_stage").value.trim(), size: g("d_size").value.trim(), market: g("d_market").value.trim() }
    };
    if (q.seats != null && (!Number.isInteger(q.seats) || q.seats < 1)) q.seatsInvalid = true;
    return q;
  }
  function saveState(form, key) {
    const st = {};
    $$("input,select", form).forEach(el => {
      if (!el.name && !el.dataset.mode) return;
      const k = el.name || "m:" + el.dataset.mode;
      if (el.type === "checkbox") { if (el.checked) (st[k] = st[k] || []).push(el.value || true); }
      else if (el.value !== "") st[k] = el.value;
    });
    try { sessionStorage.setItem(key, JSON.stringify(st)); } catch (e) {}
  }
  function loadState(form, key) {
    let st; try { st = JSON.parse(sessionStorage.getItem(key) || "null"); } catch (e) {}
    if (!st) return false;
    $$("input,select", form).forEach(el => {
      const k = el.name || (el.dataset.mode ? "m:" + el.dataset.mode : "");
      if (!k || !(k in st)) return;
      if (el.type === "checkbox") el.checked = [].concat(st[k]).includes(el.value || true) || st[k] === true;
      else el.value = st[k];
    });
    return true;
  }
  function syncCities(form, key) {
    const country = form.elements.country.value, region = form.elements.region.value;
    const cs = uniqSorted(eventsAll.filter(e => (!country || e.country_code === country) && (!region || e.host_region === region)).map(e => e.city));
    const sel = form.elements.city, cur = sel.value;
    sel.innerHTML = `<option value="">הכול</option>` + cs.map(c => opt(c, c, c === cur)).join("");
  }

  let shown = { potential: 3, clarify: 5, insufficient: 5 };
  function renderMatch() {
    const out = $("#fo-match-out"), q = readMatch();
    if (q.seatsInvalid) { out.innerHTML = `<p class="fo-note" role="alert">מספר הנציגים חייב להיות מספר שלם חיובי.</p>`; return; }
    const r = E.run(D, q);
    if (r.error) { out.innerHTML = `<p class="fo-note" role="alert">${esc(r.error)}.</p>`; return; }
    const base = "conferences/";
    const hasPurpose = q.sectors.length || q.goal;
    const total = r.established.length + r.potential.length + r.clarify.length + r.insufficient.length;
    let h = "";
    if (!hasPurpose) h += `<p class="fo-note">לא נבחרו תחום או מטרה, ולכן אין כאן טענה להתאמה. זו רשימת חיפוש כללית של האירועים הקרובים, מסוננת לפי יתר הבחירות.</p>`;
    const sum = [];
    if (r.established.length) sum.push(r.established.length === 1 ? "התאמה מבוססת אחת" : `${r.established.length} התאמות מבוססות`);
    if (r.potential.length) sum.push(r.potential.length === 1 ? "התאמה פוטנציאלית אחת" : `${r.potential.length} התאמות פוטנציאליות`);
    if (r.clarify.length) sum.push(r.clarify.length === 1 ? "אפשרות אחת לבירור" : `${r.clarify.length} אפשרויות לבירור`);
    if (r.insufficient.length) sum.push(`${r.insufficient.length} ללא מידע מספיק`);
    h += `<p class="fo-count"><strong>${total ? sum.join(" · ") : "אין אירועים שעומדים בבחירות"}</strong>${r.review.length ? ` · ${r.review.length} אירועים עם מועד בבדיקה מוצגים בנפרד` : ""}</p>`;

    const rec = r.established.concat(r.potential);
    if (hasPurpose) {
      if (rec.length) {
        h += `<h3>הצעות</h3><p class="fo-hint">עד שלוש הצעות, ללא מילוי מלאכותי. סדר התוצאות נקבע לפי סדר עדיפויות ולא לפי ציון, ואינו תלוי בתשלום.</p>`;
        h += rec.slice(0, shown.potential).map(x => V.resultCard(D, x, x.cls, base)).join("");
        if (rec.length > shown.potential) h += `<p><button type="button" class="btn btn-ghost" data-more="potential">הצגת עוד (${rec.length - shown.potential})</button></p>`;
      } else h += `<p class="fo-note"><strong>אין תוצאות מאומתות.</strong> לא מצאנו אירוע עם ראיות לכל דרישות החובה. אפשר לעיין באפשרויות לבירור או לשנות בחירה.</p>`;
      if (r.clarify.length) {
        h += `<h3>אפשרויות לבירור</h3><p class="fo-hint">חסרה ראיה לתנאי חובה, או שיש בו סתירה. התוצאות האלה אינן המלצה.</p>`;
        h += r.clarify.slice(0, shown.clarify).map(x => V.resultCard(D, x, "clarify", base)).join("");
        if (r.clarify.length > shown.clarify) h += `<p><button type="button" class="btn btn-ghost" data-more="clarify">הצגת עוד (${r.clarify.length - shown.clarify})</button></p>`;
      }
      if (r.insufficient.length) {
        h += `<details class="fo-more"><summary>אירועים ללא מידע מספיק לקביעת התאמה (${r.insufficient.length})</summary><p class="fo-hint">ייתכן שהנושא מופיע בתוכנית, אך טרם אותרה ראיה מספקת מהמשקיעים עצמם. שלוש אינדיקציות חלשות אינן עובדה.</p>`;
        h += r.insufficient.slice(0, shown.insufficient * 4).map(x => V.resultCard(D, x, "insufficient", base)).join("");
        h += `</details>`;
      }
    } else {
      h += r.clarify.map(x => V.resultCard(D, x, "clarify", base)).join("");
      h += `<div class="fo-list">${r.insufficient.map(x => V.eventRow(D, x.id, base)).join("")}</div>`;
    }
    if (r.review.length) h += `<details class="fo-more"><summary>מועד בבדיקה (${r.review.length})</summary><p class="fo-hint">מקורות רשמיים מציגים תאריכים שונים או זמניים. הם אינם נכללים בהצעות.</p><div class="fo-list">${r.review.map(id => V.eventRow(D, id, base)).join("")}</div></details>`;
    const ex = {}; r.excluded.forEach(x => { ex[x.reason] = (ex[x.reason] || 0) + 1; });
    const exTxt = Object.keys(ex).map(k => `${ex[k]} ${k}`).join(", ");
    if (exTxt) h += `<p class="fo-muted fo-foot">הוצאו מהתוצאות: ${esc(exTxt)}.</p>`;
    if (q.israeli) h += israelBox(rec.concat(r.clarify).slice(0, 5));
    const d = q.details, dd = [d.product && "המוצר", d.stage && "שלב החברה", d.size && "גודל ההשקעה", d.market && "השוק הנדרש"].filter(Boolean);
    if (dd.length) h += `<p class="fo-note">פרטים שהזנתם (${dd.join(", ")}) אינם מופיעים בנתוני המאגר. מומלץ לשאול את המארגן אם בין המשקיעים יש מי שמתאים לפרופיל הזה.</p>`;
    out.innerHTML = h;
    saveState($("#fo-match-form"), KEY_M);
  }
  function israelBox(items) {
    const rows = items.map(x => { const s = C.sig[x.id] || {}; const e = C.ev[x.id]; return `<li><strong>${esc(e.event_name)}</strong>: ${esc(L.israel[s.israel_signal || "unknown"])}${s.israel_signal === "travel_review" ? " (לפני התחייבות יש לבדוק את ההתרעות העדכניות של הרשויות)" : ""}</li>`; }).join("");
    return `<div class="fo-note"><strong>זיקה לישראל</strong><ul>${rows || "<li>אין אירועים להצגה</li>"}</ul><p class="fo-hint">השתתפות קודמת של חברה ישראלית, או אירוח בישראל, אינם מאשרים שהמשקיעים בוחנים השקעה בישראל. יש לברר זאת בנפרד בכל אירוע.</p></div>`;
  }

  /* ===================== לוח ===================== */
  const calRoot = $("#fo-cal-app");
  function buildCalForm() {
    calRoot.innerHTML = `<form id="fo-cal-form" class="fo-form fo-form-cal" novalidate>
      <div class="fo-grid4">
        <label>מארגן<select name="organizer"><option value="">הכול</option>${D.organizers.map(o => opt(o.organizer_id, o.organizer_name)).join("")}</select></label>
        <label>אזור<select name="region"><option value="">הכול</option>${regions.map(r => opt(r, L.region[r] || r)).join("")}</select></label>
        <label>מדינה<select name="country"><option value="">הכול</option>${countries.map(c => opt(c, L.country[c] || c)).join("")}</select></label>
        <label>עיר<select name="city"><option value="">הכול</option></select></label>
        <label>מתאריך<input type="date" name="from"></label><label>עד תאריך<input type="date" name="to"></label>
        <label>תחום<select name="sector"><option value="">הכול</option>${D.sectors.map(s => opt(s.sector_code, s.sector_he.replace(/־/g, " "))).join("")}</select></label>
        <label>סוג מסלול<select name="track"><option value="">הכול</option><option value="full">כנס מלא</option><option value="day">יום אחד</option><option value="meeting_bundle">חבילת פגישות</option></select></label>
        <label>מטבע<select name="currency"><option value="">הכול</option><option value="USD">דולר</option><option value="GBP">ליש״ט</option></select></label>
        <label>מספר נציגים<input type="number" name="seats" min="1" step="1" inputmode="numeric"></label>
        <label>תקציב כולל<input type="number" name="maxPrice" min="0" step="1" inputmode="numeric"></label>
        <label>מחיר<select name="price"><option value="">ידוע או חסר</option><option value="known">מחיר ידוע</option><option value="missing">מחיר חסר</option></select></label>
        <label>מצב אימות<select name="state"><option value="">הכול</option><option value="published">מועד פורסם</option><option value="tentative">מועד זמני</option></select></label>
      </div>
      <div class="fo-actions"><button type="button" class="btn btn-ghost" id="fo-cal-reset">איפוס הלוח</button></div>
    </form><div id="fo-cal-out" class="fo-out" aria-live="polite"></div>`;
  }
  function readCal() {
    const f = $("#fo-cal-form"), g = n => f.elements[n].value;
    const num = n => { const v = g(n).trim(); return v === "" ? null : Number(v); };
    return { organizer: g("organizer"), region: g("region"), country: g("country"), city: g("city"), from: g("from"), to: g("to"), sector: g("sector"), track: g("track"), currency: g("currency"), price: g("price"), state: g("state"), seats: num("seats"), maxPrice: num("maxPrice") };
  }
  const FILTER_NAME = { organizer: "מארגן", region: "אזור", country: "מדינה", city: "עיר", sector: "תחום", track: "סוג מסלול", currency: "מטבע", price: "מחיר", state: "מצב אימות", budget: "תקציב", dates: "טווח התאריכים" };
  let calShown = PAGE;
  function renderCal(reset) {
    if (reset) calShown = PAGE;
    const out = $("#fo-cal-out"), f = readCal();
    const c = E.calendar(D, f);
    if (c.error) { out.innerHTML = `<p class="fo-note" role="alert">${esc(c.error)}.</p>`; return; }
    let h = `<p class="fo-count"><strong>${c.main.length} אירועים בלוח הראשי</strong>${c.review.length ? ` · ${c.review.length} עם מועד בבדיקה` : ""}${c.watch.length ? ` · ${c.watch.length} במעקב ללא מועד` : ""}</p>`;
    if (!c.main.length && !c.review.length) {
      h += `<p class="fo-note"><strong>לא נמצאו אירועים.</strong> ${c.reasons.length ? "הסרת אחד המסננים תחזיר תוצאות: " + c.reasons.map(x => `${FILTER_NAME[x.filter]} (${x.count})`).join(", ") + "." : "אפשר לאפס את הלוח ולנסות שוב."}</p>`;
    }
    h += `<div class="fo-list">${c.main.slice(0, calShown).map(id => V.eventRow(D, id, "conferences/")).join("")}</div>`;
    if (c.main.length > calShown) h += `<p><button type="button" class="btn btn-ghost" id="fo-cal-more">הצגת אירועים נוספים (${c.main.length - calShown})</button></p>`;
    if (c.review.length) h += `<h3>מועד בבדיקה</h3><p class="fo-hint">מקורות רשמיים מציגים תאריכים שונים או זמניים, ולכן הם מוצגים בנפרד. אין לחבר בין אירועים חופפים רק מפני שהם באותה עיר או באותו מלון.</p><div class="fo-list">${c.review.map(id => V.eventRow(D, id, "conferences/")).join("")}</div>`;
    if (c.watch.length) h += `<h3>במעקב, ללא מועד</h3><p class="fo-hint">מופיע רק כשלא מוגבל טווח תאריכים.</p><div class="fo-list">${c.watch.map(id => V.eventRow(D, id, "conferences/")).join("")}</div>`;
    out.innerHTML = h;
    saveState($("#fo-cal-form"), KEY_C);
  }

  /* ===================== חיבור ===================== */
  function init() {
    if (matchRoot) {
      buildMatchForm();
      const f = $("#fo-match-form");
      const had = loadState(f, KEY_M);
      syncCities(f); if (had) loadState(f, KEY_M);
      f.addEventListener("submit", e => { e.preventDefault(); shown = { potential: 3, clarify: 5, insufficient: 5 }; renderMatch(); $("#fo-match-out").scrollIntoView({ behavior: "smooth", block: "start" }); });
      let t;
      f.addEventListener("change", e => { if (e.target.name === "country" || e.target.name === "region") syncCities(f); saveState(f, KEY_M); if ($("#fo-match-out").children.length) { clearTimeout(t); t = setTimeout(renderMatch, 150); } });
      $("#fo-match-reset").addEventListener("click", () => { f.reset(); syncCities(f); $("#fo-match-out").innerHTML = ""; try { sessionStorage.removeItem(KEY_M); } catch (e) {} f.elements.goal.focus(); });
      $("#fo-match-out").addEventListener("click", e => { const b = e.target.closest("[data-more]"); if (!b) return; shown[b.dataset.more] += 3; renderMatch(); });
      if (had && location.hash === "#match") renderMatch();
    }
    if (calRoot) {
      buildCalForm();
      const f = $("#fo-cal-form");
      const had = loadState(f, KEY_C);
      const qs = new URLSearchParams(location.search);
      syncCities(f); if (had) loadState(f, KEY_C);
      if (qs.get("organizer")) f.elements.organizer.value = qs.get("organizer");
      syncCities(f);
      f.addEventListener("change", e => { if (e.target.name === "country" || e.target.name === "region") { f.elements.city.value = ""; syncCities(f); } renderCal(true); });
      f.addEventListener("input", e => { if (e.target.type === "number") renderCal(true); });
      $("#fo-cal-reset").addEventListener("click", () => { f.reset(); syncCities(f); try { sessionStorage.removeItem(KEY_C); } catch (e) {} renderCal(true); });
      calRoot.addEventListener("click", e => { if (e.target.id === "fo-cal-more") { calShown += PAGE; renderCal(); } });
      renderCal(true);
      // לחיצה על "הכנסים שלו בלוח" מכרטיס מארגן
      document.addEventListener("click", e => { const a = e.target.closest("[data-filter-org]"); if (!a || !calRoot) return; e.preventDefault(); f.elements.organizer.value = a.dataset.filterOrg; renderCal(true); calRoot.scrollIntoView({ behavior: "smooth" }); history.replaceState(null, "", "#calendar"); });
    }
    const st = $("#fo-static"); if (st) st.hidden = true;
    document.documentElement.classList.add("fo-js");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

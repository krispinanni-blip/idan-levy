/* מנוע ההתאמה של מדריך כנסי ה־Family Office.
   לוגיקה בלבד (ללא DOM), פועל בדפדפן ובבדיקות Node.
   עקרונות: סדר עדיפויות ולא ציון; היעדר מידע אינו שלילה; בלי המרת מטבע; בלי הסקה ממילת מפתח. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.FOEngine = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const L = {
    meetingLevel: { free: 1, self: 2, coordinated: 3, written: 4 },
    // מצב מפגשים בנתונים -> רמת יכולת
    modeLevel: { time_slot: 1, self_schedule: 2, coordinated: 3 }
  };

  const GOALS = {
    direct_investment: "השקעה ישירה בחברה או בפרויקט",
    fund_raise: "גיוס לקרן",
    co_invest: "השקעה משותפת",
    partner: "שותף עסקי",
    market_entry: "כניסה לשוק",
    sell_service: "מכירת שירות",
    ongoing_network: "היכרות מתמשכת",
    meetings: "פגישות אישיות",
    speaking: "הרצאה",
    sponsorship: "חסות"
  };

  const AUDIENCE = {
    SFO: "משרד משפחתי חד־משפחתי (SFO)",
    MFO: "משרד משפחתי רב־משפחתי (MFO)",
    family: "בן משפחה",
    private: "בעל הון פרטי",
    investment_manager: "מנהל השקעות",
    institutional: "משקיע מוסדי",
    provider: "נותן שירותים"
  };

  const ORIGIN = {
    US: ["ארה״ב", ["US"]],
    UK: ["בריטניה", ["GB"]],
    EU: ["אירופה", ["EUROPE", "CH", "GERMAN_SPEAKING"]],
    GULF: ["המפרץ והמזרח התיכון", ["ME", "MENA", "SA", "GULF", "AE"]],
    ASIA: ["אסיה", ["ASIA", "SE_ASIA", "HK", "SG", "CN"]],
    LATAM: ["אמריקה הלטינית", ["LATAM", "MX"]]
  };

  const MEETING_LABEL = { free: "שיחה חופשית", self: "יוזמה עצמית מראש", coordinated: "תיאום מטעם המארגן", written: "התחייבות בכתב למספר פגישות" };
  const TRANSPARENCY = {
    speakers: "שמות דוברים",
    profiles: "פרופילים של נרשמים",
    named_list: "רשימה שמית",
    list_before_payment: "רשימה או גישה לפני תשלום"
  };

  /* ---------- עזרים ---------- */
  const idx = (arr, key) => { const m = {}; (arr || []).forEach(x => { m[x[key]] = x; }); return m; };
  const uniq = a => Array.from(new Set(a));
  const todayIso = d => { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const validDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || "") && !isNaN(Date.parse(s));

  function prepare(data) {
    if (data._p) return data._p;
    const p = {
      events: data.events,
      byId: idx(data.events, "event_id"),
      signals: idx(data.signals, "event_id"),
      offersBy: {},
      matchBy: {},
      orgBy: idx(data.organizers, "organizer_id")
    };
    (data.offers || []).forEach(o => { (p.offersBy[o.event_id] = p.offersBy[o.event_id] || []).push(o); });
    (data.sector_match || []).forEach(m => { (p.matchBy[m.event_id] = p.matchBy[m.event_id] || []).push(m); });
    data._p = p;
    return p;
  }

  /* ---------- מחיר ---------- */
  /* מחזיר מצב מחיר לאירוע עבור מסלול, מספר נציגים, מטבע ותקרה.
     cost: סכום ידוע (כולל מס רק כשהמס מאומת), kind: exact | base_only | none */
  function priceFor(p, ev, q) {
    const offers = p.offersBy[ev.event_id] || [];
    const seats = q.seats || 1;
    const oneDay = ev.start_date && ev.end_date && ev.start_date === ev.end_date;
    const has = plan => offers.some(o => o.plan === plan);
    // ברירת מחדל: מסלול מלא. חבילת פגישות רק כשהיא המסלול המתומחר היחיד. יום בודד רק כשנבחר או באירוע בן יום אחד
    const wantPlan = q.track || (has("full") ? "full" : has("meeting_bundle") ? "meeting_bundle" : oneDay && has("day") ? "day" : "full");
    const out = { routes: [], status: "none", note: "", min: null, kind: null, currency: null };
    if (!offers.length) { out.status = "no_offer"; out.note = "לא נמצאה הצעה מתועדת"; return out; }

    const cands = offers.filter(o => {
      if (q.customer === "company" && o.customer_type !== "commercial_delegate") return false;
      if (q.customer === "manager" && o.customer_type !== "manager_or_provider") return false;
      return true;
    });
    const ofPlan = cands.filter(o => o.plan === wantPlan || (wantPlan === "meeting_bundle" && o.plan === "meeting_bundle"));
    if (!ofPlan.length) {
      out.status = cands.length ? "other_track_only" : "no_offer";
      out.note = cands.length ? "המסלול שנבחר אינו מתומחר. קיימים מסלולים אחרים" : "אין הצעה לסוג הלקוח שנבחר";
      return out;
    }
    // מחיר רגיל קודם. early ללא valid_until אינו ראיה לתקציב
    const standard = ofPlan.filter(o => o.rate === "standard");
    const pool = standard.length ? standard : ofPlan.filter(o => o.rate === "early" && o.valid_until);
    if (!pool.length) { out.status = "early_unverified"; out.note = "קיים רק מחיר מוקדם ללא תוקף מאומת. נדרש תעריף רגיל"; return out; }

    pool.forEach(o => {
      const r = { offer_id: o.offer_id, plan: o.plan, rate: o.rate, amount: o.amount, currency: o.currency, seats: o.seats, budget_status: o.budget_status, customer: o.customer_type, issues: [] };
      let cost = null;
      if (o.budget_status === "confirm_currency" || !o.currency) r.issues.push("currency");
      if (o.budget_status === "confirm_year") r.issues.push("year");
      if (o.plan === "meeting_bundle") {
        // חבילה במחיר אחד עד הקיבולת, מעבר לה נדרש בירור הרחבה
        if (seats <= o.seats) cost = o.amount; else r.issues.push("capacity");
      } else cost = o.amount * seats;
      if (cost != null && o.tax_mode === "additional" && o.tax_pct != null) { r.cost = Math.round(cost * (1 + o.tax_pct / 100) * 100) / 100; r.kind = "exact"; r.tax = "verified"; }
      else if (cost != null) { r.cost = cost; r.kind = "base_only"; r.tax = "unknown"; }
      else { r.cost = null; r.kind = "none"; }
      if (q.currency && r.currency && r.currency !== q.currency) r.issues.push("fx");
      out.routes.push(r);
    });

    const usable = out.routes.filter(r => r.cost != null && !r.issues.length);
    if (!usable.length) {
      const iss = uniq([].concat(...out.routes.map(r => r.issues)));
      out.status = "needs_clarification";
      out.note = iss.includes("currency") ? "יש לאמת מטבע" : iss.includes("year") ? "יש לאמת את שנת ההצעה" : iss.includes("capacity") ? "מעל קיבולת החבילה. יש לברר הרחבה" : iss.includes("fx") ? "מטבע שונה מהתקציב. אין שער המרה מאושר" : "המחיר דורש בירור";
      return out;
    }
    const best = usable.reduce((a, b) => (b.cost < a.cost ? b : a));
    out.min = best.cost; out.kind = best.kind; out.currency = best.currency; out.best = best;
    out.status = best.kind === "exact" ? "priced_exact" : "priced_base";
    out.note = best.kind === "exact" ? "כולל מס מאומת" : "מחיר בסיס בלבד. מס, לינה ונסיעות לא נכללים";
    return out;
  }

  function budgetCheck(price, q) {
    // החזרה: ok | over | tax_unknown | unknown | none
    if (q.maxPrice == null) return { state: "none" };
    if (price.status === "priced_exact" || price.status === "priced_base") {
      if (price.min > q.maxPrice) return { state: "over" };
      if (price.kind === "base_only") return { state: price.min === q.maxPrice ? "tax_unknown_equal" : "tax_unknown" };
      return { state: "ok" };
    }
    return { state: "unknown" };
  }

  /* ---------- בדיקת דרישות ---------- */
  const SIGNAL_STRENGTH = { active_mandate: 4, portfolio_example: 3, access_rule: 2, format: 1 };
  const SIGNAL_LABEL = {
    portfolio_example: "דוגמה מתיק השקעות",
    access_rule: "כלל זכאות",
    format: "התאמת פורמט",
    organizer_background: "רקע של המארגן"
  };

  function sectorState(p, ev, code) {
    const rows = (p.matchBy[ev.event_id] || []).filter(m => m.sector_code === code && m.signal !== "unknown");
    if (rows.length) {
      const row = rows.reduce((a, b) => ((SIGNAL_STRENGTH[b.signal] || 0) > (SIGNAL_STRENGTH[a.signal] || 0) ? b : a));
      return { status: "supported", row, strength: row.active_mandate ? 4 : (SIGNAL_STRENGTH[row.signal] || 1) };
    }
    const sig = p.signals[ev.event_id] || {};
    if ((sig.topic_only || []).includes(code) || (ev.sector_codes || []).includes(code)) return { status: "topic_only", strength: 0 };
    return { status: "missing", strength: 0 };
  }

  function goalState(p, ev, goal, q) {
    const s = p.signals[ev.event_id] || {};
    const gs = s.goal_signals || [];
    const rows = (p.matchBy[ev.event_id] || []).filter(m => m.signal !== "unknown");
    const has = c => gs.includes(c);
    switch (goal) {
      case "direct_investment": {
        const r = rows.filter(m => (q.sectors || []).includes(m.sector_code) && (m.signal === "portfolio_example" || m.active_mandate));
        return r.length ? { status: "supported", basis: r[0].signal === "portfolio_example" ? "דוגמת פעילות של משקיע מסוים" : "מנדט", mandate: !!r.some(x => x.active_mandate) } : { status: "missing" };
      }
      case "fund_raise": {
        const ok = s.external_manager_allocation && s.external_manager_allocation !== "unknown" || has("manager_screen");
        return ok ? { status: "supported", basis: "זכאות או סינון הקשורים להקצאה למנהלים חיצוניים (אינו אישור הקצאה בפועל)", mandate: false } : { status: "missing" };
      }
      case "co_invest": return { status: "missing" };
      case "partner": return has("partnership_inquiry") || rows.some(m => m.signal === "format" && /שותפו/.test(m.rationale)) ? { status: "supported", basis: "פורמט או מסלול שותפויות", mandate: false } : { status: "missing" };
      case "market_entry":
      case "sell_service": return rows.some(m => m.sector_code === "Professional_Financial_Services") || has("industry_network") ? { status: "supported", basis: "מפגש בין נותני שירותים ללקוחות או לשותפים", mandate: false } : { status: "missing" };
      case "ongoing_network": return has("industry_network") || has("group_discussion") ? { status: "supported", basis: "דיוני שולחן או רשת מקצועית", mandate: false } : { status: "missing" };
      case "meetings": return s.meeting_mode && s.meeting_mode !== "unknown" ? { status: "supported", basis: "מנגנון פגישות מתועד", mandate: false } : { status: "missing" };
      case "speaking": return has("speaking_inquiry") ? { status: "supported", basis: "אפשרות הרצאה מתועדת", mandate: false } : { status: "missing" };
      case "sponsorship": return /חסות/.test(ev.commercial_options || "") ? { status: "supported", basis: "אפשרות חסות מתועדת", mandate: false } : { status: "missing" };
    }
    return { status: "na" };
  }

  function audienceState(p, ev, wanted, all) {
    const s = p.signals[ev.event_id] || {};
    const tags = s.target_tags || [];
    if (!wanted.length) return { status: "na" };
    if (!tags.length) return { status: "missing" };
    const map = { SFO: "SFO", MFO: "MFO", family: "family", private: "private", investment_manager: "investment_manager", institutional: "institutional", provider: "provider" };
    const hits = wanted.filter(w => tags.includes(map[w]));
    const ok = all ? hits.length === wanted.length : hits.length > 0;
    return ok ? { status: "supported", hits } : { status: "missing", hits };
  }

  function originState(p, ev, wanted) {
    const s = p.signals[ev.event_id] || {};
    const codes = s.investor_origin_codes || [];
    if (!wanted.length) return { status: "na" };
    if (!codes.length) return { status: "missing" };
    const target = [].concat(...wanted.map(w => (ORIGIN[w] ? ORIGIN[w][1] : [w])));
    return codes.some(c => target.includes(c)) ? { status: "supported", basis: s.origin_basis } : { status: "contradicted", basis: s.origin_basis };
  }

  function meetingsState(p, ev, want) {
    if (!want) return { status: "na" };
    const s = p.signals[ev.event_id] || {};
    let lvl = L.modeLevel[s.meeting_mode] || 0;
    if (s.guaranteed_count) lvl = 4;
    return lvl >= L.meetingLevel[want] ? { status: "supported", level: lvl } : { status: "missing", level: lvl };
  }

  function transparencyState(p, ev, want) {
    if (!want || !want.length) return { status: "na" };
    const s = p.signals[ev.event_id] || {};
    const pt = s.preview_type;
    const check = {
      speakers: ["speaker_profiles", "past_speakers", "mixed_profiles"].includes(pt),
      profiles: ["mixed_profiles"].includes(pt),
      named_list: pt === "pre_event_package_list",
      list_before_payment: s.prepayment_list === true
    };
    const miss = want.filter(w => !check[w]);
    return miss.length ? { status: "missing", missing: miss } : { status: "supported" };
  }

  function israelState(p, ev, q) {
    const s = p.signals[ev.event_id] || {};
    const sig = s.israel_signal || "unknown";
    const needActive = !!q.israelActive;
    if (needActive) return s.israel_mandate === true ? { status: "supported", signal: sig } : { status: "missing", signal: sig };
    return { status: "na", signal: sig };
  }

  /* ---------- ניפוי ראשוני: מורשה, פעיל, בטווח ---------- */
  function inRange(ev, from, to) {
    if (!from && !to) return true;
    if (!ev.start_date || !ev.end_date) return false;
    return (!from || ev.start_date >= from) && (!to || ev.end_date <= to);
  }
  function anyDateInRange(ev, from, to) {
    if (inRange(ev, from, to)) return true;
    if (ev.alternate_start && ev.alternate_end) return inRange({ start_date: ev.alternate_start, end_date: ev.alternate_end }, from, to);
    return false;
  }

  function filterBase(p, q, today) {
    const f = { region: q.region || null, country: q.country || null, city: q.city || null, organizer: q.organizer || null };
    return function (ev) {
      if (f.region && ev.host_region !== f.region) return false;
      if (f.country && ev.country_code !== f.country) return false;
      if (f.city && ev.city !== f.city) return false;
      if (f.organizer && ev.organizer_id !== f.organizer) return false;
      if (q.scope === "core" && ev.scope !== "family_office") return false;
      return true;
    };
  }

  /* ---------- הרצה ---------- */
  function run(data, q, now) {
    const p = prepare(data);
    q = q || {};
    const today = todayIso(now);
    const res = { error: null, established: [], potential: [], clarify: [], insufficient: [], excluded: [], review: [], watch: [], counts: {}, general: false, trace: [] };

    const from = q.from || "", to = q.to || "";
    if ((from && !validDate(from)) || (to && !validDate(to))) { res.error = "תאריך אינו תקין"; return res; }
    if ((from && !to) || (!from && to)) { res.error = "בטווח תאריכים נדרשים שני תאריכים תקינים: התחלה וסיום"; return res; }
    if (from && to && from > to) { res.error = "טווח התאריכים הפוך. תאריך ההתחלה מאוחר מתאריך הסיום"; return res; }

    const sectors = q.sectors || [];
    const audiences = q.audiences || [];
    const origins = q.origins || [];
    const goals = [q.goal, q.goal2].filter(Boolean);
    const baseOk = filterBase(p, q, today);
    const hasPurpose = sectors.length > 0 || goals.length > 0;
    res.general = !hasPurpose;
    const mode = k => (q.modes && q.modes[k]) || "prefer";

    for (const ev of p.events) {
      if (!baseOk(ev)) { res.counts.filtered = (res.counts.filtered || 0) + 1; continue; }
      const bucket = ev.calendar_bucket;
      if (bucket === "watch") { if (!from && !to) res.watch.push(ev.event_id); continue; }
      if (ev.lifecycle === "cancelled" || ev.lifecycle === "postponed") { res.excluded.push({ id: ev.event_id, reason: "בוטל או נדחה" }); continue; }
      if (bucket === "review") {
        if (anyDateInRange(ev, from, to) && (!ev.end_date || ev.end_date >= today || (ev.alternate_end && ev.alternate_end >= today))) res.review.push(ev.event_id);
        continue;
      }
      if (ev.end_date && ev.end_date < today) { res.excluded.push({ id: ev.event_id, reason: "המועד עבר" }); continue; }
      if (!inRange(ev, from, to)) { res.excluded.push({ id: ev.event_id, reason: "מחוץ לטווח התאריכים" }); continue; }

      const r = { id: ev.event_id, reqs: [], open: [], supports: [], must_fail: false, must_open: false, rank: [0, 0, 0, 0, 0], questions: [], notes: [] };
      const add = (key, label, st, isMust, detail) => {
        const row = { key, label, status: st.status, must: isMust, detail: detail || st.basis || "" };
        r.reqs.push(row);
        if (st.status === "contradicted" && isMust) r.must_fail = true;
        if ((st.status === "missing" || st.status === "topic_only" || st.status === "disputed") && isMust) r.must_open = true;
        if (st.status === "missing" || st.status === "topic_only" || st.status === "disputed") r.open.push(label);
        return row;
      };

      // תאריך זמני או סותר ברשומה ראשית
      if (ev.date_status === "tentative") { r.notes.push("המועד זמני"); }

      // תחום
      let sectorStrength = 0, sectorSupportedAll = true, anySector = false;
      sectors.forEach(code => {
        const s = sectorState(p, ev, code);
        const sec = (data.sectors || []).find(x => x.sector_code === code);
        const name = sec ? sec.sector_he.replace(/־/g, " ") : code;
        const detail = s.status === "supported" ? `${SIGNAL_LABEL[s.row.signal] || s.row.signal}. ${s.row.rationale}` : s.status === "topic_only" ? "הנושא מופיע בתוכנית בלבד. אין ראיה לפעילות משקיעים בתחום" : "אין ראיה ברמת האירוע";
        add("sector:" + code, "תחום: " + name, s, mode("sector") === "must", detail);
        if (s.status === "supported") { anySector = true; sectorStrength = Math.max(sectorStrength, s.strength); r.supports.push("sector"); r.sectorRow = s.row; }
        else sectorSupportedAll = false;
        if (s.status === "topic_only") r.topicOnly = true;
      });
      r.sectorStrength = sectorStrength;

      // מטרה
      let goalMandate = false, anyGoalSupport = false;
      goals.forEach((g, i) => {
        const s = goalState(p, ev, g, q);
        add("goal:" + g, "מטרה: " + GOALS[g], s, i === 0 && mode("goal") === "must", s.basis);
        if (s.status === "supported") { anyGoalSupport = true; goalMandate = goalMandate || s.mandate; r.supports.push("goal"); }
      });
      // מנדט פעיל מאומת נדרש להתאמה מבוססת בגיוס ובהשקעה
      const mandateGoal = goals.some(g => ["direct_investment", "fund_raise", "co_invest"].includes(g));
      r.activeMandate = !!(r.sectorRow && r.sectorRow.active_mandate);
      r.mandateGoal = mandateGoal;

      // קהל
      const a = audienceState(p, ev, audiences, !!q.audienceAll);
      if (a.status !== "na") { add("audience", "קהל: " + audiences.map(x => AUDIENCE[x]).join(", "), a, mode("audience") === "must", a.status === "supported" ? "קהל יעד מוצהר. אינו נוכחות בפועל" : ""); if (a.status === "supported") { r.supports.push("audience"); r.rank[1] = a.hits.length; } }

      // מוצא משקיעים
      const o = originState(p, ev, origins);
      if (o.status !== "na") { add("origin", "מוצא משקיעים: " + origins.map(x => ORIGIN[x] ? ORIGIN[x][0] : x).join(", "), o, mode("origin") === "must", o.status === "supported" ? "יעד מוצהר או דוגמה. אינו אישור לרוב אזורי" : o.status === "contradicted" ? "יעד המוצא שפורסם שונה" : ""); if (o.status === "supported") { r.supports.push("origin"); r.rank[2] = 1; } }

      // פגישות
      const m = meetingsState(p, ev, q.meetings);
      if (m.status !== "na") { add("meetings", "פגישות: " + MEETING_LABEL[q.meetings], m, mode("meetings") === "must", m.status === "supported" ? "מנגנון מתועד. אינו מבטיח יומן מתואם" : ""); if (m.status === "supported") { r.supports.push("meetings"); r.rank[3]++; } }

      // שקיפות
      const t = transparencyState(p, ev, q.transparency);
      if (t.status !== "na") { add("transparency", "שקיפות: " + q.transparency.map(x => TRANSPARENCY[x]).join(", "), t, mode("transparency") === "must", t.missing ? "חסר: " + t.missing.map(x => TRANSPARENCY[x]).join(", ") : ""); if (t.status === "supported") r.rank[3]++; }

      // ישראל
      const il = israelState(p, ev, q);
      r.israel = il.signal;
      if (il.status !== "na") add("israel_active", "משקיע פעיל בישראל", il, true, "נדרש מנדט מאומת. היעדרו אינו שלילה");

      // תקציב
      const price = priceFor(p, ev, q);
      r.price = price;
      const bc = budgetCheck(price, q);
      r.budget = bc.state;
      if (q.maxPrice != null) {
        if (bc.state === "over") { res.excluded.push({ id: ev.event_id, reason: "מעל התקרה" }); continue; }
        if (bc.state === "ok") add("budget", "תקציב", { status: "supported" }, true, "בתוך התקרה לפי מחיר מאומת");
        else if (bc.state === "tax_unknown" || bc.state === "tax_unknown_equal") add("budget", "תקציב", { status: "missing" }, true, bc.state === "tax_unknown_equal" ? "הסכום שווה לתקרה ומס אינו ידוע. נדרש בירור מס" : "מחיר בסיס בלבד בתוך התקרה. מס ותוספות לא מאומתים");
        else add("budget", "תקציב", { status: "missing" }, true, price.note);
      }

      if (r.must_fail) { res.excluded.push({ id: ev.event_id, reason: "דרישת חובה נשללה" }); continue; }

      // שאלות בירור
      if (price.status === "no_offer" || price.status === "other_track_only") r.questions.push("מה העלות המדויקת לצוות ומה כלול במסלול?");
      if (r.open.length) r.questions.push("אילו ראיות קיימות למהדורה זו עבור: " + r.open.join(", ") + "?");
      if (q.israeli) r.questions.push("האם יש משקיעים המחפשים בפועל חברות ישראליות בכנס זה?");

      // סדר עדיפויות (ללא ציון)
      r.rank[0] = (r.sectorStrength || 0) * 10 + (anyGoalSupport ? 1 : 0);
      r.rank[4] = (r.israel && r.israel !== "unknown") ? 1 : 0;
      r.date = ev.start_date || "9999";

      // סיווג
      let cls;
      if (r.must_open) cls = "clarify";
      else if (res.general) cls = "general";
      else {
        const sectorOk = !sectors.length || anySector;
        const goalOk = !goals.length || anyGoalSupport;
        if (sectorOk && goalOk && (anySector || anyGoalSupport)) {
          const meetingsOnly = !sectors.length && goals[0] === "meetings";
          cls = (r.activeMandate && mandateGoal && sectorSupportedAll) || (meetingsOnly && m.status === "supported" && (q.meetings === "coordinated" || q.meetings === "written")) ? "established" : "potential";
        } else if (anySector || anyGoalSupport) cls = "potential";
        else cls = "insufficient";
      }
      r.cls = cls;
      (cls === "general" ? res.insufficient : res[cls]).push(r);
    }

    const cmp = (x, y) => { for (let i = 0; i < 5; i++) if (y.rank[i] !== x.rank[i]) return y.rank[i] - x.rank[i]; return x.date === y.date ? x.id.localeCompare(y.id) : x.date.localeCompare(y.date); };
    ["established", "potential", "clarify"].forEach(k => res[k].sort(cmp));
    res.insufficient.sort((x, y) => (y.topicOnly ? 1 : 0) - (x.topicOnly ? 1 : 0) || x.date.localeCompare(y.date) || x.id.localeCompare(y.id));
    res.recommended = res.established.concat(res.potential).slice(0, 3);
    res.counts.total = res.established.length + res.potential.length + res.clarify.length + res.insufficient.length;
    return res;
  }

  /* ---------- לוח ---------- */
  function calendar(data, f, now) {
    const p = prepare(data);
    f = f || {};
    const out = { error: null, main: [], review: [], watch: [], reasons: [] };
    const from = f.from || "", to = f.to || "";
    if ((from && !validDate(from)) || (to && !validDate(to))) { out.error = "תאריך אינו תקין"; return out; }
    if ((from && !to) || (!from && to)) { out.error = "בטווח תאריכים נדרשים שני תאריכים תקינים: התחלה וסיום"; return out; }
    if (from && to && from > to) { out.error = "טווח התאריכים הפוך. תאריך ההתחלה מאוחר מתאריך הסיום"; return out; }
    const today = todayIso(now);
    const pass = (ev, skip) => {
      const c = (k) => skip !== k;
      if (c("organizer") && f.organizer && ev.organizer_id !== f.organizer) return false;
      if (c("region") && f.region && ev.host_region !== f.region) return false;
      if (c("country") && f.country && ev.country_code !== f.country) return false;
      if (c("city") && f.city && ev.city !== f.city) return false;
      if (c("sector") && f.sector) { const hit = (ev.sector_codes || []).includes(f.sector) || (p.matchBy[ev.event_id] || []).some(m => m.sector_code === f.sector && m.signal !== "unknown"); if (!hit) return false; }
      if (c("track") && f.track) { if (!(p.offersBy[ev.event_id] || []).some(o => o.plan === f.track)) return false; }
      if (c("currency") && f.currency) { if (!(p.offersBy[ev.event_id] || []).some(o => o.currency === f.currency)) return false; }
      if (c("price") && f.price) {
        const known = (p.offersBy[ev.event_id] || []).length > 0;
        if (f.price === "known" && !known) return false;
        if (f.price === "missing" && known) return false;
      }
      if (c("state") && f.state && ev.date_status !== f.state) return false;
      if (c("budget") && f.maxPrice != null) {
        const price = priceFor(p, ev, { seats: f.seats || 1, currency: f.currency || null, track: f.track || null });
        if (price.status === "priced_exact" || price.status === "priced_base") { if (price.min > f.maxPrice) return false; }
        else return false;
      }
      return true;
    };
    for (const ev of p.events) {
      if (ev.calendar_bucket === "main") {
        if (ev.end_date && ev.end_date < today && !f.includePast) continue;
        if (!inRange(ev, from, to)) continue;
        if (pass(ev)) out.main.push(ev.event_id);
      } else if (ev.calendar_bucket === "review") {
        if (!anyDateInRange(ev, from, to)) continue;
        if (pass(ev)) out.review.push(ev.event_id);
      } else if (ev.calendar_bucket === "watch" && !from && !to && pass(ev)) out.watch.push(ev.event_id);
    }
    out.main.sort((a, b) => p.byId[a].start_date.localeCompare(p.byId[b].start_date) || a.localeCompare(b));
    out.review.sort((a, b) => (p.byId[a].start_date || "").localeCompare(p.byId[b].start_date || "") || a.localeCompare(b));
    if (!out.main.length && !out.review.length) {
      // סיבת היעדר התאמות: איזה מסנן יחיד מחזיר תוצאות אם יוסר
      ["organizer", "region", "country", "city", "sector", "track", "currency", "price", "state", "budget"].forEach(k => {
        if (!f[k] && !(k === "budget" && f.maxPrice != null)) return;
        const n = p.events.filter(ev => ev.calendar_bucket !== "watch" && inRange(ev, from, to) && pass(ev, k)).length;
        if (n) out.reasons.push({ filter: k, count: n });
      });
      if (from && to) out.reasons.push({ filter: "dates", count: p.events.filter(ev => ev.calendar_bucket !== "watch" && pass(ev)).length });
    }
    return out;
  }

  return { run, calendar, priceFor, prepare, GOALS, AUDIENCE, ORIGIN, MEETING_LABEL, TRANSPARENCY, SIGNAL_LABEL, todayIso };
});

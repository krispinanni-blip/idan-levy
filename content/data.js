/*
  כל התוכן המתעדכן של האתר נמצא בקובץ הזה.
  מוסיפים פריט לרשימה המתאימה, שומרים ומעלים. אין צורך לגעת בעיצוב.
  הוראות מלאות עם דוגמאות: README.md
  רשימה ריקה = המדור מוסתר מהתפריט ומדף הבית. אין צורך למחוק כלום.
*/
window.SITE_DATA = {

  contact: {
    email: "idanlevy.ten@gmail.com",
    phone: "054-4947627",
    whatsapp: "https://wa.me/972544947627",
    linkedin: "https://www.linkedin.com/in/idan-levy-80a87395/",
    // טופס מבדק המוכנות (Google Forms). כל כפתורי המבדק באתר מובילים אליו.
    readinessForm: "https://docs.google.com/forms/d/e/1FAIpQLSdSgk1U9V-tpDEf0Mqx8EUnVv_Zl7PQfdmi1PvK5dsR4e8DLg/viewform"
  },

  /*
    נושאי התוכן. משמשים למיון בספריית התוכן.
    נושא מופיע באתר רק כשיש לפחות פריט אחד שמשויך אליו.
    אפשר להוסיף נושא חדש: id באנגלית (בלי רווחים), he = השם בעברית, en = השם באנגלית לעתיד.
  */
  topics: [
    { id: "structure",        he: "מבנה ה־Family Office",        en: "Family Office Structure" },
    { id: "strategy",         he: "אסטרטגיות השקעה",              en: "Investment Strategies" },
    { id: "direct",           he: "השקעות ישירות",                en: "Direct Investments" },
    { id: "private-equity",   he: "Private Equity",               en: "Private Equity" },
    { id: "co-investment",    he: "השקעות משותפות",               en: "Co-Investments" },
    { id: "wealth",           he: "ניהול הון משפחתי",             en: "Family Wealth Management" },
    { id: "succession",       he: "העברה בין־דורית",              en: "Succession" },
    { id: "global",           he: "מגמות בינלאומיות",             en: "Global Trends" },
    { id: "working-families", he: "עבודה מול משפחות משקיעות",     en: "Working with Investing Families" }
  ],

  /*
    ספריית התוכן: מאמרים, ניתוחים, סרטונים, ראיונות, פודקאסטים ומדריכים.
    הפריטים החדשים ביותר מופיעים אוטומטית בדף הבית.

    שדות:
      type      "article" מאמר | "analysis" ניתוח | "video" סרטון | "interview" ראיון
                | "podcast" פודקאסט | "guide" מדריך
      title     כותרת (חובה)
      date      תאריך פרסום YYYY-MM-DD (חובה)
      excerpt   תקציר של שתיים-שלוש שורות
      topics    רשימת נושאים מתוך topics למעלה, למשל ["direct", "strategy"]
      image     תמונה ראשית, למשל "images/library/my-article.jpg" (לסרטון YouTube לא חובה)
      url       עמוד באתר, למשל "articles/my-article.html" (למאמר, מדריך או ראיון כתוב)
      externalUrl  קישור חיצוני (פרק בספוטיפיי, ראיון באתר אחר)
      video     { provider: "youtube", id: "מזהה הסרטון" } או { provider: "vimeo", id: "123456" }
      duration  משך, למשל "18 דקות" (אופציונלי)
      lang      "he" (ברירת מחדל) או "en" לגרסה האנגלית העתידית

    דוגמה למאמר:
    {
      type: "article",
      title: "איך משפחות בוחנות השקעה ישירה",
      date: "2027-01-10",
      excerpt: "תקציר קצר.",
      topics: ["direct"],
      url: "articles/direct-investments.html"
    }
    דוגמה לסרטון (בלי עמוד נפרד, מתנגן בתוך הספרייה):
    {
      type: "video",
      title: "שם ההרצאה",
      date: "2027-01-20",
      excerpt: "על מה מדברים בסרטון.",
      topics: ["working-families"],
      video: { provider: "youtube", id: "AbCdEfGhIjK" }
    }
  */
  library: [],

  /*
    אירועים וכנסים בתחום. רק אירועים מאומתים.
    date בפורמט YYYY-MM-DD. אירוע שתאריכו עבר יורד מהרשימה אוטומטית.
    online: true לאירוע מקוון (אז אין צורך ב-location).
    {
      title: "שם האירוע",
      date: "2027-02-10",
      location: "לונדון",
      online: false,
      organizer: "שם המארגן",
      url: "https://..."
    }
  */
  events: [],

  /*
    הרצאות וסדנאות שעידן העביר. מוצגות מהחדשה לישנה לפי sortDate.
    חובה: title, host, dateLabel, sortDate, format.
    אופציונלי (מוסתר כשהוא ריק):
      hostNote     שורת רקע על הגוף המארח
      description  תיאור קצר
      logo         לוגו מאושר, למשל "images/logos/gaia.png"
      image        תמונה מהאירוע
      gallery      רשימת תמונות נוספות
      photoCredit  קרדיט צילום
      video        הקלטה: { provider: "youtube", id: "..." } או { provider: "vimeo", id: "..." }
      link, linkLabel  קישור רשמי לאירוע
      quote: { text, name, role }  רק עם אישור לפרסום
  */
  talks: [
    {
      title: "HealthTech ופמילי אופיס – אפיקי גיוס הון לחברות בתחום הבריאות",
      host: "NEXT-Horizon",
      hostNote: "תוכנית ההאצה של I‑NEXT Data במרכז הרפואי תל אביב ע״ש סוראסקי (איכילוב)",
      format: "מפגש יזמים",
      dateLabel: "15.11.2026",
      sortDate: "2026-11-15"
    },
    {
      title: "גיוס הון מפמילי אופיס – איך מזהים משפחות משקיעות שמתאימות לחברה",
      host: "מרכז חדשנות דרום",
      hostNote: "DAROM Innovation Center",
      format: "וובינר",
      dateLabel: "4.11.2026",
      sortDate: "2026-11-04"
    },
    {
      title: "גיוס הון ממשפחות משקיעות – הרצאה לחברות הפורטפוליו",
      host: "GAIA Partners",
      hostNote: "מרכז החדשנות בגליל",
      format: "יום חברות",
      dateLabel: "19.7.2026",
      sortDate: "2026-07-19"
    },
    {
      title: "פמילי אופיס כמקור הון ליזמים – ההבדלים מול קרנות הון סיכון ומשקיעי אנג׳ל",
      host: "להב פיתוח מנהלים",
      hostNote: "הפקולטה לניהול ע״ש קולר, אוניברסיטת תל אביב",
      format: "סדנה ליזמים ומייסדים",
      dateLabel: "יולי 2026",
      sortDate: "2026-07-01"
    }
  ],

  /*
    מארחי הרצאות וסדנאות: רצועת לוגואים בתחתית עמוד "הרצאות וסדנאות".
    מוצגת רק כשיש לפחות לוגו אחד. הלוגואים מוצגים בגווני אפור ובגובה אחיד.
    עדיף קובץ PNG או SVG עם רקע שקוף, בתיקייה images/logos/
    { name: "GAIA Partners", logo: "images/logos/gaia.png", url: "https://..." }   (url אופציונלי)
  */
  hosts: [
    { name: "I‑NEXT", logo: "images/logos/inext.png" },
    { name: "DAROM Innovation Center", logo: "images/logos/darom.png" },
    { name: "GAIA Partners", logo: "images/logos/gaia.png" },
    { name: "להב פיתוח מנהלים, הפקולטה לניהול ע״ש קולר, אוניברסיטת תל אביב", logo: "images/logos/lahav-tau.png" }
  ],

  /*
    גלריית תמונות מהרצאות וסדנאות, בתחתית עמוד "הרצאות וסדנאות".
    src: נתיב התמונה, alt: תיאור קצר לנגישות, event: שם האירוע (מופיע מתחת לתמונה)
    w, h: רוחב וגובה התמונה בפיקסלים (שומר על הפרופורציות בזמן הטעינה)
    credit: קרדיט צילום (אופציונלי)
  */
  gallery: [
    { src: "images/talks/galil-presenting.jpg", w: 1280, h: 853, alt: "עידן לוי מרצה מול מסך המצגת", event: "GAIA Partners, מרכז החדשנות בגליל" },
    { src: "images/talks/inext-talk.jpg", w: 1600, h: 1200, alt: "עידן לוי מרצה בכיתה מול משתתפי התוכנית", event: "NEXT-Horizon, I‑NEXT Data" },
    { src: "images/talks/galil-room.jpg", w: 1280, h: 853, alt: "עידן לוי מציג מול משתתפים סביב שולחן הדיונים", event: "GAIA Partners, מרכז החדשנות בגליל" },
    { src: "images/talks/inext-room.jpg", w: 1600, h: 1200, alt: "משתתפים בכיתת ההרצאה מול המסכים", event: "NEXT-Horizon, I‑NEXT Data" },
    { src: "images/talks/galil-discussion.jpg", w: 1280, h: 853, alt: "דיון פתוח סביב השולחן אחרי ההרצאה", event: "GAIA Partners, מרכז החדשנות בגליל" },
    { src: "images/talks/inext-audience.jpg", w: 1600, h: 1200, alt: "עידן לוי משוחח עם הקהל בכיתה", event: "NEXT-Horizon, I‑NEXT Data" },
    { src: "images/talks/galil-audience.jpg", w: 1280, h: 853, alt: "משתתפים מקשיבים להרצאה", event: "GAIA Partners, מרכז החדשנות בגליל" }
  ],

  /*
    חוות דעת והמלצות על הרצאות וסדנאות. האזור מוסתר עד שמוסיפים המלצה ראשונה.
    רק המלצות אמיתיות, עם אישור לפרסם את השם.
    { text: "נוסח ההמלצה", name: "שם מלא", role: "תפקיד", org: "ארגון" }
  */
  testimonials: []
};

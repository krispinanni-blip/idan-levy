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
    { id: "family-office",  he: "עולם הפמילי אופיס",  en: "The Family Office World" },
    { id: "entrepreneurs",  he: "יזמים ומשקיעים",     en: "Entrepreneurs and Investors" },
    { id: "investments",    he: "השקעות ומגמות",      en: "Investments and Trends" },
    { id: "family-wealth",  he: "הון משפחתי",         en: "Family Wealth" }
  ],

  /*
    מדור "מאמרים ותובנות" (library): מאמרים, ניתוחים, סרטונים, ראיונות, פודקאסטים ומדריכים.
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
      order     סדר הצגה כשאין תאריך (מספר קטן = ראשון). אין להמציא תאריכים: בלי date לא מוצג תאריך
      home      1-3: מופיע באזור "מאמרים ותובנות" בדף הבית, לפי הסדר
      fo        1-4: מופיע ב"להעמקה נוספת" בעמוד עולם הפמילי אופיס, לפי הסדר
      draft     true = טיוטה מוסתרת (לא מוצגת בשום מקום). להפעלה: למחוק את draft ולהעביר את הקובץ מ-articles/drafts/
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
  library: [
    {"type":"article","title":"מה זה בעצם פמילי אופיס?","excerpt":"המונח פמילי אופיס משמש לתיאור גופים שונים מאוד זה מזה. כדי להבין מה עומד מאחורי השם, כדאי לברר את מי הגוף משרת ועל מה הוא אחראי בפועל.","topics":["family-office"],"url":"articles/what-is-a-family-office.html","order":1,"home":1},
    {"type":"article","title":"למה גם מצגת טובה יכולה לפספס פמילי אופיס","excerpt":"יזמים מגיעים מוכנים להסביר שווי, שוק ופוטנציאל תשואה. פמילי אופיס עשוי לרצות להבין גם איך ההזדמנות משתלבת באחריות הרחבה שלו כלפי המשפחה.","topics":["entrepreneurs"],"url":"articles/why-a-good-pitch-can-miss.html","order":2,"home":2,"fo":1},
    {"type":"article","title":"מה פמילי אופיס יכול להביא להשקעה פרטית","excerpt":"מחקר Deloitte מ־2024 העריך שהנכסים המנוהלים בפמילי אופיסים עשויים להגיע ל־5.4 טריליון דולר עד 2030. מה כדאי ליזם להבין מעבר למספר?","topics":["investments"],"url":"articles/what-family-offices-bring-to-private-investment.html","order":3,"home":3,"fo":3},
    {"type":"article","title":"הטעות הנפוצה בפגישה ראשונה עם פמילי אופיס","excerpt":"הרבה מהמידע החשוב בפגישה ראשונה עולה מהסיפורים שאנשים בוחרים לספר ומהנושאים שהם חוזרים אליהם. כדאי להקשיב מספיק זמן לפני שמסבירים.","topics":["entrepreneurs"],"url":"articles/common-mistake-first-meeting.html","order":4,"fo":2},
    {"type":"article","title":"איפה בעולם פמילי אופיסים משקיעים בהון סיכון?","excerpt":"מחקר PwC על עסקאות פמילי אופיס לשנת 2025 מציג הבדלים בין דירוג מספר העסקאות לדירוג השווי. כך כדאי לקרוא את שני הדירוגים יחד.","topics":["investments"],"url":"articles/where-family-offices-invest-venture-capital.html","order":5,"review":true},
    {"type":"article","title":"למה אנחנו מתכוונים כשאנחנו מדברים על עושר?","excerpt":"המילה wealth קרובה למילה weal, שנקשרה לרווחה ולחיים טובים. הקשר הזה מחזיר אותנו לשאלה מה ההון אמור לאפשר למשפחה.","topics":["family-wealth"],"url":"articles/what-do-we-mean-by-wealth.html","order":6,"fo":4},
    {"type":"article","title":"השיחה על העברת האחריות במשפחה שכולם דוחים","excerpt":"אחת הסיבות ש״יורשים״ של HBO דיברה לכל כך הרבה אנשים היא שהדמויות ידעו לנהל משא ומתן על רכישה, אבל התקשו להגיד זו לזו מה הן באמת רוצות מהעסק המשפחתי.","topics":["family-wealth"],"url":"articles/drafts/the-handover-conversation.html","order":106,"draft":true},
    {"type":"article","title":"מה משפחה רוצה לשמר כשהיא מדברת על ההון שלה?","excerpt":"דרך פשוטה להבין פמילי אופיס היא לעצור לרגע כששומעים מילה מוכרת. כשמשפחה אומרת שהיא רוצה לשמר את ההון שלה, יכול להיות שהיא חושבת על שווי הנכסים, על המשכיות העסק או על החופש של בני הדור…","topics":["family-wealth"],"url":"articles/drafts/what-a-family-wants-to-preserve.html","order":107,"draft":true},
    {"type":"article","title":"איך מקור ההון משפיע על הדרך שבה פמילי אופיס פועל","excerpt":"אני אוהב להתחיל בשאלה איך המשפחה בנתה את ההון שלה. יזם שמכר חברה לאחרונה עשוי לחפש תפקיד פעיל בעסק חדש. משפחה שפועלת כבר שנים בנדל״ן יכולה להביא היכרות עמוקה עם שווקים מסוימים ולהעדיף…","topics":["family-office"],"url":"articles/drafts/how-source-of-capital-shapes-a-family-office.html","order":108,"draft":true},
    {"type":"article","title":"לפני הפגישה, הכירו את האנשים שמאחורי הפמילי אופיס","excerpt":"כשאני מתכונן לפגישה עם פמילי אופיס, אני בודק איך המשפחה בנתה את העסק שלה, אילו השקעות שלה פורסמו ועל אילו נושאים היא בחרה לדבר בפומבי. המחקר הזה עוזר לי לשאול שאלות טובות יותר ולהבין את…","topics":["entrepreneurs"],"url":"articles/drafts/know-the-people-behind-the-family-office.html","order":109,"draft":true},
    {"type":"article","title":"מה כדאי לכתוב בהודעה ראשונה לפמילי אופיס","excerpt":"מצגת יכולה להסביר הזדמנות אחרי שהקורא מבין למה היא הגיעה אליו. בהודעה הראשונה הייתי מקל עליו להבין את הסיבה. ספרו מה הוביל אתכם להקים את החברה, איזו בעיה היא פותרת ומה אתם יודעים על…","topics":["entrepreneurs"],"url":"articles/drafts/first-message-to-a-family-office.html","order":110,"draft":true},
    {"type":"article","title":"איך לבדוק הבטחה לגישה לפמילי אופיסים","excerpt":"לפני שמשלמים על כנס, על רשימת אנשי קשר או על היכרות עם משקיעים, כדאי לברר למה המארגן מתחייב בפועל. מקום על הבמה, רשימת ארגונים שנרשמו ופגישה מאושרת עם משקיע הם דברים שונים.","topics":["entrepreneurs"],"url":"articles/drafts/checking-a-promise-of-access.html","order":111,"draft":true},
    {"type":"article","title":"איך יועצים בונים קשר עם הדור הבא","excerpt":"נכסי משפחה יכולים לעבור מדור לדור. את הקשר עם היועצים צריך לבנות עם כל מי שעתיד לקבל החלטות.","topics":["family-wealth"],"url":"articles/drafts/how-advisors-build-a-relationship-with-the-next-generation.html","order":112,"draft":true},
    {"type":"article","title":"כשהדור הבא כבר בנה קריירה משלו","excerpt":"כשאומרים ״הדור הבא״, רבים חושבים על מישהו בתחילת הקריירה. במשפחה שבה המייסד ממשיך להוביל לאורך זמן, מי שמתכוננים להחליף אותו עשויים להגיע עם ניסיון ניהולי והשקעתי משמעותי משלהם.","topics":["family-wealth"],"url":"articles/drafts/when-the-next-generation-has-its-own-career.html","order":113,"draft":true},
    {"type":"article","title":"מקומן של נשים בהעברת ההון המשפחתי","excerpt":"המחקר על העברת הון בארצות הברית מפנה תשומת לב לשלב שלעתים נשכח. חלק מההון עובר קודם לבן או לבת הזוג שנותרו בחיים, ורק בהמשך לדור הבא. במחקר לשנת 2024 העריכה Cerulli Associates שסך…","topics":["family-wealth"],"url":"articles/drafts/women-in-family-wealth-transfer.html","order":114,"draft":true},
    {"type":"article","title":"מה ההבדל בין הון שנבנה להון שעבר בירושה?","excerpt":"דירוג יכול לתת הערכה של גודל ההון. הדרך שבה ההון נבנה יכולה לספר יותר על האופן שבו המשפחה עשויה לנהל אותו. ליזמים שמכרו עסק ולמשפחות שעדיין מחזיקות בחברה פעילה יכולות להיות שאלות שונות…","topics":["family-wealth"],"url":"articles/drafts/built-wealth-vs-inherited-wealth.html","order":115,"draft":true},
    {"type":"article","title":"מה דירוג המיליארדרים מתחת לגיל 30 מלמד על הון פרטי","excerpt":"ברשימת המיליארדרים העולמית של פורבס לשנת 2026 הופיעו 35 אנשים מתחת לגיל 30. ביניהם יורשים של עסקים ותיקים בתעשייה ובמוצרי צריכה, לצד יזמים שהונם נוצר מהקמת חברות בתחומים כמו בינה…","topics":["investments"],"url":"articles/drafts/billionaires-under-30.html","order":116,"draft":true},
    {"type":"article","title":"איך השקעה משותפת משנה את השיחה עם פמילי אופיס","excerpt":"היקף השקעה ממוצע יכול להטעות כשמשתמשים בו כיעד לגיוס. מספר שהתפרסם עשוי לתאר את כל העסקה, גם אם כמה משקיעים השתתפו בה. אפילו ממוצע של השקעות למשקיע בודד אומר מעט על מדיניות הפמילי אופיס…","topics":["investments"],"url":"articles/drafts/how-co-investment-changes-the-conversation.html","order":117,"draft":true},
    {"type":"article","title":"מה יזמים יכולים ללמוד מסקר הפמילי אופיסים של ג׳יי.פי. מורגן","excerpt":"לדוח הפמילי אופיסים העולמי של J.P. Morgan Private Bank לשנת 2026 השיבו 333 סינגל פמילי אופיסים מ־30 מדינות. בתיק הממוצע שדווח, קצת יותר מ־30% הוקצו להשקעות פרטיות. זו תמונת מצב של…","topics":["investments"],"url":"articles/drafts/lessons-from-the-jp-morgan-family-office-survey.html","order":118,"draft":true},
    {"type":"article","title":"מה הפער בין עניין בבינה מלאכותית ובקריפטו לבין החשיפה בפועל?","excerpt":"בסקר של J.P. Morgan Private Bank לשנת 2026, 65% מהמשרדים שמשרתים משפחה אחת אמרו שבכוונתם לתת עדיפות להשקעות בבינה מלאכותית עכשיו או בעתיד. קריפטו ונכסים דיגיטליים היו 0.4% מהתיק הממוצע,…","topics":["investments"],"url":"articles/drafts/ai-and-crypto-interest-vs-exposure.html","order":119,"draft":true},
    {"type":"article","title":"מה נתוני התיקים של פמילי אופיסים מראים על השווקים הפרטיים","excerpt":"בדוח הרבעוני של Addepar על פמילי אופיסים לרבעון הראשון של 2026, בתיק הממוצע שדווח היו 33.9% במניות, 15.8% בחברות פרטיות, 9.5% במזומן, 6.1% בקרנות גידור ו־2.4% בהון סיכון. הנתונים מתארים…","topics":["investments"],"url":"articles/drafts/what-portfolio-data-shows-about-private-markets.html","order":120,"draft":true},
    {"type":"article","title":"איך הון משפחתי פרטי מאמץ שיטות עבודה של משקיעים מוסדיים","excerpt":"פמילי אופיס פרטי יכול לקבל החלטות בצוות קטן ולהפעיל תהליך השקעה קפדני. מה שמאפיין עבודה ברמה מוסדית הוא האופן שבו מנהלים את ההון, מתעדים החלטות, בוחנים סיכונים ומחלקים אחריות.","topics":["investments"],"url":"articles/drafts/institutional-practices-in-private-family-capital.html","order":121,"draft":true},
    {"type":"article","title":"למה אבטחת סייבר היא עניין ניהולי בפמילי אופיס","excerpt":"פמילי אופיס עשוי להחזיק מידע פיננסי רגיש ובמקביל לעבוד עם רואי חשבון, עורכי דין, מנהלים אדמיניסטרטיביים וספקי טכנולוגיה חיצוניים. במבנה כזה, אבטחת סייבר תלויה בחלוקת אחריות ברורה בין כל…","topics":["family-office"],"url":"articles/drafts/cybersecurity-as-a-management-issue.html","order":122,"draft":true},
    {"type":"article","title":"איך פמילי אופיס יכול לבחון חשיפה לתחום הביטחוני","excerpt":"הוצאות הביטחון בעולם והחלטות ההשקעה של משפחות פרטיות הן שאלות נפרדות. מכון SIPRI דיווח שההוצאה הצבאית העולמית הגיעה ל־2.887 טריליון דולר ב־2025. הנתון מודד הוצאה צבאית ואינו אומד את…","topics":["investments"],"url":"articles/drafts/family-office-exposure-to-defense.html","order":123,"draft":true}
  ],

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
  testimonials: [
    {
      text: "עידן לוי העביר ליזמי GAIA הרצאה מרתקת ומעשירה על עולם ה־Family Offices, תוך שילוב מצוין בין ידע מקצועי, ניסיון מעשי ותובנות מעולם ההשקעות.\n\nעידן הצליח להנגיש עולם השקעות מורכב, להסביר את השיקולים המנחים את המשקיעים ולהעניק ליזמים כלים פרקטיים ליצירת קשרים, בניית אמון וגיוס השקעות ממשקיעים מסוג זה.\n\nההרצאה הייתה מקצועית, קולחת, מעוררת עניין ובעלת ערך אמיתי ליזמים הנמצאים בתהליכי גיוס הון ופיתוח עסקי.\n\nממליץ בחום!",
      name: "ד״ר נועם יוסף",
      role: "מנכ״ל",
      org: "GAIA Partners"
    }
  ]
};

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
    { id: "family-wealth",  he: "הון משפחתי והדור הבא", en: "Family Wealth and the Next Generation" },
    { id: "technology",     he: "טכנולוגיה וחדשנות",   en: "Technology and Innovation" }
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
    {"type":"article","title":"109 מיליון דולר לחיישן ישראלי: מה אפשר ללמוד מההשקעה של Koch ב־Vayyar","excerpt":"בנובמבר 2019 הובילה Koch Disruptive Technologies סבב D של 109 מיליון דולר ב־Vayyar Imaging הישראלית. בין המשתתפים היו גם Regal Four ומשקיעים קיימים.","topics":["technology"],"url":"articles/koch-vayyar-109m-sensor-investment.html","order":1},
    {"type":"article","title":"לפני שגוגל רכשה את Waze: ההון הפרטי שהגיע מהונג קונג","excerpt":"באוקטובר 2011, כש־Waze עוד הייתה חברה עצמאית, היא גייסה 30 מיליון דולר בסבב שבו השתתפו Horizons Ventures, שניהלה השקעות הון סיכון פרטיות עבור לי קא־שינג, וגופי השקעה מקבוצת Kleiner Perkins.","topics":["technology"],"url":"articles/waze-horizons-ventures-hong-kong-capital.html","order":2},
    {"type":"article","title":"גם 300 מיליון דולר אינם מבטיחים הצלחה: המקרה של לנדא דיגיטל פרינטינג","excerpt":"בשנת 2018 הודיעה לנדא דיגיטל פרינטינג על גיוס הון של 300 מיליון דולר, בהובלת SKion ובהשתתפות ALTANA, בעלת מניות קיימת. SKion היא חברת ההשקעות של סוזנה קלאטן, ממשפחת בעלי ההון התעשייתי בגרמניה.","topics":["technology"],"url":"articles/landa-digital-printing-300m-lessons.html","order":3},
    {"type":"article","title":"למה המשפחה שמאחורי LEGO נכנסה לחינוך דיגיטלי?","excerpt":"באוקטובר 2022 הודיעה KIRKBI, חברת ההחזקות וההשקעות המשפחתית שמאחורי מותג LEGO, על הסכם לרכישת מלוא הבעלות ב־BrainPOP. החברה הוקמה ב־1999 בידי הרופא אברהם קדר ופיתחה תכני למידה דיגיטליים לילדים.","topics":["technology"],"url":"articles/kirkbi-lego-family-brainpop-digital-education.html","order":4},
    {"type":"article","title":"משפחה קונה פלטפורמת השקעות ציבורית: מה מלמדת עסקת אלרון?","excerpt":"בספטמבר 2024 השלימה Arieli EL, חלק מקבוצת השקעות ששורשיה בפמילי אופיס, רכישת נתח שליטה של 59.14% באלרון ונצ׳רס תמורת 53.2 מיליון דולר.","topics":["technology"],"url":"articles/elron-ventures-family-acquires-public-investment-platform.html","order":5},
    {"type":"article","title":"ממריוס נכט ועד aMoon: מהו מנדט השקעות אמיתי בתחום הבריאות?","excerpt":"מריוס נכט, ממייסדי Check Point, הוא ממייסדי קרנות aMoon ומשקיע העוגן שלהן. המעבר שלו מעולם הסייבר לעולם מדעי החיים ממחיש איך הון שנוצר בענף אחד יכול לממן חדשנות בענף אחר באמצעות צוות מקצועי ייעודי.","topics":["technology"],"url":"articles/marius-nacht-amoon-health-investment-mandate.html","order":6},
    {"type":"article","title":"איך הון שנוצר בתעשיית התרופות חוזר לממן ביוטכנולוגיה: Arkin Capital","excerpt":"לפי Arkin Capital, מורי ארקין בנה פעילות בתחום התרופות שנרכשה בשנת 2005 בסכום של יותר מ־800 מיליון דולר. בהמשך נבנתה סביבו קבוצת השקעות המתמחה בין היתר במדעי החיים, בריאות דיגיטלית, טכנולוגיה ונדל״ן.","topics":["technology"],"url":"articles/arkin-capital-pharma-capital-funds-biotech.html","order":7},
    {"type":"article","title":"מימן ירוק והון סבלני: השותפים שהשקיעו ב־H2Pro","excerpt":"חברת H2Pro הוקמה בשנת 2019 על בסיס מחקר של מומחי מימן מהטכניון. בשנת 2022 היא גייסה 75 מיליון דולר בסבב B, בהשתתפות Breakthrough Energy Ventures, Horizons Ventures, Temasek, Yara ו־ArcelorMittal.","topics":["technology"],"url":"articles/green-hydrogen-patient-capital-h2pro.html","order":8},
    {"type":"article","title":"המשפחה של מוריס קאהן והקרן שמחברת AI, סייבר ורכישות","excerpt":"במאי 2026 הודיעו מנהלי AlphaDrive על הקמת קרן בהיקף של 100 מיליון דולר, שמתמקדת בבינה מלאכותית ובסייבר.","topics":["technology"],"url":"articles/alphadrive-ai-cyber-family-backed-fund.html","order":9},
    {"type":"article","title":"Atooro: כשמשפחה ישראלית בוחרת להשקיע דווקא בשלבים המוקדמים של דיפ־טק","excerpt":"אחד האתגרים בזיהוי משקיעים פרטיים הוא לדעת אם המשפחה מבצעת בכלל השקעות בשלב שבו החברה נמצאת.","topics":["technology"],"url":"articles/atooro-israeli-family-early-stage-deep-tech.html","order":10},
    {"type":"article","title":"מה מחפשים משקיעי פודטק? המקרה של Remilk ו־CPT Capital","excerpt":"בינואר 2022 הודיעה Remilk הישראלית על גיוס של 120 מיליון דולר בסבב B בהובלת Hanaco Ventures. בין המשתתפים הופיעו CPT Capital, עידן וגיל עופר ומשקיעים נוספים.","topics":["technology"],"url":"articles/foodtech-investors-remilk-cpt-capital.html","order":11},
    {"type":"article","title":"הון משפחתי בחברות ציבוריות: 2.8 מיליארד אירו של Exor ב־Philips","excerpt":"באוגוסט 2023 הודיעה Exor, חברת ההחזקות הנשלטת בידי צאצאי משפחת אניילי, על רכישת 15% ממניות Philips. לפי ההיסטוריה הרשמית של Exor, עלות ההחזקה הייתה 2.8 מיליארד אירו.","topics":["technology"],"url":"articles/exor-philips-family-capital-public-companies.html","order":12},
    {"type":"article","title":"70% מההון מגיע מחו״ל: מה חברות ישראליות צריכות להבין על מפת המשקיעים","excerpt":"בדוח רשות החדשנות לשנת 2026 נמצא כי בשנת 2025 כ־70% מההון שהושקע בהון סיכון בחברות הייטק ישראליות הגיע מגופים שסווגו כזרים לפי מקום המטה שלהם.","topics":["technology"],"url":"articles/70-percent-foreign-capital-israeli-companies.html","order":13},
    {"type":"article","title":"איך מענק ציבורי והון משפחתי יכולים לממן יחד חברת דיפ־טק","excerpt":"חברות שמפתחות טכנולוגיה עתירת מחקר נדרשות לעיתים לגייס סכומים משמעותיים לפני שיש להן מוצר מסחרי.","topics":["technology"],"url":"articles/public-grants-and-family-capital-deep-tech.html","order":14},
    {"type":"article","title":"320 מיליון דולר לקרן צמיחה: מדוע הון משפחתי מתעניין בחברות ישראליות בשלות","excerpt":"ב־23 בנובמבר 2026 הודיעה Key1 Capital על סגירה ראשונה של הקרן השנייה שלה בהיקף התחייבויות של 320 מיליון דולר. לפי הודעת הקרן, בין המשקיעים נמנים גופים מוסדיים, פמילי אופיסים ויזמי טכנולוגיה.","topics":["technology"],"url":"articles/key1-capital-320m-growth-fund-family-capital.html","order":15},
    {"type":"article","title":"מה זה בעצם פמילי אופיס?","excerpt":"המונח Family Office נשמע כמו תיאור של משקיע מסוים, אבל למעשה הוא מתאר דרך לארגן את ניהול ענייניה של משפחה בעלת הון.","topics":["family-office"],"url":"articles/what-is-a-family-office.html","order":16,"home":1},
    {"type":"article","title":"השיחה על העברת האחריות במשפחה שכולם דוחים","excerpt":"העברה בין־דורית אינה מתחילה ביום שבו משתנה הבעלות על הנכסים. היא מתחילה הרבה קודם, כשהמשפחה מחליטה מי לומד לקבל החלטות, מי נושא באחריות ואיך מתמודדים עם חילוקי דעות.","topics":["family-wealth"],"url":"articles/the-handover-conversation.html","order":17},
    {"type":"article","title":"איך מקור ההון משפיע על הדרך שבה פמילי אופיס פועל","excerpt":"כשאני מנסה להבין משפחה כמשקיעה, אחת השאלות הראשונות היא כיצד נוצר ההון שלה.","topics":["family-office"],"url":"articles/how-source-of-capital-shapes-a-family-office.html","order":18},
    {"type":"article","title":"למה גם מצגת טובה יכולה לפספס פמילי אופיס","excerpt":"חברה יכולה להציג צמיחה מרשימה, צוות מצוין ושוק גדול ועדיין לא להתאים לפמילי אופיס מסוים. הבעיה אינה בהכרח בהזדמנות או במצגת. לעיתים המבנה שלה פשוט אינו תואם את צורכי המשפחה.","topics":["entrepreneurs"],"url":"articles/why-a-good-pitch-can-miss.html","order":19,"home":2,"fo":1},
    {"type":"article","title":"לפני הפגישה, הכירו את האנשים שמאחורי הפמילי אופיס","excerpt":"מחקר מקדים על פמילי אופיס אינו חיפוש אחר שווי המשפחה או רשימת נכסיה. המטרה היא להבין אם קיימת התאמה עסקית, בלי להיכנס למידע אישי שאינו דרוש.","topics":["entrepreneurs"],"url":"articles/know-the-people-behind-the-family-office.html","order":20},
    {"type":"article","title":"מה כדאי לכתוב בהודעה ראשונה לפמילי אופיס","excerpt":"הודעה ראשונה למשקיע לא נועדה לסגור עסקה. היא נועדה לתת לאדם הנכון סיבה להקדיש זמן לשיחה או להסכים לקבל חומר נוסף. לכן עדיף להתחיל בהסבר קצר על ההתאמה, ולא בסיפור החברה כולו.","topics":["entrepreneurs"],"url":"articles/first-message-to-a-family-office.html","order":21,"fo":2},
    {"type":"article","title":"איך לבדוק הבטחה לגישה לפמילי אופיסים","excerpt":"בענף ההון הפרטי יש הבדל גדול בין גישה לקהל לבין גישה למקבל החלטות. כנס, מועדון, רשימת שמות ושירות היכרות יכולים להיות מוצרים לגיטימיים, אבל הם אינם מספקים בהכרח את אותה תוצאה.","topics":["entrepreneurs"],"url":"articles/checking-a-promise-of-access.html","order":22,"fo":4},
    {"type":"article","title":"כשהדור הבא כבר בנה קריירה משלו","excerpt":"הביטוי ״הדור הבא״ יוצר לפעמים תמונה של צעירים שנכנסים בפעם הראשונה לעולם העסקי.","topics":["family-wealth"],"url":"articles/when-the-next-generation-has-its-own-career.html","order":23},
    {"type":"article","title":"מקומן של נשים בהעברת ההון המשפחתי","excerpt":"כשמדברים על העברת עושר לדורות הבאים, נוטים להתמקד ביחסים בין הורים לילדים. אלא שבמשפחות רבות ההון עובר תחילה לבן או לבת הזוג שנותרו בחיים, ורק בשלב מאוחר יותר ליורשים או לפילנתרופיה.","topics":["family-wealth"],"url":"articles/women-in-family-wealth-transfer.html","order":24},
    {"type":"article","title":"מה פמילי אופיס יכול להביא להשקעה פרטית","excerpt":"הון משפחתי יכול להיות הרבה יותר ממקור מימון. כאשר המשפחה מגיעה מרקע עסקי רלוונטי, היא עשויה להביא גם ידע תפעולי, קשרים מסחריים, ניסיון ברכישות וגישה לשווקים.","topics":["investments"],"url":"articles/what-family-offices-bring-to-private-investment.html","order":25,"home":3,"fo":3},
    {"type":"article","title":"איך השקעה משותפת משנה את השיחה עם פמילי אופיס","excerpt":"אחת הטעויות בהערכת היכולת של פמילי אופיס היא לזהות את גודל העסקאות שבהן השתתף עם סכום ההשקעה שלו בפועל. משפחה שהייתה חלק מעסקה של 50 מיליון דולר לא בהכרח השקיעה 50 מיליון דולר בעצמה.","topics":["investments"],"url":"articles/how-co-investment-changes-the-conversation.html","order":26},
    {"type":"article","title":"מה הפער בין עניין בבינה מלאכותית ובקריפטו לבין החשיפה בפועל?","excerpt":"תחום השקעה פופולרי אינו בהכרח תחום שבו למשפחה יש מנדט פעיל. כדי להבין את השוק, צריך להפריד בין שלושה דברים: עניין בנושא, חשיפה קיימת ותוכנית להקצאת הון חדש.","topics":["investments"],"url":"articles/ai-and-crypto-interest-vs-exposure.html","order":27},
    {"type":"article","title":"מה נתוני התיקים של פמילי אופיסים מראים על השווקים הפרטיים","excerpt":"כשמשקיעים אומרים שהם פועלים בשווקים פרטיים, הם עשויים להתכוון לדברים שונים מאוד. החזקה ישירה בחברה משפחתית, קרן Buyout, קרן הון סיכון ואשראי פרטי אינם משרתים בהכרח את אותה מטרה בתיק.","topics":["investments"],"url":"articles/what-portfolio-data-shows-about-private-markets.html","order":28},
    {"type":"article","title":"איפה בעולם פמילי אופיסים משקיעים בהון סיכון?","excerpt":"מפת השקעות הון סיכון של משפחות פרטיות אינה זהה למפת המשרדים שלהן. אפשר שמשפחה היושבת בלונדון תשקיע בחברה בישראל, ושמשפחה מהמפרץ תשתתף בסבב בארה״ב.","topics":["investments"],"url":"articles/where-family-offices-invest-venture-capital.html","order":29},
    {"type":"article","title":"איך הון משפחתי פרטי מאמץ שיטות עבודה של משקיעים מוסדיים","excerpt":"הון פרטי אינו בהכרח הון שמנוהל באופן בלתי פורמלי. פמילי אופיס יכול להיות קטן ולהפעיל תהליך השקעה קפדני, או גדול מאוד ולהישען על החלטות של אדם אחד.","topics":["family-office"],"url":"articles/institutional-practices-in-private-family-capital.html","order":30},
    {"type":"article","title":"למה אבטחת סייבר היא עניין ניהולי בפמילי אופיס","excerpt":"פמילי אופיס מרכז מידע בעל רגישות יוצאת דופן: חשבונות, מבני בעלות, מסמכי השקעה ולעיתים פרטים אישיים של כמה דורות. במקביל, הוא עשוי לעבוד עם מספר קטן של עובדים ועם רשת רחבה של ספקים חיצוניים.","topics":["family-office"],"url":"articles/cybersecurity-as-a-management-issue.html","order":31}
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
    { name: "להב פיתוח מנהלים, הפקולטה לניהול ע״ש קולר, אוניברסיטת תל אביב", logo: "images/logos/lahav-tau.png" },
    { name: "GAIA Partners", logo: "images/logos/gaia.png" },
    { name: "DAROM Innovation Center", logo: "images/logos/darom.png" },
    { name: "I‑NEXT", logo: "images/logos/inext.png" }
  ],

  /*
    גלריית תמונות מהרצאות וסדנאות, בתחתית עמוד "הרצאות וסדנאות".
    src: נתיב התמונה, alt: תיאור קצר לנגישות, event: שם האירוע (מופיע מתחת לתמונה)
    w, h: רוחב וגובה התמונה בפיקסלים (שומר על הפרופורציות בזמן הטעינה)
    credit: קרדיט צילום (אופציונלי)
  */
  gallery: [
    { src: "images/talks/galil-presenting.jpg", w: 1280, h: 853, alt: "עידן לוי מרצה מול מסך המצגת", event: "GAIA Partners – מרכז החדשנות בגליל" },
    { src: "images/talks/inext-talk.jpg", w: 1600, h: 1200, alt: "עידן לוי מרצה בכיתה מול משתתפי התוכנית", event: "NEXT-Horizon / I‑NEXT" },
    { src: "images/talks/galil-room.jpg", w: 1280, h: 853, alt: "עידן לוי מציג מול משתתפים סביב שולחן הדיונים", event: "GAIA Partners – מרכז החדשנות בגליל" },
    { src: "images/talks/lahav-webinar.webp", w: 1200, h: 454, alt: "וובינר במסגרת להב, אוניברסיטת תל אביב", event: "להב – אוניברסיטת תל אביב" },
    { src: "images/talks/darom-webinar.webp", w: 968, h: 1304, alt: "וובינר במסגרת מרכז החדשנות דרום", event: "מרכז החדשנות דרום", fit: "contain" },
    { src: "images/talks/inext-room.jpg", w: 1600, h: 1200, alt: "משתתפים בכיתת ההרצאה מול המסכים", event: "NEXT-Horizon / I‑NEXT" },
    { src: "images/talks/galil-discussion.jpg", w: 1280, h: 853, alt: "דיון פתוח סביב השולחן אחרי ההרצאה", event: "GAIA Partners – מרכז החדשנות בגליל" },
    { src: "images/talks/inext-audience.jpg", w: 1600, h: 1200, alt: "עידן לוי משוחח עם הקהל בכיתה", event: "NEXT-Horizon / I‑NEXT" },
    { src: "images/talks/galil-audience.jpg", w: 1280, h: 853, alt: "משתתפים מקשיבים להרצאה", event: "GAIA Partners – מרכז החדשנות בגליל" }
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
    },
    {
      text: "היה לנו חשוב להביא לקהילה וליזמים שלנו ידע וכלים שהם באמת צריכים, ואני מרגישה שזה בדיוק מה שההרצאה נתנה. היא הייתה מאוד קונקרטית, הועברה בשפה פשוטה וברורה, ונתנה ערך, ידע ומידע שאפשר באמת להבין וליישם. פשוט נהדר.",
      name: "ברכה",
      org: "DAROM Innovation Center"
    },
    {
      text: "לכל מי שרוצה להכיר טוב יותר את עולם המשקיעים הפרטיים והפמילי אופיס – ההרצאה של עידן נותנת הזדמנות להבין את התחום מנקודת מבט של מישהו שמכיר אותו מבפנים.\n\nעידן משלב ניסיון בינלאומי עם הבנה של מה חשוב למשקיעים ונותן ליזמים כלים פרקטיים שיכולים לעזור להם בגישה למשקיעים ובהבנת השיקולים שלהם.\n\nהרצאה מעניינת שנותנת ערך אמיתי ליזמים. ממליצה בחום!",
      name: "Michal Shevach, PhD",
      role: "COO & Business Development",
      org: "I-NEXT Data | AI Center, Tel Aviv Sourasky Medical Center (Ichilov)"
    },
    {
      text: "אירחנו את עידן לוי במרכז חדשנות דרום להרצאה ליזמים על עולם הפמילי אופיס. ההרצאה הייתה מאירת עיניים, ועידן הצליח להנגיש את הנושא בצורה ברורה ומעשית. במיוחד אהבתי את ההסבר על מה משפחות מחפשות כשהן בוחנות הזדמנות, ועל ההבדל בשפה ובגישה מול פמילי אופיס לעומת קרנות VC ומשקיעים פרטיים, ומה כדאי ליזמים להכין לפני שהם פונים אליהן.",
      name: "אלישיב מינרבי",
      role: "סמנכ״ל",
      org: "מרכז חדשנות דרום"
    }
  ]
};

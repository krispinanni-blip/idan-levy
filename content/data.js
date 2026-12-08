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
    { id: "talks",          he: "הרצאות וסדנאות",     en: "Talks and Workshops" },
    { id: "field",          he: "תובנות מהשטח וניסיון בינלאומי", en: "Field Insights and International Experience" }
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
    {"type":"article","title":"איפה בעולם פמילי אופיסים משקיעים בהון סיכון?","excerpt":"מחקר PwC על עסקאות פמילי אופיס לשנת 2025 מציג הבדלים בין דירוג מספר העסקאות לדירוג השווי. כך כדאי לקרוא את שני הדירוגים יחד.","topics":["investments"],"url":"articles/where-family-offices-invest-venture-capital.html","order":5},
    {"type":"article","title":"למה אנחנו מתכוונים כשאנחנו מדברים על עושר?","excerpt":"המילה wealth קרובה למילה weal, שנקשרה לרווחה ולחיים טובים. הקשר הזה מחזיר אותנו לשאלה מה ההון אמור לאפשר למשפחה.","topics":["family-wealth"],"url":"articles/what-do-we-mean-by-wealth.html","order":6,"fo":4},
    {"type":"article","title":"השיחה על העברת האחריות במשפחה שכולם דוחים","excerpt":"אחת הסיבות ש״יורשים״ של HBO דיברה לכל כך הרבה אנשים היא שהדמויות ידעו לנהל משא ומתן על רכישה, אבל התקשו להגיד זו לזו מה הן באמת רוצות מהעסק המשפחתי.","topics":["family-wealth"],"url":"articles/the-handover-conversation.html","order":106},
    {"type":"article","title":"מה משפחה רוצה לשמר כשהיא מדברת על ההון שלה?","excerpt":"דרך פשוטה להבין פמילי אופיס היא לעצור לרגע כששומעים מילה מוכרת. כשמשפחה אומרת שהיא רוצה לשמר את ההון שלה, יכול להיות שהיא חושבת על שווי הנכסים, על המשכיות העסק או על החופש של בני הדור הבא לבחור את דרכם.","topics":["family-wealth"],"url":"articles/what-a-family-wants-to-preserve.html","order":107},
    {"type":"article","title":"איך מקור ההון משפיע על הדרך שבה פמילי אופיס פועל","excerpt":"אני אוהב להתחיל בשאלה איך המשפחה בנתה את ההון שלה. יזם שמכר חברה לאחרונה עשוי לחפש תפקיד פעיל בעסק חדש. משפחה שפועלת כבר שנים בנדל״ן יכולה להביא היכרות עמוקה עם שווקים מסוימים ולהעדיף להחזיק בשליטה. משפחה שמנהלת הון…","topics":["family-office"],"url":"articles/how-source-of-capital-shapes-a-family-office.html","order":108},
    {"type":"article","title":"לפני הפגישה, הכירו את האנשים שמאחורי הפמילי אופיס","excerpt":"כשאני מתכונן לפגישה עם פמילי אופיס, אני בודק איך המשפחה בנתה את העסק שלה, אילו השקעות שלה פורסמו ועל אילו נושאים היא בחרה לדבר בפומבי. המחקר הזה עוזר לי לשאול שאלות טובות יותר ולהבין את ההקשר שבו המשפחה פועלת.","topics":["entrepreneurs"],"url":"articles/know-the-people-behind-the-family-office.html","order":109},
    {"type":"article","title":"מה כדאי לכתוב בהודעה ראשונה לפמילי אופיס","excerpt":"מצגת יכולה להסביר הזדמנות אחרי שהקורא מבין למה היא הגיעה אליו. בהודעה הראשונה הייתי מקל עליו להבין את הסיבה. ספרו מה הוביל אתכם להקים את החברה, איזו בעיה היא פותרת ומה אתם יודעים על העניין של המשפחה באותה בעיה.","topics":["entrepreneurs"],"url":"articles/first-message-to-a-family-office.html","order":110},
    {"type":"article","title":"איך לבדוק הבטחה לגישה לפמילי אופיסים","excerpt":"לפני שמשלמים על כנס, על רשימת אנשי קשר או על היכרות עם משקיעים, כדאי לברר למה המארגן מתחייב בפועל. מקום על הבמה, רשימת ארגונים שנרשמו ופגישה מאושרת עם משקיע הם דברים שונים.","topics":["entrepreneurs"],"url":"articles/checking-a-promise-of-access.html","order":111},
    {"type":"article","title":"איך יועצים בונים קשר עם הדור הבא","excerpt":"נכסי משפחה יכולים לעבור מדור לדור. את הקשר עם היועצים צריך לבנות עם כל מי שעתיד לקבל החלטות.","topics":["family-wealth"],"url":"articles/how-advisors-build-a-relationship-with-the-next-generation.html","order":112},
    {"type":"article","title":"כשהדור הבא כבר בנה קריירה משלו","excerpt":"כשאומרים ״הדור הבא״, רבים חושבים על מישהו בתחילת הקריירה. במשפחה שבה המייסד ממשיך להוביל לאורך זמן, מי שמתכוננים להחליף אותו עשויים להגיע עם ניסיון ניהולי והשקעתי משמעותי משלהם.","topics":["family-wealth"],"url":"articles/when-the-next-generation-has-its-own-career.html","order":113},
    {"type":"article","title":"מקומן של נשים בהעברת ההון המשפחתי","excerpt":"המחקר על העברת הון בארצות הברית מפנה תשומת לב לשלב שלעתים נשכח. חלק מההון עובר קודם לבן או לבת הזוג שנותרו בחיים, ורק בהמשך לדור הבא. במחקר לשנת 2024 העריכה Cerulli Associates שסך ההעברות האלה עד 2048 יעמוד על כ־54…","topics":["family-wealth"],"url":"articles/women-in-family-wealth-transfer.html","order":114},
    {"type":"article","title":"מה ההבדל בין הון שנבנה להון שעבר בירושה?","excerpt":"דירוג יכול לתת הערכה של גודל ההון. הדרך שבה ההון נבנה יכולה לספר יותר על האופן שבו המשפחה עשויה לנהל אותו. ליזמים שמכרו עסק ולמשפחות שעדיין מחזיקות בחברה פעילה יכולות להיות שאלות שונות מאוד לגבי ריכוז ההון, אופן…","topics":["family-wealth"],"url":"articles/built-wealth-vs-inherited-wealth.html","order":115},
    {"type":"article","title":"מה דירוג המיליארדרים מתחת לגיל 30 מלמד על הון פרטי","excerpt":"ברשימת המיליארדרים העולמית של פורבס לשנת 2026 הופיעו 35 אנשים מתחת לגיל 30. ביניהם יורשים של עסקים ותיקים בתעשייה ובמוצרי צריכה, לצד יזמים שהונם נוצר מהקמת חברות בתחומים כמו בינה מלאכותית ושוקי חיזוי.","topics":["investments"],"url":"articles/billionaires-under-30.html","order":116},
    {"type":"article","title":"איך השקעה משותפת משנה את השיחה עם פמילי אופיס","excerpt":"היקף השקעה ממוצע יכול להטעות כשמשתמשים בו כיעד לגיוס. מספר שהתפרסם עשוי לתאר את כל העסקה, גם אם כמה משקיעים השתתפו בה. אפילו ממוצע של השקעות למשקיע בודד אומר מעט על מדיניות הפמילי אופיס שאתם פוגשים.","topics":["investments"],"url":"articles/how-co-investment-changes-the-conversation.html","order":117},
    {"type":"article","title":"מה יזמים יכולים ללמוד מסקר הפמילי אופיסים של ג׳יי.פי. מורגן","excerpt":"לדוח הפמילי אופיסים העולמי של J.P. Morgan Private Bank לשנת 2026 השיבו 333 סינגל פמילי אופיסים מ־30 מדינות. בתיק הממוצע שדווח, קצת יותר מ־30% הוקצו להשקעות פרטיות. זו תמונת מצב של המשרדים שהשיבו לסקר.","topics":["investments"],"url":"articles/lessons-from-the-jp-morgan-family-office-survey.html","order":118},
    {"type":"article","title":"מה הפער בין עניין בבינה מלאכותית ובקריפטו לבין החשיפה בפועל?","excerpt":"בסקר של J.P. Morgan Private Bank לשנת 2026, 65% מהמשרדים שמשרתים משפחה אחת אמרו שבכוונתם לתת עדיפות להשקעות בבינה מלאכותית עכשיו או בעתיד. קריפטו ונכסים דיגיטליים היו 0.4% מהתיק הממוצע, ו־89% מהמשיבים דיווחו שאין…","topics":["investments"],"url":"articles/ai-and-crypto-interest-vs-exposure.html","order":119},
    {"type":"article","title":"מה נתוני התיקים של פמילי אופיסים מראים על השווקים הפרטיים","excerpt":"בדוח הרבעוני של Addepar על פמילי אופיסים לרבעון הראשון של 2026, בתיק הממוצע שדווח היו 33.9% במניות, 15.8% בחברות פרטיות, 9.5% במזומן, 6.1% בקרנות גידור ו־2.4% בהון סיכון. הנתונים מתארים את התיקים ש־Addepar עקבה…","topics":["investments"],"url":"articles/what-portfolio-data-shows-about-private-markets.html","order":120},
    {"type":"article","title":"איך הון משפחתי פרטי מאמץ שיטות עבודה של משקיעים מוסדיים","excerpt":"פמילי אופיס פרטי יכול לקבל החלטות בצוות קטן ולהפעיל תהליך השקעה קפדני. מה שמאפיין עבודה ברמה מוסדית הוא האופן שבו מנהלים את ההון, מתעדים החלטות, בוחנים סיכונים ומחלקים אחריות.","topics":["investments"],"url":"articles/institutional-practices-in-private-family-capital.html","order":121},
    {"type":"article","title":"למה אבטחת סייבר היא עניין ניהולי בפמילי אופיס","excerpt":"פמילי אופיס עשוי להחזיק מידע פיננסי רגיש ובמקביל לעבוד עם רואי חשבון, עורכי דין, מנהלים אדמיניסטרטיביים וספקי טכנולוגיה חיצוניים. במבנה כזה, אבטחת סייבר תלויה בחלוקת אחריות ברורה בין כל הגורמים.","topics":["family-office"],"url":"articles/cybersecurity-as-a-management-issue.html","order":122},
    {"type":"article","title":"איך פמילי אופיס יכול לבחון חשיפה לתחום הביטחוני","excerpt":"הוצאות הביטחון בעולם והחלטות ההשקעה של משפחות פרטיות הן שאלות נפרדות. מכון SIPRI דיווח שההוצאה הצבאית העולמית הגיעה ל־2.887 טריליון דולר ב־2025. הנתון מודד הוצאה צבאית ואינו אומד את השתתפותם של פמילי אופיסים פרטיים.","topics":["investments"],"url":"articles/family-office-exposure-to-defense.html","order":123},
    {"type":"article","title":"מה אני מלמד יזמים על פמילי אופיסים","excerpt":"אחרי יותר מ־13 שנים של עבודה עם פמילי אופיסים ומשקיעים פרטיים ברחבי העולם, התחלתי להפוך את מה שלמדתי לסדנאות ליזמים. שאלה אחת חזרה שוב ושוב. איך יודעים אם פמילי אופיס בכלל מתאים לחברה שלכם?","topics":["talks"],"url":"articles/what-i-teach-entrepreneurs-about-family-offices.html","order":124},
    {"type":"article","title":"סדנת פמילי אופיס בלהב, אוניברסיטת תל אביב","excerpt":"העברתי סדנה ליזמים בתוכנית להב פיתוח מנהלים באוניברסיטת תל אביב. בחנו פמילי אופיסים כאחד ממקורות ההון האפשריים ושוחחנו על מה כדאי לשנות בגישה שמוכרת ליזמים שעובדים עם קרנות הון סיכון.","topics":["talks"],"url":"articles/family-office-workshop-lahav-tel-aviv-university.html","order":125},
    {"type":"article","title":"איך מתכוננים לפנייה לפמילי אופיס? מפגש עם יזמי GAIA Partners","excerpt":"GAIA Partners הזמינו אותי לדבר עם חברות בקהילת החדשנות שלהם על הדרך שבה פמילי אופיסים מקבלים החלטות השקעה. דיברנו על מה יזמים יכולים לברר לפני פגישה ראשונה, ואיך ההכנה הזו משנה את איכות השיחה.","topics":["talks"],"url":"articles/preparing-to-approach-a-family-office-gaia-partners.html","order":126},
    {"type":"article","title":"הכנס בטורונטו והשותפות עם Scotiabank","excerpt":"בתקופתי ב־DC Finance הודעתי ש־Scotiabank יהיה שותף לכנס הפמילי אופיס בטורונטו ב־2018, במלון Four Seasons. שותף לכנס יכול להביא מומחיות רלוונטית למפגש של משפחות ששוקלות החלטות על השקעה ובעלות. השותפות עובדת היטב…","topics":["field"],"url":"articles/toronto-conference-and-the-scotiabank-partnership.html","order":127},
    {"type":"article","title":"איך בנינו את סדר היום לכנס בטורונטו","excerpt":"בתוכנית שפורסמה לכנס הפמילי אופיס של DC Finance בטורונטו בנובמבר 2018 הופיעו אנשים שהביאו נקודות מבט שונות על הון פרטי. בין הדוברים שהוכרזו היו מייסד Four Seasons, איזדור שארפ, והכלכלן דייוויד רוזנברג.","topics":["field"],"url":"articles/building-the-agenda-for-the-toronto-conference.html","order":128},
    {"type":"article","title":"משקיעים מוסדיים ופמילי אופיסים בתל אביב","excerpt":"ב־2019 כתבתי על התוכנית של DC Finance לקיים בתל אביב, בשני ימים רצופים, אירוע למשקיעים מוסדיים ואירוע לפמילי אופיסים. זו הייתה דרך להכיר את השוק הישראלי דרך שני קהלים שפועלים לפי מדיניות השקעה ותהליכי אישור שונים.","topics":["field"],"url":"articles/institutional-investors-and-family-offices-in-tel-aviv.html","order":129},
    {"type":"article","title":"איך בנינו יום השקעות בטכנולוגיה למשפחות","excerpt":"בתקופתי ב־DC Finance הייתי שותף להכרזה על יום השקעות בניו יורק שהתמקד בקרנות טכנולוגיה וביזמים. הרעיון היה לאפשר למשפחות לשמוע באותו מפגש ממנהלי קרנות ומאנשים שבונים חברות.","topics":["field"],"url":"articles/building-a-technology-investment-day-for-families.html","order":130},
    {"type":"article","title":"מה למדתי על בדיקת נאותות מהשיחות הראשונות על קנאביס","excerpt":"ב־2019 כתבתי על הדיונים בהשקעות קנאביס בכנס של DC Finance בטורונטו. חלק מהמשקיעים הפרטיים התעניינו בענף המתפתח, והמושבים אפשרו להם להפנות שאלות ישירות לחברות ולמשתתפים אחרים.","topics":["investments"],"url":"articles/due-diligence-lessons-from-early-cannabis-discussions.html","order":131},
    {"type":"article","title":"מה יזמים יכולים ללמוד ממפגש משקיעים שמוקדש לענף אחד","excerpt":"באחד הפוסטים שכתבתי בהמשך לכנס בטורונטו עסקתי במה שמושב ממוקד יכול לתת ליזם שפועל בענף שעדיין חדש למשקיעים. שיחה כזו מאפשרת לו לשמוע איך משקיעים פוטנציאליים חושבים על הסיכון ואיפה עובר מבחינתם גבול העניין.","topics":["entrepreneurs"],"url":"articles/what-entrepreneurs-learn-from-a-single-sector-investor-session.html","order":132},
    {"type":"article","title":"מה משפחות רצו לדעת על בלוקצ׳יין ב־2018","excerpt":"ב־2018 כתבתי על התוכניות של DC Finance לקיים מפגשי בלוקצ׳יין בלונדון, בניו יורק ובדאלאס. המפגשים נועדו להפגיש משקיעים, חוקרים, חברות ויועצים מהתחום המשפטי והחשבונאי.","topics":["investments"],"url":"articles/what-families-wanted-to-know-about-blockchain-in-2018.html","order":133},
    {"type":"article","title":"איך ניגשתי לבניית כנס פמילי אופיס על נכסים דיגיטליים","excerpt":"ב־2019 כתבתי על התוכנית שלנו ב־DC Finance לקיים בניו יורק אירוע טכנולוגיה שהתמקד בבלוקצ׳יין ובנכסי קריפטו. לפני שעזרתי לגבש את הדיונים למשפחות שבחנו את התחום, הקדשתי זמן ללימוד הנושא ולהשתתפות בכנסים מקצועיים.","topics":["investments"],"url":"articles/building-a-family-office-conference-on-digital-assets.html","order":134},
    {"type":"article","title":"רשת פמילי אופיס בינלאומית מתחילה בקשרים מקומיים","excerpt":"בסוף 2019 פרסמתי את לוח האירועים שתכננה DC Finance ל־2020. התוכנית כללה כנסים ומפגשים פרטיים בצפון אמריקה, בלונדון ובתל אביב.","topics":["field"],"url":"articles/an-international-family-office-network-starts-with-local-ties.html","order":135},
    {"type":"article","title":"טראמל ס׳ קרואו והדרך להקמת EarthX","excerpt":"בתוכנית כנס הפמילי אופיס של DC Finance בדאלאס ב־2018 הופיע טראמל ס׳ קרואו, מייסד EarthX, במושב על התפתחות הארגון. הוא הביא זווית פילנתרופית לתוכנית שעסקה בעסקים משפחתיים ובהון.","topics":["field"],"url":"articles/trammell-s-crow-and-the-path-to-earthx.html","order":136},
    {"type":"article","title":"הון משפחתי, ניהול קרנות פילנתרופיות והכנס בדאלאס","excerpt":"בתוכנית שפורסמה לכנס של DC Finance בדאלאס ב־2018 הופיעו הרצאה של מורטון ה׳ מאיירסון על הון בין־דורי וניהול קרנות פילנתרופיות, ומושב נפרד עם מייסד EarthX, טראמל ס׳ קרואו.","topics":["family-wealth"],"url":"articles/family-wealth-philanthropic-funds-and-the-dallas-conference.html","order":137},
    {"type":"article","title":"למה הפגשנו משקיעים ומנהלי עסקים בכנס בניו יורק","excerpt":"בתוכנית כנס הפמילי אופיס של החוף המזרחי בניו יורק ב־2018 שולבו שיחות בין עמיתים, טכנולוגיה והשקעות אלטרנטיביות. כשכתבתי את הסקירה המקדימה מטעם DC Finance, עניין אותי להראות איך נקודות מבט שונות עוזרות למשפחות להבין…","topics":["field"],"url":"articles/why-we-brought-investors-and-business-owners-together-in-new-york.html","order":138},
    {"type":"article","title":"אילו שאלות עולות בכנס פמילי אופיס בתל אביב?","excerpt":"בתוכנית של כנס DC Finance בתל אביב, שעליה כתבתי ב־2022, השתתפו אנשים מעסקים משפחתיים, מבנקאות, מפילנתרופיה ומתחומים נוספים. היא המחישה כמה נושאים שונים יכולים להיכנס תחת העבודה של פמילי אופיס.","topics":["field"],"url":"articles/what-questions-arise-at-a-family-office-conference-in-tel-aviv.html","order":139},
    {"type":"article","title":"איך למקד את החיפוש אחר משקיעים פרטיים בישראל","excerpt":"כשכתבתי לקראת הכנס של DC Finance בתל אביב ב־2024, עניין אותי מגוון המשקיעים הפרטיים שאפשר היה להפגיש שם. מבחינת היזם, השאלה המועילה יותר היא איזו משפחה או איזה משקיע יזהו את ההזדמנות ויקבלו סיבה טובה להתעניין בה.","topics":["entrepreneurs"],"url":"articles/focusing-the-search-for-private-investors-in-israel.html","order":140},
    {"type":"article","title":"למה חיברנו בכנס בלונדון בין השקעות לסדר העדיפויות המשפחתי","excerpt":"בסקירה שכתבתי לקראת הכנס של DC Finance בלונדון ב־2022 תיארתי תוכנית שכללה טכנולוגיה, נדל״ן, השקעות אלטרנטיביות ופילנתרופיה. בפמילי אופיסים רבים אלה נושאים קשורים, כי אותם אנשים עשויים להיות אחראים לכמה מהם.","topics":["field"],"url":"articles/connecting-investments-to-family-priorities-in-london.html","order":141},
    {"type":"article","title":"כשמדיניות ההשקעה מתחילה ממטרה אישית","excerpt":"לקראת כנס של DC Finance בפלורידה ב־2022 הצגתי את אדם פריד ואת עבודתו ב־Friedom Partners. מה שהפך את הדוגמה לרלוונטית למשפחות היה הקשר בין המטרה של גוף ההשקעות לבין התוצאות שהיה חשוב למייסד לקדם.","topics":["family-wealth"],"url":"articles/when-investment-policy-starts-from-a-personal-goal.html","order":142},
    {"type":"article","title":"מה קורה כשמדברים יחד על מס, בעלות ופילנתרופיה","excerpt":"ב־2023 הצגתי את אן־מארי בושה לקראת כנס הפמילי אופיס של DC Finance במונטריאול. העבודה שלה במשפטים, במס ובפילנתרופיה המחישה למה משפחות יכולות להרוויח מכמה נקודות מבט מקצועיות על אותה החלטה.","topics":["family-wealth"],"url":"articles/when-tax-ownership-and-philanthropy-are-discussed-together.html","order":143},
    {"type":"article","title":"למה Family Office Circle נבנה סביב שיחה בין משפחות","excerpt":"בתקופתי ב־DC Finance הודעתי שליסה סילברסטיין תעמוד בראש Family Office Circle. הרעיון היה לתת למשפחות מקום לשיחות ישירות על סוגיות שהן פוגשות כבעלות עסקים, כמשקיעות וכמי שאחראיות על הון לטווח ארוך.","topics":["family-wealth"],"url":"articles/why-family-office-circle-is-built-around-a-conversation-between-families.html","order":144},
    {"type":"article","title":"מה ארוחת ערב מצומצמת יכולה לתת למשקיעים","excerpt":"אחד המפגשים המצומצמים שעליהם כתבתי בתקופתי ב־DC Finance היה ארוחת ערב פרטית עם המשקיע ואספן האמנות פיל ניומן. מפגש כזה נותן לקבוצה זמן להעמיק בנושא, לשמוע איך אדם הגיע לעמדה שלו ולהעלות שאלות שעלולות ללכת לאיבוד…","topics":["field"],"url":"articles/what-a-small-dinner-can-give-investors.html","order":145},
    {"type":"article","title":"איך בונים קהילה של פמילי אופיסים בכמה שווקים","excerpt":"בסוף 2024 הסתכלתי על העבודה של DC Finance בכמה שווקים ועל התוכניות לשנה שאחריה. לוח הפעילות כלל אירועים גדולים לצד שיחות פרטיות בקבוצות קטנות.","topics":["field"],"url":"articles/building-a-family-office-community-across-several-markets.html","order":146},
    {"type":"article","title":"מה משפחות משקיעות יכולות ללמוד מרשתות חדשנות","excerpt":"ב־2025 הצגתי את יסמין לוקץ׳ לקראת אירוע של DC Finance בתל אביב. העבודה שלה ב־Israel Collaboration Network הייתה רלוונטית לדיון כי היא ממחישה איך קשרים עוזרים ליזמים להתמצא בשוק שעוד לא מוכר להם.","topics":["field"],"url":"articles/what-investing-families-can-learn-from-innovation-networks.html","order":147},
    {"type":"article","title":"איך מכינים את הדור הבא להיות בעלים","excerpt":"כשהצגתי את מרגרט־ג׳ין מאניקס לקראת אירוע של DC Finance, הדגשתי את העבודה שלה בהכנת בני משפחה לתפקידם כבעלים. בתוכנית הוזכרו דוגמאות מעולמות הפילנתרופיה וההתפתחות המקצועית, וגם דרכים לעזור לבני הדור הצעיר להבין את…","topics":["family-wealth"],"url":"articles/preparing-the-next-generation-to-be-owners.html","order":148},
    {"type":"article","title":"על מה מדברים בכנס פמילי אופיס מעבר לתיק ההשקעות?","excerpt":"כשכתבתי לקראת הכנס של DC Finance בלונדון ב־2025, התוכנית כללה נושאים כמו טכנולוגיה, נדל״ן, תכנון עיזבון, פילנתרופיה ותפקיד הדור הבא. המגוון הזה משקף את העבודה שמשפחות מביאות איתן לשיחה עם פמילי אופיס.","topics":["field"],"url":"articles/what-is-discussed-at-a-family-office-conference-beyond-the-portfolio.html","order":149},
    {"type":"article","title":"מה בני הדור הבא מביאים לשיחה על פמילי אופיס","excerpt":"בתוכנית של DC Finance בשיקגו ב־2026, שעליה כתבתי לקראת האירוע, נכללו שיחות מתוכננות עם ג׳יי בראדלי הילטון, לורין ארבוס ולי גולוב. היה לי חשוב לשלב את קולות הדור הבא בתוכנית שעסקה גם בהשקעות, בטכנולוגיה ובפילנתרופיה.","topics":["family-wealth"],"url":"articles/what-the-next-generation-brings-to-the-family-office-conversation.html","order":150},
    {"type":"article","title":"מה בעלי עסקים ומשקיעים מתחומים שונים יכולים ללמוד זה מזה","excerpt":"כשסיכמתי את המחצית הראשונה של 2026 ב־DC Finance, בלט לי המגוון של מי שהשתתפו בתוכניות, מחוקרי טכנולוגיה ויזמים ועד למנהלים של עסקים משפחתיים ופילנתרופים.","topics":["entrepreneurs"],"url":"articles/what-business-owners-and-investors-from-different-fields-can-learn-from-each-other.html","order":151},
    {"type":"article","title":"מה משפחות יכולות לשתף עם משפחות אחרות","excerpt":"הייתה לי הזדמנות לארח מפגש של Family Office Circle בתקופתי ב־DC Finance. מה שבלט לי היה הנכונות של המשתתפים לדבר על אתגרים שלא תמיד מגיעים לבמה באירוע פומבי.","topics":["family-wealth"],"url":"articles/what-families-can-share-with-other-families.html","order":152},
    {"type":"article","title":"איך סדרי העדיפויות של פמילי אופיסים משתנים בין שווקים","excerpt":"ב־2026 השתתפתי בהצגת התוכניות של DC Finance בהונג קונג ובסינגפור. שני המפגשים נתנו הזדמנות לשמוע ממשפחות ומשקיעים שפועלים בשווקים שונים ולהשוות מה משפיע על ההחלטות שלהם.","topics":["field"],"url":"articles/how-family-office-priorities-differ-between-markets.html","order":153},
    {"type":"article","title":"לתת לדור הבא מקום בשיחה","excerpt":"בתקופתי ב־DC Finance כתבתי על שיתוף פעולה מתוכנן עם Logic Circle של Logictry, שנועד להביא לתוכנית יותר קולות מהדור הבא. היוזמה באוסטין נועדה להפגיש משפחות, יזמים ומשקיעים לשיחה על מנהיגות ומעורבות.","topics":["family-wealth"],"url":"articles/giving-the-next-generation-a-place-in-the-conversation.html","order":154},
    {"type":"article","title":"מגמות השקעה עולמיות מנקודת המבט של הונג קונג","excerpt":"בתוכנית של DC Finance בהונג קונג ב־2026, שעליה כתבתי לקראת האירוע, נכללו נקודות מבט על עסקים משפחתיים, פיזור השקעות ותחומים כמו אנרגיה ותשתיות לבינה מלאכותית.","topics":["investments"],"url":"articles/global-investment-trends-from-hong-kong.html","order":155},
    {"type":"article","title":"מה שאלנו בסינגפור על היכולת של תיק השקעות לעמוד בלחץ","excerpt":"כשכתבתי לקראת האירוע של DC Finance בסינגפור ב־2026, הדיונים המתוכננים עסקו בין היתר בעמידות תיקי השקעות, בנזילות בשווקים פרטיים ובהשקעות בשווקים שונים באסיה. התוכנית כללה גם נקודות מבט של מי שאחראים לעסקים משפחתיים…","topics":["investments"],"url":"articles/what-we-asked-in-singapore-about-portfolio-resilience.html","order":156},
    {"type":"article","title":"מה יזם מקומי מאוסטין יכול להביא לשיחת פמילי אופיס","excerpt":"בהודעה לקראת התוכנית של DC Finance באוסטין ב־2026 הצגתי את דן גרהאם מ־Notley ואת הניסיון שלו בחיבור בין יזמות, השקעות ופעילות קהילתית.","topics":["entrepreneurs"],"url":"articles/what-a-local-entrepreneur-from-austin-brings-to-a-family-office-conversation.html","order":157}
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

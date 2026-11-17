/*
  כל התוכן המתעדכן של האתר נמצא בקובץ הזה.
  כדי להוסיף מאמר, אירוע, הרצאה, תמונה או משוב, מוסיפים פריט לרשימה המתאימה.
  אין צורך לגעת בעיצוב. הוראות מפורטות: README.md
  רשימה ריקה = המדור מוסתר מהתפריט ומדף הבית.
*/
window.SITE_DATA = {

  contact: {
    email: "idanlevy.ten@gmail.com",
    phone: "054-4947627",
    whatsapp: "https://wa.me/972544947627",
    linkedin: "https://www.linkedin.com/in/idan-levy-80a87395/",
    // קישור לטופס מבדק המוכנות. כל עוד ריק, הכפתורים פותחים מייל לעידן.
    readinessForm: ""
  },

  /*
    מאמרים, ראיונות ופרקי פודקאסט.
    type: "article" | "interview" | "podcast"
    date בפורמט YYYY-MM-DD. image ו-audio הם אופציונליים.
    url: הנתיב לעמוד המאמר, למשל "articles/what-is-a-family-office.html".
    לפודקאסט אפשר להוסיף listenUrl (Spotify / YouTube) במקום עמוד.
    דוגמה:
    {
      type: "article",
      title: "מהו פמילי אופיס?",
      excerpt: "תקציר של שתיים-שלוש שורות.",
      category: "Family Offices",
      date: "2026-12-01",
      image: "images/articles/what-is-a-family-office.jpg",
      url: "articles/what-is-a-family-office.html"
    }
  */
  articles: [],

  /*
    אירועים בתחום שעידן בוחר להציג. רק אירועים מאומתים.
    date בפורמט YYYY-MM-DD. אירוע שתאריכו עבר יורד מהרשימה אוטומטית.
    online: true לאירוע מקוון (אז אין צורך ב-location).
    דוגמה:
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
    הרצאות וסדנאות שכבר התקיימו. מוצגות מהחדשה לישנה לפי sortDate.
    שדות חובה: title, host, dateLabel, sortDate, format.
    שדות אופציונליים (מוסתרים כשהם ריקים):
      hostNote   שורת רקע על הגוף המארח
      description תיאור קצר
      logo       נתיב ללוגו מאושר, למשל "images/logos/gaia.png"
      image      תמונה ראשית מהאירוע
      gallery    רשימת תמונות נוספות
      photoCredit קרדיט צילום
      link, linkLabel  קישור רשמי לאירוע או להקלטה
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
  ]
};

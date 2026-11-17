# אתר עידן לוי – איך מוסיפים תוכן

האתר בנוי מעמודים קבועים, וכל התוכן המתעדכן נמצא בקובץ אחד: `content/data.js`.
מוסיפים פריט לרשימה המתאימה, שומרים ומעלים ל-GitHub. העיצוב מתעדכן לבד.

## עמודים

| עמוד | קובץ |
|---|---|
| בית | `index.html` |
| עולם הפמילי אופיס | `family-office.html` |
| מאמרים ותובנות | `insights.html` (מוסתר בתפריט עד שיש מאמר) |
| אירועים בתחום | `events.html` (מוסתר בתפריט עד שיש אירוע קרוב) |
| הרצאות וסדנאות | `speaking.html` |
| ליווי לחברות | `readiness.html` |
| אודות | `about.html` |
| יצירת קשר | `contact.html` |
| נגישות / פרטיות | `accessibility.html`, `privacy.html` |

התפריט והכותרת התחתונה נבנים אוטומטית מתוך `assets/site.js` (הרשימה `NAV`).

## הוספת הרצאה שהתקיימה
ב-`content/data.js`, ברשימה `talks`, מוסיפים פריט. חובה: `title`, `host`, `format`, `dateLabel`, `sortDate`.
אופציונלי: `hostNote`, `description`, `logo`, `image`, `gallery`, `photoCredit`, `link`, `linkLabel`, `quote`.
תמונות ולוגואים שמים בתיקייה `images/` (למשל `images/logos/gaia.png`).
ציטוט מוסיפים רק עם אישור לפרסום.

## הוספת אירוע בתחום
ברשימה `events`: `title`, `date` (YYYY-MM-DD), `location` או `online: true`, `organizer`, `url`.
אירוע שתאריכו עבר יורד אוטומטית. כשיש אירוע קרוב, "אירועים בתחום" מופיע בתפריט ובדף הבית.

## הוספת מאמר, ראיון או פרק פודקאסט
1. מעתיקים את `articles/_template.html` לקובץ חדש עם שם באנגלית, למשל `articles/what-is-a-family-office.html`, וממלאים כותרת, תיאור ותוכן.
2. מוסיפים פריט לרשימה `articles` ב-`content/data.js` עם `url` לקובץ החדש.
3. לפרק פודקאסט: `type: "podcast"` ו-`listenUrl` (Spotify / YouTube) או `audio` לקובץ שמע.

כשיש מאמר אחד לפחות, "מאמרים ותובנות" מופיע בתפריט, ושלושת האחרונים מופיעים בדף הבית.

## טופס מבדק המוכנות
ב-`content/data.js` ממלאים `readinessForm` בקישור לטופס. כל כפתורי המבדק באתר יעברו אליו.

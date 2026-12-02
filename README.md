# אתר תיק עבודות – אביטל דה-בכר

אתר סטטי (HTML/CSS/JS בלי build) – עולה ל־Vercel / Netlify / GitHub Pages כמו שהוא.

## איפה עורכים מה
| מה | קובץ |
|---|---|
| **כל הטקסטים, הקישורים, הסרטונים והעבודות** | `config.js` |
| כותרת לגוגל, תיאור, תמונת שיתוף (Open Graph) | `index.html` (ראש הקובץ) – לעדכן את `https://example.com` לכתובת האמיתית |
| צבעים, פונטים, עיצוב | `styles.css` (משתנים בראש הקובץ) |
| מדיה | תיקיית `assets/` |

## החלפת placeholders
- **סרטונים בעבודות / בטלפון שבהירו:** בכל פריט ב־`config.js` מלאי `video` (mp4 קצר, ‎720×1280, בלי סאונד, עדיף מתחת ל־3MB) ו־`poster` (תמונת 9:16).
- **אתרים:** `screenshot` (צילום מסך ארוך) + `link`.
- **תמונה שלך:** `about.photo`.
- **לוגואים של מותגים/כלים:** שדה `logo` (PNG/SVG שקוף). אם ריק – מוצג שם.
- **פרטי קשר:** `contact` – וואטסאפ, אינסטגרם, טיקטוק, לינקדאין, מייל.
- **טופס:** בלי הגדרה הוא פותח מייל מוכן. לשליחה אמיתית – פתחי טופס חינמי ב־formspree.io והדביקי את הכתובת ב־`contact.formEndpoint`.

## הסרטונים הכי נצפים בטיקטוק
- מוגדרים ב־`config.js` תחת `tiktok.items`: ‏`id` (המספר שבסוף הקישור לסרטון), `views`, `caption`, `cover` (תמונת שער ב־`assets/tiktok/`).
- לחיצה על כרטיס טוענת את הנגן הרשמי של טיקטוק, כך שהסרטון והצפיות נספרים אצלך בחשבון.
- כשסרטון חדש מתפוצץ – מחליפים את ה־id, מספר הצפיות ותמונת השער.

## "למה אני" – סצנות מונפשות
- ארבע סצנות של נוגה, שנוצרו ב־Higgsfield ‏(Nano Banana 2 לתמונה, Seedance 2.0 Mini ללופ של 5 שניות).
- הקבצים ב־`assets/why/` (‏`why-N.jpg` + `why-N.mp4`). כל לופ מתנגן רק כשהקלף על המסך.

## הבועה המדברת – אביטל מציגה את עצמה
- דמות תלת־ממד בהשראת הפנים שלך (Higgsfield): `assets/host/me-poster.jpg` + סרטון מושתק `host-me.mp4` שמתנגן בלולאה.
- הקול: `assets/host/me-voice-1/2/3.m4a`, נוצרו בקול "כרמית" של macOS (חינם, בלי Higgsfield).
- כדי להחליף לקול שלך: הקליטי 3 קטעים קצרים לפי הכתוביות שב־`config.js` (תחת `host.chapters`, השדה `transcript`), שימי ב־`assets/host/` ועדכני את השדה `audio`.
- לייצר מחדש בכרמית אחרי שינוי טקסט: `say -v Carmit -r 182 -o voice.aiff "הטקסט"` ואז `afconvert -f m4af -d aac voice.aiff me-voice-1.m4a`.
- לכבות את הבועה: `host.enabled: false`.

## קורות חיים
- `cv.html` – עמוד קורות חיים בעיצוב האתר, בגודל עמוד A4. כפתור "הורדה כ־PDF" פותח הדפסה → "שמירה כ־PDF".
- את הטקסט עורכים ישירות בקובץ `cv.html`.

## תצוגה מקומית
```bash
python3 -m http.server 5173
```
ואז לפתוח http://localhost:5173

## קובץ ה־PDF של קורות החיים
- הכפתור "הורדה כ־PDF" מוריד את `assets/cv/Avital-De-Bachar-CV.pdf`.
- אחרי שינוי ב־`cv.html` צריך לייצר אותו מחדש (Chrome מותקן במחשב):
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf=assets/cv/Avital-De-Bachar-CV.pdf http://localhost:5173/cv.html`

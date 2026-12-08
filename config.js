/* =====================================================================
   CONFIG — כל התוכן של האתר במקום אחד.
   ---------------------------------------------------------------------
   • כל טקסט כתוב כ־{ he: "...", en: "..." }. אם אין צורך באנגלית —
     אפשר לכתוב פשוט מחרוזת אחת, והיא תוצג בשתי השפות.
   • מדיה: שימי קבצים בתיקייה assets/ ועדכני את הנתיבים.
     - video: קובץ mp4 קצר (מומלץ ‎< 3MB, ‎720×1280, בלי סאונד)
     - poster: תמונת תצוגה ‎9:16 (jpg/webp)
     אם אין poster — יוצג רקע צבעוני כ־placeholder.
   • קישורים: עדכני את כל ה־URLs בחלק contact.
   ===================================================================== */

window.SITE_CONFIG = {
  defaultLang: "he", // "he" | "en"
  showLangToggle: true,

  brand: {
    name: { he: "אביטל דה‑בכר", en: "Avital De‑Bachar" }, // מקף "לא שביר" כדי שהשם לא יישבר באמצע
    shortName: { he: "אביטל", en: "Avital" },
    location: { he: "ירושלים, ישראל", en: "Jerusalem, Israel" },
  },

  nav: [
    { id: "about", label: { he: "עליי", en: "About" } },
    { id: "why", label: { he: "למה אני", en: "Why me" } },
    { id: "services", label: { he: "מה אני עושה", en: "Services" } },
    { id: "work", label: { he: "עבודות", en: "Work" } },
    { id: "campaigns", label: { he: "קמפיינים", en: "Campaigns" } },
    { id: "tiktok", label: { he: "טיקטוק", en: "TikTok" } },
    { id: "contact", label: { he: "צור קשר", en: "Contact" } },
    { href: "cv.html", label: { he: "קורות חיים", en: "CV" }, highlight: true }, // עמוד נפרד
  ],

  /* ---------------- HERO ---------------- */
  hero: {
    eyebrow: { he: "היי, אני", en: "Hi, I'm" },
    cvLabel: { he: "לקורות החיים שלי", en: "My CV" }, // הכפתור בראש העמוד שמוביל ל־cv.html
    tagline: {
      he: "יוצרת תוכן ועורכת וידאו | סושיאל וטרנדים | קופירייטינג וקריאייטיב",
      en: "Content Creator & Video Editor | Social & Trends | Copywriting & Creative",
    },
    line: {
      he: "מחברת בין יצירתיות לטכנולוגיה – קריאייטיב עם מוח של מתכנתת",
      en: "Bridging creativity and technology – a creative with a programmer's brain",
    },
    ctaPrimary: { label: { he: "לצפייה בעבודות", en: "See my work" }, href: "#work" },
    ctaSecondary: { label: { he: "בואו נדבר", en: "Let's talk" }, href: "#contact" },
    // הסרטונים שמתחלפים בטלפון שבהירו (9:16). אפשר poster בלבד, video בלבד או שניהם.
    // הסרטונים/תמונות שמתחלפים בטלפון שבהירו. fit: "contain" = תמונה רחבה, מוצגת במלואה מעל רקע מטושטש
    phoneReel: [
      { poster: "assets/tiktok/tt-1b.jpg", caption: { he: "🍠 אין על בטטה · 13.3K צפיות", en: "🍠 Sweet potato · 13.3K views" } },
      { poster: "assets/projects/greenlight.jpg", fit: "contain", caption: { he: "✅ Greenlight – מערכת אישורים", en: "✅ Greenlight – approvals app" } },
      { poster: "assets/tiktok/hybrid-1b.jpg", caption: { he: "🍇 UGC ל־Hybrid Israel", en: "🍇 UGC for Hybrid Israel" } },
      { poster: "assets/why/me-why-1.jpg", caption: { he: "🎨 קריאייטיב + טכני", en: "🎨 Creative + technical" } },
      { poster: "assets/projects/nook.jpg", fit: "contain", caption: { he: "☕ Nook Café – אתר ומשובים", en: "☕ Nook Café – site & feedback" } },
      { poster: "assets/tiktok/tt-2.jpg", caption: { he: "💖 תעשו טובה לעצמכם · 2.3K", en: "💖 Do yourself a favor · 2.3K" } },
      { poster: "assets/projects/creative-portfolio.jpg", fit: "contain", caption: { he: "✨ האתר הזה", en: "✨ This website" } },
      { poster: "assets/projects/clinic.jpg", fit: "contain", caption: { he: "🐾 אפליקציה למרפאה וטרינרית", en: "🐾 Vet clinic app" } },
      { poster: "assets/tiktok/tt-3.jpg", caption: { he: "📌 חשוב · 2.1K צפיות", en: "📌 Important · 2.1K views" } },
      { poster: "assets/projects/launchpad.jpg", fit: "contain", caption: { he: "🚀 Launchpad – אונבורדינג", en: "🚀 Launchpad – onboarding" } },
    ],
  },

  /* ---------------- TIKTOK — הסרטונים הכי נצפים ----------------
     מוצג מיד אחרי ההירו. לחיצה על כרטיס מנגנת את הסרטון בנגן הרשמי של טיקטוק.
     להחלפה: id = המספר שבסוף הקישור לסרטון, cover = תמונת שער ב־assets/tiktok, views = מספר הצפיות. */
  tiktok: {
    kicker: { he: "מהטיקטוק שלי", en: "From my TikTok" },
    title: { he: "הסרטונים הכי נצפים שלי", en: "My most-viewed videos" },
    subtitle: { he: "תוכן אמיתי, קהל אמיתי — לחצו על סרטון כדי לצפות", en: "Real content, real audience — tap a video to watch" },
    handle: "@avitalde",
    profile: "https://www.tiktok.com/@avitalde",
    cta: { he: "לכל הסרטונים בטיקטוק", en: "See all on TikTok" },
    stats: [
      { value: "13.3K", label: { he: "צפיות בסרטון המוביל", en: "views on top video" } },
      { value: "2.6K", label: { he: "לייקים", en: "likes" } },
    ],
    items: [
      { id: "7668593855385701652", views: "13.3K", cover: "assets/tiktok/tt-1b.jpg", caption: { he: "אין על בטטה 🍠", en: "Nothing beats sweet potato 🍠" } },
      { id: "7682486979249966357", views: "2.3K", cover: "assets/tiktok/tt-2.jpg", caption: { he: "תעשו טובה לעצמכם 💖", en: "Do yourself a favor 💖" } },
      { id: "7662427694356876565", views: "2.1K", cover: "assets/tiktok/tt-3.jpg", caption: { he: "חשוב 📌", en: "Important 📌" } },
      { id: "7651703594797845780", views: "2K", cover: "assets/tiktok/tt-4b.jpg", caption: { he: "אימון כוח 💪🏻", en: "Strength training 💪🏻" } },
    ],
  },

  /* ---------------- ABOUT ---------------- */
  about: {
    title: { he: "עליי", en: "About me" },
    photo: "assets/host/me-smile.jpg", // הדמות התלת־ממדית שלך (אפשר להחליף לתמונה אמיתית, יחס 4:5)
    paragraphs: [
      {
        he: "אני יוצרת תוכן וקריאייטיב עם **תואר B.Sc. במדעי המחשב** ועם **קורס עיצוב גרפי בסטודיו B6** — מה שאומר שאני לא רק יודעת מה נראה טוב, אלא גם מבינה מה קורה מאחורי הקלעים: אלגוריתמים, פלטפורמות וקוד. לכל זה אני משלבת **כלי AI (Claude, ChatGPT, Higgsfield)** — כדי להפוך רעיון לתוצר מוגמר מהר יותר וברמה גבוהה ומדויקת יותר.",
        en: "I'm a content creator and creative with a **B.Sc. in Computer Science** and a **graphic design course at Studio B6** — so I don't just know what looks good, I understand what happens behind the scenes: algorithms, platforms and code. On top of that I bring in **AI tools (Claude, ChatGPT, Higgsfield)** to turn an idea into a finished piece faster, at a higher and more precise level.",
      },
      {
        he: "בעברי **קצינת חינוך בצה״ל**: **פיתחתי אסטרטגיות לקידום ההכנה לצה״ל בבתי הספר, וקידמתי אותן בפגישות עם ראשי ערים ומחלקות בעיריות** בערי אזור המרכז. שם למדתי להוביל אנשים, להציג רעיון מול מקבלי החלטות, להפוך צורך לתוכנית ברורה ולנהל תהליך מהרעיון ועד הביצוע.",
        en: "As a former **IDF Education Officer** I developed **strategies to promote pre-army preparation in schools** and advanced them in meetings with **mayors and municipal departments** across central Israel. There I learned to lead people, pitch ideas to decision-makers, turn a need into a clear plan and drive a process from idea to execution.",
      },
      {
        he: "את האהבה שלי לכושר הפכתי לכלי שיווקי: התוכן שאני מצלמת בחדר הכושר מדבר לקהל אמיתי — ומשם הגיעו גם **שיתופי הפעולה עם מותגים** כמו **Hybrid Israel**, שבהם הכושר הפך לבמה לפרסום ולבניית מותג.",
        en: "I turned my love of fitness into a marketing tool: the content I film at the gym speaks to a real audience — which led to brand collaborations like Hybrid Israel, where fitness became a stage for advertising and brand building.",
      },
      {
        he: "**התנסיתי בהרבה עולמות** — חינוך והדרכה, פיתוח ובדיקות תוכנה, יצירת תוכן ועיצוב גרפי — ובכולם החוט המקשר היה זהה: **יצירתיות שפוגשת טכנולוגיה**, ואיך שתיהן משתלבות בחיים שלנו, שהפכו לטכנולוגיים מתמיד. זה בדיוק המקום שבו אני רוצה להיות, ואני מגיעה אליו עם **המון תשוקה ומוטיבציה**.",
        en: "I've worked across many worlds — education and training, software development and QA, content creation and graphic design — and the common thread was always the same: creativity meeting technology, and how both shape our increasingly tech-driven lives. That's exactly where I want to be, and I bring a lot of passion and drive to it.",
      },
    ],
    highlights: [], // התגיות מתחת לטקסט הוסרו
    // תמונות קטנות בסגנון פולרואיד מתחת לפסקה על התואר (מוצגות אחרי הפסקה הראשונה)
    photos: [
      { src: "assets/photos/graduation.jpg", alt: { he: "אביטל על הבמה בטקס הענקת התארים 2025 עם תעודת B.Sc.", en: "Avital on stage at the 2025 graduation with her B.Sc. diploma" }, caption: { he: "טקס הענקת תארים 2025 🎓", en: "Graduation 2025 🎓" } },
      { src: "assets/photos/photo3.jpg", alt: { he: "אביטל בגלימה ובכובע עם תעודת מדעי המחשב", en: "Avital in cap and gown with her CS diploma" }, caption: { he: "B.Sc. מדעי המחשב ✨", en: "B.Sc. Computer Science ✨" } },
      { src: "assets/photos/desk.jpg", alt: { he: "אביטל מחייכת ליד הלפטופ", en: "Avital smiling next to her laptop" }, caption: { he: "מהתואר – לקוד 💻", en: "From degree to code 💻" } },
    ],
  },

  /* ---------------- SERVICES ---------------- */
  services: {
    title: { he: "מה אני עושה", en: "What I do" },
    items: [
      {
        icon: "💡",
        tint: "blush",
        title: { he: "תוכן וסושיאל", en: "Content & Social" },
        text: {
          he: "קונספטים, הוקים, תסריטים ולוחות תוכן — אסטרטגיה שמתורגמת ל**תוכן אורגני ושיווקי** שאנשים באמת עוצרים בשבילו.",
          en: "Concepts, hooks, scripts and content calendars — strategy translated into **organic and marketing content** people actually stop for.",
        },
        tags: { he: ["קונספטים", "הוקים", "תסריטים", "לוח תוכן"], en: ["Concepts", "Hooks", "Scripts", "Calendars"] },
        examples: [
          { text: { he: "״אין על בטטה 🍠״ – 13.3K צפיות", en: "“Nothing beats sweet potato” – 13.3K views" }, url: "https://www.tiktok.com/@avitalde/video/7668593855385701652" },
          { text: { he: "סרטוני UGC ל־Hybrid Israel – שימשו בפרסומות ממומנות", en: "UGC for Hybrid Israel – used in paid ads" }, url: "#campaigns" },
          { text: { he: "״תעשו טובה לעצמכם 💖״ – 2.3K", en: "“Do yourself a favor” – 2.3K" }, url: "https://www.tiktok.com/@avitalde/video/7682486979249966357" },
          { text: { he: "תוכן כושר ולייפסטייל בטיקטוק", en: "Fitness & lifestyle on TikTok" }, url: "https://www.tiktok.com/@avitalde" },
        ],
      },
      {
        icon: "🎬",
        tint: "lavender",
        title: { he: "עריכת וידאו", en: "Video Editing" },
        text: {
          he: "רילס, טיקטוק ושורטס — קצב, כתוביות, סאונד ומעברים שמחזיקים את הצופה עד השנייה האחרונה.",
          en: "Reels, TikTok and Shorts — pacing, captions, sound and transitions that hold viewers to the last second.",
        },
        tags: { he: ["Reels", "TikTok", "Shorts"], en: ["Reels", "TikTok", "Shorts"] },
        examples: [
          { text: { he: "״חשוב 📌״ – 2.1K צפיות", en: "“Important” – 2.1K views" }, url: "https://www.tiktok.com/@avitalde/video/7662427694356876565" },
          { text: { he: "״אימון כוח 💪🏻״ – 2K צפיות", en: "“Strength training” – 2K views" }, url: "https://www.tiktok.com/@avitalde/video/7651703594797845780" },
          { text: { he: "״ועוד בטעם ענבים 🍇״ – Hybrid", en: "“Grape flavor” – Hybrid" }, url: "https://www.tiktok.com/@avitalde/video/7695329743255719189" },
          { text: { he: "סרטוני הדמות באתר הזה (AI)", en: "This site's AI character videos" }, url: "#why" },
        ],
      },
      {
        icon: "✨",
        tint: "sage",
        title: { he: "בניית אתרים עם AI", en: "AI-built Websites" },
        text: {
          he: "עם תואר במדעי המחשב ו**רקע בעיצוב גרפי (סטודיו B6)** אני בונה אתרים לעומק — מבינה את הקוד ואת מה שקורה מאחורי הקלעים, ויודעת לתחזק ולשדרג אותם לאורך זמן. במקביל אני מנחה ומפעילה את כלי ה־AI המתקדמים, כמו Claude ו־Higgsfield, כדי להגיע מהבריף לאתר חי, מעוצב ומהיר — בזמן שיא.",
          en: "With a B.Sc. in Computer Science and a graphic design background (Studio B6) I build websites in depth — I understand the code and what happens under the hood, and I can maintain and upgrade them over time. I also direct today's leading AI tools, like Claude and Higgsfield, to go from brief to a fast, beautiful live site in record time.",
        },
        tags: { he: ["B.Sc. מדעי המחשב", "עיצוב גרפי · Studio B6", "בנייה ותחזוקה לעומק", "Claude", "Higgsfield", "דפי נחיתה"], en: ["B.Sc. Computer Science", "Graphic design · Studio B6", "In-depth build & maintenance", "Claude", "Higgsfield", "Landing pages"] },
        examples: [
          { text: { he: "האתר הזה", en: "This site" }, url: "#top" },
          { text: { he: "פורטפוליו הייטק", en: "Tech portfolio" }, url: "https://avital-debachar.vercel.app/" },
          { text: { he: "Greenlight – אישורים ורכש", en: "Greenlight – approvals" }, url: "https://github.com/avitalde13/greenlight" },
          { text: { he: "Nook Café – בית קפה", en: "Nook Café" }, url: "https://nook-cafe.onrender.com/" },
          { text: { he: "Launchpad – אונבורדינג", en: "Launchpad – onboarding" }, url: "#projects-wrap" },
          { text: { he: "Homly – נדל״ן", en: "Homly – real estate" }, url: "#projects-wrap" },
          { text: { he: "מרפאה וטרינרית", en: "Vet clinic app" }, url: "#projects-wrap" },
          { text: { he: "TwoShop – אנדרואיד", en: "TwoShop – Android" }, url: "https://github.com/avitalde13/2Shop" },
        ],
      },
    ],
  },

  /* ---------------- WORK ---------------- */
  work: {
    showVideoGrid: false, // true = להחזיר את טאבי הסינון ואת כרטיסי הווידאו
    title: { he: "עבודות נבחרות", en: "Selected work" },
    filters: [
      { id: "all", label: { he: "הכל", en: "All" } },
      { id: "video", label: { he: "וידאו", en: "Video" } },
      { id: "campaign", label: { he: "קמפיינים", en: "Campaigns" } },
      { id: "site", label: { he: "אתרים ופרויקטים", en: "Sites & projects" } },
    ],
    // type: "video" (כרטיס 9:16) או "site" (כרטיס אתר עם צילום מסך)
    // tags: לאילו טאבים הכרטיס שייך (video / campaign / site)
    items: [
      { type: "video", tags: ["video", "campaign"], title: { he: "קמפיין תוספי תזונה", en: "Supplements campaign" }, client: "FitBrand", views: "48K", poster: "", video: "", link: "", hue: 340 },
      { type: "video", tags: ["video"], title: { he: "ריל טרנד — הוק ב־1 שנייה", en: "Trend reel — 1-sec hook" }, client: "Personal", views: "27K", poster: "", video: "", link: "", hue: 275 },
      { type: "video", tags: ["video", "campaign"], title: { he: "UGC — מוצר טיפוח", en: "UGC — skincare product" }, client: "GlowCo", views: "15K", poster: "", video: "", link: "", hue: 15 },
      { type: "video", tags: ["video"], title: { he: "מאחורי הקלעים של צילום", en: "Shoot BTS" }, client: "Personal", views: "9.8K", poster: "", video: "", link: "", hue: 200 },
      { type: "video", tags: ["video", "campaign"], title: { he: "Unboxing — שיתוף פעולה", en: "Unboxing — collab" }, client: "BrandBox", views: "21K", poster: "", video: "", link: "", hue: 310 },
      { type: "video", tags: ["video"], title: { he: "טיפ ב־15 שניות", en: "15-second tip" }, client: "Personal", views: "12K", poster: "", video: "", link: "", hue: 255 },
    ],
  },

  /* ---------------- PROJECTS — אתרים ופרויקטים (מוצגים בעבודות, בטאב "אתרים ופרויקטים") ----------------
     screenshot = תמונת תצוגה (אם ריק – נוצרת קובייה מעוצבת עם icon ו־hue); art: true = איור (בלי מסגרת דפדפן)
     links = כפתורים בכרטיס: [{ label, url }] */
  projects: [
    { title: { he: "האתר הזה – פורטפוליו קריאייטיב", en: "This site – creative portfolio" }, year: "2026", screenshot: "assets/projects/creative-portfolio.jpg",
      desc: { he: "אתר RTL בעברית עם דמות AI מדברת, סרטוני טיקטוק מוטמעים, סצנות Higgsfield וקורות חיים שמורידים כ־PDF.", en: "Hebrew RTL site with a talking AI host, embedded TikToks, Higgsfield scenes and a downloadable CV." },
      stack: ["HTML", "CSS", "JS", "Higgsfield", "Claude"], links: [{ label: { he: "לאתר", en: "Live" }, url: "https://avital-creative.vercel.app/" }, { label: "GitHub", url: "https://github.com/avitalde13/avital-creative" }] },
    { title: { he: "פורטפוליו הייטק", en: "Tech portfolio" }, year: "2026", screenshot: "assets/projects/tech-portfolio.jpg",
      desc: { he: "אתר אישי כ־Forward Deployed Engineer: פרויקטים, ניסיון ומנחה AI בסרטון פתיחה.", en: "Personal site as a Forward Deployed Engineer: projects, experience and an AI host intro video." },
      stack: ["HTML", "CSS", "Vercel"], links: [{ label: { he: "לאתר", en: "Live" }, url: "https://avital-debachar.vercel.app/" }, { label: "GitHub", url: "https://github.com/avitalde13/portfolio" }] },
    { title: { he: "Greenlight – אישורים ורכש לארגונים", en: "Greenlight – approvals & purchasing" }, year: "2026", screenshot: "assets/projects/greenlight.jpg", art: true,
      desc: { he: "בקשות רכש, הוצאות וחופשות בשרשרת אישורים של עד 5 שלבים, מנוע סיכונים מבוסס Claude, תקציבים והתראות.", en: "Purchase, expense and time-off requests through up to 5 approval steps, a Claude risk engine, budgets and alerts." },
      stack: ["Node.js", "Express", "PostgreSQL", "Claude API", "Neon", "Render"], links: [{ label: { he: "לאתר", en: "Live" }, url: "https://greenlight-np6z.onrender.com/" }, { label: "GitHub", url: "https://github.com/avitalde13/greenlight" }] },
    { title: { he: "Nook Café – אתר ומערכת משובים", en: "Nook Café – site & feedback" }, year: "2026", screenshot: "assets/projects/nook.jpg", art: true,
      desc: { he: "שעות פתיחה חיות, תפריט עם תגיות תזונה, משוב בקוד QR עם תמונות ודשבורד מאובטח לבעלים.", en: "Live opening hours, a tagged menu, QR feedback with photos and a secure owner dashboard." },
      stack: ["Node.js", "Express", "PostgreSQL", "Neon", "Render"], links: [{ label: { he: "לאתר", en: "Live" }, url: "https://nook-cafe.onrender.com/" }, { label: "GitHub", url: "https://github.com/avitalde13/nook-cafe" }] },
    { title: { he: "Launchpad – פלטפורמת אונבורדינג", en: "Launchpad – onboarding platform" }, year: "2026", screenshot: "assets/projects/launchpad.jpg",
      desc: { he: "פלטפורמה מרובת דיירים לקליטת מהנדסים חדשים לצוותים.", en: "A multi-tenant onboarding platform for engineering teams." },
      stack: ["Next.js", "Prisma", "Auth.js", "TypeScript"], links: [], note: { he: "ריפו פרטי", en: "Private repo" } },
    { title: { he: "Homly – מרקטפלייס נדל״ן", en: "Homly – real-estate marketplace" }, year: "2023–2024", screenshot: "assets/projects/homly.jpg", art: true,
      desc: { he: "אתר לקנייה ולהשכרה של נכסים עם ממשק משתמש מעוצב.", en: "Buy and rent properties, with a polished UI." },
      stack: ["React", "TypeScript", "MUI"], links: [] },
    { title: { he: "אפליקציה למרפאה וטרינרית", en: "Vet clinic web app" }, year: "2024", screenshot: "assets/projects/clinic.jpg", art: true,
      desc: { he: "פרויקט גמר שנבנה יחד עם מרפאה אמיתית – מאפיון מול הצוות ועד מערכת עובדת.", en: "Final project built with a real clinic – from requirements to a working system." },
      stack: ["Full-Stack"], links: [] },
    { title: { he: "FinalWebProject – אפליקציית ווב", en: "FinalWebProject – web app" }, year: "2024", screenshot: "assets/projects/finalweb.svg", art: true,
      desc: { he: "אפליקציית ווב Full-Stack עם צד לקוח ב־React ושרת נפרד, ארוזה ב־Docker.", en: "Full-stack web app with a React client and a separate server, packaged with Docker." },
      stack: ["React", "MUI", "Docker"], links: [{ label: "GitHub", url: "https://github.com/avitalde13/FinalWebProject" }] },
    { title: { he: "TwoShop – יד שנייה לאנדרואיד", en: "TwoShop – second-hand Android app" }, year: "2024", screenshot: "assets/projects/twoshop.jpg", art: true,
      desc: { he: "אפליקציה לקנייה ומכירה של פריטי יד שנייה, עם פרופילים, פוסטים ומפת מודעות.", en: "Buy and sell second-hand items, with profiles, posts and a listings map." },
      stack: ["Kotlin", "Android"], links: [{ label: "GitHub", url: "https://github.com/avitalde13/2Shop" }] },
    { title: { he: "DevOps Basics – CI/CD", en: "DevOps Basics – CI/CD" }, year: "2025", screenshot: "assets/projects/cicd.jpg", art: true,
      desc: { he: "אפליקציית Node עם Docker, בדיקות ופייפליין פריסה אוטומטי ב־GitHub Actions.", en: "A Node app with Docker, tests and an automated GitHub Actions deploy pipeline." },
      stack: ["Docker", "GitHub Actions", "Node.js"], links: [{ label: "GitHub", url: "https://github.com/avitalde13/devopsBasics" }] },
    { title: { he: "Scrabble – משחק בצוות", en: "Scrabble – team game" }, year: "2023", screenshot: "assets/projects/scrabble.svg", art: true,
      desc: { he: "משחק סקראבל ב־Java שפותח בצוות של ארבעה.", en: "A Scrabble game in Java, built by a team of four." },
      stack: ["Java"], links: [{ label: "GitHub", url: "https://github.com/avitalde13/avital-s-work" }] },
  ],

  /* ---------------- CAMPAIGNS ---------------- */
  campaigns: {
    title: { he: "קמפיינים ושיתופי פעולה", en: "Campaigns & collaborations" },
    // שיתוף הפעולה המוביל: Hybrid Israel. הסרטונים נטענים בנגן של טיקטוק בלחיצה
    featured: {
      label: { he: "שיתוף פעולה", en: "Collaboration" },
      brand: "Hybrid Israel",
      logo: "assets/brands/hybrid-israel-logo.jpg",
      brandLink: "https://www.tiktok.com/@hybrid.israel",
      title: { he: "Hybrid Israel — תוספי תזונה לכושר", en: "Hybrid Israel — fitness supplements" },
      text: {
        he: "**שיתוף פעולה עם המותג**: יצרתי, צילמתי וערכתי בעצמי **תוכן שיווקי** – סדרת סרטוני UGC ל־Hybrid Israel — והמותג השתמש בהם **בפרסומות הממומנות שלו**. חשבתי וחיברתי את הכול מקצה לקצה: **הרעיון, העיצוב, הצילום והיצירתיות** — תוכן אותנטי שמציג את הקריאטין בתוך שגרת אימון אמיתית, בהומור ובקצב של טיקטוק.",
        en: "I created, filmed and edited **marketing content** — a UGC video series for Hybrid Israel — and the brand used it in its paid ads. I conceived and tied together everything end to end: the idea, the design, the shoot and the creative — authentic content showing their creatine inside a real workout routine, with humor and TikTok pacing.",
      },
      tags: { he: ["UGC", "רעיון וקונספט", "עיצוב", "צילום", "עריכה", "פרסומות ממומנות"], en: ["UGC", "Idea & concept", "Design", "Shoot", "Edit", "Paid ads"] },
      videos: [
        { id: "7695329743255719189", views: "679", cover: "assets/tiktok/hybrid-1b.jpg", caption: { he: "ועוד בטעם ענבים 🍇", en: "Grape flavor 🍇" } },
        { id: "7696816543660887317", views: "730", cover: "assets/tiktok/hybrid-2.jpg", caption: { he: "Hybrid Israel 🍏", en: "Hybrid Israel 🍏" } },
      ],
    },
    stats: [], // הקוביות של המספרים הוסרו; להחזרה: [{ value: 50, suffix: "K+", label: { he: "...", en: "..." } }]
    statsNote: { he: "עשרות אלפי צפיות אורגניות", en: "Tens of thousands of organic views" },
    showBrands: false, // true = להציג שוב את פס "מותגים ששיתפו איתי פעולה"
    brandsTitle: { he: "מותגים ששיתפו איתי פעולה", en: "Brands I've worked with" },
    // logo: נתיב לתמונה (png/svg שקוף). אם ריק — יוצג שם המותג.
    brands: [
      { name: "Hybrid Israel", logo: "assets/brands/hybrid-israel-logo.jpg", link: "https://www.tiktok.com/@hybrid.israel" },
      // מותגים לדוגמה – להחליף במותגים האמיתיים ששלחו לך מוצרים (או למחוק)
      { name: "FitBrand", logo: "" },
      { name: "GlowCo", logo: "" },
      { name: "BrandBox", logo: "" },
      { name: "Studio Flow", logo: "" },
      { name: "Sweet Spot", logo: "" },
    ],
  },

  /* ---------------- WHY ME ---------------- */
  why: {
    title: { he: "למה אני", en: "Why me" },
    // כל קלף: סצנה מונפשת של נוגה (נוצרה ב־Higgsfield). poster = תמונה, video = לופ קצר בלי סאונד
    items: [
      { icon: "🧠", poster: "assets/why/me-why-1.jpg", video: "", title: { he: "קריאייטיב + טכני", en: "Creative + technical" }, text: { he: "חשיבה יצירתית עם הבנה עמוקה של פלטפורמות, אלגוריתמים וקוד.", en: "Creative thinking with a deep understanding of platforms, algorithms and code." } },
      { icon: "🤖", poster: "assets/why/me-why-2.jpg", video: "", title: { he: "עבודה AI-native", en: "AI-native workflow" }, text: { he: "יודעת להנחות את כלי ה־AI ולהוציא מהם את המקסימום — Claude לקוד ולתוכן, Higgsfield לווידאו ולתמונות. יותר רעיונות, יותר גרסאות, פחות זמן.", en: "I know how to direct AI tools and get the most out of them — Claude for code and copy, Higgsfield for video and images. More ideas, more versions, less time." } },
      { icon: "💬", poster: "assets/why/me-why-3.jpg", video: "", title: { he: "תקשורת ברורה", en: "Clear communication" }, text: { he: "מבינה מה אתם צריכים, מציגה רעיון ברור ומעדכנת לאורך כל הדרך.", en: "I understand what you need, pitch a clear idea and keep you updated all the way." } },
      { icon: "⚡", poster: "assets/why/me-why-4.jpg", video: "", title: { he: "מסירה מהירה", en: "Fast delivery" }, text: { he: "תהליך מסודר מהבריף למסירה — בלי לרדוף אחריי.", en: "A tidy process from brief to delivery — no chasing needed." } },
    ],
  },

  /* ---------------- TOOLS ---------------- */
  tools: {
    title: { he: "הכלים שבהם אני משתמשת", en: "Tools I use" },
    // כל כלי מוצג כקובייה עם הלוגו שלו. logo = קובץ ב־assets/tools (אם ריק — יוצגו ראשי תיבות).
    // use = מה אני עושה בכלי (שורה קטנה מתחת לשם)
    items: [
      { name: "CapCut", logo: "assets/tools/capcut.png", use: { he: "עריכת רילס", en: "Reels editing" } },
      { name: "Premiere Pro", logo: "assets/tools/premiere.svg", use: { he: "עריכה מקצועית", en: "Pro editing" } },
      { name: "After Effects", logo: "assets/tools/aftereffects.svg", use: { he: "מושן ואנימציה", en: "Motion & animation" } },
      { name: "Lightroom", logo: "assets/tools/lightroom.svg", use: { he: "עריכת תמונות", en: "Photo editing" } },
      { name: "Canva", logo: "assets/tools/canva.svg", use: { he: "עיצוב גרפי", en: "Design" } },
      { name: "ChatGPT", logo: "assets/tools/chatgpt.svg", use: { he: "רעיונות ותסריטים", en: "Ideas & scripts" } },
      { name: "Gemini", logo: "assets/tools/gemini.svg", use: { he: "רעיונות, מחקר ותמונות AI", en: "Ideas, research & AI images" } },
      { name: "Claude", logo: "assets/tools/claude.svg", use: { he: "קוד ותוכן", en: "Code & copy" } },
      { name: "Higgsfield", logo: "assets/tools/higgsfield.png", use: { he: "וידאו AI", en: "AI video" } },
      { name: "ElevenLabs", logo: "assets/tools/elevenlabs.svg", use: { he: "קולות AI", en: "AI voices" } },
      { name: "Midjourney", logo: "assets/tools/midjourney.svg", use: { he: "תמונות AI", en: "AI images" } },
      { name: "Wix", logo: "assets/tools/wix.svg", use: { he: "אתרים", en: "Websites" } },
      { name: "Webflow", logo: "assets/tools/webflow.svg", use: { he: "אתרים", en: "Websites" } },
      { name: "HTML", logo: "assets/tools/html.svg", use: { he: "קוד", en: "Code" } },
      { name: "CSS", logo: "assets/tools/css.svg", use: { he: "עיצוב בקוד", en: "Styling" } },
      { name: "JavaScript", logo: "assets/tools/javascript.svg", use: { he: "אינטראקציה", en: "Interactivity" } },
    ],
  },

  /* ---------------- CONTACT ---------------- */
  contact: {
    title: { he: "בואו נדבר", en: "Let's talk" },
    subtitle: {
      he: "יש לכם מוצר, מותג או רעיון? ספרו לי ואחזור אליכם תוך 24 שעות.",
      en: "Got a product, brand or idea? Tell me and I'll get back to you within 24 hours.",
    },
    // שלושת הכפתורים הגדולים במרכז
    email: "avitalde14@gmail.com",
    phone: "054-333-4067", // כך זה יוצג באתר
    phoneIntl: "+972543334067", // לחיוג מהטלפון
    whatsapp: "972543334067", // מספר בפורמט בינלאומי, בלי + ובלי מקפים
    whatsappMessage: { he: "היי אביטל, הגעתי מהאתר שלך 🙂", en: "Hi Avital, I found you through your website 🙂" },
    // נושא ופתיחה שממולאים מראש כשלוחצים על המייל
    emailSubject: { he: "פנייה מהאתר שלך", en: "Message from your website" },
    emailBody: { he: "היי אביטל,\n\n", en: "Hi Avital,\n\n" },
    copied: { phone: { he: "המספר הועתק 📋 אפשר לחייג או לשלוח וואטסאפ", en: "Number copied 📋" }, email: { he: "פותחת הודעה חדשה ✉️ (המייל גם הועתק)", en: "Opening a new email ✉️ (address copied too)" } },
    // אייקונים קטנים מתחת. קישור ריק = האייקון לא מוצג
    instagram: "",
    tiktok: "https://www.tiktok.com/@avitalde",
    linkedin: "https://www.linkedin.com/in/avital-debachar",
    github: "https://github.com/avitalde13",
    labels: {
      whatsapp: { he: "וואטסאפ", en: "WhatsApp" },
      whatsappSub: { he: "הכי מהיר לתפוס אותי", en: "Fastest way to reach me" },
      email: { he: "מייל", en: "Email" },
      phone: { he: "טלפון", en: "Phone" },
      or: { he: "או השאירו הודעה כאן", en: "Or leave a message here" },
    },
    // כדי שהטופס ישלח בלי לפתוח את תוכנת המייל: צרי טופס חינמי ב־formspree.io
    // והדביקי כאן את הכתובת (למשל "https://formspree.io/f/abcdwxyz").
    // אם ריק — הטופס יפתח מייל מוכן לשליחה.
    formEndpoint: "",
    form: {
      name: { he: "שם", en: "Name" },
      email: { he: "אימייל", en: "Email" },
      message: { he: "ספרו לי על הפרויקט", en: "Tell me about your project" },
      submit: { he: "שליחה", en: "Send" },
      sending: { he: "שולחת…", en: "Sending…" },
      success: { he: "תודה! ההודעה נשלחה ואחזור אלייך בקרוב 💌", en: "Thanks! Your message was sent 💌" },
      error: { he: "משהו השתבש — אפשר לשלוח לי ישירות בוואטסאפ או במייל.", en: "Something went wrong — please reach me on WhatsApp or email." },
    },
    whatsappLabel: { he: "וואטסאפ", en: "WhatsApp" },
  },

  /* ---------------- AI HOST (הדמות המדברת) ----------------
     בועה צפה בפינת המסך: גרסת תלת־ממד של אביטל, שמציגה את עצמה בגוף ראשון.
     הסרטון מושתק ומתנגן בלולאה; הקול מגיע מקובץ audio נפרד (ElevenLabs דרך Higgsfield; גרסת כרמית: me-voice-N.m4a).
     כדי להחליף לקול שלך: הקליטי 3 קטעים קצרים, שימי ב־assets/host ועדכני את audio. */
  host: {
    enabled: true,
    name: { he: "אביטל", en: "Avital" },
    label: { he: "זאת אני 👋", en: "It's me 👋" },
    hint: { he: "היי, אני אביטל! לחצו ואספר לכם על עצמי 🎀", en: "Hi, I'm Avital! Tap and I'll tell you about myself 🎀" },
    poster: "assets/host/me-smile.jpg",
    chapters: [
      {
        label: { he: "מי אני?", en: "Who am I?" },
        video: "assets/host/host-me.mp4", // סרטון אחד של הדמות, מתנגן בלולאה מתחת לקול
        audio: "assets/host/voice-1.m4a", // הקלטה חדשה (ElevenLabs, הקול Dalit) – המשפט המלא בלי עריכה
        transcript: { he: "היי! אני אביטל, מירושלים – יוצרת תוכן, עורכת וידאו ובונה אתרים עם AI. קריאייטיב עם מוח של מתכנתת!", en: "Hi! I'm Avital from Jerusalem. I create content, edit videos and build websites with AI. In short? A creative with a programmer's brain." },
      },
      {
        label: { he: "הדרך שלי", en: "My story" },
        video: "assets/host/host-me.mp4",
        audio: "assets/host/voice-2.m4a", // הקלטה חדשה (ElevenLabs, הקול Dalit)
        transcript: { he: "יש לי תואר במדעי המחשב, עשיתי קורס בעיצוב גרפי, עבדתי במובילאיי, והייתי קצינת חינוך – אז אני יודעת להוביל אנשים, לפתח אסטרטגיית עבודה ולהפוך רעיון למציאות.", en: "I hold a B.Sc. in Computer Science, took a graphic design course, worked in software QA at Mobileye, and before that I was an IDF Education Officer — so I know how to lead people, build a work strategy and turn ideas into reality." },
      },
      {
        label: { he: "מה אני עושה", en: "What I do" },
        video: "assets/host/host-me.mp4",
        audio: "assets/host/voice-3.m4a", // הקלטה חדשה (ElevenLabs, הקול Dalit)
        transcript: { he: "היום אני מחברת יצירתיות וטכנולוגיה: רילס, קמפיינים ובניית אתרים. רוצים לעבוד איתי? תגללו למטה ותגידו היי!", en: "Today I bridge creativity and tech: reels, campaigns and building websites. Want to work with me? Scroll down and say hi!" },
      },
    ],
  },

  footer: {
    copyright: { he: "© אביטל דה-בכר", en: "© Avital De-Bachar" },
    madeWith: { he: "נבנה באהבה ו־AI ✨", en: "Built with love & AI ✨" },
  },

  ui: {
    views: { he: "צפיות", en: "views" },
    visitSite: { he: "לאתר", en: "Visit site" },
    placeholder: { he: "כאן יופיע הסרטון", en: "Your video here" },
    placeholderSite: { he: "צילום מסך של האתר", en: "Website screenshot" },
    skip: { he: "דילוג לתוכן", en: "Skip to content" },
    menu: { he: "תפריט", en: "Menu" },
  },
};

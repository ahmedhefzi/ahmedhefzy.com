/* =====================================================================
   محتوى الموقع — ده الملف الوحيد اللي محتاج تعدّله.
   Site content — this is the only file you need to edit.

   • عشان تضيف شغل جديد: زوّد عنصر في  works  (انسخ واحد والزق تحته).
     الأحدث يتحط فوق في القسم بتاعه.
     الرابط  url  ممكن يكون: يوتيوب (عادي أو Shorts) / إنستجرام Reel /
     تيك توك / Vimeo / جوجل درايف / أو رابط مباشر لملف mp4.
   • الأقسام (tracks) بتظهر بالترتيب ده في صفحة الأعمال. كل شغل بيروح
     للقسم اللي الـ id بتاعه مكتوب في  track.
   • السوشيال ميديا: حط الرابط بين العلامتين "" واللي فاضي مش هيظهر.
   ===================================================================== */

window.SITE = {
  defaultLang: "en",          // "en" أو "ar" — لغة الموقع لو الزائر ما اختارش

  name:  { en: "Ahmed Hefzy", ar: "أحمد حفظي" },
  role:  { en: "Motion Designer & Video Editor", ar: "موشن ديزاينر ومونتير" },

  // الإيميل متقسّم نصّين عشان برامج السبام ما تلقطهوش بسهولة
  email: { user: "ahmedhefzy42", domain: "gmail.com" },

  // الشوريل: فيديو قصير بيشتغل لوحده (من غير صوت) جوه الموبايل اللي في أول الصفحة،
  // ولما حد يدوس عليه بيفتح كبير. الملف showreel.mp4 والصورة showreel.jpg جنب index.html.
  // لو مسحت video، الموبايل بيعرض أحدث فيديو في أول قسم.
  showreel: { video: "/showreel.mp4?v=mix2", poster: "/showreel.jpg?v=mix2", ratio: "9:16" },

  // الأرقام اللي تحت النبذة في أول الصفحة (n = الرقم، plus = يظهر جنبه +)
  stats: [
    { n: 2, plus: true,  label: { en: "Years of experience", ar: "سنين خبرة" } },
    { n: 5, plus: true,  label: { en: "Clients & brands", ar: "عملاء وبراندات" } },
    { n: 2, plus: false, label: { en: "Markets (Egypt & the Gulf)", ar: "سوقين (مصر والخليج)" } },
  ],

  // صورتك: where = "hero" (فوق مكان الشوريل) أو "about" (في قسم عني) أو "" (من غير صورة)
  photo: { src: "/me.jpg?v=6", where: "about" },

  // البورتفوليو الكامل (فولدر الدرايف) — بيظهر كزرار في أول الصفحة وتحت الأعمال
  portfolio: "https://drive.google.com/drive/folders/1ovgKXb-XnmdZnHtkKX02iS0undRFnGx3",

  // واتساب بيظهر كزرار جنب "ابعتلي إيميل"، والباقي أيقونات تحت
  socials: {
    whatsapp:  "https://wa.me/ahmed_hefzii",
    linkedin:  "https://www.linkedin.com/in/ahmedhefzy/",
    facebook:  "https://www.facebook.com/ahmed.hefziiii",
    instagram: "https://www.instagram.com/ahmed_hefzii/",
    behance:   "",
    youtube:   "",
    tiktok:    "",
    x:         ""
  },

  // ===== أقسام الأعمال =====
  //   layout: "tall" كروت رأسية (ريلز) — "wide" كروت عرضية (إعلانات وتلوين)
  //   show  : كام فيديو يظهر الأول، والباقي ورا زرار "اعرض أكتر" (للرأسي بس)
  tracks: [
    { id: "reels", layout: "tall", show: 8,
      label: { en: "Short-form · Rawaa", ar: "فيديوهات قصيرة · رواء" },
      note:  { en: "Tech reels I edit and animate for Rawaa.",
               ar: "مونتاج وموشن لريلز رواء التقنية." } },
    { id: "ads", layout: "wide",
      label: { en: "Commercials & Motion", ar: "إعلانات وموشن" },
      note:  { en: "Brand promos, product ads and 2D animation.",
               ar: "إعلانات لبراندات ومنتجات، وأنيميشن 2D." } },
    { id: "color", layout: "wide",
      label: { en: "Color Grading", ar: "تلوين" },
      note:  { en: "Cinematic grades for footage.",
               ar: "تلوين سينمائي للفوتيج." } }
  ],

  // ===== الأعمال =====
  //   track : id القسم (reels / ads / color)
  //   title : الاسم — نص واحد، أو { en: "...", ar: "..." } لو عايزه مختلف بالعربي
  //   client: سطر صغير تحت الاسم (اختياري)
  //   date  : "2026-12" سنة-شهر (اختياري) — بيظهر جنب اسم العميل
  //   url   : رابط الفيديو. لو درايف لازم يكون متشيّر "Anyone with the link"
  //   ratio : "9:16" رأسي، "16:9" عرضي، "1:1" مربع
  //   thumb : صورة غلاف (اختياري). درايف ويوتيوب بيجيبوا الغلاف لوحدهم
  works: [
    // ---- ريلز رواء — الغلاف من إنستجرام رواء (thumbs/rawaa-*.jpg) ----
    { track: "reels", title: "Meta Muse", client: { en: "Rawaa", ar: "رواء" }, date: "2026-12",
      url: "https://drive.google.com/file/d/1KT_EaFhtGBfkH6w-fmW8xqsQcqUiFc_u/view", ratio: "9:16", thumb: "/thumbs/rawaa-meta-muse.jpg" },
    { track: "reels", title: "MIRA AI", client: { en: "Rawaa", ar: "رواء" }, date: "2026-12",
      url: "https://drive.google.com/file/d/1Dlqo-pur_yYj4_9ODOLN3e3tGwoznO8a/view", ratio: "9:16", thumb: "/thumbs/rawaa-mira-ai.jpg" },
    { track: "reels", title: "Claude Skills for websites", client: { en: "Rawaa", ar: "رواء" }, date: "2026-12",
      url: "https://drive.google.com/file/d/1sJ75zd1OStOv9-Q25bL79j-wxintM8aj/view", ratio: "9:16", thumb: "/thumbs/rawaa-claude-skills.jpg" },
    { track: "reels", title: "Gemini Tasks", client: { en: "Rawaa", ar: "رواء" }, date: "2026-11",
      url: "https://drive.google.com/file/d/1yzCTqMN-jLB9vKViJn33pvnQgYLkxDWW/view", ratio: "9:16", thumb: "/thumbs/rawaa-gemini-tasks.jpg" },
    { track: "reels", title: "Samsung Theme Park", client: { en: "Rawaa", ar: "رواء" }, date: "2026-10",
      url: "https://drive.google.com/file/d/1x81oJm3THRB8wa9f4zpN8pR_ywD0wrMu/view", ratio: "9:16", thumb: "/thumbs/rawaa-theme-park.jpg" },
    { track: "reels", title: "Tech Neck", client: { en: "Rawaa", ar: "رواء" }, date: "2026-10",
      url: "https://drive.google.com/file/d/13WaN19cZq1bNE10Xy0MoxUNp8OLDe7Ft/view", ratio: "9:16", thumb: "/thumbs/rawaa-tech-neck.jpg" },
    { track: "reels", title: "Web Clipper", client: { en: "Rawaa", ar: "رواء" }, date: "2026-10",
      url: "https://drive.google.com/file/d/1Rq-dWVsS0KlI3vWk2q1x0_UPeLGuQrOB/view", ratio: "9:16", thumb: "/thumbs/rawaa-web-clipper.jpg" },
    { track: "reels", title: "Mobile Obsolescence", client: { en: "Rawaa", ar: "رواء" }, date: "2026-10",
      url: "https://drive.google.com/file/d/1pEe52j5Gf9L4p2JsUT8qfgUrcwaI1kHb/view", ratio: "9:16", thumb: "/thumbs/rawaa-mobile-expiry.jpg" },
    { track: "reels", title: "UGREEN", client: { en: "Rawaa", ar: "رواء" }, date: "2026-09",
      url: "https://drive.google.com/file/d/1NugAUbWNlA4bxfdpMSRoVF9iYWgevclu/view", ratio: "9:16", thumb: "/thumbs/rawaa-ugreen.jpg" },
    { track: "reels", title: "Gemini", client: { en: "Rawaa", ar: "رواء" }, date: "2026-09",
      url: "https://drive.google.com/file/d/1RYRxOQ6lhKkWLdsydA4Wvza7tTfCP1TO/view", ratio: "9:16", thumb: "/thumbs/rawaa-gemini.jpg" },
    { track: "reels", title: "AI Agents", client: { en: "Rawaa", ar: "رواء" }, date: "2026-09",
      url: "https://drive.google.com/file/d/1djo7s5aVK-LRaZankMwr81u7jU061G_3/view", ratio: "9:16", thumb: "/thumbs/rawaa-ai-agents.jpg" },
    { track: "reels", title: "Suhail AI", client: { en: "Rawaa", ar: "رواء" }, date: "2026-11",
      url: "https://drive.google.com/file/d/1LJKVR36Q-dtnSUtymmLiZTn0yjPK62IV/view", ratio: "9:16" },
    { track: "reels", title: "iPhone Volume", client: { en: "Rawaa", ar: "رواء" }, date: "2026-09",
      url: "https://drive.google.com/file/d/1ZxFRL_LC-V8CcfVr7nM6zBEf1wJubfnh/view", ratio: "9:16" },
    { track: "reels", title: "Widget Stacks", client: { en: "Rawaa", ar: "رواء" }, date: "2026-09",
      url: "https://drive.google.com/file/d/1TqOG429hPBOzddmKQrhTM_sQ6TtSYj5V/view", ratio: "9:16" },

    // ---- إعلانات وموشن ----
    { track: "ads", title: { en: "Discover Egypt — Sundiva Travel", ar: "اكتشف مصر — Sundiva Travel" },
      client: { en: "Travel promo", ar: "إعلان سياحي" }, date: "2026-10",
      url: "https://drive.google.com/file/d/1raUit1YF5f0kdE8RbLq0xF4WqwwjI624/view", ratio: "16:9", thumb: "/thumbs/sundiva.jpg" },
    { track: "ads", title: { en: "Raheeq honey", ar: "عسل رحيق" },
      client: { en: "Product ad", ar: "إعلان منتج" }, date: "2026-04",
      url: "https://drive.google.com/file/d/1ZFRgsVDGxJzWRBGYzwqhgVGBpDja4R-d/view", ratio: "16:9", thumb: "/thumbs/raheeq.jpg" },
    { track: "ads", title: { en: "Spiro Spathis — animated ad", ar: "سبيرو سباتس — إعلان أنيميشن" },
      client: { en: "2D animation", ar: "أنيميشن 2D" },
      url: "https://drive.google.com/file/d/15T-mejZaPDKrjn3Wg6G4z891VWrh2CwU/view", ratio: "16:9", thumb: "/thumbs/spiro.jpg" },
    { track: "ads", title: { en: "Ramadan Camp promo", ar: "إعلان رمضان كامب" },
      client: { en: "Course promo", ar: "إعلان دورات تدريبية" },
      url: "https://drive.google.com/file/d/15AfDsK2J6-07XtG_UPVBtYOB399-mbLV/view", ratio: "9:16", thumb: "/thumbs/ramadan.jpg" },
    { track: "ads", title: { en: "Grape soda", ar: "مشروب العنب" },
      client: { en: "Product motion", ar: "موشن منتج" },
      url: "https://drive.google.com/file/d/11riqRQbuhlMmfUkpIyXihGHftu23IzLY/view", ratio: "1:1" },

    // ---- تلوين ----
    { track: "color", title: { en: "Cinematic grade 01", ar: "تلوين سينمائي 01" },
      url: "https://drive.google.com/file/d/1M0gx0Dmnf47uVARAVyBSOCcw4w4OvDpk/view", ratio: "16:9" },
    { track: "color", title: { en: "Cinematic grade 02", ar: "تلوين سينمائي 02" },
      url: "https://drive.google.com/file/d/1KdDI9kfa2mh_e5NE0hAhymgYQG8mlyAI/view", ratio: "16:9" },
    { track: "color", title: { en: "Cinematic grade 03", ar: "تلوين سينمائي 03" },
      url: "https://drive.google.com/file/d/1hLtr6H3G4CBo--G3eL2yp_G5P76VD-rv/view", ratio: "16:9" },
    { track: "color", title: { en: "Cinematic grade 04", ar: "تلوين سينمائي 04" },
      url: "https://drive.google.com/file/d/1SmsSk2X3aWvj-W2KnBc_JfPsvs85Luc4/view", ratio: "16:9" }
  ],

  // ===== الخدمات =====
  services: [
    { icon: "motion",
      title: { en: "Motion Graphics", ar: "موشن جرافيك" },
      text:  { en: "Custom After Effects graphics for your videos — icons, numbers and animated visuals that explain the idea fast.",
               ar: "جرافيكس معمولة مخصوص لفيديوهاتك على After Effects — أيقونات وأرقام ومشاهد متحركة بتوصّل الفكرة بسرعة." },
      tags:  ["After Effects", "Kinetic Type", "2D Animation"] },
    { icon: "edit",
      title: { en: "Short-form Editing", ar: "مونتاج الفيديوهات القصيرة" },
      text:  { en: "Fast, punchy edits for Reels, TikTok and Shorts — tight pacing, zooms on the moments that matter and smooth transitions.",
               ar: "مونتاج سريع ومظبوط للريلز والتيك توك والشورتس — إيقاع محسوب، وزوم على اللحظات المهمة، وانتقالات ناعمة." },
      tags:  ["Premiere Pro", "Reels · TikTok · Shorts", "Transitions"] },
    { icon: "captions",
      title: { en: "Captions & Subtitles", ar: "الكابشن والترجمة" },
      text:  { en: "Clean, readable captions — styled to your brand, timed to the voice and split for easy reading on a phone.",
               ar: "كابشن واضح بهوية البراند بتاعك، ماشي مع الصوت ومتقسّم عشان يتقري بسهولة على الموبايل." },
      tags:  ["Arabic captions", "Brand styling", "RTL"] },
    { icon: "sound",
      title: { en: "Sound Design & Mix", ar: "الصوت والميكس" },
      text:  { en: "Clear dialogue, music and sound effects balanced into one consistent, professional mix.",
               ar: "صوت نضيف، وموسيقى وساوند إفكتس متظبطة في ميكس احترافي." },
      tags:  ["Audition", "SFX", "Mixing"] }
  ],

  // ===== طريقة الشغل =====
  process: [
    { title: { en: "Brief", ar: "الفكرة" },
      text:  { en: "You share the script or footage and your goal. I ask the right questions.",
               ar: "تبعتلي السكريبت أو الفوتيج والهدف، وأسألك الأسئلة المهمة." } },
    { title: { en: "Ideas", ar: "التخطيط" },
      text:  { en: "I plan a visual idea for every scene before a single keyframe.",
               ar: "بحط فكرة بصرية لكل مشهد قبل ما أبدأ أحرّك." } },
    { title: { en: "Motion & Edit", ar: "التنفيذ" },
      text:  { en: "Edit, motion graphics, captions and sound come together.",
               ar: "المونتاج والموشن جرافيك والكابشن والصوت بيتجمعوا في فيديو واحد." } },
    { title: { en: "Delivery", ar: "التسليم" },
      text:  { en: "A final export ready to publish — after your feedback.",
               ar: "نسخة نهائية جاهزة للنشر بعد ما أنفّذ ملاحظاتك." } }
  ],

  // ===== الأدوات =====
  toolkit: ["After Effects", "Premiere Pro", "Illustrator", "Photoshop", "Audition", "Media Encoder"]
};

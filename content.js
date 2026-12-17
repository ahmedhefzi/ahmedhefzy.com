/* =====================================================================
   محتوى الموقع — ده الملف الوحيد اللي محتاج تعدّله.
   Site content — this is the only file you need to edit.

   • عشان تضيف شغل جديد: زوّد عنصر في  works  (انسخ واحد والزق تحته).
     الرابط  url  ممكن يكون: يوتيوب (عادي أو Shorts) / إنستجرام Reel /
     تيك توك / Vimeo / جوجل درايف / أو رابط مباشر لملف mp4.
   • عشان تضيف مسار (تخصص) جديد: زوّد عنصر في  tracks  وبعدين
     استخدم الـ id بتاعه في الشغل اللي يخصّه.
   • السوشيال ميديا: حط الرابط بين العلامتين "" واللي فاضي مش هيظهر.
   ===================================================================== */

window.SITE = {
  defaultLang: "en",          // "en" أو "ar" — لغة الموقع لو الزائر ما اختارش

  name:  { en: "Ahmed Hefzy", ar: "أحمد حفظي" },
  role:  { en: "Motion Designer & Video Editor", ar: "موشن ديزاينر ومونتير" },

  // الإيميل متقسّم نصّين عشان برامج السبام ما تلقطهوش بسهولة
  email: { user: "ahmedhefzy42", domain: "gmail.com" },

  // الشوريل: فيديو بيشتغل لما حد يدوس على الموبايل اللي في أول الصفحة
  showreel: { url: "", ratio: "9:16" },   // ratio: "9:16" رأسي أو "16:9" عرضي

  // واتساب بيظهر كزرار جنب "ابعتلي إيميل"، والباقي أيقونات تحت
  socials: {
    whatsapp:  "https://wa.me/ahmed_hefzii",
    facebook:  "https://www.facebook.com/ahmed.hefziiii",
    linkedin:  "",
    instagram: "",
    behance:   "",
    youtube:   "",
    tiktok:    "",
    x:         ""
  },

  // ===== المسارات (التخصصات) — بتظهر كفلاتر فوق الأعمال =====
  tracks: [
    { id: "editing", label: { en: "Video Editing", ar: "مونتاج" } },
    { id: "motion",  label: { en: "Motion Design", ar: "موشن جرافيك" } },
    { id: "color",   label: { en: "Color Grading", ar: "تلوين" } }
  ],

  // ===== الأعمال =====
  // كل شغل = سطر بين { }. الترتيب هنا هو ترتيبه في الموقع.
  //   track : id المسار (editing / motion / color)
  //   title : الاسم بالإنجليزي والعربي
  //   client: سطر صغير تحت الاسم (اختياري)
  //   url   : رابط الفيديو. لو درايف لازم يكون متشيّر "Anyone with the link"
  //   ratio : "9:16" رأسي، "16:9" عرضي، "1:1" مربع
  //   thumb : صورة غلاف (اختياري). درايف ويوتيوب بيجيبوا الغلاف لوحدهم
  works: [
    { track: "editing", title: { en: "Discover Egypt — Sundiva Travel", ar: "اكتشف مصر — Sundiva Travel" },
      client: { en: "Travel promo", ar: "إعلان سياحي" },
      url: "https://drive.google.com/file/d/1raUit1YF5f0kdE8RbLq0xF4WqwwjI624/view", ratio: "16:9", thumb: "thumbs/sundiva.jpg" },

    { track: "editing", title: { en: "Dyson", ar: "Dyson" },
      client: { en: "Tech reel", ar: "ريل تقني" },
      url: "https://drive.google.com/file/d/1bmcXCwUrDN2tSMjtHpN6AUWxL9aWACMu/view", ratio: "9:16" },

    { track: "motion", title: { en: "Spiro Spathis — animated ad", ar: "سبيرو سباتس — إعلان أنيميشن" },
      client: { en: "2D animation", ar: "أنيميشن 2D" },
      url: "https://drive.google.com/file/d/15T-mejZaPDKrjn3Wg6G4z891VWrh2CwU/view", ratio: "16:9", thumb: "thumbs/spiro.jpg" },

    { track: "editing", title: { en: "Iman Gadzhi-style edit", ar: "مونتاج بستايل Iman Gadzhi" },
      client: { en: "Talking-head edit", ar: "مونتاج توك هيد" },
      url: "https://drive.google.com/file/d/16NqOckUfra7C3dWNuWiQcOmAc8_Hk_SP/view", ratio: "9:16" },

    { track: "editing", title: { en: "Raheeq honey", ar: "عسل رحيق" },
      client: { en: "Product ad", ar: "إعلان منتج" },
      url: "https://drive.google.com/file/d/1ZFRgsVDGxJzWRBGYzwqhgVGBpDja4R-d/view", ratio: "16:9", thumb: "thumbs/raheeq.jpg" },

    { track: "motion", title: { en: "Ramadan Camp promo", ar: "إعلان رمضان كامب" },
      client: { en: "Course promo", ar: "إعلان كورسات" },
      url: "https://drive.google.com/file/d/15AfDsK2J6-07XtG_UPVBtYOB399-mbLV/view", ratio: "9:16", thumb: "thumbs/ramadan.jpg" },

    { track: "editing", title: { en: "A2RL", ar: "A2RL" },
      client: { en: "Tech reel", ar: "ريل تقني" },
      url: "https://drive.google.com/file/d/1JfXYX-NFCPRGju8oHdj8QpoQ5jIJKL3m/view", ratio: "9:16" },

    { track: "color", title: { en: "Cinematic grade 01", ar: "تلوين سينمائي 01" },
      url: "https://drive.google.com/file/d/1M0gx0Dmnf47uVARAVyBSOCcw4w4OvDpk/view", ratio: "16:9" },

    { track: "editing", title: { en: "AMD", ar: "AMD" },
      client: { en: "Tech reel", ar: "ريل تقني" },
      url: "https://drive.google.com/file/d/1CRElJILtJedX--pQ24yeaX3WHondSFG4/view", ratio: "9:16" },

    { track: "motion", title: { en: "Grape soda", ar: "مشروب العنب" },
      client: { en: "Product motion", ar: "موشن منتج" },
      url: "https://drive.google.com/file/d/11riqRQbuhlMmfUkpIyXihGHftu23IzLY/view", ratio: "1:1" },

    { track: "color", title: { en: "Cinematic grade 02", ar: "تلوين سينمائي 02" },
      url: "https://drive.google.com/file/d/1KdDI9kfa2mh_e5NE0hAhymgYQG8mlyAI/view", ratio: "16:9" },

    { track: "editing", title: { en: "UGREEN", ar: "UGREEN" },
      client: { en: "Tech reel", ar: "ريل تقني" },
      url: "https://drive.google.com/file/d/1NugAUbWNlA4bxfdpMSRoVF9iYWgevclu/view", ratio: "9:16" },

    { track: "editing", title: { en: "Meta Muse", ar: "Meta Muse" },
      client: { en: "Tech reel", ar: "ريل تقني" },
      url: "https://drive.google.com/file/d/1KT_EaFhtGBfkH6w-fmW8xqsQcqUiFc_u/view", ratio: "9:16" },

    { track: "color", title: { en: "Cinematic grade 03", ar: "تلوين سينمائي 03" },
      url: "https://drive.google.com/file/d/1hLtr6H3G4CBo--G3eL2yp_G5P76VD-rv/view", ratio: "16:9" },

    { track: "editing", title: { en: "Samsung Fold 8 Ultra", ar: "Samsung Fold 8 Ultra" },
      client: { en: "Tech reel", ar: "ريل تقني" },
      url: "https://drive.google.com/file/d/1CVJbTmOv4VL8jh1oPee-C5HZ_4-jYwfO/view", ratio: "9:16" },

    { track: "color", title: { en: "Cinematic grade 04", ar: "تلوين سينمائي 04" },
      url: "https://drive.google.com/file/d/1SmsSk2X3aWvj-W2KnBc_JfPsvs85Luc4/view", ratio: "16:9" }
  ],

  // ===== الخدمات =====
  services: [
    { icon: "motion",
      title: { en: "Motion Graphics", ar: "موشن جرافيك" },
      text:  { en: "Custom After Effects graphics for your videos — liquid-glass cards, icons, numbers and visual metaphors that explain the idea without walls of text.",
               ar: "جرافيكس مخصّصة على After Effects لفيديوهاتك — كروت زجاجية وأيقونات وأرقام وتشبيهات بصرية تشرح الفكرة من غير ما تملأ الشاشة كلام." },
      tags:  ["After Effects", "Liquid Glass", "Kinetic Type"] },
    { icon: "edit",
      title: { en: "Short-form Editing", ar: "مونتاج الفيديوهات القصيرة" },
      text:  { en: "Fast, punchy edits for Reels, TikTok and Shorts — tight pacing, zooms on the moments that matter and smooth transitions.",
               ar: "مونتاج سريع ومشدود لريلز وتيك توك وشورتس — إيقاع محسوب، وزوم على اللحظات المهمة، وترانزيشن ناعم." },
      tags:  ["Premiere Pro", "Reels · TikTok · Shorts", "Transitions"] },
    { icon: "captions",
      title: { en: "Captions & Subtitles", ar: "الكابشن والترجمة" },
      text:  { en: "Clean, readable captions — styled to your brand, timed to the voice and split for easy reading on a phone.",
               ar: "كابشن واضح وسهل القراءة — بستايل البراند بتاعك، متزامن مع الصوت ومتقسّم عشان يتقري بسهولة على الموبايل." },
      tags:  ["Arabic captions", "Brand styling", "RTL"] },
    { icon: "sound",
      title: { en: "Sound Design & Mix", ar: "الصوت والميكس" },
      text:  { en: "Clear dialogue, music and sound effects balanced into one consistent, professional mix.",
               ar: "صوت كلام واضح، وموسيقى ومؤثرات صوتية متظبطة مع بعض في ميكس واحد احترافي ومتوازن." },
      tags:  ["Audition", "SFX", "Mixing"] }
  ],

  // ===== طريقة الشغل =====
  process: [
    { title: { en: "Brief", ar: "الفكرة" },
      text:  { en: "You share the script or footage and your goal. I ask the right questions.",
               ar: "تبعتلي السكريبت أو الفوتيج والهدف، وأنا أسأل الأسئلة الصح." } },
    { title: { en: "Ideas", ar: "التخطيط" },
      text:  { en: "I plan a visual idea for every scene before a single keyframe.",
               ar: "أخطط فكرة بصرية لكل مشهد قبل ما أبدأ أحرّك أي حاجة." } },
    { title: { en: "Motion & Edit", ar: "التنفيذ" },
      text:  { en: "Edit, motion graphics, captions and sound come together.",
               ar: "المونتاج والموشن جرافيك والكابشن والصوت بيتجمعوا في فيديو واحد." } },
    { title: { en: "Delivery", ar: "التسليم" },
      text:  { en: "A final export ready to publish — after your feedback.",
               ar: "نسخة نهائية جاهزة للنشر — بعد ملاحظاتك." } }
  ],

  // ===== الأدوات =====
  toolkit: ["After Effects", "Premiere Pro", "Illustrator", "Photoshop", "Audition", "Media Encoder"]
};

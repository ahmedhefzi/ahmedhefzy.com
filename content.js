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

  socials: {
    linkedin:  "",
    instagram: "",
    behance:   "",
    youtube:   "",
    tiktok:    "",
    x:         ""
  },

  // ===== المسارات (التخصصات) — بتظهر كفلاتر فوق الأعمال =====
  tracks: [
    { id: "motion",  label: { en: "Motion Design", ar: "موشن جرافيك" } },
    { id: "editing", label: { en: "Video Editing", ar: "مونتاج" } }
  ],

  // ===== الأعمال =====
  // مثال:
  // { track: "motion",
  //   title: { en: "Fintech explainer", ar: "فيديو شرح لتطبيق مالي" },
  //   client: "Client name",
  //   url: "https://www.youtube.com/shorts/XXXXXXXXXXX",
  //   ratio: "9:16",
  //   thumb: ""   // اختياري: رابط صورة غلاف. يوتيوب بيجيب الغلاف لوحده
  // },
  works: [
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

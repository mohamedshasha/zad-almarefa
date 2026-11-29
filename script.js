/* =========================================================
   مركز زاد المعرفة - نموذج طلب خدمة (عربي / إنجليزي)
   Zad Al-Maarifa Center - service request form (AR / EN)
   ========================================================= */

const WHATSAPP_NUMBER = "249918269611"; // رقم استقبال الطلبات (0918269611)

/* ================= الترجمات ================= */
const I18N = {
  ar: {
    "doc.title": "طلب خدمة - مركز زاد المعرفة",
    brand: "مركز زاد المعرفة",
    subBrand: "لخدمات رياض الأطفال",
    tagline: "خبرة <strong>20</strong> عاماً في مجال رياض الأطفال",
    "badge.quality": "جودة في العمل",
    "badge.time": "دقة في المواعيد",
    "badge.price": "أسعار لا تنافس",
    trust:
      "مواصلة في خدمة رياض الأطفال وتأسيسها وتوفير كافة الوسائل التعليمية — و<strong>يوجد متخصص تربوي</strong> لمتابعة العمل معك",
    "chip.1": "رياض أطفال",
    "chip.2": "أساس",
    "chip.3": "ثانوي",

    "label.service": "الخدمة المطلوبة:",
    "grp.setup": "تأسيس وتجهيز الروضات",
    "grp.print": "كل أنواع المطبوعات",
    "grp.lesson": "تجهيز لحصص المعاينة",
    "grp.workshop": "الورش",
    "s.setup": "تأسيس روضة كاملة",
    "s.aids": "الوسائل التعليمية",
    "s.yard": "ألعاب الساحة (محلي - مستورد)",
    "s.corners": "أركان تعليمية",
    "s.puppet": "مسرح عرائس كامل",
    "s.seating": "إجلاس بمقاسات مختلفة",
    "s.ads": "إعلانات",
    "s.receipts": "إيصالات مالية",
    "s.followup": "دفاتر متابعة",
    "s.coloring": "دفاتر رسم وتلوين",
    "s.invites": "كروت دعوة",
    "s.bcards": "كروت شخصية",
    "s.stamps": "أختام",
    "s.sashes": "وشاحات",
    "s.prep": "طباعة التحضير (ملون - أبيض وأسود) مع صور مصاحبة",
    "s.copies": "تصوير أوراق",
    "s.lessonAids": "وسائل مصاحبة للحصة",
    "s.songs": "أغاني وأناشيد مصاحبة",
    "s.certs": "شهادات وهدايا تقديرية",
    "s.cornerNames": "مسميات الأركان",
    "s.nutrition": "التغذية",
    "s.rewards": "كروت تحفيزية للأطفال",
    "s.lessonFull": "تجهيز حصة معاينة كاملة",
    "s.backdrops": "خلفيات (ورقية - فليكس - بنر)",
    "s.leaflets": "طباعة وتصوير نشرات تربوية مصاحبة",
    "s.wsCerts": "شهادات وهدايا تقديرية للورشة",
    "s.wsInvites": "طباعة كروت وخطابات دعوة لحضور الورشة",
    "s.wsPhotos": "صور مصاحبة لمسمى الورشة",
    "s.wsApplied": "عمل مطبقات مصاحبة",
    "s.wsFull": "تجهيز ورشة كاملة",
    "s.consult": "استشارة مع المتخصص التربوي",
    "s.other": "طلب آخر (أكتب طلبك)",
    "ph.customService": "اكتب ما تحتاجه",

    "label.kind": "الجهة الطالبة:",
    "k.kg": "روضة أطفال",
    "k.newKg": "روضة جديدة (تحت التأسيس)",
    "k.basic": "مدرسة أساس",
    "k.secondary": "مدرسة ثانوي",
    "k.teacher": "معلمة / معلم",
    "k.trainee": "متدربة (حصة معاينة)",
    "k.center": "مركز تدريب",
    "k.ngo": "منظمة / جمعية",
    "k.parent": "ولي أمر",
    "k.other": "جهة أخرى",
    "ph.customKind": "اكتب الجهة",

    "label.package": "الميزانية المناسبة:",
    "p.eco": "اقتصادية",
    "p.mid": "متوسطة",
    "p.full": "متكاملة",
    "p.advice": "أريد اقتراحكم",

    "label.delivery": "موعد الاستلام:",
    "d.today": "اليوم نفسه",
    "d.24h": "خلال 24 ساعة",
    "d.48h": "خلال 48 ساعة",
    "d.3d": "3 أيام",
    "d.1w": "أسبوع",
    "d.2w": "أسبوعين",
    "d.1m": "شهر",
    "d.agree": "حسب الاتفاق",
    "label.date": "تاريخ الحصة / الورشة / الافتتاح (اختياري):",

    "ph.name": "الاسم / اسم الروضة أو المدرسة",
    "ph.location": "المدينة والحي",
    "ph.phone": "رقم الهاتف / واتساب",
    "ph.notes": "الكمية والتفاصيل (اختياري)",

    "btn.check": "التأكد من البيانات",
    "btn.send": "أرسل الطلب الآن",
    "conf.saved": "تم تسجيل طلبك ✓",
    "conf.ref": "الرقم المرجعي:",

    addr: "أمدرمان البوستة - غرب بنك أمدرمان الوطني",
    slogan: "وبكم دوماً نرتقي",

    "wa.label": "تواصل معنا",
    "wa.aria": "تواصل معنا على واتساب",
    "wa.greeting":
      "السلام عليكم، أنا مهتم بخدمات مركز زاد المعرفة وأرغب في الاستفسار.",
    "btn.install": "ثبّت التطبيق على هاتفك",
    "btn.installed": "تم تثبيت التطبيق ✓",
    "ios.hint":
      'لتثبيت التطبيق على آيفون: اضغط زر المشاركة ⬆️ ثم "إضافة إلى الشاشة الرئيسية"',
    "fb.title": "لم يفتح واتساب؟ انسخ طلبك وأرسله لنا:",
    "btn.copy": "انسخ نص الطلب",
    "btn.copied": "تم النسخ ✓",
    "fb.link": "فتح واتساب يدوياً",

    "alert.fill": "يرجى ملء الاسم والعنوان ورقم الهاتف!",
    "alert.next": ' تم تسجيل بياناتك — اضغط على زر "أرسل الطلب الآن" لإكمال الطلب',
    "alert.client": "الاسم",
    "alert.phone": "رقم الهاتف",
    "alert.place": "العنوان",
    "alert.service": "الخدمة",
    "alert.package": "الميزانية",
    "alert.kind": "الجهة",
    "alert.time": "موعد الاستلام",
    "alert.date": "تاريخ المناسبة",
    "alert.after": "سيصلك العرض والسعر مباشرة بعد التواصل.",

    "msg.head": "طلب خدمة جديد - مركز زاد المعرفة:",
    "msg.notes": "الكمية والتفاصيل",
    "msg.ref": "الرقم المرجعي",
    "msg.ask": "أرجو تزويدي بالعرض والسعر.",
    "msg.unset": "غير محدد",
    "msg.otherService": "طلب آخر (لم يُحدَّد)",
    "msg.otherKind": "جهة أخرى (لم تُحدَّد)",
  },

  en: {
    "doc.title": "Request a service - Zad Al-Maarifa Center",
    brand: "Zad Al-Maarifa Center",
    subBrand: "Kindergarten services",
    tagline: "<strong>20</strong> years of experience with kindergartens",
    "badge.quality": "Quality work",
    "badge.time": "On time, every time",
    "badge.price": "Unbeatable prices",
    trust:
      "Serving and founding kindergartens and supplying every kind of teaching aid — with an <strong>education specialist</strong> to follow up with you",
    "chip.1": "Kindergarten",
    "chip.2": "Primary",
    "chip.3": "Secondary",

    "label.service": "Service you need:",
    "grp.setup": "Kindergarten setup & equipment",
    "grp.print": "All kinds of printing",
    "grp.lesson": "Observation lesson prep",
    "grp.workshop": "Workshops",
    "s.setup": "Set up a complete kindergarten",
    "s.aids": "Teaching aids",
    "s.yard": "Playground equipment (local - imported)",
    "s.corners": "Learning corners",
    "s.puppet": "Complete puppet theatre",
    "s.seating": "Seating in different sizes",
    "s.ads": "Posters & flyers",
    "s.receipts": "Receipt books",
    "s.followup": "Follow-up notebooks",
    "s.coloring": "Drawing & colouring books",
    "s.invites": "Invitation cards",
    "s.bcards": "Business cards",
    "s.stamps": "Stamps",
    "s.sashes": "Sashes",
    "s.prep": "Lesson plan printing (colour - B&W) with pictures",
    "s.copies": "Photocopying",
    "s.lessonAids": "Lesson teaching aids",
    "s.songs": "Accompanying songs & chants",
    "s.certs": "Certificates & appreciation gifts",
    "s.cornerNames": "Corner name labels",
    "s.nutrition": "Nutrition materials",
    "s.rewards": "Reward cards for children",
    "s.lessonFull": "Full observation lesson package",
    "s.backdrops": "Backdrops (paper - flex - banner)",
    "s.leaflets": "Educational leaflets (print & copy)",
    "s.wsCerts": "Workshop certificates & gifts",
    "s.wsInvites": "Workshop invitation cards & letters",
    "s.wsPhotos": "Photos for the workshop title",
    "s.wsApplied": "Hands-on workshop materials",
    "s.wsFull": "Full workshop package",
    "s.consult": "Talk to the education specialist",
    "s.other": "Something else (describe it)",
    "ph.customService": "Describe what you need",

    "label.kind": "Who is ordering:",
    "k.kg": "Kindergarten",
    "k.newKg": "New kindergarten (being set up)",
    "k.basic": "Primary school",
    "k.secondary": "Secondary school",
    "k.teacher": "Teacher",
    "k.trainee": "Trainee (observation lesson)",
    "k.center": "Training centre",
    "k.ngo": "Organisation / association",
    "k.parent": "Parent",
    "k.other": "Other",
    "ph.customKind": "Describe who you are",

    "label.package": "Budget:",
    "p.eco": "Economy",
    "p.mid": "Medium",
    "p.full": "Complete",
    "p.advice": "I'd like your suggestion",

    "label.delivery": "Pick-up time:",
    "d.today": "Same day",
    "d.24h": "Within 24 hours",
    "d.48h": "Within 48 hours",
    "d.3d": "3 days",
    "d.1w": "1 week",
    "d.2w": "2 weeks",
    "d.1m": "1 month",
    "d.agree": "As agreed",
    "label.date": "Date of lesson / workshop / opening (optional):",

    "ph.name": "Your name / kindergarten or school",
    "ph.location": "City and area",
    "ph.phone": "Phone / WhatsApp number",
    "ph.notes": "Quantity and details (optional)",

    "btn.check": "Check my details",
    "btn.send": "Send request now",
    "conf.saved": "Request saved ✓",
    "conf.ref": "Reference:",

    addr: "Omdurman Al-Busta - west of Omdurman National Bank",
    slogan: "With you, we always rise",

    "wa.label": "Chat with us",
    "wa.aria": "Chat with us on WhatsApp",
    "wa.greeting":
      "Hello, I'm interested in Zad Al-Maarifa Center services and would like to ask a question.",
    "btn.install": "Install this app on your phone",
    "btn.installed": "App installed ✓",
    "ios.hint":
      'To install on iPhone: tap the Share button ⬆️ then "Add to Home Screen"',
    "fb.title": "WhatsApp didn't open? Copy your request and send it to us:",
    "btn.copy": "Copy request text",
    "btn.copied": "Copied ✓",
    "fb.link": "Open WhatsApp manually",

    "alert.fill": "Please fill in your name, address and phone number.",
    "alert.next": ' Your details are saved — press "Send request now" to finish',
    "alert.client": "Name",
    "alert.phone": "Phone",
    "alert.place": "Address",
    "alert.service": "Service",
    "alert.package": "Budget",
    "alert.kind": "Ordered by",
    "alert.time": "Pick-up time",
    "alert.date": "Event date",
    "alert.after": "You'll receive the offer and price right after we talk.",

    "msg.head": "New service request - Zad Al-Maarifa Center:",
    "msg.notes": "Quantity and details",
    "msg.ref": "Reference",
    "msg.ask": "Please send me the offer and the price.",
    "msg.unset": "not set",
    "msg.otherService": "Other request (not specified)",
    "msg.otherKind": "Other (not specified)",
  },
};

/* جمل تحفيزية لكل لغة */
const TEASERS = {
  ar: [
    "حصة المعاينة تُحسَم من أول نظرة… جهّزها معنا لتكون الأجمل.",
    "طفل اليوم يتعلّم بعينيه قبل أذنيه — وسائلنا تصنع الفرق.",
    "روضتك الجديدة؟ نؤسسها لك من الإجلاس حتى مسرح العرائس.",
    "عشرون عاماً ونحن نرافق رياض الأطفال… وبكم دوماً نرتقي.",
    "اطلب اليوم واستلم في موعدك — الدقة في المواعيد وعد لا نخلفه.",
    "شهادة تقدير صغيرة… تبقى في ذاكرة الطفل سنوات.",
    "متخصص تربوي يتابع معك خطوة بخطوة حتى يكتمل عملك.",
  ],
  en: [
    "An observation lesson is judged at first sight — let's make yours the best.",
    "Children learn with their eyes first — our teaching aids make the difference.",
    "Opening a new kindergarten? We set it up, from seating to puppet theatre.",
    "Twenty years alongside kindergartens — with you, we always rise.",
    "Order today, collect on time — punctuality is a promise we keep.",
    "A small certificate of appreciation stays in a child's memory for years.",
    "An education specialist follows up with you until your work is complete.",
  ],
};

let currentLang = "ar";
const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || key;

/* ================= تبديل اللغة ================= */
function applyLang(lang) {
  currentLang = I18N[lang] ? lang : "ar";
  let isAr = currentLang === "ar";

  document.documentElement.lang = currentLang;
  document.documentElement.dir = isAr ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.getAttribute("data-i18n-html"));
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-i18n-ph"));
  });
  document.querySelectorAll("[data-i18n-label]").forEach((el) => {
    el.label = t(el.getAttribute("data-i18n-label"));
  });

  let wa = document.getElementById("waFloat");
  if (wa) {
    wa.href =
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" +
      encodeURIComponent(t("wa.greeting"));
    wa.setAttribute("aria-label", t("wa.aria"));
  }

  document.title = t("doc.title");
  document.getElementById("langToggle").textContent = isAr ? "EN" : "ع";

  try {
    localStorage.setItem("lang", currentLang);
  } catch (e) {
    /* الوضع الخاص قد يمنع التخزين */
  }

  startTeasers();
}

/* ================= قراءة بيانات الطلب ================= */
function textOf(selectId) {
  let el = document.getElementById(selectId);
  return el.options[el.selectedIndex].text.trim();
}

function getServiceName() {
  let serviceSelect = document.getElementById("service");
  if (serviceSelect.value === "other") {
    return (
      document.getElementById("customService").value.trim() ||
      t("msg.otherService")
    );
  }
  return textOf("service");
}

function getKindName() {
  let kindSelect = document.getElementById("kind");
  if (kindSelect.value === "other") {
    return (
      document.getElementById("customKind").value.trim() || t("msg.otherKind")
    );
  }
  return textOf("kind");
}

function getOrderDetails() {
  return {
    service: getServiceName(),
    package: textOf("package"),
    kind: getKindName(),
    deliveryTime: textOf("deliveryTime"),
    eventDate: document.getElementById("eventDate").value,
    name: document.getElementById("name").value.trim(),
    location: document.getElementById("location").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    notes: document.getElementById("notes").value.trim(),
  };
}

/* إظهار حقل الكتابة اليدوية عند اختيار "طلب آخر" */
function updateService() {
  let serviceSelect = document.getElementById("service");
  let customService = document.getElementById("customService");
  customService.style.display =
    serviceSelect.value === "other" ? "block" : "none";
  if (serviceSelect.value === "other") customService.focus();
}

/* إظهار حقل الكتابة اليدوية عند اختيار "جهة أخرى" */
function updateKind() {
  let kindSelect = document.getElementById("kind");
  let customKind = document.getElementById("customKind");
  customKind.style.display = kindSelect.value === "other" ? "block" : "none";
  if (kindSelect.value === "other") customKind.focus();
}

/* ================= الجمل التحفيزية ================= */
let teaserTimer = null;

function startTeasers() {
  let el = document.getElementById("teaser");
  if (!el) return;
  if (teaserTimer) clearInterval(teaserTimer);

  let list = TEASERS[currentLang];
  let i = Math.floor(Math.random() * list.length);
  el.textContent = list[i];
  el.classList.add("show");

  teaserTimer = setInterval(() => {
    el.classList.remove("show");
    setTimeout(() => {
      i = (i + 1) % list.length;
      el.textContent = list[i];
      el.classList.add("show");
    }, 600);
  }, 5000);
}

/* ================= الرقم المرجعي ================= */
/* غير تسلسلي: تاريخ + رموز عشوائية
   (لا يكشف عدد الطلبات ولا يمكن مقارنته بطلب آخر) */
function generateOrderCode() {
  let d = new Date();
  let yy = String(d.getFullYear()).slice(2);
  let mm = String(d.getMonth() + 1).padStart(2, "0");
  let dd = String(d.getDate()).padStart(2, "0");

  const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // بدون أحرف تلتبس بالأرقام
  let rand = "";
  for (let i = 0; i < 4; i++) {
    rand += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
  }

  return `ZM-${yy}${mm}${dd}-${rand}`;
}

/* ================= إرسال الطلب ================= */
function submitOrder() {
  let o = getOrderDetails();

  if (o.name === "" || o.phone === "" || o.location === "") {
    alert(t("alert.fill"));
    return;
  }

  document.getElementById("orderNumber").textContent = generateOrderCode();
  document.getElementById("orderConfirmation").style.display = "block";

  alert(
    `${t("alert.next")}\n\n` +
      ` ${t("alert.client")}: ${o.name}\n` +
      ` ${t("alert.phone")}: ${o.phone}\n` +
      ` ${t("alert.place")}: ${o.location}\n` +
      ` ${t("alert.service")}: ${o.service}\n` +
      ` ${t("alert.kind")}: ${o.kind}\n` +
      ` ${t("alert.package")}: ${o.package}\n` +
      ` ${t("alert.time")}: ${o.deliveryTime}\n` +
      (o.eventDate ? ` ${t("alert.date")}: ${o.eventDate}\n` : "") +
      `\n ${t("alert.after")}`
  );
}

function buildMessage(o) {
  let ref = document.getElementById("orderNumber").textContent || t("msg.unset");

  return (
    `${t("msg.head")}\n\n` +
    ` ${t("alert.service")}: ${o.service}\n` +
    ` ${t("alert.kind")}: ${o.kind}\n` +
    ` ${t("alert.package")}: ${o.package}\n` +
    ` ${t("alert.time")}: ${o.deliveryTime}\n` +
    (o.eventDate ? ` ${t("alert.date")}: ${o.eventDate}\n` : "") +
    ` ${t("alert.client")}: ${o.name}\n` +
    ` ${t("alert.place")}: ${o.location}\n` +
    ` ${t("alert.phone")}: ${o.phone}\n` +
    (o.notes ? ` ${t("msg.notes")}: ${o.notes}\n` : "") +
    ` ${t("msg.ref")}: ${ref}\n\n` +
    `${t("msg.ask")}`
  );
}

/* خطة بديلة: إذا منع المتصفح فتح واتساب، نعرض نص الطلب
   مع زر نسخ ورابط مباشر حتى لا يضيع العميل */
function showFallback(message, whatsappURL) {
  let box = document.getElementById("fallbackBox");
  document.getElementById("fallbackText").value = message;
  document.getElementById("waLink").href = whatsappURL;
  box.style.display = "block";
  box.scrollIntoView({ behavior: "smooth", block: "center" });
}

function sendWhatsAppNotification(details) {
  let message = buildMessage(details);
  let whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;

  let win = null;
  try {
    win = window.open(whatsappURL, "_blank");
  } catch (e) {
    win = null;
  }

  // المتصفح حجب النافذة أو لا يوجد واتساب على الجهاز
  if (!win || win.closed || typeof win.closed === "undefined") {
    showFallback(message, whatsappURL);
  }
}

/* ================= التشغيل ================= */
document.addEventListener("DOMContentLoaded", function () {
  // العربية هي الافتراضية دائماً — ولا تتغير إلا إذا بدّلها العميل بنفسه
  let saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch (e) {
    saved = null;
  }
  applyLang(saved || "ar");

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLang(currentLang === "ar" ? "en" : "ar");
  });

  updateService();
  updateKind();

  // زر نسخ نص الطلب
  let copyBtn = document.getElementById("copyBtn");
  copyBtn.addEventListener("click", () => {
    let field = document.getElementById("fallbackText");
    let done = () => {
      copyBtn.textContent = t("btn.copied");
      setTimeout(() => (copyBtn.textContent = t("btn.copy")), 2500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(field.value).then(done, () => {
        field.select();
        document.execCommand("copy");
        done();
      });
    } else {
      field.select();
      field.setSelectionRange(0, 99999); // للأجهزة المحمولة
      document.execCommand("copy");
      done();
    }
  });

  document.getElementById("orderButton").addEventListener("click", () => {
    let o = getOrderDetails();

    if (o.name === "" || o.phone === "" || o.location === "") {
      alert(t("alert.fill"));
      return;
    }

    // إنشاء رقم مرجعي تلقائياً إذا لم يضغط العميل على "التأكد من البيانات"
    if (!document.getElementById("orderNumber").textContent) {
      submitOrder();
    }

    sendWhatsAppNotification(o);
  });
});

/* =========================================================
   تثبيت التطبيق على شاشة الهاتف (PWA)
   ========================================================= */

/* تسجيل الـ Service Worker ليعمل التطبيق بدون إنترنت */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      /* يفشل التسجيل عند فتح الملف محلياً بـ file:// وهذا طبيعي */
    });
  });
}

let deferredPrompt = null;

/* أندرويد وكروم: المتصفح يخبرنا أن التطبيق قابل للتثبيت */
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  let btn = document.getElementById("installBtn");
  if (btn) btn.style.display = "block";
});

/* بعد اكتمال التثبيت */
window.addEventListener("appinstalled", () => {
  deferredPrompt = null;
  let btn = document.getElementById("installBtn");
  if (btn) {
    btn.textContent = t("btn.installed");
    setTimeout(() => (btn.style.display = "none"), 2500);
  }
});

document.addEventListener("DOMContentLoaded", function () {
  let btn = document.getElementById("installBtn");
  let hint = document.getElementById("iosHint");

  // هل يعمل التطبيق مثبّتاً بالفعل؟ عندها لا داعي لأي زر
  let standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  // أجهزة أبل لا تدعم التثبيت التلقائي، فنعرض لها الإرشادات
  let isIOS =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (standalone) {
    if (btn) btn.style.display = "none";
    if (hint) hint.style.display = "none";
  } else if (isIOS && hint) {
    hint.style.display = "block";
  }

  if (btn) {
    btn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      btn.style.display = "none";
    });
  }
});

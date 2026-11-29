// ===================== إعدادات النظام =====================
// مدير الفرع يقدر يعدّل كل ده من داخل التطبيق (⚙️ الإعدادات)
self.APP_CONFIG = {
  appName: "متابعة التكليفات",
  orgName: "الهيئة العامة للتأمين الصحي — فرع المنيا",

  // أول حساب مدير (لازم يتطابق مع firestore.rules) — الباقي يتعيّنوا من تبويب الفريق
  managerEmails: ["samehmaged304@gmail.com"],

  // إدارات فرع الهيئة العامة للتأمين الصحي — قابلة للتعديل من الإعدادات
  departmentGroups: {
    "الإدارات الطبية والفنية": [
      "الشئون الطبية",
      "العيادات الشاملة",
      "المستشفيات",
      "المكتب الفني",
      "الصيدلة",
      "التموين الطبي",
      "المعامل والأشعة",
      "الجهات المتعاقدة والعلاج بالخارج",
      "اللجان الطبية",
      "التأمين الصحي على الطلاب",
      "الجودة وسلامة المرضى",
      "مكافحة العدوى",
      "التمريض",
      "المتابعة والتقييم"
    ],
    "الإدارات الإدارية والمساندة": [
      "الشئون الإدارية",
      "شئون العاملين والموارد البشرية",
      "الشئون المالية",
      "الاشتراكات والإيرادات",
      "المشتريات والمخازن",
      "الشئون القانونية",
      "المراجعة الداخلية",
      "نظم المعلومات والتحول الرقمي",
      "الصيانة والشئون الهندسية",
      "خدمة المنتفعين والشكاوى",
      "العلاقات العامة والإعلام",
      "التدريب",
      "الأمن"
    ]
  },

  scores: { beforeD1: 100, beforeD2: 85, beforeD3: 70, lateStart: 50, latePerDay: 10 },
  defaultDueDays: [1, 3, 5],

  // Firebase Console > Project settings > Your apps > Web
  firebase: {
    apiKey: "AIzaSyAgeuHPTp8qjfuOv0DG1j4IW-pphIH1yYI",
    authDomain: "hio-ins-minya-tasks.firebaseapp.com",
    projectId: "hio-ins-minya-tasks",
    storageBucket: "hio-ins-minya-tasks.firebasestorage.app",
    messagingSenderId: "746520989229",
    appId: "1:746520989229:web:1ebbc15cf16cfb6700f2a4"
  },
  vapidKey: "BHp_6PmrOL5EJTxYd_IM9TFIo43SlT4S7LAgEaGVSwhnqAwyVZe3e3aSG_FMbEJEaZ6a2ePJu_TBhi2giy9CljI",
  apkUrl: "",
  recaptchaSiteKey: ""
};
self.APP_CONFIG.departments = Object.values(self.APP_CONFIG.departmentGroups).flat();

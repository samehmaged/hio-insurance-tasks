# متابعة التكليفات — الهيئة العامة للتأمين الصحي، فرع المنيا

تصميم وتطوير: د. سامح ماجد صابر — Viral Dream Production

- **لينك النظام:** https://samehmaged.github.io/hio-insurance-tasks/
- **قاعدة البيانات:** Firebase project `hio-ins-minya-tasks` (حساب samehmaged304@gmail.com)
- **أول حساب مدير:** samehmaged304@gmail.com — يعمل "حساب جديد" من صفحة الدخول بالإيميل ده ويبقى مدير تلقائيًا.
  بعد كده من تبويب **الفريق** يقدر يعيّن مدير الفرع ونائبه بأي إيميل.

## كل الإعدادات من جوه التطبيق (⚙️)
اسم الجهة، الإدارات، درجات التقييم، المواعيد الافتراضية، لينك الـ APK، مفتاح reCAPTCHA.

## إشعارات الموبايل وهو مقفول (اختياري)
1. Firebase Console ← Project settings ← Service accounts ← Generate new private key.
2. GitHub ← الـ repo ← Settings ← Secrets and variables ← Actions ← New repository secret
   الاسم: `FIREBASE_SERVICE_ACCOUNT` — القيمة: محتوى ملف الـ JSON كله.

## أندرويد (APK)
pwabuilder.com ← لينك النظام ← Android ← Download، ارفعه على Drive وحط اللينك في الإعدادات.

## آيفون
Safari ← مشاركة ← "إضافة إلى الشاشة الرئيسية".

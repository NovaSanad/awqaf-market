# سوق الأوقاف — Awqaf Market

B2B سوق قطع غيار الموبايل لمحلات مجمع الأوقاف، كفر الشيخ.
عربي RTL · موبايل 360 · PWA · Firebase (Auth + Firestore).

Live: https://novasanad.github.io/awqaf-market/

## الملفات

| ملف | وظيفته |
| --- | --- |
| `index.html` | الهيكل |
| `styles.css` | نظام التصميم + المظاهر (أسود/غامق/فاتح، خلفيات، لون أساسي) |
| `app.js` | الشاشات والراوتر |
| `data.js` | كل التعامل مع Firebase (Auth + Firestore) |
| `firebase-config.js` | إعدادات المشروع + ملاحظة الدومين والسيرفر |
| `firestore.rules` | قواعد الأمان المنشورة على Firebase |
| `system.html` | صفحة نظام الألوان والخطوط |
| `sw.js` + `manifest.webmanifest` | PWA (تثبيت + عمل أوفلاين) |

## الدومين والسيرفر

مفيش سيرفر مدفوع ومفيش استضافة مدفوعة. التطبيق ثابت على GitHub Pages،
والبيانات على Firebase (الخطة المجانية).

لما تشتري دومين بعدين: وجّه الدومين على نفس GitHub Pages
(Settings → Pages → Custom domain)، وضيف الدومين في
Firebase → Authentication → Settings → Authorized domains.
البيانات كلها بتفضل مكانها — مفيش نقل ولا فقد.

## المجموعات في Firestore

- `shops/{uid}`: name, phone, floor, unit, location, type, status (pending/active/blocked),
  subscriptionStatus (trial/active/expired), trialStartDate, trialEndDate, lastPaymentDate, paidAmount
- `products/{id}`: shopId, part, partName, model, price, qty, cond (original/copy), photo
- `orders/{id}`: fromShopId, fromShopName, toShopId, toShopName, productId, part, partName, model,
  price, qty, total, paymentType (cash/account/partial), paidAmount, remainingAmount, status
- `config/theme`: mode, background, primary
- `config/admin`: uid (الأدمن الوحيد)

## الخزنة

الخزنة مش جدول مخزّن — بتتحسب من الأوردرات اللي المحل مسموح له يقراها بس
(قواعد Firestore بتمنع أي محل يقرا أوردر مش طرف فيه). فمحل ما يقدرش يشوف فلوس محل تاني.

## الأدمن

أول مرة تفتح `#/admin` هتعمل باسورد الأدمن بنفسك. الباسورد بيتحفظ مشفّر في
Firebase Auth، والكود مفيهوش أي باسورد. `config/admin` بيحفظ uid الأدمن بس.

## التجربة المجانية

عند إنشاء الحساب: `trialStartDate` = النهاردة، `trialEndDate` = +30 يوم،
`subscriptionStatus` = trial. لما تنتهي من غير دفع، الحالة تتحول expired
وقطع المحل تختفي من البحث — والبيانات بتفضل زي ما هي.

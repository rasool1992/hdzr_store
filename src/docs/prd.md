---

# 📄 PRD — SaaS E-commerce Platform (MVP v1)

## 1. 🎯 الهدف (Objective)

بناء منصة SaaS تمكّن التجار من:

* إنشاء متجر إلكتروني خلال دقائق
* عرض منتجاتهم
* استقبال الطلبات بدون تسجيل
* إدارة الطلبات والمخزون عبر Dashboard
* تخصيص ألوان وهوية المتجر بسهولة

---

## 2. 👤 المستخدمون (Users)

### 1. التاجر (Merchant)

- يمتلك متجر
- يدير المنتجات والطلبات
- يخصص الشكل

### 2. الزبون (Customer)

- يتصفح المنتجات
- يضيف للسلة
- يطلب بدون تسجيل

---

## 3. 🧱 نطاق المنتج (Scope)

## يتكون من:

### A. Storefront (واجهة الزبون)

### B. Dashboard (لوحة التاجر)

### C. SaaS Layer (تعدد المتاجر + إعدادات)

---

# 4. 🛍️ Storefront Requirements

## 4.1 عرض المنتجات

- عرض Grid/List
- صور + اسم + سعر
- حالة المخزون:
  - متوفر
  - غير متوفر

---

## 4.2 صفحة المنتج

- صور متعددة
- وصف
- السعر
- زر:
  - إضافة للسلة
  - أو شراء مباشر

---

## 4.3 السلة (Cart)

- إضافة / حذف / تعديل الكمية
- عرض الإجمالي
- خيارات:
  - إكمال الطلب
  - متابعة التسوق

---

## 4.4 Checkout (بدون تسجيل)

- إدخال:
  - الاسم
  - رقم الهاتف (إجباري)
  - ملاحظات

- إرسال الطلب

---

## 4.5 إرسال الطلب

- تخزين في النظام
- إرسال (مثلاً WhatsApp)

---

## 4.6 حالة المتجر

- مفتوح
- مغلق
- رسالة مخصصة عند الإغلاق

---

## 4.7 التخصيص (Branding)

- شعار
- اسم المتجر
- ألوان

---

# 5. 🧑‍💼 Dashboard Requirements

## 5.1 إدارة المنتجات

- إضافة / تعديل / حذف
- صور
- سعر
- كمية (inventory)
- حالة التوفر

---

## 5.2 إدارة الطلبات

- عرض قائمة الطلبات
- تفاصيل الطلب
- تغيير الحالة:

### حالات الطلب:

- Pending
- Confirmed
- Preparing
- Delivered
- Cancelled

---

## 5.3 إدارة المخزون

- تعديل الكمية
- تنبيه لاحقًا (ليس في MVP)

---

## 5.4 إعدادات المتجر

- اسم
- شعار
- رقم الهاتف
- WhatsApp
- حالة المتجر
- العملة

---

## 5.5 تخصيص الثيم

- اختيار الألوان الأساسية
- تطبيق مباشر على المتجر

---

# 6. 🧠 SaaS / Multi-Store

## 6.1 دعم تعدد المتاجر

- كل متجر لديه:
  - بيانات مستقلة
  - منتجات مستقلة
  - طلبات مستقلة

---

## 6.2 الوصول

- URL:
  - `/store/{store-name}` (MVP)

- لاحقًا:
  - subdomain

---

# 7. 🎨 Design System (Material 3 - 2026)

## ملاحظة مهمة (كما ذكرت أنت):

> ❗ لا يتم استخدام `background` كـ role
> يتم الاعتماد على surface system

---

## 7.1 يجب الالتزام بـ:

- Material 3 **أحدث نسخة (2026)**
- استخدام Color Roles وليس ألوان مباشرة

---

## 7.2 Color Roles الأساسية:

- primary

- on-primary

- secondary

- on-secondary

- tertiary

- on-tertiary

- surface

- surface-container

- surface-container-high

- surface-container-low

- on-surface

- on-surface-variant

- outline

- outline-variant

- error

- on-error

---

## 7.3 لا يستخدم:

- ❌ background (deprecated conceptually في M3 الجديد)
- ❌ ألوان مباشرة مثل blue-500

---

## 7.4 Themes

- Light mode
- Dark mode
- لكل متجر Theme خاص

---

# 8. 🧪 UX Requirements

- RTL + LTR
- Arabic + English
- تصميم بسيط مناسب لكبار السن
- أزرار واضحة
- لا تعقيد في الطلب

---

# 9. ⚙️ Technical Constraints

## Frontend:

- Vue 3
- Vite
- Pinia
- Vue Router

---

## Styling:

- Tailwind CSS
- CSS Variables
- Design Tokens (Material 3)

---

## Architecture:

- Feature-based
- فصل:
  - storefront
  - dashboard
  - shared

---

## Backend:

- API خارجي (غير ضمن هذا النطاق)

---

## Hosting:

- Shared Hosting
- Build → static files

---

# 10. 🚫 Out of Scope (MVP)

- Online Payment
- Auth متقدم
- تقارير متقدمة
- تعدد الفروع الكامل
- AI
- Notifications

---

# 11. 📈 Success Metrics

- عدد المتاجر المنشأة
- عدد الطلبات
- أول عميل يدفع
- وقت إنشاء متجر < 15 دقيقة

---

# 12. 🚀 MVP Definition

المشروع يعتبر جاهز للبيع إذا:

- التاجر يستطيع:
  - إضافة منتجات
  - استلام طلبات

- الزبون يستطيع:
  - التصفح
  - الطلب بدون تسجيل

- الثيم قابل للتغيير
- النظام يعمل على shared hosting

---

# 🔥 ملاحظتي كخبير (مهمة جدًا)

أنت الآن تبني:

> **Commercial-ready MVP**

وليس مجرد تجربة

---

## أهم شيء تحافظ عليه:

- بساطة النظام
- وضوح UI
- سرعة التنفيذ

---

## أهم شيء لا تفعله:

- لا تضف Features كثيرة الآن
- لا تعقد المخزون
- لا تبني نظام فروع كامل الآن

---

# ✅ الخطوة التالية

إذا تريد نكمل بشكل احترافي:

أبني لك:

### 1. Architecture Structure (Vue)

### 2. Feature Breakdown لكل جزء

### 3. Naming conventions (مثل Flutter Clean Arch لكن للويب)

### 4. Design Tokens (Material 3 جاهزة للاستخدام)

قلّي:

> "ابدأ بالـ Architecture"

وأبني لك الهيكل كامل بطريقة تناسب مشروع SaaS حقيقي.

# Featured Categories Architecture

## Purpose

تمكين المستخدم من الوصول السريع إلى نوع المنتجات الذي يبحث عنه، عبر عرض الفئات الرئيسية داخل الصفحة الرئيسية بشكل واضح وبسيط.

يساعد هذا القسم على:

- تقليل الوقت للوصول للمنتج
- تحسين تجربة التصفح
- توجيه المستخدم بسرعة

---

## Placement

هذا القسم خاص بصفحة Home، لذلك مكانه داخل:

src/storefront/features/home/

ولا يوضع داخل `layout` لأنه لا يُستخدم في جميع الصفحات.

---

## File Structure

src/storefront/features/home/
components/
featured-categories/
FeaturedCategoriesSection.vue
CategorySectionHeader.vue
CategoryList.vue
CategoryCard.vue

---

## Components Breakdown

### FeaturedCategoriesSection

المكوّن الرئيسي للقسم.

المسؤوليات:

- استقبال بيانات الفئات
- إدارة الحالات:
  - loading
  - default
  - empty
  - error
- عرض العنوان عبر `CategorySectionHeader`
- تمرير الفئات إلى `CategoryList`

---

### CategorySectionHeader

المسؤوليات:

- عرض عنوان القسم مثل:
  - "تصفح حسب الفئة"
  - "الفئات"
- عرض وصف قصير (اختياري)
- يمكن لاحقًا إضافة زر "عرض الكل"

---

### CategoryList

المسؤوليات:

- ترتيب الفئات بصريًا

Desktop:

- Grid أو صف أفقي

Mobile:

- Horizontal scroll (أفضل)
- أو Grid مصغر

مهم:

- لا يحتوي business logic
- فقط مسؤول عن layout

---

### CategoryCard

يمثل فئة واحدة.

المحتوى:

- صورة أو Icon
- اسم الفئة
- عدد المنتجات (اختياري)

السلوك:

- الضغط:
  → يفتح صفحة المنتجات مفلترة حسب الفئة

---

## Data Structure

كل فئة يجب أن تحتوي على:

id
name
slug
image? // اختياري
icon? // اختياري
productsCount? // اختياري

---

## States

### Loading

- عرض Skeleton Cards

### Default

- عرض الفئات بشكل طبيعي

### Empty

- إخفاء القسم بالكامل

### Error

- التوصية:
  - إخفاء القسم بدل عرض رسالة مزعجة

---

## Feature Relations

### home

- يمتلك القسم لأنه جزء من الصفحة الرئيسية

### products / categories

- مصدر بيانات الفئات

### theme

تحديد الألوان عبر Material 3 roles:

- surface
- surface-container
- on-surface
- outline-variant
- primary

### localization

- ترجمة عنوان القسم
- ترجمة أسماء الفئات
- دعم RTL / LTR

---

## Layout Behavior

### Desktop

- Grid: 4–6 عناصر في الصف

### Mobile

- Horizontal scroll (أفضل UX)
- أو Grid: 2 عناصر في الصف

---

## Design Notes (Material 3 - 2026)

- الخلفية: surface
- الكروت: surface-container
- النص: on-surface
- hover:
  - elevation خفيف
  - أو highlight بسيط

---

## UX Notes

- عدد الفئات:
  - 4 إلى 8 كحد أقصى
- لا تعرض عدد كبير
- الهدف: توجيه المستخدم بسرعة

---

## Constraints (MVP)

لا يدعم:

- nested categories
- filters داخل Home
- إدارة الفئات من Dashboard

يدعم فقط:

- فئات رئيسية
- navigation بسيط

---

## Important Rules

- لا تجعل CategoryCard في shared الآن
- لا تضف logic معقد داخل CategoryList
- لا تستخدم ألوان مباشرة
- التزم بـ design-foundation-spec

---

## Future Enhancements

- عرض فئات فرعية داخل صفحة الفئة
- ترتيب الفئات حسب الاستخدام
- صور ديناميكية
- ربط Dashboard

---

## Summary

- القسم داخل `home feature`
- بسيط وواضح
- قابل للتوسعة
- الهدف: تسريع الوصول للمنتجات وليس عرض تفاصيل كثيرة

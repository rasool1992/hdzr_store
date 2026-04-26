---

# 📄 Home Page Spec (MVP)

## 🎯 1. الهدف من الصفحة (Purpose)

الصفحة الرئيسية هي أول نقطة دخول للزبون، وهدفها:

* تعريفه بسرعة بالمتجر
* تمكينه من الوصول للمنتجات فورًا
* دفعه لبدء التصفح أو الشراء
* بناء ثقة أولية

---

## 👤 2. أهداف المستخدم (User Goals)

عند دخول الصفحة، المستخدم يريد:

- فهم ماذا يبيع المتجر
- رؤية منتجات بسرعة
- الوصول لفئة أو منتج معين
- البدء بالشراء بدون تعقيد

---

## 💼 3. أهداف المشروع (Business Goals)

- عرض المنتجات بأسرع وقت ممكن
- زيادة احتمالية إضافة للسلة
- تقليل الوقت للوصول للمنتج
- دعم طلب بدون تسجيل

---

# 🧱 4. أقسام الصفحة (Sections)

## الترتيب المعتمد:

1. Header
2. Hero (يدعم Slider)
3. Featured Categories (اختياري حسب المتجر)
4. Featured Products
5. Trust Section (لماذا تشتري منا)
6. Contact / WhatsApp CTA
7. Footer

---

# 🧠 5. وصف كل قسم (High-Level)

## 1. Header

## Header (Storefront)

### Purpose

توفير تنقل سريع وواضح داخل المتجر، مع إبراز هوية المتجر وإتاحة الوصول السريع للسلة والبحث.

---

### Layout (Desktop - RTL)

#### Right Side

- Logo
- Store Name
- الضغط عليهما يعيد إلى الصفحة الرئيسية

#### Center

Navigation Links:

- الرئيسية
- المنتجات
- الفئات (Dropdown مستوى واحد فقط)
- تواصل (ينتقل إلى صفحة مستقلة Contact Page)

#### Left Side

- Search Field (ظاهر)
- Language Switch (AR | EN)
- Theme Toggle (Light / Dark)
- Cart Icon

---

### Categories Behavior

- Dropdown بسيط (مستوى واحد)
- يعرض الفئات الرئيسية فقط
- بدون nested dropdown
- الضغط على أي فئة يفتح صفحة الفئة

---

### Search

- حقل بحث واضح في Desktop
- يسمح بالبحث السريع عن المنتجات

---

### Cart

- أيقونة واضحة
- يفتح صفحة Cart مستقلة

#### States:

- Empty: بدون badge
- With items: يظهر badge بعدد العناصر

---

### Language Switch

- نص واضح (AR | EN)
- يغير اتجاه الصفحة RTL / LTR

---

### Theme Toggle

- زر بسيط (icon)
- يبدل بين Light و Dark

---

### Mobile Layout

#### Top Bar

- Logo / Store Name
- Search Icon
- Cart Icon
- Menu Button (Hamburger)

#### Menu Content

- الرئيسية
- المنتجات
- الفئات
- تواصل
- Language Switch
- Theme Toggle

---

### Behavior

- Header يكون Sticky
- يبقى ظاهر أثناء التمرير
- عند scroll يظهر فصل بصري خفيف (shadow أو divider)

---

### Design Notes (Material 3 - 2026)

- الخلفية: surface أو surface-container
- النص: on-surface
- الحدود: outline-variant
- لا يتم استخدام background كـ role
- التصميم بسيط وواضح

---

### UX Notes

- مناسب لكبار السن:
  - أزرار واضحة
  - نصوص مفهومة
- لا يحتوي على عناصر معقدة
- لا يحتوي على login أو profile في MVP

---

## 2. Hero Section (Slider Mode)

## Hero Section

### Purpose

عرض محتوى بارز في أعلى الصفحة يساعد المستخدم على:

- فهم ما يقدمه المتجر بسرعة
- الوصول إلى منتجات أو عروض مهمة
- بدء التصفح أو الشراء مباشرة

---

### Structure

Hero يدعم وضعين (Modes):

1. Slider Mode (الافتراضي)
2. Static Mode (اختياري للتاجر)

في MVP:

- يتم استخدام Slider Mode مع إمكانية التبديل لاحقًا

---

### Slider Mode

#### Content

كل Slide يمكن أن يحتوي على:

- صورة (منتج أو بانر)
- عنوان رئيسي (Title)
- وصف قصير (اختياري)
- زر CTA:
  - عرض المنتج
  - تصفح المنتجات
  - مشاهدة العرض

---

### Slide Types (Flexible for SaaS)

كل Slide يمكن أن يمثل:

- منتج واحد (Product Highlight)
- مجموعة منتجات (مثلاً: الأكثر مبيعًا)
- عرض خاص (Promotion)
- رسالة عامة (Brand message)

---

### Constraints (مهم جدًا)

- عدد السلايدات: 1 إلى 3 فقط
- لا يُسمح بعدد كبير لتجنب الإرباك
- لا يعتمد المستخدم على السلايدر فقط → يجب وجود منتجات أسفله مباشرة

---

### Interaction

#### Desktop

- يمكن التنقل:
  - بالسحب (اختياري)
  - بأسهم (Prev / Next)
- إمكانية وجود Indicators (dots)

#### Mobile

- السحب (Swipe) هو الأساس
- دعم اللمس بشكل كامل

---

### Auto Play

- ممكن أن يكون مفعّل أو لا
- إذا مفعّل:
  - يجب أن يكون بطيء (غير مزعج)
  - يتوقف عند تفاعل المستخدم

---

### CTA (Call to Action)

كل Slide يجب أن يحتوي زر واضح:

أمثلة:

- "تصفح الآن"
- "عرض المنتج"
- "شاهد العرض"

👉 لا يوجد Slide بدون هدف

---

### Layout

#### Desktop

- عرض كامل (Full Width)
- ارتفاع متوسط (ليس كبير جدًا)
- النص فوق الصورة أو بجانبها حسب التصميم

#### Mobile

- ارتفاع أقل
- النص يكون واضح ومقروء
- الأزرار كبيرة وسهلة الضغط

---

### Visual Hierarchy

- الصورة هي العنصر الأساسي
- العنوان واضح
- CTA بارز
- لا يوجد ازدحام

---

### Behavior

- أول Slide هو الأهم (لأن المستخدم غالبًا لن يرى البقية)
- الانتقال بين السلايدات يكون ناعم وبسيط
- لا يوجد animation مبالغ

---

### Design Notes (Material 3 - 2026)

- الخلفية: تعتمد على surface أو image overlay
- النص: on-surface أو on-primary حسب التصميم
- CTA:
  - primary
  - أو secondary حسب السياق

- لا يتم استخدام background role
- استخدام surface layering إذا كان هناك overlay

---

### Accessibility

- النص واضح فوق الصور
- التباين جيد
- الأزرار كبيرة وسهلة الضغط

---

### UX Notes

- لا يعتمد على السلايدر فقط لعرض المنتجات
- يجب أن يأتي بعده مباشرة:
  - Featured Products أو Categories

- مناسب لكل أنواع المتاجر:
  - إلكترونيات
  - خضار
  - منتجات عامة

---

### Future Considerations (ليس في MVP)

- إدارة السلايدر من Dashboard
- ترتيب السلايدات
- تحديد نوع كل Slide
- ربطه بالمنتجات مباشرة

---

## 3. Featured Categories

- عرض فئات رئيسية
- يساعد المستخدم يختصر الوقت

👉 يمكن إخفاؤه إذا المتجر بسيط

## Categories Section

### Purpose

تمكين المستخدم من الوصول السريع إلى نوع المنتجات الذي يبحث عنه، بدون الحاجة لتصفح كل المنتجات.

يساعد هذا القسم على:

- تقليل الوقت للوصول للمنتج
- تحسين تجربة التصفح
- تنظيم المتجر بصريًا

---

### Position in Page

يوضع:

- بعد Hero مباشرة  
  أو
- بعد Featured Products (حسب التصميم)

👉 في MVP أوصي:

- بعد Hero مباشرة إذا كان المتجر يحتوي فئات متعددة

---

### Content

- عرض مجموعة من الفئات الرئيسية (Categories)
- كل فئة تمثل نوع منتجات

أمثلة:

- لابتوبات
- طابعات
- ملحقات

أو:

- خضروات
- فواكه
- أعشاب

---

### Section Title

عنوان واضح:

- "الفئات"
- أو "تصفح حسب الفئة"

---

### Layout

#### Desktop

- Grid أو Horizontal list
- 4 إلى 6 عناصر في الصف

---

#### Mobile

- Scroll أفقي (Horizontal scroll)
  أو
- Grid 2 لكل صف

👉 أفضل:

- Scroll أفقي للموبايل (أسهل وأخف)

---

### Category Card Structure

كل عنصر يحتوي على:

1. صورة (Icon أو Image)
2. اسم الفئة
3. (اختياري) عدد المنتجات

---

### Interaction

- الضغط على الفئة:
  → يفتح صفحة المنتجات مفلترة حسب الفئة

---

### States

#### Default

- عرض الفئات بشكل طبيعي

---

#### Loading

- Skeleton items

---

#### Empty

- إخفاء القسم بالكامل (لا نعرضه إذا لا توجد فئات)

---

### Behavior

- لا يحتوي على dropdown
- لا يحتوي على مستويات متداخلة

👉 فقط:

> فئات رئيسية → تقود إلى صفحة الفئة

---

### Design Notes (Material 3 - 2026)

- الخلفية:
  - surface

- الكروت:
  - surface-container أو surface-container-low

- النص:
  - on-surface

- عند hover:
  - elevation خفيف
  - أو highlight بسيط

---

### Visual Hierarchy

1. الصورة
2. اسم الفئة

---

### UX Notes

- يجب أن تكون الفئات:
  - واضحة
  - بسيطة
  - غير كثيرة

- لا تعرض:
  - أكثر من 6–8 فئات

- هذا القسم اختياري:
  - إذا المتجر بسيط يمكن إخفاؤه

---

### Constraints (MVP)

- بدون:
  - nested categories
  - filters داخل الهوم

- فقط:
  - navigation سريع

---

### Future Enhancements

- عرض فئات فرعية داخل صفحة الفئة
- صور ديناميكية
- ترتيب حسب الأكثر استخدامًا

---

## 4. Featured Products

- أهم جزء فعلي في الصفحة
- Grid منتجات
- Product Cards

## Product Card

### Purpose

تمثيل منتج واحد بشكل مختصر داخل القوائم (Home, Products, Slider)، مع تمكين المستخدم من:

- فهم المنتج بسرعة
- رؤية السعر والتوفر
- اتخاذ قرار سريع (عرض التفاصيل أو إضافة للسلة)

---

### Usage Contexts

يُستخدم في:

- الصفحة الرئيسية (Featured Products)
- صفحة المنتجات (Product List)
- داخل Hero (إذا كان يعرض منتجات)
- أي قسم يعرض قائمة منتجات

---

### Structure

يتكون Product Card من العناصر التالية:

1. Product Image
2. Product Name
3. Price
4. Availability Status (اختياري)
5. Actions:
   - View Details
   - Add to Cart

---

### Layout

#### Desktop

- Card عمودي (Vertical)
- نسبة الصورة ثابتة (square أو 4:5)
- العناصر مرتبة:
  - الصورة في الأعلى
  - المعلومات أسفلها
  - الأزرار في الأسفل

#### Mobile

- نفس الترتيب
- العناصر مضغوطة قليلاً
- الأزرار أكبر وأسهل للنقر

---

### Elements Details

#### 1. Product Image

- صورة واضحة
- تغطي كامل عرض الكارد
- fallback في حال عدم وجود صورة

---

#### 2. Product Name

- نص قصير (1–2 سطر)
- لا يُسمح بنص طويل جدًا
- overflow يتم قطعه (ellipsis)

---

#### 3. Price

- واضح وبارز
- العملة حسب إعدادات المتجر

اختياري لاحقًا:

- سعر قديم + سعر جديد (خصم)

---

#### 4. Availability

حالتان:

- In Stock:
  - لا حاجة لإظهار شيء واضح
- Out of Stock:
  - تظهر رسالة:
    - "غير متوفر"
  - يتم تعطيل زر الإضافة للسلة

---

#### 5. Actions

##### View Details

- الضغط على الكارد بالكامل أو زر مخصص
- ينقل إلى صفحة المنتج

##### Add to Cart

- زر واضح
- موجود دائمًا إذا المنتج متوفر

---

### Interaction

#### Hover (Desktop)

- رفع خفيف للكارد (elevation)
- إبراز زر الإضافة للسلة
- لا animations مبالغ فيها

---

### States

#### Default

- المنتج متوفر
- كل العناصر تعمل

---

#### Out of Stock

- يظهر label "غير متوفر"
- زر Add to Cart معطل

---

#### Loading

- Skeleton card
- بدون محتوى فعلي

---

#### Error (optional)

- في حال فشل تحميل البيانات
- يظهر placeholder

---

### Behavior

- الضغط على الكارد:
  → يفتح صفحة المنتج

- الضغط على "Add to Cart":
  → يضيف المنتج للسلة بدون مغادرة الصفحة

---

### Design Notes (Material 3 - 2026)

- الخلفية: surface أو surface-container
- النص:
  - Product Name: on-surface
  - Price: primary أو on-surface حسب التصميم
- الحدود: outline-variant (اختياري)
- elevation:
  - استخدام elevation خفيف (M3)
- لا يتم استخدام background role

---

### Visual Hierarchy

1. الصورة
2. السعر
3. اسم المنتج
4. زر Add to Cart

---

### Accessibility

- النص واضح
- الأزرار قابلة للنقر بسهولة
- التباين جيد

---

### UX Notes

- يجب أن يكون الكارد بسيط وسريع الفهم
- لا يحتوي عناصر كثيرة
- لا يحتوي:
  - ratings (في MVP)
  - wishlist
  - compare

---

### Variants (Future)

- Compact Card (للموبايل أو القوائم الضيقة)
- Horizontal Card
- Discount Badge
- Favorite Icon

---

### Constraints (MVP)

- بدون:
  - reviews
  - ratings
  - advanced badges
- تركيز فقط على:
  - الصورة
  - الاسم
  - السعر
  - الإضافة للسلة

## Featured Products Section

### Purpose

عرض مجموعة من المنتجات مباشرة للمستخدم بعد الـ Hero، بهدف:

- بدء التصفح الفعلي
- تحفيز المستخدم على إضافة منتجات للسلة
- تقليل الوقت للوصول لأول منتج

---

### Position in Page

- يأتي مباشرة بعد:
  - Hero Section (أو بعد Categories إذا موجودة)

👉 مهم جدًا:
لا يجب أن ينزل المستخدم كثيرًا قبل رؤية المنتجات

---

### Content

القسم يعرض:

- مجموعة من المنتجات (Grid)
- باستخدام Product Card

---

### Section Title

يجب أن يحتوي على عنوان واضح:

أمثلة:

- "منتجات مميزة"
- "الأكثر مبيعًا"
- "أحدث المنتجات"

👉 في MVP:
نستخدم عنوان واحد فقط (مثلاً: "منتجات مميزة")

---

### Optional Subtitle (اختياري)

- وصف بسيط مثل:
  - "أفضل المنتجات المختارة لك"

---

### Layout

#### Desktop

- Grid layout
- 3 إلى 4 منتجات في الصف (حسب العرض)

#### Tablet

- 2 إلى 3 منتجات

#### Mobile

- 2 منتجات في الصف (أو 1 حسب الحجم)

---

### Number of Products

- MVP:
  - 6 إلى 8 منتجات

👉 لا تضع عدد كبير حتى لا تصبح الصفحة ثقيلة

---

### Product Card

- يستخدم نفس Product Card Spec
- بدون تعديل

---

### Actions

#### داخل القسم:

- الضغط على أي Product Card:
  → يفتح صفحة المنتج

- زر "Add to Cart":
  → يضيف المنتج مباشرة

---

### View More / Browse All

في نهاية القسم أو بجانبه:

- زر:
  - "عرض الكل"
  - أو "تصفح المنتجات"

👉 ينقل إلى صفحة المنتجات

---

### States

#### Loading

- Skeleton cards

---

#### Empty

- رسالة:
  - "لا توجد منتجات حالياً"

---

#### Error

- رسالة بسيطة
- مع إمكانية إعادة المحاولة

---

### Behavior

- التمرير عمودي (Vertical scroll)
- لا نستخدم slider هنا (مهم)

👉 المنتجات يجب أن تكون:

- واضحة
- مباشرة
- بدون تعقيد

---

### Design Notes (Material 3 - 2026)

- الخلفية:
  - surface أو surface-container-low

- النص:
  - العنوان: on-surface
  - المنتجات حسب Product Card

- spacing:
  - مسافات مريحة (Material spacing)

---

### Visual Hierarchy

1. Section Title
2. المنتجات (Product Cards)
3. زر "عرض الكل"

---

### UX Notes

- هذا القسم أهم من Hero فعليًا
- المستخدم يبدأ التفاعل الحقيقي هنا
- يجب أن يكون:
  - سريع
  - واضح
  - بدون تشتيت

---

### Constraints (MVP)

- لا يحتوي:
  - filters
  - sorting
  - tabs متعددة

- فقط:
  - عرض منتجات مباشر

---

### Future Enhancements

- Tabs:
  - الأكثر مبيعًا
  - الجديد
  - العروض

- Dynamic sections لكل متجر
- Personalization

---

## 5. Trust Section

- عناصر ثقة:
  - جودة
  - توصيل
  - سهولة الطلب
  - دعم واتساب

## Trust Section (Why Shop With Us)

### Purpose

بناء ثقة سريعة مع المستخدم، وإزالة التردد قبل الشراء.

هذا القسم يساعد على:

- طمأنة المستخدم
- تقليل القلق (خصوصًا بدون تسجيل)
- زيادة احتمالية إتمام الطلب

---

### Position in Page

يوضع:

- بعد Featured Products  
  أو
- بعد Categories (إذا موجودة)

👉 الهدف:
يظهر بعد أن يرى المستخدم المنتجات، وقبل أن يقرر الشراء

---

### Content

عرض مجموعة من نقاط القوة (Value Propositions)

---

### Number of Items

- 3 إلى 4 عناصر فقط

👉 لا تكثر حتى لا تفقد التأثير

---

### Example Items

أمثلة مناسبة للسوق العراقي:

- توصيل سريع
- طلب بدون تسجيل
- دعم عبر واتساب
- منتجات مضمونة

---

### Structure

كل عنصر يحتوي:

1. Icon
2. Title
3. Description قصيرة (اختياري)

---

### Layout

#### Desktop

- Grid (3 أو 4 عناصر في صف واحد)

---

#### Mobile

- Grid (2 في الصف)
  أو
- عمودي (Stacked)

---

### Interaction

- لا يوجد تفاعل معقد
- فقط عرض معلومات

---

### Behavior

- ثابت (Static)
- لا يحتوي animation معقد

---

### Visual Hierarchy

1. Icon
2. Title
3. Description

---

### Design Notes (Material 3 - 2026)

- الخلفية:
  - surface أو surface-container-low

- الكروت:
  - surface-container

- النص:
  - on-surface

- الأيقونات:
  - primary أو secondary

---

### Accessibility

- نص واضح
- أيقونات مفهومة
- تباين جيد

---

### UX Notes

- هذا القسم مهم جدًا لبناء الثقة
- خصوصًا لأن:
  - لا يوجد تسجيل
  - الطلب مباشر

👉 المستخدم يحتاج طمأنة

---

### Constraints (MVP)

- بدون:
  - Reviews
  - Ratings
  - Testimonials

- فقط:
  - Value statements بسيطة

---

### Future Enhancements

- إضافة تقييمات
- عرض آراء العملاء
- شهادات

---

## 6. Contact / WhatsApp CTA

- زر أو قسم واضح للتواصل
- مهم جدًا للسوق المحلي

## Contact / WhatsApp Section

### Purpose

توفير وسيلة تواصل مباشرة وسريعة مع المتجر، خصوصًا للمستخدمين الذين:

- لديهم استفسار قبل الشراء
- غير متأكدين من المنتج
- يفضلون التواصل بدل الطلب المباشر

هذا القسم يساعد على:

- زيادة الثقة
- تقليل التردد
- رفع نسبة التحويل

---

### Position in Page

يوضع:

- بعد Trust Section
- قبل Footer

👉 الهدف:
يكون آخر محفّز قبل مغادرة الصفحة

---

### Content

القسم يحتوي على:

- رسالة قصيرة واضحة
- زر تواصل (WhatsApp أساسي)
- رابط لصفحة "تواصل معنا"

---

### Main Message (Title)

أمثلة:

- "هل لديك استفسار؟"
- "تواصل معنا بسهولة"
- "نحن هنا لمساعدتك"

---

### Description (اختياري)

- "يمكنك التواصل معنا عبر واتساب أو صفحة التواصل"

---

### Primary Action (CTA)

#### WhatsApp Button

- الزر الأساسي
- واضح وكبير
- يحتوي:
  - أيقونة واتساب
  - نص مثل:
    - "تواصل عبر واتساب"

👉 هذا هو الأهم في القسم

---

### Secondary Action

#### Contact Page Link

- زر أو رابط:
  - "تواصل معنا"
- ينقل إلى صفحة مستقلة

---

### Layout

#### Desktop

- Centered layout
- أو Two-column:
  - نص + أزرار

---

#### Mobile

- Stack عمودي
- زر واتساب بارز جدًا

---

### Interaction

- الضغط على زر واتساب:
  → يفتح محادثة مباشرة مع رقم المتجر

- الضغط على "تواصل معنا":
  → يفتح Contact Page

---

### Behavior

- لا يحتوي عناصر معقدة
- CTA واضح ومباشر

---

### Design Notes (Material 3 - 2026)

- الخلفية:
  - surface-container أو surface-container-high

- النص:
  - on-surface

- زر واتساب:
  - primary أو لون مميز لكن ضمن النظام

- الأزرار:
  - واضحة وكبيرة

---

### Visual Hierarchy

1. العنوان
2. زر واتساب (الأهم)
3. رابط صفحة التواصل

---

### Accessibility

- زر كبير
- نص واضح
- سهل النقر

---

### UX Notes

- مهم جدًا في السوق المحلي
- كثير من المستخدمين يفضلون:
  - السؤال قبل الشراء
  - التأكد من المنتج

👉 هذا القسم يحوّل المستخدم من:
"متردد" → "متواصل"

---

### Constraints (MVP)

- لا يحتوي:
  - نموذج تواصل داخل الهوم
  - chat system

- فقط:
  - WhatsApp + رابط صفحة

---

### Future Enhancements

- Live chat
- Contact form داخل الصفحة
- دعم قنوات متعددة (Telegram, Email)

---

## 7. Footer

- معلومات إضافية
- روابط
- تواصل

## Footer Section

### Purpose

توفير معلومات أساسية عن المتجر وروابط مهمة، مع تعزيز الثقة وإتاحة الوصول السريع للمستخدم إلى الصفحات الثانوية.

يساعد هذا القسم على:

- إعطاء انطباع احترافي
- توفير معلومات التواصل
- دعم المستخدم في نهاية الصفحة
- تحسين التنقل

---

### Position in Page

- آخر عنصر في الصفحة
- يأتي بعد Contact / WhatsApp Section

---

### Structure

Footer مقسم إلى عدة أقسام (Columns):

---

### Section 1: Store Info

يحتوي على:

- اسم المتجر
- الشعار (اختياري)
- وصف قصير جدًا (سطر أو سطرين)

مثال:

- "متجر يوفر أفضل المنتجات بأسعار مناسبة"

---

### Section 2: Quick Links

روابط مهمة:

- الرئيسية
- المنتجات
- الفئات
- تواصل معنا

---

### Section 3: Contact Info

معلومات التواصل:

- رقم الهاتف
- زر أو رابط واتساب
- (اختياري) البريد الإلكتروني

---

### Section 4: Policies (اختياري في MVP)

- سياسة الخصوصية
- الشروط والأحكام

👉 في MVP يمكن:

- إبقاؤها بسيطة أو حتى تأجيلها

---

### Bottom Bar

في أسفل الـ Footer:

- حقوق النشر:
  - "© جميع الحقوق محفوظة"
- سنة حالية
- اسم المتجر

---

### Layout

#### Desktop

- Grid من 3 إلى 4 أعمدة

---

#### Mobile

- Stack عمودي
- كل قسم تحت الآخر

---

### Interaction

- الروابط:
  → تنقل المستخدم للصفحات المناسبة

- رقم الهاتف:
  → قابل للنقر (Call)

- واتساب:
  → يفتح محادثة مباشرة

---

### Behavior

- ثابت (Static)
- لا يحتوي animation

---

### Design Notes (Material 3 - 2026)

- الخلفية:
  - surface-container
  - أو surface-container-high

- النص:
  - on-surface

- الروابط:
  - on-surface-variant
  - وعند hover → primary

- الفواصل:
  - outline-variant

---

### Visual Hierarchy

1. اسم المتجر
2. الروابط
3. معلومات التواصل
4. الحقوق

---

### Accessibility

- نص واضح
- تباين جيد
- روابط سهلة النقر

---

### UX Notes

- المستخدم قد يصل إلى الـ Footer عندما:
  - لم يجد ما يريد
  - يبحث عن معلومات إضافية
  - يريد التواصل

👉 لذلك:

- يجب أن يكون واضح
- غير مزدحم
- سهل القراءة

---

### Constraints (MVP)

- بدون:
  - Newsletter
  - Social links معقدة
  - معلومات كثيرة

- فقط:
  - الأساسيات

---

### Future Enhancements

- روابط شبكات اجتماعية
- Newsletter subscription
- معلومات شحن
- روابط إضافية

---

# 📱 6. ملاحظات Mobile

- كل sections تكون stacked
- Hero يتحول إلى swipe
- Header يحتوي menu (hamburger)

---

# 🌍 7. RTL / Language

- الاتجاه RTL افتراضي
- دعم English لاحقًا
- ترتيب العناصر يعكس الاتجاه

---

# 🎨 8. Material 3 Notes

- استخدام:
  - surface
  - on-surface
  - primary
  - outline

- عدم استخدام background

- الاعتماد على surface system

---

# 🚫 9. خارج النطاق (MVP)

- Reviews
- AI recommendations
- Filters متقدمة
- Personalization

---

# ✅ الآن ماذا نفعل؟

ثبتنا:

> ✔ شكل الصفحة
> ✔ ترتيب الأقسام
> ✔ الهدف

---

# 🚀 الخطوة التالية

نبدأ بأول جزء:

> 🔥 **Header Spec (تفصيلي)**

---

إذا موافق، أكتب لك الآن:

- Header Spec مختصر + واضح
  ثم مباشرة بعده:
- Prompt لبنائه كـ UI

ونبدأ التنفيذ الحقيقي 👍

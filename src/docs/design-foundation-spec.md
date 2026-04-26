# Design Foundation Spec

## Purpose

هذا الملف يحدد الأساس البصري والواجهاتي للمشروع بالكامل، بحيث يكون مرجعًا موحدًا أثناء بناء جميع الصفحات والمكونات.

هذا الـ Design Foundation يخدم:

- Storefront
- Dashboard
- Light Mode / Dark Mode
- Arabic / English
- Material 3 (أحدث ما نعتمده في 2026)
- Tailwind CSS كأداة تنفيذ
- SaaS متعدد المتاجر مع إمكانية تخصيص الهوية اللونية لكل متجر

هذا الملف لا يحتوي على كود، ولا يحدد قيم ألوان فعلية، بل يحدد **القواعد والـ roles والسلوك البصري العام** الذي يجب الالتزام به أثناء التصميم والتنفيذ.

---

## Core Design Principles

يجب أن يلتزم المشروع بالمبادئ التالية:

### 1. Simplicity

الواجهة يجب أن تكون بسيطة وواضحة، بدون ازدحام بصري أو عناصر كثيرة غير ضرورية.

### 2. Clarity

كل عنصر يجب أن يكون مفهومًا من أول نظرة، خصوصًا:

- الأزرار
- الحقول
- روابط التنقل
- حالات التفاعل

### 3. Accessibility

الواجهة يجب أن تكون سهلة القراءة والاستخدام، مع:

- تباين جيد
- أحجام مناسبة
- أهداف نقر واضحة
- مسافات مريحة

### 4. Arabic-first UX

الواجهة مصممة أساسًا للسوق العربي، لذلك:

- RTL هو الوضع الافتراضي
- اللغة العربية هي الأساس
- يجب أن تكون النصوص، المحاذاة، والتنقل مناسبة للمستخدم العربي

### 5. Senior-friendly Interaction

يجب أن تكون التجربة مناسبة أيضًا للمستخدمين الأقل خبرة أو الأكبر سنًا، من خلال:

- وضوح الأزرار
- تجنب الأيقونات الغامضة
- تقليل التعقيد
- إبراز الإجراءات المهمة

### 6. Reusable System

النظام البصري يجب أن يكون قابلًا لإعادة الاستخدام عبر:

- صفحات مختلفة
- Features مختلفة
- Storefront وDashboard
- متاجر متعددة

---

## Material 3 Alignment

يعتمد المشروع على **Material 3** كمرجع تصميمي أساسي، مع الالتزام بما يلي:

- الاعتماد على **Color Roles**
- الاعتماد على **surface system**
- عدم استخدام `background` كـ role أساسي
- دعم Light / Dark
- استخدام elevation بشكل خفيف ومدروس
- استخدام shape وspacing بطريقة ثابتة ومتناسقة

هذا المشروع لا يطبق Material 3 بشكل جامد حرفيًا في كل تفصيل بصري، لكن يلتزم بروحه ونظامه البنيوي.

---

## Color System

## Rule

لا يتم استخدام ألوان مباشرة داخل التصميم أو التنفيذ مثل:

- blue
- gray
- zinc
- hex values

يجب دائمًا التفكير بالألوان على شكل **roles**.

---

## Required Color Roles

### Primary Roles

- `primary`
- `on-primary`

### Secondary Roles

- `secondary`
- `on-secondary`

### Tertiary Roles

- `tertiary`
- `on-tertiary`

### Surface Roles

- `surface`
- `surface-container`
- `surface-container-low`
- `surface-container-high`
- `surface-container-highest`

### Surface Text Roles

- `on-surface`
- `on-surface-variant`

### Outline Roles

- `outline`
- `outline-variant`

### Error Roles

- `error`
- `on-error`

---

## Color Role Usage Guidelines

### `primary`

يستخدم للعناصر الأهم بصريًا، مثل:

- الأزرار الرئيسية
- CTA الأساسي
- التركيز البصري
- عناصر التفاعل المهمة

### `on-primary`

لون النص أو الأيقونات فوق `primary`

---

### `secondary`

يستخدم للعناصر الداعمة الأقل أولوية من primary، مثل:

- أزرار ثانوية
- عناصر داعمة
- accent خفيف

### `on-secondary`

النص أو الأيقونات فوق `secondary`

---

### `tertiary`

يستخدم عند الحاجة إلى accent إضافي محدود، وليس كجزء أساسي من كل شاشة

### `on-tertiary`

النص أو الأيقونات فوق `tertiary`

---

### `surface`

يمثل الخلفية الأساسية المحايدة للصفحة أو المكون

يستخدم في:

- خلفيات الصفحات
- الخلفيات الرئيسية
- المناطق الأساسية الهادئة

---

### `surface-container`

يستخدم للمناطق المنفصلة بصريًا عن الصفحة الأساسية، مثل:

- cards
- header
- footer
- sections

---

### `surface-container-low`

يستخدم عند الحاجة إلى فصل بصري خفيف جدًا

---

### `surface-container-high`

يستخدم عند الحاجة إلى فصل بصري أوضح قليلًا

---

### `surface-container-highest`

يستخدم بحذر في العناصر التي تحتاج بروزًا أوضح من بقية الـ surfaces

---

### `on-surface`

لون النص والعناصر الأساسية فوق surface backgrounds

---

### `on-surface-variant`

لون النصوص الثانوية، الوصفية، أو الأقل أهمية من النص الأساسي

---

### `outline`

للحدود الأساسية

---

### `outline-variant`

للحدود الأخف أو الفواصل الدقيقة

---

### `error`

لرسائل الخطأ، الحالات الحرجة، والتنبيهات السلبية

---

### `on-error`

النص أو الأيقونات فوق error backgrounds

---

## Color System Constraints

- لا يستخدم `background` كـ role
- لا تستخدم ألوان hardcoded
- كل واجهة يجب أن ترتبط بالـ roles
- تخصيص المتجر يجب أن يؤثر على النظام عبر roles وليس عبر تعديل يدوي داخل كل component

---

## Theme System

المشروع يدعم:

- Light Mode
- Dark Mode

---

## Theme Behavior

### Light Mode

هو المرجع الأساسي أثناء التصميم الأولي، ويجب أن يكون:

- واضح
- هادئ
- نظيف
- ذو تباين جيد

### Dark Mode

يجب أن يكون:

- مريحًا
- ليس شديد التباين بطريقة مزعجة
- متناسقًا مع نفس الـ roles

---

## Store Customization

كل متجر يمكنه تخصيص:

- Primary identity
- ربما Secondary identity لاحقًا

لكن:

- بنية الـ roles تبقى نفسها
- أسماء الأدوار لا تتغير
- لا يُسمح بكسر النظام اللوني

---

## Typography

## Goal

بناء Hierarchy واضحة وسهلة القراءة، مناسبة للعربية والإنكليزية.

---

## Typography Principles

### 1. Readability First

الخط يجب أن يكون سهل القراءة، خصوصًا في:

- أسماء المنتجات
- الأسعار
- الأزرار
- حقول البحث

### 2. Clear Hierarchy

يجب أن يكون هناك فرق واضح بين:

- العناوين
- النصوص الأساسية
- النصوص الثانوية
- النصوص الصغيرة

### 3. Minimal Variants

لا نريد عددًا كبيرًا من الأنماط الطباعية، بل مجموعة ثابتة وواضحة

---

## Recommended Typography Scale

### Display / Hero

للعناوين الكبيرة داخل Hero أو البانرات البارزة

### Heading Large

لعناوين الأقسام الرئيسية

### Heading Medium

لعناوين فرعية أو page section headings

### Title

لعناوين الكروت أو العناصر المهمة

### Body

للنصوص الأساسية

### Body Small

للنصوص الثانوية والوصفية

### Label

للأزرار، التابات، والـ badges

### Caption

لأصغر النصوص المساندة

---

## Typography Rules

- العناوين قصيرة وواضحة
- النصوص الطويلة لا تكون داخل مناطق ضيقة
- لا يستخدم أكثر من وزن خطي بشكل عشوائي
- السعر يجب أن يكون أوضح من الوصف
- اسم المنتج أهم بصريًا من الوصف
- الـ CTA يجب أن يكون واضحًا ومقروءًا

---

## Spacing System

## Goal

الحفاظ على rhythm بصري ثابت ومريح.

---

## Spacing Principles

### 1. Consistency

نفس المسافات تستخدم في كل المشروع

### 2. Breathing Room

العناصر لا تكون متلاصقة

### 3. Visual Grouping

العناصر المرتبطة تكون قريبة، والعناصر غير المرتبطة تكون أبعد

---

## Recommended Spacing Scale

- `xs`
- `sm`
- `md`
- `lg`
- `xl`
- `2xl`

---

## Spacing Usage Guidelines

### xs

للفواصل الصغيرة جدًا بين عناصر مترابطة جدًا

### sm

للفواصل الصغيرة بين label وinput أو icon ونص

### md

المسافة الافتراضية بين عناصر نفس المجموعة

### lg

بين مجموعات مختلفة داخل نفس section

### xl

بين sections داخل الصفحة

### 2xl

بين كتل رئيسية كبيرة

---

## Spacing Rules

- لا تُستخدم مسافات عشوائية
- لا يتم ضغط العناصر كثيرًا
- لا يتم توسيع العناصر بلا داعٍ
- المسافات داخل الـ card يجب أن تكون أقل من المسافات بين الكروت
- المسافات بين sections يجب أن تكون أوضح من المسافات داخل section

---

## Border Radius

## Goal

إعطاء الواجهة طابعًا حديثًا، مريحًا، ومتناسقًا مع Material 3

---

## Radius Levels

- `small`
- `medium`
- `large`
- `extra-large` عند الحاجة

---

## Radius Usage Guidelines

### small

لعناصر صغيرة مثل:

- badges
- chips
- inputs الصغيرة

### medium

للعناصر الافتراضية مثل:

- buttons
- cards الصغيرة
- fields

### large

للعناصر الأبرز مثل:

- cards الرئيسية
- panels
- sections
- hero surfaces

---

## Radius Rules

- لا تستخدم radius مختلفًا في كل عنصر
- يجب أن يكون هناك اتساق واضح
- الأزرار والحقول لا يجب أن تكون حادة جدًا ولا دائرية بشكل مبالغ

---

## Elevation

## Goal

استخدام elevation بحذر لإعطاء إحساس بالطبقات، بدون إفراط

---

## Elevation Levels

- `low`
- `medium`
- `high`

---

## Elevation Usage Guidelines

### low

لـ:

- cards الافتراضية
- header عند scroll
- عناصر بسيطة تحتاج فصلًا خفيفًا

### medium

لـ:

- dropdowns
- overlays
- menus
- العناصر التفاعلية المهمة

### high

لـ:

- dialogs
- modals
- حالات خاصة فقط

---

## Elevation Rules

- لا تستخدم shadows ثقيلة بشكل دائم
- أغلب المشروع يجب أن يعتمد أكثر على surface layering وليس الظلال فقط
- elevation يساند الفصل البصري، لا يحل محل الـ spacing أو الـ structure

---

## Base Component Rules

هذه ليست مواصفات تنفيذ كاملة، بل قواعد عامة للمكونات الأساسية.

---

## Button

### Types

- Primary Button
- Secondary Button
- Text / Ghost Button عند الحاجة

### Primary Button

يستخدم للإجراء الأهم داخل السياق الحالي

يجب أن يكون:

- واضحًا
- بارزًا
- سهل الضغط
- ذو contrast جيد

### Secondary Button

للإجراءات الأقل أهمية من primary

يجب أن يكون:

- أهدأ بصريًا
- واضحًا لكن غير مسيطر

### Button Rules

- لا تكثر من الأزرار الأساسية في نفس المنطقة
- حجم الزر يجب أن يكون مناسبًا للمس
- النص داخل الزر يجب أن يكون مباشرًا
- الأزرار لا يجب أن تكون صغيرة جدًا أو ضيقة جدًا

---

## Card

### Purpose

تجميع محتوى مترابط داخل مساحة واضحة

### Card Rules

- يعتمد على surface-container أو مشتقاته
- padding داخلي مريح
- radius واضح
- elevation خفيف أو حدود خفيفة
- لا يستخدم nested cards بشكل زائد

### Card Content Order

- الأهم بصريًا يظهر أولًا
- المحتوى لا يكون مزدحمًا
- السعر، العنوان، والإجراء يجب أن تكون واضحة

---

## Input

### Purpose

إدخال البيانات أو البحث بشكل واضح وسهل

### Input Rules

- سهل القراءة
- مساحة داخلية جيدة
- label واضح أو placeholder مفهوم
- حالات واضحة:
  - default
  - focus
  - error
  - disabled

### Search Input

يجب أن يكون:

- واضحًا
- سهل الوصول
- placeholder مباشر
- icon واضح وغير مزعج

---

## Header / Top Bar Rules

### Purpose

التنقل وإظهار هوية المتجر

### Rules

- واضح
- غير مزدحم
- يدعم sticky behavior
- يستخدم surface أو surface-container
- يبرز العناصر المهمة مثل:
  - logo
  - search
  - cart
  - navigation

---

## Product Card Rules

### Purpose

تمثيل منتج واحد بسرعة ووضوح

### Rules

- الصورة أولًا
- السعر واضح
- اسم المنتج واضح
- زر الإضافة للسلة واضح
- لا يوجد ازدحام
- لا ratings أو wishlist في MVP

---

## RTL / LTR Rules

## Default Direction

- RTL هو الاتجاه الافتراضي

---

## RTL Principles

- ترتيب العناصر يجب أن يحترم القراءة العربية
- هوية المتجر والتنقل يجب أن تكون منطقية للمستخدم العربي
- الأيقونات المرتبطة بالاتجاه يجب أن تنعكس عند الحاجة
- المحاذاة النصية يجب أن تكون مناسبة للاتجاه الحالي

---

## What Should Change Between RTL and LTR

### Changes

- alignment
- direction
- order of navigation items
- position of visual flow elements

### Stays Consistent

- hierarchy
- spacing rhythm
- component proportions
- color roles
- elevation logic

---

## Tailwind Strategy

Tailwind CSS يستخدم كأداة تنفيذ فقط، وليس كنظام تصميم مستقل.

### Rules

- لا تعتمد على utility classes عشوائيًا
- لا تستخدم Tailwind palette مباشرة كمرجع تصميمي
- يجب ربط التنفيذ لاحقًا بـ:
  - CSS variables
  - Material 3 roles
  - design tokens واضحة

### Tailwind Goal

- سرعة التنفيذ
- consistency
- سهولة الصيانة
- دعم themes

---

## SaaS Design Considerations

لأن المشروع SaaS متعدد المتاجر، يجب أن يكون النظام البصري:

- قابلاً للتخصيص
- ثابت البنية
- غير مرتبط بمتجر واحد
- مناسبًا لأنواع مختلفة من المتاجر

---

## Store-level Customization Rules

التاجر يمكنه تخصيص:

- primary identity
- logo
- store name
- بعض ملامح الثيم لاحقًا

لكن لا يمكنه:

- كسر النظام
- تغيير العلاقات بين الـ roles
- إدخال ألوان عشوائية بدون ضوابط

---

## Constraints

هذا الملف لا يجب أن:

- يحدد أكواد ألوان حقيقية
- يحدد Tailwind config
- يكتب CSS
- يكتب كود Vue
- يدخل في تفاصيل تنفيذ component كامل

هذا الملف هو:

- مرجع تصميم
- مرجع visual consistency
- مرجع لاتخاذ قرارات UI أثناء البناء

---

## Usage Rule

أي component أو صفحة يتم بناؤها لاحقًا يجب أن تلتزم بهذا الملف قبل اتخاذ قرارات تتعلق بـ:

- color usage
- spacing
- radius
- elevation
- text hierarchy
- RTL/LTR behavior

---

## Immediate Scope

هذا الـ foundation يجب أن يكون كافيًا حاليًا لبناء:

- Home Page
- Header
- Hero
- Product Card
- Featured Products
- Categories
- Trust Section
- Contact Section
- Footer

ثم يتم توسيعه لاحقًا عند الحاجة لصفحات:

- Product Details
- Cart
- Checkout
- Dashboard

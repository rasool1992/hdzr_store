**Header Architecture**

تحديث عملي للـ MVP الحالي:

- في النسخة الحالية نعتمد `StorefrontHeader` كمكوّن واحد رئيسي مع `header.types.ts` فقط.
- لا نقسم الهيدر إلى عدة ملفات إلا عندما يكبر فعلاً أو يبدأ تكرار الاستخدام أو يصير الاختبار/الصيانة أصعب.
- ما ورد أدناه يبقى مرجعًا للتوسع لاحقًا، وليس شرطًا أن يطبّق بالكامل من أول نسخة.

الـ `Header` الأفضل اعتباره جزءًا من `storefront/layout` لأنه عنصر هيكلي عام على مستوى واجهة المتجر كلها، لكنه يستهلك بيانات وسلوكيات من عدة features مثل `store`, `cart`, `theme`, `categories`, و`localization`.

---

**1. المكونات الفرعية داخل Header**
أقترح تقسيمه إلى هذه الأجزاء:

- `StorefrontHeader`
- `HeaderBrand`
- `HeaderNav`
- `HeaderCategoriesMenu`
- `HeaderSearch`
- `HeaderActions`
- `HeaderLanguageSwitch`
- `HeaderThemeToggle`
- `HeaderCartButton`
- `HeaderMobileBar`
- `HeaderMobileMenu`
- `HeaderScrollStateLayer`

---

**2. مسؤولية كل مكوّن**
`StorefrontHeader`

- المكوّن الجذر للـ header.
- يجمع layout العام، ينسق بين نسخة desktop وmobile، ويربط البيانات القادمة من features المختلفة.

`HeaderBrand`

- عرض شعار المتجر واسم المتجر.
- يقود إلى الصفحة الرئيسية عند الضغط.

`HeaderNav`

- عرض روابط التنقل الأساسية في الديسكتوب.
- يحتوي الروابط العامة مثل الرئيسية، المنتجات، تواصل.

`HeaderCategoriesMenu`

- عرض قائمة الفئات الرئيسية كـ dropdown بسيط.
- مسؤول فقط عن إظهار الفئات والتنقل إليها.

`HeaderSearch`

- حقل البحث في desktop أو نقطة دخول البحث.
- مسؤول عن بدء البحث أو توجيه المستخدم إلى تجربة البحث.

`HeaderActions`

- حاوية تنظم عناصر التفاعل في الطرف المقابل من الهيدر.
- تجمع language, theme, cart.

`HeaderLanguageSwitch`

- التبديل بين `AR` و`EN`.
- يغيّر اللغة والاتجاه.

`HeaderThemeToggle`

- التبديل بين `light` و`dark`.

`HeaderCartButton`

- عرض أيقونة السلة والـ badge عند وجود عناصر.
- ينقل المستخدم إلى صفحة السلة.

`HeaderMobileBar`

- النسخة المختصرة العلوية للموبايل.
- تعرض الشعار أو الاسم، زر البحث، زر السلة، زر القائمة.

`HeaderMobileMenu`

- القائمة الخاصة بالموبايل.
- تحتوي navigation + categories + language + theme.

`HeaderScrollStateLayer`

- مسؤول عن الحالة البصرية المرتبطة بالتمرير.
- مثل sticky state والفصل البصري الخفيف عند scroll.

---

**3. ما هو static/presentational وما هو stateful/interactive**
`static/presentational`

- `HeaderBrand`
- `HeaderNav`
- `HeaderActions`
- أجزاء العرض داخل `HeaderMobileBar`
- `HeaderScrollStateLayer` من ناحية الشكل فقط إذا استقبل state من الخارج

`stateful/interactive`

- `StorefrontHeader`
- `HeaderCategoriesMenu`
- `HeaderSearch`
- `HeaderLanguageSwitch`
- `HeaderThemeToggle`
- `HeaderCartButton` من ناحية التفاعل فقط
- `HeaderMobileMenu`
- `HeaderMobileBar` إذا كان يفتح القائمة أو البحث
- `HeaderScrollStateLayer` إذا كان هو من يراقب scroll بنفسه

أفضلية معمارية:

- نجعل `StorefrontHeader` أو composable مرافق له مسؤولًا عن orchestration والحالات.
- ونبقي أكبر قدر ممكن من المكونات الفرعية presentational.

---

**4. البيانات القادمة من كل Feature/Context**
`store`

- `storeName`
- `storeLogo`
- `storeSlug` أو رابط الصفحة الرئيسية
- ربما `storeStatus` لاحقًا إذا أردنا إظهار حالة مفتوح/مغلق في الهيدر

`cart`

- `itemsCount`
- هل السلة فارغة أم لا
- رابط أو action الانتقال إلى صفحة السلة

`theme`

- `currentTheme`
- إمكانية التبديل
- هل الوضع الحالي `light` أو `dark`

`localization`

- `currentLocale`
- اللغات المتاحة
- `direction` الحالية `rtl/ltr`
- labels المترجمة لعناصر التنقل

`categories`

- قائمة الفئات الرئيسية فقط
- اسم الفئة
- slug أو route
- حالة وجود فئات أو عدم وجودها

---

**5. ماذا يكون داخل كل مساحة**
`storefront/layout`

- `StorefrontHeader`
- `HeaderBrand`
- `HeaderNav`
- `HeaderActions`
- `HeaderMobileBar`
- `HeaderMobileMenu`
- `HeaderScrollStateLayer`

السبب:

- هذه مكونات هيكلية عامة تخص تجربة الـ storefront ككل.

`storefront/features/store`

- منطق وبيانات المتجر الحالية
- اسم المتجر، الشعار، المسار، وربما حالته

`storefront/features/cart`

- count الخاص بالسلة
- حالة السلة
- أي actions أو selectors مرتبطة بها

`storefront/features/theme`

- الحالة الحالية للثيم
- toggle action
- أي منطق يخص theme mode

`storefront/features/categories` أو ضمن `products` إذا لم توجد feature مستقلة

- جلب الفئات الرئيسية
- منطق التنقل أو القراءة الخاصة بالفئات

`storefront/features/localization` إن كانت موجودة، أو ضمن بنية app/shared

- locale state
- direction state
- switch action

`shared/*`

- أزرار وأيقونات وعناصر UI عامة جدًا
- primitives عامة مثل dropdown base, button base, input base إن كانت فعلًا reusable
- utilities عامة لا تخص الـ storefront وحده

قاعدة مهمة:

- لا نضع `HeaderCartButton` في `shared` لأنه مرتبط بسياق المتجر.
- لا نضع `HeaderLanguageSwitch` في `shared` إلا إذا كان generic جدًا ويستخدم في أماكن أخرى بنفس السلوك.

---

**6. الحالات الأساسية التي يجب أن يدعمها Header من أول نسخة**

- `desktop default`
- `desktop scrolled`
- `mobile closed menu`
- `mobile open menu`
- `cart empty`
- `cart with items`
- `categories available`
- `categories empty or hidden`
- `light mode`
- `dark mode`
- `arabic / rtl`
- `english / ltr`
- `search idle`
- `store logo available`
- `store logo missing` ويعرض الاسم فقط

هذه هي الحالات الأساسية الكافية لأول نسخة نظيفة.

---

**7. Naming واضح للمكونات والملفات**
إذا اعتمدنا naming مباشر وواضح:

داخل `storefront/layout/header/` مثلًا:

- `StorefrontHeader`
- `HeaderBrand`
- `HeaderNav`
- `HeaderCategoriesMenu`
- `HeaderSearch`
- `HeaderActions`
- `HeaderLanguageSwitch`
- `HeaderThemeToggle`
- `HeaderCartButton`
- `HeaderMobileBar`
- `HeaderMobileMenu`
- `useStorefrontHeader` إذا احتجنا منطق تجميعي لاحقًا

ولو أردت تسمية أبسط:

- `StoreHeader`
- `StoreHeaderBrand`
- `StoreHeaderNav`
- `StoreHeaderSearch`
- `StoreHeaderCartButton`

لكنني أميل إلى `StorefrontHeader` لأنه أوضح داخل المشروع.

---

**8. الترتيب المعماري المقترح**
الأوضح قبل التنفيذ هو:

- `StorefrontHeader` في `storefront/layout`
- المكونات الفرعية التابعة له بجانبه
- كل data/state تأتي من features المتخصصة
- المكون الجذر لا يملك business logic، فقط ينسق بين المصادر المختلفة

---

**9. الخلاصة العملية**
الـ `Header` هنا هو `layout component` عام، وليس feature مستقلة.  
لكنه يعتمد على features متعددة، لذلك أفضل بنية له هي:

- shell عام داخل `storefront/layout`
- subcomponents واضحة وصغيرة
- data ownership يبقى داخل features الأصلية
- interactivity الأساسية تتركز في search, categories, cart, theme, language, mobile menu, scroll state

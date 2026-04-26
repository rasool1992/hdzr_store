الـ Header اكتمل الآن.

قبل تنفيذ Hero Section، نريد عمل **Hero Architecture / Component Breakdown** فقط، بدون كتابة أي كود.

اعتمد على الملفات:

- `prd.md`
- `home.md`
- `design-foundation-spec.md`

المطلوب:

1. تحديد هل Hero يكون داخل:
   - `storefront/features/home`
   - أم `storefront/layout`
   - مع تبرير القرار

2. تحديد المكونات الفرعية المقترحة داخل Hero، مثل:
   - HeroSection
   - HeroSlider
   - HeroSlide
   - HeroControls
   - HeroIndicators
   - HeroCTA

3. شرح مسؤولية كل مكوّن.

4. تحديد ما هو:
   - presentational/static
   - interactive/stateful

5. تحديد البيانات التي يحتاجها Hero:
   - slide title
   - description
   - image
   - CTA label
   - CTA target
   - slide type: product / promotion / brand message

6. تحديد الحالات الأساسية:
   - slide واحد
   - عدة slides
   - لا توجد slides
   - loading
   - mobile
   - desktop
   - RTL/LTR

7. تحديد علاقة Hero بالـ features الأخرى:
   - products
   - store
   - theme
   - localization

8. اقتراح مكان الملفات داخل هيكل المشروع.

9. لا تكتب كود.

10. لا تدخل في Tailwind أو CSS الآن.

11. لا تضف features خارج الـ MVP.

الهدف:
تثبيت بنية Hero Section قبل التنفيذ الفعلي، بنفس أسلوب Header Architecture.

ننتقل الآن إلى Trust Section داخل Home Page.

المطلوب:
بناء **Trust Section Architecture / Component Breakdown** فقط، بدون كتابة كود.

اعتمد على:

- prd.md
- home.md
- design-foundation-spec.md

حدد:

1. المكان الصحيح للقسم داخل المشروع:
   - غالبًا داخل `storefront/features/home`
     مع التبرير.

2. المكونات الفرعية المقترحة، مثل:
   - TrustSection
   - TrustSectionHeader
   - TrustItemsGrid
   - TrustItemCard

3. مسؤولية كل مكوّن.

4. البيانات المطلوبة لكل Trust Item:
   - icon
   - title
   - description اختياري

5. الحالات:
   - default
   - empty
   - loading إن كانت البيانات ديناميكية لاحقًا

6. السلوك:
   - القسم معلوماتي فقط
   - لا يحتوي تفاعل معقد
   - يعرض 3 إلى 4 عناصر فقط

7. علاقته مع:
   - theme
   - localization
   - store إن كانت بعض الرسائل قابلة للتخصيص حسب المتجر

8. file structure المقترح.

9. لا تكتب كود.

10. لا تدخل في Tailwind أو CSS.

11. لا تضف features خارج MVP.

الهدف:
تثبيت بنية Trust Section لأنه عنصر مهم لبناء الثقة وتقليل تردد المستخدم قبل الطلب.

ننتقل الآن إلى Footer داخل Storefront.

المطلوب:
بناء **Footer Architecture / Component Breakdown** فقط، بدون كتابة كود.

اعتمد على:

- prd.md
- home.md
- design-foundation-spec.md

حدد:

1. المكان الصحيح للـ Footer داخل المشروع:
   - هل يكون داخل `storefront/layout`
   - أم داخل `storefront/features/home`
     مع التبرير.

2. المكونات الفرعية المقترحة، مثل:
   - StorefrontFooter
   - FooterStoreInfo
   - FooterQuickLinks
   - FooterContactInfo
   - FooterPolicies
   - FooterBottomBar

3. مسؤولية كل مكوّن.

4. البيانات المطلوبة:
   - storeName
   - storeLogo اختياري
   - shortDescription اختياري
   - phoneNumber
   - whatsappNumber
   - email اختياري
   - quickLinks
   - policyLinks
   - currentYear

5. الحالات:
   - default
   - missing logo
   - missing optional contact data
   - no policy links

6. السلوك:
   - الروابط تنقل للصفحات المناسبة
   - رقم الهاتف قابل للنقر
   - رابط WhatsApp يفتح محادثة مباشرة
   - Footer ثابت وليس تفاعليًا بشكل معقد

7. علاقته مع:
   - store
   - theme
   - localization

8. file structure المقترح.

9. لا تكتب كود.

10. لا تدخل في Tailwind أو CSS.

11. لا تضف features خارج MVP.

الهدف:
تثبيت بنية Footer لأنه عنصر عام غالبًا يظهر في صفحات Storefront وليس خاصًا بصفحة Home فقط.

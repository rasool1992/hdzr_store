ننتقل الآن إلى Contact / WhatsApp CTA Section داخل Home Page.

المطلوب:
بناء **Contact / WhatsApp CTA Section Architecture / Component Breakdown** فقط، بدون كتابة كود.

اعتمد على:

- prd.md
- home.md
- design-foundation-spec.md

حدد:

1. المكان الصحيح للقسم داخل المشروع:
   - غالبًا داخل `storefront/features/home`
     مع التبرير.

2. المكونات الفرعية المقترحة، مثل:
   - ContactCtaSection
   - ContactCtaContent
   - WhatsAppButton
   - ContactPageLink

3. مسؤولية كل مكوّن.

4. البيانات المطلوبة:
   - title
   - description اختياري
   - whatsappNumber
   - whatsappMessage اختياري
   - contactPageUrl

5. الحالات:
   - default
   - missing WhatsApp number
   - loading إن كانت البيانات قادمة من إعدادات المتجر

6. السلوك:
   - زر WhatsApp يفتح محادثة مباشرة مع رقم المتجر
   - رابط تواصل ينقل إلى Contact Page
   - لا يحتوي نموذج تواصل داخل Home

7. علاقته مع:
   - store
   - theme
   - localization

8. file structure المقترح.

9. لا تكتب كود.

10. لا تدخل في Tailwind أو CSS.

11. لا تضف features خارج MVP.

الهدف:
تثبيت بنية Contact / WhatsApp CTA Section لأنه عنصر مهم للتحويل وبناء الثقة في السوق المحلي.

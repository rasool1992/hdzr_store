ننتقل الآن إلى Product Card.

المطلوب:
بناء **Product Card Architecture / Component Breakdown** فقط، بدون كتابة كود.

اعتمد على:

- prd.md
- home.md
- design-foundation-spec.md

حدد:

1. المكان الصحيح للـ Product Card داخل المشروع:
   - هل يكون داخل home؟
   - أم products feature؟
   - أم shared؟
     مع التبرير.

2. المكونات الفرعية داخل Product Card.

3. البيانات المطلوبة:
   - image
   - name
   - price
   - currency
   - availability
   - product slug/id

4. الحالات:
   - default
   - out of stock
   - loading
   - error
   - missing image

5. السلوك:
   - الضغط على الكارد يفتح صفحة المنتج
   - زر Add to Cart يضيف المنتج للسلة
   - إذا المنتج غير متوفر يتم تعطيل زر الإضافة

6. علاقته مع:
   - products
   - cart
   - theme
   - localization

7. file structure المقترح.

8. لا تكتب كود.

9. لا تدخل في Tailwind أو CSS.

10. لا تضف features خارج MVP.

الهدف:
تثبيت بنية Product Card لأنه سيُستخدم في Home وProducts Page لاحقًا.

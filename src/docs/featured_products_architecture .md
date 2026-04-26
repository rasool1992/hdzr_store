ننتقل الآن إلى Featured Products Section.

المطلوب:
بناء **Featured Products Section Architecture / Component Breakdown** فقط، بدون كتابة كود.

اعتمد على:

- prd.md
- home.md
- design-foundation-spec.md
- Product Card Architecture

حدد:

1. المكان الصحيح للقسم داخل المشروع:
   - هل يكون داخل `storefront/features/home`
   - أم داخل `storefront/features/products`
     مع التبرير.

2. المكونات الفرعية المقترحة، مثل:
   - FeaturedProductsSection
   - FeaturedProductsHeader
   - FeaturedProductsGrid
   - FeaturedProductsEmptyState
   - FeaturedProductsLoadingState

3. مسؤولية كل مكوّن.

4. البيانات المطلوبة:
   - قائمة المنتجات
   - عنوان القسم
   - وصف اختياري
   - رابط “عرض الكل”
   - حالة التحميل والخطأ

5. الحالات:
   - loading
   - default
   - empty
   - error

6. السلوك:
   - عرض 6 إلى 8 منتجات فقط في Home
   - الضغط على المنتج يفتح صفحة المنتج
   - زر Add to Cart يعمل من داخل Product Card
   - زر “عرض الكل” يفتح صفحة المنتجات

7. علاقته مع:
   - Product Card
   - products
   - cart
   - theme
   - localization

8. file structure المقترح.

9. لا تكتب كود.

10. لا تدخل في Tailwind أو CSS.

11. لا تضف features خارج MVP.

الهدف:
تثبيت بنية Featured Products Section قبل التنفيذ، لأنه يمثل جزء البيع الأساسي داخل Home.

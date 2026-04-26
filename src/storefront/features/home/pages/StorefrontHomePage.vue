<script setup lang="ts">
import { computed } from 'vue'

import { storefrontCategories } from '@/storefront/features/categories/category.data'
import { storefrontProducts } from '@/storefront/features/products/product.data'
import ContactCtaSection from '@/storefront/features/home/components/contact-cta/ContactCtaSection.vue'
import FeaturedCategoriesSection from '@/storefront/features/home/components/featured-categories/FeaturedCategoriesSection.vue'
import FeaturedProductsSection from '@/storefront/features/home/components/featured-products/FeaturedProductsSection.vue'
import TrustSection from '@/storefront/features/home/components/trust/TrustSection.vue'
import type { ContactCtaData } from '@/storefront/features/home/contact-cta.types'
import type { HeaderLocale } from '@/storefront/layout/header/header.types'
import StorefrontFooter from '@/storefront/layout/footer/StorefrontFooter.vue'
import type { StorefrontFooterData } from '@/storefront/layout/footer/footer.types'
import HomeHeroSection from '@/storefront/features/home/components/HomeHeroSection.vue'
import type { FeaturedCategoryItem } from '@/storefront/features/home/featured-categories.types'
import type { HomeHeroSlide } from '@/storefront/features/home/hero.types'
import type { TrustItem } from '@/storefront/features/home/trust.types'
import type { StorefrontProduct } from '@/storefront/features/products/product.types'

const storefrontImages = {
  heroBrand:
    'https://images.unsplash.com/photo-1757262798620-c2cc40cfb440?auto=format&fit=crop&fm=jpg&q=80&w=1600',
  heroOffer:
    'https://images.unsplash.com/photo-1758957701419-2c6e266f7988?auto=format&fit=crop&fm=jpg&q=80&w=1600',
  heroBestSellers:
    'https://images.unsplash.com/photo-1759722668087-efcc63c91ed2?auto=format&fit=crop&fm=jpg&q=80&w=1600',
} as const

const props = withDefaults(
  defineProps<{
    locale?: HeaderLocale
    searchValue?: string
    onAddToCart?: (product: StorefrontProduct) => void
  }>(),
  {
    locale: 'ar',
    searchValue: '',
    onAddToCart: undefined,
  },
)

const direction = computed(() => (props.locale === 'ar' ? 'rtl' : 'ltr'))

const pageCopy = computed(() =>
  props.locale === 'ar'
    ? {
        eyebrow: 'واجهة المتجر / الرئيسية',
        searchResultPrefix: 'آخر بحث:',
      }
    : {
        eyebrow: 'Storefront / Home',
        searchResultPrefix: 'Last search:',
      },
)

const heroSlides = computed<HomeHeroSlide[]>(() =>
  props.locale === 'ar'
    ? [
        {
          id: 'hero-brand',
          type: 'brand-message',
          supportingLabel: 'رسالة المتجر',
          title: 'كل ما يحتاجه البيت الحديث في مكان واحد',
          description:
            'تصفح المنتجات الأساسية والعروض المختارة بسرعة، وابدأ الطلب بدون تسجيل أو خطوات معقدة.',
          imageUrl: storefrontImages.heroBrand,
          imageAlt: 'رسالة ترويجية للمتجر',
          ctaLabel: 'تصفح الآن',
          ctaTarget: '/products',
        },
        {
          id: 'hero-offer',
          type: 'promotion',
          supportingLabel: 'عرض خاص',
          title: 'عروض مختارة تسهّل عليك قرار الشراء',
          description:
            'منتجات واضحة، أسعار مباشرة، وتجربة مناسبة للمستخدم العربي مع تنقل بسيط وسريع.',
          imageUrl: storefrontImages.heroOffer,
          imageAlt: 'عرض ترويجي داخل المتجر',
          ctaLabel: 'شاهد العرض',
          ctaTarget: '/categories/offers',
        },
        {
          id: 'hero-best-sellers',
          type: 'product',
          supportingLabel: 'الأكثر مبيعًا',
          title: 'ابدأ من المنتجات الأكثر طلبًا',
          description:
            'إذا كنت تريد الوصول الأسرع، ابدأ من الفئات والمنتجات التي يختارها الزبائن أكثر من غيرها.',
          imageUrl: storefrontImages.heroBestSellers,
          imageAlt: 'قسم المنتجات الأكثر مبيعًا',
          ctaLabel: 'عرض المنتجات',
          ctaTarget: '/categories/best-sellers',
        },
      ]
    : [
        {
          id: 'hero-brand',
          type: 'brand-message',
          supportingLabel: 'Store message',
          title: 'Everything for the modern home in one place',
          description:
            'Browse core products and selected offers quickly, then place an order without signup friction.',
          imageUrl: storefrontImages.heroBrand,
          imageAlt: 'Store message banner',
          ctaLabel: 'Browse now',
          ctaTarget: '/products',
        },
        {
          id: 'hero-offer',
          type: 'promotion',
          supportingLabel: 'Special offer',
          title: 'Selected offers that make decisions easier',
          description:
            'Clear products, direct pricing, and a shopping flow designed to stay simple and easy to follow.',
          imageUrl: storefrontImages.heroOffer,
          imageAlt: 'Promotional store banner',
          ctaLabel: 'View offer',
          ctaTarget: '/categories/offers',
        },
        {
          id: 'hero-best-sellers',
          type: 'product',
          supportingLabel: 'Best sellers',
          title: 'Start with the products customers choose most',
          description:
            'When speed matters, jump into the categories and items that help people buy with less hesitation.',
          imageUrl: storefrontImages.heroBestSellers,
          imageAlt: 'Best selling products section',
          ctaLabel: 'View products',
          ctaTarget: '/categories/best-sellers',
        },
      ],
)

const featuredCategories = computed<FeaturedCategoryItem[]>(() =>
  storefrontCategories
    .filter((category) => category.status === 'active' && category.isFeatured)
    .slice(0, 4)
    .map((category) => ({
      id: category.id,
      name: props.locale === 'ar' ? category.name : category.nameEn || category.name,
      slug: category.slug,
      productsCount: category.productsCount,
      ...(category.imageUrl ? { imageUrl: category.imageUrl } : {}),
      ...(category.icon ? { icon: category.icon } : {}),
    })),
)

const featuredProducts = computed<StorefrontProduct[]>(() =>
  storefrontProducts.filter((product) => product.isFeatured).slice(0, 4),
)

const trustItems = computed<TrustItem[]>(() =>
  props.locale === 'ar'
    ? [
        {
          id: 'trust-delivery',
          icon: '↯',
          title: 'توصيل سريع',
          description: 'وصول أسرع للطلبات داخل المدينة مع خطوات طلب واضحة ومباشرة.',
        },
        {
          id: 'trust-ordering',
          icon: '✓',
          title: 'طلب بدون تسجيل',
          description: 'يمكن للزبون إتمام الطلب بسهولة بدون إنشاء حساب أو تعقيد إضافي.',
        },
        {
          id: 'trust-whatsapp',
          icon: '◉',
          title: 'دعم عبر واتساب',
          description: 'التواصل السريع متاح للمساعدة قبل الشراء أو عند وجود أي استفسار.',
        },
        {
          id: 'trust-quality',
          icon: '◆',
          title: 'منتجات مضمونة',
          description: 'عرض واضح للمنتجات الأساسية مع معلومات مختصرة تساعد على اتخاذ القرار.',
        },
      ]
    : [
        {
          id: 'trust-delivery',
          icon: '↯',
          title: 'Fast delivery',
          description:
            'Quicker order handling inside the city with a clear and direct purchase flow.',
        },
        {
          id: 'trust-ordering',
          icon: '✓',
          title: 'No signup required',
          description: 'Customers can place an order easily without creating an account first.',
        },
        {
          id: 'trust-whatsapp',
          icon: '◉',
          title: 'WhatsApp support',
          description: 'Quick support is available before purchase and for any product questions.',
        },
        {
          id: 'trust-quality',
          icon: '◆',
          title: 'Reliable products',
          description:
            'Core products are presented clearly to help shoppers decide with less hesitation.',
        },
      ],
)

const contactCta = computed<ContactCtaData>(() =>
  props.locale === 'ar'
    ? {
        title: 'هل لديك استفسار قبل الطلب؟',
        description:
          'يمكنك التواصل معنا بسهولة عبر واتساب أو الانتقال إلى صفحة التواصل إذا كنت تحتاج تفاصيل أكثر.',
        whatsappNumber: '9647701234567',
        whatsappMessage: 'مرحباً، لدي استفسار قبل الطلب.',
        contactPageUrl: '/contact',
      }
    : {
        title: 'Do you have a question before ordering?',
        description:
          'You can contact us quickly on WhatsApp or open the contact page if you need more details.',
        whatsappNumber: '9647701234567',
        whatsappMessage: 'Hello, I have a question before placing an order.',
        contactPageUrl: '/contact',
      },
)

const footerData = computed<StorefrontFooterData>(() =>
  props.locale === 'ar'
    ? {
        storeName: 'متجر البيت الحديث',
        shortDescription: 'متجر يوفر منتجات أساسية مختارة بعناية مع تجربة طلب واضحة وسريعة.',
        phoneNumber: '07701234567',
        whatsappNumber: '9647701234567',
        email: 'hello@modernhome.iq',
        quickLinks: [
          { label: 'الرئيسية', href: '/' },
          { label: 'المنتجات', href: '/products' },
          { label: 'الفئات', href: '/categories/best-sellers' },
          { label: 'تواصل معنا', href: '/contact' },
        ],
        policyLinks: [
          { label: 'سياسة الخصوصية', href: '/privacy' },
          { label: 'الشروط والأحكام', href: '/terms' },
        ],
        currentYear: new Date().getFullYear(),
      }
    : {
        storeName: 'Modern Home Store',
        shortDescription:
          'A storefront for carefully selected essentials with a clear and fast ordering flow.',
        phoneNumber: '07701234567',
        whatsappNumber: '9647701234567',
        email: 'hello@modernhome.iq',
        quickLinks: [
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Categories', href: '/categories/best-sellers' },
          { label: 'Contact us', href: '/contact' },
        ],
        policyLinks: [
          { label: 'Privacy Policy', href: '/privacy' },
          { label: 'Terms & Conditions', href: '/terms' },
        ],
        currentYear: new Date().getFullYear(),
      },
)

function handleAddToCart(product: StorefrontProduct) {
  props.onAddToCart?.(product)
}
</script>

<template>
  <main class="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
    <section class="space-y-10 sm:space-y-12">
      <div
        class="relative overflow-hidden rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-5 py-2 shadow-[var(--shadow-low)] w-fit"
      >
        <div
          class="absolute inset-y-0 w-16 bg-[linear-gradient(90deg,_transparent,_var(--hero-glow),_transparent)]"
          :class="direction === 'rtl' ? 'right-0' : 'left-0'"
          aria-hidden="true"
        />
        <p class="text-label relative font-medium text-[var(--color-primary)]">
          {{ pageCopy.eyebrow }}
        </p>
      </div>

      <HomeHeroSection :slides="heroSlides" :locale="locale" :direction="direction" />

      <FeaturedCategoriesSection :categories="featuredCategories" :locale="locale" />

      <FeaturedProductsSection
        :products="featuredProducts"
        :locale="locale"
        @add-to-cart="handleAddToCart"
      />

      <TrustSection :items="trustItems" :locale="locale" />

      <ContactCtaSection :cta="contactCta" :locale="locale" />

      <p
        v-if="searchValue"
        class="text-control inline-flex rounded-full border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] px-4 py-2 text-[var(--color-on-surface)] shadow-[var(--shadow-low)]"
      >
        {{ pageCopy.searchResultPrefix }} {{ searchValue }}
      </p>

      <StorefrontFooter :footer="footerData" :locale="locale" />
    </section>
  </main>
</template>

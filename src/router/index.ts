import { createRouter, createWebHistory } from 'vue-router'

import StorefrontCategoryProductsPage from '@/storefront/features/categories/pages/StorefrontCategoryProductsPage.vue'
import StorefrontCategoriesPage from '@/storefront/features/categories/pages/StorefrontCategoriesPage.vue'
import StorefrontCartPage from '@/storefront/features/cart/pages/StorefrontCartPage.vue'
import StorefrontHomePage from '@/storefront/features/home/pages/StorefrontHomePage.vue'
import StorefrontProductDetailsPage from '@/storefront/features/products/pages/StorefrontProductDetailsPage.vue'
import StorefrontProductsPage from '@/storefront/features/products/pages/StorefrontProductsPage.vue'
import StorefrontPagePlaceholder from '@/storefront/layout/StorefrontPagePlaceholder.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: StorefrontHomePage,
    },
    {
      path: '/products',
      component: StorefrontProductsPage,
    },
    {
      path: '/products/:slug',
      component: StorefrontProductDetailsPage,
    },
    {
      path: '/categories',
      component: StorefrontCategoriesPage,
    },
    {
      path: '/contact',
      component: StorefrontPagePlaceholder,
      props: {
        eyebrow: 'Storefront / Contact',
        title: 'تواصل',
        description: 'هذه صفحة تجريبية لربط الترويسة بالتنقل الداخلي عبر Vue Router.',
      },
    },
    {
      path: '/privacy',
      component: StorefrontPagePlaceholder,
      props: {
        eyebrow: 'Storefront / Privacy',
        title: 'سياسة الخصوصية',
        description: 'هذه صفحة تجريبية لربط الـ Footer بروابط السياسات داخل المتجر.',
      },
    },
    {
      path: '/terms',
      component: StorefrontPagePlaceholder,
      props: {
        eyebrow: 'Storefront / Terms',
        title: 'الشروط والأحكام',
        description: 'هذه صفحة تجريبية لربط روابط الشروط والأحكام عبر الـ Footer.',
      },
    },
    {
      path: '/cart',
      component: StorefrontCartPage,
    },
    {
      path: '/categories/:slug',
      component: StorefrontCategoryProductsPage,
    },
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
})

export default router

import { describe, it, expect } from 'vitest'

import { createPinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '../App.vue'
import StorefrontHomePage from '@/storefront/features/home/pages/StorefrontHomePage.vue'

describe('App', () => {
  it('mounts the storefront home page with router context', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/',
          component: StorefrontHomePage,
        },
      ],
    })

    router.push('/')
    await router.isReady()

    const wrapper = mount(App, {
      global: {
        plugins: [createPinia(), router],
      },
    })

    expect(wrapper.text()).toContain('متجر البيت الحديث')
    expect(wrapper.text()).toContain('كل ما يحتاجه البيت الحديث')
  })
})

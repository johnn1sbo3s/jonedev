// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'JoneDev',
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in',
    },
  },
  devtools: { enabled: false },
  compatibilityDate: '2025-05-15',
  future: {
    compatibilityVersion: 4,
  },

  modules: ['@nuxt/eslint', '@nuxtjs/tailwindcss', '@nuxt/fonts', '@nuxt/icon', '@nuxt/scripts', '@nuxtjs/i18n'],
  icon: {
    mode: 'svg',
  },

  fonts: {
    families: [
      { name: 'Bricolage Grotesque', provider: 'google', weights: [500, 600, 700, 800] },
      { name: 'Manrope', provider: 'google', weights: [400, 500, 600, 700] },
    ],
  },

  i18n: {
    baseUrl: 'https://jonedev.vercel.app',
    locales: [
      { code: 'en', language: 'en', name: 'English', file: 'en.json' },
      { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.json' },
      { code: 'es', language: 'es', name: 'Español', file: 'es.json' },
    ],
    defaultLocale: 'en',
    langDir: 'locales',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
  },

  scripts: {
    registry: {
      clarity: {
        id: 'ruuv9lie14',
      },
    },
  },

  css: ['~/assets/css/main.css'],
})

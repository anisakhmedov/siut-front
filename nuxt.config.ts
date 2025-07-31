// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  ssr: true,
  target: 'static',
  router: {
    base: '/'
  },
  css: ['~/assets/css/style.css'],
  app: {
    head: {
      title: 'BRATFARM', // default fallback title
      charset: 'utf-16',
      viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    },
  },
  modules: ['@nuxtjs/i18n'],
  // plugins: ['~/plugins/axios.ts'],
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:6000/',
    }
  },
  i18n: {
    strategy: 'prefix_except_default', // Важно!
    defaultLocale: 'en',
    lazy: true,
    langDir: 'locales/',
    locales: [
      { code: 'en', name: 'English', file: 'en.json' },
      { code: 'ru', name: 'Russia', file: 'ru.json' }
    ]
  },
});
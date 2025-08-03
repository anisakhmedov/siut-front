// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  ssr: true,
  target: 'static',
  router: {
    base: '/'
  },
  css: ['~/assets/css/style.css'],
  app: {
    head: {
      title: 'Student CRM', // default fallback title
      charset: 'utf-16',
      viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/logo.ico' }
      ]
    },
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:6000/',
    }
  },
});     
export default defineNuxtConfig({
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: "BratFarm",
    htmlAttrs: {
      lang: "en",
    },
    target: "static",
    icon: {
      mode: "css",
      cssLayer: "base",
    },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { hid: "description", name: "description", content: "" },
      { name: "format-detection", content: "telephone=no" },
    ],
    link: [{ rel: "icon", type: "image/x-icon", href: "/logo.ico" }],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ["~/assets/css/style.css"],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: ["@nuxt/icon", "@nuxt/fonts", "@nuxt/image", "@nuxtjs/i18n"],
  i18n: {
    defaultLocale: "ru",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    },
    // Поддерживаемые языки
    locales: [
      {
        code: "en",
        iso: "en-US",
        file: "en.json",
        name: "English",
      },
      {
        code: "ru",
        iso: "ru-RU",
        file: "ru.json",
        name: "Русский",
      },
    ],
    // Включаем загрузку из файлов
    lazy: true,
    langDir: "locales/", // директория, где будут лежать json-файлы с переводами
    strategy: "no_prefix",
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {},
});

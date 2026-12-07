// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: '2026-12-07',
  runtimeConfig: {
    public: {
      instagram: 'https://www.instagram.com/visualclub_studio',
      email: 'hi@visualclub-studio.com',
      emailReversed: 'moc.oiduts-bulclausiv@ih',
      linkedin: 'https://www.linkedin.com/in/alexis-girard-a08894143/',
      gallery: 'http://www.bananamisu.fr/',
    },
  },
  css: ['~/assets/styles/main.scss'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/styles/_vars.scss" as *;\n',
        },
      },
    },
  },
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/robots',
    '@nuxtjs/device',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
  ],
  i18n: {
    defaultLocale: 'en',
    detectBrowserLanguage: false,
    locales: [
      {
        code: 'en',
        name: 'En',
        nameMobile: 'Not in French ',
        language: 'en-US',
      },
      {
        code: 'fr',
        name: 'Fr',
        nameMobile: 'Français',
        language: 'fr-FR',
      },
    ],
  },
  pinia: {
    storesDirs: ['./store/**'],
  },
})

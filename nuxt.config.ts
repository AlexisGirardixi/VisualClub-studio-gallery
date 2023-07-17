// https://v3.nuxtjs.org/api/configuration/nuxt.config

export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      instagram: 'https://www.instagram.com/visualclub_studio',
      email: 'hi@visualclub-studio.com',
      emailReversed: 'moc.oiduts-bulclausiv@ih',
      linkedin: 'https://www.linkedin.com/in/alexis-girard-a08894143/',
      gallery: 'http://www.bananamisu.fr/',
    },
  },
  css: ['@/assets/styles/main.scss'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/assets/styles/_vars.scss" as *; ',
        },
      },
    },
  },
  modules: [
    ['@nuxtjs/robots', { UserAgent: '*' }],
    '@nuxtjs/device',
    [
      '@nuxtjs/i18n',

      {
        defaultLocale: 'en',
        detectBrowserLanguage: false,
        lagacy: false,
        locales: [
          {
            code: 'en',
            name: 'En',
            nameMobile: 'Not in French ',
            iso: 'en-US',
          },
          {
            code: 'fr',
            name: 'Fr',
            nameMobile: 'Français',
            iso: 'fr-FR',
          },
        ],
      },
    ],
    '@nuxtjs/device',
    ['@pinia/nuxt', { autoImports: ['defineStore'] }],
  ],
  device: {
    refreshOnResize: true,
  },
  robots: {
    UserAgent: '*',
  },
})

// https://v3.nuxtjs.org/api/configuration/nuxt.config

export default defineNuxtConfig({
  image: {
    format: ['webp'],
  },
  css: ['@/assets/styles/main.scss'],

  runtimeConfig: {},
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
    '@nuxt/image',
  ],
})

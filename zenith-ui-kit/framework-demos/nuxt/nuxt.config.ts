// Nuxt 4 SSR demo configuration.
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  telemetry: false,
  compatibilityDate: '2026-01-01',
  css: ['../shared/styles.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'fa', dir: 'rtl', class: 'dark' },
      title: 'میز پشتیبانی — Nuxt | دموهای Zenith',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'دموی SSR میز پشتیبانی Zenith با Nuxt 4 و @zenith/mock' },
      ],
      link: [{ rel: 'icon', href: 'data:,' }],
    },
  },
  nitro: {
    preset: 'node-server',
  },
});

export default defineNuxtConfig({
  compatibilityDate: '2026-12-15',
  devtools: { enabled: true },
  ssr: true,
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: [
        '/',
        '/eglise',
        '/leadership',
        '/enseignements',
        '/vie-eglise',
        '/contact',
        '/dimes-et-offrandes'
      ]
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'CEEV Paris — Foi, communion et mission',
      meta: [
        {
          name: 'description',
          content: 'Découvrez CEEV Paris, une communauté chrétienne accueillante. Informations, enseignements et vie de l’église.'
        },
        { name: 'theme-color', content: '#142D4E' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
        }
      ]
    }
  },
  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: ''
  },
  typescript: {
    strict: true,
    typeCheck: true
  }
})

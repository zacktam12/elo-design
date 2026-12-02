import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/image',
    '@nuxt/fonts',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: {
    families: [
      {
        name: 'Cormorant Garamond',
        provider: 'google',
        weights: [400, 500, 600, 700],
        styles: ['normal', 'italic'],
      },
      {
        name: 'Inter',
        provider: 'google',
        weights: [300, 400, 500, 600],
        styles: ['normal'],
      },
    ],
  },

  image: {
    quality: 85,
    format: ['webp', 'avif', 'png'],
  },

  runtimeConfig: {
    public: {
      brandName: process.env.NUXT_PUBLIC_BRAND_NAME || 'ELO DESIGN',
      defaultCurrency: process.env.NUXT_PUBLIC_DEFAULT_CURRENCY || 'ETB',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'ELO DESIGN — Ethiopian Habesha Kemis Couture',
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/brand/elo-design-mark.png' },
      ],
      meta: [
        {
          name: 'description',
          content:
            'Tradition Woven Into Elegance. ELO DESIGN luxury Ethiopian Habesha Kemis couture for purchase, ceremonial rental, and bespoke custom design.',
        },
        { name: 'theme-color', content: '#6B0E21' },
      ],
    },
  },
})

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

  nitro: {
    preset: process.env.VERCEL ? 'vercel' : undefined,
  },

  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    },
    '/images/**': {
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    },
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
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },

  runtimeConfig: {
    public: {
      brandName: process.env.NUXT_PUBLIC_BRAND_NAME || 'ELO DESIGN',
      defaultCurrency: process.env.NUXT_PUBLIC_DEFAULT_CURRENCY || 'ETB',
      siteUrl:
        process.env.NUXT_PUBLIC_SITE_URL ||
        (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'),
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

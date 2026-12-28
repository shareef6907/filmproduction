import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/*.json$'],
    },
    sitemap: 'https://www.filmproductionbahrain.com/sitemap.xml',
  }
}

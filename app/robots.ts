import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/services/',
      disallow: ['/admin/', '/private/'],
    },
    sitemap: 'https://odaat1.com/sitemap.xml',
  }
}
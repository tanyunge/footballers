import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://footballers.com'
  
  const routes = [
    '',
    '/about',
    '/football-vertical',
    '/solutions',
    '/audience',
    '/product',
    '/case-studies',
    '/insights',
    '/contact',
    '/privacy',
    '/terms',
    '/cookies',
    '/disclaimer',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/contact' ? 0.9 : 0.8,
  }))
}

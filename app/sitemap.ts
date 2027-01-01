import { MetadataRoute } from 'next'
import { categorySlugs, SITE_URL } from '@/lib/ai-tools'
import { categoryNames } from '@/lib/projects'
import { freeTools } from '@/lib/tools'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    { url: SITE_URL, lastModified },
    ...Object.keys(categoryNames).map((slug) => ({ url: `${SITE_URL}/projects/${slug}`, lastModified })),
    { url: `${SITE_URL}/ai-tools`, lastModified },
    ...categorySlugs.map((slug) => ({ url: `${SITE_URL}/ai-tools/${slug}`, lastModified })),
    { url: `${SITE_URL}/tools`, lastModified },
    ...freeTools.map(({ slug }) => ({ url: `${SITE_URL}/tools/${slug}`, lastModified })),
    { url: `${SITE_URL}/privacy-policy`, lastModified },
    { url: `${SITE_URL}/terms`, lastModified },
  ]
}

import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Required with output: 'export' — build this route once as a static file.
export const dynamic = 'force-static'
import { TOWNS } from '@/lib/towns'

// Generates /sitemap.xml at build time from SITE_URL + the town list, so a new
// town page appears here automatically. /thank-you and /review are left out
// on purpose (noindex utility pages).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1.0 },
    ...TOWNS.map((town) => ({
      url: `${SITE_URL}/${town.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/careers`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}

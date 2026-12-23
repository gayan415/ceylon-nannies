import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Required with output: 'export' — build this route once as a static file.
export const dynamic = 'force-static'

// Generates /robots.txt at build time (replaces the hand-written public file).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}

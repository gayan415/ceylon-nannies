// Single source for the site's address. Always www — Google treats the www and
// non-www addresses as different URLs, so every canonical, og:url, schema url,
// robots.txt and sitemap entry is built from this.
export const SITE_URL = 'https://www.ceylonnannies.com'

// Homepage share text — also the fallback for pages without their own.
export const SITE_OG_TITLE = 'Nanny & Babysitter in Sri Lanka — Premier In-Hotel Childcare'
export const SITE_OG_DESCRIPTION =
  'Premier English-speaking nanny and babysitter service across Sri Lanka. Background-verified. Video check-ins on request. Colombo, Galle, Mirissa, Arugam Bay, Hiriketiya & more.'

// Shared Open Graph fields. In Next.js a page's `openGraph` REPLACES the
// layout's entirely, so pages spread these and add their own title,
// description and url. Never put a fixed `url` here or in the root layout —
// child pages would inherit it and claim to be the homepage.
export const OPEN_GRAPH_DEFAULTS = {
  siteName: 'Ceylon Nannies',
  locale: 'en_US',
  type: 'website' as const,
  images: [
    {
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Ceylon Nannies — Premier Childcare for Traveling Families',
    },
  ],
}

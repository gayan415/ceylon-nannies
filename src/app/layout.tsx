import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { GoogleAnalytics } from '@/components/google-analytics'
import { StructuredData } from '@/components/structured-data'
import { SITE_URL, SITE_OG_TITLE, SITE_OG_DESCRIPTION, OPEN_GRAPH_DEFAULTS } from '@/lib/site'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Nanny & Babysitter in Sri Lanka — Premier In-Hotel Childcare | Colombo, Galle, Ella & Arugam Bay',
  description: 'Premier English-speaking nanny and babysitter service across Sri Lanka. In-hotel, in-villa & in-home childcare in Colombo, Negombo, Ella, Galle, Mirissa, Hiriketiya, Weligama, Unawatuna, Tangalle, Hambantota and more. Background-verified. Video check-ins on request. Book via WhatsApp.',
  keywords: 'nanny sri lanka, babysitter sri lanka, nannies sri lanka, nanny colombo, babysitter colombo, nanny ella, nanny arugam bay, babysitter arugam bay, babysitter negombo, babysitter mirissa, nanny hiriketiya, babysitter weligama, nanny galle, childcare unawatuna, nanny hambantota, hotel babysitter sri lanka, nanny near me, babysitter near me, nanny service for kids, ceylon nannies',
  // No canonical or og:url here on purpose — each page sets its own
  // (a fixed one in the layout would be inherited by every child page).
  openGraph: {
    ...OPEN_GRAPH_DEFAULTS,
    title: SITE_OG_TITLE,
    description: SITE_OG_DESCRIPTION,
  },
  icons: {
    icon: '/favicon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StructuredData />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  )
}

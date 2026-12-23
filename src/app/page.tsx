import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { CameraSection } from '@/components/camera-section'
import { Pricing } from '@/components/pricing'
import { Calculator } from '@/components/calculator'
import { About } from '@/components/about'
import { OurStory } from '@/components/our-story'
import { Reviews } from '@/components/reviews'
import { TrustSection } from '@/components/trust-section'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FAQ } from '@/components/faq'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { SITE_URL, SITE_OG_TITLE, SITE_OG_DESCRIPTION, OPEN_GRAPH_DEFAULTS } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  openGraph: {
    ...OPEN_GRAPH_DEFAULTS,
    title: SITE_OG_TITLE,
    description: SITE_OG_DESCRIPTION,
    url: SITE_URL,
  },
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Reviews />
        <HowItWorks />
        <CameraSection />
        <Pricing />
        <Calculator />
        <About />
        <OurStory />
        <TrustSection />
        <AreasWeServe />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

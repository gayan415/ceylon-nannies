import type { Metadata } from 'next'
import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Footer } from '@/components/footer'
import { SITE_URL, OPEN_GRAPH_DEFAULTS } from '@/lib/site'

const PRIVACY_TITLE = 'Privacy Policy — Ceylon Nannies'
const PRIVACY_DESCRIPTION = 'How Ceylon Nannies collects, uses, and protects your personal information and your family\'s details.'

export const metadata: Metadata = {
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: {
    ...OPEN_GRAPH_DEFAULTS,
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    url: `${SITE_URL}/privacy`,
  },
}

export default function PrivacyPage() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-ocean-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5">
            <Logo className="w-9 h-9" />
            <span className="text-lg font-bold text-ocean-900">Ceylon Nannies</span>
          </Link>
          <Link href="/" className="text-sm text-ocean-600 hover:text-ocean-800 transition-colors">
            &larr; Back to home
          </Link>
        </div>
      </header>

      <main className="pt-24 pb-16 md:pt-32 md:pb-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-ocean-950 mb-3">
            Privacy Policy
          </h1>
          <p className="text-ocean-500 mb-10">
            Your family&apos;s trust means everything to us. Here&apos;s exactly how we
            handle your information — in plain English.
          </p>

          <div className="space-y-8 text-ocean-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-ocean-950 mb-3">What we collect</h2>
              <p className="mb-3">
                We only collect what we need to care for your child and arrange your booking:
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  <strong>Contact details</strong> — your name, the phone number you use
                  to message us on WhatsApp, and your email address (so Stripe can send
                  your payment receipt).
                </li>
                <li>
                  <strong>Booking details</strong> — your accommodation, dates, times, and
                  the number of children.
                </li>
                <li>
                  <strong>Your child&apos;s information</strong> — details you choose to share
                  with us, such as age, allergies, dietary needs, routines, and any medical
                  information relevant to their care.
                </li>
                <li>
                  <strong>Payment records</strong> — the amount, date, and status of each
                  payment. We never see or store your card details (see below).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ocean-950 mb-3">Payments</h2>
              <p>
                All payments are made in USD by card through <strong>Stripe</strong>, a secure,
                globally trusted payment provider. After your session we send you a Stripe
                payment link on WhatsApp. Your card details are entered directly with Stripe
                and handled under{' '}
                <a
                  href="https://stripe.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ocean-700 underline hover:text-ocean-900"
                >
                  Stripe&apos;s privacy policy
                </a>
                {' '}— Ceylon Nannies never sees or stores your card number. We do not accept cash.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ocean-950 mb-3">Video check-ins</h2>
              <p className="mb-3">
                Whenever you&apos;d like, you can request a video check-in and your nanny will
                video-call you to see your little one. When you use it:
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li>It&apos;s a <strong>live video call</strong> between you and your nanny — nothing is recorded or stored.</li>
                <li>
                  <strong>The call is private</strong> — just between you and Ceylon Nannies, never shared with anyone else.
                </li>
                <li>
                  You can check in <strong>as often as you like</strong> during the session — simply message us.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ocean-950 mb-3">How we use your information</h2>
              <p>
                We use your information solely to arrange and provide your childcare booking,
                to keep your child safe, to stay in touch with you before, during, and
                after the session, and to keep accurate booking and payment records for our
                accounts and audits. That&apos;s it.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ocean-950 mb-3">We never sell or share your data</h2>
              <p>
                We do not sell, rent, or share your personal information — or your child&apos;s
                details — with any third parties for marketing or any other purpose. The only
                exceptions are Stripe, which processes your payment on our behalf, and Google
                Analytics, which gives us website usage statistics (see below). Otherwise, your
                information stays between you and Ceylon Nannies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ocean-950 mb-3">Analytics &amp; cookies</h2>
              <p className="mb-3">
                We use <strong>Google Analytics</strong> to understand how visitors use our
                website — for example, which pages are viewed and which buttons are tapped — so we
                can improve it. It uses cookies and collects device and approximate-location
                information. We don&apos;t use it for advertising, and it never includes your
                child&apos;s details.
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  Visitors in the <strong>EU, UK, and Switzerland</strong> are asked first —
                  analytics cookies stay off unless you accept.
                </li>
                <li>
                  You can change your choice at any time using <strong>Cookie settings</strong> at
                  the bottom of every page.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ocean-950 mb-3">Your choices</h2>
              <p>
                You can ask us at any time to see, correct, or delete the information we hold
                about you and your family. Just reach out and we&apos;ll take care of it
                promptly. (We may need to keep basic booking and payment records — your name,
                contact details, and payment history — for our accounts and audits.)
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ocean-950 mb-3">Contact us</h2>
              <p className="mb-4">
                For any privacy questions or data requests, message us anytime:
              </p>
              <a
                data-cta="privacy"
                href="https://wa.me/14034044643"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
              >
                Message us on WhatsApp
              </a>
              <p className="mt-4 text-sm text-ocean-600">
                Prefer email? Write to us at{' '}
                <a href="mailto:ceylonnannies@gmail.com" className="text-ocean-700 underline hover:text-ocean-900">
                  ceylonnannies@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

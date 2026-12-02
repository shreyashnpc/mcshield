'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
              <p>By accessing and using MCShield services, you accept and agree to be bound by these Terms of Service.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">2. Service Description</h2>
              <p>MCShield provides DDoS protection, bot filtering, and security services for Minecraft servers. We reserve the right to modify or discontinue services at any time.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">3. User Responsibilities</h2>
              <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. You agree to use the service only for lawful purposes.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">4. Payment and Billing</h2>
              <p>All fees are charged in advance on a recurring basis. You authorize us to charge your payment method for all applicable fees. Refunds are subject to our Refund Policy.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">5. Prohibited Uses</h2>
              <p>You may not use our service to:</p>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe upon intellectual property rights</li>
                <li>Transmit malicious code or harmful content</li>
                <li>Interfere with or disrupt the service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">6. Limitation of Liability</h2>
              <p>MCShield shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">7. Termination</h2>
              <p>We may terminate or suspend your account immediately for violation of these terms. You may cancel your subscription at any time.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">8. Changes to Terms</h2>
              <p>We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">9. Contact</h2>
              <p>For questions about these terms, please contact us at <Link href="/contact" className="text-white hover:underline">support</Link>.</p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}


'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">1. Information We Collect</h2>
              <p>We collect information you provide directly, including:</p>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li>Account information (email, username)</li>
                <li>Payment information (processed securely through third-party providers)</li>
                <li>Server configuration and usage data</li>
                <li>Communication records when you contact support</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">2. How We Use Your Information</h2>
              <p>We use collected information to:</p>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li>Provide and maintain our services</li>
                <li>Process payments and manage subscriptions</li>
                <li>Send service-related communications</li>
                <li>Improve our services and develop new features</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">3. Data Sharing</h2>
              <p>We do not sell your personal information. We may share data with:</p>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li>Payment processors for transaction processing</li>
                <li>Service providers who assist in operations</li>
                <li>Legal authorities when required by law</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">4. Data Security</h2>
              <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">5. Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Export your data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">6. Cookies</h2>
              <p>We use cookies to enhance your experience. See our <Link href="/cookies" className="text-white hover:underline">Cookie Policy</Link> for details.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">7. GDPR Compliance</h2>
              <p>We comply with GDPR requirements. EU residents have additional rights regarding their personal data. Contact us to exercise these rights.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">8. Children's Privacy</h2>
              <p>Our service is not intended for users under 13. We do not knowingly collect information from children.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">9. Changes to This Policy</h2>
              <p>We may update this policy periodically. We will notify you of significant changes via email or service notification.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">10. Contact</h2>
              <p>For privacy inquiries, contact us at <Link href="/contact" className="text-white hover:underline">support</Link>.</p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}


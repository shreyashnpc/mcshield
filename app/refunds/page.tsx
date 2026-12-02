'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function RefundsPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Refund Policy</h1>
          <p className="text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">1. Refund Eligibility</h2>
              <p>Refunds are available within 30 days of purchase for new subscriptions. Refunds are processed to the original payment method within 5-10 business days.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">2. Refund Conditions</h2>
              <p>To be eligible for a refund:</p>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li>Request must be made within 30 days of initial purchase</li>
                <li>Service must not have been used excessively during the period</li>
                <li>No violation of our Terms of Service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">3. Non-Refundable Items</h2>
              <p>The following are not eligible for refunds:</p>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li>Renewal subscriptions after initial 30-day period</li>
                <li>Services used beyond reasonable trial period</li>
                <li>Add-ons or one-time purchases</li>
                <li>Accounts terminated for policy violations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">4. Processing Time</h2>
              <p>Refunds are typically processed within 5-10 business days after approval. Processing time may vary based on your payment provider.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">5. Cancellation</h2>
              <p>You may cancel your subscription at any time. Cancellation prevents future charges but does not entitle you to a refund for the current billing period unless requested within the refund window.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">6. Chargebacks</h2>
              <p>Filing a chargeback may result in immediate account suspension. Please contact us directly to resolve any billing issues before initiating a chargeback.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">7. Requesting a Refund</h2>
              <p>To request a refund, please contact our support team through the <Link href="/contact" className="text-white hover:underline">contact page</Link> with your account details and reason for the refund request.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">8. Contact</h2>
              <p>For refund inquiries, contact us at <Link href="/contact" className="text-white hover:underline">support</Link>.</p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}


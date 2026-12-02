'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Cookie Policy</h1>
          <p className="text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">What Are Cookies</h2>
              <p>Cookies are small text files stored on your device when you visit our website. They help us provide a better experience and analyze usage patterns.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">Types of Cookies We Use</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Essential Cookies</h3>
                  <p>Required for the website to function properly. These include authentication cookies and session management.</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Analytics Cookies</h3>
                  <p>Help us understand how visitors interact with our website. We use this data to improve our services.</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Preference Cookies</h3>
                  <p>Remember your settings and preferences to personalize your experience.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">Third-Party Cookies</h2>
              <p>We may use third-party services that set cookies, including:</p>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                <li>Analytics providers</li>
                <li>Payment processors</li>
                <li>Authentication services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">Managing Cookies</h2>
              <p>You can control cookies through your browser settings. However, disabling essential cookies may affect website functionality.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">Cookie Duration</h2>
              <p>Cookies may be session-based (deleted when you close your browser) or persistent (remain until expiration or deletion).</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">Updates to This Policy</h2>
              <p>We may update this Cookie Policy from time to time. Please review periodically for changes.</p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}


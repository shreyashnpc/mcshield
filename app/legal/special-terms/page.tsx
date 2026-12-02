'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Shield, FileText, AlertTriangle, CheckCircle } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function SpecialTermsPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="container-max section-padding relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex justify-center mb-6"
            >
              <div className="p-4 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl border border-accent/30">
                <Shield className="w-8 h-8 text-accent" />
              </div>
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
              Special Terms & Conditions
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              Additional terms and conditions for specific services and enterprise agreements
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                Last updated: {new Date().toLocaleDateString()}
              </div>
              <div className="flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-yellow-400" />
                Version 1.0
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 relative">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <div className="space-y-8">
              {/* Section 1 */}
              <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <FileText className="w-6 h-6 mr-3 text-primary" />
                    1. Enterprise Service Agreements
                  </h2>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    Enterprise customers may be subject to additional terms outlined in their specific service agreement. These terms take precedence over the standard Terms of Service for enterprise accounts.
                  </p>
                  <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                    <li>Custom SLA guarantees and uptime commitments</li>
                    <li>Dedicated support channels and response times</li>
                    <li>Custom pricing and billing arrangements</li>
                    <li>Extended service guarantees and warranties</li>
                  </ul>
                </div>
              </div>

              {/* Section 2 */}
              <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <Shield className="w-6 h-6 mr-3 text-secondary" />
                    2. High-Volume Usage Terms
                  </h2>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    Customers exceeding standard plan limits may be subject to additional terms regarding usage, billing, and resource allocation.
                  </p>
                  <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                    <li>Overage charges for bandwidth exceeding plan limits</li>
                    <li>Resource allocation adjustments for sustained high usage</li>
                    <li>Custom mitigation strategies for large-scale deployments</li>
                    <li>Advanced monitoring and reporting requirements</li>
                  </ul>
                </div>
              </div>

              {/* Section 3 */}
              <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <AlertTriangle className="w-6 h-6 mr-3 text-accent" />
                    3. Beta and Experimental Features
                  </h2>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    Access to beta features, experimental services, or preview functionality is subject to additional terms and may be modified or discontinued at any time.
                  </p>
                  <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                    <li>No guaranteed uptime or support for beta features</li>
                    <li>Features may be removed or changed without notice</li>
                    <li>Data may be reset during beta testing periods</li>
                    <li>Feedback and participation in testing programs</li>
                  </ul>
                </div>
              </div>

              {/* Section 4 */}
              <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <CheckCircle className="w-6 h-6 mr-3 text-green-400" />
                    4. Compliance and Regulatory Requirements
                  </h2>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    Certain industries or jurisdictions may require additional compliance measures, which will be outlined in separate agreements.
                  </p>
                  <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                    <li>Industry-specific compliance requirements (HIPAA, GDPR, etc.)</li>
                    <li>Data residency and processing location requirements</li>
                    <li>Audit and reporting obligations</li>
                    <li>Custom security and access controls</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-12 relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl text-center"
            >
              <h3 className="text-xl font-bold text-white mb-4">Questions About Special Terms?</h3>
              <p className="text-gray-400 mb-6">
                Contact our legal team for clarification on any special terms or to discuss custom agreements.
              </p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-white to-gray-100 text-black px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300"
                >
                  Contact Legal Team
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}


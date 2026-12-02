'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Building, Handshake, Globe } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PartnersPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" />
        </div>
        
        <div className="container-max section-padding relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
              Our Partners
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Trusted partnerships with leading infrastructure and technology providers.
            </p>
          </motion.div>

          <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-12 backdrop-blur-xl max-w-4xl mx-auto">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            <div className="relative z-10 text-center">
              <Handshake className="w-16 h-16 text-accent mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-white mb-4">Partner With Us</h2>
              <p className="text-gray-400 mb-8">
                We work with leading cloud providers, data centers, and technology partners to deliver the best protection solutions.
              </p>
              <p className="text-gray-500 text-sm">
                Interested in becoming a partner? Contact us for partnership opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}




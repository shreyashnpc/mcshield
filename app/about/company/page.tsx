'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Building, Globe, Shield, Users, ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function CompanyPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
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
              About MCShield
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Leading provider of DDoS protection and security solutions for Minecraft servers worldwide.
            </p>
          </motion.div>

          <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-12 backdrop-blur-xl max-w-4xl mx-auto">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <Building className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                MCShield is dedicated to providing enterprise-grade DDoS protection and security solutions to game server operators worldwide. We combine cutting-edge technology with exceptional service to ensure your infrastructure stays protected and your players stay connected.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Globe className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-bold text-white mb-2">Global Reach</h3>
                  <p className="text-gray-400 text-sm">50+ edge locations worldwide</p>
                </div>
                <div>
                  <Shield className="w-8 h-8 text-secondary mb-3" />
                  <h3 className="font-bold text-white mb-2">Enterprise Security</h3>
                  <p className="text-gray-400 text-sm">1.5+ Tbps mitigation capacity</p>
                </div>
                <div>
                  <Users className="w-8 h-8 text-accent mb-3" />
                  <h3 className="font-bold text-white mb-2">Trusted by Thousands</h3>
                  <p className="text-gray-400 text-sm">Serving game servers globally</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}




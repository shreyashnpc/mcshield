'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { BarChart3, TrendingUp, Activity, ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function AnalyticsPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
        </div>
        
        <div className="container-max section-padding relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block mb-6"
            >
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-sm font-medium text-purple-400">
                Analytics
              </span>
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
              Real-Time Analytics Dashboard
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive insights into traffic patterns, attack statistics, and performance metrics with real-time monitoring.
            </p>
          </motion.div>

          <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-12 backdrop-blur-xl max-w-4xl mx-auto">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
            <div className="relative z-10 text-center">
              <BarChart3 className="w-16 h-16 text-purple-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Analytics Features</h3>
              <p className="text-gray-400 mb-8">
                Track traffic patterns, monitor attack mitigation, analyze performance metrics, and generate detailed reports.
              </p>
              <Link href="/dashboard/analytics">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-white to-gray-100 text-black px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2 mx-auto"
                >
                  <span>View Dashboard</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}




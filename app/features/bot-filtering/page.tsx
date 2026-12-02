'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Bot, Brain, Shield, CheckCircle, ArrowRight, Eye, Cpu, Network, AlertCircle, TrendingUp } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { BentoGrid, type BentoItem } from '@/components/ui/bento-grid'
import Link from 'next/link'

export default function BotFilteringPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const botFilteringFeatures: BentoItem[] = [
    {
      title: "Machine Learning Detection",
      meta: "99.7% accuracy",
      description: "Advanced neural networks analyze traffic patterns, behavior signatures, and connection characteristics to identify bots in real-time.",
      icon: <Brain className="w-4 h-4 text-purple-400" />,
      status: "Active",
      tags: ["AI", "ML"],
      colSpan: 2,
      hasPersistentHover: true,
    },
    {
      title: "Behavioral Analysis",
      meta: "Real-time",
      description: "Analyzes player behavior patterns, connection timing, and interaction patterns to distinguish legitimate users from automated bots.",
      icon: <Eye className="w-4 h-4 text-blue-400" />,
      status: "Monitoring",
      tags: ["Analysis", "Detection"],
    },
    {
      title: "Pattern Recognition",
      meta: "Adaptive",
      description: "Continuously learns from new attack patterns and adapts to evolving bot techniques using advanced pattern matching algorithms.",
      icon: <Network className="w-4 h-4 text-green-400" />,
      status: "Learning",
      tags: ["Patterns", "Adaptive"],
      colSpan: 2,
    },
    {
      title: "Zero False Positives",
      meta: "99.7% accuracy",
      description: "Trained to avoid blocking legitimate players while catching sophisticated bot attacks with minimal impact on user experience.",
      icon: <Shield className="w-4 h-4 text-red-400" />,
      status: "Optimized",
      tags: ["Security", "Accuracy"],
    },
    {
      title: "Performance Metrics",
      meta: "Live stats",
      description: "Real-time monitoring of bot detection rates, false positive statistics, and system performance with detailed analytics dashboard.",
      icon: <TrendingUp className="w-4 h-4 text-cyan-400" />,
      status: "Tracking",
      tags: ["Analytics", "Metrics"],
    },
    {
      title: "Custom Rules",
      meta: "Flexible",
      description: "Create custom filtering rules and whitelist trusted sources while maintaining automated protection against new threats.",
      icon: <Cpu className="w-4 h-4 text-yellow-400" />,
      status: "Configurable",
      tags: ["Rules", "Custom"],
    },
  ]

  const capabilities = [
    {
      title: "Real-time Detection",
      description: "Detects and blocks bots within milliseconds of connection",
      icon: CheckCircle,
      color: "text-green-400"
    },
    {
      title: "Adaptive Learning",
      description: "Continuously improves detection accuracy through machine learning",
      icon: Brain,
      color: "text-purple-400"
    },
    {
      title: "Low False Positives",
      description: "Advanced algorithms ensure legitimate players are never blocked",
      icon: Shield,
      color: "text-blue-400"
    },
  ]

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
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
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-green-500/20 to-purple-500/20 border border-green-500/30 rounded-full text-sm font-medium text-green-400">
                Bot Filtering
              </span>
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
              AI-Powered Bot Detection
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Machine learning algorithms distinguish legitimate players from malicious bots with 99.7% accuracy. 
              Protect your server from automated attacks while ensuring seamless experience for real players.
            </p>
          </motion.div>

          {/* Key Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-5xl mx-auto"
          >
            {capabilities.map((cap, index) => {
              const Icon = cap.icon
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl" />
                  <div className="relative z-10">
                    <Icon className={`w-8 h-8 ${cap.color} mb-4`} />
                    <h3 className="text-lg font-bold text-white mb-2">{cap.title}</h3>
                    <p className="text-gray-400 text-sm">{cap.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-20 relative bg-black">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4 text-center">Advanced Detection Features</h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto">
              Comprehensive bot detection powered by machine learning and behavioral analysis
            </p>
          </motion.div>
          <BentoGrid items={botFilteringFeatures} />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 relative">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our AI-powered system analyzes multiple signals to accurately identify bots
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { step: "1", title: "Connection Analysis", description: "Examines connection patterns, timing, and network characteristics" },
              { step: "2", title: "Behavioral Scoring", description: "Evaluates player behavior patterns and interaction signals" },
              { step: "3", title: "ML Classification", description: "Machine learning model classifies connections as bot or legitimate" }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-green-500/30 mb-4">
                    <span className="text-2xl font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-12 backdrop-blur-xl max-w-3xl mx-auto overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-4">Protect Your Server from Bots</h2>
                <p className="text-gray-400 mb-8 text-lg">
                  Get started with AI-powered bot detection today
                </p>
                <Link href="/pricing">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-white to-gray-100 text-black px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2 mx-auto"
                  >
                    <span>View Pricing</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

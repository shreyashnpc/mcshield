'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Shield, Zap, Globe, Activity, CheckCircle, ArrowRight, Network, Target, AlertTriangle, TrendingUp } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { BentoGrid, type BentoItem } from '@/components/ui/bento-grid'
import Link from 'next/link'

export default function DDoSProtectionPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const protectionTechnologies: BentoItem[] = [
    {
      title: "XDP Filtering",
      meta: "10+ Gbps/core",
      description: "Kernel-bypass packet filtering at line rate for sub-microsecond processing. Extended Berkeley Packet Filter programs running directly in the Linux kernel.",
      icon: <Zap className="w-4 h-4 text-yellow-400" />,
      status: "Active",
      tags: ["Kernel", "Performance"],
      colSpan: 2,
      hasPersistentHover: true,
    },
    {
      title: "Real-time Detection",
      meta: "<100ms",
      description: "AI-powered traffic analysis detects attacks within 100ms using machine learning algorithms and behavioral pattern recognition.",
      icon: <Activity className="w-4 h-4 text-green-400" />,
      status: "Live",
      tags: ["AI", "Detection"],
    },
    {
      title: "Geo-blocking",
      meta: "Global Coverage",
      description: "Geographic IP filtering with country, region, and ASN-based blocking. Supports whitelist/blacklist modes with emergency blocking capabilities.",
      icon: <Globe className="w-4 h-4 text-blue-400" />,
      status: "Active",
      tags: ["Security", "Network"],
      colSpan: 2,
    },
    {
      title: "Rate Limiting",
      meta: "Million+ flows/sec",
      description: "Advanced rate limiting algorithms with burst handling, connection tracking, and adaptive thresholds based on baseline traffic patterns.",
      icon: <Target className="w-4 h-4 text-purple-400" />,
      status: "Optimized",
      tags: ["Traffic", "Control"],
    },
    {
      title: "Multi-layer Protection",
      meta: "L3/L4/L7",
      description: "Comprehensive protection against volumetric, protocol, and application-layer attacks with specialized mitigation strategies for each vector.",
      icon: <Shield className="w-4 h-4 text-red-400" />,
      status: "Secure",
      tags: ["Security", "DDoS"],
    },
    {
      title: "Attack Analytics",
      meta: "Real-time",
      description: "Detailed attack statistics, traffic patterns, and mitigation effectiveness metrics with historical data and trend analysis.",
      icon: <TrendingUp className="w-4 h-4 text-cyan-400" />,
      status: "Monitoring",
      tags: ["Analytics", "Reports"],
    },
  ]

  const attackTypes = [
    {
      type: "Volumetric Attacks",
      description: "High-volume attacks designed to consume bandwidth",
      mitigation: "Traffic shaping, rate limiting, and upstream filtering",
      capacity: "1.5+ Tbps",
      icon: Network,
      color: "text-blue-400"
    },
    {
      type: "Protocol Attacks",
      description: "Attacks that exploit protocol weaknesses",
      mitigation: "SYN cookies, connection limiting, reassembly",
      capacity: "100M+ pps",
      icon: AlertTriangle,
      color: "text-red-400"
    },
    {
      type: "Application Layer",
      description: "Application-specific attacks targeting web services",
      mitigation: "Reverse proxy, rate limiting, CAPTCHA",
      capacity: "10M+ requests/sec",
      icon: Shield,
      color: "text-green-400"
    },
  ]

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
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
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full text-sm font-medium text-blue-400">
                DDoS Protection
              </span>
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
              Enterprise-Grade DDoS Protection
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Advanced multi-layer protection against all types of DDoS attacks with sub-100ms detection and automatic mitigation. 
              Protect your infrastructure with 1.5+ Tbps mitigation capacity.
            </p>
          </motion.div>

          {/* Key Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 max-w-5xl mx-auto"
          >
            {[
              { value: "1.5+ Tbps", label: "Mitigation Capacity", color: "text-blue-400" },
              { value: "<100ms", label: "Detection Time", color: "text-green-400" },
              { value: "99.99%", label: "Uptime SLA", color: "text-purple-400" },
              { value: "24/7", label: "Monitoring", color: "text-yellow-400" }
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl text-center overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <div className={`text-3xl font-bold ${metric.color} mb-2`}>{metric.value}</div>
                  <div className="text-sm text-gray-400">{metric.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Technologies */}
      <section className="py-20 relative bg-black">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4 text-center">Protection Technologies</h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto">
              Advanced technologies working together to provide comprehensive DDoS protection
            </p>
          </motion.div>
          <BentoGrid items={protectionTechnologies} />
        </div>
      </section>

      {/* Attack Types */}
      <section className="py-20 relative">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Protected Attack Vectors</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive protection against all types of DDoS attacks
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {attackTypes.map((attack, index) => {
              const Icon = attack.icon
              return (
                <motion.div
                  key={attack.type}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                  <div className="relative z-10">
                    <div className={`w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-primary/30 mb-4`}>
                      <Icon className={`w-6 h-6 ${attack.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{attack.type}</h3>
                    <p className="text-gray-400 mb-4">{attack.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-300">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                        <span>{attack.mitigation}</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        Capacity: <span className="text-white font-medium">{attack.capacity}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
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
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Protect Your Server?</h2>
                <p className="text-gray-400 mb-8 text-lg">
                  Get started with enterprise-grade DDoS protection today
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

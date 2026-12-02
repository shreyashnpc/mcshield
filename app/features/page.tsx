'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { BentoGrid, type BentoItem } from '@/components/ui/bento-grid'
import { 
  Shield, 
  Bot, 
  BarChart3, 
  Zap, 
  Lock, 
  Globe,
  Activity,
  Users,
  Server
} from 'lucide-react'

export default function FeaturesPage() {
  const bentoFeatures: BentoItem[] = [
    {
      title: "DDoS Protection",
      meta: "99.9% uptime",
      description: "Advanced layer 3/4/7 DDoS mitigation with real-time traffic analysis and automatic blocking.",
      icon: <Shield className="w-4 h-4 text-blue-500" />,
      status: "Live",
      tags: ["Security", "DDoS"],
      colSpan: 2,
      hasPersistentHover: true,
    },
    {
      title: "Bot Filtering",
      meta: "99.7% accuracy",
      description: "Intelligent bot detection using machine learning to distinguish legitimate players from attacks.",
      icon: <Bot className="w-4 h-4 text-emerald-500" />,
      status: "Active",
      tags: ["AI", "Detection"],
    },
    {
      title: "Real-time Analytics",
      meta: "Live data",
      description: "Comprehensive dashboard with live traffic monitoring and performance metrics.",
      icon: <BarChart3 className="w-4 h-4 text-purple-500" />,
      tags: ["Analytics", "Monitoring"],
      colSpan: 2,
    },
    {
      title: "Low Latency",
      meta: "< 50ms",
      description: "Optimized global network with edge locations for minimal latency worldwide.",
      icon: <Zap className="w-4 h-4 text-yellow-500" />,
      status: "Optimized",
      tags: ["Performance", "Speed"],
    },
    {
      title: "SSL/TLS Security",
      meta: "A+ rating",
      description: "End-to-end encryption with automatic SSL certificate management.",
      icon: <Lock className="w-4 h-4 text-red-500" />,
      status: "Secure",
      tags: ["Encryption", "SSL"],
    },
    {
      title: "Global CDN",
      meta: "50+ locations",
      description: "Worldwide content delivery network with intelligent routing.",
      icon: <Globe className="w-4 h-4 text-cyan-500" />,
      tags: ["CDN", "Global"],
    },
    {
      title: "Server Monitoring",
      meta: "24/7 watch",
      description: "Continuous server health monitoring with instant alerts.",
      icon: <Activity className="w-4 h-4 text-green-500" />,
      status: "Monitoring",
      tags: ["Health", "Alerts"],
    },
    {
      title: "Player Management",
      meta: "Advanced",
      description: "Sophisticated player authentication and management system.",
      icon: <Users className="w-4 h-4 text-indigo-500" />,
      tags: ["Players", "Auth"],
    },
    {
      title: "Server Optimization",
      meta: "Auto-tuned",
      description: "Automatic server performance optimization with intelligent resource allocation.",
      icon: <Server className="w-4 h-4 text-orange-500" />,
      status: "Optimized",
      tags: ["Performance", "Auto-tune"],
      colSpan: 2,
    }
  ]

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 relative">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to protect and optimize your Minecraft server with enterprise-grade security.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-20 relative bg-black">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <BentoGrid items={bentoFeatures} />
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <div className="p-8 max-w-4xl mx-auto rounded-xl border border-white/10 bg-black/20">
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                Enterprise-Grade Infrastructure
              </h3>
              <p className="text-gray-300 text-lg">
                Built on the same infrastructure that protects Fortune 500 companies, 
                MCShield provides unmatched reliability and performance for your Minecraft server.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
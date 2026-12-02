'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Shield, Server, BarChart3, Zap, Lock, Globe, Settings, Activity } from 'lucide-react'

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    {
      icon: Shield,
      title: 'DDoS Protection',
      description: 'Advanced layer 3/4/7 DDoS mitigation with real-time traffic analysis and automatic blocking.',
      stats: '99.9% uptime'
    },
    {
      icon: Server,
      title: 'Proxy Management',
      description: 'Create, configure, and manage multiple proxies for your Minecraft servers with ease.',
      stats: 'Unlimited proxies'
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Comprehensive dashboard with live traffic monitoring, attack patterns, and performance metrics.',
      stats: 'Real-time data'
    },
    {
      icon: Zap,
      title: 'Low Latency',
      description: 'Optimized global network with edge locations to ensure minimal latency for your players.',
      stats: '< 50ms latency'
    },
    {
      icon: Settings,
      title: 'Easy Configuration',
      description: 'Simple proxy setup with automatic configuration and one-click deployment.',
      stats: '5-minute setup'
    },
    {
      icon: Activity,
      title: 'Network Monitoring',
      description: 'Monitor your proxy network health, bandwidth usage, and server status in real-time.',
      stats: '24/7 monitoring'
    }
  ]

  return (
    <section id="features" className="py-20 relative bg-charcoal">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-dark-gray"></div>
      
      {/* Gradient Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="container-max section-padding relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to protect and optimize your Minecraft server with enterprise-grade security.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: 'easeInOut'
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.2 }
              }}
              className="glass-effect rounded-2xl p-8 hover:glow-border group cursor-pointer"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-gray-300 mb-4 leading-relaxed">
                {feature.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold gradient-text">
                  {feature.stats}
                </span>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  →
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeInOut' }}
          className="mt-16 text-center"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              Enterprise-Grade Infrastructure
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Built on the same infrastructure that protects Fortune 500 companies, 
              MCShield provides unmatched reliability and performance for your Minecraft server.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

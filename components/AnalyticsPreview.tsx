'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Shield, Rocket, BarChart3 } from 'lucide-react'

export default function AnalyticsPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const metrics = [
    { label: 'Requests/sec', value: '2,847', change: '+12%', positive: true, icon: Zap },
    { label: 'Blocked Attacks', value: '1,234', change: '+8%', positive: true, icon: Shield },
    { label: 'Avg Response Time', value: '23ms', change: '-15%', positive: true, icon: Rocket },
    { label: 'Uptime', value: '99.97%', change: '+0.02%', positive: true, icon: BarChart3 }
  ]

  const chartData = [
    { time: '00:00', requests: 1200, attacks: 45 },
    { time: '04:00', requests: 800, attacks: 23 },
    { time: '08:00', requests: 2100, attacks: 67 },
    { time: '12:00', requests: 3200, attacks: 89 },
    { time: '16:00', requests: 2800, attacks: 56 },
    { time: '20:00', requests: 1900, attacks: 34 }
  ]

  return (
    <section id="analytics" className="relative min-h-screen bg-black overflow-hidden">
      {/* 3D-like Background Elements */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute top-20 left-20 w-32 h-32 bg-primary/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute top-40 right-32 w-24 h-24 bg-secondary/10 rounded-full blur-lg"
        />
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute bottom-40 left-1/3 w-16 h-16 bg-accent/10 rounded-full blur-md"
        />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="max-w-screen-xl mx-auto w-full px-4">
          {/* Hero-style Layout */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center py-16">
            
            {/* Left Side - Content */}
            <div className="w-full lg:w-1/2 pr-0 lg:pr-8 mb-8 lg:mb-0">
              <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              >
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight tracking-wide">
                  Real-time <br />
                  <span className="text-blue-500">Analytics</span>
                </h2>
                <div className="text-sm text-gray-300 opacity-90 mt-4">
                  LIVE MONITORING \ ATTACK DETECTION \ PERFORMANCE METRICS \ SMART ALERTS
                </div>
              </motion.div>
            </div>

            {/* Right Side - Metrics */}
            <div className="w-full lg:w-1/2 pl-0 lg:pl-8 flex flex-col items-start">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeInOut' }}
                className="w-full"
              >
                <p className="text-base sm:text-lg opacity-80 mb-8 max-w-md">
                  Monitor your server&apos;s performance with comprehensive analytics and detailed insights in real-time.
                </p>
                
                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 w-full">
                  {metrics.map((metric, index) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: 0.4 + (index * 0.1),
                        ease: 'easeInOut'
                      }}
                      whileHover={{ 
                        scale: 1.05,
                        y: -5,
                        transition: { duration: 0.2 }
                      }}
                      className="glass-effect rounded-2xl p-6 text-center hover:glow-border group cursor-pointer"
                    >
                      <div className="mb-2 group-hover:scale-110 transition-transform duration-300">
                        <metric.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold gradient-text mb-1 group-hover:text-primary transition-colors duration-300">
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-300 mb-1">
                        {metric.label}
                      </div>
                      <div className={`text-xs font-semibold ${
                        metric.positive ? 'text-primary' : 'text-red-400'
                      }`}>
                        {metric.change}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Preview Section */}
      <div className="relative z-10 pb-20">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.6, ease: 'easeInOut' }}
            className="max-w-6xl mx-auto"
          >

            {/* Interactive Dashboard Preview */}
            <div className="glass-effect rounded-2xl p-8 hover:glow-border transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">
                  Live Traffic Overview
                </h3>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-primary rounded-full mr-2 animate-pulse"></div>
                    <span className="text-gray-300">Legitimate Requests</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-400 rounded-full mr-2 animate-pulse"></div>
                    <span className="text-gray-300">Blocked Attacks</span>
                  </div>
                </div>
              </div>

              {/* Animated Chart */}
              <div className="h-64 flex items-end justify-between space-x-2">
                {chartData.map((data, index) => (
                  <motion.div
                    key={data.time}
                    initial={{ height: 0 }}
                    animate={isInView ? { height: 'auto' } : { height: 0 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.8 + (index * 0.1),
                      ease: 'easeInOut'
                    }}
                    className="flex flex-col items-center space-y-2 flex-1"
                  >
                    <div className="w-full flex flex-col items-center space-y-1">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={isInView ? { height: `${(data.requests / 4000) * 100}%` } : { height: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 0.8 + (index * 0.1),
                          ease: 'easeInOut'
                        }}
                        className="w-full bg-gradient-to-t from-primary to-primary/60 rounded-t hover:from-primary/80 transition-all duration-300"
                        style={{ maxHeight: '120px' }}
                      />
                      <motion.div
                        initial={{ height: 0 }}
                        animate={isInView ? { height: `${(data.attacks / 100) * 100}%` } : { height: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 0.8 + (index * 0.1),
                          ease: 'easeInOut'
                        }}
                        className="w-full bg-gradient-to-t from-red-400 to-red-400/60 rounded-t hover:from-red-400/80 transition-all duration-300"
                        style={{ maxHeight: '120px' }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 mt-2">
                      {data.time}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

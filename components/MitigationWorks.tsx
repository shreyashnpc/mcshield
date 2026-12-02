'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import {
  Shield,
  Zap,
  Globe,
  Activity,
  Clock,
  BarChart3,
  Target,
  CheckCircle,
  TrendingUp,
  Server,
  Network,
  ArrowRight
} from 'lucide-react'

export default function MitigationWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const mitigationTechniques = [
    {
      name: "XDP Filtering",
      description: "Kernel-bypass packet filtering at line rate",
      details: "Extended Berkeley Packet Filter (XDP) programs running directly in the Linux kernel for sub-microsecond packet processing and filtering.",
      performance: "10+ Gbps per core",
      latency: "<100 μs",
      icon: Zap
    },
    {
      name: "Rate Limiting",
      description: "Intelligent traffic shaping and flow control",
      details: "Advanced rate limiting algorithms with burst handling, connection tracking, and adaptive thresholds based on baseline traffic patterns.",
      performance: "Million+ flows/sec",
      latency: "<1 ms",
      icon: BarChart3
    },
    {
      name: "Geo-blocking",
      description: "Geographic traffic filtering and analysis",
      details: "Real-time IP geolocation with country, region, and ASN-based filtering. Supports whitelist/blacklist modes with emergency blocking capabilities.",
      performance: "Global IP database",
      latency: "Negligible",
      icon: Globe
    },
    {
      name: "Behavioral Analysis",
      description: "ML-powered traffic pattern recognition",
      details: "Machine learning algorithms analyze traffic patterns to identify and mitigate sophisticated attacks that bypass traditional signature-based detection.",
      performance: "Real-time analysis",
      latency: "<10 ms",
      icon: Activity
    }
  ]

  const attackTypes = [
    {
      type: "Volumetric Attacks",
      examples: ["UDP Flood", "ICMP Flood", "Amplification Attacks"],
      mitigation: "Traffic shaping, rate limiting, and upstream filtering",
      capacity: "1.5+ Tbps",
      description: "High-volume attacks designed to consume bandwidth. Mitigated through distributed scrubbing centers and traffic engineering."
    },
    {
      type: "Protocol Attacks",
      examples: ["SYN Flood", "RST Flood", "Fragmented Packet Attacks"],
      mitigation: "SYN cookies, connection limiting, reassembly",
      capacity: "100M+ pps",
      description: "Attacks that exploit protocol weaknesses. Handled at the kernel level with specialized packet processing techniques."
    },
    {
      type: "Application Layer",
      examples: ["HTTP Flood", "Slowloris", "RUDY Attacks"],
      mitigation: "Reverse proxy, rate limiting, CAPTCHA",
      capacity: "10M+ requests/sec",
      description: "Application-specific attacks targeting web services. Mitigated through intelligent proxy behavior and challenge mechanisms."
    },
    {
      type: "Reflection/Amplification",
      examples: ["DNS Amplification", "NTP Amplification", "Memcached"],
      mitigation: "Source validation, upstream filtering",
      capacity: "Multi-vector",
      description: "Attacks that abuse third-party services for amplification. Prevented through source address validation and protocol-specific filtering."
    }
  ]

  const mitigationFlow = [
    {
      step: 1,
      title: "Detection",
      description: "Traffic anomaly detection within 100ms",
      details: "Real-time analysis of packet patterns, flow rates, and behavioral signatures"
    },
    {
      step: 2,
      title: "Classification",
      description: "Attack vector identification and analysis",
      details: "ML-powered classification of attack type, source, and severity"
    },
    {
      step: 3,
      title: "Mitigation",
      description: "Targeted countermeasures deployment",
      details: "Automated deployment of appropriate filtering rules and rate limits"
    },
    {
      step: 4,
      title: "Monitoring",
      description: "Continuous effectiveness assessment",
      details: "Real-time monitoring and adjustment of mitigation strategies"
    }
  ]

  return (
    <section className="py-20 relative bg-black overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="container-max section-padding relative z-10">
        {/* Hero Section */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-sm font-medium text-primary">
              How Our Mitigation Works
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
            DDoS Mitigation Technology
          </h2>
          <p className="text-xl sm:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Advanced multi-layer protection against distributed denial of service attacks using 
            cutting-edge kernel-bypass filtering and machine learning algorithms.
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="text-3xl font-bold text-accent mb-2">1.5+ Tbps</div>
              <div className="text-sm text-gray-400">Mitigation Capacity</div>
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="text-3xl font-bold text-primary mb-2">&lt;100ms</div>
              <div className="text-sm text-gray-400">Detection Time</div>
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="text-3xl font-bold text-green-400 mb-2">99.99%</div>
              <div className="text-sm text-gray-400">Uptime SLA</div>
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-gray-400">Monitoring</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Mitigation Techniques */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Core Mitigation Technologies</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mitigationTechniques.map((technique, index) => {
              const Icon = technique.icon
              return (
                <motion.div
                  key={technique.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                  <div className="relative z-10">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-primary/30">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white">{technique.name}</h4>
                        <p className="text-primary text-sm">{technique.description}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-4 leading-relaxed">{technique.details}</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-gray-500 text-sm">Performance:</span>
                        <span className="text-white font-medium ml-2 block">{technique.performance}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 text-sm">Latency:</span>
                        <span className="text-green-400 font-medium ml-2 block">{technique.latency}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Attack Types */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Protected Attack Vectors</h3>
          <div className="space-y-6">
            {attackTypes.map((attack, index) => (
              <motion.div
                key={attack.type}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">{attack.type}</h4>
                      <p className="text-gray-400 mb-3">{attack.description}</p>
                    </div>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-bold border border-primary/30">
                      {attack.capacity}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-white mb-2">Common Examples:</h5>
                      <ul className="space-y-1">
                        {attack.examples.map((example, i) => (
                          <li key={i} className="text-gray-400 text-sm flex items-center">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-white mb-2">Mitigation Strategy:</h5>
                      <p className="text-gray-400 text-sm">{attack.mitigation}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mitigation Flow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center">Mitigation Process Flow</h3>
          <div className="relative">
            {/* Timeline */}
            <div className="absolute left-1/2 transform -translate-x-0.5 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-accent hidden md:block"></div>
            
            <div className="space-y-12">
              {mitigationFlow.map((phase, index) => (
                <motion.div
                  key={phase.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.9 + index * 0.15 }}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row flex-col' : 'md:flex-row-reverse flex-col'} gap-8`}
                >
                  <div className="w-full md:w-1/2">
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                      <div className="relative z-10">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center text-white font-bold text-sm border border-primary/30">
                            {phase.step}
                          </div>
                          <h4 className="text-lg font-bold text-white">{phase.title}</h4>
                        </div>
                        <p className="text-primary font-medium mb-2">{phase.description}</p>
                        <p className="text-gray-400 text-sm">{phase.details}</p>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-black hidden md:block"></div>
                  
                  <div className="w-full md:w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <TrendingUp className="h-10 w-10 text-green-400 mx-auto mb-4" />
              <h4 className="text-lg font-bold text-white mb-2">Attack Detection</h4>
              <div className="text-2xl font-bold text-green-400 mb-1">99.7%</div>
              <p className="text-gray-400 text-sm">Accuracy Rate</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <Clock className="h-10 w-10 text-primary mx-auto mb-4" />
              <h4 className="text-lg font-bold text-white mb-2">Response Time</h4>
              <div className="text-2xl font-bold text-primary mb-1">87ms</div>
              <p className="text-gray-400 text-sm">Average Mitigation</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <CheckCircle className="h-10 w-10 text-accent mx-auto mb-4" />
              <h4 className="text-lg font-bold text-white mb-2">Success Rate</h4>
              <div className="text-2xl font-bold text-accent mb-1">99.99%</div>
              <p className="text-gray-400 text-sm">Attack Mitigation</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}




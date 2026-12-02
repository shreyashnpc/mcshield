'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Activity, TrendingUp, Zap, Brain } from 'lucide-react'

export default function DDoSProtectionDashboard() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Enhanced traffic data for a more detailed graph
  const trafficData = [
    { time: '00:00', normal: 42, attacks: 1 },
    { time: '02:00', normal: 38, attacks: 0 },
    { time: '04:00', normal: 35, attacks: 2 },
    { time: '06:00', normal: 48, attacks: 3 },
    { time: '08:00', normal: 72, attacks: 5 },
    { time: '10:00', normal: 88, attacks: 8 },
    { time: '12:00', normal: 95, attacks: 12 },
    { time: '14:00', normal: 92, attacks: 10 },
    { time: '16:00', normal: 85, attacks: 7 },
    { time: '18:00', normal: 78, attacks: 6 },
    { time: '20:00', normal: 68, attacks: 4 },
    { time: '22:00', normal: 55, attacks: 2 },
    { time: '24:00', normal: 45, attacks: 1 }
  ]

  const maxValue = 100
  const getY = (value: number) => 75 - (value / maxValue) * 65 // Adjusted for better visibility

  // Create smooth path for the lines
  const createPath = (data: typeof trafficData, key: 'normal' | 'attacks', scale: number = 1) => {
    const points = data.map((d, i) => {
      const x = (i / (data.length - 1)) * 100
      const y = getY(d[key] * scale)
      return `${x},${y}`
    })
    return `M ${points.join(' L ')}`
  }

  return (
    <section className="py-20 relative bg-black">
      <div className="container-max section-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-sm font-medium text-primary">
                Advanced DDoS Mitigation Technology
              </span>
            </motion.div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Intelligent
              </span>
              <span className="text-white"> Attack Detection & Response</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12">
              Our AI-powered system analyzes traffic patterns in real-time, automatically detecting and mitigating sophisticated DDoS attacks including volumetric, protocol, and application-layer threats. Machine learning algorithms adapt to new attack vectors, ensuring your infrastructure stays protected against emerging threats.
            </p>
          </div>

          {/* Main Traffic Analysis Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 lg:p-12 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/5 rounded-full blur-2xl" />
            <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-accent/5 rounded-full blur-2xl transform -translate-x-1/2 -translate-y-1/2" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 flex items-center space-x-3">
                    <Activity className="w-8 h-8 text-primary" />
                    <span>Traffic Analysis</span>
                  </h3>
                  <p className="text-gray-400">Real-time network traffic monitoring and attack detection</p>
                </div>
                <div className="hidden md:flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <span className="text-sm text-gray-300">Normal Traffic</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <span className="text-sm text-gray-300">Attack Traffic</span>
                  </div>
                </div>
              </div>

              {/* Enhanced Graph */}
              <div className="relative bg-gradient-to-br from-black/40 to-black/20 border border-white/10 rounded-xl p-6 lg:p-10 overflow-hidden">
                {/* Graph background grid */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                </div>

                <div className="relative z-10 h-80 lg:h-96">
                  {/* Stats at top */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white mb-1">2.4M</div>
                      <div className="text-xs text-gray-400">Requests/Hour</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400 mb-1">99.7%</div>
                      <div className="text-xs text-gray-400">Protected</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-400 mb-1">47</div>
                      <div className="text-xs text-gray-400">Blocked</div>
                    </div>
                  </div>

                  {/* Main Graph */}
                  <div className="relative h-full">
                    <svg viewBox="0 0 1200 400" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                      {/* Background gradient */}
                      <defs>
                        <linearGradient id="normalAreaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                          <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="attackAreaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
                          <stop offset="50%" stopColor="#ef4444" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="normalLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#60a5fa" />
                          <stop offset="50%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                        <linearGradient id="attackLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f87171" />
                          <stop offset="50%" stopColor="#ef4444" />
                          <stop offset="100%" stopColor="#dc2626" />
                        </linearGradient>
                        <filter id="glow">
                          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Horizontal grid lines */}
                      {[50, 100, 150, 200, 250, 300, 350].map((y) => (
                        <motion.line
                          key={y}
                          x1="50"
                          y1={y}
                          x2="1150"
                          y2={y}
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ duration: 0.5, delay: 0.5 + (y / 100) * 0.1 }}
                        />
                      ))}

                      {/* Y-axis labels */}
                      {[0, 25, 50, 75, 100].map((val, i) => {
                        const y = 350 - (val / 100) * 280
                        return (
                          <g key={val}>
                            <line
                              x1="50"
                              y1={y}
                              x2="1150"
                              y2={y}
                              stroke="rgba(255,255,255,0.12)"
                              strokeWidth="1"
                            />
                            <text
                              x="45"
                              y={y + 4}
                              fontSize="12"
                              fill="rgba(255,255,255,0.5)"
                              className="font-mono"
                              textAnchor="end"
                            >
                              {val}
                            </text>
                          </g>
                        )
                      })}

                      {/* Normal traffic area */}
                      <motion.path
                        d={`M 50,350 ${trafficData.map((d, i) => {
                          const x = 50 + (i / (trafficData.length - 1)) * 1100
                          const y = 350 - (d.normal / 100) * 280
                          return `L ${x},${y}`
                        }).join(' ')} L ${50 + 1100},350 Z`}
                        fill="url(#normalAreaGradient)"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 1.2, delay: 0.7 }}
                      />

                      {/* Attack traffic area */}
                      <motion.path
                        d={`M 50,350 ${trafficData.map((d, i) => {
                          const x = 50 + (i / (trafficData.length - 1)) * 1100
                          const y = 350 - ((d.attacks * 5) / 100) * 280
                          return `L ${x},${y}`
                        }).join(' ')} L ${50 + 1100},350 Z`}
                        fill="url(#attackAreaGradient)"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 1.2, delay: 0.9 }}
                      />

                      {/* Normal traffic line with glow */}
                      <motion.path
                        d={`M 50,${350 - (trafficData[0].normal / 100) * 280} ${trafficData.slice(1).map((d, i) => {
                          const x = 50 + ((i + 1) / (trafficData.length - 1)) * 1100
                          const y = 350 - (d.normal / 100) * 280
                          return `L ${x},${y}`
                        }).join(' ')}`}
                        fill="none"
                        stroke="url(#normalLineGradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        filter="url(#glow)"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                        transition={{ duration: 2.5, delay: 0.8, ease: 'easeInOut' }}
                      />

                      {/* Attack traffic line with glow */}
                      <motion.path
                        d={`M 50,${350 - ((trafficData[0].attacks * 5) / 100) * 280} ${trafficData.slice(1).map((d, i) => {
                          const x = 50 + ((i + 1) / (trafficData.length - 1)) * 1100
                          const y = 350 - ((d.attacks * 5) / 100) * 280
                          return `L ${x},${y}`
                        }).join(' ')}`}
                        fill="none"
                        stroke="url(#attackLineGradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        filter="url(#glow)"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                        transition={{ duration: 2.5, delay: 1, ease: 'easeInOut' }}
                      />

                      {/* Data points with glow effect */}
                      {trafficData.map((d, i) => {
                        const x = 50 + (i / (trafficData.length - 1)) * 1100
                        const yNormal = 350 - (d.normal / 100) * 280
                        const yAttack = 350 - ((d.attacks * 5) / 100) * 280
                        return (
                          <g key={i}>
                            {/* Normal traffic point */}
                            <motion.circle
                              cx={x}
                              cy={yNormal}
                              r="5"
                              fill="#3b82f6"
                              stroke="#ffffff"
                              strokeWidth="2"
                              initial={{ scale: 0, opacity: 0 }}
                              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                              transition={{ duration: 0.4, delay: 0.8 + (i * 0.08), type: 'spring', stiffness: 200 }}
                            />
                            <motion.circle
                              cx={x}
                              cy={yNormal}
                              r="8"
                              fill="#3b82f6"
                              opacity="0.2"
                              initial={{ scale: 0 }}
                              animate={isInView ? { scale: [0, 1.5, 1] } : { scale: 0 }}
                              transition={{ duration: 0.6, delay: 0.8 + (i * 0.08) }}
                            />

                            {/* Attack traffic point */}
                            {d.attacks > 0 && (
                              <>
                                <motion.circle
                                  cx={x}
                                  cy={yAttack}
                                  r="4"
                                  fill="#ef4444"
                                  stroke="#ffffff"
                                  strokeWidth="2"
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                                  transition={{ duration: 0.4, delay: 1 + (i * 0.08), type: 'spring', stiffness: 200 }}
                                />
                                <motion.circle
                                  cx={x}
                                  cy={yAttack}
                                  r="7"
                                  fill="#ef4444"
                                  opacity="0.2"
                                  initial={{ scale: 0 }}
                                  animate={isInView ? { scale: [0, 1.5, 1] } : { scale: 0 }}
                                  transition={{ duration: 0.6, delay: 1 + (i * 0.08) }}
                                />
                              </>
                            )}
                          </g>
                        )
                      })}
                    </svg>
                  </div>

                  {/* Time labels */}
                  <div className="flex justify-between mt-4 px-2">
                    {trafficData.filter((_, i) => i % 2 === 0).map((d) => (
                      <span key={d.time} className="text-xs text-gray-400 font-mono">{d.time}</span>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="flex items-center justify-center space-x-6 mt-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500"></div>
                      <span className="text-sm text-gray-300">Normal Traffic</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-0.5 bg-gradient-to-r from-red-400 to-red-600"></div>
                      <span className="text-sm text-gray-300">Attack Traffic</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature highlights below graph */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="bg-white/5 rounded-xl p-4 border border-white/10"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center border border-primary/30">
                      <Brain className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-bold text-white">AI-Powered</h4>
                  </div>
                  <p className="text-sm text-gray-400">Machine learning algorithms adapt to new attack patterns in real-time</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                  className="bg-white/5 rounded-xl p-4 border border-white/10"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-lg flex items-center justify-center border border-green-500/30">
                      <Zap className="w-5 h-5 text-green-400" />
                    </div>
                    <h4 className="font-bold text-white">Instant Response</h4>
                  </div>
                  <p className="text-sm text-gray-400">Zero-touch mitigation with automatic blocking of detected threats</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 1.4 }}
                  className="bg-white/5 rounded-xl p-4 border border-white/10"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-purple-500/10 rounded-lg flex items-center justify-center border border-purple-500/30">
                      <TrendingUp className="w-5 h-5 text-purple-400" />
                    </div>
                    <h4 className="font-bold text-white">Continuous Learning</h4>
                  </div>
                  <p className="text-sm text-gray-400">Evolving protection that stays ahead of emerging attack vectors</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

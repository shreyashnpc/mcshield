'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Globe,
  Shield,
  Zap,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Server,
  Play,
  RotateCcw,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'

interface EdgeNode {
  id: string
  city: string
  country: string
  host: string
  latency: number
  capacity: string
  cleanRps: number
  blockedPps: number
  status: 'operational' | 'mitigating'
}

const INITIAL_NODES: EdgeNode[] = [
  {
    id: 'fra',
    city: 'Frankfurt',
    country: 'Germany (EU-Central)',
    host: 'eu-fra.mcshield.net',
    latency: 18,
    capacity: '4.2 Tbps',
    cleanRps: 14200,
    blockedPps: 310,
    status: 'operational',
  },
  {
    id: 'bom',
    city: 'Mumbai',
    country: 'India (AP-South)',
    host: 'in-bom.mcshield.net',
    latency: 21,
    capacity: '3.5 Tbps',
    cleanRps: 11800,
    blockedPps: 245,
    status: 'operational',
  },
  {
    id: 'sgp',
    city: 'Singapore',
    country: 'Singapore (AP-SE)',
    host: 'ap-sgp.mcshield.net',
    latency: 29,
    capacity: '2.8 Tbps',
    cleanRps: 9400,
    blockedPps: 180,
    status: 'operational',
  },
  {
    id: 'nyc',
    city: 'New York',
    country: 'USA (NA-East)',
    host: 'us-nyc.mcshield.net',
    latency: 24,
    capacity: '4.0 Tbps',
    cleanRps: 16500,
    blockedPps: 420,
    status: 'operational',
  },
]

export default function GlobalEdgeSimulator() {
  const [nodes, setNodes] = useState<EdgeNode[]>(INITIAL_NODES)
  const [selectedId, setSelectedId] = useState<string>('fra')
  const [attackActive, setAttackActive] = useState(false)
  const [attackLog, setAttackLog] = useState<string[]>([
    '[XDP] Kernel packet filter armed on all 4 Anycast PoPs',
    '[BOT-ML] Protocol handshake verifier ready (1.7 - 1.21+)',
  ])

  const selectedNode = nodes.find((n) => n.id === selectedId) || nodes[0]

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes((prev) =>
        prev.map((node) => {
          const isTarget = attackActive && node.id === selectedId
          const jitter = Math.floor(Math.random() * 600) - 300
          return {
            ...node,
            status: isTarget ? 'mitigating' : 'operational',
            cleanRps: Math.max(4000, node.cleanRps + jitter),
            blockedPps: isTarget
              ? 145000 + Math.floor(Math.random() * 45000)
              : Math.max(80, node.blockedPps + Math.floor(Math.random() * 40) - 20),
          }
        })
      )
    }, 1200)
    return () => clearInterval(interval)
  }, [attackActive, selectedId])

  const triggerAttackSim = () => {
    setAttackActive(true)
    const target = selectedNode
    setAttackLog((prev) => [
      `[ALERT] 185K pps SYN + Null-Ping flood detected on ${target.host}`,
      `[XDP] Dropping malformed handshake frames at NIC ring buffer (< 90 µs)`,
      `[STATUS] Legitimate player ping steady at ${target.latency}ms — 0 disconnects`,
      ...prev.slice(0, 4),
    ])
  }

  const resetSim = () => {
    setAttackActive(false)
    setNodes(INITIAL_NODES)
    setAttackLog([
      '[SYSTEM] Scrubbing telemetry normalized — all edge PoPs healthy',
      '[XDP] Kernel packet filter armed on all 4 Anycast PoPs',
    ])
  }

  return (
    <section className="py-24 relative bg-gradient-to-b from-dark-gray via-black to-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container-max section-padding relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Globe className="w-3.5 h-3.5" />
            <span>Interactive Edge Network Simulator</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Test Live <span className="gradient-text">Anycast Scrubbing</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Select a global Point of Presence below and simulate a volumetric + Minecraft bot flood to watch our XDP pipeline scrub malicious packets in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* PoP Selector */}
          <div className="lg:col-span-5 space-y-4">
            {nodes.map((node) => {
              const isSelected = node.id === selectedId
              const isMitigating = attackActive && isSelected
              return (
                <motion.button
                  key={node.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => setSelectedId(node.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? isMitigating
                        ? 'bg-amber-500/10 border-amber-500/40 shadow-lg shadow-amber-500/10'
                        : 'bg-primary/10 border-primary/40 shadow-lg shadow-primary/10'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <Server className={`w-5 h-5 ${isMitigating ? 'text-amber-400' : 'text-primary'}`} />
                      <div>
                        <div className="text-white font-bold">{node.city}</div>
                        <div className="text-xs text-gray-400">{node.country}</div>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                        isMitigating
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30 animate-pulse'
                          : 'bg-green-500/15 text-green-400 border-green-500/30'
                      }`}
                    >
                      {isMitigating ? 'Scrubbing Attack' : 'Operational'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-white/10">
                    <span className="font-mono text-gray-300">{node.host}</span>
                    <span>{node.latency}ms • {node.capacity}</span>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Live Telemetry & Controls */}
          <div className="lg:col-span-7 bg-gradient-to-br from-white/5 via-white/[0.03] to-transparent border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <div className="text-xs uppercase tracking-wider text-gray-400">Selected Edge PoP</div>
                  <h3 className="text-2xl font-bold text-white flex items-center space-x-2">
                    <span>{selectedNode.city} Scrubbing Center</span>
                    {attackActive ? (
                      <AlertTriangle className="w-5 h-5 text-amber-400 animate-pulse" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    )}
                  </h3>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={triggerAttackSim}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-red-500 text-white font-semibold text-sm flex items-center space-x-2 hover:opacity-95 transition-opacity shadow-lg shadow-red-500/20"
                  >
                    <Play className="w-4 h-4" />
                    <span>{attackActive ? 'Boost Attack' : 'Simulate Attack'}</span>
                  </button>
                  {attackActive && (
                    <button
                      type="button"
                      onClick={resetSim}
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium flex items-center space-x-1.5 border border-white/15"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Normalize</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Live counters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-black/50 border border-white/10">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Clean Player Traffic</span>
                    <Activity className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-white font-mono">
                    {selectedNode.cleanRps.toLocaleString()} <span className="text-xs text-gray-400">req/s</span>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-black/50 border border-white/10">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Dropped Malicious</span>
                    <Shield className="w-4 h-4 text-red-400" />
                  </div>
                  <div className={`text-2xl font-bold font-mono ${attackActive ? 'text-amber-400' : 'text-green-400'}`}>
                    {selectedNode.blockedPps.toLocaleString()} <span className="text-xs text-gray-400">pps</span>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-black/50 border border-white/10">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Player Latency</span>
                    <Zap className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-2xl font-bold text-white font-mono">
                    {selectedNode.latency}ms <span className="text-xs text-green-400">stable</span>
                  </div>
                </div>
              </div>

              {/* Mitigation Console */}
              <div className="bg-black/80 border border-white/10 rounded-xl p-4 font-mono text-xs space-y-2 mb-6">
                <div className="flex items-center justify-between text-gray-500 pb-2 border-b border-white/10">
                  <span>xdp-scrubbing-daemon@{selectedNode.id}</span>
                  <span className="text-green-400">● LIVE STREAM</span>
                </div>
                {attackLog.map((line, idx) => (
                  <div
                    key={idx}
                    className={
                      line.startsWith('[ALERT]')
                        ? 'text-amber-400'
                        : line.startsWith('[XDP]')
                        ? 'text-cyan-300'
                        : 'text-green-400'
                    }
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <span className="text-sm text-gray-400">
                Want to configure real-time proxy rules &amp; view full Recharts telemetry?
              </span>
              <Link
                href="/dashboard"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-white bg-primary hover:bg-primary/90 px-4 py-2 rounded-xl transition-colors"
              >
                <span>Open Control Panel</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

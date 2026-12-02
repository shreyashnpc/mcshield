'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Activity, 
  Server, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Zap,
  Globe,
  Database
} from 'lucide-react'
import { adminApi } from '@/lib/admin-api'

interface SystemMonitoringProps {
  className?: string
}

interface SystemStats {
  totalUsers: number
  activeUsers: number
  totalProxies: number
  activeProxies: number
  networkUptime: number
  blockedAttacks: number
  totalBandwidth: string
  protectedServers: number
}

export default function SystemMonitoring({ className = '' }: SystemMonitoringProps) {
  const [stats, setStats] = useState<SystemStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchStats = async () => {
    try {
      setLoading(true)
      const response = await adminApi.getStats()
      if (response.success) {
        setStats(response.data)
        setLastUpdated(new Date())
        setError('')
      } else {
        throw new Error(response.error || 'Failed to fetch stats')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch system stats')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchStats, 30000)
    return () => clearInterval(interval)
  }, [])

  const getUptimeColor = (uptime: number) => {
    if (uptime >= 99.5) return 'text-green-400'
    if (uptime >= 99) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getUptimeIcon = (uptime: number) => {
    if (uptime >= 99.5) return CheckCircle
    if (uptime >= 99) return AlertTriangle
    return AlertTriangle
  }

  if (loading && !stats) {
    return (
      <div className={`bg-black border border-white/10 rounded-2xl p-8 ${className}`}>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-black border border-white/10 rounded-2xl p-8 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">System Monitoring</h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={fetchStats}
          disabled={loading}
          className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {stats && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-white/5 rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Server className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-lg font-bold text-white">{stats.totalProxies.toLocaleString()}</span>
              </div>
              <h3 className="text-white font-medium text-sm">Total Proxies</h3>
              <p className="text-gray-400 text-xs">{stats.activeProxies} active</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-white/5 rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-4 h-4 text-green-400" />
                </div>
                <span className="text-lg font-bold text-white">{stats.blockedAttacks.toLocaleString()}</span>
              </div>
              <h3 className="text-white font-medium text-sm">Attacks Blocked</h3>
              <p className="text-gray-400 text-xs">All time</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="bg-white/5 rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center">
                  <Globe className="w-4 h-4 text-purple-400" />
                </div>
                <span className="text-lg font-bold text-white">{stats.protectedServers}</span>
              </div>
              <h3 className="text-white font-medium text-sm">Protected Servers</h3>
              <p className="text-gray-400 text-xs">Active</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="bg-white/5 rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-orange-400" />
                </div>
                <span className="text-lg font-bold text-white">{stats.totalBandwidth}</span>
              </div>
              <h3 className="text-white font-medium text-sm">Total Bandwidth</h3>
              <p className="text-gray-400 text-xs">Used</p>
            </motion.div>
          </div>

          {/* Network Status */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="bg-white/5 rounded-xl p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  {(() => {
                    const UptimeIcon = getUptimeIcon(stats.networkUptime)
                    return <UptimeIcon className="w-4 h-4 text-white" />
                  })()}
                </div>
                <h3 className="text-white font-semibold">Network Uptime</h3>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-3xl font-bold ${getUptimeColor(stats.networkUptime)}`}>
                  {stats.networkUptime.toFixed(2)}%
                </span>
                <div className="flex items-center space-x-1">
                  {stats.networkUptime >= 99.5 ? (
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-400" />
                  )}
                </div>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                {stats.networkUptime >= 99.5 ? 'Excellent' : 
                 stats.networkUptime >= 99 ? 'Good' : 'Needs Attention'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="bg-white/5 rounded-xl p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Database className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-white font-semibold">User Statistics</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Total Users</span>
                  <span className="text-white font-semibold">{stats.totalUsers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Active Users</span>
                  <span className="text-white font-semibold">{stats.activeUsers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Active Rate</span>
                  <span className="text-white font-semibold">
                    {((stats.activeUsers / stats.totalUsers) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Last Updated */}
          {lastUpdated && (
            <div className="mt-6 flex items-center space-x-2 text-gray-400 text-sm">
              <Clock className="w-4 h-4" />
              <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
            </div>
          )}
        </>
      )}
    </div>
  )
}

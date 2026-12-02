'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Shield,
  Activity,
  AlertTriangle,
  Lock,
  ArrowUpRight,
  Server,
  RefreshCw,
  CheckCircle,
  XCircle,
  Zap,
  Globe,
  Clock,
  Users
} from 'lucide-react'
import { useSubscription } from '@/hooks/useSubscription'
import { api } from '@/lib/api'
import Link from 'next/link'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

export default function AnalyticsPage() {
  const { subscription } = useSubscription()
  const [selectedTimeRange, setSelectedTimeRange] = useState<'24h' | '7d' | '30d' | '90d'>('7d')
  const [proxies, setProxies] = useState<any[]>([])
  const [selectedProxy, setSelectedProxy] = useState<string | null>(null)
  const [networkStats, setNetworkStats] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [statsLoading, setStatsLoading] = useState(false)
  const [error, setError] = useState('')
  const [refreshInterval, setRefreshInterval] = useState<NodeJS.Timeout | null>(null)

  // Check if analytics is available in the user's plan
  const planName = (subscription as any)?.plan_name || (subscription as any)?.plan || (subscription as any)?.planName || ''
  const planLower = planName.toLowerCase()
  const hasAnalyticsAccess = planName && 
    ['network', 'network-plus', 'company', 'enterprise', 'plan-enterprise', 'plan-network'].includes(planLower) ||
    planLower.includes('enterprise') ||
    planLower.includes('network')

  // Generate mock time-series data based on time range
  const generateTimeSeriesData = (range: string) => {
    const now = new Date()
    const data: any[] = []
    let points = 24
    let hoursBack = 24

    if (range === '7d') {
      points = 7
      hoursBack = 168
    } else if (range === '30d') {
      points = 30
      hoursBack = 720
    } else if (range === '90d') {
      points = 12
      hoursBack = 2160
    }

    for (let i = points - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - (i * (hoursBack / points) * 60 * 60 * 1000))
      const hour = date.getHours()
      const day = date.getDate()
      const month = date.toLocaleDateString('en-US', { month: 'short' })
      
      let label = ''
      if (range === '24h') {
        label = `${date.getHours()}:00`
      } else if (range === '7d') {
        label = date.toLocaleDateString('en-US', { weekday: 'short' })
      } else if (range === '30d') {
        label = `${month} ${day}`
      } else {
        label = `${month} ${day}`
      }

      // Generate realistic traffic data
      const baseTraffic = 50 + Math.random() * 50
      const attackTraffic = Math.random() * 15
      const blocked = Math.random() * 10
      
      data.push({
        time: label,
        traffic: Math.round(baseTraffic),
        attacks: Math.round(attackTraffic),
        blocked: Math.round(blocked),
        bandwidth: Math.round((baseTraffic + attackTraffic) * 10),
        latency: 20 + Math.random() * 30,
        requests: Math.round(baseTraffic * 100)
      })
    }
    return data
  }

  const [chartData, setChartData] = useState(generateTimeSeriesData(selectedTimeRange))

  // Load proxies
  useEffect(() => {
    const loadProxies = async () => {
      try {
        setLoading(true)
        const response = await api.proxies.getAll()
        if (response.success) {
          const data = response.data
          if (Array.isArray(data)) {
            setProxies(data)
          } else if (data?.servers || data?.proxies) {
            setProxies(data.servers || data.proxies || [])
          } else {
            setProxies([])
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load proxies')
      } finally {
        setLoading(false)
      }
    }

    if (hasAnalyticsAccess) {
      loadProxies()
    }
  }, [hasAnalyticsAccess])

  // Load network stats
  useEffect(() => {
    const loadStats = async () => {
      try {
        setStatsLoading(true)
        const response = await api.network.getStatus()
        if (response.success) {
          setNetworkStats(response.data)
        }
      } catch (err) {
        console.error('Error loading stats:', err)
      } finally {
        setStatsLoading(false)
      }
    }

    if (hasAnalyticsAccess) {
      loadStats()
      // Auto-refresh every 30 seconds
      const interval = setInterval(loadStats, 30000)
      setRefreshInterval(interval)
      
      return () => {
        if (interval) clearInterval(interval)
      }
    }
  }, [hasAnalyticsAccess])

  // Update chart data when time range changes
  useEffect(() => {
    setChartData(generateTimeSeriesData(selectedTimeRange))
  }, [selectedTimeRange])

  // Attack type distribution
  const attackTypes = [
    { name: 'Volumetric', value: 45, color: '#ef4444' },
    { name: 'Protocol', value: 30, color: '#f59e0b' },
    { name: 'Application', value: 15, color: '#8b5cf6' },
    { name: 'Other', value: 10, color: '#64748b' }
  ]

  // Top proxies by traffic
  const topProxies = proxies.slice(0, 5).map((proxy, index) => ({
    name: proxy.name || `Proxy ${index + 1}`,
    traffic: Math.round(30 + Math.random() * 70),
    attacks: Math.round(Math.random() * 20),
    uptime: 95 + Math.random() * 5
  }))

  const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6']

  if (!hasAnalyticsAccess) {
    return (
      <div className="space-y-8">
        <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-12 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="relative z-10 text-center">
            <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-500/30">
              <Lock className="h-10 w-10 text-amber-500" />
            </div>
            
            <h1 className="text-3xl font-bold text-white mb-4">Analytics Dashboard</h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Get detailed insights into your traffic patterns, attack mitigation, and server performance.
            </p>

            {/* Feature Preview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                <BarChart3 className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-white mb-2">Traffic Analytics</h3>
                <p className="text-gray-400 text-sm">Real-time traffic monitoring and bandwidth usage insights</p>
              </div>
              <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                <Shield className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <h3 className="font-bold text-white mb-2">Attack Reports</h3>
                <p className="text-gray-400 text-sm">Detailed DDoS attack logs and mitigation statistics</p>
              </div>
              <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                <TrendingUp className="h-8 w-8 text-accent mx-auto mb-3" />
                <h3 className="font-bold text-white mb-2">Performance Metrics</h3>
                <p className="text-gray-400 text-sm">Latency, uptime, and server performance tracking</p>
              </div>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-amber-500" />
                <h3 className="text-amber-400 font-bold">Upgrade Required</h3>
              </div>
              <p className="text-amber-300 mb-4">
                Analytics dashboard is available starting with the <strong>Network plan</strong>.
              </p>
              <Link href="/pricing">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-white to-gray-100 text-black px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2 mx-auto"
                >
                  <ArrowUpRight className="w-5 h-5" />
                  <span>Upgrade Plan</span>
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const totalTraffic = chartData.reduce((sum, d) => sum + d.traffic, 0)
  const totalAttacks = chartData.reduce((sum, d) => sum + d.attacks, 0)
  const totalBlocked = chartData.reduce((sum, d) => sum + d.blocked, 0)
  const avgLatency = (chartData.reduce((sum, d) => sum + d.latency, 0) / chartData.length).toFixed(1)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Analytics Dashboard
          </h1>
          <p className="text-gray-400 mt-1">Monitor your network performance and attack statistics</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex gap-2 bg-white/5 border border-white/10 rounded-xl p-1">
            {(['24h', '7d', '30d', '90d'] as const).map((range) => (
              <motion.button
                key={range}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedTimeRange === range
                    ? 'bg-gradient-to-r from-white to-gray-100 text-black shadow-lg shadow-white/20'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {range}
              </motion.button>
            ))}
          </div>
          <motion.button
            whileHover={{ rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={async () => {
              setStatsLoading(true)
              try {
                const response = await api.network.getStatus()
                if (response.success) {
                  setNetworkStats(response.data)
                }
                setChartData(generateTimeSeriesData(selectedTimeRange))
              } catch (err) {
                console.error('Error refreshing:', err)
              } finally {
                setStatsLoading(false)
              }
            }}
            disabled={statsLoading}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 disabled:opacity-50 flex items-center space-x-2"
          >
            <RefreshCw className={`w-4 h-4 ${statsLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </motion.button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="text-gray-400 text-sm mb-1">Total Traffic</h3>
            <p className="text-3xl font-bold text-white">{totalTraffic.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">requests in {selectedTimeRange}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center border border-red-500/30">
                <Shield className="w-6 h-6 text-red-400" />
              </div>
              <TrendingDown className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="text-gray-400 text-sm mb-1">Attacks Blocked</h3>
            <p className="text-3xl font-bold text-white">{totalBlocked.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">{((totalBlocked / totalAttacks) * 100).toFixed(1)}% success rate</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="text-gray-400 text-sm mb-1">Avg Latency</h3>
            <p className="text-3xl font-bold text-white">{avgLatency}ms</p>
            <p className="text-xs text-gray-500 mt-1">excellent performance</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center border border-green-500/30">
                <Server className="w-6 h-6 text-green-400" />
              </div>
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="text-gray-400 text-sm mb-1">Uptime</h3>
            <p className="text-3xl font-bold text-white">{networkStats?.uptime || '99.98'}%</p>
            <p className="text-xs text-gray-500 mt-1">last 30 days</p>
          </div>
        </motion.div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic & Attacks Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Traffic & Attacks</h2>
                <p className="text-sm text-gray-400">Network activity over time</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAttacks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="traffic" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTraffic)" name="Traffic" />
                <Area type="monotone" dataKey="attacks" stroke="#ef4444" fillOpacity={1} fill="url(#colorAttacks)" name="Attacks" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Attack Types Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Attack Types</h2>
                <p className="text-sm text-gray-400">Distribution of attack vectors</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={attackTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry: any) => `${entry.name} ${((entry.percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {attackTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Secondary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bandwidth Usage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Bandwidth Usage</h2>
                <p className="text-sm text-gray-400">Data transfer over time</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="bandwidth" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Latency Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Latency Trend</h2>
                <p className="text-sm text-gray-400">Response time performance</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Line type="monotone" dataKey="latency" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Top Proxies Table */}
      {topProxies.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Top Proxies</h2>
                <p className="text-sm text-gray-400">Performance by proxy</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Proxy</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Traffic</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Attacks</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Uptime</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {topProxies.map((proxy, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Server className="w-4 h-4 text-gray-400" />
                          <span className="text-white font-medium">{proxy.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right text-white">{proxy.traffic.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-red-400">{proxy.attacks}</td>
                      <td className="py-3 px-4 text-right text-white">{proxy.uptime.toFixed(2)}%</td>
                      <td className="py-3 px-4 text-right">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  Shield, 
  Server, 
  Activity, 
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  TrendingUp,
  Zap,
  Globe,
  ArrowRight,
  RefreshCw,
  ShieldCheck
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useSubscription } from '@/hooks/useSubscription'
import { api } from '@/lib/api'

export default function DashboardOverview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const router = useRouter()
  const { user } = useAuth()
  const { subscription, loading: subscriptionLoading } = useSubscription()
  const [networkStats, setNetworkStats] = useState({
    totalProxies: 0,
    activeProxies: 0,
    blockedAttacks: 0,
    uptime: 99.98,
    totalBandwidth: '0GB',
    protectedServers: 0
  })
  const [dataLoading, setDataLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadData = async () => {
      if (!user) return
      
      setDataLoading(true)
      setError('')
      
      try {
        const networkResponse = await api.network.getStatus()
        
        if (networkResponse.success && networkResponse.data) {
          // Safely merge API response with defaults to ensure all fields exist
          setNetworkStats({
            totalProxies: networkResponse.data.totalProxies ?? 0,
            activeProxies: networkResponse.data.activeProxies ?? 0,
            blockedAttacks: networkResponse.data.blockedAttacks ?? 0,
            uptime: networkResponse.data.uptime ?? 99.98,
            totalBandwidth: networkResponse.data.totalBandwidth ?? '0GB',
            protectedServers: networkResponse.data.protectedServers ?? 0
          })
        } else {
          setError(networkResponse.error || 'Failed to load network status')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data')
      } finally {
        setDataLoading(false)
      }
    }

    loadData()
  }, [user])

  const quickStats = [
    {
      label: 'Active Proxies',
      value: `${networkStats.activeProxies}/${networkStats.totalProxies}`,
      icon: Shield,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/30'
    },
    {
      label: 'Attacks Blocked',
      value: (networkStats.blockedAttacks ?? 0).toLocaleString(),
      icon: Activity,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/30'
    },
    {
      label: 'Uptime',
      value: `${networkStats.uptime}%`,
      icon: TrendingUp,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-500/30'
    },
    {
      label: 'Protected Servers',
      value: networkStats.protectedServers.toString(),
      icon: Server,
      color: 'text-accent-400',
      bgColor: 'bg-accent-500/20',
      borderColor: 'border-accent-500/30'
    }
  ]

  const recentActivity = [
    {
      type: 'attack_blocked',
      message: 'DDoS attack blocked on Main Server Proxy',
      time: '2 minutes ago',
      icon: Shield,
      color: 'text-green-400'
    },
    {
      type: 'proxy_created',
      message: 'New proxy created for Creative Server',
      time: '1 hour ago',
      icon: Plus,
      color: 'text-blue-400'
    },
    {
      type: 'warning',
      message: 'High bandwidth usage detected',
      time: '3 hours ago',
      icon: AlertTriangle,
      color: 'text-yellow-400'
    }
  ]

  const quickActions = [
    {
      name: 'Create Proxy',
      description: 'Set up new protection',
      href: '/dashboard/proxies',
      icon: Shield,
      color: 'from-blue-500/20 to-blue-600/10',
      borderColor: 'border-blue-500/30'
    },
    {
      name: 'Anti Bot Prot',
      description: 'Configure bot protection',
      href: '/dashboard/firewall',
      icon: ShieldCheck,
      color: 'from-purple-500/20 to-purple-600/10',
      borderColor: 'border-purple-500/30'
    },
    {
      name: 'Get Support',
      description: 'Contact our team',
      href: '/dashboard/support',
      icon: AlertTriangle,
      color: 'from-accent-500/20 to-accent-600/10',
      borderColor: 'border-accent-500/30'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
            Welcome back, {user?.email?.split('@')[0]}!
          </h1>
          <p className="text-gray-400 text-lg">
            Here's an overview of your MCShield protection status
          </p>
        </div>
        <div className="flex space-x-4">
          <Link href="/dashboard/proxies">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-white to-gray-100 text-black px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>New Proxy</span>
            </motion.button>
          </Link>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {quickStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl opacity-50" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 ${stat.bgColor} rounded-xl flex items-center justify-center border ${stat.borderColor} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${stat.color}`} />
                  </div>
                  {dataLoading && (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  )}
                </div>
                <h3 className="text-gray-400 font-medium text-sm mb-1">{stat.label}</h3>
                <p className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  {dataLoading ? '...' : stat.value}
                </p>
                {index === 1 && (
                  <p className="text-xs text-green-400 mt-2 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +12% from last month
                  </p>
                )}
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Plan Information */}
      {subscription && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-primary/30">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Current Plan</h3>
                  <p className="text-dark-400 text-sm">Active subscription</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">{subscription.plan_name || 'Free'}</span>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold border border-green-500/30">
                    Active
                  </span>
                </div>
                <Link href="/dashboard/subscription">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                  >
                    Manage Subscription
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl flex items-center justify-center border border-accent/30">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Renewal Date</h3>
                  <p className="text-dark-400 text-sm">Next billing cycle</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-2xl font-bold text-white">
                  {subscription.next_billing_date 
                    ? new Date(subscription.next_billing_date).toLocaleDateString()
                    : 'N/A'}
                </div>
                <p className="text-gray-400 text-sm">Auto-renewal enabled</p>
              </div>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-xl flex items-center justify-center border border-green-500/30">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Protection Status</h3>
                  <p className="text-dark-400 text-sm">Current protection level</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-lg font-bold text-green-400">Active</span>
                </div>
                <p className="text-gray-400 text-sm">{(networkStats.blockedAttacks ?? 0).toLocaleString()} attacks mitigated this month</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Recent Activity & Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Recent Activity */}
        <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-primary/30">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
            </div>
            
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center space-x-4 p-4 bg-gradient-to-r from-white/5 to-white/0 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-white/10 to-white/5 rounded-xl flex items-center justify-center border border-white/10">
                    <activity.icon className={`w-6 h-6 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">{activity.message}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-gray-400 text-xs">{activity.time}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-xl flex items-center justify-center border border-secondary/30">
                <Zap className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-white">Quick Actions</h2>
            </div>
            
            <div className="space-y-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <Link key={action.name} href={action.href}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className={`relative bg-gradient-to-br ${action.color} border ${action.borderColor} rounded-xl p-6 cursor-pointer transition-all duration-300 overflow-hidden group`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative z-10 flex items-center space-x-4">
                        <div className={`w-12 h-12 ${action.color.replace('text-', 'bg-').replace('-400', '-500/20')} rounded-xl flex items-center justify-center border ${action.borderColor}`}>
                          <Icon className={`w-6 h-6 ${action.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-white mb-1">{action.name}</h3>
                          <p className="text-gray-400 text-sm">{action.description}</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                    </motion.div>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/20 rounded-lg p-4"
        >
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

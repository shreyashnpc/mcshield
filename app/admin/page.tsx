'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Shield, 
  Server, 
  Activity, 
  Settings,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Edit,
  Trash2,
  Eye,
  Zap,
  Globe,
  BarChart3,
  CreditCard,
  HelpCircle,
  RefreshCw,
  Database,
  UserCheck,
  UserX,
  TrendingUp,
  TrendingDown,
  DollarSign,
  FileText,
  Mail,
  Phone,
  Calendar,
  Filter,
  Search,
  Download,
  Upload,
  MoreHorizontal
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { demoStore } from '@/lib/demo-store'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import UserModal from '@/components/UserModal'
import SystemMonitoring from '@/components/SystemMonitoring'
import SubscriptionModal from '@/components/SubscriptionModal'
import { adminApi } from '@/lib/admin-api'

const DEMO_ADMIN_USER = 'admin'
const DEMO_ADMIN_PASS = 'mcshield-demo'

export default function AdminPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const router = useRouter()
  const { user, loading, isDemoMode, demoSignIn } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  
  // Admin login state
  const [adminAuthenticated, setAdminAuthenticated] = useState(false)
  const [adminLoginForm, setAdminLoginForm] = useState({
    username: '',
    password: ''
  })
  const [adminLoginError, setAdminLoginError] = useState('')
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  
  // Admin state
  const [adminStats, setAdminStats] = useState<any>(null)
  const [users, setUsers] = useState<any[]>([])
  const [usersLoading, setUsersLoading] = useState(false)
  const [statsLoading, setStatsLoading] = useState(false)
  const [supportTickets, setSupportTickets] = useState<any[]>([])
  const [ticketsLoading, setTicketsLoading] = useState(false)
  const [ticketSearchQuery, setTicketSearchQuery] = useState('')
  const [error, setError] = useState('')
  
  // Modal state
  const [userModal, setUserModal] = useState({
    isOpen: false,
    mode: 'create' as 'create' | 'edit',
    user: null as any
  })
  
  const [subscriptionModal, setSubscriptionModal] = useState({
    isOpen: false,
    user: null as any
  })

  // Fetch admin statistics
  const fetchAdminStats = async () => {
    try {
      setStatsLoading(true)
      const response = await adminApi.getStats()
      if (response.success) {
        setAdminStats(response.data)
      } else {
        throw new Error(response.error || 'Failed to fetch admin stats')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch admin stats')
    } finally {
      setStatsLoading(false)
    }
  }

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      setUsersLoading(true)
      const response = await adminApi.getUsers({ search: searchQuery })
      if (response.success) {
        setUsers(response.data)
      } else {
        throw new Error(response.error || 'Failed to fetch users')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch users')
    } finally {
      setUsersLoading(false)
    }
  }, [searchQuery])

  // Handle user modal
  const openUserModal = (mode: 'create' | 'edit', user?: any) => {
    setUserModal({ isOpen: true, mode, user: user || null })
  }

  const closeUserModal = () => {
    setUserModal({ isOpen: false, mode: 'create', user: null })
  }

  const openSubscriptionModal = (user: any) => {
    setSubscriptionModal({ isOpen: true, user })
  }

  const closeSubscriptionModal = () => {
    setSubscriptionModal({ isOpen: false, user: null })
  }

  const handleUserSuccess = () => {
    fetchUsers()
    fetchAdminStats()
  }

  const handleSubscriptionSuccess = () => {
    fetchUsers()
    fetchAdminStats()
  }

  // Check admin authentication on mount
  useEffect(() => {
    const checkAdminAuth = () => {
      const authStatus = sessionStorage.getItem('admin_authenticated')
      if (authStatus === 'true') {
        setAdminAuthenticated(true)
      }
      setIsCheckingAuth(false)
    }
    
    checkAdminAuth()
  }, [])

  // Handle admin login
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setAdminLoginError('')
    
    if (adminLoginForm.username === DEMO_ADMIN_USER && adminLoginForm.password === DEMO_ADMIN_PASS) {
      setAdminAuthenticated(true)
      sessionStorage.setItem('admin_authenticated', 'true')
      setAdminLoginForm({ username: '', password: '' })
    } else {
      setAdminLoginError(`Invalid credentials. Demo login: ${DEMO_ADMIN_USER} / ${DEMO_ADMIN_PASS}`)
    }
  }

  // Handle admin logout
  const handleAdminLogout = () => {
    setAdminAuthenticated(false)
    sessionStorage.removeItem('admin_authenticated')
  }

  useEffect(() => {
    if (!loading && !user && !isDemoMode) {
      router.push('/login')
    }
  }, [user, loading, isDemoMode, router])

  useEffect(() => {
    if (user || isDemoMode) {
      fetchAdminStats()
    }
  }, [user, isDemoMode])

  // Fetch support tickets
  const fetchSupportTickets = useCallback(async () => {
    try {
      setTicketsLoading(true)
      if (!isSupabaseConfigured()) {
        const res = demoStore.getTickets()
        setSupportTickets(res.data || [])
        return
      }

      const { data: { session } } = await supabase.auth.getSession()
      if (!session) return

      const ticketsResponse = await fetch('/api/admin/support/tickets', {
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
        },
      })
      
      if (ticketsResponse.ok) {
        const ticketsData = await ticketsResponse.json()
        if (ticketsData.success) {
          setSupportTickets(ticketsData.data || [])
        }
      } else {
        const fallbackResponse = await fetch('/api/support/tickets', {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
          },
        })
        
        if (fallbackResponse.ok) {
          const fallbackData = await fallbackResponse.json()
          if (fallbackData.success) {
            setSupportTickets(fallbackData.data || [])
          }
        }
      }
    } catch (err) {
      console.error('Error fetching tickets:', err)
    } finally {
      setTicketsLoading(false)
    }
  }, [])

  useEffect(() => {
    if ((user || isDemoMode) && activeTab === 'users') {
      fetchUsers()
    }
    if ((user || isDemoMode) && activeTab === 'support') {
      fetchSupportTickets()
    }
  }, [user, isDemoMode, activeTab, searchQuery, fetchUsers, fetchSupportTickets])

  if (loading || isCheckingAuth) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
      </main>
    )
  }

  if (!user && !isDemoMode) {
    return null
  }

  // Show admin login form if not authenticated
  if (!adminAuthenticated) {
    return (
      <main className="min-h-screen bg-black">
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)] pt-32 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-black border border-white/10 rounded-2xl p-8 max-w-md w-full mx-4"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Admin Access</h2>
              <p className="text-gray-400 text-sm">
                Demo credentials: <code className="text-cyan-300">{DEMO_ADMIN_USER}</code> / <code className="text-cyan-300">{DEMO_ADMIN_PASS}</code>
              </p>
            </div>

            {adminLoginError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg"
              >
                <p className="text-red-400 text-sm">{adminLoginError}</p>
              </motion.div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={adminLoginForm.username}
                  onChange={(e) => setAdminLoginForm({ ...adminLoginForm, username: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors duration-200"
                  placeholder="Enter admin username"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={adminLoginForm.password}
                  onChange={(e) => setAdminLoginForm({ ...adminLoginForm, password: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors duration-200"
                  placeholder="Enter admin password"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300"
              >
                Access Admin Dashboard
              </motion.button>

              {isDemoMode && (
                <button
                  type="button"
                  onClick={async () => {
                    if (!user) {
                      await demoSignIn('admin')
                    }
                    setAdminAuthenticated(true)
                    sessionStorage.setItem('admin_authenticated', 'true')
                  }}
                  className="w-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-500/25 transition-all duration-300"
                >
                  1-Click Enter Demo Admin Console
                </button>
              )}
            </form>
          </motion.div>
        </div>
        <Footer />
      </main>
    )
  }

  // Use real admin stats from state

  // Use real users from state


  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'proxies', label: 'Proxies', icon: Server },
    { id: 'support', label: 'Support', icon: HelpCircle },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-500/10 border-green-500/20'
      case 'inactive': return 'text-red-400 bg-red-500/10 border-red-500/20'
      case 'banned': return 'text-red-400 bg-red-500/10 border-red-500/20'
      case 'open': return 'text-blue-400 bg-blue-500/10 border-blue-500/20'
      case 'in_progress': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
      case 'closed': return 'text-gray-400 bg-gray-500/10 border-gray-500/20'
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20'
    }
  }

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 relative">
        <div className="container-max section-padding">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white">
                  Admin Dashboard
                </h1>
                <p className="text-lg sm:text-xl text-gray-300 max-w-3xl">
                  Manage users, monitor system health, and oversee the entire McShield platform.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAdminLogout}
                className="bg-red-500/10 text-red-400 px-4 py-2 rounded-lg border border-red-500/20 hover:bg-red-500/20 transition-colors text-sm font-medium"
              >
                Logout Admin
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Admin Content */}
      <section className="py-20 relative">
        <div className="container-max section-padding">
          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-2 mb-8 bg-white/5 rounded-2xl p-2"
          >
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-black'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="font-medium">{tab.label}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Admin Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                <div className="bg-black border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-400" />
                    </div>
                    <span className="text-2xl font-bold text-white">{adminStats?.totalUsers?.toLocaleString() || '0'}</span>
                  </div>
                  <h3 className="text-white font-semibold mb-1">Total Users</h3>
                  <p className="text-gray-400 text-sm">{adminStats?.activeUsers || 0} active</p>
                </div>

                <div className="bg-black border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                      <Server className="w-6 h-6 text-green-400" />
                    </div>
                    <span className="text-2xl font-bold text-white">{adminStats?.totalProxies?.toLocaleString() || '0'}</span>
                  </div>
                  <h3 className="text-white font-semibold mb-1">Total Proxies</h3>
                  <p className="text-gray-400 text-sm">{adminStats?.activeProxies || 0} active</p>
                </div>

                <div className="bg-black border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-purple-400" />
                    </div>
                    <span className="text-2xl font-bold text-white">${adminStats?.totalRevenue?.toLocaleString() || '0'}</span>
                  </div>
                  <h3 className="text-white font-semibold mb-1">Total Revenue</h3>
                  <p className="text-gray-400 text-sm">${adminStats?.monthlyRevenue || 0} this month</p>
                </div>

                <div className="bg-black border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                      <HelpCircle className="w-6 h-6 text-orange-400" />
                    </div>
                    <span className="text-2xl font-bold text-white">{adminStats?.supportTickets || 0}</span>
                  </div>
                  <h3 className="text-white font-semibold mb-1">Support Tickets</h3>
                  <p className="text-gray-400 text-sm">{adminStats?.openTickets || 0} open</p>
                </div>
              </motion.div>

              {/* System Monitoring */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                <SystemMonitoring />
                
                {/* Quick Actions */}
                <div className="bg-black border border-white/10 rounded-2xl p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      <Settings className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Quick Actions</h2>
                  </div>
                  
                  <div className="space-y-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openUserModal('create')}
                      className="w-full bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New User</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={fetchAdminStats}
                      className="w-full bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Refresh All Data</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab('proxies')}
                      className="w-full bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Database className="w-4 h-4" />
                      <span>View All Proxies</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">User Management</h2>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-white/10 text-white px-10 py-2 rounded-lg border border-white/20 focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openUserModal('create')}
                    className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add User</span>
                  </motion.button>
                </div>
              </div>

              <div className="bg-black border border-white/10 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-white/5">
                      <tr>
                        <th className="text-left text-white font-semibold px-6 py-4">User</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Plan</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Status</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Subscription</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Proxies</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Last Active</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {usersLoading ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-8 text-center">
                            <div className="flex items-center justify-center space-x-2">
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span className="text-gray-400">Loading users...</span>
                            </div>
                          </td>
                        </tr>
                      ) : users.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                            No users found
                          </td>
                        </tr>
                      ) : (
                        users.map((user, index) => (
                          <motion.tr
                            key={user.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                            className="border-t border-white/10 hover:bg-white/5 transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div>
                                <div className="text-white font-medium">{user.name}</div>
                                <div className="text-gray-400 text-sm">{user.email}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-white">{user.plan}</td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(user.status)}`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                user.subscription?.isActive 
                                  ? 'bg-green-500/20 text-green-400' 
                                  : 'bg-red-500/20 text-red-400'
                              }`}>
                                {user.subscription?.isActive ? 'Active' : 'Inactive'}
                              </span>
                              {user.subscription?.plan && (
                                <div className="text-gray-400 text-xs mt-1">{user.subscription.plan}</div>
                              )}
                            </td>
                            <td className="px-6 py-4 text-white">{user.proxies}</td>
                            <td className="px-6 py-4 text-gray-400">
                              {user.lastActive ? new Date(user.lastActive).toLocaleDateString() : 'Never'}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => openUserModal('edit', user)}
                                  className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                                >
                                  <Edit className="w-4 h-4" />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => openSubscriptionModal(user)}
                                  className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors"
                                >
                                  <CreditCard className="w-4 h-4" />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => {
                                    if (confirm(`Are you sure you want to delete ${user.name}?`)) {
                                      // Handle delete user
                                    }
                                  }}
                                  className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </motion.button>
                              </div>
                            </td>
                          </motion.tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* Support Tab */}
          {activeTab === 'support' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Support Tickets</h2>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search tickets..."
                      value={ticketSearchQuery}
                      onChange={(e) => setTicketSearchQuery(e.target.value)}
                      className="bg-white/10 text-white px-10 py-2 rounded-lg border border-white/20 focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={fetchSupportTickets}
                    className="bg-white/10 text-white px-4 py-2 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center space-x-2"
                  >
                    <RefreshCw className={`w-4 h-4 ${ticketsLoading ? 'animate-spin' : ''}`} />
                  </motion.button>
                </div>
              </div>

              <div className="bg-black border border-white/10 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-white/5">
                      <tr>
                        <th className="text-left text-white font-semibold px-6 py-4">Ticket</th>
                        <th className="text-left text-white font-semibold px-6 py-4">User ID</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Status</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Priority</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Category</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Created</th>
                        <th className="text-left text-white font-semibold px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ticketsLoading ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-8 text-center">
                            <div className="flex items-center justify-center space-x-2">
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span className="text-gray-400">Loading tickets...</span>
                            </div>
                          </td>
                        </tr>
                      ) : supportTickets.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-8 text-center text-gray-400">
                            No support tickets found
                          </td>
                        </tr>
                      ) : (
                        supportTickets
                          .filter(ticket => 
                            !ticketSearchQuery || 
                            ticket.subject.toLowerCase().includes(ticketSearchQuery.toLowerCase()) ||
                            ticket.id.toLowerCase().includes(ticketSearchQuery.toLowerCase())
                          )
                          .map((ticket, index) => (
                            <motion.tr
                              key={ticket.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                              className="border-t border-white/10 hover:bg-white/5 transition-colors"
                            >
                              <td className="px-6 py-4">
                                <div>
                                  <div className="text-white font-medium">{ticket.subject}</div>
                                  <div className="text-gray-400 text-sm">#{ticket.id}</div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-white text-sm font-mono">{ticket.userId?.substring(0, 20)}...</td>
                              <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(ticket.status)}`}>
                                  {ticket.status}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  ticket.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                  ticket.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                  'bg-green-500/20 text-green-400'
                                }`}>
                                  {ticket.priority}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-gray-400">{ticket.category}</td>
                              <td className="px-6 py-4 text-gray-400 text-sm">
                                {new Date(ticket.createdAt).toLocaleDateString()}
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center space-x-2">
                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => {
                                      // View ticket details
                                      window.open(`/support?ticket=${ticket.id}`, '_blank')
                                    }}
                                    className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                                    title="View Ticket"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </motion.button>
                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={async () => {
                                      const newStatus = ticket.status === 'open' ? 'in_progress' : ticket.status === 'in_progress' ? 'closed' : 'open'
                                      if (!isSupabaseConfigured()) {
                                        demoStore.updateTicketStatus(ticket.id, newStatus as 'open' | 'in_progress' | 'closed')
                                        fetchSupportTickets()
                                        return
                                      }
                                      const { data: { session } } = await supabase.auth.getSession()
                                      if (!session) return

                                      try {
                                        const response = await fetch(`/api/support/tickets/${ticket.id}`, {
                                          method: 'PUT',
                                          headers: {
                                            'Content-Type': 'application/json',
                                            'Authorization': `Bearer ${session.access_token}`,
                                          },
                                          body: JSON.stringify({ status: newStatus }),
                                        })

                                        if (response.ok) {
                                          fetchSupportTickets()
                                        }
                                      } catch (err) {
                                        console.error('Error updating ticket:', err)
                                      }
                                    }}
                                    className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors"
                                    title="Update Status"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </motion.button>
                                </div>
                              </td>
                            </motion.tr>
                          ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* Proxies Tab */}
          {activeTab === 'proxies' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-black border border-white/10 rounded-2xl p-8 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Managed Edge Proxies</h2>
                <span className="text-xs px-3 py-1 rounded-full bg-green-500/15 text-green-400 border border-green-500/30">
                  All Scrubbing PoPs Healthy
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {demoStore.getProxies().data.map((proxy) => (
                  <div key={proxy.id} className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{proxy.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">{proxy.status}</span>
                    </div>
                    <div className="text-xs font-mono text-gray-300">{proxy.proxyIp}:{proxy.listenport}</div>
                    <div className="text-xs text-gray-400">Backend: {proxy.ip}:{proxy.port} • {proxy.region}</div>
                    <div className="text-xs text-cyan-300 pt-1">Attacks Blocked: {proxy.attacksBlocked.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Billing Tab */}
          {activeTab === 'billing' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-black border border-white/10 rounded-2xl p-8 space-y-6"
            >
              <h2 className="text-2xl font-bold text-white">Revenue &amp; Plan Distribution</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-sm text-gray-400 mb-1">Monthly Recurring Revenue</div>
                  <div className="text-3xl font-bold text-white">₹1,34,960</div>
                  <div className="text-xs text-green-400 mt-1">+18.4% vs last month</div>
                </div>
                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-sm text-gray-400 mb-1">Active Paid Plans</div>
                  <div className="text-3xl font-bold text-white">42</div>
                  <div className="text-xs text-gray-400 mt-1">Network &amp; Enterprise lead adoption</div>
                </div>
                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-sm text-gray-400 mb-1">Churn Rate</div>
                  <div className="text-3xl font-bold text-green-400">1.2%</div>
                  <div className="text-xs text-gray-400 mt-1">98.8% monthly retention</div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-black border border-white/10 rounded-2xl p-8 space-y-6"
            >
              <h2 className="text-2xl font-bold text-white">Global Mitigation Telemetry</h2>
              <SystemMonitoring />
            </motion.div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-black border border-white/10 rounded-2xl p-8 space-y-6"
            >
              <h2 className="text-2xl font-bold text-white">Platform Global Mitigation Defaults</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-white font-semibold mb-1">Default XDP Drop Threshold</div>
                  <div className="text-gray-400 text-sm">200,000,000 packets/sec per Anycast cluster</div>
                </div>
                <div className="p-5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-white font-semibold mb-1">Auto-Mitigation Engine</div>
                  <div className="text-green-400 text-sm">Enabled — Sub-100ms anomaly trigger</div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />

      {/* User Modal */}
      <UserModal
        isOpen={userModal.isOpen}
        onClose={closeUserModal}
        user={userModal.user}
        mode={userModal.mode}
        onSuccess={handleUserSuccess}
      />

      {/* Subscription Modal */}
      <SubscriptionModal
        isOpen={subscriptionModal.isOpen}
        onClose={closeSubscriptionModal}
        user={subscriptionModal.user}
        onSuccess={handleSubscriptionSuccess}
      />
    </main>
  )
}

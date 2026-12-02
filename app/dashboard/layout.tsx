'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import {
  LayoutDashboard,
  Shield,
  BarChart3,
  Bell,
  CreditCard,
  User,
  ShieldCheck,
  HelpCircle,
  Menu,
  X,
  LogOut,
  Settings,
  ChevronRight,
  RotateCcw,
  Sparkles
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { demoStore } from '@/lib/demo-store'

const navigationItems = [
  {
    name: 'Overview',
    href: '/dashboard',
    icon: LayoutDashboard,
    exact: true,
  },
  {
    name: 'My Proxies',
    href: '/dashboard/proxies',
    icon: Shield,
  },
  {
    name: 'Analytics',
    href: '/dashboard/analytics',
    icon: BarChart3,
  },
  {
    name: 'Alerts',
    href: '/dashboard/alerts',
    icon: Bell,
  },
  {
    name: 'Subscription',
    href: '/dashboard/subscription',
    icon: CreditCard,
  },
  {
    name: 'Account',
    href: '/dashboard/account',
    icon: User,
  },
  {
    name: 'Anti Bot Prot',
    href: '/dashboard/firewall',
    icon: ShieldCheck,
  },
  {
    name: 'Support',
    href: '/dashboard/support',
    icon: HelpCircle,
  },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const { user, loading, isDemoMode, demoSignIn, signOut } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user && !isDemoMode) {
      router.push('/login')
    }
  }, [user, loading, isDemoMode, router])

  const isActiveRoute = (href: string, exact: boolean = false) => {
    if (exact) {
      return pathname === href
    }
    return pathname?.startsWith(href) || false
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
      </main>
    )
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="min-h-[80vh] flex items-center justify-center px-4 pt-24">
          <div className="max-w-md w-full bg-white/5 border border-white/15 rounded-2xl p-8 text-center backdrop-blur-xl space-y-5">
            <div className="w-14 h-14 bg-cyan-500/15 border border-cyan-500/30 rounded-2xl flex items-center justify-center mx-auto">
              <Sparkles className="w-7 h-7 text-cyan-300" />
            </div>
            <h2 className="text-2xl font-bold">Interactive Dashboard Demo</h2>
            <p className="text-gray-400 text-sm">
              Launch a pre-seeded MCShield operator session to test proxy management, anti-bot firewall rules, live Recharts analytics, alerts, and tickets.
            </p>
            <div className="flex flex-col space-y-3">
              <button
                type="button"
                onClick={() => demoSignIn('user')}
                className="w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-gray-100 transition-colors"
              >
                Launch Demo Operator Session
              </button>
              <Link
                href="/login"
                className="w-full py-3 rounded-xl bg-white/10 border border-white/15 text-white font-medium text-sm hover:bg-white/15 transition-colors"
              >
                Go to Sign In
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <Navbar />

      <div className="flex pt-24 relative z-10">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className={`
            fixed inset-y-0 left-0 z-40 w-64 bg-black/90 backdrop-blur-xl border-r border-white/10 
            transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-white/10">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-white to-gray-200 rounded-lg flex items-center justify-center border border-gray-300">
                <Shield className="h-5 w-5 text-black" />
              </div>
              <span className="text-lg font-bold text-white">MCShield</span>
            </Link>
            
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center border border-primary/30">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.email?.split('@')[0] || 'User'}
                </p>
                <p className="text-xs text-gray-400 truncate">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-4 px-4 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = isActiveRoute(item.href, item.exact)
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    relative flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300
                    group
                    ${isActive
                      ? 'bg-gradient-to-r from-white to-gray-100 text-black shadow-lg shadow-white/20'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }
                  `}
                >
                  <Icon className={`h-5 w-5 mr-3 flex-shrink-0 ${isActive ? 'text-black' : ''}`} />
                  <span className="flex-1">{item.name}</span>
                  {isActive && (
                    <ChevronRight className="h-4 w-4 opacity-60 text-black" />
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavItem"
                      className="absolute inset-0 bg-gradient-to-r from-white to-gray-100 rounded-xl -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Footer Actions */}
          <div className="p-4 border-t border-white/10 space-y-2">
            <Link
              href="/dashboard/account"
              className="flex items-center px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
            >
              <Settings className="h-5 w-5 mr-3" />
              <span>Settings</span>
            </Link>
            <button
              onClick={handleSignOut}
              className="w-full flex items-center px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
            >
              <LogOut className="h-5 w-5 mr-3" />
              <span>Sign Out</span>
            </button>
          </div>
        </motion.aside>

        {/* Sidebar Overlay (Mobile) */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 flex flex-col lg:ml-0">
          {/* Top Bar */}
          <div className="bg-black/80 backdrop-blur-xl border-b border-white/10 px-4 lg:px-6 h-16 flex items-center justify-between sticky top-0 z-20">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </button>
              
              <div>
                <h1 className="text-lg font-semibold text-white">
                  {navigationItems.find(item => isActiveRoute(item.href, item.exact))?.name || 'Dashboard'}
                </h1>
                <p className="text-xs text-gray-400">
                  Welcome back, {user.email?.split('@')[0]}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {isDemoMode && (
                <button
                  type="button"
                  onClick={() => {
                    demoStore.resetDemo()
                    window.location.reload()
                  }}
                  title="Reset interactive demo state to defaults"
                  className="hidden md:flex items-center px-3 py-1.5 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 hover:bg-cyan-500/20 rounded-lg transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                  Reset Demo
                </button>
              )}
              <Link
                href="/dashboard/proxies"
                className="hidden sm:flex items-center px-3 py-2 text-xs font-medium text-primary hover:text-primary/80 hover:bg-primary/10 rounded-lg transition-colors"
              >
                <Shield className="h-4 w-4 mr-2" />
                New Proxy
              </Link>
              
              <Link
                href="/dashboard/support"
                className="hidden sm:flex items-center px-3 py-2 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <HelpCircle className="h-4 w-4 mr-2" />
                Support
              </Link>
            </div>
          </div>

          {/* Page Content */}
          <div className="flex-1 overflow-auto">
            <div className="container-max section-padding py-8">
              {children}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}


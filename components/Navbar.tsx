'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { User, LogOut, Settings, ChevronDown, FileText, Shield, Lock, Cookie, RefreshCw, Bot, BarChart3, Zap, Users, Building, Info, Play, X } from 'lucide-react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showLegalMenu, setShowLegalMenu] = useState(false)
  const [showFeaturesMenu, setShowFeaturesMenu] = useState(false)
  const [showAboutMenu, setShowAboutMenu] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const legalMenuRef = useRef<HTMLDivElement>(null)
  const featuresMenuRef = useRef<HTMLDivElement>(null)
  const aboutMenuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const { user, signOut, demoSignIn } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (legalMenuRef.current && !legalMenuRef.current.contains(event.target as Node)) {
        setShowLegalMenu(false)
      }
      if (featuresMenuRef.current && !featuresMenuRef.current.contains(event.target as Node)) {
        setShowFeaturesMenu(false)
      }
      if (aboutMenuRef.current && !aboutMenuRef.current.contains(event.target as Node)) {
        setShowAboutMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSignOut = async () => {
    await signOut()
    setShowUserMenu(false)
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-6 lg:px-8">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className={`max-w-7xl mx-auto transition-all duration-300 ${
          isScrolled 
            ? 'bg-black/90 backdrop-blur-xl border border-white/20 shadow-2xl shadow-black/50' 
            : 'bg-black/80 backdrop-blur-lg border border-white/10 shadow-xl shadow-black/30'
        } rounded-2xl`}
      >
        <div className="flex items-center justify-between h-16 px-6">
          {/* Left Side - Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 cursor-pointer"
            >
              <div className="relative w-10 h-10 bg-gradient-to-br from-white to-gray-200 rounded-xl flex items-center justify-center shadow-lg border border-gray-300">
                <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent rounded-xl"></div>
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  className="relative z-10"
                >
                  {/* Shield shape */}
                  <path 
                    d="M12 2L4 6V12C4 16.5 7.5 20.5 12 22C16.5 20.5 20 16.5 20 12V6L12 2Z" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="text-black"
                  />
                  {/* Security checkmark */}
                  <path 
                    d="M9 12L11 14L15 10" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="text-black"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">MCShield</span>
            </motion.div>
          </Link>

          {/* Center - Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link href="/">
              <motion.div
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium cursor-pointer px-4 py-2 rounded-lg hover:bg-white/5 relative group"
              >
                Home
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            </Link>
            {/* Features Dropdown */}
            <div className="relative" ref={featuresMenuRef}>
              <motion.button
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFeaturesMenu(!showFeaturesMenu)}
                className="text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/5 relative group flex items-center space-x-1"
              >
                <span>Features</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showFeaturesMenu ? 'rotate-180' : ''}`} />
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>

              <AnimatePresence>
                {showFeaturesMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl py-2 overflow-hidden"
                  >
                    <Link
                      href="/features"
                      onClick={() => setShowFeaturesMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Shield className="w-4 h-4 group-hover:text-primary transition-colors" />
                      <div>
                        <span className="block font-medium">All Features</span>
                        <span className="text-xs text-gray-500">Overview</span>
                      </div>
                    </Link>
                    <Link
                      href="/features/ddos-protection"
                      onClick={() => setShowFeaturesMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Shield className="w-4 h-4 group-hover:text-blue-400 transition-colors" />
                      <span>DDoS Protection</span>
                    </Link>
                    <Link
                      href="/features/bot-filtering"
                      onClick={() => setShowFeaturesMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Bot className="w-4 h-4 group-hover:text-green-400 transition-colors" />
                      <span>Bot Filtering</span>
                    </Link>
                    <Link
                      href="/features/analytics"
                      onClick={() => setShowFeaturesMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <BarChart3 className="w-4 h-4 group-hover:text-purple-400 transition-colors" />
                      <span>Analytics</span>
                    </Link>
                    <Link
                      href="/features/performance"
                      onClick={() => setShowFeaturesMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Zap className="w-4 h-4 group-hover:text-yellow-400 transition-colors" />
                      <span>Performance</span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link href="/pricing">
              <motion.div
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium cursor-pointer px-4 py-2 rounded-lg hover:bg-white/5 relative group"
              >
                Pricing
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            </Link>
            {/* About Dropdown */}
            <div className="relative" ref={aboutMenuRef}>
              <motion.button
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAboutMenu(!showAboutMenu)}
                className="text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/5 relative group flex items-center space-x-1"
              >
                <span>About</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showAboutMenu ? 'rotate-180' : ''}`} />
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>

              <AnimatePresence>
                {showAboutMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-black/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl py-2 overflow-hidden"
                  >
                    <Link
                      href="/about/company"
                      onClick={() => setShowAboutMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Info className="w-4 h-4 group-hover:text-primary transition-colors" />
                      <span>Company</span>
                    </Link>
                    <Link
                      href="/about/team"
                      onClick={() => setShowAboutMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Users className="w-4 h-4 group-hover:text-secondary transition-colors" />
                      <span>Our Team</span>
                    </Link>
                    <Link
                      href="/about/partners"
                      onClick={() => setShowAboutMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Building className="w-4 h-4 group-hover:text-accent transition-colors" />
                      <span>Partners</span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/contact">
              <motion.div
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium cursor-pointer px-4 py-2 rounded-lg hover:bg-white/5 relative group"
              >
                Contact
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            </Link>
            
            {/* Legal Dropdown */}
            <div className="relative" ref={legalMenuRef}>
              <motion.button
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowLegalMenu(!showLegalMenu)}
                className="text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/5 relative group flex items-center space-x-1"
              >
                <span>Legal</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showLegalMenu ? 'rotate-180' : ''}`} />
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>

              <AnimatePresence>
                {showLegalMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-black/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl py-2 overflow-hidden"
                  >
                    <Link
                      href="/terms"
                      onClick={() => setShowLegalMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <FileText className="w-4 h-4 group-hover:text-primary transition-colors" />
                      <span>Terms of Service</span>
                    </Link>
                    <Link
                      href="/privacy"
                      onClick={() => setShowLegalMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Lock className="w-4 h-4 group-hover:text-secondary transition-colors" />
                      <span>Privacy Policy</span>
                    </Link>
                    <Link
                      href="/cookies"
                      onClick={() => setShowLegalMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Cookie className="w-4 h-4 group-hover:text-accent transition-colors" />
                      <span>Cookie Policy</span>
                    </Link>
                    <Link
                      href="/refunds"
                      onClick={() => setShowLegalMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <RefreshCw className="w-4 h-4 group-hover:text-green-400 transition-colors" />
                      <span>Refund Policy</span>
                    </Link>
                    <Link
                      href="/legal/special-terms"
                      onClick={() => setShowLegalMenu(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
                    >
                      <Shield className="w-4 h-4 group-hover:text-yellow-400 transition-colors" />
                      <span>Special Terms</span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side - Auth State */}
          <div className="flex items-center space-x-3">
            {user ? (
              // Authenticated User Menu
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all duration-200"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="hidden md:block text-white text-sm font-medium">
                    {user.email?.split('@')[0]}
                  </span>
                </motion.button>

                {/* User Dropdown Menu */}
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 bg-black/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl py-2"
                  >
                    <Link
                      href="/dashboard"
                      className="flex items-center space-x-3 px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Settings className="w-4 h-4" />
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      href="/admin"
                      className="flex items-center space-x-3 px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Settings className="w-4 h-4" />
                      <span>Admin</span>
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              // Unauthenticated User
              <>
                <motion.button
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={async () => {
                    await demoSignIn('user')
                    router.push('/dashboard')
                  }}
                  className="hidden lg:flex items-center space-x-1.5 text-cyan-300 hover:text-cyan-200 transition-all duration-200 text-sm font-medium px-3.5 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/25 hover:bg-cyan-500/20"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </motion.button>
                <Link href="/login">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    className="hidden md:block text-white hover:text-gray-300 transition-all duration-200 text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/5"
                  >
                    Sign In
                  </motion.button>
                </Link>
                <Link href="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-black px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Get Started
                  </motion.button>
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              aria-label="Toggle mobile navigation"
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200 text-white"
            >
              {showMobileMenu ? (
                <X className="w-6 h-6" />
              ) : (
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <div className="w-full h-0.5 bg-white rounded-full"></div>
                  <div className="w-full h-0.5 bg-white rounded-full"></div>
                  <div className="w-full h-0.5 bg-white rounded-full"></div>
                </div>
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {showMobileMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/10 px-6 py-4 space-y-2 overflow-hidden"
            >
              <Link href="/" onClick={() => setShowMobileMenu(false)} className="block py-2 text-gray-200 hover:text-white text-sm font-medium">
                Home
              </Link>
              <Link href="/features" onClick={() => setShowMobileMenu(false)} className="block py-2 text-gray-200 hover:text-white text-sm font-medium">
                Features
              </Link>
              <Link href="/pricing" onClick={() => setShowMobileMenu(false)} className="block py-2 text-gray-200 hover:text-white text-sm font-medium">
                Pricing
              </Link>
              <Link href="/about/company" onClick={() => setShowMobileMenu(false)} className="block py-2 text-gray-200 hover:text-white text-sm font-medium">
                About
              </Link>
              <Link href="/contact" onClick={() => setShowMobileMenu(false)} className="block py-2 text-gray-200 hover:text-white text-sm font-medium">
                Contact
              </Link>
              <Link href="/support" onClick={() => setShowMobileMenu(false)} className="block py-2 text-gray-200 hover:text-white text-sm font-medium">
                Support
              </Link>
              {!user && (
                <div className="pt-2 flex flex-col space-y-2">
                  <button
                    type="button"
                    onClick={async () => {
                      setShowMobileMenu(false)
                      await demoSignIn('user')
                      router.push('/dashboard')
                    }}
                    className="w-full py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-200 text-sm font-semibold"
                  >
                    Launch Live Demo
                  </button>
                  <Link href="/login" onClick={() => setShowMobileMenu(false)} className="w-full py-2.5 rounded-xl bg-white/10 text-white text-sm font-semibold text-center">
                    Sign In
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  )
}
